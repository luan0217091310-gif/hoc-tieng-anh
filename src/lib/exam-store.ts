import "server-only";
import { z } from "zod";
import { OPEN_KINDS, type Item, type Line, type Part, type Passage, type Skill } from "@content/types.ts";
import type { TrapId } from "@content/chung-cu/types.ts";
import { aiReady, aiReview, AiError } from "./ai.ts";
import { slowest, type Slow } from "./chua-de.ts";
import { proofOf } from "./chung-cu.ts";
import { all, batch, one, run } from "./db.ts";
import { assumed, updateAbility } from "./engine.ts";
import {
  answerSeconds, averageRange, EXAMS, EXAM_SETS, familyOf, ieltsRange, isFourSkill, isListening, LISTENING_PREP, maxPoints, openBand, openRange, sectionRange, speakingTime, vstepRange, WRITING_SECONDS,
  type ExamMode, type ExamSet, type Family, type FourSkills, type Range,
} from "./exam.ts";
import { buildExamHint, type ExamHint } from "./exam-hint.ts";
import { itemLines } from "./audio-id.ts";
import { grade, type Given } from "./grade.ts";
import { typeOf } from "./loai-loi.ts";
import { reviewByRules, type Review } from "./rules.ts";
import {
  abilityUpsert, answerOf, conversation, createStudy, decode, getAbilities, inDays, loadItems, orderSeed, promptOf, shownOrder, sound, toClient,
  type ClientItem, type Loaded, type Sound, type StudyRow,
} from "./study.ts";
import { reasons } from "./vi-sao.ts";

/* Một lần thi là một lượt học kiểu "exam". Bài làm dở nằm trong studies.data, chấm một lần khi nộp. */

const rawSchema = z.union([z.number().int().min(0).max(11), z.string().max(8000), z.null()]);
export type RawAnswer = z.infer<typeof rawSchema>;
export type ListenPhase = "wait" | "play" | "pick" | "failed";
export const saveSchema = z.object({
  step: z.number().int().min(0).max(300),
  group: z.number().int().min(0).max(200).optional(),
  phase: z.enum(["wait", "play", "pick", "failed"]).nullable().optional(),
  left: z.number().min(0).max(10000).nullable(),
  over: z.boolean(),
  answers: z.record(z.string().max(80), rawSchema),
  /** Số giây mỗi nhóm câu phần Đọc nằm trên màn hình. */
  times: z.record(z.string().max(80), z.number().min(0).max(36000)).optional(),
  finish: z.boolean().optional(),
});
export type SaveInput = z.infer<typeof saveSchema>;

type Result = { listening?: Range; reading?: Range; open?: Range; vstep?: FourSkills; ielts?: FourSkills; over?: boolean; /** Chế độ luyện có gợi ý: không quy ra điểm. */ practice?: boolean; parts: { part: Part; right: number; total: number }[] };
type ExamData = { set: ExamSet; mode?: ExamMode; step: number; group?: number; phase?: ListenPhase | null; left: number | null; over: boolean; /** Đã có phần nào làm quá giờ. */ late?: boolean; answers: Record<string, RawAnswer>; /** Lượt làm từ trước khi trang biết đo giờ thì không có mục này. */ times?: Record<string, number>; reviews?: Record<string, Review>; result?: Result };

export type Group = Sound & { key: string; part: Part; from: number; passages: Passage[]; items: ClientItem[] };
export type Step = { id: string; mode: "nghe" | "doc" | "noi" | "viet"; part: Part; groups: Group[]; seconds?: number; prep?: number };
export type ExamView = { id: string; set: ExamSet; mode: ExamMode; total: number; steps: Step[]; step: number; group?: number; phase?: ListenPhase | null; left: number | null; over: boolean; answers: Record<string, RawAnswer>; times: Record<string, number> };

const modeOf = (data: ExamData): ExamMode => (data.mode === "luyen" ? "luyen" : "that");

type SetItem = { id: string; lesson_id: string; part: Part };
const setItems = (set: ExamSet) => all<SetItem>(`SELECT i.id, i.lesson_id, l.part FROM items i JOIN lessons l ON l.id = i.lesson_id
  WHERE l.test_set = ? AND l.status = 'published' AND i.status = 'published' ORDER BY l.position, i.position`, [set]);

export async function startExam(userId: string, set: ExamSet, mode: ExamMode = "that"): Promise<string> {
  const open = await one<{ id: string }>(
    "SELECT id FROM studies WHERE user_id = ? AND kind = 'exam' AND status = 'open' AND json_extract(data, '$.set') = ? AND COALESCE(json_extract(data, '$.mode'), 'that') = ?",
    [userId, set, mode],
  );
  if (open) return open.id;
  const items = await setItems(set);
  const data: ExamData = { set, mode, step: 0, left: null, over: false, answers: {}, times: {} };
  return createStudy(userId, "exam", null, null, items.map((i) => i.id), JSON.stringify(data));
}

const load = async (userId: string, id: string) => {
  const row = await one<StudyRow>("SELECT * FROM studies WHERE id = ? AND user_id = ? AND kind = 'exam'", [id, userId]);
  if (!row) return null;
  const queue: string[] = JSON.parse(row.queue);
  return { row, queue, data: JSON.parse(row.data!) as ExamData };
};

const passagesOf = ({ item, lesson }: Loaded): Passage[] => [item.passage ?? lesson?.passage, ...(item.more ?? [])].filter((p): p is Passage => !!p);
const bodyKey = (l: Loaded) => passagesOf(l).map((p) => p.body[0]).join("|");

/** Gộp các câu dùng chung đoạn nghe hoặc bài đọc. Part 5 thì mỗi trang mười câu; bài đọc IELTS có tới 14 câu vẫn đi liền một trang. */
function group(loaded: { l: Loaded; part: Part }[], studyId: string): Group[] {
  const out: (Group & { id: string })[] = [];
  loaded.forEach(({ l, part }, index) => {
    const lines = conversation(l);
    const same = part === "p5" ? `p5-${l.lessonId}` : lines ? JSON.stringify(lines) : bodyKey(l) || l.id;
    const last = out.at(-1);
    const { audio, say, passage: _p, more: _m, ...client } = toClient(l, studyId, false);
    const open = OPEN_KINDS.includes(l.item.kind);
    if (last && last.id === same && last.part === part && !open && last.items.length < (part === "p5" ? 10 : 20)) last.items.push(client);
    else out.push({ id: same, part, key: l.id, from: index + 1, passages: passagesOf(l), audio, say, items: [client] });
  });
  return out.map(({ id: _id, ...g }) => g);
}

function buildSteps(set: ExamSet, loaded: { l: Loaded; part: Part }[], studyId: string): Step[] {
  const groups = group(loaded, studyId);
  const { kind, readingSeconds } = EXAMS[set];
  if (kind === "noi") return groups.map((g, i) => ({ id: g.key, mode: "noi", part: g.part, groups: [g], ...speakingTime(loaded[i].l.item) }));
  if (kind === "viet") {
    const first = groups.filter((g) => g.part === "w1");
    return [{ id: "w1", mode: "viet", part: "w1", groups: first, seconds: WRITING_SECONDS.w1 },
      ...groups.filter((g) => g.part !== "w1").map((g): Step => ({ id: g.key, mode: "viet", part: g.part, groups: [g], seconds: WRITING_SECONDS[g.part] }))];
  }
  if (kind === "vstep" || kind === "ielts") {
    const byKey = new Map(loaded.map((e) => [e.l.id, e.l.item]));
    const listening = groups.filter((g) => isListening(g.part));
    const reading = groups.filter((g) => isFourSkill(g.part, "r"));
    const writing = groups.filter((g) => isFourSkill(g.part, "w"));
    const speaking = groups.filter((g) => isFourSkill(g.part, "s"));
    return [
      ...listening.map((g): Step => ({ id: g.key, mode: "nghe", part: g.part, groups: [g], prep: LISTENING_PREP[g.part], seconds: answerSeconds(g.part) * g.items.length })),
      ...(reading.length ? [{ id: `${kind}-doc`, mode: "doc" as const, part: reading[0].part, groups: reading, seconds: readingSeconds }] : []),
      ...writing.map((g): Step => ({ id: g.key, mode: "viet", part: g.part, groups: [g], seconds: WRITING_SECONDS[g.part] })),
      ...speaking.map((g): Step => ({ id: g.key, mode: "noi", part: g.part, groups: [g], ...speakingTime(byKey.get(g.key)!) })),
    ];
  }
  const listening = groups.filter((g) => isListening(g.part));
  const reading = groups.filter((g) => !isListening(g.part));
  return [
    ...listening.map((g): Step => ({ id: g.key, mode: "nghe", part: g.part, groups: [g], prep: LISTENING_PREP[g.part], seconds: answerSeconds(g.part) * g.items.length })),
    { id: "doc", mode: "doc", part: "p5", groups: reading, seconds: readingSeconds },
  ];
}

const loadedInOrder = async (queue: string[]) => {
  const items = await loadItems(queue);
  const parts = new Map((await all<{ id: string; part: Part }>("SELECT id, part FROM lessons WHERE part IS NOT NULL")).map((r) => [r.id, r.part]));
  return queue.flatMap((id) => { const l = items.get(id); return l ? [{ l, part: parts.get(l.lessonId!)! }] : []; });
};

export async function getExam(userId: string, id: string): Promise<ExamView | "done" | null> {
  const exam = await load(userId, id);
  if (!exam) return null;
  if (exam.row.status === "done") return "done";
  const { set, step, group: groupIdx, phase, left, over, answers, times = {} } = exam.data;
  return { id, set, mode: modeOf(exam.data), total: exam.queue.length, steps: buildSteps(set, await loadedInOrder(exam.queue), id), step, group: groupIdx, phase: phase ?? null, left, over, answers, times };
}

/** Chỉ trả gợi ý khi đang ở chế độ Luyện có gợi ý; bấm mới tải, không bao giờ gửi kèm đề. */
export async function getExamHint(userId: string, id: string, itemKey: string): Promise<ExamHint | "forbidden" | null> {
  const exam = await load(userId, id);
  if (!exam || exam.row.status !== "open") return null;
  if (modeOf(exam.data) !== "luyen") return "forbidden";
  if (!exam.queue.includes(itemKey)) return null;
  const loaded = (await loadedInOrder([itemKey]))[0];
  return loaded ? buildExamHint(loaded.l.item, loaded.part) : null;
}

const toGiven = (raw: RawAnswer | undefined, l: Loaded, studyId: string): Given => {
  if (raw === null || raw === undefined || raw === "") return { kind: "unknown" };
  if (typeof raw === "number") return decode({ type: "choice", index: raw }, l, studyId);
  return l.item.kind === "read" ? { kind: "speech", heard: [raw] } : { kind: "text", text: raw };
};

export async function saveExam(userId: string, id: string, input: SaveInput): Promise<"saved" | "done" | null> {
  const exam = await load(userId, id);
  if (!exam) return null;
  if (exam.row.status === "done") return "done";
  const known = new Set(exam.queue);
  const answers = { ...exam.data.answers, ...Object.fromEntries(Object.entries(input.answers).filter(([k]) => known.has(k))) };
  const before = exam.data.times;
  const data: ExamData = {
    ...exam.data,
    answers,
    ...(before && { times: { ...before, ...Object.fromEntries(Object.entries(input.times ?? {}).filter(([k, v]) => known.has(k) && v > (before[k] ?? 0))) } }),
    step: input.step,
    group: input.group,
    phase: input.phase ?? null,
    left: input.left,
    over: input.over,
    late: exam.data.late || input.over,
  };
  if (!input.finish) {
    await run("UPDATE studies SET data = ?, position = ?, updated_at = ? WHERE id = ? AND status = 'open'",
      [JSON.stringify(data), Object.values(answers).filter((a) => a !== null && a !== "").length, Date.now(), id]);
    return "saved";
  }
  await finish(userId, id, exam.queue, data);
  return "done";
}

const REVIEWS_PER_DAY = 10;

async function finish(userId: string, id: string, queue: string[], data: ExamData) {
  const practice = modeOf(data) === "luyen";
  const loaded = await loadedInOrder(queue);
  const abilities = practice ? {} : await getAbilities(userId);
  const changed = new Set<Skill>();
  const now = Date.now();
  const statements: Parameters<typeof batch>[0] = [];
  const parts = new Map<Part, { right: number; total: number }>();
  let wrong = 0;

  loaded.forEach(({ l, part }, position) => {
    const given = toGiven(data.answers[l.id], l, id);
    // Đọc to: máy chỉ chép lại được chữ, nên tính vào phần Nói chứ không tính đúng sai ở đây.
    const correct = l.item.kind === "read" || OPEN_KINDS.includes(l.item.kind) ? null : grade(l.item, given).correct;
    statements.push({ sql: "INSERT INTO answers VALUES (?, ?, ?, ?, ?, ?, 1, ?)", args: [id, position, userId, l.id, JSON.stringify(given), correct === null ? null : Number(correct), now] });
    if (correct === null) return;
    const score = parts.get(part) ?? { right: 0, total: 0 };
    parts.set(part, { right: score.right + Number(correct), total: score.total + 1 });
    // Chế độ Luyện có gợi ý không cập nhật trình độ hay quy ra điểm TOEIC.
    if (!practice && given.kind !== "unknown") {
      abilities[l.skill] = updateAbility(assumed(abilities, l.skill), l.level, correct, "options" in l.item ? 1 / l.item.options.length : 0);
      changed.add(l.skill);
    }
    if (!correct && given.kind !== "unknown") statements.push({
      sql: "INSERT INTO reviews VALUES (?, ?, 0, ?) ON CONFLICT(user_id, item_id) DO UPDATE SET box = 0, due_on = excluded.due_on",
      args: [userId, l.id, inDays(1 + Math.floor(wrong++ / REVIEWS_PER_DAY))],
    });
  });
  for (const skill of changed) statements.push(abilityUpsert(userId, skill, abilities[skill]!));

  const list = [...parts].map(([part, s]) => ({ part, ...s }));
  const sum = (listening: boolean) => list.filter((p) => isListening(p.part) === listening).reduce((a, p) => ({ right: a.right + p.right, total: a.total + p.total }), { right: 0, total: 0 });
  const [l, r] = [sum(true), sum(false)];
  const family = familyOf(data.set);
  const result: Result = practice
    ? { parts: list, practice: true }
    : family !== "toeic"
      ? {
          parts: list,
          over: data.late,
          [family]: {
            ...(l.total ? { listening: family === "ielts" ? ieltsRange("listening", l.right, l.total) : vstepRange(l.right, l.total) } : {}),
            ...(r.total ? { reading: family === "ielts" ? ieltsRange("reading", r.right, r.total) : vstepRange(r.right, r.total) } : {}),
          },
        }
      : { parts: list, over: data.late, ...(l.total ? { listening: sectionRange(l.right, l.total) } : {}), ...(r.total ? { reading: sectionRange(r.right, r.total) } : {}) };
  const total = l.total + r.total;
  statements.push({
    sql: "UPDATE studies SET data = ?, position = ?, status = 'done', score = ?, updated_at = ? WHERE id = ?",
    args: [JSON.stringify({ ...data, result }), queue.length, total ? (l.right + r.right) / total : null, now, id],
  });
  try { await batch(statements); } catch (error) {
    if (!/UNIQUE|PRIMARYKEY/.test(String(error))) throw error; // bấm nộp hai lần
  }
}

/** Nhờ AI chấm phần nói, viết sau khi nộp. Chấm song song, câu nào hỏng thì lần sau chấm tiếp câu đó. */
export async function gradeExam(userId: string, id: string): Promise<string | null> {
  const exam = await load(userId, id);
  if (!exam || exam.row.status !== "done") return "Không tìm thấy bài thi này.";
  if (!aiReady()) return "Trang chưa nối với AI nên chưa chấm được phần này.";
  const loaded = await loadedInOrder(exam.queue);
  const reviews = { ...exam.data.reviews };
  let problem: string | null = null;
  await Promise.all(loaded.map(async ({ l }) => {
    const text = exam.data.answers[l.id];
    const { item } = l;
    if (reviews[l.id] || typeof text !== "string" || !text.trim()) return;
    if (item.kind !== "read" && item.kind !== "speak" && item.kind !== "compose") return;
    try { reviews[l.id] = await aiReview(userId, item, l.level, text); } catch (error) {
      if (!(error instanceof AiError)) throw error;
      problem = error.message;
    }
  }));
  const practice = modeOf(exam.data) === "luyen";
  let result = exam.data.result!;
  if (!problem && !practice) {
    const family = familyOf(exam.data.set);
    if (family !== "toeic") {
      const scoreParts = (skill: "w" | "s") => {
        const subset = loaded.filter(({ part }) => isFourSkill(part, skill));
        const max = subset.reduce((s, { part }) => s + maxPoints(part), 0);
        const earned = subset.reduce((s, { l, part }) => s + (reviews[l.id]?.score ?? 0) * maxPoints(part), 0);
        return max ? openBand(family, earned, max) : undefined;
      };
      const writing = scoreParts("w");
      const speaking = scoreParts("s");
      const prev = exam.data.result![family] ?? {};
      const allFour = [prev.listening, prev.reading, writing, speaking].filter((x): x is Range => !!x);
      const overall = allFour.length === 4 ? averageRange(allFour) : undefined;
      result = { ...exam.data.result!, [family]: { ...prev, ...(writing ? { writing } : {}), ...(speaking ? { speaking } : {}), ...(overall ? { overall } : {}) } };
    } else {
      const earned = loaded.reduce((s, { l, part }) => s + (reviews[l.id]?.score ?? 0) * maxPoints(part), 0);
      const max = loaded.reduce((s, { part }) => s + maxPoints(part), 0);
      result = { ...exam.data.result!, open: openRange(earned, max) };
    }
  }
  await run("UPDATE studies SET data = ? WHERE id = ?", [JSON.stringify({ ...exam.data, reviews, result }), id]);
  return problem;
}

/* ---------- Kết quả ---------- */

export type ResultItem = {
  key: string; number: number; prompt: string; correct: boolean | null; blank: boolean; explain: string;
  options?: { text: string; right: boolean; mine: boolean; why?: string | null; trap?: TrapId | null }[];
  /** Câu trích cho thấy đáp án. `near`: đáp án là "Not given" nên chỉ chỉ ra được chỗ gần nhất. */
  proof?: { quotes: string[]; near: boolean }; image?: { src: string; alt: string };
  /** Câu điền chữ: chữ người học đã gõ và các cách viết được tính đúng. */
  typed?: { mine: string; answers: string[] };
  said?: string; review?: Review; model?: string;
};
export type ResultGroup = { key: string; part: Part; passages: Passage[]; transcript?: Line[]; sound?: Sound; items: ResultItem[] };
export type ExamResult = {
  id: string; set: ExamSet; mode: ExamMode; at: number; result: Result; groups: ResultGroup[]; ungraded: number; ai: boolean;
  /** Giờ của phần Đọc; null khi đề không có phần Đọc. `slow` là null khi lượt này làm từ trước khi trang biết đo. */
  reading: { minutes: number; questions: number; pace: number; slow: Slow[] | null } | null;
  /** Bẫy đã dính, nhiều nhất trước. */
  traps: { id: TrapId; count: number }[];
  /** Loại câu hay sai nhất trong bài này, để luyện tiếp. */
  weak: { id: string; name: string; wrong: number; total: number } | null;
};

/** Ít hơn chừng này câu thì tỉ lệ sai chưa nói lên điều gì. */
const ENOUGH = 3;
function weakest(answers: { skill: Skill; point: string; correct: boolean }[]): ExamResult["weak"] {
  const list = [...Map.groupBy(answers, (a) => typeOf(a.skill, a.point))].map(([type, l]) => ({ id: type.id, name: type.name, wrong: l.filter((a) => !a.correct).length, total: l.length }))
    .filter((t) => t.wrong).sort((a, b) => Number(b.total >= ENOUGH) - Number(a.total >= ENOUGH) || b.wrong / b.total - a.wrong / a.total || b.wrong - a.wrong);
  return list[0] ?? null;
}

export async function getExamResult(userId: string, id: string): Promise<ExamResult | null> {
  const exam = await load(userId, id);
  if (!exam || exam.row.status !== "done") return null;
  const { data } = exam;
  const groups: (ResultGroup & { same: string })[] = [];
  const loaded = await loadedInOrder(exam.queue);
  const traps = new Map<TrapId, number>();
  const answered: Parameters<typeof weakest>[0] = [];
  loaded.forEach(({ l, part }, i) => {
    const { item } = l;
    const lines = conversation(l);
    const same = lines ? JSON.stringify(lines) : bodyKey(l) || l.id;
    const raw = data.answers[l.id];
    const given = toGiven(raw, l, id);
    const open = item.kind === "read" || OPEN_KINDS.includes(item.kind);
    const order = item.kind === "hear" || item.kind === "choice" ? shownOrder(item, orderSeed(id, l.id)) : null;
    const why = reasons(l.id, item);
    const proof = open ? null : proofOf(l.id, item, l.lesson);
    const correct = open ? null : grade(item, given).correct;
    const entry: ResultItem = {
      key: l.id, number: i + 1, prompt: promptOf(item), explain: item.explain, blank: given.kind === "unknown",
      correct,
      ...(order && "options" in item ? { options: order.map((o, shown) => ({ text: item.options[o], right: o === 0, mine: raw === shown, why: why?.[o], trap: proof?.traps[o] })) } : {}),
      ...(proof?.quotes.length ? { proof: { quotes: proof.quotes, near: "options" in item && item.options[0] === "Not given" } } : {}),
      ...(item.kind === "write" ? { typed: { mine: typeof raw === "string" ? raw.trim() : "", answers: item.answers } } : {}),
      image: toClient(l, id, false).image,
      ...(open ? {
        said: typeof raw === "string" ? raw : "", model: answerOf(item),
        review: data.reviews?.[l.id] ?? (typeof raw === "string" && raw.trim() && item.kind !== "read" ? reviewByRules(item as Extract<Item, { kind: "speak" | "compose" }>, raw) : undefined),
      } : {}),
    };
    const fell = entry.options?.find((o) => o.mine)?.trap;
    if (fell) traps.set(fell, (traps.get(fell) ?? 0) + 1);
    if (correct !== null && !entry.blank) answered.push({ skill: l.skill, point: item.point, correct });
    const last = groups.at(-1);
    if (last && last.same === same && last.part === part) last.items.push(entry);
    else groups.push({ same, key: l.id, part, passages: passagesOf(l), transcript: lines ?? (item.kind === "hear" && item.prompt ? [item.prompt] : undefined),
      sound: lines ? sound(lines) : item.kind === "hear" ? sound(itemLines(item)!) : undefined, items: [entry] });
  });
  const ungraded = groups.flatMap((g) => g.items).filter((i) => i.said?.trim() && i.review?.by !== "ai").length;
  const pages = group(loaded, id).filter((g) => !isListening(g.part) && g.items.some((i) => !OPEN_KINDS.includes(i.kind) && i.kind !== "read"));
  const questions = pages.reduce((n, g) => n + g.items.length, 0), { readingSeconds } = EXAMS[data.set];
  const pace = readingSeconds && questions ? readingSeconds / questions : 0;
  return {
    id, set: data.set, mode: modeOf(data), at: exam.row.updated_at, result: data.result!, groups, ungraded, ai: aiReady(),
    reading: pace ? { minutes: Math.round(readingSeconds! / 60), questions, pace, slow: data.times ? slowest(pages.map((g) => ({ key: g.key, part: g.part, from: g.from, count: g.items.length })), data.times, pace) : null } : null,
    traps: [...traps].map(([trap, count]) => ({ id: trap, count })).sort((a, b) => b.count - a.count),
    weak: weakest(answered),
  };
}

export type ExamPast = { id: string; set: ExamSet; mode: ExamMode; at: number; result: Result };
export type ExamCard = { set: ExamSet; questions: number; open: { id: string; answered: number } | null; openPractice: { id: string; answered: number } | null };

export async function getExams(userId: string, family: Family = "toeic"): Promise<{ cards: ExamCard[]; past: ExamPast[] }> {
  const rows = await all<StudyRow>("SELECT * FROM studies WHERE user_id = ? AND kind = 'exam' ORDER BY updated_at DESC", [userId]);
  const counts = new Map((await all<{ set: ExamSet; n: number }>(`SELECT l.test_set AS "set", COUNT(*) AS n FROM items i JOIN lessons l ON l.id = i.lesson_id
    WHERE l.test_set IS NOT NULL AND l.status = 'published' AND i.status = 'published' GROUP BY l.test_set`)).map((r) => [r.set, r.n]));
  const data = (r: StudyRow) => JSON.parse(r.data!) as ExamData;
  const match = (s: ExamSet) => familyOf(s) === family;
  return {
    cards: EXAM_SETS.filter((s) => match(s) && counts.get(s)).map((set) => {
      const openThat = rows.find((r) => r.status === "open" && data(r).set === set && modeOf(data(r)) === "that");
      const openLuyen = rows.find((r) => r.status === "open" && data(r).set === set && modeOf(data(r)) === "luyen");
      return {
        set, questions: counts.get(set)!,
        open: openThat ? { id: openThat.id, answered: openThat.position } : null,
        openPractice: openLuyen ? { id: openLuyen.id, answered: openLuyen.position } : null,
      };
    }),
    past: rows.filter((r) => r.status === "done" && match(data(r).set)).map((r) => {
      const d = data(r);
      return { id: r.id, set: d.set, mode: modeOf(d), at: r.updated_at, result: d.result! };
    }),
  };
}

