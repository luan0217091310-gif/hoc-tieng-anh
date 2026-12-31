import { LEVELS, SKILLS, type Level, type Part, type Skill, type Topic } from "@content/types.ts";
import { SKILL_NAME, TOPIC_NAME, type Goal, type Reached } from "./labels.ts";

/*
 * Trình độ là một số từ -100 tới 500 cho mỗi kỹ năng:
 *   dưới 0: mới bắt đầu,  từ 0: đạt A1,  từ 100: đạt A2,  từ 200: đạt B1,  từ 300: đạt B2,  từ 400: đạt C1.
 * A1 thêm sau, nên nằm ở phần âm để số đã lưu của người học cũ vẫn giữ nguyên nghĩa.
 * Đạt một mức nghĩa là làm đúng khoảng ba phần tư câu của mức đó.
 */
export type Abilities = Partial<Record<Skill, number>>;

const FLOOR: Record<Level, number> = { A1: 0, A2: 100, B1: 200, B2: 300, C1: 400 };
/** Đầu và cuối của thước trình độ. */
export const LOWEST = -100, HIGHEST = 500;
/** Người tự nhận là mới bắt đầu thì đứng ở đây, chưa cần đo. */
export const FROM_ZERO = -60;
const SPREAD = 100;
const STEP = 8;

export const reached = (value: number): Reached => [...LEVELS].reverse().find((l) => value >= FLOOR[l]) ?? null;

/** Mức đang cần học: mức kế tiếp chưa đạt. */
export const learning = (value: number): Level => LEVELS.find((l) => value < FLOOR[l]) ?? "C1";

/** Xác suất làm đúng một câu của mức `level`, có trừ phần đoán bừa. */
function chance(value: number, level: Level, guess: number) {
  const difficulty = FLOOR[level] - SPREAD * Math.log10(3);
  const knows = 1 / (1 + 10 ** ((difficulty - value) / SPREAD));
  return guess + (1 - guess) * knows;
}

export function updateAbility(value: number, level: Level, correct: boolean, guess = 0): number {
  const next = value + STEP * ((correct ? 1 : 0) - chance(value, level, guess));
  return Math.min(HIGHEST, Math.max(LOWEST, next));
}

/* ---------- Bài xếp trình độ ---------- */

export type PlacementStep = { done: false; level: Level } | { done: true; value: number };

const needed = (size: number) => Math.ceil((size * 2) / 3);

/** Đã đủ căn cứ để kết luận chưa? Không bắt làm hết khi kết quả đã rõ. */
const verdict = (results: boolean[], size: number): boolean | null => {
  const right = results.filter(Boolean).length;
  if (right >= needed(size)) return true;
  if (results.length - right > size - needed(size)) return false;
  return null;
};

/**
 * Bắt đầu ở B1. Qua thì lên B2 rồi C1, không qua thì xuống A2 rồi A1. `results` giữ kết quả theo từng mức,
 * `size` là số câu có sẵn ở mỗi mức.
 */
export function placementStep(results: Record<Level, boolean[]>, size: number): PlacementStep {
  const b1 = verdict(results.B1, size);
  if (b1 === null) return { done: false, level: "B1" };
  const next: Level = b1 ? "B2" : "A2";
  const outcome = verdict(results[next], size);
  if (outcome === null) return { done: false, level: next };
  const right = (l: Level) => results[l].filter(Boolean).length;
  if (b1) {
    if (!outcome) return { done: true, value: 210 + 20 * right("B2") };
    const c1 = verdict(results.C1, size);
    if (c1 === null) return { done: false, level: "C1" };
    return { done: true, value: c1 ? 420 : 320 + 20 * right("C1") };
  }
  if (outcome) return { done: true, value: 110 + 20 * right("B1") };
  const a1 = verdict(results.A1, size);
  if (a1 === null) return { done: false, level: "A1" };
  return { done: true, value: a1 ? 20 + 20 * right("A2") : -80 + 20 * right("A1") };
}

/* ---------- Quy đổi TOEIC ---------- */

/**
 * Điểm TOEIC tối thiểu cho từng bậc CEFR do ETS công bố (Listening 110/275/400/490, Reading 115/275/385/455
 * cho A2/B1/B2/C1). Giữa hai mốc thì nội suy thẳng.
 */
const TOEIC_LISTENING = [5, 110, 275, 400, 490];
const TOEIC_READING = [5, 115, 275, 385, 455];

const interpolate = (table: number[], raw: number) => {
  const value = Math.min(400, Math.max(0, raw));
  const i = Math.min(3, Math.floor(value / 100));
  return table[i] + (table[i + 1] - table[i]) * (value / 100 - i);
};
const round5 = (n: number) => Math.round(n / 5) * 5;

export type ToeicEstimate = { listening: number; reading: number; low: number; high: number };

/** Chỉ ước tính khi đã đo Nghe, Đọc và Từ ngữ pháp. Có phần nào chưa tới A1 thì bảng của ETS không áp dụng được. */
export function toeicEstimate(a: Abilities): ToeicEstimate | null {
  if (a.nghe === undefined || a.doc === undefined || a.tu === undefined || Math.min(a.nghe, a.doc, a.tu) < 0) return null;
  const listening = round5(interpolate(TOEIC_LISTENING, a.nghe));
  const reading = round5(interpolate(TOEIC_READING, (a.doc + a.tu) / 2));
  const total = listening + reading;
  return { listening, reading, low: Math.max(10, total - 75), high: Math.min(990, total + 75) };
}

/** Tổng điểm Nghe và Đọc ước chừng khi mọi kỹ năng cùng ở một mức. Dưới A2 thì bảng của ETS không áp dụng. */
export const toeicAt = (value: number) => (value < 100 ? null : round5(interpolate(TOEIC_LISTENING, value) + interpolate(TOEIC_READING, value)));

/** Trình độ cần có ở mỗi kỹ năng để chạm mục tiêu. Không đặt điểm thì nhắm từng mốc: người mới thì A2 trước, rồi B1, B2, C1. */
export function targetAbility(toeic: number | null, a: Abilities): number {
  const measured = Object.values(a);
  if (toeic === null && measured.length && measured.every((v) => v < 100)) return 100;
  if (toeic === null) return [200, 300].find(t => SKILLS.some(s => (a[s] ?? 0) < t)) ?? 400;
  for (let v = 0; v <= 400; v += 5)
    if (interpolate(TOEIC_LISTENING, v) + interpolate(TOEIC_READING, v) >= toeic) return Math.max(100, v);
  return 400;
}

/* ---------- Ôn lại ---------- */

/** Số ngày chờ sau mỗi lần nhớ được. Qua hết các mốc thì coi như đã thuộc. */
export const REVIEW_DAYS = [1, 3, 7, 16, 35];

/** `box` là số lần nhớ được liên tiếp. Trả về null khi không cần ôn nữa. */
export function nextReview(box: number, correct: boolean): { box: number; days: number } | null {
  if (!correct) return { box: 0, days: REVIEW_DAYS[0] };
  const next = box + 1;
  return next >= REVIEW_DAYS.length ? null : { box: next, days: REVIEW_DAYS[next] };
}

/* ---------- Lộ trình ---------- */

export type LessonInfo = { id: string; skill: Skill; level: Level; topic: Topic; title: string; hook: string; part?: Part | null };
/** Bài đã học xong, mới nhất đứng đầu. `score` là tỉ lệ đúng ngay lần đầu. */
export type Finished = { lessonId: string; skill: Skill; level: Level; score: number };

export type PlanInput = {
  abilities: Abilities;
  estimates?: Partial<Record<Skill, number>>;
  goal: Goal;
  toeic: number | null;
  topics: Topic[];
  finished: Finished[];
  dueReviews: number;
  dueWords?: number;
  /** Số bài đã học từ lần thi thử gần nhất, và đã từng thi thử chưa. */
  sinceExam?: { lessons: number; before: boolean };
  /** Số bài đã học từ lần ôn trộn gần nhất. Bỏ trống khi chưa đủ điểm ngữ pháp để trộn. */
  sinceMix?: { lessons: number; before: boolean };
};

export type PlanStep =
  | { kind: "review" | "words"; count: number; reason: string }
  | { kind: "exam"; reason: string }
  | { kind: "mix"; reason: string }
  | { kind: "lesson"; lesson: LessonInfo; reason: string };

const GOAL_WEIGHT: Record<Goal, Record<Skill, number>> = {
  toeic: { nghe: 1.25, doc: 1.25, tu: 1.15, noi: 0.75, viet: 0.75 },
  "cong-viec": { nghe: 1, doc: 0.95, tu: 0.95, noi: 1.1, viet: 1.2 },
  "giao-tiep": { nghe: 1.25, doc: 0.7, tu: 0.95, noi: 1.45, viet: 0.65 },
  "du-lich": { nghe: 1.25, doc: 0.8, tu: 0.95, noi: 1.45, viet: 0.55 },
};

/** Đủ nhiều để nên ôn trước khi học bài mới. */
export const REVIEW_FIRST = 5;
const RECENT = 12;
/** Học bao nhiêu bài thì nên thi thử lại một lần. */
export const EXAM_EVERY = 12;
/** Học bao nhiêu bài thì nên ôn trộn lại một lượt. */
export const MIX_EVERY = 6;

/** Kỹ năng chưa đo thì tạm coi ngang kỹ năng yếu nhất đã đo. */
export const assumed = (a: Abilities, skill: Skill) => a[skill] ?? Math.min(100, ...SKILLS.flatMap((s) => a[s] ?? []));

type Shift = "down" | "up" | null;

/** Bài A1 ngắn và dễ, nên phải đúng gần hết nhiều bài hơn mới nhảy lên A2, kẻo người mới bỏ sót cả chặng. */
const BEFORE_UP = (level: Level) => (level === "A1" ? 6 : 2); // Đổi số này thì sửa cả lời giải thích ở chooseLesson.

/** Mức của bài kế tiếp: hai bài gần nhất quá khó thì lùi, gần như đúng hết thì tiến. */
export function studyLevel(value: number, skill: Skill, finished: Finished[]): { level: Level; shift: Shift } {
  const base = learning(value);
  const i = LEVELS.indexOf(base);
  const mine = finished.filter((f) => f.skill === skill);
  const own = mine.filter((f) => f.level === base);
  const last = own.slice(0, 2), run = own.slice(0, BEFORE_UP(base));
  if (last.length === 2) {
    const since = mine.slice(0, mine.indexOf(last[0]));
    // Lùi xong hai bài thì thử lại mức cũ; tiến lên mà hụt thì quay về.
    if (i > 0 && last.every((f) => f.score < 0.5) && since.length < 2) return { level: LEVELS[i - 1], shift: "down" };
    if (i < LEVELS.length - 1 && run.length === BEFORE_UP(base) && run.every((f) => f.score >= 0.9) && !since.some((f) => f.score < 0.5)) return { level: LEVELS[i + 1], shift: "up" };
  }
  return { level: base, shift: null };
}

export function buildPlan(input: PlanInput, lessons: LessonInfo[], count: number): PlanStep[] {
  const { abilities, goal, toeic, topics, finished, dueReviews, dueWords = 0, sinceExam, sinceMix } = input;
  // Bài luyện theo từng phần TOEIC chỉ dành cho người có mục tiêu TOEIC.
  const forToeic = goal === "toeic" || toeic !== null;
  if (!forToeic) lessons = lessons.filter((l) => !l.part);
  const target = targetAbility(toeic, abilities);
  const values = SKILLS.map((s) => assumed(abilities, s));
  const lowest = Math.min(...values);
  const uneven = Math.max(...values) - lowest >= 40;

  const weight = Object.fromEntries(SKILLS.map((s, i) => {
    const gap = Math.max(0, target - values[i]) / 100;
    return [s, (0.35 + gap) * GOAL_WEIGHT[goal][s]];
  })) as Record<Skill, number>;
  const total = SKILLS.reduce((sum, s) => sum + weight[s], 0);

  const recent = finished.slice(0, RECENT);
  const learned = Object.fromEntries(SKILLS.map((s) => [s, recent.filter((f) => f.skill === s).length])) as Record<Skill, number>;
  const lastScore = new Map<string, number>();
  for (const f of finished) if (!lastScore.has(f.lessonId)) lastScore.set(f.lessonId, f.score);
  const order = finished.map((f) => f.lessonId);

  const steps: PlanStep[] = [];
  if (dueReviews >= REVIEW_FIRST)
    steps.push({ kind: "review", count: dueReviews, reason: `${dueReviews} câu từng làm sai đã đến lúc gặp lại. Ôn trước thì bài mới dễ vào hơn.` });
  if (dueWords >= REVIEW_FIRST && steps.length < count)
    steps.push({ kind: "words", count: dueWords, reason: `${dueWords} từ đã lưu đến lúc gặp lại, mất khoảng ${Math.ceil(dueWords / 8)} phút.` });
  if (forToeic && sinceExam && sinceExam.lessons >= EXAM_EVERY && steps.length < count - 1)
    steps.push({ kind: "exam", reason: sinceExam.before ? `Bạn đã học ${sinceExam.lessons} bài từ lần thi thử trước. Thi lại để thấy điểm nhích tới đâu.` : `Bạn đã học ${sinceExam.lessons} bài. Thi thử một đề rút gọn để biết điểm đang ở khoảng nào.` });

  if (sinceMix && sinceMix.lessons >= MIX_EVERY && steps.length < count - 1)
    steps.push({ kind: "mix", reason: `${sinceMix.before ? `Đã ${sinceMix.lessons} bài từ lần ôn trộn trước.` : `Bạn đã học ${sinceMix.lessons} bài.`} Làm lẫn nhiều điểm ngữ pháp để tập tự nhận ra lúc nào dùng cái nào.` });

  const used = new Set<string>();
  while (steps.length < count) {
    const turn = SKILLS.reduce((sum, s) => sum + learned[s], 0) + 1;
    const queue = [...SKILLS].sort((x, y) => (weight[y] / total) * turn - learned[y] - ((weight[x] / total) * turn - learned[x]));
    const pick = queue.map((skill) => chooseLesson(skill)).find(Boolean);
    if (!pick) break;
    used.add(pick.lesson.id);
    learned[pick.lesson.skill]++;
    steps.push({ kind: "lesson", ...pick });
  }
  return steps;

  function chooseLesson(skill: Skill): { lesson: LessonInfo; reason: string } | null {
    const value = assumed(abilities, skill);
    const { level, shift } = studyLevel(value, skill, finished);
    const pool = lessons.filter((l) => l.skill === skill && !used.has(l.id));
    const liked = (l: LessonInfo) => (topics.includes(l.topic) ? 0 : 1);
    // Bài A1 dạy nối tiếp nhau nên giữ đúng thứ tự, không đảo theo chủ đề yêu thích.
    const fresh = (at: Level) => pool.filter((l) => l.level === at && !lastScore.has(l.id)).sort((a, b) => (at === "A1" ? 0 : liked(a) - liked(b)))[0];

    const name = SKILL_NAME[skill];
    const now = reached(value) ?? "mức mới bắt đầu";
    const goalText = toeic ? `mục tiêu ${toeic} điểm cần khoảng ${reached(target)}` : `mức cần tới là ${reached(target)}`;

    const first = fresh(level);
    if (first) {
      const why =
        input.estimates?.[skill] ? `${name} chưa đo, đang ước lượng từ ${input.estimates[skill]} câu. Thử bài ${level} để xem có vừa sức không.`
        : shift === "down" ? `Hai bài ${name} gần đây sai hơn nửa, lùi về ${level} cho chắc rồi lên tiếp.`
        : level === "A1" && abilities[skill] !== undefined ? `${name} đang ở ${now}. Bài A1 đi từ câu ngắn nhất, lần lượt từng bài một.`
        : shift === "up" ? `${learning(value) === "A1" ? "Sáu" : "Hai"} bài ${name} gần đây gần như đúng hết, thử sức ở ${level}.`
        : abilities[skill] === undefined ? `${name} chưa được đo. Làm bài này để biết bạn đang ở đâu.`
        : uneven && value === lowest ? `${name} đang yếu nhất (${now}), nên được xếp nhiều bài hơn các phần khác.`
        : value < target ? `${name} của bạn ở ${now}, ${goalText}.`
        : `${name} đã đủ mức cho mục tiêu. Làm một bài để giữ.`;
      return { lesson: first, reason: topics.includes(first.topic) ? `${why} Đúng chủ đề ${TOPIC_NAME[first.topic]} bạn chọn.` : why };
    }

    const weak = pool.filter((l) => (lastScore.get(l.id) ?? 1) < 0.7).sort((a, b) => lastScore.get(a.id)! - lastScore.get(b.id)!)[0];
    if (weak) return { lesson: weak, reason: `Lần trước bài này đúng ${Math.round(lastScore.get(weak.id)! * 100)}%. Làm lại sẽ thấy khác.` };

    const harder = LEVELS.slice(LEVELS.indexOf(level) + 1).map(fresh).find(Boolean);
    if (harder) return { lesson: harder, reason: `Bạn đã học hết bài ${name} ở ${level}. Bài này khó hơn một chút.` };

    const oldest = [...pool].sort((a, b) => order.indexOf(b.id) - order.indexOf(a.id))[0];
    return oldest ? { lesson: oldest, reason: `Bạn đã học hết bài ${name}. Đây là bài lâu nhất chưa gặp lại.` } : null;
  }
}
