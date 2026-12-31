"use client";
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/tieng.ts";
import type { Review } from "@/lib/rules.ts";
import type { Card } from "@/lib/vocab.ts";
import { Board } from "../bang.tsx";
import Link from "../di.tsx";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { ReviewView } from "../player/review.tsx";
import { Icon } from "../ui.tsx";
import { speakLines } from "../voice.ts";
import { Pic } from "./pic.tsx";

/** Đề gợi ý xoay vòng, để không phải nghĩ xem nên viết về gì. */
const IDEAS = ["Kể một việc có thật của bạn.", "Nói về một người bạn quen.", "Kể một chuyện hôm qua hoặc tuần trước.", "Nói một điều bạn đang muốn làm.", "Viết một câu hỏi bạn sẽ hỏi bạn bè."];

type Props = {
  who: string; cards: Card[]; more: number;
  /** Câu đã lưu, khi mở để sửa. */
  old?: string;
};

export function MakeSentences({ who, cards, more, old = "" }: Props) {
  const [queue, setQueue] = useState(cards);
  const [at, setAt] = useState(0);
  const [text, setText] = useState(old);
  const [checked, setChecked] = useState<{ text: string; review: Review } | null>(null);
  const [saved, setSaved] = useState<{ text: string; review: Review } | null>(null);
  const [made, setMade] = useState<{ word: string; text: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const box = useRef<HTMLTextAreaElement>(null);
  const key = `dat-cau:${who}`;
  const card = queue[at];

  // Câu đang viết dở giữ trên máy này; vào lại thì mở đúng từ đó.
  useEffect(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(key) ?? "null") as { word: string; text: string } | null;
      const mine = draft && cards.find((c) => c.word === draft.word);
      if (!mine) return;
      setQueue([mine, ...cards.filter((c) => c !== mine)]);
      setText(draft.text);
    } catch { /* Trình duyệt chặn lưu: viết lại từ đầu. */ }
  }, [key, cards]);
  const keep = (value: string) => {
    setText(value);
    try { if (value.trim() && value !== old) localStorage.setItem(key, JSON.stringify({ word: card.word, text: value })); else localStorage.removeItem(key); } catch { /* chỉ mất phần nháp */ }
  };

  async function send(save: boolean) {
    setBusy(true); setError(undefined);
    try {
      const r = await fetch("/api/tu/cau", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ word: card.word, text, luu: save }) });
      const data = await r.json();
      if (!r.ok) return setError(data.error);
      if (!save) return setChecked({ text, review: data.review });
      setSaved({ text: text.trim(), review: data.review }); chime("dung");
      setMade((m) => [...m.filter((x) => x.word !== card.word), { word: card.word, text: text.trim() }]);
      try { localStorage.removeItem(key); } catch { /* không có nháp để xóa */ }
    } catch { setError("Chưa gửi được vì mất mạng. Câu của bạn vẫn còn trong ô, bấm lại khi có mạng."); } finally { setBusy(false); }
  }

  function next() {
    setText(""); setChecked(null); setSaved(null); setError(undefined); setAt((n) => n + 1);
    try { localStorage.removeItem(key); } catch { /* không có nháp để xóa */ }
    scrollTo({ top: 0 });
  }
  useEffect(() => { if (at > 0) box.current?.focus({ preventScroll: true }); }, [at]);

  if (!card)
    return (
      <main className="pb-16">
        <Board art={made.length ? "c-viet" : "c-nghi"} title={made.length ? `Bạn vừa viết ${made.length} câu của mình` : "Để dành, lúc khác viết cũng được"}
          actions={<>
            <Link href="/hom-nay" className="nut nut-phan nut-to">Về Hôm nay</Link>
            {more > 0 && <a href="/dat-cau" className="noi inline-flex min-h-11 items-center text-white!">Đặt câu với {Math.min(5, more)} từ nữa</a>}
            <Link href="/tu-vung/cua-toi#cau-cua-ban" className="noi inline-flex min-h-11 items-center text-white!">Xem mọi câu đã viết</Link>
          </>}>
          {made.length ? <><ul className="space-y-1.5">{made.map((m) => <li key={m.word} lang="en">{m.text}</li>)}</ul><p className="mt-3">Lần ôn thẻ tới, câu này hiện ở mặt sau của từ.</p></> : "Các từ này vẫn chờ ở mục Từ của tôi."}
        </Board>
      </main>
    );

  const fresh = checked?.text === text, clean = fresh && checked.review.notes.length === 0;
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Door />
      <StudyTop back="/tu-vung/cua-toi" stopHint="Câu đang viết được giữ trên máy này" title={old ? "Sửa câu của bạn" : "Đặt câu với từ đã nhớ"} place={`Từ ${at + 1}/${queue.length}`} done={at + (saved ? 1 : 0)} total={queue.length} />
      <main className="khung max-w-3xl! flex-1 py-6 sm:py-8">
        <section key={card.word} className="giay to-giay cau-vao space-y-6 sm:p-8!">
          <div className="flex items-start gap-4 sm:gap-6">
            {card.pic && <Pic id={card.pic} className="size-24 shrink-0 rounded-[20px] sm:size-32" />}
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <strong lang="en" className="text-3xl [overflow-wrap:anywhere] sm:text-4xl">{card.word}</strong>
                <button type="button" className="nut nut-vien nut-tron shrink-0" aria-label={`Nghe từ ${card.word}`} onClick={() => speakLines([["W", card.word]])}><Icon name="play" /></button>
              </p>
              <p className="mt-1 text-lg font-semibold">{card.meaning}</p>
              {card.example && <p className="mt-1 text-chu-phu">Ví dụ: <span lang="en" className="text-chu">{card.example.replaceAll("*", "")}</span></p>}
            </div>
          </div>
          {saved ? (
            <>
              <div className="hop px-5 py-4" role="status"><p className="flex items-center gap-2 font-semibold text-dung"><Icon name="check" />Đã lưu câu của bạn</p><p lang="en" className="mt-1 text-xl leading-snug [overflow-wrap:anywhere]">{saved.text}</p></div>
              <ReviewView review={saved.review} title="Góp ý sau khi lưu" />
            </>
          ) : (
            <>
              <label className="block">
                <span className="block font-semibold">Viết một câu có “<span lang="en">{card.word}</span>”</span>
                <span className="mb-1.5 block text-chu-phu">{IDEAS[(card.word.length + at) % IDEAS.length]}</span>
                <textarea ref={box} lang="en" rows={2} maxLength={300} value={text} readOnly={busy} onChange={(e) => keep(e.target.value)} autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} className="field-sizing-content text-lg! leading-relaxed" style={{ minHeight: "calc(2lh + 1.5rem)" }} />
              </label>
              {checked && <ReviewView review={checked.review} title={fresh ? "Tự sửa trước đã" : "Góp ý cho câu vừa rồi"} />}
              {checked && !clean && <p>Sửa ngay trong ô ở trên. Cách sửa mở ra sau khi lưu.</p>}
            </>
          )}
        </section>
      </main>
      <StudyBar>
        {error && <p role="alert" className="w-full font-semibold text-sai">{error}</p>}
        {saved ? <>
          <button type="button" className="nut nut-vien" onClick={() => { setSaved(null); setChecked(null); }}>Sửa câu này</button>
          <button type="button" className="nut nut-chinh ml-auto" onClick={next}>{at + 1 < queue.length ? "Từ tiếp theo" : "Xong"}</button>
        </> : <>
          <button type="button" className="noi min-h-11" disabled={busy} onClick={next}>{old ? "Giữ câu cũ" : "Để sau"}</button>
          {checked && !clean && <button type="button" className={`nut ml-auto ${fresh ? "nut-chinh" : "nut-vien"}`} disabled={busy || !text.trim()} onClick={() => void send(true)}>Lưu câu</button>}
          {!fresh && <button type="button" className={`nut nut-chinh ${checked ? "" : "ml-auto"}`} disabled={busy || !text.trim()} onClick={() => void send(false)}>{checked ? "Dò lại" : "Dò lỗi"}</button>}
          {clean && <button type="button" className="nut nut-chinh ml-auto" disabled={busy} onClick={() => void send(true)}>Lưu câu</button>}
        </>}
      </StudyBar>
    </div>
  );
}
