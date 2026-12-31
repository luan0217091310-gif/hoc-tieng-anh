"use client";
import Link from "@/components/di.tsx";
import { useEffect, useRef, useState } from "react";
import type { Card } from "@/lib/vocab.ts";
import { Icon } from "./ui.tsx";
import { Pic } from "./word/pic.tsx";
import { speakLines } from "./voice.ts";

/** Câu ví dụ, từ cần nhớ là chỗ trống cho tới khi lật. Từ ghép có thể nằm ở hai chỗ. */
function Example({ text, open }: { text: string; open: boolean }) {
  return text.split("*").map((part, i) => (i % 2 ? <span key={i} className="cho-trong">{open ? part : <><span className="sr-only">chỗ trống</span>&nbsp;</>}</span> : part));
}

const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

export function Cards({ initial, more }: { initial: Card[]; more: number }) {
  const [queue, setQueue] = useState(initial);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<string>();
  const [known, setKnown] = useState(0);
  const flip = useRef<HTMLButtonElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  const card = queue[at];
  const again = at >= initial.length;

  useEffect(() => { (open ? yes : flip).current?.focus({ preventScroll: true }); }, [open, at]);

  async function answer(remembered: boolean) {
    setSending(true); setError(undefined);
    try {
      // Thẻ hỏi lại trong cùng lượt chỉ để nhớ thêm, lịch ôn đã tính từ lần đầu.
      if (!again) {
        const r = await fetch("/api/tu/on", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ word: card.word, remembered }) });
        const data = await r.json();
        if (!r.ok) return setError(data.error);
        if (remembered) setKnown((n) => n + 1);
        setNote(remembered ? (data.next ? `“${card.word}” gặp lại ngày ${day(data.next)}` : `“${card.word}” đã thuộc, không cần ôn nữa`) : `“${card.word}” sẽ hỏi lại ở cuối lượt này`);
      } else setNote(undefined);
      if (!remembered) setQueue((q) => [...q, card]);
      setOpen(false); setAt((n) => n + 1);
    } catch { setError("Chưa lưu được vì mất mạng. Bạn bấm lại khi có mạng."); } finally { setSending(false); }
  }

  if (!card)
    return (
      <main className="khung max-w-3xl! py-16">
        <h1 className="text-3xl">{known === initial.length ? `Nhớ cả ${known} từ ngay lần đầu` : `Xong lượt này, nhớ ngay ${known} trên ${initial.length} từ`}</h1>
        <p className="mt-3 text-lg">Từ nào còn quên thì ngày mai gặp lại, từ đã nhớ thì lâu hơn mới hỏi.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/hom-nay" className="nut nut-chinh">Về Hôm nay</Link>
          {more > 0 && <a href="/on-tu" className="nut nut-vien">Ôn thêm {Math.min(15, more)} từ</a>}
          <Link href="/tu-vung" className="nut nut-vien">Học thêm từ mới</Link>
        </div>
      </main>
    );

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          <Link href="/on-lai" className="noi inline-flex min-h-11 items-center">Dừng</Link>
          <h1 className="flex-1 text-center text-base">Ôn từ đã lưu</h1>
          <span className="tabular-nums text-chu-phu">{again ? `Hỏi lại ${at - initial.length + 1}/${queue.length - initial.length}` : `Từ ${at + 1}/${initial.length}`}</span>
        </div>
      </header>
      <main key={at} className="hien khung max-w-3xl! flex-1 py-10 sm:py-16">
        {card.pic && <Pic id={card.pic} className="mb-4 size-36 rounded-khoi bg-mat p-2 sm:size-44" />}
        <p className="text-xl">{card.meaning}</p>
        {card.example
          ? <p lang="en" className="mt-4 text-3xl leading-snug sm:text-4xl sm:leading-snug"><Example text={card.example} open={open} /></p>
          : <p lang="en" className="mt-4 text-3xl sm:text-4xl"><span className="cho-trong">{open ? card.word : <>&nbsp;</>}</span></p>}
        <div className="mt-8 min-h-28" aria-live="polite">
          {open && (
            <div className="hien">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span lang="en" className="text-2xl font-semibold">{card.word}</span>{card.ipa && <span className="text-lg text-chu-phu">{card.ipa}</span>}
                <button type="button" className="nut nut-vien nut-tron shrink-0" aria-label={`Nghe từ ${card.word}`} onClick={() => speakLines([["W", card.word], ...(card.example ? [["W", card.example.replaceAll("*", "")] as ["W", string]] : [])])}><Icon name="play" /></button>
              </p>
              {card.translation && <p className="mt-2 text-lg">{card.translation}</p>}
            </div>
          )}
        </div>
      </main>
      <div className="sticky bottom-0 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
        <div className="khung flex max-w-3xl! flex-wrap items-center gap-3 py-3">
          {error ? <p role="alert" className="w-full font-semibold text-sai">{error}</p> : note && !open && <p className="w-full text-chu-phu" role="status">{note}</p>}
          {open ? (
            <>
              <button type="button" className="nut nut-vien flex-1" disabled={sending} onClick={() => void answer(false)}>Chưa nhớ</button>
              <button ref={yes} type="button" className="nut nut-chinh flex-1" disabled={sending} onClick={() => void answer(true)}>Nhớ rồi</button>
            </>
          ) : <button ref={flip} type="button" className="nut nut-chinh ml-auto w-full sm:w-auto" onClick={() => setOpen(true)}>Nghĩ xong rồi, xem từ</button>}
        </div>
      </div>
    </div>
  );
}
