"use client";
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/tieng.ts";
import type { WordCard } from "@/lib/word-play.ts";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { playSound, SoundButton } from "../player/audio.tsx";
import { FlipCard } from "./flip.tsx";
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
  const flip = () => { chime("lat"); setOpen(!open); };

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Door />
      <StudyTop back={back} stopHint="Lần sau mở lại đúng thẻ này" title={title} note="Xem thẻ từ mới" place={`${at + 1}/${cards.length}`} done={at + (open ? 1 : 0)} total={cards.length}
        keys={[["Enter", "Lật thẻ, rồi sang từ sau"], ["Tab", "Đi tới nút kế tiếp"], ["?", "Mở bảng này"]]} />
      <main className="khung max-w-3xl! flex-1 content-center py-6 sm:py-8">
        <FlipCard key={at} open={open} onTap={flip}
          left={last ? undefined : { label: "Từ sau", run: () => go(at + 1) }} right={at === 0 ? undefined : { label: "Từ trước", run: () => go(at - 1) }}
          front={<>
            {card.pic ? <Pic id={card.pic} className="size-52 rounded-[28px] sm:size-64" /> : <p className="grid size-44 place-items-center rounded-[28px] bg-vang/40 font-to text-8xl font-extrabold text-cam-chu" lang="en" aria-hidden>{card.word[0]}</p>}
            <strong lang="en" className="mt-4 text-4xl leading-tight [overflow-wrap:anywhere] sm:text-5xl">{card.word}</strong>
            <span className="mt-2 flex min-h-12 items-center gap-3 text-lg text-chu-phu">{card.ipa}<SoundButton sound={card.sound} label={`Nghe từ ${card.word}`} /></span>
          </>}
          back={<>
            <span className="flex items-center gap-4">{card.pic && <Pic id={card.pic} className="size-24 rounded-[20px]" />}<b lang="en" className="text-3xl [overflow-wrap:anywhere]">{card.word}</b></span>
            <p className="mt-4 font-to text-3xl font-extrabold leading-tight">{card.meaning}</p>
            {card.example && (
              <div className="hop mt-5 w-full px-4 py-4">
                <p className="flex items-center justify-center gap-3 text-xl leading-snug"><span lang="en" className="min-w-0">{card.example.split("*").map((p, i) => (i % 2 ? <strong key={i} className="rounded bg-phan/50 px-1">{p}</strong> : p))}</span>{card.exampleSound && <SoundButton sound={card.exampleSound} label="Nghe câu ví dụ" />}</p>
                <p className="mt-1 text-chu-phu">{card.translation}</p>
              </div>
            )}
          </>} />
        <p className="mt-7 text-center text-sm text-chu-phu">Bấm vào thẻ để lật, vuốt sang trái để qua từ sau.</p>
      </main>
      <StudyBar>
        <button type="button" className="nut nut-vien" disabled={at === 0} onClick={() => go(at - 1)}>Lùi</button>
        <div className="flex flex-1 justify-end *:flex-1 sm:*:flex-none">
          {!open ? <button ref={main} type="button" className="nut nut-chinh" onClick={flip}>Xem nghĩa</button>
            : last ? children : <button ref={main} type="button" autoFocus className="nut nut-chinh" onClick={() => go(at + 1)}>Từ tiếp theo</button>}
        </div>
      </StudyBar>
    </div>
  );
}
