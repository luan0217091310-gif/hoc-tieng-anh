"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { AnswerInput, AnswerResult, ClientItem, Reveal, StudyView } from "@/lib/study.ts";
import { FORM_NAME, SKILL_NAME } from "@/lib/labels.ts";
import { Icon, Sentence } from "../ui.tsx";
import { AudioPlayer } from "./audio.tsx";
import { SpeechInput } from "./speech.tsx";

type Draft = { index?: number; text: string; order: number[]; heard: string[] };
const EMPTY: Draft = { text: "", order: [], heard: [] };

const isSpeaking = (item: ClientItem) => item.kind === "read" || item.kind === "say";

function toAnswer(item: ClientItem, draft: Draft): AnswerInput["answer"] | null {
  switch (item.kind) {
    case "choice": return draft.index === undefined ? null : { type: "choice", index: draft.index };
    case "order": return draft.order.length === item.chunks!.length ? { type: "order", order: draft.order } : null;
    case "write": case "dictation": return draft.text.trim() ? { type: "text", text: draft.text } : null;
    default: return draft.heard.length ? { type: "speech", heard: draft.heard } : null;
  }
}

export function Player({ initial }: { initial: StudyView }) {
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [draft, setDraft] = useState(EMPTY);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [next, setNext] = useState<StudyView | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [gaveUp, setGaveUp] = useState(false);
  const [showTip, setShowTip] = useState(initial.kind === "lesson" && initial.position === 0);
  const question = useRef<HTMLDivElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);

  const item = view.item;
  const placement = view.kind === "placement";
  const answer = item && toAnswer(item, draft);

  useEffect(() => { if (reveal) continueButton.current?.focus({ preventScroll: true }); }, [reveal]);

  function advance(to: StudyView) {
    if (to.status === "done") { router.refresh(); return; }
    const samePassage = !!item?.passage && item.passage.body[0] === to.item?.passage?.body[0];
    setView(to); setDraft(EMPTY); setReveal(null); setNext(null);
    requestAnimationFrame(() => {
      if (samePassage) question.current?.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
      question.current?.focus({ preventScroll: true });
    });
  }

  async function send(value: AnswerInput["answer"]) {
    if (sending || reveal) return;
    setSending(true);
    setError(undefined);
    try {
      const response = await fetch(`/api/hoc/${view.id}/tra-loi`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ position: view.position, answer: value } satisfies AnswerInput),
      });
      const data = await response.json();
      if (response.status === 409 && data.next) return advance(data.next);
      if (!response.ok) return setError(data.error);
      const result = data as AnswerResult;
      if (result.reveal) { setGaveUp(value.type === "unknown"); setReveal(result.reveal); setNext(result.next); } else advance(result.next);
    } catch {
      setError("Chưa gửi được vì mất mạng. Câu trả lời vẫn còn đây, bạn bấm lại khi có mạng.");
    } finally {
      setSending(false);
    }
  }

  // Bàn phím: 1–4 chọn đáp án, Enter gửi hoặc sang câu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || showTip || !item) return;
      const target = e.target as HTMLElement;
      const typing = target.matches("textarea, input:not([type=radio])");
      if (!reveal && item.kind === "choice" && !typing && /^[1-4]$/.test(e.key)) setDraft((d) => ({ ...d, index: Number(e.key) - 1 }));
      if (e.key === "Enter" && !e.isComposing && !target.closest("a, button, summary")) {
        e.preventDefault();
        if (reveal && next) advance(next);
        else if (answer) void send(answer);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const heading = placement ? `Đo trình độ: ${SKILL_NAME[view.skill!]}` : view.title ?? "Ôn câu từng sai";
  const done = view.position + (reveal ? 1 : 0);

  if (!item) return null;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          <Link href="/hom-nay" className="noi inline-flex min-h-11 shrink-0 items-center" title="Bài được lưu sau mỗi câu">Dừng<span className="hidden sm:inline">, để sau học tiếp</span></Link>
          <h1 className="min-w-0 flex-1 truncate text-center text-base">{heading}</h1>
          <span className="shrink-0 tabular-nums text-chu-phu">{placement ? `Câu ${view.position + 1}` : view.position < view.fresh ? `Câu ${view.position + 1}/${view.fresh}` : `Làm lại ${view.position - view.fresh + 1}/${view.total - view.fresh}`}</span>
        </div>
        <div className="h-1.5 bg-ke" role="progressbar" aria-label="Đã làm" aria-valuemin={0} aria-valuemax={placement ? 8 : view.total} aria-valuenow={done}>
          <div className="h-full origin-left bg-bang transition-transform duration-300 ease-ra" style={{ transform: `scaleX(${done / (placement ? 8 : view.total)})` }} />
        </div>
      </header>

      {showTip && view.tip ? (
        <>
          <main className="khung max-w-3xl! flex-1 py-8 sm:py-14">
            <h2 className="text-2xl sm:text-3xl">Trước khi làm</h2>
            <p className="mt-4 text-lg">{view.tip.text}</p>
            <ul className="mt-8 space-y-5">
              {view.tip.examples.map(([en, vi]) => (
                <li key={en}><p lang="en" className="text-2xl leading-snug">{en}</p><p className="text-chu-phu">{vi}</p></li>
              ))}
            </ul>
          </main>
          <Bar><button type="button" autoFocus className="nut nut-chinh ml-auto w-full sm:w-auto" onClick={() => setShowTip(false)}>Làm câu đầu tiên</button></Bar>
        </>
      ) : (
        <>
          <main className={`khung flex-1 py-6 sm:py-10 ${item.passage ? "grid content-start gap-8 lg:grid-cols-2 lg:gap-12" : "max-w-3xl!"}`}>
            {item.passage && <PassageView passage={item.passage} />}
            <div ref={question} tabIndex={-1} key={`${item.key}-${view.position}`} className="hien scroll-mt-4 space-y-6 outline-none!">
              {item.again && <p className="font-semibold text-bang">Câu này lúc nãy chưa đúng, thử lại lần nữa.</p>}
              <Question item={item} draft={draft} setDraft={setDraft} reveal={reveal} busy={sending || !!reveal} submit={() => answer && void send(answer)} />
              {view.tip && !reveal && (
                <details><summary className="noi inline-flex min-h-11 items-center">Xem lại mẹo của bài</summary><p className="mt-1">{view.tip.text}</p></details>
              )}
            </div>
          </main>

          {reveal ? (
            <Feedback reveal={reveal} item={item} gaveUp={gaveUp}>
              <button ref={continueButton} type="button" className="nut nut-chinh w-full sm:w-auto" onClick={() => next && advance(next)}>
                {next?.status === "done" ? "Xem kết quả" : "Câu tiếp theo"}
              </button>
            </Feedback>
          ) : (
            <Bar wide={!!item.passage}>
              {error && <p role="alert" className="w-full font-semibold text-sai">{error}</p>}
              {isSpeaking(item) && !placement
                ? <button type="button" className="nut nut-vien" disabled={sending} onClick={() => void send({ type: "skip" })}>Bỏ qua câu này</button>
                : <button type="button" className="nut nut-vien" disabled={sending} onClick={() => void send({ type: "unknown" })}>Chưa biết</button>}
              <button type="button" className="nut nut-chinh ml-auto min-w-36" disabled={!answer || sending} onClick={() => answer && void send(answer)}>
                {sending ? "Đang gửi…" : placement ? "Trả lời" : "Kiểm tra"}
              </button>
            </Bar>
          )}
        </>
      )}
    </div>
  );
}

function Bar({ wide, children }: { wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
      <div className={`khung flex flex-wrap items-center gap-3 py-3 ${wide ? "" : "max-w-3xl!"}`}>{children}</div>
    </div>
  );
}

function PassageView({ passage }: { passage: NonNullable<ClientItem["passage"]> }) {
  return (
    <article className="self-start rounded-khoi border border-ke bg-mat p-5 sm:p-7 lg:sticky lg:top-6">
      <div className="flex items-center justify-between gap-4 text-sm text-chu-phu">
        {FORM_NAME[passage.form]}
        <a href="#cau-hoi" className="noi inline-flex min-h-11 items-center text-base lg:hidden">Xuống câu hỏi</a>
      </div>
      <div lang="en">
        {passage.meta && (
          <dl className="mt-2 border-b border-ke pb-3">
            {passage.meta.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="text-chu-phu">{k}:</dt><dd>{v}</dd></div>)}
          </dl>
        )}
        {passage.title && <h2 className="mt-3 text-xl">{passage.title}</h2>}
        <div className="mt-3 space-y-3 whitespace-pre-line text-lg leading-relaxed">{passage.body.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </article>
  );
}

type QuestionProps = { item: ClientItem; draft: Draft; setDraft: (d: Draft) => void; reveal: Reveal | null; busy: boolean; submit: () => void };

function Question({ item, draft, setDraft, reveal, busy }: QuestionProps) {
  const big = "text-2xl leading-snug sm:text-3xl sm:leading-snug";
  switch (item.kind) {
    case "choice": {
      const picked = draft.index === undefined ? undefined : item.options![draft.index];
      return (
        <>
          {item.audio && <AudioPlayer key={item.audio} src={item.audio} label="Nghe đoạn này" />}
          <h2 id="cau-hoi" className="scroll-mt-6 font-normal!">
            {item.ask && <span lang="en" className={`block ${item.sentence ? "text-xl" : "text-xl font-semibold sm:text-2xl"}`}>{item.ask}</span>}
            {item.sentence && <Sentence text={item.sentence} fill={item.sentence.includes("___") ? (reveal?.answers?.[0] ?? picked) : undefined} className={`block ${item.ask ? "mt-2 text-lg text-chu-phu" : big}`} />}
          </h2>
          <div role="radiogroup" aria-labelledby="cau-hoi" className="grid gap-3">
            {item.options!.map((option, i) => {
              const right = reveal?.correctIndex === i;
              const wrong = !!reveal && draft.index === i && !right;
              return (
                <label key={option} className={`flex min-h-13 items-center gap-4 rounded-o border px-4 py-2.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bang ${
                  right ? "border-dung bg-dung-nhat" : wrong ? "border-sai bg-sai-nhat" : "border-vien bg-mat has-checked:border-bang has-checked:bg-bang-nhat has-checked:ring-1 has-checked:ring-bang"} ${busy ? "cursor-default!" : "hover:bg-bang-nhat"}`}>
                  <input type="radio" name={item.key} checked={draft.index === i} disabled={busy} onChange={() => setDraft({ ...draft, index: i })} className="size-5 shrink-0 accent-bang outline-none" />
                  <span lang="en" className="flex-1 text-lg leading-snug">{option}</span>
                  {right && <span className="flex items-center gap-1 text-sm font-semibold text-dung"><Icon name="check" />Đáp án</span>}
                  {wrong && <span className="flex items-center gap-1 text-sm font-semibold text-sai"><Icon name="cross" />Bạn chọn</span>}
                </label>
              );
            })}
          </div>
        </>
      );
    }
    case "write":
      return (
        <>
          <h2 className="text-lg">{item.ask}</h2>
          <Sentence text={item.given!} className={`block ${big}`} />
          <TextAnswer label="Câu của bạn" draft={draft} setDraft={setDraft} busy={busy} />
        </>
      );
    case "dictation":
      return (
        <>
          <h2 className="text-lg">Nghe rồi chép lại nguyên câu. Nghe bao nhiêu lần cũng được.</h2>
          <AudioPlayer key={item.audio} src={item.audio!} label="Nghe câu này" />
          <TextAnswer label="Bạn nghe được" draft={draft} setDraft={setDraft} busy={busy} />
        </>
      );
    case "order":
      return <OrderAnswer item={item} draft={draft} setDraft={setDraft} busy={busy} />;
    case "read":
      return (
        <>
          <h2 className="text-lg">Nghe mẫu rồi đọc to câu này.</h2>
          <p lang="en" className={big}>{reveal?.marks ? <Marks marks={reveal.marks} /> : item.text}</p>
          <AudioPlayer key={item.audio} src={item.audio!} label="Nghe câu mẫu" />
          <SpeechInput heard={draft.heard} onHeard={(heard) => setDraft({ ...draft, heard })} disabled={busy} />
        </>
      );
    case "say":
      return (
        <>
          <h2 className="text-xl sm:text-2xl">{item.ask}</h2>
          <SpeechInput heard={draft.heard} onHeard={(heard) => setDraft({ ...draft, heard })} disabled={busy} />
        </>
      );
  }
}

function TextAnswer({ label, draft, setDraft, busy }: Pick<QuestionProps, "draft" | "setDraft" | "busy"> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{label}</span>
      <textarea lang="en" rows={2} maxLength={600} value={draft.text} readOnly={busy} onChange={(e) => setDraft({ ...draft, text: e.target.value })}
        autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done" className="resize-none text-lg!" />
    </label>
  );
}

function OrderAnswer({ item, draft, setDraft, busy }: Pick<QuestionProps, "item" | "draft" | "setDraft" | "busy">) {
  const chunk = "min-h-12 rounded-o border border-vien bg-mat px-4 text-lg hover:bg-bang-nhat disabled:hover:bg-mat";
  return (
    <>
      <h2 className="text-lg">Bấm từng cụm để xếp thành câu: <span className="font-normal">“{item.ask}”</span></h2>
      <div className="flex min-h-18 flex-wrap items-center gap-2 border-b-2 border-bang bg-phan/20 p-3" aria-label="Câu đang xếp" role="group">
        {draft.order.length === 0 && <span className="text-chu-phu">Câu của bạn sẽ hiện ở đây</span>}
        {draft.order.map((i) => (
          <button key={i} type="button" lang="en" disabled={busy} className={chunk} onClick={() => setDraft({ ...draft, order: draft.order.filter((x) => x !== i) })}>
            {item.chunks![i]}<span className="sr-only" lang="vi">, bấm để bỏ ra</span>
          </button>
        ))}
      </div>
      <div className="flex min-h-12 flex-wrap gap-2" aria-label="Các cụm còn lại" role="group">
        {item.chunks!.map((text, i) => !draft.order.includes(i) && (
          <button key={i} type="button" lang="en" disabled={busy} className={chunk} onClick={() => setDraft({ ...draft, order: [...draft.order, i] })}>{text}</button>
        ))}
      </div>
    </>
  );
}

function Marks({ marks }: { marks: NonNullable<Reveal["marks"]> }) {
  return marks.map((m, i) => (
    <span key={i}>{m.ok ? m.text : <mark className="bg-sai-nhat text-sai underline decoration-2 underline-offset-4">{m.text}</mark>} </span>
  ));
}

const SPEAKER = { W: "Nữ", BW: "Nữ", M: "Nam", BM: "Nam" } as const;

function Feedback({ reveal, item, gaveUp, children }: { reveal: Reveal; item: ClientItem; gaveUp: boolean; children: React.ReactNode }) {
  const skipped = reveal.correct === null;
  const neutral = skipped || gaveUp;
  const others = (reveal.answers ?? []).slice(1, 4);
  const showAnswer = item.kind !== "read" && reveal.answers && !(item.kind === "choice" && reveal.correct);
  const title = skipped ? "Đã bỏ qua, không tính điểm" : gaveUp ? "Đáp án đây, câu này sẽ gặp lại" : reveal.correct ? "Đúng" : reveal.near ? "Chưa đúng, chỉ còn lệch một chữ" : "Chưa đúng";
  return (
    <div className={`hien sticky bottom-0 z-10 border-t-4 bg-mat pb-[env(safe-area-inset-bottom)] shadow-day ${neutral ? "border-bang" : reveal.correct ? "border-dung" : "border-sai"}`}>
      <div className={`khung flex flex-col gap-4 py-4 sm:flex-row sm:items-end sm:gap-8 ${item.passage ? "" : "max-w-3xl!"}`}>
        <div className="max-h-[42dvh] min-w-0 flex-1 space-y-2 overflow-y-auto" aria-live="polite">
          <p className={`flex items-center gap-2 text-lg font-bold ${neutral ? "text-bang" : reveal.correct ? "text-dung" : "text-sai"}`}>
            {!neutral && <Icon name={reveal.correct ? "check" : "cross"} className="size-6" />}{title}
          </p>
          {showAnswer && (
            <p lang="en" className="text-xl leading-snug">
              {reveal.marks && !reveal.correct && !gaveUp && item.kind === "dictation" ? <Marks marks={reveal.marks} /> : reveal.answers![0]}
            </p>
          )}
          {others.length > 0 && <p>Cũng đúng: {others.map((a, i) => <span key={a}>{i > 0 && " "}<span lang="en">{a}</span></span>)}</p>}
          {item.kind === "dictation" && !reveal.correct && !gaveUp && <p>Chữ gạch đỏ là chữ bạn viết thiếu hoặc khác.</p>}
          {item.kind === "read" && !reveal.correct && !neutral && <p>Chữ gạch đỏ là chữ máy chưa nghe ra. Nghe lại câu mẫu rồi để ý các chữ đó.</p>}
          <p>{reveal.explain}</p>
          {reveal.model && item.kind === "say" && <audio controls src={reveal.model} className="h-11 w-full max-w-sm" aria-label="Nghe câu mẫu" />}
          {reveal.transcript && (
            <details>
              <summary className="noi inline-flex min-h-11 items-center">Xem lời thoại</summary>
              <div className="space-y-1">
                {reveal.transcript.map(([voice, text], i) => <p key={i}><span className="text-chu-phu">{SPEAKER[voice]}: </span><span lang="en" className="text-lg">{text}</span></p>)}
              </div>
            </details>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
