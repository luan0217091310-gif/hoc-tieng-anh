"use client";
import Link from "@/components/di.tsx";
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/tieng.ts";
import type { Card } from "@/lib/vocab.ts";
import { Board } from "./bang.tsx";
import { Door, StudyBar, StudyTop } from "./khung-hoc.tsx";
import { Celebrate } from "./player/celebrate.tsx";
import { Icon } from "./ui.tsx";
import { FlipCard } from "./word/flip.tsx";
import { Pic } from "./word/pic.tsx";
import { speakLines } from "./voice.ts";

/** Câu ví dụ, từ cần nhớ là chỗ trống cho tới khi lật. Từ ghép có thể nằm ở hai chỗ. */
function Example({ text, open }: { text: string; open: boolean }) {
  return text.split("*").map((part, i) => (i % 2 ? <span key={i} className="cho-trong">{open ? part : <><span className="sr-only">chỗ trống</span>&nbsp;</>}</span> : part));
}

const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

type Props = {
  initial: Card[]; more: number;
  /** Ôn khi mất mạng: câu trả lời giữ trên máy, thoát và kết thúc đều ở lại trang đó. */
  away?: { keep: (word: string, remembered: boolean) => void; leave: () => void };
};

export function Cards({ initial, more, away }: Props) {
  const [queue, setQueue] = useState(initial);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<string>();
  const [known, setKnown] = useState(0);
  /** Từ vừa nhớ được vài lần liền mà chưa có câu tự đặt. */
  const [ready, setReady] = useState<string[]>([]);
  const flip = useRef<HTMLButtonElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  const card = queue[at];
  const again = at >= initial.length;

  useEffect(() => { (open ? yes : flip).current?.focus({ preventScroll: true }); }, [open, at]);

  async function answer(remembered: boolean) {
    setSending(true); setError(undefined);
    try {
      // Thẻ hỏi lại trong cùng lượt chỉ để nhớ thêm, lịch ôn đã tính từ lần đầu.
      if (!again && away) {
        away.keep(card.word, remembered);
        if (remembered) setKnown((n) => n + 1);
        setNote(remembered ? `“${card.word}” đã ghi trên máy` : `“${card.word}” sẽ hỏi lại ở cuối lượt này`);
      } else if (!again) {
        const r = await fetch("/api/tu/on", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ word: card.word, remembered }) });
        const data = await r.json();
        if (!r.ok) return setError(data.error);
        if (remembered) setKnown((n) => n + 1);
        if (data.ready) setReady((r) => [...r, card.word]);
        setNote(remembered ? (data.next ? `“${card.word}” gặp lại ngày ${day(data.next)}` : `“${card.word}” đã thuộc, không cần ôn nữa`) : `“${card.word}” sẽ hỏi lại ở cuối lượt này`);
      } else setNote(undefined);
      if (remembered) chime("dung");
      if (!remembered) setQueue((q) => [...q, card]);
      setOpen(false); setAt((n) => n + 1);
    } catch { setError("Chưa lưu được vì mất mạng. Bạn bấm lại khi có mạng."); } finally { setSending(false); }
  }

  const turn = () => { chime("lat"); setOpen(!open); };

  if (!card)
    return (
      <main className="pb-16">
        <Celebrate now score={known / initial.length} />
        <Board title={known === initial.length ? `Nhớ cả ${known} từ ngay lần đầu` : `Xong lượt này, nhớ ngay ${known} trên ${initial.length} từ`} dots={[known, initial.length]}
          actions={away ? <button type="button" className="nut nut-phan nut-to" onClick={away.leave}>Xong</button> : <>
            <Link href="/hom-nay" className="nut nut-phan nut-to">Về Hôm nay</Link>
            {ready[0] && <Link href={`/dat-cau?tu=${encodeURIComponent(ready[0])}`} className="noi inline-flex min-h-11 items-center text-white!">Đặt một câu với “{ready[0]}”</Link>}
            {more > 0 && <a href="/on-tu" className="noi inline-flex min-h-11 items-center text-white!">Ôn thêm {Math.min(15, more)} từ</a>}
            <Link href="/tu-vung" className="noi inline-flex min-h-11 items-center text-white!">Học thêm từ mới</Link>
          </>}>{away ? "Kết quả đang nằm trên máy này. Khi có mạng, bạn mở CapyUp là lịch ôn tự cập nhật." : ready[0] ? `Bạn đã nhớ “${ready[0]}” vài lần rồi. Thử đặt một câu của mình với từ đó, để không chỉ nhận ra mà còn dùng được.` : "Từ nào còn quên thì ngày mai gặp lại, từ đã nhớ thì lâu hơn mới hỏi."}</Board>
      </main>
    );

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Door />
      <StudyTop back={away ? "/ngoai-tuyen" : "/on-lai"} onStop={away && ((e) => { e.preventDefault(); away.leave(); })} stopHint="Lịch ôn được lưu sau mỗi từ" title="Ôn từ đã lưu" place={again ? `Hỏi lại ${at - initial.length + 1}/${queue.length - initial.length}` : `Từ ${at + 1}/${initial.length}`} done={at} total={queue.length}
        keys={[["Enter", "Lật thẻ, rồi chọn Nhớ rồi"], ["Tab", "Đi tới nút kế tiếp"], ["?", "Mở bảng này"]]} />
      <main className="khung max-w-3xl! flex-1 content-center py-6 sm:py-8">
        <FlipCard key={at} open={open} onTap={turn}
          left={open && !sending ? { label: "Chưa nhớ", run: () => void answer(false) } : undefined} right={open && !sending ? { label: "Nhớ rồi", run: () => void answer(true) } : undefined}
          front={<>
            {card.pic && <Pic id={card.pic} className="mb-3 size-36 rounded-[24px] sm:size-44" />}
            <p className="font-to text-2xl font-extrabold leading-tight">{card.meaning}</p>
            <p lang="en" className="mt-4 text-2xl leading-snug sm:text-3xl sm:leading-snug">{card.example ? <Example text={card.example} open={false} /> : <span className="cho-trong">&nbsp;</span>}</p>
          </>}
          back={open ? <>
            <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span lang="en" className="text-4xl font-semibold [overflow-wrap:anywhere]">{card.word}</span>{card.ipa && <span className="text-lg text-chu-phu">{card.ipa}</span>}
              <button type="button" className="nut nut-vien nut-tron shrink-0" aria-label={`Nghe từ ${card.word}`} onClick={() => speakLines([["W", card.word], ...(card.example ? [["W", card.example.replaceAll("*", "")] as ["W", string]] : [])])}><Icon name="play" /></button>
            </p>
            <p className="mt-2 font-to text-2xl font-extrabold">{card.meaning}</p>
            {card.example && <div className="hop mt-5 w-full px-4 py-4"><p lang="en" className="text-xl leading-snug"><Example text={card.example} open /></p>{card.translation && <p className="mt-1 text-chu-phu">{card.translation}</p>}</div>}
            {card.mine && <div className="hop mt-3 w-full px-4 py-4"><p className="text-sm font-semibold text-chu-phu">Câu của bạn</p><p lang="en" className="text-xl leading-snug [overflow-wrap:anywhere]">{card.mine}</p></div>}
          </> : null} />
        <p className="mt-7 text-center text-sm text-chu-phu">{open ? "Vuốt sang phải là nhớ rồi, sang trái là chưa nhớ." : "Đoán từ trong đầu, rồi bấm vào thẻ để lật."}</p>
      </main>
      <StudyBar>
        {error ? <p role="alert" className="w-full font-semibold text-sai">{error}</p> : note && !open && <p className="w-full text-chu-phu" role="status">{note}</p>}
        {open ? (
          <>
            <button type="button" className="nut nut-vien flex-1" disabled={sending} onClick={() => void answer(false)}>Chưa nhớ</button>
            <button ref={yes} type="button" className="nut nut-chinh flex-1" disabled={sending} onClick={() => void answer(true)}>Nhớ rồi</button>
          </>
        ) : <button ref={flip} type="button" className="nut nut-chinh ml-auto w-full sm:w-auto" onClick={turn}>Nghĩ xong rồi, xem từ</button>}
      </StudyBar>
    </div>
  );
}
