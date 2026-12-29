import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { LEVELS, SKILLS, type Item, type Lesson, type Level, type Line, type Passage, type Skill, type Topic } from "@content/types.ts";
import { audioUrl, itemLines } from "./audio-id.ts";
import { all, batch, one, run } from "./db.ts";
import {
  assumed, buildPlan, nextReview, placementStep, reached, updateAbility,
  type Abilities, type Finished, type LessonInfo, type PlanStep,
} from "./engine.ts";
import { grade, shuffled, type Given, type Graded } from "./grade.ts";
import type { Goal, Reached } from "./labels.ts";

const REVIEW_SIZE = 10;
/** Nói để cuối vì cần chỗ yên tĩnh; người học có thể để sau. */
export const PLACEMENT_ORDER: Skill[] = ["tu", "doc", "nghe", "viet", "noi"];

/* ---------- Ngày theo giờ Việt Nam ---------- */

export const dayInVietnam = (ms = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(ms);
const inDays = (n: number) => dayInVietnam(Date.now() + n * 86_400_000);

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

export async function getAbilities(userId: string): Promise<Abilities> {
  const rows = await all<{ skill: Skill; value: number }>("SELECT skill, value FROM abilities WHERE user_id = ?", [userId]);
  return Object.fromEntries(rows.map((r) => [r.skill, r.value]));
}

const abilityUpsert = (userId: string, skill: Skill, value: number) => ({
  sql: "INSERT INTO abilities VALUES (?, ?, ?, ?) ON CONFLICT(user_id, skill) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
  args: [userId, skill, value, Date.now()],
});

/* ---------- Bài học và lộ trình ---------- */

export const getLessons = async (): Promise<LessonInfo[]> =>
  (await all<LessonInfo>("SELECT id, skill, level, topic, title, hook FROM lessons WHERE status = 'published' ORDER BY position"))
    .map(({ id, skill, level, topic, title, hook }) => ({ id, skill, level, topic, title, hook }));

export type FinishedLesson = Finished & { title: string; at: number; studyId: string };

export const getFinished = async (userId: string): Promise<FinishedLesson[]> =>
  (await all<FinishedLesson>(`SELECT s.id AS studyId, s.lesson_id AS lessonId, l.skill, l.level, l.title, s.score, s.updated_at AS at
    FROM studies s JOIN lessons l ON l.id = s.lesson_id
    WHERE s.user_id = ? AND s.status = 'done' AND s.score IS NOT NULL ORDER BY s.updated_at DESC LIMIT 500`, [userId]))
    .map(({ studyId, lessonId, skill, level, title, score, at }) => ({ studyId, lessonId, skill, level, title, score, at }));

export const countDue = async (userId: string) =>
  (await one<{ n: number }>("SELECT COUNT(*) AS n FROM reviews WHERE user_id = ? AND due_on <= ?", [userId, dayInVietnam()]))!.n;

export async function getPlan(userId: string, profile: Profile, count: number): Promise<PlanStep[]> {
  const [abilities, finished, dueReviews, lessons] = await Promise.all([getAbilities(userId), getFinished(userId), countDue(userId), getLessons()]);
  return buildPlan({ ...profile, abilities, finished, dueReviews }, lessons, count);
}

/* ---------- Lượt học ---------- */

export type StudyKind = "lesson" | "review" | "placement";
type StudyRow = {
  id: string; user_id: string; kind: StudyKind; skill: Skill | null; lesson_id: string | null; queue: string;
  position: number; status: "open" | "done"; before: number | null; score: number | null; updated_at: number;
};

export type OpenStudy = { id: string; kind: StudyKind; skill: Skill | null; title: string | null; hook: string | null; position: number; fresh: number; total: number };

/** Các bài còn dở, mới nhất đứng đầu. */
export const getOpen = async (userId: string): Promise<OpenStudy[]> =>
  (await all<StudyRow & { title: string | null; hook: string | null }>(`SELECT s.*, l.title, l.hook FROM studies s LEFT JOIN lessons l ON l.id = s.lesson_id
    WHERE s.user_id = ? AND s.status = 'open' ORDER BY s.updated_at DESC`, [userId]))
    .map((s) => ({ id: s.id, kind: s.kind, skill: s.skill, title: s.title, hook: s.hook, position: s.position, ...sizes(JSON.parse(s.queue)) }));

/** `fresh` là số câu của bài; phần dôi ra trong `total` là câu sai được hỏi lại. */
const sizes = (queue: string[]) => ({ fresh: new Set(queue).size, total: queue.length });

async function createStudy(userId: string, kind: StudyKind, skill: Skill | null, lessonId: string | null, queue: string[]) {
  const id = randomUUID();
  const before = skill ? (await getAbilities(userId))[skill] ?? null : null;
  await run("INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, before, started_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [id, userId, kind, skill, lessonId, JSON.stringify(queue), before, Date.now(), Date.now()]);
  return id;
}

export async function startLesson(userId: string, lessonId: string): Promise<string | null> {
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND lesson_id = ? AND status = 'open'", [userId, lessonId]);
  if (open) return open.id;
  const lesson = await one<{ skill: Skill }>("SELECT skill FROM lessons WHERE id = ? AND status = 'published'", [lessonId]);
  const items = await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", [lessonId]);
  return lesson && items.length ? createStudy(userId, "lesson", lesson.skill, lessonId, items.map((i) => i.id)) : null;
}

export async function startReview(userId: string): Promise<string | null> {
  const open = await one<{ id: string }>("SELECT id FROM studies WHERE user_id = ? AND kind = 'review' AND status = 'open'", [userId]);
  if (open) return open.id;
  const due = await all<{ item_id: string }>("SELECT item_id FROM reviews WHERE user_id = ? AND due_on <= ? ORDER BY due_on, box LIMIT ?", [userId, dayInVietnam(), REVIEW_SIZE]);
  return due.length ? createStudy(userId, "review", null, null, due.map((d) => d.item_id)) : null;
}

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

export type ClientItem = {
  key: string; skill: Skill; level: Level; kind: Item["kind"]; again: boolean;
  ask?: string; sentence?: string; given?: string; text?: string; options?: string[]; chunks?: string[];
  audio?: string; passage?: Passage;
};

export type StudyView = {
  id: string; kind: StudyKind; status: "open" | "done"; skill: Skill | null; title: string | null; tip: Lesson["tip"] | null;
  position: number; fresh: number; total: number; item: ClientItem | null;
};

type LessonData = Pick<Lesson, "tip" | "audio" | "passage">;
type Loaded = { id: string; lessonId: string | null; skill: Skill; level: Level; item: Item; lesson: LessonData | null };

async function loadItems(ids: string[]): Promise<Map<string, Loaded>> {
  const unique = [...new Set(ids)];
  if (unique.length === 0) return new Map();
  const rows = await all<{ id: string; lesson_id: string | null; skill: Skill; level: Level; data: string; lesson: string | null }>(
    `SELECT i.id, i.lesson_id, i.skill, i.level, i.data, l.data AS lesson FROM items i LEFT JOIN lessons l ON l.id = i.lesson_id
     WHERE i.id IN (${unique.map(() => "?").join(",")})`, unique);
  return new Map(rows.map((r) => [r.id, {
    id: r.id, lessonId: r.lesson_id, skill: r.skill, level: r.level, item: JSON.parse(r.data), lesson: r.lesson ? JSON.parse(r.lesson) : null,
  }]));
}

/** Câu chọn đáp án dùng hội thoại hoặc bài đọc chung của bài; các dạng khác tự có đủ dữ liệu. */
const conversation = ({ item, lesson }: Loaded): Line[] | undefined => (item.kind === "choice" ? item.audio ?? lesson?.audio : undefined);
const orderSeed = (studyId: string, itemId: string) => `${studyId}/${itemId}`;

function toClient(l: Loaded, studyId: string, again: boolean): ClientItem {
  const { item } = l;
  const base: ClientItem = { key: l.id, skill: l.skill, level: l.level, kind: item.kind, again };
  const seed = orderSeed(studyId, l.id);
  switch (item.kind) {
    case "choice": {
      const audio = conversation(l);
      return {
        ...base, ask: item.ask, sentence: item.sentence, options: shuffled(4, seed).map((i) => item.options[i]),
        audio: audio && audioUrl(audio), passage: item.passage ?? l.lesson?.passage,
      };
    }
    case "write": return { ...base, ask: item.ask, given: item.given };
    case "order": return { ...base, ask: item.ask, chunks: shuffled(item.chunks.length, seed).map((i) => item.chunks[i]) };
    case "dictation": return { ...base, audio: audioUrl([item.say]) };
    case "read": return { ...base, text: item.text, audio: audioUrl(itemLines(item)!) };
    case "say": return { ...base, ask: item.ask };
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
    id: row.id, kind: row.kind, status: row.status, skill: row.skill, title: lesson?.title ?? null,
    tip: lesson ? (JSON.parse(lesson.data) as LessonData).tip : null, position: row.position, ...sizes(queue),
    item: loaded ? toClient(loaded, id, queue.indexOf(itemId!) < row.position) : null,
  };
}

/* ---------- Trả lời ---------- */

export const answerSchema = z.object({
  position: z.number().int().min(0),
  answer: z.discriminatedUnion("type", [
    z.object({ type: z.literal("choice"), index: z.number().int().min(0).max(3) }),
    z.object({ type: z.literal("text"), text: z.string().max(600) }),
    z.object({ type: z.literal("order"), order: z.array(z.number().int().min(0).max(19)).max(20) }),
    z.object({ type: z.literal("speech"), heard: z.array(z.string().max(600)).min(1).max(5) }),
    z.object({ type: z.literal("unknown") }),
    z.object({ type: z.literal("skip") }),
  ]),
});
export type AnswerInput = z.infer<typeof answerSchema>;

export type Reveal = Graded & {
  explain: string; point: string;
  /** Vị trí đáp án đúng trong các lựa chọn đang hiện. */
  correctIndex?: number;
  answers?: string[]; transcript?: Line[]; model?: string;
};

export type AnswerResult = { reveal: Reveal | null; next: StudyView };

function decode(input: AnswerInput["answer"], l: Loaded, studyId: string): Given {
  const seed = orderSeed(studyId, l.id);
  switch (input.type) {
    case "choice": return { kind: "choice", index: shuffled(4, seed)[input.index] };
    case "order": {
      if (l.item.kind !== "order") return { kind: "unknown" };
      const { chunks } = l.item;
      const shown = shuffled(chunks.length, seed);
      return { kind: "text", text: [...new Set(input.order)].map((i) => chunks[shown[i]] ?? "").join(" ") };
    }
    case "text": return { kind: "text", text: input.text };
    case "speech": return { kind: "speech", heard: input.heard };
    case "skip": return l.item.kind === "read" || l.item.kind === "say" ? { kind: "skip" } : { kind: "unknown" };
    case "unknown": return { kind: "unknown" };
  }
}

function toReveal(l: Loaded, graded: Graded, studyId: string, showTranscript: boolean): Reveal {
  const { item } = l;
  const reveal: Reveal = { ...graded, explain: item.explain, point: item.point };
  switch (item.kind) {
    case "choice": {
      const lines = conversation(l);
      return {
        ...reveal, correctIndex: shuffled(4, orderSeed(studyId, l.id)).indexOf(0), answers: [item.options[0]],
        ...(lines && showTranscript ? { transcript: lines } : {}),
      };
    }
    case "write": return { ...reveal, answers: item.answers };
    case "order": return { ...reveal, answers: [item.chunks.join(" ")] };
    case "dictation": return { ...reveal, answers: [item.say[1]] };
    case "read": return { ...reveal, model: audioUrl(itemLines(item)!) };
    case "say": return { ...reveal, answers: item.answers, model: audioUrl(itemLines(item)!) };
  }
}

export async function submitAnswer(userId: string, id: string, input: AnswerInput): Promise<AnswerResult | "missing" | "stale"> {
  const row = await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ?", [id, userId]);
  if (!row) return "missing";
  if (row.status !== "open" || row.position !== input.position) return "stale";

  const queue: string[] = JSON.parse(row.queue);
  const itemId = queue[row.position];
  const items = await loadItems(row.kind === "lesson" ? queue : [itemId]);
  const current = items.get(itemId);
  if (!current) return "missing";

  const given = decode(input.answer, current, id);
  const graded = grade(current.item, given);
  const first = queue.indexOf(itemId) === row.position;
  const now = Date.now();
  const position = row.position + 1;
  const counted = first && graded.correct !== null;
  const statements: Parameters<typeof batch>[0] = [{
    sql: "INSERT INTO answers VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    args: [id, row.position, userId, itemId, JSON.stringify(given), graded.correct === null ? null : Number(graded.correct), Number(first), now],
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
    if (first && graded.correct === false) queue.push(itemId);
    finished = position >= queue.length;
    if (counted) {
      const abilities = await getAbilities(userId);
      const value = updateAbility(assumed(abilities, current.skill), current.level, graded.correct!, current.item.kind === "choice" ? 0.25 : 0);
      statements.push(abilityUpsert(userId, current.skill, value));
    }
    if (finished) {
      const past = await all<{ correct: number }>("SELECT correct FROM answers WHERE study_id = ? AND first = 1 AND correct IS NOT NULL", [id]);
      const results = [...past.map((p) => p.correct), ...(counted ? [Number(graded.correct)] : [])];
      score = results.length ? results.reduce((a, b) => a + b, 0) / results.length : null;
    }
  }

  if (counted) {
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
  const askedLater = queue.slice(position).some((q, i) => queue.indexOf(q) === position + i && items.get(q)?.item.kind === "choice" && current.lesson?.audio);
  return {
    reveal: row.kind === "placement" ? null : toReveal(current, graded, id, !askedLater),
    next: (await getStudy(userId, id))!,
  };
}

async function nextPlacement(studyId: string, skill: Skill, queue: string[], itemId: string, correct: boolean) {
  const items = await placementItems(skill);
  const past = await all<{ item_id: string; correct: number | null }>("SELECT item_id, correct FROM answers WHERE study_id = ? ORDER BY position", [studyId]);
  const results: Record<Level, boolean[]> = { A2: [], B1: [], B2: [] };
  for (const a of [...past, { item_id: itemId, correct: Number(correct) }])
    results[items.find((i) => i.id === a.item_id)!.level].push(a.correct === 1);
  const step = placementStep(results, items.filter((i) => i.level === "B1").length);
  if (step.done) return step;
  return { done: false as const, itemId: items.find((i) => i.level === step.level && !queue.includes(i.id))!.id };
}

/* ---------- Kết quả một lượt học ---------- */

export type Summary = {
  right: number; total: number; before: number | null; after: number | null; level: Reached;
  mistakes: { key: string; prompt: string; answer: string; point: string; explain: string }[];
};

export async function getSummary(userId: string, study: StudyView): Promise<Summary> {
  const answers = await all<{ item_id: string; correct: number | null }>(
    "SELECT item_id, correct FROM answers WHERE study_id = ? AND first = 1 ORDER BY position", [study.id]);
  const items = await loadItems(answers.map((a) => a.item_id));
  const row = (await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ?", [study.id, userId]))!;
  const after = study.skill ? (await getAbilities(userId))[study.skill] ?? null : null;
  const graded = answers.filter((a) => a.correct !== null);
  return {
    right: graded.filter((a) => a.correct).length, total: graded.length, before: row.before, after, level: after === null ? null : reached(after),
    mistakes: graded.filter((a) => !a.correct).flatMap(({ item_id }) => {
      const l = items.get(item_id);
      if (!l) return [];
      const { item } = l;
      const prompt = item.kind === "choice" ? item.sentence ?? item.ask! : item.kind === "write" ? item.given
        : item.kind === "dictation" ? "Chép lại câu vừa nghe" : item.kind === "read" ? "Đọc to theo mẫu" : item.ask;
      const answer = item.kind === "choice" ? item.options[0] : item.kind === "order" ? item.chunks.join(" ")
        : item.kind === "dictation" ? item.say[1] : item.kind === "read" ? item.text : item.answers[0];
      return [{ key: item_id, prompt, answer, point: item.point, explain: item.explain }];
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

export type LessonStatus = { best: number | null; open: { position: number; fresh: number; total: number } | null };

export async function getLessonStatus(userId: string): Promise<Map<string, LessonStatus>> {
  const rows = await all<{ lesson_id: string; status: string; score: number | null; position: number; queue: string }>(
    "SELECT lesson_id, status, score, position, queue FROM studies WHERE user_id = ? AND lesson_id IS NOT NULL", [userId]);
  const map = new Map<string, LessonStatus>();
  for (const r of rows) {
    const s = map.get(r.lesson_id) ?? { best: null, open: null };
    if (r.status === "open") s.open = { position: r.position, ...sizes(JSON.parse(r.queue)) };
    else if (r.score !== null) s.best = Math.max(s.best ?? 0, r.score);
    map.set(r.lesson_id, s);
  }
  return map;
}

export const isSkill = (s: unknown): s is Skill => SKILLS.includes(s as Skill);
export const isLevel = (s: unknown): s is Level => LEVELS.includes(s as Level);

export async function getReviewList(userId: string) {
  const rows = (await all<{ dueOn: string; skill: Skill; point: string }>(
    `SELECT r.due_on AS dueOn, i.skill, json_extract(i.data, '$.point') AS point FROM reviews r JOIN items i ON i.id = r.item_id
     WHERE r.user_id = ? ORDER BY r.due_on, i.skill`, [userId])).map(({ dueOn, skill, point }) => ({ dueOn, skill, point }));
  const today = dayInVietnam();
  return { due: rows.filter((r) => r.dueOn <= today), later: rows.filter((r) => r.dueOn > today) };
}
