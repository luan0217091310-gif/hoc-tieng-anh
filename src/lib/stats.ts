import "server-only";
import { PARTS, SKILLS, type Level, type Part, type Skill } from "@content/types.ts";
import { all } from "./db.ts";
import type { LessonInfo } from "./engine.ts";
import type { ExamSet } from "./exam.ts";
import { PART_NAME, SET_NAME, SKILL_NAME } from "./labels.ts";
import { dayInVietnam, getLessons, getLessonStatus, type StudyKind } from "./study.ts";

export const STATS_DAYS = 90;
/** Ngưỡng số câu tối thiểu để kết luận một phần TOEIC đang yếu hay vững. */
export const MIN_PART_SAMPLE = 4;
const MAX_ANSWER_GAP_MS = 5 * 60_000;
const FALLBACK_STEP_MS = 30_000;
const MAX_FIRST_STEP_MS = 2 * 60_000;
const MAX_EXAM_MS = 150 * 60_000;

export type DaySession = {
  id: string;
  href: string;
  kind: StudyKind;
  title: string;
  skill: Skill | null;
  questions: number;
  right: number;
  graded: number;
};

export type DayActivity = {
  day: string;
  questions: number;
  right: number;
  graded: number;
  seconds: number;
  sessions: DaySession[];
};

export type SkillStat = {
  skill: Skill;
  lessons: number;
  questions: number;
  right: number;
  graded: number;
  seconds: number;
};

export type StudyStats90 = {
  days: DayActivity[];
  activeDays: number;
  totalLessons: number;
  totalQuestions: number;
  totalRight: number;
  totalGraded: number;
  totalSeconds: number;
  bySkill: SkillStat[];
};

export function recentDays(count = STATS_DAYS, nowMs = Date.now()): { keys: string[]; sinceMs: number } {
  const todayKey = dayInVietnam(nowMs);
  const [y, m, d] = todayKey.split("-").map(Number);
  const todayUtc = Date.UTC(y, m - 1, d);
  const keys: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    keys.push(new Date(todayUtc - i * 86_400_000).toISOString().slice(0, 10));
  }
  // 00:00:00+07:00 của ngày đầu tiên.
  const sinceMs = todayUtc - (count - 1) * 86_400_000 - 7 * 3_600_000;
  return { keys, sinceMs };
}

type AnswerRow = {
  study_id: string;
  kind: StudyKind;
  study_skill: Skill | null;
  study_data: string | null;
  lesson_title: string | null;
  started_at: number;
  updated_at: number;
  item_skill: Skill;
  correct: number | null;
  first: number;
  given: string;
  created_at: number;
};

function isBlankExamRow(row: Pick<AnswerRow, "kind" | "given">): boolean {
  return row.kind === "exam" && row.given.includes('"kind":"unknown"');
}

function sessionTitle(kind: StudyKind, lessonTitle: string | null, skill: Skill | null, studyData: string | null): string {
  if (kind === "lesson") return lessonTitle ?? "Bài học";
  if (kind === "review") return "Ôn câu từng sai";
  if (kind === "drill") return "Luyện từ sổ lỗi";
  if (kind === "placement") return `Đo trình độ: ${skill ? SKILL_NAME[skill] : ""}`.trim();
  if (kind === "exam") {
    try {
      const parsed = JSON.parse(studyData ?? "{}") as { set?: ExamSet };
      if (parsed.set && SET_NAME[parsed.set]) return `Thi thử: ${SET_NAME[parsed.set]}`;
    } catch { /* bỏ qua */ }
    return "Thi thử TOEIC";
  }
  return "Lượt học";
}

function estimateStudySeconds(rows: AnswerRow[]): Map<Skill, number> {
  const bySkill = new Map<Skill, number>();
  const add = (skill: Skill, ms: number) => bySkill.set(skill, (bySkill.get(skill) ?? 0) + ms / 1000);
  if (rows.length === 0) return bySkill;

  const first = rows[0];
  // Bài thi thử lưu tất cả câu cùng một mốc thời gian lúc nộp, nên tính theo thời gian từ lúc mở tới lúc nộp.
  const sameTimestamp = rows.every((r) => r.created_at === first.created_at);
  if (first.kind === "exam" && sameTimestamp) {
    const totalMs = Math.min(Math.max(FALLBACK_STEP_MS, first.updated_at - first.started_at), MAX_EXAM_MS);
    const share = totalMs / rows.length;
    for (const r of rows) add(r.item_skill, share);
    return bySkill;
  }

  for (let i = 0; i < rows.length; i++) {
    const cur = rows[i];
    if (i === 0) {
      const sameDay = dayInVietnam(cur.started_at) === dayInVietnam(cur.created_at);
      const lead = sameDay ? Math.min(Math.max(20_000, cur.created_at - cur.started_at), MAX_FIRST_STEP_MS) : FALLBACK_STEP_MS;
      add(cur.item_skill, lead);
    } else {
      const dt = cur.created_at - rows[i - 1].created_at;
      const step = dt > 0 && dt <= MAX_ANSWER_GAP_MS ? dt : FALLBACK_STEP_MS;
      add(cur.item_skill, step);
    }
  }
  return bySkill;
}

/** Thống kê học tập 90 ngày gần đây cho trang Tiến bộ (không tính từ vựng để tránh trùng #32). */
export const getStudyStats90 = (userId: string, nowMs = Date.now()) => getStudyStats(userId, STATS_DAYS, nowMs);

/** Thống kê của `count` ngày, ngày cuối là ngày chứa `nowMs`. Tổng kết tuần cũng lấy số từ đây. */
export async function getStudyStats(userId: string, count: number, nowMs: number): Promise<StudyStats90> {
  const { keys, sinceMs } = recentDays(count, nowMs);
  const keySet = new Set(keys);

  const [answerRows, doneLessons] = await Promise.all([
    all<AnswerRow>(
      `SELECT a.study_id, s.kind, s.skill AS study_skill, s.data AS study_data, l.title AS lesson_title,
              s.started_at, s.updated_at, i.skill AS item_skill, a.correct, a.first, a.given, a.created_at
       FROM answers a
       JOIN studies s ON s.id = a.study_id
       JOIN items i ON i.id = a.item_id
       LEFT JOIN lessons l ON l.id = s.lesson_id
       WHERE a.user_id = ? AND s.kind <> 'preview' AND a.created_at >= ? AND a.created_at <= ?
       ORDER BY a.created_at ASC, a.position ASC`,
      [userId, sinceMs, nowMs],
    ),
    all<{ skill: Skill; n: number }>(
      `SELECT l.skill, COUNT(*) AS n
       FROM studies s JOIN lessons l ON l.id = s.lesson_id
       WHERE s.user_id = ? AND s.kind = 'lesson' AND s.status = 'done' AND s.updated_at >= ? AND s.updated_at <= ?
       GROUP BY l.skill`,
      [userId, sinceMs, nowMs],
    ),
  ]);

  const dayMap = new Map<string, DayActivity>(
    keys.map((day) => [day, { day, questions: 0, right: 0, graded: 0, seconds: 0, sessions: [] }]),
  );
  const skillMap = new Map<Skill, SkillStat>(
    SKILLS.map((skill) => [skill, { skill, lessons: 0, questions: 0, right: 0, graded: 0, seconds: 0 }]),
  );
  for (const r of doneLessons) {
    const stat = skillMap.get(r.skill);
    if (stat) stat.lessons = Number(r.n);
  }

  // Gom các câu trả lời theo (ngày, lượt học) để tính thời gian học và chi tiết từng buổi trong ngày.
  const grouped = new Map<string, AnswerRow[]>();
  for (const row of answerRows) {
    if (isBlankExamRow(row)) continue;
    const day = dayInVietnam(row.created_at);
    if (!keySet.has(day)) continue;
    const gKey = `${day}|${row.study_id}`;
    const list = grouped.get(gKey);
    if (list) list.push(row);
    else grouped.set(gKey, [row]);
  }

  for (const [gKey, rows] of grouped) {
    const day = gKey.slice(0, 10);
    const dayBox = dayMap.get(day)!;
    const head = rows[0];

    let sQuestions = 0;
    let sRight = 0;
    let sGraded = 0;
    for (const r of rows) {
      if (r.first !== 1) continue;
      sQuestions++;
      dayBox.questions++;
      const st = skillMap.get(r.item_skill);
      if (st) st.questions++;

      if (r.correct !== null) {
        sGraded++;
        dayBox.graded++;
        if (st) st.graded++;
        if (r.correct === 1) {
          sRight++;
          dayBox.right++;
          if (st) st.right++;
        }
      }
    }

    if (sQuestions === 0) continue;

    const timeBySkill = estimateStudySeconds(rows);
    let sessionSec = 0;
    for (const [skill, sec] of timeBySkill) {
      sessionSec += sec;
      const st = skillMap.get(skill);
      if (st) st.seconds += sec;
    }
    dayBox.seconds += sessionSec;

    dayBox.sessions.push({
      id: head.study_id,
      href: head.kind === "exam" ? `/thi/${head.study_id}` : `/hoc/${head.study_id}`,
      kind: head.kind,
      title: sessionTitle(head.kind, head.lesson_title, head.study_skill, head.study_data),
      skill: head.study_skill,
      questions: sQuestions,
      right: sRight,
      graded: sGraded,
    });
  }

  const days = keys.map((k) => {
    const d = dayMap.get(k)!;
    return { ...d, seconds: Math.round(d.seconds) };
  });
  const bySkill = SKILLS.map((s) => {
    const st = skillMap.get(s)!;
    return { ...st, seconds: Math.round(st.seconds) };
  });

  return {
    days,
    activeDays: days.filter((d) => d.questions > 0).length,
    totalLessons: bySkill.reduce((n, s) => n + s.lessons, 0),
    totalQuestions: bySkill.reduce((n, s) => n + s.questions, 0),
    totalRight: bySkill.reduce((n, s) => n + s.right, 0),
    totalGraded: bySkill.reduce((n, s) => n + s.graded, 0),
    totalSeconds: bySkill.reduce((n, s) => n + s.seconds, 0),
    bySkill,
  };
}

/* ---------- Phân tích kết quả TOEIC ---------- */

export type ToeicPartStat = { part: Part; right: number; total: number; accuracy: number; enough: boolean };
export type ToeicWeakPattern = { part: Part; point: string; wrong: number; total: number; accuracy: number };
export type ToeicNextStep = { lesson: LessonInfo; part: Part; reason: string; kind: "open" | "retry" | "new" };
export type ToeicPracticeRecord = { studyId: string; title: string; part: Part; level: Level; score: number | null; at: number };

export type ToeicAnalysis = {
  totalQuestions: number;
  parts: ToeicPartStat[];
  weakestPart: ToeicPartStat | null;
  patterns: ToeicWeakPattern[];
  nextSteps: ToeicNextStep[];
  recentPractice: ToeicPracticeRecord[];
};

/** Phân tích kết quả TOEIC trong 90 ngày: phần nào hay sai, sai kiểu gì, nên luyện bài nào tiếp. */
export async function getToeicAnalysis(userId: string, nowMs = Date.now()): Promise<ToeicAnalysis> {
  const { sinceMs } = recentDays(STATS_DAYS, nowMs);
  const [partRows, patternRows, practiceRows, lessons, status] = await Promise.all([
    all<{ part: Part; right: number; total: number }>(
      `SELECT l.part, SUM(a.correct) AS right, COUNT(*) AS total
       FROM answers a
       JOIN studies s ON s.id = a.study_id
       JOIN items i ON i.id = a.item_id
       JOIN lessons l ON l.id = i.lesson_id
       WHERE a.user_id = ? AND s.kind <> 'preview' AND a.first = 1 AND a.correct IS NOT NULL
         AND l.part IS NOT NULL AND a.created_at >= ? AND a.created_at <= ?
       GROUP BY l.part ORDER BY l.part`,
      [userId, sinceMs, nowMs],
    ),
    all<{ part: Part; point: string; wrong: number; total: number }>(
      `SELECT l.part, json_extract(i.data, '$.point') AS point, SUM(1 - a.correct) AS wrong, COUNT(*) AS total
       FROM answers a
       JOIN studies s ON s.id = a.study_id
       JOIN items i ON i.id = a.item_id
       JOIN lessons l ON l.id = i.lesson_id
       WHERE a.user_id = ? AND s.kind <> 'preview' AND a.first = 1 AND a.correct IS NOT NULL
         AND l.part IS NOT NULL AND a.created_at >= ? AND a.created_at <= ?
       GROUP BY l.part, point
       HAVING wrong > 0
       ORDER BY wrong DESC, 1.0 * wrong / total DESC
       LIMIT 6`,
      [userId, sinceMs, nowMs],
    ),
    all<{ studyId: string; title: string; part: Part; level: Level; score: number | null; at: number }>(
      `SELECT s.id AS studyId, l.title, l.part, l.level, s.score, s.updated_at AS at
       FROM studies s JOIN lessons l ON l.id = s.lesson_id
       WHERE s.user_id = ? AND s.kind = 'lesson' AND s.status = 'done'
         AND l.part IS NOT NULL AND s.updated_at >= ? AND s.updated_at <= ?
       ORDER BY s.updated_at DESC
       LIMIT 8`,
      [userId, sinceMs, nowMs],
    ),
    getLessons(),
    getLessonStatus(userId),
  ]);

  const rawParts: ToeicPartStat[] = partRows
    .filter((r) => PARTS.includes(r.part))
    .map((r) => {
      const right = Number(r.right);
      const total = Number(r.total);
      return { part: r.part, right, total, accuracy: total ? Math.round((right / total) * 100) : 0, enough: total >= MIN_PART_SAMPLE };
    });

  // Đưa các phần đủ mẫu (yếu nhất lên đầu) lên trước, phần chưa đủ dữ liệu xếp sau.
  const parts = [...rawParts].sort((a, b) => {
    if (a.enough !== b.enough) return a.enough ? -1 : 1;
    return a.accuracy - b.accuracy || b.total - a.total || a.part.localeCompare(b.part);
  });

  const sortedEnough = parts.filter((p) => p.enough);
  const weakestPart = sortedEnough[0] ?? null;

  const patterns: ToeicWeakPattern[] = patternRows
    .filter((r) => PARTS.includes(r.part) && typeof r.point === "string" && r.point.length > 0)
    .map((r) => {
      const wrong = Number(r.wrong);
      const total = Number(r.total);
      return { part: r.part, point: r.point, wrong, total, accuracy: total ? Math.round(((total - wrong) / total) * 100) : 0 };
    });

  // Chọn tối đa 3 bài luyện cụ thể từ các phần yếu nhất (đủ dữ liệu) để bấm vào là luyện được ngay.
  const toeicLessons = lessons.filter((l) => l.part !== null && l.part !== undefined);
  const nextSteps: ToeicNextStep[] = [];
  const usedLesson = new Set<string>();

  for (const partStat of sortedEnough) {
    if (nextSteps.length >= 3) break;
    const pool = toeicLessons.filter((l) => l.part === partStat.part && !usedLesson.has(l.id));
    if (pool.length === 0) continue;
    const open = pool.find((l) => status.get(l.id)?.open);
    const fresh = pool.find((l) => !status.get(l.id)?.done);
    const weakestDone = [...pool].sort((a, b) => (status.get(a.id)?.best ?? 1) - (status.get(b.id)?.best ?? 1))[0];
    const pick = open ?? fresh ?? weakestDone;
    if (!pick) continue;
    usedLesson.add(pick.id);
    const topErr = patterns.find((p) => p.part === partStat.part);
    const reason = `${PART_NAME[partStat.part]} mới đúng ${partStat.accuracy}% (${partStat.right}/${partStat.total} câu)${topErr ? `, hay vướng ở “${topErr.point}”` : ""}.`;
    nextSteps.push({
      lesson: pick,
      part: partStat.part,
      reason,
      kind: open ? "open" : fresh ? "new" : "retry",
    });
  }

  return {
    totalQuestions: parts.reduce((n, p) => n + p.total, 0),
    parts,
    weakestPart,
    patterns,
    nextSteps,
    recentPractice: practiceRows.filter((r) => PARTS.includes(r.part)),
  };
}

export function formatStudyTime(seconds: number): string {
  if (seconds <= 0) return "0 phút";
  if (seconds < 60) return "dưới 1 phút";
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} giờ ${m} phút` : `${h} giờ`;
}
