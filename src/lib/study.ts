import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { LEVELS, OPEN_KINDS, SKILLS, type Compose, type Item, type Lesson, type Level, type Line, type Part, type Passage, type Skill, type Speak, type Talk, type Topic } from "@content/types.ts";
import { PHOTOS } from "@content/anh.ts";
import { CLIPS } from "@content/am-thanh.ts";
import { audioId, audioUrl, hearOrder, itemLines, LETTERS } from "./audio-id.ts";
import { AiError, aiReady, aiReply, aiReview, type TalkLine } from "./ai.ts";
import { all, batch, one, run } from "./db.ts";
import {
  assumed, buildPlan, FROM_ZERO, learning, nextReview, placementStep, reached, updateAbility,
  type Abilities, type Finished, type LessonInfo, type PlanStep,
} from "./engine.ts";
import { learnedTypes, MIX_TYPES, pickDrill, pickMix, type Candidate, type Last } from "./chon-cau.ts";
import { grade, mixed, shuffled, type Given, type Graded } from "./grade.ts";
import type { ExamSet } from "./exam.ts";
import { SET_NAME, type Goal, type Reached } from "./labels.ts";
import { errorType, focusTitle, MIX } from "./loai-loi.ts";
import { reviewByRules, turnDone, type Note, type Review } from "./rules.ts";
import { reasons, wrongPick, type WrongPick } from "./vi-sao.ts";

const REVIEW_SIZE = 10;
/** Nói để cuối vì cần chỗ yên tĩnh; người học có thể để sau. */
export const PLACEMENT_ORDER: Skill[] = ["tu", "doc", "nghe", "viet", "noi"];

/* ---------- Ngày theo giờ Việt Nam ---------- */

export const dayInVietnam = (ms = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(ms);
export const inDays = (n: number) => dayInVietnam(Date.now() + n * 86_400_000);

/* ---------- Hồ sơ ---------- */

export type Profile = { goal: Goal; toeic: number | null; topics: Topic[]; skipped: Skill[] };

export async function getProfile(userId: string): Promise<Profile | null> {
  const row = await one<{ goal: Goal; toeic: number | null; topics: string; skipped: string }>("SELECT * FROM profiles WHERE user_id = ?", [userId]);
  return row ? { goal: row.goal, toeic: row.toeic, topics: JSON.parse(row.topics), skipped: JSON.parse(row.skipped) } : null;
}

export const saveGoal = (userId: string, goal: Goal, toeic: number | null, topics: Topic[]) =>
  run(`INSERT INTO profiles (user_id, goal, toeic, topics) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET goal = excluded.goal, toeic = excluded.toeic, topics = excluded.topics`,
    [userId, goal, toeic, JSON.stringify(topics)]);

export async function setSkipped(userId: string, skill: Skill, skip: boolean) {
  const profile = await getProfile(userId);
  if (!profile) return;
  const skipped = new Set(profile.skipped);
  if (skip) skipped.add(skill); else skipped.delete(skill);
  await run("UPDATE profiles SET skipped = ? WHERE user_id = ?", [JSON.stringify([...skipped]), userId]);
}

/** Người tự nhận là mới bắt đầu: khỏi đo, vào thẳng bài A1. Phần nào đã đo rồi thì giữ nguyên; phần đang đo dở thì bỏ. */
export async function startFromZero(userId: string) {
  const known = await getAbilities(userId);
  await batch([
    ...SKILLS.filter((s) => known[s] === undefined).map((s) => abilityUpsert(userId, s, FROM_ZERO)),
    { sql: "DELETE FROM studies WHERE user_id = ? AND kind = 'placement' AND status = 'open'", args: [userId] },
    { sql: "UPDATE profiles SET skipped = '[]' WHERE user_id = ?", args: [userId] },
  ]);
}

export async function getAbilities(userId: string): Promise<Abilities> {
  const rows = await all<{ skill: Skill; value: number }>("SELECT skill, value FROM abilities WHERE user_id = ?", [userId]);
  return Object.fromEntries(rows.map((r) => [r.skill, r.value]));
}

export const abilityUpsert = (userId: string, skill: Skill, value: number) => ({
  sql: "INSERT INTO abilities VALUES (?, ?, ?, ?) ON CONFLICT(user_id, skill) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
  args: [userId, skill, value, Date.now()],
});

/* ---------- Bài học và lộ trình ---------- */

export const getLessons = async (): Promise<LessonInfo[]> =>
  (await all<LessonInfo>(`SELECT id, skill, level, topic, title, hook, part FROM lessons
    WHERE status = 'published' AND id NOT LIKE 'np-%' AND id NOT LIKE 'sl-%' AND (test_set IS NULL OR test_set = 'luyen') ORDER BY position`))
    .map(({ id, skill, level, topic, title, hook, part }) => ({ id, skill, level, topic, title, hook, part }));

/** Phút ước lượng cho một câu mỗi dạng, dùng để xếp buổi học. Chưa đo trên người học thật, nên màn hình luôn ghi "chừng". */
const MINUTES: Record<Item["kind"], number> = { choice: 0.5, order: 0.6, hear: 0.5, write: 0.8, dictation: 0.9, read: 0.8, say: 0.8, speak: 1.6, talk: 3, compose: 6 };
export async function lessonMinutes(ids: string[]): Promise<Map<string, number>> {
  if (!ids.length) return new Map();
  const rows = await all<{ id: string; kind: Item["kind"]; n: number }>(`SELECT lesson_id AS id, json_extract(data, '$.kind') AS kind, COUNT(*) AS n FROM items
    WHERE status = 'published' AND lesson_id IN (${ids.map(() => "?").join(",")}) GROUP BY 1, 2`, ids);
  const sum = new Map<string, number>();
  for (const r of rows) sum.set(r.id, (sum.get(r.id) ?? 1) + r.n * (MINUTES[r.kind] ?? 1));
  return new Map([...sum].map(([id, m]) => [id, Math.max(2, Math.round(m))]));
}

/** `graded` là false khi bài chỉ có phần viết, nói tự do và không có AI để chấm. */
export type FinishedLesson = Finished & { title: string; at: number; studyId: string; graded: boolean };

export const getFinished = async (userId: string): Promise<FinishedLesson[]> =>
  (await all<Omit<FinishedLesson, "score"> & { score: number | null }>(`SELECT s.id AS studyId, s.lesson_id AS lessonId, l.skill, l.level, l.title, s.score, s.updated_at AS at
    FROM studies s JOIN lessons l ON l.id = s.lesson_id
    WHERE s.user_id = ? AND s.kind = 'lesson' AND s.status = 'done' ORDER BY s.updated_at DESC LIMIT 500`, [userId]))
    .map(({ studyId, lessonId, skill, level, title, score, at }) => ({ studyId, lessonId, skill, level, title, score: score ?? 0.8, graded: score !== null, at }));

export const countDue = async (userId: string) =>
  (await one<{ n: number }>("SELECT COUNT(*) AS n FROM reviews r JOIN items i ON i.id = r.item_id AND i.status = 'published' WHERE r.user_id = ? AND r.due_on <= ?", [userId, dayInVietnam()]))!.n;

export const countDueWords = async (userId: string) =>
  (await one<{ n: number }>("SELECT COUNT(*) AS n FROM words WHERE user_id = ? AND due_on <= ?", [userId, dayInVietnam()]))!.n;

/** Làm chừng bốn bài thì ước lượng đã có căn cứ, không cần nhắc là chưa đo nữa. */
const ENOUGH_ANSWERS = 20;

/** Kỹ năng chưa đo mà mới làm ít câu: đếm đúng các lượt đã góp vào ước lượng. */
export async function getEstimateCounts(userId: string): Promise<Partial<Record<Skill, number>>> {
  const rows = await all<{ skill: Skill; n: number }>(`SELECT i.skill, COUNT(*) AS n
    FROM answers a JOIN studies s ON s.id = a.study_id JOIN items i ON i.id = a.item_id
    WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL
      AND s.kind IN ('lesson', 'review', 'drill', 'exam')
      AND (s.kind <> 'exam' OR (json_extract(a.given, '$.kind') <> 'unknown' AND COALESCE(json_extract(s.data, '$.mode'), 'that') <> 'luyen'))
      AND NOT EXISTS (SELECT 1 FROM studies p WHERE p.user_id = a.user_id
        AND p.kind = 'placement' AND p.status = 'done' AND p.skill = i.skill)
    GROUP BY i.skill HAVING COUNT(*) < ?`, [userId, ENOUGH_ANSWERS]);
  return Object.fromEntries(rows.map((r) => [r.skill, r.n]));
}

export async function getPlan(userId: string, profile: Profile, count: number, today?: {
  open: OpenStudy[]; estimates: Partial<Record<Skill, number>>; abilities: Abilities;
}): Promise<PlanStep[]> {
  const [abilities, finished, dueReviews, dueWords, lessons, exam, mix, types, open, estimates] = await Promise.all([
    today?.abilities ?? getAbilities(userId), getFinished(userId), countDue(userId), countDueWords(userId), getLessons(),
    one<{ at: number | null }>("SELECT MAX(started_at) AS at FROM studies WHERE user_id = ? AND kind = 'exam'", [userId]),
    one<{ at: number | null }>("SELECT MAX(started_at) AS at FROM studies WHERE user_id = ? AND kind = 'drill' AND focus = ?", [userId, MIX]),
    countLearnedTypes(userId),
    today?.open ?? getOpen(userId), today?.estimates ?? getEstimateCounts(userId),
  ]);
  const since = (at: number) => ({ lessons: finished.filter((f) => f.at > at).length, before: at > 0 });
  const sinceExam = since(exam?.at ?? 0);
  // Lọc trước khi chọn để mỗi ô gợi ý vẫn có một bài khác.
  const busy = new Set(open.filter((s) => s.kind === "lesson").map((s) => s.lessonId));
  return buildPlan({
    ...profile, abilities, estimates, finished, dueWords,
    dueReviews: open.some((s) => s.kind === "review") ? 0 : dueReviews,
    sinceExam: open.some((s) => s.kind === "exam") ? undefined : sinceExam,
    sinceMix: types < MIX_TYPES || open.some((s) => s.kind === "drill") ? undefined : since(mix?.at ?? 0),
  }, lessons.filter((l) => !busy.has(l.id)), count);
}

/* ---------- Lượt học ---------- */

/** "preview": người quản lý xem thử, không tính vào kết quả của ai. */
export type StudyKind = "lesson" | "review" | "drill" | "placement" | "exam" | "preview";
export type StudyRow = {
  id: string; user_id: string; kind: StudyKind; skill: Skill | null; lesson_id: string | null; queue: string;
  position: number; status: "open" | "done"; before: number | null; score: number | null; updated_at: number; data: string | null; focus: string | null;
};

export type OpenStudy = { id: string; lessonId: string | null; kind: StudyKind; skill: Skill | null; title: string | null; hook: string | null; position: number; fresh: number; total: number };

/** Các bài còn dở, mới nhất đứng đầu. */
export const getOpen = async (userId: string): Promise<OpenStudy[]> =>
  (await all<StudyRow & { title: string | null; hook: string | null }>(`SELECT s.*, l.title, l.hook FROM studies s LEFT JOIN lessons l ON l.id = s.lesson_id
    WHERE s.user_id = ? AND s.status = 'open' AND s.kind <> 'preview' ORDER BY s.updated_at DESC`, [userId]))
    .map((s) => ({
      id: s.id, lessonId: s.lesson_id, kind: s.kind, skill: s.skill, hook: s.hook, position: s.position, ...sizes(JSON.parse(s.queue)),
      title: s.kind === "exam" ? SET_NAME[(JSON.parse(s.data!) as { set: ExamSet }).set] : s.kind === "drill" ? focusTitle(s.focus) : s.title,
    }));

/** `fresh` là số câu của bài; phần dôi ra trong `total` là câu sai được hỏi lại. */
const sizes = (queue: string[]) => ({ fresh: new Set(queue).size, total: queue.length });

export async function createStudy(userId: string, kind: StudyKind, skill: Skill | null, lessonId: string | null, queue: string[], data: string | null = null, focus: string | null = null) {
  const id = randomUUID();
  const before = skill ? (await getAbilities(userId))[skill] ?? null : null;
  await run("INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, before, started_at, updated_at, data, focus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [id, userId, kind, skill, lessonId, JSON.stringify(queue), before, Date.now(), Date.now(), data, focus]);
  return id;
}

export async function startLesson(userId: string, lessonId: string, kind: "lesson" | "preview" = "lesson"): Promise<string | null> {
  if (kind === "preview") await run("DELETE FROM studies WHERE user_id = ? AND kind = 'preview'", [userId]);
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND lesson_id = ? AND kind = 'lesson' AND status = 'open'", [userId, lessonId]);
  if (open && kind === "lesson") return open.id;
  const lesson = await one<{ skill: Skill }>(`SELECT skill FROM lessons WHERE id = ?${kind === "lesson" ? " AND status = 'published' AND (test_set IS NULL OR test_set = 'luyen')" : ""}`, [lessonId]);
  const items = await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", [lessonId]);
  return lesson && items.length ? createStudy(userId, kind, lesson.skill, lessonId, items.map((i) => i.id)) : null;
}

export async function startReview(userId: string): Promise<string | null> {
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND kind = 'review' AND status = 'open'", [userId]);
  if (open) return open.id;
  const due = await all<{ item_id: string }>(`SELECT r.item_id FROM reviews r JOIN items i ON i.id = r.item_id AND i.status = 'published'
    WHERE r.user_id = ? AND r.due_on <= ? ORDER BY r.due_on, r.box LIMIT ?`, [userId, dayInVietnam(), REVIEW_SIZE]);
  return due.length ? createStudy(userId, "review", null, null, due.map((d) => d.item_id)) : null;
}

/** Câu máy chấm được, lấy từ bài học, chủ điểm ngữ pháp và bài luyện từng phần. Không lấy câu trong đề thi thử để đề còn nguyên. */
const drillItems = async (): Promise<Candidate[]> =>
  (await all<{ id: string; lesson_id: string; skill: Skill; level: Level; point: string }>(`SELECT i.id, i.lesson_id, i.skill, i.level, json_extract(i.data, '$.point') AS point
    FROM items i JOIN lessons l ON l.id = i.lesson_id
    WHERE i.status = 'published' AND l.status = 'published' AND l.id NOT LIKE 'sl-%' AND (l.test_set IS NULL OR l.test_set = 'luyen')
      AND json_extract(i.data, '$.kind') NOT IN (${OPEN_KINDS.map((k) => `'${k}'`).join(",")})
    ORDER BY l.position, i.position`)).map((r) => ({ id: r.id, lessonId: r.lesson_id, skill: r.skill, level: r.level, point: r.point }));

/** Lần trả lời gần nhất của mỗi câu, không tính lần hỏi lại trong cùng một lượt. */
async function lastAnswers(userId: string): Promise<Last> {
  const rows = await all<{ item_id: string; correct: number; created_at: number }>(`SELECT a.item_id, a.correct, a.created_at FROM answers a JOIN studies s ON s.id = a.study_id
    WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL AND s.kind <> 'preview' ORDER BY a.created_at`, [userId]);
  return new Map(rows.map((r) => [r.item_id, { correct: r.correct === 1, at: r.created_at }]));
}

/** Mở lượt luyện một loại lỗi, hoặc ôn trộn. Lượt cùng loại còn dở thì mở lại đúng lượt đó. */
export async function startDrill(userId: string, focus: string): Promise<string | null> {
  const type = errorType(focus);
  if (!type && focus !== MIX) return null;
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND kind = 'drill' AND focus = ? AND status = 'open'", [userId, focus]);
  if (open) return open.id;
  const [items, last, abilities] = await Promise.all([drillItems(), lastAnswers(userId), getAbilities(userId)]);
  const own = (skill: Skill) => learning(assumed(abilities, skill));
  const queue = type ? pickDrill(type, items, last, own) : pickMix(items, last, own);
  return queue.length ? createStudy(userId, "drill", null, null, queue, null, focus) : null;
}

/** Số loại ngữ pháp đã gặp, để biết đã trộn được chưa. */
export const countLearnedTypes = async (userId: string) => learnedTypes(...(await Promise.all([drillItems(), lastAnswers(userId)]))).length;

const placementItems = async (skill: Skill) =>
  all<{ id: string; level: Level }>("SELECT id, level FROM items WHERE lesson_id IS NULL AND skill = ? AND status = 'published' ORDER BY position", [skill]);

export async function startPlacement(userId: string, skill: Skill): Promise<string> {
  await setSkipped(userId, skill, false);
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND kind = 'placement' AND skill = ? AND status = 'open'", [userId, skill]);
  if (open) return open.id;
  const first = (await placementItems(skill)).find((i) => i.level === "B1")!;
  return createStudy(userId, "placement", skill, null, [first.id]);
}

export async function postponePlacement(userId: string, skill: Skill) {
  await run("DELETE FROM studies WHERE user_id = ? AND kind = 'placement' AND skill = ? AND status = 'open'", [userId, skill]);
  await setSkipped(userId, skill, true);
}

/* ---------- Dữ liệu gửi cho trình duyệt: không kèm đáp án hay lời thoại ---------- */

export type Sound = { audio?: string; /** Chưa có tệp ghi sẵn thì trình duyệt tự đọc các dòng này. */ say?: Line[] };
export type ClientLine = TalkLine & Sound;
/** Phần đang làm dở của bài viết và đóng vai. */
export type ClientWork = { text?: string; review?: Review; lines?: ClientLine[]; ai?: boolean; hint?: string; over?: boolean; met?: number[]; notice?: string };

export type ClientItem = Sound & {
  key: string; skill: Skill; level: Level; kind: Item["kind"]; again: boolean;
  ask?: string; sentence?: string; given?: string; text?: string; options?: string[]; chunks?: string[];
  passage?: Passage; more?: Passage[]; image?: { src: string; alt: string }; lead?: string;
  cue?: string; words?: string[]; min?: number; prep?: number; seconds?: number; points?: string[];
  you?: string; partner?: string; goals?: string[]; work?: ClientWork;
};

export type StudyView = {
  /** Loại lỗi đang luyện, chỉ có ở lượt luyện từ sổ lỗi. */
  focus: string | null;
  id: string; kind: StudyKind; status: "open" | "done"; skill: Skill | null; title: string | null; tip: Lesson["tip"] | null;
  position: number; fresh: number; total: number; item: ClientItem | null; ai: boolean;
};

type LessonData = Pick<Lesson, "tip" | "audio" | "passage">;
export type Loaded = { id: string; lessonId: string | null; skill: Skill; level: Level; item: Item; lesson: LessonData | null };

export async function loadItems(ids: string[]): Promise<Map<string, Loaded>> {
  const unique = [...new Set(ids)];
  if (unique.length === 0) return new Map();
  const rows = await all<{ id: string; lesson_id: string | null; skill: Skill; level: Level; data: string; lesson: string | null }>(
    `SELECT i.id, i.lesson_id, i.skill, i.level, i.data, l.data AS lesson FROM items i LEFT JOIN lessons l ON l.id = i.lesson_id
     WHERE i.id IN (${unique.map(() => "?").join(",")})`, unique);
  return new Map(rows.map((r) => [r.id, {
    id: r.id, lessonId: r.lesson_id, skill: r.skill, level: r.level, item: JSON.parse(r.data), lesson: r.lesson ? JSON.parse(r.lesson) : null,
  }]));
}

const recorded = new Set(CLIPS);
export const sound = (lines: Line[]): Sound => (recorded.has(audioId(lines)) ? { audio: audioUrl(lines) } : { say: lines });

/** Câu chọn đáp án và câu điền chỗ trống dùng hội thoại hoặc bài đọc chung của bài; các dạng khác tự có đủ dữ liệu. */
export const conversation = ({ item, lesson }: Loaded): Line[] | undefined => (item.kind === "choice" || item.kind === "write" ? item.audio ?? lesson?.audio : undefined);
/** Thứ tự hiện các lựa chọn: danh sách dùng chung thì giữ nguyên, còn lại thì xáo. */
export const shownOrder = (item: Extract<Item, { kind: "choice" | "hear" }>, seed: string): number[] =>
  item.kind === "hear" ? hearOrder(item) : item.bank ? item.bank.map((b) => item.options.indexOf(b)) : mixed(item.options.length, seed);
export const orderSeed = (studyId: string, itemId: string) => `${studyId}/${itemId}`;

type Work = { text?: string; reviewed?: string; review?: Review; lines?: TalkLine[]; ai?: boolean; over?: boolean; met?: number[]; notes?: Note[]; step?: number; notice?: string };
type Works = Record<string, Work>;

/** Trước khi nộp, chỉ đưa gợi ý; cách sửa để người học tự tìm. */
const hideFixes = (review: Review): Review => ({ ...review, notes: review.notes.map(({ quote, hint }) => ({ quote, hint })) });

const openTalk = (talk: Talk): Work => ({ lines: [{ who: "kia", text: talk.turns[0].say }], ai: aiReady(), met: [], notes: [] });

function clientTalk(talk: Talk, work: Work): ClientWork {
  const step = work.step ?? work.lines!.filter((l) => l.who === "ban").length;
  return {
    ai: work.ai, over: work.over, met: work.met, notice: work.notice, hint: work.ai ? undefined : talk.turns[step]?.hint,
    lines: work.lines!.map((l) => (l.who === "kia" ? { ...l, ...sound([[talk.voice, l.text]]) } : l)),
  };
}

export function toClient(l: Loaded, studyId: string, again: boolean, work: Work = {}): ClientItem {
  const { item } = l;
  const photo = item.image ? PHOTOS[item.image] : undefined;
  const base: ClientItem = {
    key: l.id, skill: l.skill, level: l.level, kind: item.kind, again, passage: item.passage, more: item.more, lead: item.lead,
    ...(item.image ? { image: { src: `/anh/${item.image}.webp`, alt: photo?.[2] ?? "Ảnh của câu này" } } : {}),
  };
  const seed = orderSeed(studyId, l.id);
  switch (item.kind) {
    case "choice": {
      const audio = conversation(l);
      return {
        ...base, ask: item.ask, sentence: item.sentence, options: shownOrder(item, seed).map((i) => item.options[i]),
        ...(audio ? sound(audio) : {}), passage: item.passage ?? l.lesson?.passage,
      };
    }
    case "hear": return { ...base, options: LETTERS.slice(0, item.options.length), ...sound(itemLines(item)!) };
    case "write": {
      const audio = conversation(l);
      return { ...base, ask: item.ask, given: item.given, ...(audio ? sound(audio) : {}), passage: item.passage ?? l.lesson?.passage };
    }
    case "order": return { ...base, ask: item.ask, chunks: shuffled(item.chunks.length, seed).map((i) => item.chunks[i]) };
    case "dictation": return { ...base, ...sound([item.say]) };
    case "read": return { ...base, text: item.text, ...sound(itemLines(item)!) };
    case "say": return { ...base, ask: item.ask };
    case "speak": return { ...base, ask: item.ask, cue: item.cue, prep: item.prep, seconds: item.seconds, points: item.points.map((p) => p.text), ...(item.cue ? sound(itemLines(item)!) : {}) };
    case "compose": return {
      ...base, ask: item.ask, cue: item.cue, words: item.words, min: item.min, points: item.points.map((p) => p.text),
      work: { text: work.text, review: work.review && work.reviewed === work.text ? hideFixes(work.review) : undefined },
    };
    case "talk": return { ...base, you: item.you, partner: item.partner, goals: item.goals, work: clientTalk(item, work.lines ? work : openTalk(item)) };
  }
}

export async function getStudy(userId: string, id: string): Promise<StudyView | null> {
  const row = await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ?", [id, userId]);
  if (!row) return null;
  const queue: string[] = JSON.parse(row.queue);
  const lesson = row.lesson_id ? await one<{ title: string; data: string }>("SELECT title, data FROM lessons WHERE id = ?", [row.lesson_id]) : undefined;
  const itemId = row.status === "open" ? queue[row.position] : undefined;
  const loaded = itemId ? (await loadItems([itemId])).get(itemId) : undefined;
  return {
    id: row.id, kind: row.kind, status: row.status, skill: row.skill, title: row.kind === "drill" ? focusTitle(row.focus) : lesson?.title ?? null, focus: row.focus,
    tip: lesson ? (JSON.parse(lesson.data) as LessonData).tip : null, position: row.position, ...sizes(queue),
    item: loaded ? toClient(loaded, id, queue.indexOf(itemId!) < row.position, readWorks(row)[itemId!]) : null, ai: aiReady(),
  };
}

const readWorks = (row: StudyRow): Works => (row.data ? JSON.parse(row.data) : {});

/* ---------- Bài viết và đóng vai: làm nhiều bước trước khi nộp ---------- */

async function openItem(userId: string, id: string, position: number) {
  const row = await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ? AND status = 'open' AND kind <> 'exam'", [id, userId]);
  if (!row || row.position !== position) return null;
  const itemId = (JSON.parse(row.queue) as string[])[position];
  const loaded = (await loadItems([itemId])).get(itemId);
  if (!loaded) return null;
  const works = readWorks(row);
  const save = (work: Work) => run("UPDATE studies SET data = ?, updated_at = ? WHERE id = ? AND position = ?", [JSON.stringify({ ...works, [itemId]: work }), Date.now(), id, position]);
  return { loaded, work: works[itemId] ?? {}, save };
}

/** Có AI thì nhờ AI, AI trục trặc hoặc hết lượt thì dò bằng quy tắc và nói rõ lý do. */
export async function review(userId: string, item: Compose | Speak, level: Level, text: string): Promise<Review & { notice?: string }> {
  if (!aiReady()) return reviewByRules(item, text);
  try {
    return await aiReview(userId, item, level, text);
  } catch (error) {
    if (!(error instanceof AiError)) throw error;
    return { ...reviewByRules(item, text), notice: error.message };
  }
}

export async function saveDraft(userId: string, id: string, position: number, text: string): Promise<boolean> {
  const open = await openItem(userId, id, position);
  if (open?.loaded.item.kind !== "compose") return false;
  await open.save({ ...open.work, text });
  return true;
}

export async function reviewDraft(userId: string, id: string, position: number, text: string): Promise<(Review & { notice?: string }) | null> {
  const open = await openItem(userId, id, position);
  if (open?.loaded.item.kind !== "compose") return null;
  const result = open.work.reviewed === text && open.work.review ? open.work.review : await review(userId, open.loaded.item, open.loaded.level, text);
  await open.save({ text, reviewed: text, review: result });
  return hideFixes(result);
}

export type TalkResult = { work: ClientWork; /** Người kia chưa hiểu ý: gợi ý và một cách nói mẫu. */ unclear?: { hint: string; sample: string }; tip?: { better: string; why: string } };

export async function talkOn(userId: string, id: string, position: number, said: string, force: boolean): Promise<TalkResult | null> {
  const open = await openItem(userId, id, position);
  const item = open?.loaded.item;
  if (!open || item?.kind !== "talk") return null;
  let work: Work = open.work.lines ? open.work : openTalk(item);
  if (work.over) return { work: clientTalk(item, work) };
  const lines: TalkLine[] = [...work.lines!, { who: "ban", text: said }];
  let switched = false;

  if (work.ai) {
    try {
      const reply = await aiReply(userId, item, open.loaded.level, lines);
      const tip = reply.better && reply.why ? { better: reply.better, why: reply.why } : undefined;
      const next: Work = {
        ...work, lines: [...lines, { who: "kia", text: reply.reply }], over: reply.over || lines.length >= 24,
        met: [...new Set([...work.met!, ...reply.met.filter((g) => g >= 0 && g < item.goals.length)])],
        notes: tip ? [...work.notes!, { quote: said, hint: tip.why, fix: tip.better }] : work.notes,
      };
      await open.save(next);
      return { work: clientTalk(item, next), tip };
    } catch (error) {
      if (!(error instanceof AiError)) throw error;
      const nextUnmet = item.turns.findIndex((_, i) => !(work.met ?? []).includes(i));
      work = {
        ...work,
        ai: false,
        step: nextUnmet >= 0 ? nextUnmet : item.turns.length,
        notice: `${error.message} Đã chuyển sang kịch bản theo quy tắc để bạn nói tiếp, lời thoại trước đó vẫn giữ nguyên.`,
      };
      switched = true;
    }
  }

  const step = work.step ?? work.lines!.filter((l) => l.who === "ban").length;
  if (step >= item.turns.length) {
    const next: Work = { ...work, lines: [...lines, { who: "kia", text: item.bye }], over: true, step: item.turns.length };
    await open.save(next);
    return { work: clientTalk(item, next) };
  }
  const ok = turnDone(item, step, said);
  if (!ok && !force) {
    if (switched) await open.save(work);
    return { work: clientTalk(item, work), unclear: { hint: item.turns[step].hint, sample: item.turns[step].sample } };
  }
  const met = ok ? [...new Set([...(work.met ?? []), step])] : (work.met ?? []);
  const nextStep = item.turns.findIndex((_, i) => i > step && !met.includes(i));
  const over = nextStep < 0;
  const next: Work = {
    ...work,
    lines: [...lines, { who: "kia", text: over ? item.bye : item.turns[nextStep].say }],
    over,
    met,
    step: over ? item.turns.length : nextStep,
  };
  await open.save(next);
  return { work: clientTalk(item, next) };
}

/* ---------- Trả lời ---------- */

export const answerSchema = z.object({
  position: z.number().int().min(0),
  answer: z.discriminatedUnion("type", [
    z.object({ type: z.literal("choice"), index: z.number().int().min(0).max(3) }),
    z.object({ type: z.literal("text"), text: z.string().max(6000) }),
    z.object({ type: z.literal("order"), order: z.array(z.number().int().min(0).max(19)).max(20) }),
    z.object({ type: z.literal("speech"), heard: z.array(z.string().max(2000)).min(1).max(5) }),
    z.object({ type: z.literal("unknown") }),
    z.object({ type: z.literal("skip") }),
    /** Kết thúc phần đóng vai; lời thoại đã nằm sẵn trên máy chủ. */
    z.object({ type: z.literal("done") }),
  ]),
});
export type AnswerInput = z.infer<typeof answerSchema>;

export type Reveal = Graded & {
  explain: string; point: string;
  /** Vị trí đáp án đúng trong các lựa chọn đang hiện. */
  correctIndex?: number;
  answers?: string[]; transcript?: Line[]; model?: Sound;
  /** Chữ của các câu trả lời đã đọc trong băng, đúng thứ tự A, B, C, D. */
  heardOptions?: string[];
  /** Vì sao từng lựa chọn đang hiện là sai, cùng thứ tự; đáp án đúng là null. */
  why?: (string | null)[];
  review?: Review & { notice?: string }; said?: string;
};

export type AnswerResult = { reveal: Reveal | null; next: StudyView };

export function decode(input: AnswerInput["answer"], l: Loaded, studyId: string): Given {
  const seed = orderSeed(studyId, l.id);
  switch (input.type) {
    case "choice": return { kind: "choice", index: l.item.kind === "choice" || l.item.kind === "hear" ? shownOrder(l.item, seed)[input.index] ?? -1 : -1 };
    case "order": {
      if (l.item.kind !== "order") return { kind: "unknown" };
      const { chunks } = l.item;
      const shown = shuffled(chunks.length, seed);
      return { kind: "text", text: [...new Set(input.order)].map((i) => chunks[shown[i]] ?? "").join(" ") };
    }
    case "text": return { kind: "text", text: input.text };
    case "speech": return { kind: "speech", heard: input.heard };
    case "skip": return ["read", "say", ...OPEN_KINDS].includes(l.item.kind) ? { kind: "skip" } : { kind: "unknown" };
    case "unknown": return { kind: "unknown" };
    case "done": return l.item.kind === "talk" ? { kind: "text", text: "" } : { kind: "unknown" };
  }
}

function toReveal(l: Loaded, graded: Graded, studyId: string, showTranscript: boolean): Reveal {
  const { item } = l;
  const why = reasons(l.id, item);
  const whyShown = (shown: number[]) => (why ? { why: shown.map((i) => why[i]) } : {});
  const reveal: Reveal = { ...graded, explain: item.explain, point: item.point };
  switch (item.kind) {
    case "choice": {
      const lines = conversation(l);
      const shown = shownOrder(item, orderSeed(studyId, l.id));
      return {
        ...reveal, correctIndex: shown.indexOf(0), answers: [item.options[0]], ...whyShown(shown),
        ...(lines && showTranscript ? { transcript: lines } : {}),
      };
    }
    case "hear": {
      const shown = hearOrder(item);
      return {
        ...reveal, correctIndex: shown.indexOf(0), answers: [item.options[0]], heardOptions: shown.map((i) => item.options[i]), ...whyShown(shown),
        ...(item.prompt ? { transcript: [item.prompt] } : {}),
      };
    }
    case "write": {
      const lines = conversation(l);
      return { ...reveal, answers: item.answers, ...(lines && showTranscript ? { transcript: lines } : {}) };
    }
    case "order": return { ...reveal, answers: [item.chunks.join(" ")] };
    case "dictation": return { ...reveal, answers: [item.say[1]] };
    case "read": return { ...reveal, model: sound(itemLines(item)!) };
    case "say": return { ...reveal, answers: item.answers, model: sound(itemLines(item)!) };
    case "speak": return { ...reveal, answers: [item.model], model: sound([["W", item.model]]) };
    case "compose": return { ...reveal, answers: [item.model] };
    case "talk": return reveal;
  }
}

export async function submitAnswer(userId: string, id: string, input: AnswerInput): Promise<AnswerResult | "missing" | "stale"> {
  const row = await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ?", [id, userId]);
  if (!row) return "missing";
  if (row.status !== "open" || row.position !== input.position) return "stale";

  const queue: string[] = JSON.parse(row.queue);
  const itemId = queue[row.position];
  if (row.kind === "exam") return "missing";
  const items = await loadItems(row.kind === "placement" ? [itemId] : queue);
  const current = items.get(itemId);
  if (!current) return "missing";

  const given = decode(input.answer, current, id);
  const opened = await judgeOpen(userId, row, current, given);
  if (opened === "empty") return "missing";
  const graded: Graded = opened ? { correct: opened.correct, score: opened.review?.score ?? 0 } : grade(current.item, given);
  const isOpen = OPEN_KINDS.includes(current.item.kind);
  const first = row.kind !== "preview" && queue.indexOf(itemId) === row.position;
  const now = Date.now();
  const position = row.position + 1;
  const counted = first && graded.correct !== null;
  const statements: Parameters<typeof batch>[0] = [{
    sql: "INSERT INTO answers VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    args: [id, row.position, userId, itemId, JSON.stringify({ ...given, ...(opened ? { text: opened.said, review: opened.review } : {}) }), graded.correct === null ? null : Number(graded.correct), Number(first), now],
  }];

  let finished = false;
  let score: number | null = null;

  if (row.kind === "placement") {
    const step = await nextPlacement(id, row.skill!, queue, itemId, graded.correct === true);
    if (step.done) {
      finished = true;
      statements.push(abilityUpsert(userId, row.skill!, step.value));
    } else queue.push(step.itemId);
  } else {
    if (first && !isOpen && graded.correct === false) queue.push(itemId);
    finished = position >= queue.length;
    if (counted) {
      const abilities = await getAbilities(userId);
      const value = updateAbility(assumed(abilities, current.skill), current.level, graded.correct!, "options" in current.item ? 1 / current.item.options.length : 0);
      statements.push(abilityUpsert(userId, current.skill, value));
    }
    if (finished) {
      const past = await all<{ correct: number }>("SELECT correct FROM answers WHERE study_id = ? AND first = 1 AND correct IS NOT NULL", [id]);
      const results = [...past.map((p) => p.correct), ...(counted ? [Number(graded.correct)] : [])];
      score = results.length ? results.reduce((a, b) => a + b, 0) / results.length : null;
    }
  }

  if (counted && !isOpen) {
    const kept = await one<{ box: number }>("SELECT box FROM reviews WHERE user_id = ? AND item_id = ?", [userId, itemId]);
    const plan = row.kind === "review" || kept ? nextReview(kept?.box ?? 0, graded.correct!) : graded.correct ? undefined : nextReview(0, false);
    if (plan === null) statements.push({ sql: "DELETE FROM reviews WHERE user_id = ? AND item_id = ?", args: [userId, itemId] });
    else if (plan) statements.push({
      sql: "INSERT INTO reviews VALUES (?, ?, ?, ?) ON CONFLICT(user_id, item_id) DO UPDATE SET box = excluded.box, due_on = excluded.due_on",
      args: [userId, itemId, plan.box, inDays(plan.days)],
    });
  }

  statements.push({
    sql: "UPDATE studies SET queue = ?, position = ?, status = ?, score = ?, updated_at = ? WHERE id = ?",
    args: [JSON.stringify(queue), position, finished ? "done" : "open", score, now, id],
  });

  try {
    await batch(statements);
  } catch (error) {
    // Bấm hai lần hoặc mở hai tab: khóa chính của answers chặn lần ghi thứ hai.
    if (String(error).includes("UNIQUE") || String(error).includes("PRIMARYKEY")) return "stale";
    throw error;
  }

  // Hội thoại dùng cho nhiều câu: chỉ mở lời thoại khi không còn câu nào phía sau hỏi về nó.
  const lines = conversation(current);
  const same = (l?: Loaded) => { const other = l && conversation(l); return !!lines && !!other && audioId(other) === audioId(lines); };
  const askedLater = queue.slice(position).some((q, i) => queue.indexOf(q) === position + i && same(items.get(q)));
  return {
    reveal: row.kind === "placement" ? null : { ...toReveal(current, graded, id, !askedLater), ...(opened ? { review: opened.review, said: opened.said } : {}) },
    next: (await getStudy(userId, id))!,
  };
}

/** Điểm AI cho từ mức này trở lên thì coi là làm được. */
export const OPEN_PASS = 0.6;

/** Phần nói, viết tự do: AI chấm thì tính điểm, dò theo quy tắc thì chỉ góp ý chứ không tính. */
async function judgeOpen(userId: string, row: StudyRow, { id, item, level }: Loaded, given: Given): Promise<{ correct: boolean | null; review?: Review & { notice?: string }; said?: string } | null | "empty"> {
  if (item.kind !== "speak" && item.kind !== "compose" && item.kind !== "talk") return null;
  if (given.kind === "skip" || given.kind === "unknown") return { correct: null };
  const work = readWorks(row)[id];
  if (item.kind === "talk") {
    if (!work?.lines) return { correct: null };
    const met = work.met ?? [];
    const score = met.length / item.goals.length;
    const points = item.goals.map((text, i) => ({ text, ok: met.includes(i) }));
    const said = work.lines.map((l) => `${l.who === "ban" ? "Bạn" : item.partner}: ${l.text}`).join("\n");
    return {
      correct: work.ai ? score >= OPEN_PASS : null, said,
      review: {
        by: work.ai ? "ai" : "quy-tac", notes: work.notes ?? [], points, words: 0,
        ...(work.ai ? { score } : {}), ...(work.notice ? { notice: work.notice } : {}),
      },
    };
  }
  const said = given.kind === "speech" ? given.heard[0] : given.kind === "text" ? given.text.trim() : "";
  if (!said) return "empty";
  const result = work?.reviewed === said && work.review ? work.review : await review(userId, item, level, said);
  return { correct: result.by === "ai" ? result.score! >= OPEN_PASS : null, review: result, said };
}

async function nextPlacement(studyId: string, skill: Skill, queue: string[], itemId: string, correct: boolean) {
  const items = await placementItems(skill);
  const past = await all<{ item_id: string; correct: number | null }>("SELECT item_id, correct FROM answers WHERE study_id = ? ORDER BY position", [studyId]);
  const results: Record<Level, boolean[]> = { A1: [], A2: [], B1: [], B2: [], C1: [] };
  for (const a of [...past, { item_id: itemId, correct: Number(correct) }])
    results[items.find((i) => i.id === a.item_id)!.level].push(a.correct === 1);
  const step = placementStep(results, items.filter((i) => i.level === "B1").length);
  if (step.done) return step;
  return { done: false as const, itemId: items.find((i) => i.level === step.level && !queue.includes(i.id))!.id };
}

/* ---------- Kết quả một lượt học ---------- */

export type Summary = {
  right: number; total: number; before: number | null; after: number | null; level: Reached;
  mistakes: { key: string; prompt: string; answer: string; point: string; explain: string; picked?: WrongPick }[];
  /** Bài nói, bài viết tự do kèm góp ý. */
  works: { key: string; prompt: string; said: string; review: Review; model: string | null }[];
};

/** Một câu hỏi viết gọn trên một dòng, dùng trong danh sách câu sai. */
export function promptOf(item: Item): string {
  switch (item.kind) {
    case "choice": return item.sentence ?? item.ask!;
    case "hear": return item.prompt?.[1] ?? "Chọn câu tả đúng bức ảnh";
    case "write": return item.given;
    case "dictation": return "Chép lại câu vừa nghe";
    case "read": return "Đọc to theo mẫu";
    case "talk": return `Đóng vai: ${item.you}`;
    case "speak": case "compose": return item.cue ?? item.ask;
    default: return item.ask;
  }
}
export function answerOf(item: Item): string {
  switch (item.kind) {
    case "choice": case "hear": return item.options[0];
    case "order": return item.chunks.join(" ");
    case "dictation": return item.say[1];
    case "read": return item.text;
    case "speak": case "compose": return item.model;
    case "talk": return item.turns.map((t) => t.sample).join(" ");
    default: return item.answers[0];
  }
}

export async function getSummary(userId: string, study: StudyView): Promise<Summary> {
  const answers = await all<{ item_id: string; correct: number | null; given: string }>(
    "SELECT item_id, correct, given FROM answers WHERE study_id = ? AND (first = 1 OR ? = 'preview') ORDER BY position", [study.id, study.kind]);
  const items = await loadItems(answers.map((a) => a.item_id));
  const row = (await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ?", [study.id, userId]))!;
  const after = study.skill ? (await getAbilities(userId))[study.skill] ?? null : null;
  const graded = answers.filter((a) => a.correct !== null);
  const open = (id: string) => OPEN_KINDS.includes(items.get(id)?.item.kind as Item["kind"]);
  return {
    right: graded.filter((a) => a.correct).length, total: graded.length, before: row.before, after, level: after === null ? null : reached(after),
    mistakes: graded.filter((a) => !a.correct && !open(a.item_id)).flatMap(({ item_id, given }) => {
      const item = items.get(item_id)?.item;
      return item ? [{ key: item_id, prompt: promptOf(item), answer: answerOf(item), point: item.point, explain: item.explain, picked: wrongPick(item_id, item, JSON.parse(given)) }] : [];
    }),
    works: answers.filter((a) => open(a.item_id)).flatMap(({ item_id, given }) => {
      const { text, review } = JSON.parse(given) as { text?: string; review?: Review };
      const item = items.get(item_id)!.item;
      return text && review ? [{ key: item_id, prompt: promptOf(item), said: text, review, model: item.kind === "talk" ? null : answerOf(item) }] : [];
    }),
  };
}

/* ---------- Tiến bộ ---------- */

export type WeakPoint = { point: string; skill: Skill; wrong: number; total: number };

/** Điểm kiến thức sai nhiều nhất trong 60 ngày gần đây, chỉ tính lần trả lời đầu. */
export async function getWeakPoints(userId: string, limit = 5): Promise<WeakPoint[]> {
  const rows = await all<{ point: string; skill: Skill; wrong: number; total: number }>(
    `SELECT json_extract(i.data, '$.point') AS point, i.skill, SUM(1 - a.correct) AS wrong, COUNT(*) AS total
     FROM answers a JOIN items i ON i.id = a.item_id
     WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL AND a.created_at > ?
     GROUP BY point, i.skill HAVING wrong > 0 ORDER BY wrong DESC, 1.0 * wrong / total DESC LIMIT ?`,
    [userId, Date.now() - 60 * 86_400_000, limit]);
  return rows.map(({ point, skill, wrong, total }) => ({ point, skill, wrong, total }));
}

export type LessonStatus = { done: boolean; best: number | null; open: { position: number; fresh: number; total: number } | null };

export async function getLessonStatus(userId: string): Promise<Map<string, LessonStatus>> {
  const rows = await all<{ lesson_id: string; status: string; score: number | null; position: number; queue: string }>(
    "SELECT lesson_id, status, score, position, queue FROM studies WHERE user_id = ? AND kind = 'lesson'", [userId]);
  const map = new Map<string, LessonStatus>();
  for (const r of rows) {
    const s = map.get(r.lesson_id) ?? { done: false, best: null, open: null };
    if (r.status === "open") s.open = { position: r.position, ...sizes(JSON.parse(r.queue)) };
    else { s.done = true; if (r.score !== null) s.best = Math.max(s.best ?? 0, r.score); }
    map.set(r.lesson_id, s);
  }
  return map;
}

export const isSkill = (s: unknown): s is Skill => SKILLS.includes(s as Skill);
export const isLevel = (s: unknown): s is Level => LEVELS.includes(s as Level);

export async function getReviewList(userId: string) {
  const rows = (await all<{ dueOn: string; skill: Skill; point: string }>(
    `SELECT r.due_on AS dueOn, i.skill, json_extract(i.data, '$.point') AS point FROM reviews r JOIN items i ON i.id = r.item_id AND i.status = 'published'
     WHERE r.user_id = ? ORDER BY r.due_on, i.skill`, [userId])).map(({ dueOn, skill, point }) => ({ dueOn, skill, point }));
  const today = dayInVietnam();
  return { due: rows.filter((r) => r.dueOn <= today), later: rows.filter((r) => r.dueOn > today) };
}

/** Trình độ khoảng 30 ngày trước, lấy từ số đo ngay trước lượt học đầu tiên trong 30 ngày qua. */
export async function getPastAbilities(userId: string): Promise<Abilities> {
  const rows = await all<{ skill: Skill; before: number }>(`SELECT skill, before, MIN(started_at) FROM studies
    WHERE user_id = ? AND before IS NOT NULL AND skill IS NOT NULL AND kind IN ('lesson', 'placement') AND started_at > ? GROUP BY skill`, [userId, Date.now() - 30 * 86_400_000]);
  return Object.fromEntries(rows.map((r) => [r.skill, r.before]));
}

export type PartScore = { part: Part; right: number; total: number };

/** Tỉ lệ đúng ở từng phần TOEIC trong 90 ngày, gộp cả bài luyện và đề thi thử. */
export const getPartScores = async (userId: string): Promise<PartScore[]> =>
  (await all<PartScore>(`SELECT l.part, SUM(a.correct) AS right, COUNT(*) AS total FROM answers a JOIN items i ON i.id = a.item_id JOIN lessons l ON l.id = i.lesson_id
    WHERE a.user_id = ? AND a.first = 1 AND a.correct IS NOT NULL AND l.part IS NOT NULL AND a.created_at > ? GROUP BY l.part ORDER BY l.part`, [userId, Date.now() - 90 * 86_400_000]))
    .map(({ part, right, total }) => ({ part, right, total }));
