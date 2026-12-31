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
  const [playing, setPlaying] = useState<"cu" | "moi" | null>(null);
  const halt = useRef<(() => void) | null>(null);
  const take = takes[Math.min(pick, takes.length - 1)];
  const names = useMemo(() => takes.map((t, i) => `${i === 0 ? "Bản đầu tiên" : i === takes.length - 1 ? "Lần trước" : "Bản"} · ${day(t.at)}`), [takes]);

  useEffect(() => {
    let on = true;
    const url = URL.createObjectURL(take.blob);
    setClip(null);
    void take.blob.arrayBuffer().then((data) => decode(data, url)).then((c) => { if (on) setClip(c); }).catch(() => {});
    return () => { on = false; URL.revokeObjectURL(url); };
  }, [take]);
  useEffect(() => () => halt.current?.(), []);

  function play(which: "cu" | "moi", then?: () => void) {
    halt.current?.();
    if (playing === which && !then) return setPlaying(null);
    setPlaying(which);
    halt.current = playSound({ audio: which === "cu" ? clip!.url : mine.url }, 1, () => { setPlaying(null); then?.(); });
  }
  if (!clip) return null;
  const scale = Math.max(clip.seconds, mine.seconds, model?.seconds ?? 0, 1);
  return (
    <section className="giay hien relative p-4 sm:p-5" aria-label="Bản thu trước đây">
      <Art name="o-podcast" className="pointer-events-none absolute -top-7 right-5 h-16 w-auto" />
      <h2 className="pr-20 text-2xl">Bạn của lần trước</h2>
      <p className="text-chu-phu">Bản thu chỉ nằm trên máy này, xóa được ở Tài khoản.</p>
      {takes.length > 1 && <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chọn bản thu cũ">{names.map((n, i) => <button key={takes[i].id} type="button" className="chip px-3! text-sm" aria-pressed={pick === i} onClick={() => { halt.current?.(); setPlaying(null); setPick(i); }}>{n}</button>)}</div>}
      <div className="mt-4 space-y-4">
        <Wave name={takes.length > 1 ? "Bản cũ" : names[0]} tone="mau" clip={clip} scale={scale} playing={playing === "cu"} onPlay={() => play("cu")} />
        <Wave name="Bản vừa thu" tone="ban" clip={mine} scale={scale} playing={playing === "moi"} onPlay={() => play("moi")} />
      </div>
      <button type="button" className="noi mt-2 inline-flex min-h-11 items-center" onClick={() => play("cu", () => play("moi", () => {}))}>Nghe bản cũ rồi bản mới</button>
      {take.score !== null && <p className="text-chu-phu">Bản cũ máy chấm khoảng {take.score} trên 100 điểm.</p>}
    </section>
  );
}
