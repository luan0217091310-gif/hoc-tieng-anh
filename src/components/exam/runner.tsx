"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { advanceClock, CLOCK_TICK_MS, clockSample, remainingSeconds, type ClockState } from "@/lib/exam-clock.ts";
import type { ExamView, RawAnswer, SaveInput } from "@/lib/exam-store.ts";
import { EXAMS } from "@/lib/exam.ts";
import { PART_GUIDE, PART_NAME, SET_NAME } from "@/lib/labels.ts";
import { primeAudio } from "../player/audio.tsx";
import { useSpeechSupport } from "../player/speech.tsx";
import { clock, ListeningStep, ReadingStep, SpeakingStep, WritingStep } from "./steps.tsx";

const filled = (a: RawAnswer | undefined) => a !== null && a !== undefined && a !== "";

export function ExamRunner({ exam }: { exam: ExamView }) {
  const router = useRouter();
  const [at, setAt] = useState(Math.min(exam.step, exam.steps.length - 1));
  const [answers, setAnswers] = useState(exam.answers);
  const [left, setLeft] = useState<number | null>(exam.left);
  const [over, setOver] = useState(exam.over);
  const [running, setRunning] = useState(false);
  const [asking, setAsking] = useState(false);
  const [problem, setProblem] = useState<string>();
  const [sending, setSending] = useState(false);
  const support = useSpeechSupport();
  const dialog = useRef<HTMLDialogElement>(null);
  const state = useRef({ at, answers, left, over });
  const clockRef = useRef<{ stepId: string; clock: ClockState } | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const step = exam.steps[at];
  const last = at === exam.steps.length - 1;
  const timed = step.mode === "doc" || step.mode === "viet";
  const seconds = timed ? left ?? step.seconds! : null;
  const count = useMemo(() => Object.values(answers).filter(filled).length, [answers]);
  const fresh = exam.step === 0 && count === 0 && at === 0 && left === null;
  useEffect(() => { state.current = { at, answers, left, over }; });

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
    const { at: step, ...rest } = state.current;
    return { step, ...rest, ...(finish ? { finish } : {}) };
  }, []);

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

  useEffect(() => { if (timed && left === 0 && !over) { setOver(true); setAsking(true); } }, [left, timed, over]);
  useEffect(() => { if (asking) dialog.current?.showModal(); else dialog.current?.close(); }, [asking]);

  const answer = useCallback((key: string, value: RawAnswer) => setAnswers((a) => ({ ...a, [key]: value })), []);
  const next = useCallback(() => {
    if (last) { setAsking(true); return; }
    clockRef.current = null;
    setAt((n) => n + 1); setLeft(null);
    if (over && step.mode !== "doc") setOver(false);
    window.scrollTo(0, 0);
  }, [last, over, step.mode]);
  // Vừa trả lời xong là lưu, để tải lại trang ngay sau đó vẫn còn.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => void save(), 800);
    return () => clearTimeout(timer);
  }, [answers, running, save]);
  // Sang phần mới là lưu ngay.
  const savedAt = useRef(at);
  useEffect(() => { if (savedAt.current !== at) { savedAt.current = at; void save(); } }, [at, save]);

  async function submit() {
    setSending(true);
    if (await save(true)) { router.refresh(); return; }
    setSending(false);
  }
  const pause = () => { if (timed && !over) syncClock(); setRunning(false); void save(); };

  const speaking = EXAMS[exam.set].kind === "noi";
  const total = exam.total;
  const place = step.mode === "doc" ? "Phần đọc" : PART_NAME[step.part];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          {running ? <button type="button" className="noi min-h-11" onClick={pause}>Tạm dừng</button> : <Link href="/toeic" className="noi inline-flex min-h-11 items-center">Về TOEIC</Link>}
          <h1 className="min-w-0 flex-1 truncate text-center text-base">{SET_NAME[exam.set]}</h1>
          <span className="shrink-0 tabular-nums">{seconds !== null && running ? (over ? <span className="font-semibold text-sai">Quá giờ</span> : <span role="timer" aria-label="Thời gian còn lại">Còn {clock(seconds)}</span>) : <span className="text-chu-phu">{count}/{total} câu</span>}</span>
        </div>
      </header>

      {problem && <p role="alert" className="khung py-3 font-semibold text-sai">{problem}</p>}

      {!running ? (
        <main className="khung max-w-3xl! flex-1 py-10 sm:py-16">
          <h2 className="text-3xl">{fresh ? "Trước khi thi" : "Đang tạm dừng"}</h2>
          {fresh ? (
            <ul className="mt-5 list-disc space-y-2 pl-6 text-lg">
              {EXAMS[exam.set].kind === "nghe-doc" && <><li>Phần nghe: mỗi đoạn phát một lần rồi tự sang câu, không quay lại được. Bạn mở loa hoặc cắm tai nghe trước.</li><li>Phần đọc: {Math.round(EXAMS[exam.set].readingSeconds! / 60)} phút, làm câu nào trước cũng được.</li></>}
              {speaking && <><li>Máy đếm giờ chuẩn bị rồi tự bật micro. Nói cho tới khi hết giờ hoặc bấm “Nói xong rồi”.</li><li>Trình duyệt chuyển lời bạn nói thành chữ. Trang chỉ lưu phần chữ, không lưu ghi âm.</li></>}
              {EXAMS[exam.set].kind === "viet" && <><li>Năm câu tả ảnh 8 phút, mỗi email 10 phút, bài nêu ý kiến 30 phút.</li><li>Xong một phần là sang phần kế, không quay lại.</li></>}
              <li>Có việc thì cứ tạm dừng. Đồng hồ dừng theo, lúc nào quay lại làm tiếp cũng được.</li>
            </ul>
          ) : (
            <p className="mt-4 text-lg">Đang ở {place}{step.mode !== "doc" && `, câu ${step.groups[0].from}`}. Đã làm {count} trên {total} câu{seconds !== null && !over && `, còn ${clock(seconds)}`}.{step.mode === "nghe" && " Vào lại thì đoạn nghe này phát từ đầu."}</p>
          )}
          {speaking && support !== "ok" && <p role="alert" className="mt-5 font-semibold text-sai">{support === "insecure" ? "Trình duyệt chỉ cho dùng micro khi địa chỉ trang bắt đầu bằng https, hoặc mở ngay trên máy đang chạy trang." : "Trình duyệt này chưa chuyển được giọng nói thành chữ. Bạn mở trang bằng Chrome, Edge hoặc Safari để thi phần Nói."}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="nut nut-chinh" disabled={speaking && support !== "ok"} onClick={() => { primeAudio(); setRunning(true); }}>{fresh ? "Bắt đầu" : "Làm tiếp"}</button>
            {!fresh && <button type="button" className="nut nut-vien" onClick={() => setAsking(true)}>Nộp bài luôn</button>}
          </div>
        </main>
      ) : (
        <>
          <main className="khung flex-1 py-6 sm:py-10">
            {step.mode !== "doc" && <p className="mb-5"><strong>{place}.</strong> {PART_GUIDE[step.part]}</p>}
            {step.mode === "nghe" && <ListeningStep key={step.id} step={step} answers={answers} answer={answer} next={next} />}
            {step.mode === "noi" && <SpeakingStep key={step.id} step={step} answers={answers} answer={answer} next={next} />}
            {step.mode === "doc" && <ReadingStep key={step.id} step={step} answers={answers} answer={answer} />}
            {step.mode === "viet" && <WritingStep key={step.id} step={step} answers={answers} answer={answer} />}
          </main>
          {(timed || step.mode === "nghe") && (
            <div className="sticky bottom-0 z-10 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
              <div className="khung flex items-center gap-4 py-3">
                <span className="tabular-nums text-chu-phu">Đã làm {count}/{total} câu</span>
                <button type="button" className={`nut ml-auto ${step.mode === "viet" ? "nut-chinh" : "nut-vien"}`} onClick={next}>{last ? "Nộp bài" : step.mode === "nghe" ? "Sang câu sau" : "Xong phần này"}</button>
              </div>
            </div>
          )}
        </>
      )}

      <dialog ref={dialog} onClose={() => setAsking(false)} aria-labelledby="hoi-nop" className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-khoi border border-ke bg-mat p-6 text-chu backdrop:bg-bang-dam/60">
        <h2 id="hoi-nop" className="text-xl">{over ? "Đã hết giờ như thi thật" : "Nộp bài?"}</h2>
        <p className="mt-2">{total - count > 0 ? `Còn ${total - count} câu chưa làm, sẽ tính là sai.` : `Bạn đã làm đủ ${total} câu.`} {over ? "Bạn có thể làm nốt, kết quả sẽ ghi là làm quá giờ." : "Nộp rồi thì không sửa được nữa."}</p>
        {problem && <p role="alert" className="mt-3 font-semibold text-sai">{problem}</p>}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" autoFocus className="nut nut-vien" onClick={() => setAsking(false)}>{over ? "Làm nốt" : "Quay lại"}</button>
          <button type="button" className="nut nut-chinh" disabled={sending} onClick={() => void submit()}>{sending ? "Đang chấm…" : "Nộp và xem kết quả"}</button>
        </div>
      </dialog>
    </div>
  );
}
