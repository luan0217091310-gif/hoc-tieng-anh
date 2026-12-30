import { LEVELS, type Skill } from "@content/types.ts";
import { reached } from "@/lib/engine.ts";
import { levelText, SKILL_NAME } from "@/lib/labels.ts";

const PATHS = {
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />,
  pause: <path d="M8 6v12M16 6v12" strokeWidth="3" />,
  replay: <path d="M4 5v5h5M4.6 14a8 8 0 1 0 1.8-7.7L4 10" />,
  mic: <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4" />,
  stop: <rect x="7" y="7" width="10" height="10" fill="currentColor" stroke="none" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  today: <path d="M4 5h16v11H4zM8 20h8M7 12h7" />,
  pick: <path d="M4 6h16M4 12h16M4 18h9" />,
  review: <path d="M20 5v5h-5M4 19v-5h5M19 10a7.5 7.5 0 0 0-13.6-2.5M5 14a7.5 7.5 0 0 0 13.6 2.5" />,
  exam: <path d="M7 3h10v18H7zM10 8h4M10 12h4M10 16h2" />,
  search: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5" />,
  blank: <path d="M4 18h16" strokeWidth="2.5" strokeDasharray="4 4" />,
  progress: <path d="M4 19h16M5 15l5-5 4 3 5-7" />,
  picture: <path d="M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 4M15.5 9.5h.01" />,
  sound: <path d="M4 10v4h4l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />,
  pair: <path d="M4 7h5M4 17h5M15 7h5M15 17h5M9 7l6 10M9 17l6-10" />,
  pen: <path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />,
  listen: <path d="M5 14v-2a7 7 0 0 1 14 0v2M5 14h3v6H5zM16 14h3v6h-3z" />,
} as const;

export function Icon({ name, className = "size-5" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[name]}
    </svg>
  );
}

/** Câu tiếng Anh có chỗ trống. `fill` là chữ đã điền vào. */
export function Sentence({ text, fill, className }: { text: string; fill?: string; className?: string }) {
  const [before, after] = text.split("___");
  return (
    <span lang="en" className={className}>
      {before}
      {after !== undefined && <span className="cho-trong">{fill ?? <><span className="sr-only">chỗ trống</span>&nbsp;</>}</span>}
      {after}
    </span>
  );
}

const percent = (value: number) => `${Math.min(100, value / (LEVELS.length + 1))}%`;

/** Thước trình độ: phần đã có là nét liền, từ đó tới mục tiêu là chỗ trống còn phải điền. */
type SkillStatus = { skill: Skill; value: number | undefined; past?: number; samples?: number };

export function SkillLine({ skill, value, target, past, samples }: SkillStatus & { target: number }) {
  const label = samples ? `Chưa đo, đang ước lượng từ ${samples} câu` : value === undefined ? "chưa đo" : levelText(reached(value));
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-0.5 py-2.5 @lg:grid-cols-[8.5rem_minmax(0,1fr)_7rem]">
      <span className="font-semibold leading-snug">{SKILL_NAME[skill]}</span>
      <div className="relative h-5" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-px bg-vien" />
        {value !== undefined && !samples && (
          <>
            {value < target && (
              <div className="absolute top-1/2 h-2.5 -translate-y-1/2 border-b-2 border-bang bg-phan/60" style={{ left: percent(value), width: percent(target - value) }} />
            )}
            <div className="absolute left-0 top-1/2 h-2.5 -translate-y-1/2 bg-bang" style={{ width: percent(value) }} />
            {past !== undefined && Math.abs(past - value) >= 4 && <div className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 border border-mat bg-chu" style={{ left: percent(past) }} />}
          </>
        )}
        {LEVELS.map((level, i) => <div key={level} className="absolute top-0 h-5 w-px bg-vien" style={{ left: percent(100 * (i + 1)) }} />)}
      </div>
      {samples ? <span className="col-start-2 col-end-[-1] text-sm text-chu-phu">{label}</span> :
        <span className={`col-start-2 text-sm @lg:col-start-3 @lg:text-right @lg:text-base ${value === undefined ? "text-chu-phu" : "font-semibold"}`}>{label}{past !== undefined && value !== undefined && <span className="sr-only">, 30 ngày trước {levelText(reached(past))}</span>}</span>}
    </div>
  );
}

export function SkillLines({ skills, target }: { skills: SkillStatus[]; target: number }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 text-sm text-chu-phu @lg:grid-cols-[8.5rem_minmax(0,1fr)_7rem]" aria-hidden>
        <span />
        <div className="relative h-6">
          {LEVELS.map((l, i) => <span key={l} className="absolute -translate-x-1/2" style={{ left: percent(100 * (i + 1)) }}>{l}</span>)}
        </div>
      </div>
      {skills.map((s) => <SkillLine key={s.skill} {...s} target={target} />)}
      <p className="mt-2 flex items-center gap-2 text-sm text-chu-phu">
        <span className="inline-block h-2.5 w-6 border-b-2 border-bang bg-phan/60" aria-hidden /> phần còn thiếu tới mục tiêu
      </p>
      {skills.some((s) => !s.samples && s.past !== undefined && s.value !== undefined && Math.abs(s.past - s.value) >= 4) && (
        <p className="flex items-center gap-2 text-sm text-chu-phu"><span className="inline-block h-4 w-1 bg-chu mx-2.5" aria-hidden /> chỗ của bạn 30 ngày trước</p>
      )}
    </div>
  );
}
