"use client";

import { useEffect, useRef, useState } from "react";
import { ReadBox, ReadSettings, vietnamese } from "@/components/cach-doc.tsx";
import { LookupButton, Tap } from "@/components/reader.tsx";
import { Icon } from "@/components/ui.tsx";
import { saveParagraph, translate } from "./actions.ts";

type Paragraph = { text: string; src: string };

function Translation({ slug, index }: { slug: string; index: number }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const always = vietnamese.use() === "bat";
  useEffect(() => { if (always && !open && !busy && !error) void toggle(); else if (!always && open) setOpen(false); }, [always]); // eslint-disable-line
  async function toggle() {
    if (value) return setOpen(!open);
    setBusy(true);
    try {
      setValue(await translate(slug, index));
      setError(false);
      setOpen(true);
    } catch { setError(true); } finally { setBusy(false); }
  }
  return <>
    <button className="noi min-h-11" type="button" aria-expanded={open} disabled={busy} onClick={toggle}>
      {busy ? "Đang tải…" : error ? "Thử dịch lại" : open ? "Ẩn bản dịch" : "Xem bản dịch"}
    </button>
    {open && <p className="hien basis-full py-2 text-chu-phu">{value}</p>}
  </>;
}

export function Reading({ slug, paragraphs, start }: { slug: string; paragraphs: Paragraph[]; start: number }) {
  const player = useRef<HTMLAudioElement>(null);
  const blocks = useRef<(HTMLLIElement | null)[]>([]);
  const [index, setIndex] = useState(start);
  const [playing, setPlaying] = useState(false);
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const continuous = useRef(false);
  const current = useRef(start);

  function mark(i: number) {
    if (i === current.current) return;
    current.current = i;
    setIndex(i);
    void saveParagraph(slug, i).then(() => setUnsaved(false), () => setUnsaved(true));
  }

  useEffect(() => {
    if (start > 0) blocks.current[start]?.scrollIntoView({ block: "start" });
    function track() {
      if (!player.current?.paused) return;
      const line = 200;
      let visible = -1;
      blocks.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) visible = i;
      });
      if (visible >= 0) mark(visible);
    }
    window.addEventListener("scrollend", track);
    return () => window.removeEventListener("scrollend", track);
  }, [slug]);

  function play(i: number, all: boolean, resume = false) {
    const audio = player.current!;
    setError(false);
    continuous.current = all;
    mark(i);
    if (!resume) audio.src = paragraphs[i].src;
    blocks.current[i]?.scrollIntoView({ block: "start" });
    void audio.play().catch(e => { if (e.name !== "AbortError") setError(true); });
  }

  function finish() {
    setPausedAt(null);
    if (continuous.current && index + 1 < paragraphs.length) play(index + 1, true);
    else setPlaying(false);
  }

  return <>
    <audio ref={player} onPlaying={() => { setPlaying(true); setPausedAt(null); }}
      onPause={e => { setPlaying(false); if (!e.currentTarget.ended) setPausedAt(index); }}
      onEnded={finish} onError={() => { setPlaying(false); setError(true); }} />
    <div className="giay sticky top-[5.4rem] z-10 mt-8 flex flex-wrap items-center gap-x-5 px-3 py-2.5 sm:px-5">
      <button type="button" className="nut nut-chinh mr-auto px-4!" onClick={() => {
        if (playing) player.current?.pause();
        else if (!error && pausedAt === index) play(index, continuous.current, true);
        else play(0, true);
      }}>
        <Icon name={playing ? "pause" : "play"}/>
        {playing ? "Tạm dừng" : !error && pausedAt === index ? "Nghe tiếp" : "Nghe cả truyện"}
      </button>
      <LookupButton/>
      <ReadSettings dual/>
      {error && <p role="alert" className="basis-full">Chưa phát được tiếng. <button className="noi min-h-11" onClick={() => play(index, continuous.current)}>Thử lại</button></p>}
      {unsaved && <p role="alert" className="basis-full">Chưa lưu được đoạn đang đọc. <button className="noi min-h-11" onClick={() => { current.current = -1; mark(index); }}>Thử lại</button></p>}
    </div>
    <p className="mt-4 text-sm text-chu-phu">Chạm vào từ để xem nghĩa. Vị trí đọc được lưu theo đoạn.</p>
    <ReadBox className="mt-4 p-3 sm:p-6"><ol>
      {paragraphs.map(({ text }, i) => (
        <li key={i} ref={el => { blocks.current[i] = el; }} aria-current={index === i ? "step" : undefined}
          className="scroll-mt-44 rounded-[22px] px-3 py-4 aria-[current=step]:bg-cam-nhat sm:px-6" onClick={() => { if (player.current?.paused) mark(i); }}>
          <p lang="en" className="chu-doc"><Tap text={text}/></p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <button type="button" className="inline-flex min-h-11 items-center gap-2 font-semibold text-cam-chu"
              onClick={() => playing && index === i ? player.current?.pause() : play(i, false)}>
              <Icon name={playing && index === i ? "pause" : "play"}/>
              {playing && index === i ? "Dừng" : "Nghe"} đoạn {i + 1}
            </button>
            <Translation slug={slug} index={i}/>
          </div>
        </li>
      ))}
    </ol></ReadBox>
  </>;
}
