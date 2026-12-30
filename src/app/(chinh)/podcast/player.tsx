"use client";

import { useEffect, useRef, useState } from "react";
import { Dictionary, LookupButton, Tap } from "@/components/reader.tsx";
import { Icon } from "@/components/ui.tsx";
import { transcript } from "./actions.ts";
import { clock } from "./radio.tsx";

export function Player({ slug, src, duration, start }: { slug: string; src: string; duration: number; start: number }) {
  const audio = useRef<HTMLAudioElement>(null);
  const panel = useRef<HTMLOListElement>(null);
  const [time, setTime] = useState(start);
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [lines, setLines] = useState<Awaited<ReturnType<typeof transcript>>>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const active = lines.findLastIndex(line => line.at <= time);

  useEffect(() => {
    const el = audio.current!;
    el.currentTime = start;
    let last = start;
    function save() {
      const pos = el.ended ? 0 : el.currentTime;
      if (Math.abs(pos - last) < 0.05) return;
      last = pos;
      void fetch(`/podcast/${slug}/vi-tri`, {
        method: "POST", body: JSON.stringify(pos), headers: { "Content-Type": "application/json" }, keepalive: true,
      }).then(r => {
        if (r.status !== 204) throw new Error();
        setUnsaved(false);
      }).catch(() => { last = -1; setUnsaved(true); });
    }
    const tick = setInterval(() => { if (!el.paused) save(); }, 5000);
    const hide = () => { if (document.hidden) save(); };
    document.addEventListener("visibilitychange", hide);
    el.addEventListener("pause", save);
    el.addEventListener("seeked", save);
    el.addEventListener("ended", save);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", hide);
      el.removeEventListener("pause", save);
      el.removeEventListener("seeked", save);
      el.removeEventListener("ended", save);
      save();
    };
  }, [slug, start]);

  useEffect(() => {
    const list = panel.current;
    const row = list?.children[active] as HTMLElement | undefined;
    if (open && list && row) list.scrollTop = row.offsetTop - 8;
  }, [open, active]);

  async function toggle() {
    if (lines.length) return setOpen(!open);
    setBusy(true);
    try {
      setLines(await transcript(slug));
      setOpen(true);
      setLoadError(false);
    } catch { setLoadError(true); } finally { setBusy(false); }
  }

  function seek(to: number) {
    const el = audio.current!;
    el.currentTime = Math.max(0, Math.min(duration, to));
    setTime(el.currentTime);
  }

  async function play() {
    const el = audio.current!;
    if (!el.paused) return el.pause();
    if (failed) { el.load(); seek(time); }
    if (el.ended || el.currentTime >= duration) seek(0);
    setFailed(false);
    try { await el.play(); } catch { setFailed(true); }
  }

  return <Dictionary>
    <audio ref={audio} src={src} preload="metadata" onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setPlaying(false); setFailed(true); }}/>
    <section aria-label="Điều khiển phát" className="sticky top-0 z-10 border-b border-ke bg-nen pb-4 pt-3">
      <div className="flex items-center gap-3 tabular-nums">
        <span>{clock(time)}</span>
        <input aria-label="Vị trí nghe" aria-valuetext={clock(time)} className="h-11 min-w-0 flex-1 accent-bang" type="range"
          min={0} max={duration} step={0.1} value={Math.min(time, duration)} onChange={e => seek(e.currentTarget.valueAsNumber)}/>
        <span>{clock(duration)}</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-5">
        <button aria-label="Lùi 5 giây" className="nut nut-vien px-3!" onClick={() => seek(time - 5)}>−5 s</button>
        <button className="nut nut-chinh px-3!" onClick={play}>
          <Icon name={playing ? "pause" : "play"}/>{playing ? "Dừng" : failed ? "Thử lại" : "Nghe"}
        </button>
        <button aria-label="Tiến 5 giây" className="nut nut-vien px-3!" onClick={() => seek(time + 5)}>+5 s</button>
        <select aria-label="Tốc độ phát" className="w-20! px-1!" value={rate} onChange={e => {
          const value = Number(e.currentTarget.value);
          setRate(value);
          audio.current!.playbackRate = value;
        }}>{[0.75, 1, 1.25, 1.5].map(n => <option key={n} value={n}>{n}×</option>)}</select>
      </div>
      {failed && <p role="alert">Chưa phát được tiếng. Hãy thử lại.</p>}
      {unsaved && <p role="alert">Chưa lưu được vị trí nghe.</p>}
    </section>
    <div className="mt-3 flex items-center justify-between gap-2">
      <button className="noi min-h-11" aria-expanded={open} disabled={busy} onClick={toggle}>
        {busy ? "Đang tải…" : loadError ? "Tải lại lời thoại" : open ? "Ẩn lời thoại" : "Xem lời thoại"}
      </button>
      {open && <LookupButton/>}
    </div>
    {open && <>
      <p className="mb-3 text-sm text-chu-phu">Chạm vào từ để xem nghĩa. Bấm mốc thời gian để nghe từ đó.</p>
      <ol ref={panel} className="relative max-h-[50vh] overflow-y-auto rounded-khoi border border-ke bg-mat">
        {lines.map((line, i) => <li key={i} aria-current={i === active ? "step" : undefined}
          className="px-4 pb-4 aria-[current=step]:bg-bang-nhat">
          <button className="noi min-h-11 tabular-nums" onClick={() => seek(line.at)}>{line.name} · {clock(line.at)}</button>
          <p lang="en" className="text-xl leading-relaxed"><Tap text={line.text}/></p>
        </li>)}
      </ol>
    </>}
  </Dictionary>;
}
