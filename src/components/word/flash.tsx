"use client";
import Link from "@/components/di.tsx";
import { useEffect, useRef, useState } from "react";
import type { WordCard } from "@/lib/word-play.ts";
import { playSound, SoundButton } from "../player/audio.tsx";
import { Pic } from "./pic.tsx";

/** Thẻ hình để làm quen từ mới. Thoát ra vào lại thì mở đúng thẻ đang xem. */
export function Flash({ cards, title, place, back, children }: { cards: WordCard[]; title: string; place: string; back: string; children: React.ReactNode }) {
  const key = `the-tu:${place}`;
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const main = useRef<HTMLButtonElement>(null);
  const card = cards[at];
  const last = at === cards.length - 1;

  useEffect(() => {
    try { const n = Number(localStorage.getItem(key)); if (n > 0 && n < cards.length) setAt(n); } catch { /* trình duyệt chặn lưu thì mở từ thẻ đầu */ }
  }, [key, cards.length]);
  const go = (n: number) => {
    setAt(n); setOpen(false);
    try { localStorage.setItem(key, String(n)); } catch { /* như trên */ }
    playSound(cards[n].sound, 1, () => {});
    main.current?.focus({ preventScroll: true });
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ke bg-mat">
        <div className="khung flex min-h-16 items-center gap-4">
          <Link href={back} className="noi inline-flex min-h-11 items-center">Dừng</Link>
          <h1 className="min-w-0 flex-1 text-center text-base leading-snug">{title}<span className="block text-sm font-normal text-chu-phu">Xem thẻ từ mới</span></h1>
          <span className="tabular-nums text-chu-phu">{at + 1}/{cards.length}</span>
        </div>
      </header>
      <main key={at} className="hien khung max-w-3xl! flex-1 py-6 text-center sm:py-10">
        {card.pic ? <Pic id={card.pic} className="mx-auto size-52 rounded-khoi bg-mat p-3 sm:size-72" /> : <p className="mx-auto grid size-40 place-items-center rounded-khoi bg-mat text-7xl text-ke" lang="en" aria-hidden>{card.word[0]}</p>}
        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <strong lang="en" className="text-4xl">{card.word}</strong>{card.ipa && <span className="text-lg text-chu-phu">{card.ipa}</span>}<SoundButton sound={card.sound} label={`Nghe từ ${card.word}`} />
        </p>
        <div className="mt-4 min-h-32" aria-live="polite">
          {open && (
            <div className="hien">
              <p className="text-2xl font-semibold">{card.meaning}</p>
              {card.example && (
                <>
                  <p className="mt-3 flex items-center justify-center gap-3 text-xl leading-snug"><span lang="en" className="min-w-0">{card.example.split("*").map((p, i) => (i % 2 ? <strong key={i} className="bg-phan/40">{p}</strong> : p))}</span>{card.exampleSound && <SoundButton sound={card.exampleSound} label="Nghe câu ví dụ" />}</p>
                  <p className="text-chu-phu">{card.translation}</p>
                </>
              )}
            </div>
          )}
        </div>
      </main>
      <div className="sticky bottom-0 border-t border-ke bg-mat pb-[env(safe-area-inset-bottom)] shadow-day">
        <div className="khung flex max-w-3xl! items-center gap-3 py-3">
          <button type="button" className="nut nut-vien" disabled={at === 0} onClick={() => go(at - 1)}>Lùi</button>
          <div className="flex flex-1 justify-end *:flex-1 sm:*:flex-none">
            {!open ? <button ref={main} type="button" className="nut nut-chinh" onClick={() => setOpen(true)}>Xem nghĩa</button>
              : last ? children : <button ref={main} type="button" autoFocus className="nut nut-chinh" onClick={() => go(at + 1)}>Từ tiếp theo</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
