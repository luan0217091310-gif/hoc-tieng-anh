import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { OPEN_KINDS, type Item, type Lesson, type Level, type Skill } from "@content/types.ts";
import { bumpStatement, waitMinutes } from "./auth.ts";
import { all, batch, one, run } from "./db.ts";
import type { Share } from "./labels.ts";
import { typeOf, type ErrorType } from "./loai-loi.ts";
import { answerOf, promptOf } from "./study.ts";

/**
 * Lớp học. Hai luật giữ cho mọi hàm ở đây:
 * 1. Người dạy chỉ đọc được lớp của chính mình, và chỉ thấy bài làm từ lúc người học vào lớp.
 * 2. Bài nói, bài viết, ghi chú, sổ từ luôn đóng, chỉ mở khi người học bật từng thứ. Rời lớp là hết thấy.
 */
export const SHARES = ["noi", "viet", "ghi-chu", "tu"] as const satisfies Share[];
const sharesOf = (raw: string): Share[] => { const list = JSON.parse(raw) as string[]; return SHARES.filter((s) => list.includes(s)); };

/** Bỏ chữ dễ đọc nhầm: 0 O, 1 I L. */
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE_SIZE = 6;
const newCode = () => Array.from({ length: CODE_SIZE }, () => LETTERS[randomInt(LETTERS.length)]).join("");
/** Người gõ có thể chèn dấu cách, gạch nối, chữ thường. */
export const cleanCode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);

const WRONG_CODES = 10, WAIT_MS = 10 * 60_000;

/** Bài làm mà người dạy được thấy: lần trả lời đầu, có chấm, từ lúc vào lớp, không tính phần đo trình độ và câu bỏ trống khi thi. */
const SEEN = `FROM class_members m JOIN answers a ON a.user_id = m.user_id AND a.created_at >= m.joined_at
  JOIN studies s ON s.id = a.study_id JOIN items i ON i.id = a.item_id
  WHERE m.class_id = ? AND a.first = 1 AND s.kind IN ('lesson', 'review', 'drill', 'exam')
    AND NOT (s.kind = 'exam' AND json_extract(a.given, '$.kind') = 'unknown')`;

/* ---------- Người dạy ---------- */

export type OwnClass = { id: string; code: string; name: string; members: number; assignments: number };

export const listClasses = async (ownerId: string): Promise<OwnClass[]> =>
  (await all<OwnClass>(`SELECT c.id, c.code, c.name, (SELECT COUNT(*) FROM class_members m WHERE m.class_id = c.id) AS members,
    (SELECT COUNT(*) FROM assignments a WHERE a.class_id = c.id) AS assignments FROM classes c WHERE c.owner_id = ? ORDER BY c.created_at DESC`, [ownerId]))
    .map(({ id, code, name, members, assignments }) => ({ id, code, name, members: Number(members), assignments: Number(assignments) }));

export async function createClass(ownerId: string, name: string): Promise<string> {
  const id = randomUUID();
  for (;;) if (await run("INSERT INTO classes (id, code, name, owner_id, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(code) DO NOTHING", [id, newCode(), name, ownerId, Date.now()])) return id;
}

const owned = (ownerId: string, id: string) => one<{ id: string; code: string; name: string }>("SELECT id, code, name FROM classes WHERE id = ? AND owner_id = ?", [id, ownerId]);

/** Đóng lớp: mất danh sách lớp và bài đã giao. Bài làm của người học là của họ, không đụng tới. */
export async function closeClass(ownerId: string, id: string) {
  if (!(await owned(ownerId, id))) return;
  await batch([{ sql: "DELETE FROM assignments WHERE class_id = ?", args: [id] }, { sql: "DELETE FROM class_members WHERE class_id = ?", args: [id] }, { sql: "DELETE FROM classes WHERE id = ?", args: [id] }]);
}

export async function removeMember(ownerId: string, id: string, userId: string) {
  if (await owned(ownerId, id)) await run("DELETE FROM class_members WHERE class_id = ? AND user_id = ?", [id, userId]);
}

export async function assign(ownerId: string, id: string, lessonId: string, dueOn: string | null, note: string): Promise<boolean> {
  if (!(await owned(ownerId, id)) || !(await one("SELECT 1 FROM lessons WHERE id = ? AND status = 'published'", [lessonId]))) return false;
  if (await one("SELECT 1 FROM assignments WHERE class_id = ? AND lesson_id = ?", [id, lessonId])) return false;
  await run("INSERT INTO assignments (id, class_id, lesson_id, note, due_on, created_at) VALUES (?, ?, ?, ?, ?, ?)", [randomUUID(), id, lessonId, note, dueOn, Date.now()]);
  return true;
}

export async function unassign(ownerId: string, id: string, assignment: string) {
  if (await owned(ownerId, id)) await run("DELETE FROM assignments WHERE id = ? AND class_id = ?", [assignment, id]);
}

export const assignedLessons = async (ownerId: string, id: string): Promise<Set<string>> =>
  new Set((await all<{ id: string }>("SELECT a.lesson_id AS id FROM assignments a JOIN classes c ON c.id = a.class_id WHERE c.id = ? AND c.owner_id = ?", [id, ownerId])).map((r) => r.id));

export type Member = { id: string; name: string; username: string; joinedAt: number; share: Share[]; lessons: number; right: number; graded: number; weak: string[] };
export type AssignmentView = { id: string; lessonId: string; title: string; skill: Skill; level: Level; dueOn: string | null; note: string; done: string[]; waiting: string[] };
export type HardItem = { id: string; lesson: string | null; prompt: string; answer: string; explain: string; wrong: number; tried: number };
export type Reteach = { type: ErrorType; wrong: number; total: number; learners: number };
export type ClassView = { id: string; code: string; name: string; members: Member[]; assignments: AssignmentView[]; hard: HardItem[]; reteach: Reteach[] };

/** Ít câu hơn thế thì chưa đủ để nói cả lớp vướng chỗ nào. */
const MIN_RETEACH = 5;

export async function getClass(ownerId: string, id: string): Promise<ClassView | null> {
  const room = await owned(ownerId, id);
  if (!room) return null;
  const [members, answers, given, done] = await Promise.all([
    all<{ id: string; name: string; username: string; joinedAt: number; share: string; lessons: number }>(`SELECT u.id, u.name, u.username, m.joined_at AS joinedAt, m.share,
      (SELECT COUNT(DISTINCT s.lesson_id) FROM studies s WHERE s.user_id = u.id AND s.kind = 'lesson' AND s.status = 'done' AND s.updated_at >= m.joined_at) AS lessons
      FROM class_members m JOIN users u ON u.id = m.user_id WHERE m.class_id = ? ORDER BY m.joined_at`, [id]),
    all<{ user: string; item: string; correct: number; skill: Skill; point: string }>(`SELECT a.user_id AS user, a.item_id AS item, a.correct, i.skill, json_extract(i.data, '$.point') AS point
      ${SEEN} AND a.correct IS NOT NULL ORDER BY a.created_at`, [id]),
    all<{ id: string; lessonId: string; title: string; skill: Skill; level: Level; dueOn: string | null; note: string }>(`SELECT a.id, a.lesson_id AS lessonId, l.title, l.skill, l.level, a.due_on AS dueOn, a.note
      FROM assignments a JOIN lessons l ON l.id = a.lesson_id WHERE a.class_id = ? ORDER BY a.created_at DESC`, [id]),
    all<{ user: string; lesson: string }>(`SELECT DISTINCT s.user_id AS user, s.lesson_id AS lesson FROM class_members m JOIN studies s ON s.user_id = m.user_id AND s.updated_at >= m.joined_at
      JOIN assignments a ON a.class_id = m.class_id AND a.lesson_id = s.lesson_id WHERE m.class_id = ? AND s.kind = 'lesson' AND s.status = 'done'`, [id]),
  ]);

  const byUser = Map.groupBy(answers, (a) => a.user);
  const finished = new Set(done.map((d) => `${d.user}|${d.lesson}`));

  // Mỗi người chỉ tính lần gặp đầu tiên của một câu, để người làm lại nhiều lần không kéo lệch cả lớp.
  const met = new Set<string>(), items = new Map<string, { wrong: number; tried: number }>();
  for (const a of answers) {
    if (met.has(`${a.user}|${a.item}`)) continue;
    met.add(`${a.user}|${a.item}`);
    const n = items.get(a.item) ?? { wrong: 0, tried: 0 };
    n.tried++;
    if (!a.correct) n.wrong++;
    items.set(a.item, n);
  }
  const enough = members.length >= 3 ? 2 : 1;
  const worst = [...items].filter(([, n]) => n.wrong >= enough).sort(([, a], [, b]) => b.wrong - a.wrong || a.tried - b.tried).slice(0, 20);
  const data = new Map((worst.length ? await all<{ id: string; data: string; title: string | null }>(`SELECT i.id, i.data, l.title FROM items i LEFT JOIN lessons l ON l.id = i.lesson_id WHERE i.id IN (${worst.map(() => "?").join(",")})`, worst.map(([item]) => item)) : []).map((r) => [r.id, r]));
  const hard = worst.flatMap(([item, n]): HardItem[] => {
    const row = data.get(item);
    const it = row && (JSON.parse(row.data) as Item);
    return it && !OPEN_KINDS.includes(it.kind) ? [{ id: item, lesson: row.title, prompt: promptOf(it), answer: answerOf(it), explain: it.explain, ...n }] : [];
  }).slice(0, 8);

  const reteach = [...Map.groupBy(answers, (a) => typeOf(a.skill, a.point))].map(([type, list]): Reteach => {
    const wrong = list.filter((a) => !a.correct);
    return { type, wrong: wrong.length, total: list.length, learners: new Set(wrong.map((a) => a.user)).size };
  }).filter((r) => r.total >= MIN_RETEACH && r.wrong / r.total >= 0.4 && r.learners >= enough).sort((a, b) => b.learners - a.learners || b.wrong / b.total - a.wrong / a.total).slice(0, 3);

  return {
    ...room, hard, reteach,
    members: members.map((m) => {
      const own = byUser.get(m.id) ?? [];
      return { id: m.id, name: m.name, username: m.username, joinedAt: m.joinedAt, share: sharesOf(m.share), lessons: Number(m.lessons), graded: own.length, right: own.filter((a) => a.correct).length, weak: weakest(own).slice(0, 2).map((w) => w.type.name) };
    }),
    assignments: given.map(({ id: key, lessonId, title, skill, level, dueOn, note }) => ({
      id: key, lessonId, title, skill, level, dueOn, note,
      done: members.filter((m) => finished.has(`${m.id}|${lessonId}`)).map((m) => m.name), waiting: members.filter((m) => !finished.has(`${m.id}|${lessonId}`)).map((m) => m.name),
    })),
  };
}

function weakest(answers: { skill: Skill; point: string; correct: number }[]) {
  return [...Map.groupBy(answers, (a) => typeOf(a.skill, a.point))]
    .map(([type, list]) => ({ type, wrong: list.filter((a) => !a.correct).length, total: list.length }))
    .filter((t) => t.wrong >= 2).sort((a, b) => b.wrong - a.wrong || b.wrong / b.total - a.wrong / a.total);
}

export type Shared = { spoken?: Said[]; written?: Said[]; notes?: { title: string; body: string }[]; words?: { word: string; meaning: string }[] };
export type Said = { prompt: string; said: string; at: number };
export type MemberView = {
  id: string; name: string; username: string; joinedAt: number; share: Share[]; room: { id: string; name: string };
  lessons: { title: string; skill: Skill; level: Level; score: number | null; at: number }[];
  weak: { type: ErrorType; wrong: number; total: number }[];
  shared: Shared;
};

export async function getMember(ownerId: string, id: string, userId: string): Promise<MemberView | null> {
  const room = await owned(ownerId, id);
  const m = room && (await one<{ id: string; name: string; username: string; joinedAt: number; share: string }>(
    "SELECT u.id, u.name, u.username, m.joined_at AS joinedAt, m.share FROM class_members m JOIN users u ON u.id = m.user_id WHERE m.class_id = ? AND m.user_id = ?", [id, userId]));
  if (!room || !m) return null;
  const share = sharesOf(m.share);
  const said = async (kinds: Item["kind"][]): Promise<Said[]> =>
    (await all<{ data: string; given: string; at: number }>(`SELECT i.data, a.given, a.created_at AS at ${SEEN} AND a.user_id = ? AND json_extract(i.data, '$.kind') IN (${kinds.map((k) => `'${k}'`).join(",")})
      ORDER BY a.created_at DESC LIMIT 30`, [id, userId])).flatMap(({ data, given, at }) => {
      const { text, heard } = JSON.parse(given) as { text?: string; heard?: string[] };
      const words = text ?? heard?.[0];
      return words ? [{ prompt: promptOf(JSON.parse(data) as Item), said: words, at }] : [];
    });
  const [lessons, answers, spoken, written, notes, words] = await Promise.all([
    all<MemberView["lessons"][number]>(`SELECT l.title, l.skill, l.level, s.score, s.updated_at AS at FROM studies s JOIN lessons l ON l.id = s.lesson_id
      WHERE s.user_id = ? AND s.kind = 'lesson' AND s.status = 'done' AND s.updated_at >= ? ORDER BY s.updated_at DESC LIMIT 200`, [userId, m.joinedAt]),
    all<{ skill: Skill; point: string; correct: number }>(`SELECT i.skill, json_extract(i.data, '$.point') AS point, a.correct ${SEEN} AND a.user_id = ? AND a.correct IS NOT NULL`, [id, userId]),
    share.includes("noi") ? said(["read", "say", "speak", "talk"]) : undefined,
    share.includes("viet") ? said(["write", "compose"]) : undefined,
    share.includes("ghi-chu") ? all<{ title: string; body: string }>("SELECT title, body FROM notes WHERE user_id = ? ORDER BY updated_at DESC LIMIT 100", [userId]) : undefined,
    share.includes("tu") ? all<{ word: string; meaning: string }>("SELECT word, meaning FROM words WHERE user_id = ? ORDER BY added_at DESC LIMIT 200", [userId]) : undefined,
  ]);
  return {
    id: m.id, name: m.name, username: m.username, joinedAt: m.joinedAt, share, room: { id: room.id, name: room.name },
    lessons: lessons.map(({ title, skill, level, score, at }) => ({ title, skill, level, score, at })), weak: weakest(answers),
    shared: { spoken, written, notes: notes?.map(({ title, body }) => ({ title, body })), words: words?.map(({ word, meaning }) => ({ word, meaning })) },
  };
}

/* ---------- Người học ---------- */

export type Found = { id: string; name: string; teacher: string };

/** Xem lớp trước khi vào. Gõ sai mã nhiều lần thì phải chờ, để không ai dò mã. */
export async function findClass(userId: string, raw: string): Promise<Found | { error: string }> {
  const key = `lop:${userId}`, now = Date.now(), wait = await waitMinutes(key, WRONG_CODES, now);
  if (wait > 0) return { error: `Đã gõ sai mã nhiều lần. Bạn chờ ${wait} phút rồi thử lại.` };
  const row = await one<Found & { owner: string }>("SELECT c.id, c.name, u.name AS teacher, c.owner_id AS owner FROM classes c JOIN users u ON u.id = c.owner_id WHERE c.code = ?", [cleanCode(raw)]);
  if (!row) {
    const bump = bumpStatement(key, WAIT_MS, now);
    await run(bump.sql, bump.args);
    return { error: "Không có lớp nào mang mã này. Bạn xem lại từng chữ với giáo viên nhé." };
  }
  if (row.owner === userId) return { error: "Đây là lớp của chính bạn." };
  return { id: row.id, name: row.name, teacher: row.teacher };
}

export async function joinClass(userId: string, code: string, share: Share[]): Promise<Found | { error: string }> {
  const found = await findClass(userId, code);
  if (!("error" in found)) await run("INSERT INTO class_members (class_id, user_id, joined_at, share) VALUES (?, ?, ?, ?) ON CONFLICT(class_id, user_id) DO UPDATE SET share = excluded.share", [found.id, userId, Date.now(), JSON.stringify(share)]);
  return found;
}

export const leaveClass = (userId: string, id: string) => run("DELETE FROM class_members WHERE class_id = ? AND user_id = ?", [id, userId]);
export const setShare = (userId: string, id: string, share: Share[]) => run("UPDATE class_members SET share = ? WHERE class_id = ? AND user_id = ?", [JSON.stringify(share), id, userId]);

export type MyClass = Found & { joinedAt: number; share: Share[] };
export const myClasses = async (userId: string): Promise<MyClass[]> =>
  (await all<Found & { joinedAt: number; share: string }>(`SELECT c.id, c.name, u.name AS teacher, m.joined_at AS joinedAt, m.share FROM class_members m JOIN classes c ON c.id = m.class_id JOIN users u ON u.id = c.owner_id
    WHERE m.user_id = ? ORDER BY m.joined_at DESC`, [userId])).map(({ id, name, teacher, joinedAt, share }) => ({ id, name, teacher, joinedAt, share: sharesOf(share) }));

export type Homework = { id: string; classId: string; room: string; lessonId: string; title: string; skill: Skill; level: Level; note: string; dueOn: string | null; done: boolean; openId: string | null };

/** Bài được giao, bài chưa làm đứng trước. Bài đang ẩn thì không hiện vì không mở được. */
export const myHomework = async (userId: string): Promise<Homework[]> =>
  (await all<Omit<Homework, "done"> & { done: number }>(`SELECT a.id, c.id AS classId, c.name AS room, l.id AS lessonId, l.title, l.skill, l.level, a.note, a.due_on AS dueOn,
      EXISTS (SELECT 1 FROM studies s WHERE s.user_id = m.user_id AND s.lesson_id = l.id AND s.kind = 'lesson' AND s.status = 'done' AND s.updated_at >= m.joined_at) AS done,
      (SELECT s.id FROM studies s WHERE s.user_id = m.user_id AND s.lesson_id = l.id AND s.kind = 'lesson' AND s.status = 'open' ORDER BY s.updated_at DESC LIMIT 1) AS openId
    FROM class_members m JOIN assignments a ON a.class_id = m.class_id JOIN classes c ON c.id = a.class_id JOIN lessons l ON l.id = a.lesson_id AND l.status = 'published'
    WHERE m.user_id = ? ORDER BY done, a.due_on IS NULL, a.due_on, a.created_at`, [userId]))
    .map(({ id, classId, room, lessonId, title, skill, level, note, dueOn, done, openId }) => ({ id, classId, room, lessonId, title, skill, level, note, dueOn, done: Number(done) === 1, openId }));

/** Bài để in ra giấy. Khác trang sửa bài, ở đây in được cả bài ngữ pháp. */
export async function getSheetLesson(id: string): Promise<Lesson | null> {
  const row = await one<{ id: string; skill: Skill; level: Level; topic: Lesson["topic"]; title: string; hook: string; data: string }>("SELECT id, skill, level, topic, title, hook, data FROM lessons WHERE id = ?", [id]);
  if (!row) return null;
  const items = await all<{ data: string }>("SELECT data FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", [id]);
  const { tip, audio, passage } = JSON.parse(row.data) as Pick<Lesson, "tip" | "audio" | "passage">;
  return { id: row.id, skill: row.skill, level: row.level, topic: row.topic, title: row.title, hook: row.hook, tip, audio, passage, items: items.map((i) => JSON.parse(i.data) as Item) };
}
