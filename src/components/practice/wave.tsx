"use client";
import { useEffect, useRef } from "react";
import { Icon } from "../ui.tsx";
import { bars, type Clip } from "./recorder.ts";

const COUNT = 72;
const seconds = (s: number) => `${s.toFixed(1).replace(".", ",")} giây`;

/**
 * Hình sóng của một bản tiếng. Hai bản dùng chung thước thời gian (`scale` giây cho cả chiều ngang),
 * nên nhìn là biết mình nói nhanh hay chậm hơn mẫu, chỗ nào ngắt. Đang phát thì có vạch chạy theo.
 */
export function Wave({ name, clip, scale, playing, onPlay, tone }: { name: string; clip: Clip; scale: number; playing: boolean; onPlay?: () => void; tone: "mau" | "ban" }) {
  const width = Math.max(8, Math.round((clip.seconds / scale) * COUNT));
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      {onPlay && <button type="button" onClick={onPlay} aria-label={playing ? "Dừng" : `Nghe ${name.toLowerCase()}`} className="nut nut-vien nut-tron shrink-0"><Icon name={playing ? "stop" : "play"} /></button>}
      <div className="min-w-0 flex-1">
        <p className="flex justify-between gap-3 text-sm"><span className="font-semibold">{name}</span><span className="tabular-nums text-chu-phu">{seconds(clip.seconds)}</span></p>
        <div className="relative mt-1 overflow-hidden">
          <svg viewBox={`0 0 ${COUNT * 4} 40`} preserveAspectRatio="none" className={`h-14 w-full ${tone === "mau" ? "text-vien" : "text-cam"}`} role="img" aria-label={`Sóng tiếng ${name.toLowerCase()}, dài ${seconds(clip.seconds)}`}>
            {bars(clip, width).map((h, i) => { const tall = Math.max(1.5, h * 38); return <rect key={i} x={i * 4} y={20 - tall / 2} width="2.6" height={tall} rx="1.2" fill="currentColor" />; })}
          </svg>
          {playing && <span className="vach-chay" style={{ "--den": `${(clip.seconds / scale) * 100}%`, animationDuration: `${clip.seconds}s` } as React.CSSProperties} aria-hidden />}
        </div>
      </div>
    </div>
  );
}

/** Sóng của người học mọc dần ngay dưới sóng mẫu trong lúc đang thu, cùng thước thời gian. */
export function LiveWave({ level, scale }: { level: () => number; scale: number }) {
  const paper = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = paper.current!, pen = el.getContext("2d")!;
    const zoom = Math.min(2, devicePixelRatio || 1), w = (el.width = el.clientWidth * zoom), h = (el.height = el.clientHeight * zoom);
    pen.fillStyle = getComputedStyle(el).color;
    const step = w / COUNT, begun = performance.now();
    let last = -1, frame = 0, top = 0;
    const draw = () => {
      const at = Math.floor(((performance.now() - begun) / 1000 / scale) * COUNT);
      top = at === last ? Math.max(top, level()) : level();
      if (at < COUNT) { last = at; const tall = Math.max(3 * zoom, Math.min(1, top * 3.2) * h * 0.95); pen.clearRect(at * step, 0, step, h); pen.beginPath(); pen.roundRect(at * step, (h - tall) / 2, step * 0.65, tall, step * 0.3); pen.fill(); }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [level, scale]);
  return (
    <div>
      <p className="flex justify-between gap-3 text-sm"><span className="font-semibold">Giọng bạn, đang thu</span></p>
      <canvas ref={paper} className="mt-1 block h-14 w-full text-sai" aria-hidden />
    </div>
  );
}
