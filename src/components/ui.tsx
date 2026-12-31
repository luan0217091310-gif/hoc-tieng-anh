import { LEVELS, type Skill } from "@content/types.ts";
import { HIGHEST, LOWEST, reached } from "@/lib/engine.ts";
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
  rain: <path d="M7 14a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 7.5 3.3 3.3 0 0 1 17.5 14zM8 17l-1 3M12.5 17l-1 3M17 17l-1 3" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  next: <path d="M5 12h14M13 6l6 6-6 6" />,
  mute: <path d="M4 10v4h4l5 4V6l-5 4zM16.5 9.5l5 5M21.5 9.5l-5 5" />,
  focus: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  keys: <path d="M3 7h18v11H3zM7 11h.01M11 11h.01M15 11h.01M8 14.500h8" />,
  gear: <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M5.6 18.400l2.1-2.100M16.3 7.700l2.1-2.1" />,
  save: <path d="M7 4h10v16l-5-4-5 4z" />,
  flip: <path d="M4 7h11v11H4zM9 4h11v11" />,
  clock: <path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2" />,
  down: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  text: <path d="M4 18L9 6l5 12M5.8 14h6.400M15.5 18l3-7 3 7M16.5 16h4" />,
  user: <path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20a7.5 7.5 0 0 1 15 0" />,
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

/** Lời hỏi của bài A1 viết bằng tiếng Việt, các mức sau bằng tiếng Anh. Trình đọc màn hình cần biết để đọc cho đúng. */
export const langOf = (text: string) => (/[À-ỹđĐ]/.test(text) ? "vi" : "en");

const SPAN = HIGHEST - LOWEST;
/** Bề rộng của một đoạn trên thước, và chỗ đứng của một mức tính từ đầu thước. */
const size = (points: number) => `${Math.min(100, (points / SPAN) * 100)}%`;
const percent = (value: number) => size(value - LOWEST);
const floorOf = (i: number) => percent(100 * i);

/** Thước trình độ: phần đã có là nét liền, từ đó tới mục tiêu là chỗ trống còn phải điền. */
type SkillStatus = { skill: Skill; value: number | undefined; past?: number; samples?: number };
const A_MONTH_AGO = "30 ngày trước";

export function SkillLine({ skill, value, target, past, samples, pastText = A_MONTH_AGO }: SkillStatus & { target: number; pastText?: string }) {
  const label = samples ? `Chưa đo, đang ước lượng từ ${samples} câu` : value === undefined ? "chưa đo" : levelText(reached(value));
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 py-2.5 @lg:grid-cols-[8.5rem_minmax(0,1fr)_7rem]">
      <span className="font-semibold leading-snug">{SKILL_NAME[skill]}</span>
      <div className="relative h-4 rounded-full bg-ke shadow-[inset_0_2px_0_rgb(60_30_8/0.12)]" aria-hidden>
        {value !== undefined && !samples && (
          <>
            {value < target && <div className="con-thieu absolute inset-y-0 rounded-r-full" style={{ left: `calc(${percent(value)} - 8px)`, width: `calc(${size(target - value)} + 8px)` }} />}
            <div className="absolute inset-y-0 left-0 rounded-full bg-bang shadow-[inset_0_3px_0_rgb(255_255_255/0.22)]" style={{ width: percent(value) }} />
            {past !== undefined && Math.abs(past - value) >= 4 && <div className="absolute -inset-y-1 w-1.5 -translate-x-1/2 rounded-full border border-mat bg-chu" style={{ left: percent(past) }} />}
          </>
        )}
        {LEVELS.map((level, i) => <div key={level} className="absolute -bottom-1.5 h-1.5 w-0.5 bg-vien" style={{ left: floorOf(i) }} />)}
      </div>
      {samples ? <span className="col-start-2 col-end-[-1] text-sm text-chu-phu">{label}</span> :
        <span className={`col-start-2 text-sm @lg:col-start-3 @lg:text-right @lg:text-base ${value === undefined ? "text-chu-phu" : "font-semibold"}`}>{label}{past !== undefined && value !== undefined && <span className="sr-only">, {pastText} {levelText(reached(past))}</span>}</span>}
    </div>
  );
}

export function SkillLines({ skills, target, pastText = A_MONTH_AGO }: { skills: SkillStatus[]; target: number; pastText?: string }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 text-sm text-chu-phu @lg:grid-cols-[8.5rem_minmax(0,1fr)_7rem]" aria-hidden>
        <span />
        <div className="relative h-6">
          {LEVELS.map((l, i) => <span key={l} className="absolute -translate-x-1/2" style={{ left: floorOf(i) }}>{l}</span>)}
        </div>
      </div>
      {skills.map((s) => <SkillLine key={s.skill} {...s} target={target} pastText={pastText} />)}
      <p className="mt-2 flex items-center gap-2 text-sm text-chu-phu">
        <span className="con-thieu inline-block h-3 w-7 rounded-full" aria-hidden /> phần còn thiếu tới mục tiêu
      </p>
      {skills.some((s) => !s.samples && s.past !== undefined && s.value !== undefined && Math.abs(s.past - s.value) >= 4) && (
        <p className="flex items-center gap-2 text-sm text-chu-phu"><span className="inline-block h-4 w-1 bg-chu mx-2.5" aria-hidden /> chỗ của bạn {pastText}</p>
      )}
    </div>
  );
}
