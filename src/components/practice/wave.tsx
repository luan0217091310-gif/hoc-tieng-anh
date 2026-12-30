import { Icon } from "../ui.tsx";
import { bars, type Clip } from "./recorder.ts";

const COUNT = 72;
const seconds = (s: number) => `${s.toFixed(1).replace(".", ",")} giây`;

/**
 * Hình sóng của một bản tiếng. Hai bản dùng chung thước thời gian (`scale` giây cho cả chiều ngang),
 * nên nhìn là biết mình nói nhanh hay chậm hơn mẫu, chỗ nào ngắt.
 */
export function Wave({ name, clip, scale, playing, onPlay, tone }: { name: string; clip: Clip; scale: number; playing: boolean; onPlay: () => void; tone: "mau" | "ban" }) {
  const width = Math.max(8, Math.round((clip.seconds / scale) * COUNT));
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <button type="button" onClick={onPlay} aria-label={playing ? "Dừng" : `Nghe ${name.toLowerCase()}`} className="nut nut-vien size-12 shrink-0 p-0!"><Icon name={playing ? "stop" : "play"} /></button>
      <div className="min-w-0 flex-1">
        <p className="flex justify-between gap-3 text-sm"><span className="font-semibold">{name}</span><span className="tabular-nums text-chu-phu">{seconds(clip.seconds)}</span></p>
        <svg viewBox={`0 0 ${COUNT * 4} 40`} preserveAspectRatio="none" className={`mt-1 h-12 w-full ${tone === "mau" ? "text-vien" : "text-bang"}`} role="img" aria-label={`Sóng tiếng ${name.toLowerCase()}, dài ${seconds(clip.seconds)}`}>
          {bars(clip, width).map((h, i) => { const tall = Math.max(1.5, h * 38); return <rect key={i} x={i * 4} y={20 - tall / 2} width="2.4" height={tall} fill="currentColor" />; })}
        </svg>
      </div>
    </div>
  );
}
