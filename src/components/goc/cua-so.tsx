import type { DayPart } from "@/lib/gio.ts";

const SKY: Record<DayPart, [sky: string, far: string, near: string]> = {
  sang: ["#c9e7ee", "#b6d9b4", "#8fc49b"],
  trua: ["#a9d9ee", "#a5d2a4", "#7dba8d"],
  chieu: ["#f9c08a", "#c9a27a", "#9c7a5e"],
  toi: ["#2a3266", "#34406f", "#27315b"],
};
const Cloud = ({ x, y, k = 1, color = "#fffaf0" }: { x: number; y: number; k?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill={color}><circle cx="0" cy="0" r="13" /><circle cx="17" cy="-6" r="17" /><circle cx="36" cy="0" r="12" /><rect x="-13" y="0" width="61" height="13" rx="6.5" /></g>
);

/** Cửa sổ lớp học: ngoài trời đổi theo giờ thật. */
export function ClassWindow({ part, className = "" }: { part: DayPart; className?: string }) {
  const [sky, far, near] = SKY[part];
  return (
    <svg viewBox="0 0 260 210" className={className} aria-hidden>
      <defs><clipPath id="o-kinh"><rect x="18" y="14" width="224" height="164" rx="12" /></clipPath></defs>
      <rect x="4" y="2" width="252" height="190" rx="22" fill="var(--color-go)" /><rect x="4" y="2" width="252" height="8" rx="4" fill="#fff" opacity=".2" />
      <g clipPath="url(#o-kinh)">
        <rect x="18" y="14" width="224" height="164" fill={sky} />
        {part === "sang" && <><circle cx="72" cy="112" r="24" fill="#ffd66b" /><circle cx="72" cy="112" r="38" fill="#ffd66b" opacity=".28" /><Cloud x={150} y={58} /></>}
        {part === "trua" && <><circle cx="190" cy="52" r="22" fill="#ffd34f" /><Cloud x={50} y={62} k={1.1} /><Cloud x={138} y={92} k={0.7} /></>}
        {part === "chieu" && <><circle cx="176" cy="124" r="27" fill="#f47c4c" /><Cloud x={56} y={58} color="#fde0c1" /><Cloud x={150} y={78} k={0.7} color="#fbd0a8" /></>}
        {part === "toi" && <><circle cx="186" cy="58" r="23" fill="#ffe9a8" /><circle cx="176" cy="51" r="20" fill={sky} />{[[52, 44, 2.4], [84, 76, 1.8], [118, 40, 2], [60, 98, 1.6], [142, 84, 2.2], [222, 96, 1.8]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#ffe9a8" />)}</>}
        <path d="M18 146c40-30 84-26 118-6s74 12 106-12v60H18z" fill={far} /><path d="M18 164c54-24 116-14 150-2s54 4 74-6v30H18z" fill={near} />
      </g>
      <path d="M130 14v164M18 96h224" stroke="var(--color-go)" strokeWidth="9" /><rect x="0" y="184" width="260" height="17" rx="8" fill="var(--color-go)" /><rect x="0" y="195" width="260" height="13" rx="6.5" fill="var(--color-go-dam)" />
    </svg>
  );
}
