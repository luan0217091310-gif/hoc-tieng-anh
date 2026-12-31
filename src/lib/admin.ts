import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import type { Item, Lesson, Level, Part, Skill, TestSet, Topic } from "@content/types.ts";
import { aiDraft } from "./ai.ts";
import { currentUser, resetPassword, type User } from "./auth.ts";
import { lessonSchema, type LessonInput } from "./content-schema.ts";
import { all, batch, one, run } from "./db.ts";
import { SKILL_NAME, TOPIC_NAME } from "./labels.ts";

export type Status = "draft" | "published" | "hidden";
export const isStatus = (s: unknown): s is Status => s === "draft" || s === "published" || s === "hidden";

export async function requireAdmin(): Promise<User> {
  const user = (await currentUser()) ?? redirect("/dang-nhap");
  if (user.role !== "admin") redirect("/hom-nay");
  return user;
}

export type AdminLesson = { id: string; skill: Skill; level: Level; topic: Topic; title: string; status: Status; source: string; part: Part | null; set: TestSet | null; items: number };

export const listLessons = async (): Promise<AdminLesson[]> =>
  (await all<AdminLesson>(`SELECT l.id, l.skill, l.level, l.topic, l.title, l.status, l.source, l.part, l.test_set AS "set",
    (SELECT COUNT(*) FROM items i WHERE i.lesson_id = l.id AND i.status = 'published') AS items FROM lessons l WHERE l.id NOT LIKE 'np-%' AND l.id NOT LIKE 'sl-%' ORDER BY l.position DESC`))
    .map(({ id, skill, level, topic, title, status, source, part, set, items }) => ({ id, skill, level, topic, title, status, source, part, set, items }));

type Row = { id: string; skill: Skill; level: Level; topic: Topic; title: string; hook: string; data: string; status: Status; source: string; part: Part | null; test_set: TestSet | null };

export async function getLesson(id: string): Promise<{ lesson: Lesson; status: Status; source: string } | null> {
  if (id.startsWith("np-") || id.startsWith("sl-")) return null;
  const row = await one<Row>("SELECT * FROM lessons WHERE id = ?", [id]);
  if (!row) return null;
  const items = await all<{ id: string; data: string }>("SELECT id, data FROM items WHERE lesson_id = ? AND status = 'published' ORDER BY position", [id]);
  const { tip, audio, passage } = JSON.parse(row.data) as Pick<Lesson, "tip" | "audio" | "passage">;
  return {
    status: row.status, source: row.source,
    lesson: {
      id: row.id, skill: row.skill, level: row.level, topic: row.topic, title: row.title, hook: row.hook, tip, audio, passage,
      ...(row.part ? { part: row.part } : {}), ...(row.test_set ? { set: row.test_set } : {}),
      items: items.map((i) => ({ ...(JSON.parse(i.data) as Item), id: i.id })),
    },
  };
}

/** Lưu bài. Câu cũ giữ nguyên mã dù đổi thứ tự; câu bị bỏ chỉ ẩn đi để giữ lịch sử và phần ôn lại của người học. */
export async function saveLesson(id: string | null, input: LessonInput): Promise<string> {
  if (id?.startsWith("np-") || id?.startsWith("sl-")) throw new Error("Bài học có khuôn riêng, không sửa ở đây.");
  const isNew = id === null;
  const lessonId = id ?? `them-${randomUUID().slice(0, 8)}`;
  const data = JSON.stringify({ tip: input.tip, audio: input.audio?.length ? input.audio : undefined, passage: input.passage });
  const old = isNew ? [] : await all<{ id: string }>("SELECT id FROM items WHERE lesson_id = ? ORDER BY position", [lessonId]);
  const existing = new Set(old.map((r) => r.id));
  const used = new Set<string>();
  const nextId = () => {
    let candidate = `${lessonId}-${randomUUID().slice(0, 8)}`;
    while (existing.has(candidate) || used.has(candidate)) candidate = `${lessonId}-${randomUUID().slice(0, 8)}`;
    return candidate;
  };
  const statements: Parameters<typeof batch>[0] = [isNew
    ? { sql: "INSERT INTO lessons (id, skill, level, topic, title, hook, data, position, status, source, part, test_set) VALUES (?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM lessons), 'draft', 'added', ?, ?)",
        args: [lessonId, input.skill, input.level, input.topic, input.title, input.hook, data, input.part ?? null, input.part ? "luyen" : null] }
    : { sql: "UPDATE lessons SET skill = ?, level = ?, topic = ?, title = ?, hook = ?, data = ?, source = CASE source WHEN 'built-in' THEN 'edited' ELSE source END WHERE id = ?",
        args: [input.skill, input.level, input.topic, input.title, input.hook, data, lessonId] }];
  input.items.forEach((item, i) => {
    const { id: rawId, ...itemData } = item;
    const itemId = !isNew && rawId && existing.has(rawId) && !used.has(rawId) ? rawId : nextId();
    used.add(itemId);
    statements.push({
      sql: `INSERT INTO items (id, lesson_id, skill, level, data, position, status, source) VALUES (?, ?, ?, ?, ?, ?, 'published', 'edited')
        ON CONFLICT(id) DO UPDATE SET skill = excluded.skill, level = excluded.level, data = excluded.data, position = excluded.position, status = 'published', source = 'edited'`,
      args: [itemId, lessonId, input.skill, input.level, JSON.stringify(itemData), i],
    });
  });
  for (const { id: gone } of old) {
    if (!used.has(gone)) statements.push({ sql: "UPDATE items SET status = 'hidden', source = 'edited' WHERE id = ?", args: [gone] });
  }
  await batch(statements);
  return lessonId;
}

export const setStatus = (id: string, status: Status) => run("UPDATE lessons SET status = ? WHERE id = ? AND id NOT LIKE 'np-%' AND id NOT LIKE 'sl-%'", [status, id]);

/** Chỉ xóa hẳn được bài nháp do người quản lý thêm và chưa ai học. */
export const deleteDraft = (id: string) =>
  run("DELETE FROM lessons WHERE id = ? AND status = 'draft' AND source = 'added' AND NOT EXISTS (SELECT 1 FROM studies WHERE lesson_id = ? AND kind = 'lesson')", [id, id]);

const PARTS_FOR: Record<Skill, string> = {
  nghe: `a dialogue in "audio" (4 to 7 lines), then 3 "choice" items about it and 2 "dictation" items`,
  doc: `a "passage" (90 to 180 words), then 4 "choice" items about it`,
  noi: `2 "read" items, 2 "say" items and 1 "speak" item`,
  viet: `2 "write" items, 1 "order" item and 1 "compose" item`,
  tu: `3 "choice" items, 2 "write" items and 1 "order" item`,
};

export async function draftWithAi(userId: string, skill: Skill, level: Level, topic: Topic, wish: string): Promise<string> {
  const row = await one<{ id: string }>("SELECT id FROM lessons WHERE skill = ? AND level = ? AND part IS NULL AND source = 'built-in' ORDER BY position LIMIT 1", [skill, level]);
  const sample = await getLesson(row!.id);
  const example = { ...sample!.lesson, items: sample!.lesson.items.map(({ id: _, ...item }) => item) };
  const lesson = await aiDraft(userId, lessonSchema, `Write one new lesson. Skill: ${skill} (${SKILL_NAME[skill]}). Level: ${level}. Topic: ${topic} (${TOPIC_NAME[topic]}).
It must contain ${PARTS_FOR[skill]}. The "hook" is one short English sentence with exactly one ___ blank.
Wish of the manager: ${wish || "(none)"}`, JSON.stringify(example));
  return saveLesson(null, { ...lesson, skill, level, topic, part: undefined });
}

export type AdminUser = { id: string; username: string; name: string; role: "learner" | "admin"; createdAt: number; lastAt: number | null; lessons: number };

export const listUsers = async (): Promise<AdminUser[]> =>
  (await all<AdminUser>(`SELECT u.id, u.username, u.name, u.role, u.created_at AS createdAt,
    (SELECT MAX(updated_at) FROM studies s WHERE s.user_id = u.id) AS lastAt,
    (SELECT COUNT(*) FROM studies s WHERE s.user_id = u.id AND s.status = 'done' AND s.kind = 'lesson') AS lessons FROM users u ORDER BY u.created_at`))
    .map(({ id, username, name, role, createdAt, lastAt, lessons }) => ({ id, username, name, role, createdAt, lastAt, lessons }));

/** Luôn còn ít nhất một người quản lý. */
export const setRole = (id: string, role: "learner" | "admin") =>
  run("UPDATE users SET role = ? WHERE id = ? AND (? = 'admin' OR (SELECT COUNT(*) FROM users WHERE role = 'admin' AND id <> ?) > 0)", [role, id, role, id]);

export async function giveTemporaryPassword(id: string): Promise<string> {
  const password = randomBytes(6).toString("base64url");
  await resetPassword(id, password);
  return password;
}
