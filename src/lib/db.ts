import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { createClient, type Client, type InStatement, type Row } from "@libsql/client";
import { lessons, placement } from "@content/index.ts";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { clinicReviewLessons } from "@content/sua-loi.ts";
import type { Lesson, PlacementItem } from "@content/types.ts";

/*
 * Chạy trên máy: tệp data/hoc-tieng-anh.db. Đưa lên mạng: đặt DATABASE_URL và DATABASE_TOKEN của Turso.
 * Mỗi phần tử của MIGRATIONS chạy đúng một lần. Đã phát hành thì chỉ thêm vào cuối, không sửa.
 */
const MIGRATIONS = [
  `
  CREATE TABLE users (
    id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, name TEXT NOT NULL, password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'learner', created_at INTEGER NOT NULL
  );
  CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
  CREATE TABLE login_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, reset_at INTEGER NOT NULL);
  CREATE TABLE profiles (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    goal TEXT NOT NULL, toeic INTEGER, topics TEXT NOT NULL DEFAULT '[]', skipped TEXT NOT NULL DEFAULT '[]'
  );
  CREATE TABLE abilities (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, skill TEXT NOT NULL, value REAL NOT NULL, updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, skill)
  );
  CREATE TABLE lessons (
    id TEXT PRIMARY KEY, skill TEXT NOT NULL, level TEXT NOT NULL, topic TEXT NOT NULL, title TEXT NOT NULL, hook TEXT NOT NULL,
    data TEXT NOT NULL, position INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'published', source TEXT NOT NULL DEFAULT 'built-in'
  );
  CREATE TABLE items (
    id TEXT PRIMARY KEY, lesson_id TEXT REFERENCES lessons(id) ON DELETE CASCADE, skill TEXT NOT NULL, level TEXT NOT NULL,
    data TEXT NOT NULL, position INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'published', source TEXT NOT NULL DEFAULT 'built-in'
  );
  CREATE INDEX items_by_lesson ON items(lesson_id, position);
  CREATE TABLE studies (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL, skill TEXT, lesson_id TEXT REFERENCES lessons(id) ON DELETE CASCADE,
    queue TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'open',
    before REAL, score REAL, started_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
  );
  CREATE INDEX studies_by_user ON studies(user_id, status, updated_at);
  CREATE TABLE answers (
    study_id TEXT NOT NULL REFERENCES studies(id) ON DELETE CASCADE, position INTEGER NOT NULL, user_id TEXT NOT NULL,
    item_id TEXT NOT NULL, given TEXT NOT NULL, correct INTEGER, first INTEGER NOT NULL, created_at INTEGER NOT NULL,
    PRIMARY KEY (study_id, position)
  );
  CREATE INDEX answers_by_user ON answers(user_id, created_at);
  CREATE TABLE reviews (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, item_id TEXT NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    box INTEGER NOT NULL, due_on TEXT NOT NULL, PRIMARY KEY (user_id, item_id)
  );
  CREATE INDEX reviews_due ON reviews(user_id, due_on);
  `,
  `
  ALTER TABLE lessons ADD COLUMN part TEXT;
  ALTER TABLE lessons ADD COLUMN test_set TEXT;
  ALTER TABLE studies ADD COLUMN data TEXT;
  CREATE TABLE words (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, word TEXT NOT NULL, meaning TEXT NOT NULL,
    example TEXT NOT NULL DEFAULT '', translation TEXT NOT NULL DEFAULT '', box INTEGER NOT NULL DEFAULT 0,
    due_on TEXT, added_at INTEGER NOT NULL, PRIMARY KEY (user_id, word)
  );
  CREATE INDEX words_due ON words(user_id, due_on);
  CREATE TABLE ai_usage (user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL, count INTEGER NOT NULL, PRIMARY KEY (user_id, day));
  UPDATE users SET role = 'admin' WHERE id = (SELECT id FROM users ORDER BY created_at LIMIT 1) AND NOT EXISTS (SELECT 1 FROM users WHERE role = 'admin');
  `,
  `
  CREATE TABLE ai_site_usage (day TEXT PRIMARY KEY, count INTEGER NOT NULL);
  CREATE TABLE ai_calls (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL,
    kind TEXT NOT NULL, model TEXT NOT NULL,
    input_tokens INTEGER NOT NULL DEFAULT 0, output_tokens INTEGER NOT NULL DEFAULT 0,
    cache_read_tokens INTEGER NOT NULL DEFAULT 0, cache_creation_tokens INTEGER NOT NULL DEFAULT 0,
    ok INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL
  );
  CREATE INDEX ai_calls_by_day ON ai_calls(day, created_at);
  CREATE INDEX ai_calls_by_user_day ON ai_calls(user_id, day);
  `,
  `
  ALTER TABLE words ADD COLUMN seen INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE words ADD COLUMN hits INTEGER NOT NULL DEFAULT 0;
  CREATE TABLE IF NOT EXISTS word_days (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, day TEXT NOT NULL,
    seen INTEGER NOT NULL DEFAULT 0, hits INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day)
  );
  CREATE TABLE IF NOT EXISTS word_rounds (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, set_id TEXT NOT NULL, part INTEGER NOT NULL, play TEXT NOT NULL,
    seed TEXT NOT NULL, ids TEXT NOT NULL, done TEXT NOT NULL DEFAULT '{}', updated_at INTEGER NOT NULL
  );
  `,
  `
  CREATE TABLE IF NOT EXISTS custom_sets (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    words TEXT NOT NULL DEFAULT '[]',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS custom_sets_by_user ON custom_sets(user_id, updated_at DESC);
  `,
  `
  CREATE TABLE IF NOT EXISTS practice (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, set_id TEXT NOT NULL, mode TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0, lines TEXT NOT NULL DEFAULT '[]', updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, set_id, mode)
  );
  `,
  `
  CREATE TABLE IF NOT EXISTS notes (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_kind TEXT NOT NULL CHECK (target_kind IN ('chung', 'bai', 'tu')),
    target_id TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS notes_by_user ON notes(user_id, updated_at DESC);
  `,
  `
  CREATE TABLE IF NOT EXISTS story_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL, saved INTEGER NOT NULL DEFAULT 0, paragraph INTEGER, answers TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY (user_id, slug)
  );
  `,
  `
  CREATE TABLE IF NOT EXISTS podcast_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL, seconds REAL NOT NULL DEFAULT 0, answers TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY(user_id, slug)
  );
  `,
  `
  CREATE TABLE IF NOT EXISTS video_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL, seconds REAL NOT NULL DEFAULT 0, answers TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY(user_id, slug)
  );
  `,
  `
  ALTER TABLE studies ADD COLUMN focus TEXT;
  `,
  `
  CREATE TABLE IF NOT EXISTS word_sentences (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    word TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL,
    PRIMARY KEY (user_id, word)
  );
  `,
  `
  CREATE TABLE IF NOT EXISTS step_writing (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson TEXT NOT NULL, step INTEGER NOT NULL, texts TEXT NOT NULL, at INTEGER NOT NULL, done_at INTEGER,
    PRIMARY KEY (user_id, lesson)
  );
  CREATE TABLE IF NOT EXISTS diary (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    prompt TEXT NOT NULL, lines TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS diary_by_user ON diary(user_id, created_at DESC);
  `,
  `
  CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
    owner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS class_members (
    class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at INTEGER NOT NULL, share TEXT NOT NULL DEFAULT '[]', PRIMARY KEY (class_id, user_id)
  );
  CREATE INDEX IF NOT EXISTS class_members_by_user ON class_members(user_id);
  CREATE TABLE IF NOT EXISTS assignments (
    id TEXT PRIMARY KEY, class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    note TEXT NOT NULL DEFAULT '', due_on TEXT, created_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS assignments_by_class ON assignments(class_id, created_at DESC);
  `,
  `
  CREATE TABLE IF NOT EXISTS scene_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL, seconds REAL NOT NULL DEFAULT 0, answers TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY(user_id, slug)
  );
  `,
];

const meta = (sql: string, args: (string | number | null)[] = []): InStatement => ({ sql, args });

async function migrate(db: Client) {
  await db.execute("CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
  const version = async () => Number((await db.execute("SELECT value FROM meta WHERE key = 'schema'")).rows[0]?.value ?? 0);
  for (let v = await version(); v < MIGRATIONS.length; v++) {
    const statements = MIGRATIONS[v].split(";").map((s) => s.trim()).filter(Boolean);
    try {
      await db.batch([...statements, meta("INSERT OR REPLACE INTO meta VALUES ('schema', ?)", [String(v + 1)])], "write");
    } catch (error) {
      // Hai tiến trình cùng khởi động: tiến trình kia đã chạy xong bước này thì đi tiếp.
      if ((await version()) <= v) throw error;
    }
  }
}

/** Tính mã cố định cho các câu trong một bài. Câu có `id` giữ nguyên; câu chưa có `id` đánh số theo thứ tự, bỏ qua mã đã dùng. */
export function lessonItemIds(lessonId: string, items: readonly { id?: string }[]): string[] {
  const used = new Set<string>();
  for (const item of items) {
    if (!item.id) continue;
    if (used.has(item.id)) throw new Error(`Trùng mã câu trong bài ${lessonId}: ${item.id}`);
    used.add(item.id);
  }
  let n = 1;
  return items.map((item) => {
    if (item.id) return item.id;
    while (used.has(`${lessonId}-${n}`)) n++;
    const id = `${lessonId}-${n++}`;
    used.add(id);
    return id;
  });
}

/** Tính mã cố định cho các câu xếp trình độ. */
export function placementItemIds(items: readonly { id?: string; skill: string; level: string }[]): string[] {
  const used = new Set<string>();
  for (const item of items) {
    if (!item.id) continue;
    if (used.has(item.id)) throw new Error(`Trùng mã câu xếp trình độ: ${item.id}`);
    used.add(item.id);
  }
  const counter = new Map<string, number>();
  return items.map((item) => {
    if (item.id) return item.id;
    const key = `${item.skill}-${item.level.toLowerCase()}`;
    let n = (counter.get(key) ?? 0) + 1;
    while (used.has(`xep-${key}-${n}`)) n++;
    counter.set(key, n);
    const id = `xep-${key}-${n}`;
    used.add(id);
    return id;
  });
}

const SEED_CHUNK = 500;

/** Đưa bài soạn sẵn vào cơ sở dữ liệu khi nội dung đổi. Bài đã sửa ở trang quản lý (source khác) thì giữ nguyên. */
export async function seedContent(db: Client, source: { lessons: readonly Lesson[]; placement: readonly PlacementItem[] } = { lessons, placement }) {
  const hash = createHash("sha1").update(JSON.stringify([source.lessons, source.placement])).digest("hex");
  const row = (await db.execute("SELECT value FROM meta WHERE key = 'content'")).rows[0];
  if (row?.value === hash) return;

  const editedLessons = new Set((await db.execute("SELECT id FROM lessons WHERE source <> 'built-in'")).rows.map((r) => String(r.id)));
  const lessonSql = `INSERT INTO lessons (id, skill, level, topic, title, hook, data, position, part, test_set) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET skill = excluded.skill, level = excluded.level, topic = excluded.topic, title = excluded.title,
      hook = excluded.hook, data = excluded.data, position = excluded.position, part = excluded.part, test_set = excluded.test_set WHERE lessons.source = 'built-in'`;
  const itemSql = `INSERT INTO items (id, lesson_id, skill, level, data, position) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET lesson_id = excluded.lesson_id, skill = excluded.skill, level = excluded.level, data = excluded.data, position = excluded.position, status = 'published'
      WHERE items.source = 'built-in'`;

  const statements: InStatement[] = [];
  const seenIds = new Set<string>();
  const register = (id: string) => {
    if (seenIds.has(id)) throw new Error(`Trùng mã câu: ${id}`);
    seenIds.add(id);
    return id;
  };

  source.lessons.forEach(({ items, ...l }, position) => {
    const data = JSON.stringify({ tip: l.tip, audio: l.audio, passage: l.passage });
    statements.push(meta(lessonSql, [l.id, l.skill, l.level, l.topic, l.title, l.hook, data, position, l.part ?? null, l.set ?? null]));
    const ids = lessonItemIds(l.id, items);
    ids.forEach((itemId, i) => {
      register(itemId);
      if (editedLessons.has(l.id)) return;
      const { id: _, ...itemData } = items[i];
      statements.push({ sql: itemSql, args: [itemId, l.id, l.skill, l.level, JSON.stringify(itemData), i] });
    });
  });

  const placementIds = placementItemIds(source.placement);
  const counter = new Map<string, number>();
  source.placement.forEach(({ skill, level, id: _, ...itemData }, i) => {
    const itemId = register(placementIds[i]);
    const n = (counter.get(skill + level) ?? 0) + 1;
    counter.set(skill + level, n);
    statements.push({ sql: itemSql, args: [itemId, null, skill, level, JSON.stringify(itemData), n] });
  });

  const currentBuiltIn = (await db.execute("SELECT id FROM items WHERE source = 'built-in' AND status = 'published'")).rows;
  for (const r of currentBuiltIn) {
    const oldId = String(r.id);
    if (!seenIds.has(oldId)) statements.push(meta("UPDATE items SET status = 'hidden' WHERE id = ? AND source = 'built-in'", [oldId]));
  }

  // Gửi từng phần: cả kho bài trong một lượt thì quá nặng khi cơ sở dữ liệu ở trên mạng. Dấu nội dung ghi sau cùng, đứt giữa chừng thì lần mở sau nạp lại.
  statements.push(meta("INSERT OR REPLACE INTO meta VALUES ('content', ?)", [hash]));
  for (let i = 0; i < statements.length; i += SEED_CHUNK) await db.batch(statements.slice(i, i + SEED_CHUNK), "write");
}

async function seed(db: Client) {
  await seedContent(db, { lessons: [...lessons, ...grammarLessons, ...clinicReviewLessons], placement });
}

async function open(): Promise<Client> {
  // Turso tạo qua Vercel thì tự đặt hai biến TURSO_*.
  const url = process.env.DATABASE_URL ?? process.env.TURSO_DATABASE_URL ?? "file:./data/hoc-tieng-anh.db";
  if (url === "file:./data/hoc-tieng-anh.db") mkdirSync("data", { recursive: true });
  const db = createClient({ url, authToken: process.env.DATABASE_TOKEN ?? process.env.TURSO_AUTH_TOKEN, timeout: 5000 });
  if (url.startsWith("file:")) await db.execute("PRAGMA journal_mode = WAL");
  await migrate(db);
  await seed(db);
  return db;
}

const store = globalThis as typeof globalThis & { __db?: Promise<Client> };

export function getDb(): Promise<Client> {
  store.__db ??= open().catch((error) => {
    store.__db = undefined;
    throw error;
  });
  return store.__db;
}

type Args = (string | number | null)[];

export const all = async <T,>(sql: string, args: Args = []) => (await (await getDb()).execute({ sql, args })).rows as unknown as (Row & T)[];
export const one = async <T,>(sql: string, args: Args = []) => (await all<T>(sql, args))[0] as (Row & T) | undefined;
export const run = async (sql: string, args: Args = []) => (await (await getDb()).execute({ sql, args })).rowsAffected;
export const batch = async (statements: { sql: string; args: Args }[]) => (await getDb()).batch(statements, "write");
