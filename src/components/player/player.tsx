"use client";
import Link from "@/components/di.tsx";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { AnswerInput, AnswerResult, ClientItem, Reveal, StudyView } from "@/lib/study.ts";
import { SKILL_NAME } from "@/lib/labels.ts";
import { Dictionary, Tap } from "../reader.tsx";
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
    if (to.status === "done") { router.refresh(); return; }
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

  return (
    <Dictionary on={!placement}>
      <div className="flex min-h-dvh flex-col">
        <header className="border-b border-ke bg-mat">
          <div className="khung flex min-h-16 items-center gap-4">
            <Link href={exit} onClick={stop} className="noi inline-flex min-h-11 shrink-0 items-center" title="Bài được lưu sau mỗi câu">Dừng{!preview && <span className="hidden sm:inline">, để sau học tiếp</span>}</Link>
            <h1 className="min-w-0 flex-1 truncate text-center text-base">{heading}</h1>
            <span className="shrink-0 tabular-nums text-chu-phu">{placement ? `Câu ${view.position + 1}` : view.position < view.fresh ? `Câu ${view.position + 1}/${view.fresh}` : `Làm lại ${view.position - view.fresh + 1}/${view.total - view.fresh}`}</span>
          </div>
          <div className="h-1.5 bg-ke" role="progressbar" aria-label="Đã làm" aria-valuemin={0} aria-valuemax={placement ? placementLimit : view.total} aria-valuenow={done}>
            <div className="h-full origin-left bg-bang transition-transform duration-300 ease-ra" style={{ transform: `scaleX(${done / (placement ? placementLimit : view.total)})` }} />
          </div>
        </header>

        {showTip && view.tip ? (
          <>
            <main className="khung max-w-3xl! flex-1 py-8 sm:py-14">
              <h2 className="text-2xl sm:text-3xl">Trước khi làm</h2>
              <p className="mt-4 text-lg">{view.tip.text}</p>
              <ul className="mt-8 space-y-5">
                {view.tip.examples.map(([en, vi]) => (
                  <li key={en}><p lang="en" className="text-2xl leading-snug"><Tap text={en} /></p><p className="text-chu-phu">{vi}</p></li>
                ))}
              </ul>
            </main>
            <Bar><button type="button" autoFocus className="nut nut-chinh ml-auto w-full sm:w-auto" onClick={() => setShowTip(false)}>Làm câu đầu tiên</button></Bar>
          </>
        ) : (
          <>
            <main className={`khung flex-1 py-6 sm:py-10 ${wide ? "grid grid-cols-[minmax(0,1fr)] content-start gap-8 lg:grid-cols-2 lg:gap-12" : "max-w-3xl!"}`}>
              {wide && <Passages list={passages} jump className={passages.length === 1 ? "lg:sticky lg:top-6" : ""} />}
              <div ref={question} tabIndex={-1} key={`${item.key}-${view.position}`} className="hien min-w-0 scroll-mt-4 space-y-6 outline-none!">
                {item.again && <p className="font-semibold text-bang">Câu này lúc nãy chưa đúng, thử lại lần nữa.</p>}
                <Question flush={flush} studyId={view.id} position={view.position} item={item} draft={draft} setDraft={setDraft} reveal={reveal} busy={sending || stopping || !!reveal} review={review} />
                {view.tip?.text && !reveal && (
                  <details><summary className="noi inline-flex min-h-11 items-center">Xem lại mẹo của bài</summary><p className="mt-1">{view.tip.text}</p></details>
                )}
              </div>
            </main>

            {reveal ? (
              <Feedback reveal={reveal} item={item} gaveUp={gaveUp} wide={wide}>
                <button ref={continueButton} type="button" className="nut nut-chinh w-full sm:w-auto" onClick={() => next && advance(next)}>
                  {next?.status === "done" ? "Xem kết quả" : "Câu tiếp theo"}
                </button>
              </Feedback>
            ) : (
              <Bar wide={wide}>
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
              </Bar>
            )}
          </>
        )}
      </div>
    </Dictionary>
  );
}

function Bar({ wide, children }: { wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
      <div className={`khung flex flex-wrap items-center gap-3 py-3 ${wide ? "" : "max-w-3xl!"}`}>{children}</div>
    </div>
  );
}
