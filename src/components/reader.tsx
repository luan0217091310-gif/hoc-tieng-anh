"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { WordInfo } from "@/lib/words.ts";
import { Icon } from "./ui.tsx";
import { speakLines } from "./voice.ts";

type Picked = { word: string; sentence: string };
const PickWord = createContext<((p: Picked | null) => void) | null>(null);

const WORD = /([A-Za-z][A-Za-z'’-]*)/;

function sentenceAround(text: string, at: number) {
  const start = Math.max(...[". ", "? ", "! ", "\n"].map((s) => text.lastIndexOf(s, at) + (text.lastIndexOf(s, at) < 0 ? 1 : s.length)), 0);
  const ends = [". ", "? ", "! ", "\n"].map((s) => text.indexOf(s, at)).filter((i) => i >= 0);
  return text.slice(start, ends.length ? Math.min(...ends) + 1 : undefined).trim().slice(0, 400);
}

/** Chữ tiếng Anh chạm vào được để tra nghĩa. Ngoài vùng <Dictionary> thì là chữ thường. `[1]` là chỗ trống. */
export function Tap({ text, whole = text, from: offset = 0 }: { text: string; /** Khi `text` chỉ là một mẩu đã cắt ra: cả đoạn và chỗ bắt đầu của mẩu, để vẫn lấy được cả câu. */ whole?: string; from?: number }) {
  const pick = useContext(PickWord);
  const parts = useMemo(() => text.split(/(\[\d+\])/), [text]);
  let at = 0;
  return parts.map((part, i) => {
    const start = at;
    at += part.length;
    if (/^\[\d+\]$/.test(part)) return <span key={i} className="cho-trong text-[0.85em]"><span className="sr-only">chỗ trống </span>{part.slice(1, -1)}</span>;
    if (!pick) return <span key={i}>{part}</span>;
    let inner = start;
    return part.split(WORD).map((w, j) => {
      const from = inner;
      inner += w.length;
      return j % 2 ? <span key={`${i}-${j}`} className="tra-tu" onClick={() => pick({ word: w, sentence: sentenceAround(whole, offset + from) })}>{w}</span> : w;
    });
  });
}

/** Vùng cho phép tra từ. Chạm vào chữ để xem nghĩa; dùng bàn phím thì mở nút “Tra từ” rồi gõ. */
export function Dictionary({ on = true, children }: { on?: boolean; children: React.ReactNode }) {
  const [picked, setPicked] = useState<Picked | null>(null);
  const pick = useCallback((p: Picked | null) => setPicked(p), []);
  if (!on) return children;
  return (
    <PickWord.Provider value={pick}>
      {children}
      {picked && <WordPanel key={picked.word + picked.sentence} picked={picked} close={() => setPicked(null)} pick={pick} />}
    </PickWord.Provider>
  );
}

export function LookupButton() {
  const pick = useContext(PickWord);
  if (!pick) return null;
  return <button type="button" className="noi inline-flex min-h-11 items-center gap-1.5" onClick={() => pick({ word: "", sentence: "" })}><Icon name="search" />Tra từ</button>;
}

type Found = WordInfo & { saved: boolean };

function WordPanel({ picked, close, pick }: { picked: Picked; close: () => void; pick: (p: Picked) => void }) {
  const [found, setFound] = useState<Found | null>(null);
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [typed, setTyped] = useState("");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!picked.word) return;
    const stop = new AbortController();
    fetch(`/api/tu?tu=${encodeURIComponent(picked.word)}`, { signal: stop.signal })
      .then(async (r) => { const data = await r.json(); if (r.ok) setFound(data); else setError(data.error); })
      .catch((e) => { if (e.name !== "AbortError") setError("Chưa tra được vì mất mạng. Bạn chạm lại từ đó khi có mạng."); });
    return () => stop.abort();
  }, [picked.word]);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    if (picked.word) panel.current?.focus({ preventScroll: true });
    else panel.current?.querySelector("input")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); back?.focus?.(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, picked.word]);

  async function save() {
    setSaving(true);
    try {
      const r = await fetch("/api/tu", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ word: found!.shown, sentence: picked.sentence }) });
      if (r.ok) setFound({ ...found!, saved: true }); else setError((await r.json()).error);
    } catch { setError("Chưa lưu được vì mất mạng. Bạn bấm lại khi có mạng."); } finally { setSaving(false); }
  }

  return (
    <div ref={panel} role="dialog" tabIndex={-1} aria-label="Nghĩa của từ"
      className="hien fixed inset-x-0 bottom-0 z-30 border-t-4 border-bang bg-mat pb-[env(safe-area-inset-bottom)] shadow-day sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-96 sm:rounded-khoi sm:border sm:border-t-4">
      <div className="space-y-3 p-5">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1" aria-live="polite">
            {!picked.word ? <p className="font-semibold">Gõ từ cần tra</p>
              : found ? (
                <>
                  <p className="flex flex-wrap items-baseline gap-x-3"><span lang="en" className="text-2xl font-semibold">{found.word}</span>{found.ipa && <span className="text-chu-phu">{found.ipa}</span>}</p>
                  <p className="text-sm text-chu-phu">{found.pos}</p>
                  <p className="mt-1 text-lg">{found.vi}</p>
                </>
              ) : <p lang="en" className="text-2xl font-semibold">{picked.word}</p>}
          </div>
          <button type="button" onClick={close} aria-label="Đóng" className="nut nut-vien nut-tron shrink-0"><Icon name="cross" /></button>
        </div>
        {error && <p role="alert">{error}</p>}
        {!picked.word || error ? (
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) pick({ word: typed.trim(), sentence: "" }); }}>
            <input lang="en" value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Từ tiếng Anh" autoCapitalize="none" autoComplete="off" maxLength={40} />
            <button className="nut nut-chinh shrink-0">Tra</button>
          </form>
        ) : (
          <div className="flex gap-3">
            <button type="button" className="nut nut-vien" disabled={!found} onClick={() => speakLines([["W", found!.word]])}><Icon name="play" />Nghe</button>
            {found?.saved ? <p className="flex items-center gap-1.5 font-semibold text-dung"><Icon name="check" />Đã lưu vào bộ từ</p>
              : <button type="button" className="nut nut-chinh flex-1" disabled={!found || saving || found.pos === "tên riêng"} onClick={save}>{saving ? "Đang lưu…" : "Lưu để ôn"}</button>}
          </div>
        )}
      </div>
    </div>
  );
}
