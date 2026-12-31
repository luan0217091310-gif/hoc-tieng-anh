import "server-only";
import { SKILLS, type Skill } from "@content/types.ts";
import { FIXED_AFTER } from "./chon-cau.ts";
import { all, one } from "./db.ts";
import type { PlanStep } from "./engine.ts";
import { typeOf, type ErrorType } from "./loai-loi.ts";
import { getStudyStats, type DaySession, type StudyStats90 } from "./stats.ts";
import { dayInVietnam, getAbilities, getEstimateCounts, getPlan, type Profile } from "./study.ts";

const DAY = 86_400_000, WEEK = 7 * DAY, VIETNAM = 7 * 3_600_000;
/** Ngày 1/1/1970 là thứ Năm, nên lùi ba ngày để tuần bắt đầu từ thứ Hai. */
const TO_MONDAY = 3 * DAY;
/** Nhích dưới mức này thì chỉ là dao động của phép đo, chưa gọi là tiến bộ. */
const MOVED = 2;
const LOOK_BACK_DAYS = 60;

/** Thứ Hai của tuần chứa thời điểm này, theo giờ Việt Nam, dạng 2026-12-28. */
export function mondayOf(ms = Date.now()): string {
  const [y, m, d] = dayInVietnam(ms).split("-").map(Number);
  const day = Date.UTC(y, m - 1, d);
  return new Date(Math.floor((day + TO_MONDAY) / WEEK) * WEEK - TO_MONDAY).toISOString().slice(0, 10);
}
const startOf = (monday: string) => Date.parse(`${monday}T00:00:00+07:00`);
/** Chỉ nhận đúng ngày thứ Hai không nằm trong tương lai. */
export const isMonday = (s: unknown, now = Date.now()): s is string =>
  typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(startOf(s)) && mondayOf(startOf(s)) === s && startOf(s) <= now;

export type Moved = {
  skill: Skill; to: number;
  /** Số đo ngay trước bài đầu tiên trong tuần. Trống nghĩa là tuần này mới đo lần đầu. */
  from?: number;
  up: boolean;
};
export type Solid = { type: ErrorType; right: number };
export type Next =
  | { kind: "loi"; type: ErrorType; wrong: number; total: number }
  | { kind: "do"; skill: Skill }
  | { kind: "bai"; step: PlanStep };

export type Week = {
  monday: string; sunday: string; current: boolean;
  stats: StudyStats90;
  /** Các lượt học trong tuần, lượt kéo qua hai ngày chỉ tính một dòng, mới nhất đứng trước. */
  sessions: DaySession[];
  extra: { words: number; diary: number; writing: number };
  empty: boolean;
  moved: Moved[];
  /** Kỹ năng có học trong tuần nhưng chưa đủ dữ liệu để nói mức. */
  unknown: Skill[];
  solid: Solid[];
  next: Next | null;
};

export async function getWeek(userId: string, profile: Profile, monday: string, now = Date.now()): Promise<Week> {
  const from = startOf(monday), end = from + WEEK - 1;
  const current = mondayOf(now) === monday;
  const sunday = dayInVietnam(end);
  const [stats, abilities, estimates, starts, answers, words, diary, writing] = await Promise.all([
    getStudyStats(userId, 7, end),
    getAbilities(userId), getEstimateCounts(userId),
    all<{ skill: Skill; before: number | null; at: number }>(`SELECT skill, before, started_at AS at FROM studies
      WHERE user_id = ? AND skill IS NOT NULL AND kind IN ('lesson', 'placement') AND started_at >= ? ORDER BY started_at`, [userId, from]),
    all<{ skill: Skill; point: string; correct: number; at: number }>(`SELECT i.skill, json_extract(i.data, '$.point') AS point, a.correct, a.created_at AS at
      FROM answers a JOIN studies s ON s.id = a.study_id JOIN items i ON i.id = a.item_id
      WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL AND s.kind <> 'preview' AND a.created_at BETWEEN ? AND ?
        AND NOT (s.kind = 'exam' AND json_extract(a.given, '$.kind') = 'unknown')
      ORDER BY a.created_at DESC, a.position DESC`, [userId, end - LOOK_BACK_DAYS * DAY, end]),
    one<{ n: number | null }>("SELECT SUM(seen) AS n FROM word_days WHERE user_id = ? AND day BETWEEN ? AND ?", [userId, monday, sunday]),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM diary WHERE user_id = ? AND done = 1 AND created_at BETWEEN ? AND ?", [userId, from, end]),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM step_writing WHERE user_id = ? AND done_at BETWEEN ? AND ?", [userId, from, end]),
  ]);

  const sessions = new Map<string, DaySession>();
  for (const s of stats.days.flatMap((d) => d.sessions)) {
    const old = sessions.get(s.id);
    sessions.delete(s.id);
    sessions.set(s.id, old ? { ...s, questions: old.questions + s.questions, right: old.right + s.right, graded: old.graded + s.graded } : s);
  }
  const extra = { words: Number(words?.n ?? 0), diary: Number(diary?.n ?? 0), writing: Number(writing?.n ?? 0) };

  const touched = SKILLS.filter((s) => stats.bySkill.find((b) => b.skill === s)!.questions > 0);
  const moved: Moved[] = [], unknown: Skill[] = [];
  for (const skill of touched) {
    const own = starts.filter((s) => s.skill === skill);
    const first = own.find((s) => s.at <= end), later = own.find((s) => s.at > end);
    // Cuối tuần cũ đứng ở đâu: lấy số đo ngay trước bài đầu tiên của các tuần sau. Tuần này thì lấy số hiện tại.
    const to = later ? later.before ?? undefined : abilities[skill];
    if (to === undefined || (current && estimates[skill])) { unknown.push(skill); continue; }
    const before = first?.before ?? undefined;
    moved.push({ skill, to, from: before, up: before !== undefined && to - before >= MOVED });
  }

  // Cùng luật với sổ lỗi: đúng liền năm câu gần nhất của một loại thì mới gọi là vững.
  const byType = Map.groupBy(answers, (a) => typeOf(a.skill, a.point));
  const solid: Solid[] = [], weak: { type: ErrorType; wrong: number; total: number }[] = [];
  for (const [type, list] of byType) {
    const inWeek = list.filter((a) => a.at >= from);
    if (!inWeek.length) continue;
    const right = inWeek.filter((a) => a.correct === 1).length, wrong = inWeek.length - right;
    if (list.length >= FIXED_AFTER && list.slice(0, FIXED_AFTER).every((a) => a.correct === 1)) solid.push({ type, right });
    else if (wrong >= 2) weak.push({ type, wrong, total: inWeek.length });
  }
  solid.sort((a, b) => b.right - a.right);
  weak.sort((a, b) => b.wrong / b.total - a.wrong / a.total || b.wrong - a.wrong);

  const empty = stats.totalQuestions === 0 && stats.totalLessons === 0 && !extra.words && !extra.diary && !extra.writing;
  let next: Next | null = weak[0] ? { kind: "loi", ...weak[0] } : null;
  if (!next && current && !empty) {
    const unmeasured = SKILLS.find((s) => touched.includes(s) && estimates[s] && !profile.skipped.includes(s));
    const [step] = unmeasured ? [] : await getPlan(userId, profile, 1);
    next = unmeasured ? { kind: "do", skill: unmeasured } : step ? { kind: "bai", step } : null;
  }

  return { monday, sunday, current, stats, sessions: [...sessions.values()].reverse(), extra, empty, moved, unknown, solid: solid.slice(0, 3), next };
}

/** Các tuần có học, mới nhất trước. Tuần không học thì không liệt kê. */
export async function getWeeks(userId: string): Promise<{ monday: string; questions: number; words: number }[]> {
  const [answers, words] = await Promise.all([
    all<{ week: number; n: number }>(`SELECT CAST((a.created_at + ?) / ? AS INTEGER) AS week, COUNT(*) AS n FROM answers a JOIN studies s ON s.id = a.study_id
      WHERE a.user_id = ? AND a.first = 1 AND s.kind <> 'preview' AND NOT (s.kind = 'exam' AND a.given LIKE '%"kind":"unknown"%') GROUP BY week`, [VIETNAM + TO_MONDAY, WEEK, userId]),
    all<{ day: string; seen: number }>("SELECT day, seen FROM word_days WHERE user_id = ? AND seen > 0", [userId]),
  ]);
  const weeks = new Map<string, { questions: number; words: number }>();
  const at = (monday: string) => weeks.get(monday) ?? weeks.set(monday, { questions: 0, words: 0 }).get(monday)!;
  for (const a of answers) at(new Date(Number(a.week) * WEEK - TO_MONDAY).toISOString().slice(0, 10)).questions += Number(a.n);
  for (const w of words) at(mondayOf(startOf(w.day))).words += Number(w.seen);
  return [...weeks].map(([monday, n]) => ({ monday, ...n })).sort((a, b) => b.monday.localeCompare(a.monday));
}
