"use client";
import { useEffect, useRef, useState } from "react";
import { advanceClock, CLOCK_TICK_MS, clockSample, remainingSeconds, type ClockState } from "@/lib/exam-clock.ts";
import type { ExamHint } from "@/lib/exam-hint.ts";
import type { Group, ListenPhase, RawAnswer, Step } from "@/lib/exam-store.ts";
import { PART_GUIDE, PART_NAME } from "@/lib/labels.ts";
import { Sentence } from "../ui.tsx";
import { playSound, SoundButton } from "../player/audio.tsx";
import { Passages, Photo } from "../player/passage.tsx";
import { Options } from "../player/question.tsx";
import { useSpeech } from "../player/speech.tsx";
import { HintBox } from "./hint-box.tsx";

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export type HintProps = {
  examId: string;
  practice: boolean;
  hints: Record<string, ExamHint>;
  onHint: (key: string, hint: ExamHint) => void;
};

type Common = HintProps & { step: Step; answers: Record<string, RawAnswer>; answer: (key: string, value: RawAnswer) => void; next: () => void };

export const filled = (a: RawAnswer | undefined) => a !== null && a !== undefined && a !== "";
const LETTERS = "ABCDEFGHIJKL";
const sameList = (a?: string[], b?: string[]) => a?.join("|") === b?.join("|");

/** Câu điền chữ: ô gõ nằm ngay tại chỗ trống trong câu. */
function GapLine({ id, number, text, value, onChange }: { id: string; number: number; text: string; value: string; onChange: (v: string) => void }) {
  const [before, after = ""] = text.split("___");
  return (
    <p id={id} className="text-lg leading-[3.4rem]">
      <span className="mr-2 font-bold tabular-nums">{number}.</span>
      <span lang="en" className="text-xl">
        {before}
        <input type="text" aria-label={`Câu ${number}, điền chỗ trống`} value={value} maxLength={80} onChange={(e) => onChange(e.target.value)}
          autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} className="mx-1 inline-block w-44! max-w-full py-1! text-lg! font-semibold" />
        {after}
      </span>
    </p>
  );
}

/** Các câu của một nhóm, dùng cho cả phần nghe và phần đọc: chọn đáp án, chọn trong danh sách dùng chung, điền chữ. */
export function GroupQuestions({ group, answers, answer, examId, practice, hints, onHint }: HintProps & { group: Group; answers: Common["answers"]; answer: Common["answer"] }) {
  return (
    <div>
      {group.items.map((item, i) => {
        const before = group.items[i - 1];
        const newLead = !!item.lead && item.lead !== before?.lead;
        const next = group.items.findIndex((x, k) => k > i && x.lead !== item.lead);
        const last = group.from + (next < 0 ? group.items.length : next) - 1;
        const long = (item.options?.length ?? 0) > 4;
        const picked = typeof answers[item.key] === "number" ? (answers[item.key] as number) : undefined;
        const tight = item.kind === "write" && before?.kind === "write" && !newLead;
        return (
          <div key={item.key} className={i === 0 ? "" : tight ? "mt-2" : newLead ? "mt-12" : "mt-10"}>
            {newLead && <p className="mb-5 border-l-4 border-bang bg-bang-nhat px-4 py-3"><strong className="tabular-nums">Câu {group.from + i}{last > group.from + i && `–${last}`}.</strong> {item.lead}</p>}
            {long && (newLead || !sameList(before?.options, item.options)) && (
              <ol lang="en" className="mb-6 space-y-1.5 rounded-khoi border border-ke bg-mat p-4 text-lg leading-snug">
                {item.options!.map((o, k) => <li key={o} className="flex gap-3"><strong className="w-5 shrink-0 text-bang">{LETTERS[k]}</strong><span>{o}</span></li>)}
              </ol>
            )}
            <section id={`cau-khoi-${item.key}`} aria-labelledby={`cau-${item.key}`} className="scroll-mt-24">
              {item.image && <div className="mb-4"><Photo image={item.image} /></div>}
              {item.kind === "write" ? (
                <GapLine id={`cau-${item.key}`} number={group.from + i} text={item.given!} value={typeof answers[item.key] === "string" ? (answers[item.key] as string) : ""} onChange={(v) => answer(item.key, v)} />
              ) : (
                <>
                  <h2 id={`cau-${item.key}`} className="mb-3 text-lg font-normal!">
                    <span className="mr-2 font-bold tabular-nums">{group.from + i}.</span>
                    {item.kind === "hear" ? "Chọn câu đúng" : <span lang="en" className="text-xl">{item.sentence ? <Sentence text={item.sentence} fill={picked === undefined ? undefined : long ? LETTERS[picked] : item.options![picked]} /> : item.ask}</span>}
                  </h2>
                  {long ? (
                    <select aria-label={`Câu ${group.from + i}, chọn một mục trong danh sách`} value={picked ?? ""} onChange={(e) => answer(item.key, e.target.value === "" ? null : Number(e.target.value))} className="max-w-xl">
                      <option value="">Chọn một mục</option>
                      {item.options!.map((o, k) => <option key={o} value={k} lang="en">{LETTERS[k]}. {o}</option>)}
                    </select>
                  ) : <Options name={item.key} options={item.options!} index={picked} pick={(v) => answer(item.key, v)} busy={false} />}
                </>
              )}
              {practice && <HintBox examId={examId} itemKey={item.key} cached={hints[item.key]} onLoaded={onHint} />}
            </section>
          </div>
        );
      })}
    </div>
  );
}

type ListeningProps = Common & {
  initialPhase?: ListenPhase | null;
  initialLeft?: number | null;
  onProgress?: (phase: ListenPhase, left: number) => void;
};

/** Phần nghe: thi thật thì băng phát một lần rồi tự sang câu; luyện có gợi ý thì nghe lại tự do. */
export function ListeningStep({ step, answers, answer, next, examId, practice, hints, onHint, initialPhase, initialLeft, onProgress }: ListeningProps) {
  const group = step.groups[0];
  const initPhase: ListenPhase = initialPhase === "pick" ? "pick" : initialPhase === "play" ? "play" : "wait";
  const initLeft =
    initPhase === "pick"
      ? (initialLeft !== null && initialLeft !== undefined && initialLeft > 0 ? Math.min(initialLeft, step.seconds!) : step.seconds!)
      : initPhase === "wait"
        ? (initialLeft !== null && initialLeft !== undefined && initialLeft > 0 ? Math.min(initialLeft, step.prep!) : step.prep!)
        : step.seconds!;

  const [phase, setPhase] = useState<ListenPhase>(initPhase);
  const [left, setLeft] = useState(initLeft);
  const [round, setRound] = useState(0);
  const leftRef = useRef(initLeft);
  const go = useRef(next);
  const report = useRef(onProgress);
  useEffect(() => { go.current = next; report.current = onProgress; });

  const enterPlay = () => {
    leftRef.current = step.seconds!;
    setLeft(step.seconds!);
    setPhase("play");
  };

  useEffect(() => {
    if (!practice) report.current?.(phase, left);
  }, [practice, phase, left]);

  useEffect(() => {
    if (practice) return;
    if (phase === "play") {
      return playSound(group, 1, (failed) => {
        if (failed) {
          setPhase("failed");
        } else {
          leftRef.current = step.seconds!;
          setLeft(step.seconds!);
          setPhase("pick");
        }
      });
    }
  }, [practice, phase, group, round, step.seconds]);

  useEffect(() => {
    if (practice || (phase !== "pick" && phase !== "wait")) return;
    const startSec = Math.max(0, leftRef.current);
    let state: ClockState = { remainingMs: startSec * 1000, last: clockSample() };
    const sync = () => {
      state = advanceClock(state, clockSample()).state;
      const nextSec = remainingSeconds(state.remainingMs);
      leftRef.current = nextSec;
      setLeft(nextSec);
    };
    const timer = setInterval(sync, CLOCK_TICK_MS);
    document.addEventListener("visibilitychange", sync);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [practice, phase]);

  useEffect(() => {
    if (practice || left > 0) return;
    if (phase === "wait") enterPlay();
    if (phase === "pick") go.current();
  }, [practice, left, phase]);

  return (
    <div className="space-y-6">
      {practice ? (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-o border border-ke bg-mat px-4 py-3">
          <SoundButton sound={group} label="Nghe đoạn này" />
          <span className="flex-1 text-sm text-chu-phu">Chế độ luyện: bấm để nghe và nghe lại bao nhiêu lần tùy thích, xong thì bấm “Sang câu sau”.</span>
        </div>
      ) : (
        <p role="status" className="flex min-h-13 items-center gap-3 rounded-o border border-ke bg-mat px-4 py-2">
          {phase === "wait" ? <><span className="flex-1">{group.items.length > 1 ? "Đọc trước câu hỏi" : "Chuẩn bị nghe"}, băng chạy sau <strong className="whitespace-nowrap tabular-nums">{Math.max(0, left)} giây</strong></span>{step.prep! > 5 && <button type="button" className="noi min-h-11 shrink-0" onClick={enterPlay}>Phát luôn</button>}</>
            : phase === "play" ? <><span className="nhip size-3 rounded-full bg-bang" aria-hidden />Đang phát, chỉ một lần</>
            : phase === "pick" ? <span>Chọn đáp án, sang câu sau <strong className="whitespace-nowrap tabular-nums">{Math.max(0, left)} giây</strong></span>
            : <><span className="flex-1">Chưa phát được đoạn nghe.</span><button type="button" className="nut nut-chinh shrink-0" onClick={() => { enterPlay(); setRound((n) => n + 1); }}>Phát lại</button></>}
        </p>
      )}
      <GroupQuestions group={group} answers={answers} answer={answer} examId={examId} practice={practice} hints={hints} onHint={onHint} />
    </div>
  );
}

/** Phần đọc: đi lại tự do giữa các trang câu hỏi. */
export function ReadingStep({ step, answers, answer, examId, practice, hints, onHint, page, onPageChange }: Omit<Common, "next"> & { page: number; onPageChange: (to: number) => void }) {
  const safePage = Math.min(Math.max(0, page), step.groups.length - 1);
  const group = step.groups[safePage];
  const top = useRef<HTMLDivElement>(null);
  const turn = (to: number) => {
    onPageChange(to);
    requestAnimationFrame(() => { window.scrollTo(0, 0); top.current?.focus({ preventScroll: true }); });
  };
  const wide = group.passages.length > 0;
  return (
    <div ref={top} tabIndex={-1} className="outline-none!">
      <nav aria-label="Các nhóm câu" className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {step.groups.map((g, i) => {
          const done = g.items.filter((q) => filled(answers[q.key])).length;
          const to = g.from + g.items.length - 1;
          return (
            <button key={g.key} type="button" aria-current={i === safePage ? "page" : undefined} onClick={() => turn(i)}
              className="min-h-11 shrink-0 rounded-o border border-vien bg-mat px-3 tabular-nums hover:bg-bang-nhat aria-[current=page]:border-bang aria-[current=page]:bg-bang aria-[current=page]:font-semibold aria-[current=page]:text-white">
              {g.from}{to > g.from && `–${to}`}{done < g.items.length && <span className="ml-1.5 inline-block w-3 border-b-3 border-current align-middle"><span className="sr-only">còn câu chưa làm</span></span>}
            </button>
          );
        })}
      </nav>
      <p className="mt-1 text-sm text-chu-phu">Nhóm có gạch ngang là còn câu chưa làm.</p>
      <p className="mt-5"><strong>{PART_NAME[group.part]}.</strong> {PART_GUIDE[group.part]}</p>
      <div className={`mt-6 ${wide ? "grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:gap-12" : "max-w-3xl"}`}>
        {wide && <Passages list={group.passages} />}
        <div>
          <GroupQuestions group={group} answers={answers} answer={answer} examId={examId} practice={practice} hints={hints} onHint={onHint} />
          <div className="mt-10 flex gap-3">
            {safePage > 0 && <button type="button" className="nut nut-vien" onClick={() => turn(safePage - 1)}>Nhóm trước</button>}
            {safePage < step.groups.length - 1 && <button type="button" className="nut nut-chinh ml-auto" onClick={() => turn(safePage + 1)}>Nhóm sau</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WritingStep({ step, answers, answer, examId, practice, hints, onHint }: Omit<Common, "next">) {
  const many = step.groups.length > 1;
  return (
    <div className="space-y-12">
      {step.groups.map((g) => {
        const item = g.items[0];
        const text = typeof answers[item.key] === "string" ? (answers[item.key] as string) : "";
        const words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
        const field = (
          <div id={`cau-khoi-${item.key}`} className="scroll-mt-24 space-y-4">
            <h2 className="text-lg"><span className="mr-2 tabular-nums">{g.from}.</span>{item.ask}</h2>
            {item.image && <Photo image={item.image} />}
            {item.cue && <p lang="en" className="text-xl leading-snug">{item.cue}</p>}
            {item.words && <p className="text-lg">Dùng hai chữ: <strong lang="en">{item.words.join(", ")}</strong></p>}
            {practice && <HintBox examId={examId} itemKey={item.key} cached={hints[item.key]} onLoaded={onHint} />}
            <label className="block">
              <span className="mb-1 flex justify-between gap-4"><span className="font-semibold">Bài của bạn</span>{!many && <span className="text-sm text-chu-phu tabular-nums">{words} chữ</span>}</span>
              <textarea lang="en" rows={many ? 2 : 14} maxLength={6000} value={text} onChange={(e) => answer(item.key, e.target.value)} spellCheck={false} autoCorrect="off" autoComplete="off" className="text-lg! leading-relaxed" />
            </label>
          </div>
        );
        return g.passages.length ? <div key={g.key} className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:gap-12"><Passages list={g.passages} />{field}</div> : <div key={g.key} className="max-w-3xl">{field}</div>;
      })}
    </div>
  );
}

/** Phần nói: nghe câu hỏi, chuẩn bị, rồi máy tự bật micro đúng số giây. */
export function SpeakingStep({ step, answer, next, examId, practice, hints, onHint }: Common) {
  const group = step.groups[0];
  const item = group.items[0];
  // Có bảng thông tin thì được xem trước, sau đó mới nghe câu hỏi.
  const readFirst = step.prep! > 10 && group.passages.length > 0;
  const cue = item.kind === "speak" && !!item.cue;
  const [phase, setPhase] = useState<"ask" | "prep" | "talk" | "saving">(readFirst || !cue ? "prep" : "ask");
  const [left, setLeft] = useState(step.prep!);
  const heard = useRef("");
  const speech = useSpeech((list) => { heard.current = list[0] ?? ""; });
  const act = useRef({ next, answer, speech });
  useEffect(() => { act.current = { next, answer, speech }; });

  useEffect(() => {
    if (phase === "ask") return playSound(group, 1, () => { if (readFirst) { setLeft(step.seconds!); setPhase("talk"); } else setPhase("prep"); });
    if (phase === "talk") act.current.speech.start();
    if (phase === "saving") {
      act.current.speech.stop();
      const timer = setTimeout(() => { act.current.answer(item.key, heard.current); act.current.next(); }, 1500);
      return () => clearTimeout(timer);
    }
    if (practice && phase === "prep") return;
    let state: ClockState = { remainingMs: (phase === "prep" ? step.prep! : step.seconds!) * 1000, last: clockSample() };
    const sync = () => {
      state = advanceClock(state, clockSample()).state;
      setLeft(remainingSeconds(state.remainingMs));
    };
    const timer = setInterval(sync, CLOCK_TICK_MS);
    document.addEventListener("visibilitychange", sync);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [phase, group, item.key, readFirst, step.prep, step.seconds, practice]);

  useEffect(() => {
    if (practice && phase === "prep") return;
    if (left > 0) return;
    if (phase === "prep") { if (readFirst && cue) setPhase("ask"); else { setLeft(step.seconds!); setPhase("talk"); } }
    if (phase === "talk") setPhase("saving");
  }, [left, phase, readFirst, cue, step.seconds, practice]);

  return (
    <div className="space-y-6">
      <p role="status" className={`flex min-h-13 items-center gap-3 rounded-o border px-4 py-2 ${phase === "talk" ? "border-sai bg-sai-nhat font-semibold text-sai" : "border-ke bg-mat"}`}>
        {phase === "ask" ? "Nghe câu hỏi"
          : phase === "prep" ? (practice ? "Chế độ luyện: đọc gợi ý và chuẩn bị xong thì bấm Bắt đầu nói." : <>{readFirst ? "Xem thông tin" : "Chuẩn bị"}, còn <strong className="tabular-nums">{Math.max(0, left)} giây</strong></>)
          : phase === "talk" ? <><span className="nhip size-3 rounded-full bg-sai" aria-hidden />Nói đi, micro đang bật, còn <span className="tabular-nums">{Math.max(0, left)} giây</span></> : "Đang lưu câu trả lời"}
      </p>
      {item.kind === "read" ? <><h2 className="text-lg">Đọc to đoạn này</h2><p lang="en" className="max-w-3xl text-2xl leading-relaxed">{item.text}</p></> : (
        <>
          <h2 className="text-lg">{item.ask}</h2>
          {item.image && <Photo image={item.image} />}
          {cue && (!readFirst || phase !== "prep" || practice) && <p lang="en" className="text-2xl leading-snug">{item.cue}</p>}
          {group.passages.length > 0 && <Passages list={group.passages} />}
        </>
      )}
      {practice && <HintBox examId={examId} itemKey={item.key} cached={hints[item.key]} onLoaded={onHint} />}
      {phase === "talk" && speech.live && <p lang="en" className="text-lg text-chu-phu" aria-hidden>{speech.live}</p>}
      {speech.problem && <p role="alert" className="font-semibold text-sai">{speech.problem}</p>}
      {phase === "talk" && <button type="button" className="nut nut-vien" onClick={() => setPhase("saving")}>Nói xong rồi</button>}
      {phase === "prep" && (practice || !readFirst) && (
        <button type="button" className={practice ? "nut nut-chinh" : "nut nut-vien"} onClick={() => { setLeft(step.seconds!); setPhase("talk"); }}>
          {practice ? "Bắt đầu nói" : "Nói luôn, không cần chờ"}
        </button>
      )}
    </div>
  );
}
