"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { DiffPart } from "@/lib/compare.ts";
import type { DictationLine, DictationResult } from "@/lib/practice.ts";
import { SoundPlayer } from "../player/audio.tsx";
import { justFinished } from "../player/celebrate.tsx";
import { BarBuddy, Buddy, type Mood } from "../player/buddy.tsx";
import { Icon } from "../ui.tsx";
import { chime } from "@/lib/tieng.ts";
import { Bar, Frame, post } from "./frame.tsx";

/** Câu đúng, tô ngay tại chỗ nghe sai: chữ bạn viết bị gạch ngang, chữ bỏ sót nằm trong chỗ trống. */
export function Marked({ parts }: { parts: DiffPart[] }) {
  return parts.map((p, i) => (
    <span key={i}>
      {p.kind === "ok" ? p.text
        : p.kind === "missing" ? <span className="cho-trong min-w-0!"><span className="sr-only" lang="vi">bỏ sót: </span>{p.text}</span>
          : (
            <>
              <del className="text-sai decoration-2"><span className="sr-only" lang="vi">bạn viết: </span>{p.said}</del>
              {p.kind === "wrong" && <> <ins className="bg-sai-nhat font-semibold text-chu no-underline"><span className="sr-only" lang="vi">đúng là: </span>{p.text}</ins></>}
            </>
          )}{" "}
    </span>
  ));
}

function Legend({ parts }: { parts: DiffPart[] }) {
  const has = (kind: DiffPart["kind"]) => parts.some((p) => p.kind === kind);
  const notes = [
    (has("wrong") || has("extra")) && "Chữ gạch ngang là chữ bạn viết",
    has("missing") && "chữ trên nền vàng là chữ bạn bỏ sót",
  ].filter((n) => n !== false).join("; ");
  return notes ? <p className="text-chu-phu">{notes[0].toUpperCase() + notes.slice(1)}.</p> : null;
}

export function Dictation({ setId, title, lines, start }: { setId: string; title: string; lines: DictationLine[]; start: number }) {
  const router = useRouter();
  const [at, setAt] = useState(start);
  const [text, setText] = useState("");
  const [result, setResult] = useState<DictationResult | null>(null);
  const [gaveUp, setGaveUp] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const input = useRef<HTMLTextAreaElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const line = lines[at];
  const typed = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => { if (result) next.current?.focus({ preventScroll: true }); }, [result]);

  async function check(value: string) {
    if (sending || result) return;
    setSending(true); setError(undefined);
    const reply = await post<DictationResult>("/api/nghe-noi/chep", { set: setId, line: at, text: value });
    setSending(false);
    if ("error" in reply) return setError(reply.error);
    setGaveUp(!value); setResult(reply.data);
    if (value) chime(reply.data.score === 1 ? "dung" : "sai");
  }
  function go(to: number) {
    if (to >= lines.length) { justFinished(`${setId}-chep`); return router.refresh(); }
    setAt(to); setText(""); setResult(null); setError(undefined);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }
  const all = result && result.score === 1;
  const mood: Mood = !result ? { art: "c-nghe", move: "ngoi-vao" } : gaveUp ? { art: "c-doc", move: "ngoi-vao" } : all ? { art: "c-dung", move: "gat-dau" } : { art: "c-thu-lai", move: "nghieng-dau" };

  return (
    <Frame title={title} at={at} total={lines.length} bar={result ? (
      <Bar tone={gaveUp ? "thuong" : all ? "dung" : "sai"} className="hien relative flex-col items-stretch! gap-4 py-4!">
        <BarBuddy {...mood} />
        <div className="max-h-[42dvh] space-y-2 overflow-y-auto" aria-live="polite">
          <p className={`flex items-center gap-2 font-to text-2xl font-extrabold ${gaveUp ? "text-bang" : all ? "text-dung" : "text-sai"}`}>
            {!gaveUp && <Icon name={all ? "check" : "cross"} className="size-7" />}{gaveUp ? "Câu đúng đây" : all ? "Đúng cả câu" : `Đúng ${result.right} trên ${result.total} từ`}
          </p>
          <p lang="en" className="text-xl leading-relaxed">{gaveUp ? result.parts.map((p) => (p.kind === "extra" ? "" : p.text)).join(" ") : <Marked parts={result.parts} />}</p>
          {!gaveUp && <Legend parts={result.parts} />}
          <p>{result.vi}</p>
          <p className="text-chu-phu">{result.note}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {!all && <button type="button" className="nut nut-vien flex-1 sm:flex-none" onClick={() => { setResult(null); if (gaveUp) setText(""); requestAnimationFrame(() => input.current?.focus()); }}>Chép lại</button>}
          <button ref={next} type="button" className="nut nut-chinh ml-auto flex-1 sm:flex-none" onClick={() => go(at + 1)}>{at + 1 < lines.length ? "Câu tiếp theo" : "Xem kết quả"}</button>
        </div>
      </Bar>
    ) : (
      <Bar>
        {error && <p role="alert" className="w-full font-semibold text-sai">{error}</p>}
        <button type="button" className="nut nut-vien" disabled={sending} onClick={() => void check("")}>Xem câu đúng</button>
        <button type="button" className="nut nut-chinh ml-auto min-w-36" disabled={!typed || sending} onClick={() => void check(text)}>{sending ? "Đang gửi…" : "Kiểm tra"}</button>
      </Bar>
    )}>
      <main key={at} className="cau-vao khung max-w-3xl! flex-1 space-y-6 pb-28 pt-6 sm:pt-10">
        <h2 className="text-xl sm:text-2xl">Nghe rồi chép lại nguyên câu. Nghe bao nhiêu lần cũng được.</h2>
        <SoundPlayer sound={line.sound} label="Nghe câu này" />
        <label className="block">
          <span className="mb-1 flex justify-between gap-4 font-semibold">Bạn nghe được<span className="font-normal tabular-nums text-chu-phu">{typed}/{line.words} từ</span></span>
          <textarea ref={input} lang="en" rows={3} maxLength={600} value={text} readOnly={sending || !!result} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); if (typed) void check(text); } }}
            autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done" className="resize-none text-xl!" />
        </label>
      </main>
      <Buddy {...mood} />
    </Frame>
  );
}
