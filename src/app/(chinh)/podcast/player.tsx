"use client";

import { useEffect, useRef, useState } from "react";
import { ReadBox, ReadSettings } from "@/components/cach-doc.tsx";
import { useRadio, type Track } from "@/components/dai.tsx";
import { Dictionary, LookupButton, Tap } from "@/components/reader.tsx";
import { Icon } from "@/components/ui.tsx";
import { clock } from "@/lib/labels.ts";
import { transcript } from "./actions.ts";

export function Player({ track }: { track: Track }) {
  const { slug, duration, start } = track;
  const radio = useRadio();
  const mine = radio.track?.slug === slug;
  const time = mine ? radio.time : start, playing = mine && radio.playing, failed = mine && radio.failed;
  const panel = useRef<HTMLOListElement>(null);
  const [lines, setLines] = useState<Awaited<ReturnType<typeof transcript>>>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const active = lines.findLastIndex(line => line.at <= time);

  // Đang nghe tập khác thì để yên cho nghe tiếp, bấm Nghe ở đây mới đổi tập.
  const latest = useRef(radio);
  useEffect(() => { latest.current = radio; });
  useEffect(() => {
    const now = latest.current;
    if (now.track?.slug !== slug && !now.playing) now.tune(track);
    return () => latest.current.leave(slug);
  }, [slug]); // eslint-disable-line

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
  const seek = (to: number) => { if (mine) radio.seek(to); else radio.play({ ...track, start: to }); };

  return <Dictionary>
    <section aria-label="Điều khiển phát" className="giay sticky top-[5.4rem] z-10 mt-8 px-4 pb-4 pt-2 sm:px-6">
      <div className="flex items-center gap-3 font-semibold tabular-nums">
        <span>{clock(time)}</span>
        <input aria-label="Vị trí nghe" aria-valuetext={clock(time)} className="thanh-nghe h-11 min-w-0 flex-1" style={{ "--da": `${(time / duration) * 100}%` } as React.CSSProperties} type="range"
          min={0} max={duration} step={0.1} value={Math.min(time, duration)} onChange={e => seek(e.currentTarget.valueAsNumber)}/>
        <span>{clock(duration)}</span>
      </div>
      <div className="flex items-center justify-center gap-2 sm:gap-5">
        <button aria-label="Lùi 5 giây" className="nut nut-vien px-2.5! sm:px-3!" onClick={() => seek(time - 5)}>−5 s</button>
        <button className="nut nut-chinh min-w-24 px-3! sm:min-w-28 sm:px-4!" onClick={() => radio.play({ ...track, start: time })}>
          <Icon name={playing ? "pause" : "play"}/>{playing ? "Dừng" : failed ? "Thử lại" : "Nghe"}
        </button>
        <button aria-label="Tiến 5 giây" className="nut nut-vien px-2.5! sm:px-3!" onClick={() => seek(time + 5)}>+5 s</button>
        <select aria-label="Tốc độ phát" className="w-18! shrink-0 px-1! sm:w-20!" value={radio.rate} onChange={e => radio.setRate(Number(e.currentTarget.value))}>{[0.75, 1, 1.25, 1.5].map(n => <option key={n} value={n}>{String(n).replace(".", ",")}×</option>)}</select>
      </div>
      {failed && <p role="alert" className="mt-2 text-center">Chưa phát được tiếng. Hãy thử lại.</p>}
      {mine && radio.unsaved && <p role="alert" className="mt-2 text-center">Chưa lưu được vị trí nghe.</p>}
    </section>
    <p className="mt-4 text-sm text-chu-phu">Sang trang khác podcast vẫn phát, có thanh nhỏ ở góc màn hình.</p>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5">
      <button className="noi min-h-11" aria-expanded={open} disabled={busy} onClick={toggle}>
        {busy ? "Đang tải…" : loadError ? "Tải lại lời thoại" : open ? "Ẩn lời thoại" : "Xem lời thoại"}
      </button>
      {open && <div className="flex gap-5"><LookupButton/><ReadSettings/></div>}
    </div>
    {open && <>
      <p className="mb-3 text-sm text-chu-phu">Chạm vào từ để xem nghĩa. Bấm mốc thời gian để nghe từ đó.</p>
      <ReadBox className="hien"><ol ref={panel} className="relative max-h-[56vh] overflow-y-auto p-3 sm:p-5">
        {lines.map((line, i) => <li key={i} aria-current={i === active ? "step" : undefined}
          className="rounded-[20px] px-4 pb-4 aria-[current=step]:bg-cam-nhat">
          <button className="noi min-h-11 tabular-nums" onClick={() => seek(line.at)}>{line.name} · {clock(line.at)}</button>
          <p lang="en" className="chu-doc"><Tap text={line.text}/></p>
        </li>)}
      </ol></ReadBox>
    </>}
  </Dictionary>;
}
