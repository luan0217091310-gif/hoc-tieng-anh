"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Take } from "@/lib/ban-thu.ts";
import { playSound } from "../player/audio.tsx";
import { Art } from "../tranh.tsx";
import { decode, type Clip } from "./recorder.ts";
import { Wave } from "./wave.tsx";

const day = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

/** Bản thu ngày trước của chính câu này, đặt cạnh bản vừa thu. Tất cả nằm trên máy của người học. */
export function Before({ takes, mine, model }: { takes: Take[]; mine: Clip; model: Clip | null }) {
  const [pick, setPick] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);
  const take = takes[Math.min(pick, takes.length - 1)];
  const names = useMemo(() => takes.map((t, i) => `${i === 0 ? "Bản đầu tiên" : i === takes.length - 1 ? "Lần trước" : "Bản"} · ${day(t.at)}`), [takes]);

  useEffect(() => {
    let on = true;
    const url = URL.createObjectURL(take.blob);
    setClip(null);
    void take.blob.arrayBuffer().then((data) => decode(data, url)).then((c) => { if (on) setClip(c); }).catch(() => {});
    return () => { on = false; URL.revokeObjectURL(url); };
  }, [take]);
  if (!clip) return null;
  return (
    <section className="giay hien relative p-4 sm:p-5" aria-label="Bản thu trước đây">
      <Art name="o-podcast" className="pointer-events-none absolute -top-7 right-5 h-16 w-auto" />
      <h2 className="pr-20 text-2xl">Bạn của lần trước</h2>
      <p className="text-chu-phu">Bản thu chỉ nằm trên máy này, xóa được ở Tài khoản.</p>
      {takes.length > 1 && <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chọn bản thu cũ">{names.map((n, i) => <button key={takes[i].id} type="button" className="chip px-3! text-sm" aria-pressed={pick === i} onClick={() => setPick(i)}>{n}</button>)}</div>}
      <Pair key={take.id} old={clip} mine={mine} model={model} names={[takes.length > 1 ? "Bản cũ" : names[0], "Bản vừa thu"]} />
      {take.score !== null && <p className="text-chu-phu">Bản cũ máy chấm khoảng {take.score} trên 100 điểm.</p>}
    </section>
  );
}

/** Nghe từng bản hoặc nối tiếp, cùng thước thời gian cho cả hai. */
export function Pair({ old, mine, model, names, action = "Nghe bản cũ rồi bản mới", notes }: {
  old: Clip; mine: Clip; names: [string, string]; model?: Clip | null; action?: string; notes?: [React.ReactNode, React.ReactNode];
}) {
  const [playing, setPlaying] = useState<number | null>(null);
  const halt = useRef<(() => void) | null>(null);
  useEffect(() => () => halt.current?.(), []);
  const scale = Math.max(old.seconds, mine.seconds, model?.seconds ?? 0, 1);
  function play(i: number, both = false) {
    halt.current?.();
    if (playing === i && !both) return setPlaying(null);
    setPlaying(i);
    halt.current = playSound({ audio: i ? mine.url : old.url }, 1, () => {
      if (both && i === 0) play(1, true);
      else setPlaying(null);
    });
  }
  return (
    <>
      <div className="mt-4 space-y-4">
        {[old, mine].map((clip, i) => <div key={i}>
          <Wave name={names[i]} tone={i ? "ban" : "mau"} clip={clip} scale={scale} playing={playing === i} onPlay={() => play(i)} />
          {notes?.[i]}
        </div>)}
      </div>
      <button type="button" className="noi mt-2 inline-flex min-h-11 items-center" onClick={() => play(0, true)}>{action}</button>
    </>
  );
}
