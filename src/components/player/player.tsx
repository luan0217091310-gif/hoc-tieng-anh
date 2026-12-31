"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { AnswerInput, AnswerResult, ClientItem, Reveal, StudyView } from "@/lib/study.ts";
import { SKILL_NAME } from "@/lib/labels.ts";
import { chime } from "@/lib/tieng.ts";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { Dictionary, Tap } from "../reader.tsx";
import { Art } from "../tranh.tsx";
import { Buddy, moodOf } from "./buddy.tsx";
import { justFinished } from "./celebrate.tsx";
import type { SaveRef } from "./compose.tsx";
import { Feedback } from "./feedback.tsx";
import { Passages } from "./passage.tsx";
import { Question, type Draft } from "./question.tsx";

const draftOf = (item: ClientItem | null): Draft => ({ text: item?.work?.text ?? "", order: [], heard: [], work: item?.work });
const SPOKEN: ClientItem["kind"][] = ["read", "say", "speak", "talk"];
const passagesOf = (item: ClientItem) => [...(item.passage ? [item.passage] : []), ...(item.more ?? [])];

function toAnswer(item: ClientItem, draft: Draft): AnswerInput["answer"] | null {
  switch (item.kind) {
    case "choice": case "hear": return draft.index === undefined ? null : { type: "choice", index: draft.index };
    case "order": return draft.order.length === item.chunks!.length ? { type: "order", order: draft.order } : null;
    case "write": case "dictation": case "compose": return draft.text.trim() ? { type: "text", text: draft.text.trim() } : null;
    case "talk": return draft.work?.lines?.some((l) => l.who === "ban") ? { type: "done" } : null;
    default: return draft.heard.length ? { type: "speech", heard: draft.heard } : null;
  }
}

export function Player({ initial }: { initial: StudyView }) {
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [draft, setDraft] = useState(() => draftOf(initial.item));
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [next, setNext] = useState<StudyView | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [gaveUp, setGaveUp] = useState(false);
  const [review, setReview] = useState<Reveal["review"] | null>(initial.item?.work?.review ?? null);
  const [showTip, setShowTip] = useState((initial.kind === "lesson" || initial.kind === "preview") && initial.position === 0 && !!initial.tip?.text);
  const flush: SaveRef = useRef(null);
  const [stopping, setStopping] = useState(false);
  const question = useRef<HTMLDivElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);

  const item = view.item;
  const placement = view.kind === "placement";
  const placementLimit = view.skill === "noi" || view.skill === "viet" ? 9 : 12;
  const answer = item && toAnswer(item, draft);

  useEffect(() => { if (reveal) continueButton.current?.focus({ preventScroll: true }); }, [reveal]);

  function advance(to: StudyView) {
    if (to.status === "done") { justFinished(view.id); router.refresh(); return; }
    const samePassage = !!item?.passage && item.passage.body[0] === to.item?.passage?.body[0];
    setView(to); setDraft(draftOf(to.item)); setReveal(null); setNext(null); setReview(to.item?.work?.review ?? null);
    requestAnimationFrame(() => {
      if (samePassage) question.current?.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
      question.current?.focus({ preventScroll: true });
    });
  }

  async function post<T>(path: string, body: unknown): Promise<T | null> {
    if (sending || reveal) return null;
    setSending(true);
    setError(undefined);
    try {
      const response = await fetch(`/api/hoc/${view.id}/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await response.json();
      if (response.ok) return data as T;
      if (response.status === 409 && data.next) advance(data.next); else setError(data.error);
    } catch {
      setError("Chưa gửi được vì mất mạng. Câu trả lời vẫn còn đây, bạn bấm lại khi có mạng.");
    } finally {
      setSending(false);
    }
    return null;
  }

  async function send(value: AnswerInput["answer"]) {
    const result = await post<AnswerResult>("tra-loi", { position: view.position, answer: value } satisfies AnswerInput);
    if (!result) return;
    if (!result.reveal) return advance(result.next);
    if (value.type !== "unknown" && result.reveal.correct !== null) chime(result.reveal.correct ? "dung" : "sai");
    setGaveUp(value.type === "unknown"); setReveal(result.reveal); setNext(result.next);
    if (result.reveal.review) requestAnimationFrame(() => document.getElementById("gop-y")?.scrollIntoView({ block: "start", behavior: "smooth" }));
  }

  async function askReview() {
    const result = await post<NonNullable<Reveal["review"]>>("nhan-xet", { position: view.position, text: draft.text });
    if (!result) return;
    setReview(result);
    requestAnimationFrame(() => document.getElementById("gop-y")?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }

  // Bàn phím: 1–4 chọn đáp án, Enter gửi hoặc sang câu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || showTip || !item) return;
      const target = e.target as HTMLElement;
      // Bảng nghĩa vẫn mở khi tiêu điểm chuyển về bài, kể cả sau khi tra bằng Enter.
      if (document.querySelector("[role=dialog]")) {
        if (e.key === "Enter" && !target.closest("[role=dialog]") && target.matches("button")) e.preventDefault();
        return;
      }
      const typing = target.matches("textarea, input:not([type=radio])");
      if (!reveal && item.options && !typing && /^[1-4]$/.test(e.key) && Number(e.key) <= item.options.length) setDraft((d) => ({ ...d, index: Number(e.key) - 1 }));
      // Bài viết dài cần Enter để xuống dòng; đóng vai có nút riêng.
      if (!reveal && (item.kind === "compose" || item.kind === "talk")) return;
      if (e.key === "Enter" && !e.isComposing && !target.closest("a, button, summary")) {
        e.preventDefault();
        if (reveal && next) advance(next);
        else if (answer) void send(answer);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!item) return null;

  const preview = view.kind === "preview";
  const heading = placement ? `Đo trình độ: ${SKILL_NAME[view.skill!]}` : view.title ? `${preview ? "Xem thử: " : ""}${view.title}` : "Ôn câu từng sai";
  const done = view.position + (reveal ? 1 : 0);
  const passages = passagesOf(item);
  const wide = passages.length > 0;
  const composing = item.kind === "compose";
  const exit = preview ? "/quan-ly" : "/hom-nay";
  async function stop(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!composing || reveal || showTip || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (sending || stopping) return;
    setStopping(true);
    if ((await flush.current?.()) === "failed") setStopping(false);
    else router.push(exit);
  }
  const talkOver = item.kind === "talk" && draft.work?.over;

  const mood = moodOf(item, reveal, gaveUp);
  const keys: [string, string][] = [["1 2 3 4", "Chọn đáp án"], ["Enter", "Trả lời, rồi sang câu sau"], ["Tab", "Đi tới nút kế tiếp"], ["?", "Mở bảng này"]];

  return (
    <Dictionary on={!placement}>
      <Door />
      <div className="flex min-h-dvh flex-col">
        <StudyTop back={exit} stopLong={preview ? undefined : ", để sau học tiếp"} onStop={stop} stopHint="Bài được lưu sau mỗi câu" title={heading} keys={keys}
          place={placement ? `Câu ${view.position + 1}` : view.position < view.fresh ? `Câu ${view.position + 1}/${view.fresh}` : `Làm lại ${view.position - view.fresh + 1}/${view.total - view.fresh}`}
          done={done} total={placement ? placementLimit : view.total} />

        {showTip && view.tip ? (
          <>
            <main className="khung max-w-4xl! flex-1 content-center py-8 sm:py-12">
              <div className="tren-bang bang-go bang-hien px-6 pb-7 pt-6 sm:px-10 sm:pb-10 sm:pt-9">
                <h2 className="text-2xl sm:text-3xl">Trước khi làm</h2>
                <p className="mt-2 max-w-2xl text-lg text-white/90 sm:pr-40">{view.tip.text}</p>
                <ul className="mt-6 space-y-5 sm:pr-44">
                  {view.tip.examples.map(([en, vi]) => (
                    <li key={en}><p lang="en" className="text-2xl leading-snug"><Tap text={en} /></p><p className="text-white/80">{vi}</p></li>
                  ))}
                </ul>
              </div>
              <Art name="c-giao-vien" eager className="nhay-len pointer-events-none relative z-10 -mt-24 ml-auto hidden h-60 w-auto sm:-mt-52 sm:mr-6 sm:block" />
            </main>
            <StudyBar><button type="button" autoFocus className="nut nut-chinh ml-auto w-full sm:w-auto" onClick={() => setShowTip(false)}>Làm câu đầu tiên</button></StudyBar>
          </>
        ) : (
          <>
            <main className={`khung flex-1 py-6 sm:py-9 ${wide ? "grid grid-cols-[minmax(0,1fr)] content-start gap-8 lg:grid-cols-2 lg:gap-12" : "max-w-3xl!"}`}>
              {wide && <Passages list={passages} jump className={passages.length === 1 ? "lg:sticky lg:top-28 lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto lg:-mx-5 lg:px-5 lg:pb-8" : ""} />}
              <div ref={question} tabIndex={-1} key={`${item.key}-${view.position}`} className="cau-vao min-w-0 scroll-mt-28 space-y-6 outline-none!">
                {item.again && <p className="font-semibold text-bang">Câu này lúc nãy chưa đúng, thử lại lần nữa.</p>}
                <Question flush={flush} studyId={view.id} position={view.position} item={item} draft={draft} setDraft={setDraft} reveal={reveal} busy={sending || stopping || !!reveal} review={review} />
                {view.tip?.text && !reveal && (
                  <details><summary className="noi inline-flex min-h-11 items-center">Xem lại mẹo của bài</summary><p className="mt-1">{view.tip.text}</p></details>
                )}
              </div>
            </main>

            {!wide && <Buddy {...mood} />}
            {reveal ? (
              <Feedback reveal={reveal} item={item} picked={draft.index} gaveUp={gaveUp} wide={wide} mood={mood}>
                <button ref={continueButton} type="button" className="nut nut-chinh w-full sm:w-auto" onClick={() => next && advance(next)}>
                  {next?.status === "done" ? "Xem kết quả" : "Câu tiếp theo"}
                </button>
              </Feedback>
            ) : (
              <StudyBar wide={wide}>
                {error && <p role="alert" className="w-full font-semibold text-sai">{error}</p>}
                {composing ? (
                  <>
                    <button type="button" className="nut nut-vien" disabled={stopping || sending || (!!review && !answer)} onClick={() => void (review ? askReview() : answer ? send(answer) : send({ type: "skip" }))}>
                      {review ? "Xem lại lần nữa" : answer ? "Nộp luôn" : "Bỏ qua câu này"}
                    </button>
                    <button type="button" className="nut nut-chinh ml-auto min-w-36" disabled={stopping || !answer || sending} onClick={() => void (review ? send(answer!) : askReview())}>
                      {sending ? (view.ai ? "AI đang đọc bài…" : "Đang dò lỗi…") : review ? "Nộp bài" : "Nhờ xem bài"}
                    </button>
                  </>
                ) : item.kind === "talk" ? (
                  <button type="button" className={`nut ml-auto ${talkOver ? "nut-chinh w-full sm:w-auto" : "nut-vien"}`} disabled={sending} onClick={() => void send(answer ?? { type: "skip" })}>
                    {talkOver ? "Xem góp ý" : answer ? "Dừng nói ở đây" : "Bỏ qua phần này"}
                  </button>
                ) : (
                  <>
                    {SPOKEN.includes(item.kind) && !placement
                      ? <button type="button" className="nut nut-vien" disabled={sending} onClick={() => void send({ type: "skip" })}>Bỏ qua câu này</button>
                      : <button type="button" className="nut nut-vien" disabled={sending} onClick={() => void send({ type: "unknown" })}>Chưa biết</button>}
                    <button type="button" className="nut nut-chinh ml-auto min-w-36" disabled={!answer || sending} onClick={() => answer && void send(answer)}>
                      {sending ? (item.kind === "speak" && view.ai ? "AI đang đọc lại…" : "Đang gửi…") : placement ? "Trả lời" : item.kind === "speak" ? "Nhờ góp ý" : "Kiểm tra"}
                    </button>
                  </>
                )}
              </StudyBar>
            )}
          </>
        )}
      </div>
    </Dictionary>
  );
}
