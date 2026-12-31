"use client";
import Link from "@/components/di.tsx";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Part } from "@content/types.ts";
import { advanceClock, CLOCK_TICK_MS, clockSample, remainingSeconds, type ClockState } from "@/lib/exam-clock.ts";
import { EXAM_MODE_INFO, examPartList, modeSummary } from "@/lib/exam-guide.ts";
import type { ExamHint } from "@/lib/exam-hint.ts";
import type { ExamView, ListenPhase, RawAnswer, SaveInput } from "@/lib/exam-store.ts";
import { EXAMS, FAMILIES, familyOf } from "@/lib/exam.ts";
import { PART_GUIDE, PART_NAME, SET_NAME } from "@/lib/labels.ts";
import { primeAudio } from "../player/audio.tsx";
import { useSpeechSupport } from "../player/speech.tsx";
import { Art } from "../tranh.tsx";
import { Icon } from "../ui.tsx";
import { AnswerSheet, buildSheetEntries, type SheetEntry } from "./answer-sheet.tsx";
import { PartGuideCard, PartGuideTabs, PartIntroScreen } from "./part-guide.tsx";
import { RoomCheck } from "./room-check.tsx";
import { clock, filled, ListeningStep, ReadingStep, SpeakingStep, WritingStep } from "./steps.tsx";

/** Mỗi kỹ năng trong đề thi liền bốn kỹ năng: một dòng khi luyện, một dòng khi thi thật. */
const FOUR_SKILLS = {
  vstep: [
    ["Nghe (35 câu, 40 phút): nghe lại tự do, có gợi ý từng câu không lộ đáp án.", "Nghe (35 câu, 40 phút): mỗi đoạn phát một lần rồi tự sang câu."],
    ["Đọc (40 câu, 60 phút): 4 bài đọc từ B1 đến C1, đi lại tự do qua phiếu trả lời."],
    ["Viết (2 bài, 60 phút): thư/email tối thiểu 120 từ (20 phút) và bài luận tối thiểu 250 từ (40 phút)."],
    ["Nói (3 phần, 12 phút): tương tác xã hội, thảo luận giải pháp và phát triển chủ đề."],
  ],
  ielts: [
    ["Nghe (40 câu): nghe lại tự do, có gợi ý từng câu không lộ đáp án.", "Nghe (40 câu, khoảng 30 phút): mỗi đoạn phát một lần rồi tự sang câu. Gõ đúng chính tả mới được tính."],
    ["Đọc (40 câu, 60 phút): 3 bài đọc, đi lại tự do qua phiếu trả lời."],
    ["Viết (2 bài, 60 phút): tả số liệu ít nhất 150 từ (20 phút) và bài luận ít nhất 250 từ (40 phút)."],
    ["Nói (3 phần, 11–14 phút): hỏi về bạn, nói hai phút theo thẻ đề, rồi bàn sâu hơn."],
  ],
};

export function ExamRunner({ exam }: { exam: ExamView }) {
  const router = useRouter();
  const practice = exam.mode === "luyen";
  const [at, setAt] = useState(Math.min(exam.step, exam.steps.length - 1));
  const [answers, setAnswers] = useState(exam.answers);
  const [left, setLeft] = useState<number | null>(exam.left);
  const [listenPhase, setListenPhase] = useState<ListenPhase | null>(exam.phase ?? null);
  const [over, setOver] = useState(exam.over);
  const [running, setRunning] = useState(false);
  const [asking, setAsking] = useState(false);
  const [problem, setProblem] = useState<string>();
  const [sending, setSending] = useState(false);
  const [hints, setHints] = useState<Record<string, ExamHint>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [introPart, setIntroPart] = useState<Part | null>(null);
  const [readPage, setReadPage] = useState(() => {
    const docStep = exam.steps[Math.min(exam.step, exam.steps.length - 1)];
    if (docStep?.mode !== "doc") return 0;
    if (typeof exam.group === "number" && exam.group >= 0 && exam.group < docStep.groups.length) return exam.group;
    const firstOpen = docStep.groups.findIndex((g) => g.items.some((i) => !filled(exam.answers[i.key])));
    return Math.max(0, firstOpen);
  });
  const seenParts = useRef(new Set<Part>(
    exam.steps.flatMap((s) => s.groups.filter((g) => g.items.some((i) => filled(exam.answers[i.key]))).map((g) => g.part)),
  ));
  const support = useSpeechSupport();
  const dialog = useRef<HTMLDialogElement>(null);
  const state = useRef({ at, readPage, answers, left, listenPhase, over });
  const clockRef = useRef<{ stepId: string; clock: ClockState } | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const times = useRef<Record<string, number>>({ ...exam.times });

  const step = exam.steps[at];
  const activePart: Part = step.mode === "doc" ? (step.groups[Math.min(readPage, step.groups.length - 1)]?.part ?? step.part) : step.part;
  /** Nhóm câu phần Đọc đang mở, để đo giờ từng nhóm. */
  const openKey = step.mode === "doc" ? step.groups[Math.min(readPage, step.groups.length - 1)]?.key : undefined;
  const last = at === exam.steps.length - 1;
  const timed = !practice && (step.mode === "doc" || step.mode === "viet");
  const seconds = timed ? left ?? step.seconds! : null;
  const count = useMemo(() => Object.values(answers).filter(filled).length, [answers]);
  const fresh = exam.step === 0 && count === 0 && at === 0 && left === null && listenPhase === null;
  const parts = useMemo(() => examPartList(exam.steps), [exam.steps]);
  const entries = useMemo(() => buildSheetEntries(exam.steps), [exam.steps]);
  useEffect(() => { state.current = { at, readPage, answers, left, listenPhase, over }; });

  const syncClock = useCallback(() => {
    const entry = clockRef.current;
    if (!entry || entry.stepId !== step.id) return;
    const { state: nextClock } = advanceClock(entry.clock, clockSample());
    entry.clock = nextClock;
    const nextLeft = remainingSeconds(nextClock.remainingMs);
    if (state.current.left !== nextLeft) {
      state.current.left = nextLeft;
      setLeft(nextLeft);
    }
  }, [step.id]);

  const payload = useCallback((finish?: boolean): SaveInput => {
    const { at: stepIdx, readPage: groupIdx, listenPhase: phase, ...rest } = state.current;
    const cur = exam.steps[stepIdx];
    return {
      step: stepIdx,
      ...(cur?.mode === "doc" ? { group: groupIdx } : {}),
      phase: cur?.mode === "nghe" && !practice ? phase : null,
      ...rest,
      times: Object.fromEntries(Object.entries(times.current).map(([k, s]) => [k, Math.round(s * 10) / 10])),
      ...(finish ? { finish } : {}),
    };
  }, [exam.steps, practice]);

  /** Lần nào cũng gửi đủ bài làm và gửi lần lượt, nên lần lưu hỏng sẽ được lần sau bù lại. */
  const save = useCallback((finish?: boolean) => {
    const job = queue.current.then(async () => {
      try {
        const r = await fetch(`/api/thi/${exam.id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload(finish)) });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        setProblem(undefined);
        return true;
      } catch (e) {
        setProblem(e instanceof TypeError ? "Đang mất mạng. Bài làm vẫn còn trên máy này, đừng đóng trang." : (e as Error).message);
        return false;
      }
    });
    queue.current = job;
    return job;
  }, [exam.id, payload]);

  useEffect(() => {
    if (!running) return;
    let tick: ReturnType<typeof setInterval> | undefined;
    if (timed && !over) {
      const now = clockSample();
      if (clockRef.current?.stepId === step.id) {
        clockRef.current.clock = { remainingMs: clockRef.current.clock.remainingMs, last: now };
      } else {
        const startSeconds = state.current.left ?? step.seconds!;
        clockRef.current = { stepId: step.id, clock: { remainingMs: startSeconds * 1000, last: now } };
      }
      tick = setInterval(syncClock, CLOCK_TICK_MS);
    }
    const auto = setInterval(() => { if (timed && !over) syncClock(); void save(); }, 20000);
    const onVisibility = () => {
      if (timed && !over) syncClock();
      if (document.visibilityState === "hidden") navigator.sendBeacon(`/api/thi/${exam.id}`, new Blob([JSON.stringify(payload())], { type: "application/json" }));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => { clearInterval(tick); clearInterval(auto); document.removeEventListener("visibilitychange", onVisibility); };
  }, [running, timed, over, step.id, step.seconds, syncClock, save, payload, exam.id]);

  // Đo giờ nhóm câu đang mở. Lúc trang bị ẩn hoặc máy ngủ thì không tính, vì khi đó không ai đọc câu này.
  useEffect(() => {
    if (!running || introPart || !openKey) return;
    let watch: ClockState = { remainingMs: 1e12, last: clockSample() };
    const tick = () => {
      const { hidden } = watch.last;
      const { state: next, deductedMs } = advanceClock(watch, clockSample());
      watch = next;
      if (!hidden) times.current[openKey] = (times.current[openKey] ?? 0) + deductedMs / 1000;
    };
    const timer = setInterval(tick, CLOCK_TICK_MS);
    // Chốt giờ đúng lúc chuyển tab, để vài giây ở tab khác không cộng vào câu này.
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", tick); tick(); };
  }, [running, introPart, openKey]);

  // Chế độ Luyện có gợi ý: mỗi khi sang một phần mới chưa xem hướng dẫn thì dừng ở màn hướng dẫn phần đó.
  useEffect(() => {
    if (!running || !practice) return;
    if (!seenParts.current.has(activePart)) setIntroPart(activePart);
  }, [running, practice, activePart]);

  useEffect(() => { if (timed && left === 0 && !over) { setOver(true); setAsking(true); } }, [left, timed, over]);
  useEffect(() => { if (asking) dialog.current?.showModal(); else dialog.current?.close(); }, [asking]);

  const answer = useCallback((key: string, value: RawAnswer) => setAnswers((a) => ({ ...a, [key]: value })), []);
  const onHint = useCallback((key: string, hint: ExamHint) => setHints((h) => ({ ...h, [key]: hint })), []);
  const onListenProgress = useCallback((phase: ListenPhase, leftSec: number) => {
    state.current.listenPhase = phase;
    state.current.left = leftSec;
    setListenPhase(phase);
    setLeft(leftSec);
  }, []);

  const goToStep = useCallback((index: number, groupIdx = 0) => {
    clockRef.current = null;
    state.current.at = index;
    state.current.left = null;
    state.current.listenPhase = null;
    state.current.readPage = exam.steps[index]?.mode === "doc" ? groupIdx : 0;
    setAt(index);
    setLeft(null);
    setListenPhase(null);
    if (exam.steps[index]?.mode === "doc") setReadPage(groupIdx);
    if (over && step.mode !== "doc") setOver(false);
    window.scrollTo(0, 0);
  }, [exam.steps, over, step.mode]);

  const next = useCallback(() => {
    if (last) { setAsking(true); return; }
    goToStep(at + 1, 0);
  }, [last, at, goToStep]);

  const prev = useCallback(() => {
    if (at > 0) goToStep(at - 1, 0);
  }, [at, goToStep]);

  const canJumpTo = useCallback((entry: SheetEntry) => {
    if (practice) return true;
    if (step.mode === "doc" || step.mode === "viet") return entry.stepIndex === at;
    return false;
  }, [practice, step.mode, at]);

  const onJump = useCallback((entry: SheetEntry) => {
    if (entry.stepIndex !== at) goToStep(entry.stepIndex, entry.groupIndex);
    else if (step.mode === "doc") setReadPage(entry.groupIndex);
    requestAnimationFrame(() => document.getElementById(`cau-khoi-${entry.key}`)?.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, [at, step.mode, goToStep]);

  // Vừa trả lời xong là lưu, để tải lại trang ngay sau đó vẫn còn.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => void save(), 800);
    return () => clearTimeout(timer);
  }, [answers, running, save]);
  // Sang phần mới, đổi nhóm đọc hoặc vừa nghe xong một đoạn thì lưu ngay.
  const savedAt = useRef(at);
  const savedGroup = useRef(readPage);
  const savedPhase = useRef(listenPhase);
  useEffect(() => {
    const pickedNow = listenPhase === "pick" && savedPhase.current !== "pick";
    if (savedAt.current !== at || (step.mode === "doc" && savedGroup.current !== readPage) || pickedNow) {
      savedAt.current = at;
      savedGroup.current = readPage;
      savedPhase.current = listenPhase;
      void save();
    } else {
      savedPhase.current = listenPhase;
    }
  }, [at, readPage, listenPhase, step.mode, save]);

  async function submit() {
    setSending(true);
    // Kết quả hiện ngay trên địa chỉ này nên trình duyệt giữ nguyên chỗ đang cuộn: đưa về đầu để thấy điểm trước.
    if (await save(true)) { window.scrollTo(0, 0); router.refresh(); return; }
    setSending(false);
  }
  const pause = () => { if (timed && !over) syncClock(); setSheetOpen(false); setRunning(false); void save(); };

  const kind = EXAMS[exam.set].kind;
  const family = familyOf(exam.set), four = family !== "toeic";
  const speaking = kind === "noi";
  const hasAudio = kind === "nghe-doc" || speaking || four;
  const hasMic = speaking || four;
  const { href: backHref, name: familyName } = FAMILIES[family];
  const backLabel = `Về ${familyName}`;
  const total = exam.total;
  const place = step.mode === "doc" ? PART_NAME[activePart] : PART_NAME[step.part];
  const currentPartCount = parts.find((p) => p.part === (introPart ?? activePart))?.count ?? 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 px-2 pt-2 sm:px-5 sm:pt-3">
        <div className="giay mx-auto flex min-h-15 max-w-[71rem] items-center gap-2 rounded-[22px]! px-3 py-1.5 sm:gap-4 sm:px-4">
          {running ? <button type="button" className="noi min-h-11 shrink-0 px-1" onClick={pause}>Tạm dừng</button> : <Link href={backHref} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-o px-1 font-semibold text-cam-chu hover:bg-ke/70 sm:px-2"><Icon name="back" />{backLabel}</Link>}
          <h1 className="min-w-0 flex-1 truncate text-center text-base sm:text-lg">
            {SET_NAME[exam.set]}
            {practice && <span className="ml-2 hidden rounded-full bg-vang/40 px-3 py-0.5 font-sans text-sm font-semibold sm:inline">Luyện có gợi ý</span>}
          </h1>
          <span className="inline-flex shrink-0 items-center gap-1.5 tabular-nums">
            {practice && running
              ? <span className="text-sm text-chu-phu">Không giới hạn giờ</span>
              : seconds !== null && running
                ? (over ? <span className="font-semibold text-sai">Quá giờ</span> : <span role="timer" aria-label="Thời gian còn lại" className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${seconds < 300 ? "bg-sai-nhat text-sai" : "bg-nen"}`}><Icon name="clock" className="size-5" />Còn {clock(seconds)}</span>)
                : <span className="px-1 font-semibold text-chu-phu">{count}/{total} câu</span>}
          </span>
        </div>
      </header>

      {problem && <p role="alert" className="khung py-3 font-semibold text-sai">{problem}</p>}

      {!running ? (
        <main className="khung max-w-4xl! flex-1 pb-16 pt-6 sm:pt-10">
          <div className="relative rounded-[30px] bg-troi/45 px-5 pb-8 pt-6 sm:px-9 sm:pb-10 sm:pt-8 sm:pr-64">
          <Art name={fresh ? "c-thi" : "c-ngu"} eager className="nhay-len pointer-events-none absolute -bottom-1 right-4 hidden h-60 w-auto sm:block" />
          <p className="font-semibold">{EXAM_MODE_INFO[exam.mode].name} · {SET_NAME[exam.set]}</p>
          <h2 className="mt-1 text-[2rem] leading-tight sm:text-[2.75rem]">{fresh ? "Phòng thi thử" : "Đang tạm dừng"}</h2>
          <p className="mt-3 text-lg">{modeSummary(exam.set, exam.mode)}</p>
          {fresh ? (
            <ul className="mt-4 list-disc space-y-1.5 pl-6">
              {kind === "nghe-doc" && <>
                <li>Phần nghe: {practice ? "bấm nghe và nghe lại tự do, có gợi ý từng câu không lộ đáp án." : "mỗi đoạn phát một lần rồi tự sang câu, không quay lại được."}</li>
                <li>Phần đọc: {practice ? "đi lại tự do giữa các câu, không tính giờ." : `${Math.round(EXAMS[exam.set].readingSeconds! / 60)} phút, đi lại tự do qua phiếu trả lời.`}</li>
              </>}
              {speaking && <><li>{practice ? "Xem gợi ý, chuẩn bị xong rồi bấm Bắt đầu nói." : "Máy đếm giờ chuẩn bị rồi tự bật micro. Nói cho tới khi hết giờ hoặc bấm “Nói xong rồi”."}</li><li>Trình duyệt chuyển lời bạn nói thành chữ; trang chỉ lưu phần chữ.</li></>}
              {kind === "viet" && <><li>Năm câu tả ảnh, hai email và một bài nêu ý kiến.{!practice && " Hết giờ mỗi phần sẽ nhắc, sang phần kế không quay lại."}</li></>}
              {four && FOUR_SKILLS[family].map(([relaxed, strict = relaxed]) => <li key={relaxed}>{practice ? relaxed : strict}</li>)}
              <li>Có việc thì bấm Tạm dừng, lúc nào quay lại cũng tiếp đúng chỗ đang dở.</li>
            </ul>
          ) : (
            <p className="mt-4 text-lg">
              Đang ở {place}{step.mode !== "doc" && `, câu ${step.groups[0].from}`}. Đã làm {count} trên {total} câu
              {!practice && seconds !== null && !over && `, còn ${clock(seconds)}`}.
              {step.mode === "nghe" && !practice && (
                listenPhase === "pick"
                  ? ` Đoạn nghe này đã phát xong; vào lại sẽ tiếp tục thời gian chọn đáp án${left !== null ? ` (còn ${Math.max(0, left)} giây)` : ""}.`
                  : " Vào lại thì đoạn nghe này phát từ đầu."
              )}
            </p>
          )}
          {speaking && support !== "ok" && <p role="alert" className="mt-5 font-semibold text-sai">{support === "insecure" ? "Trình duyệt chỉ cho dùng micro khi địa chỉ trang bắt đầu bằng https, hoặc mở ngay trên máy đang chạy trang." : "Trình duyệt này chưa chuyển được giọng nói thành chữ. Bạn mở trang bằng Chrome, Edge hoặc Safari để thi phần Nói."}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="nut nut-chinh nut-to" disabled={speaking && support !== "ok"} onClick={() => { primeAudio(); setRunning(true); }}>{fresh ? "Bắt đầu" : "Làm tiếp"}</button>
            {!fresh && <button type="button" className="nut nut-vien" onClick={() => setAsking(true)}>Nộp bài luôn</button>}
          </div>
          <div className="ke-go absolute inset-x-5 -bottom-2 h-3!" aria-hidden />
          </div>

          <div className="mt-16 space-y-14">
            {fresh && <RoomCheck hasAudio={hasAudio} hasMic={hasMic} micSupport={support} />}
            <PartGuideTabs parts={parts} />
          </div>
        </main>
      ) : introPart ? (
        <PartIntroScreen
          part={introPart}
          countInExam={currentPartCount}
          onContinue={() => { seenParts.current.add(introPart); setIntroPart(null); window.scrollTo(0, 0); }}
        />
      ) : (
        <>
          <main className="khung flex-1 py-6 sm:py-10">
            {practice && (
              <details className="mb-5 giay rounded-[20px]! px-5 py-1.5">
                <summary className="noi inline-flex min-h-11 items-center">Xem hướng dẫn {PART_NAME[activePart]}</summary>
                <div className="pb-3 pt-2"><PartGuideCard part={activePart} countInExam={currentPartCount} /></div>
              </details>
            )}
            {step.mode !== "doc" && <p className="mb-5"><strong>{place}.</strong> {PART_GUIDE[step.part]}</p>}
            {step.mode === "nghe" && <ListeningStep key={step.id} step={step} answers={answers} answer={answer} next={next} examId={exam.id} practice={practice} hints={hints} onHint={onHint} initialPhase={listenPhase} initialLeft={left} onProgress={onListenProgress} />}
            {step.mode === "noi" && <SpeakingStep key={step.id} step={step} answers={answers} answer={answer} next={next} examId={exam.id} practice={practice} hints={hints} onHint={onHint} />}
            {step.mode === "doc" && <ReadingStep key={step.id} step={step} answers={answers} answer={answer} examId={exam.id} practice={practice} hints={hints} onHint={onHint} page={readPage} onPageChange={setReadPage} />}
            {step.mode === "viet" && <WritingStep key={step.id} step={step} answers={answers} answer={answer} examId={exam.id} practice={practice} hints={hints} onHint={onHint} />}
          </main>

          {(timed || step.mode === "nghe" || practice) && (
            <div className="mat-ban sticky bottom-0 z-20 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-5 sm:pb-4">
              <div className="mx-auto max-w-[71rem] overflow-hidden rounded-[24px] bg-mat shadow-[0_5px_0_var(--color-mep),var(--shadow-day)]">
              <AnswerSheet
                open={sheetOpen}
                onClose={() => setSheetOpen(false)}
                entries={entries}
                answers={answers}
                currentStepIndex={at}
                currentGroupIndex={step.mode === "doc" ? readPage : undefined}
                practice={practice}
                canJumpTo={canJumpTo}
                onJump={onJump}
              />
              <div className="flex flex-wrap items-center gap-3 px-3 py-3 sm:px-5">
                <button type="button" className="nut nut-vien px-3! text-sm tabular-nums" aria-expanded={sheetOpen} onClick={() => setSheetOpen((v) => !v)}>
                  Phiếu trả lời ({count}/{total})
                </button>
                {practice && step.mode === "nghe" && at > 0 && (
                  <button type="button" className="nut nut-vien px-3! text-sm" onClick={prev}>Câu trước</button>
                )}
                <button type="button" className={`nut ml-auto ${step.mode === "viet" || last ? "nut-chinh" : "nut-vien"}`} onClick={next}>
                  {last ? "Nộp bài" : step.mode === "nghe" ? "Sang câu sau" : "Xong phần này"}
                </button>
              </div>
              </div>
            </div>
          )}
        </>
      )}

      <dialog ref={dialog} onClose={() => setAsking(false)} aria-labelledby="hoi-nop" className="m-auto w-[min(30rem,calc(100vw-2rem))] giay p-6 text-chu sm:p-8">
        <h2 id="hoi-nop" className="text-2xl">{over ? "Đã hết giờ như thi thật" : practice ? "Kết thúc bài luyện?" : "Nộp bài?"}</h2>
        <p className="mt-2">
          {total - count > 0 ? `Còn ${total - count} câu chưa làm${practice ? "" : ", sẽ tính là sai"}.` : `Bạn đã làm đủ ${total} câu.`}
          {" "}
          {over ? "Bạn có thể làm nốt, kết quả sẽ ghi là làm quá giờ." : practice ? `Bài luyện không quy ra điểm ${familyName}, nộp xong sẽ mở toàn bộ đáp án và lời giải.` : "Nộp rồi thì không sửa được nữa."}
        </p>
        {problem && <p role="alert" className="mt-3 font-semibold text-sai">{problem}</p>}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" autoFocus className="nut nut-vien" onClick={() => setAsking(false)}>{over ? "Làm nốt" : "Quay lại"}</button>
          <button type="button" className="nut nut-chinh" disabled={sending} onClick={() => void submit()}>{sending ? "Đang chấm…" : "Nộp và xem kết quả"}</button>
        </div>
      </dialog>
    </div>
  );
}
