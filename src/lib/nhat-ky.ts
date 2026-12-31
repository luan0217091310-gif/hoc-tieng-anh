import "server-only";
import { diaryPrompt, diaryPrompts } from "@content/nhat-ky.ts";
import { all, one, run } from "./db.ts";
import { countWords, findMistakes, type Review } from "./rules.ts";

/* Nhật ký ba câu. Mỗi trang một gợi ý, chỉ chủ tài khoản đọc được. Không đếm ngày, không nhắc ngày bỏ trống. */
export type Lines = [string, string, string];
export type DiaryPage = { id: string; prompt: string; lines: Lines; done: boolean; created: number; at: number };
type Row = { id: string; prompt: string; lines: string; done: number; created_at: number; at: number };
const page = (r: Row): DiaryPage => ({ id: r.id, prompt: r.prompt, lines: JSON.parse(r.lines) as Lines, done: r.done === 1, created: r.created_at, at: r.at });
const written = (lines: Lines) => lines.some((l) => l.trim());

/** Trang đang viết dở đứng trước, rồi tới trang mới nhất. */
export const listDiary = async (userId: string, limit: number): Promise<DiaryPage[]> =>
  (await all<Row>("SELECT * FROM diary WHERE user_id = ? ORDER BY done, created_at DESC, id LIMIT ?", [userId, limit])).map(page);
export const countDiary = async (userId: string) => (await one<{ n: number }>("SELECT COUNT(*) AS n FROM diary WHERE user_id = ?", [userId]))!.n;
export const diaryPage = async (userId: string, id: string): Promise<DiaryPage | null> => {
  const row = await one<Row>("SELECT * FROM diary WHERE user_id = ? AND id = ?", [userId, id]);
  return row ? page(row) : null;
};
export const openDraft = async (userId: string): Promise<DiaryPage | null> => {
  const row = await one<Row>("SELECT * FROM diary WHERE user_id = ? AND done = 0 ORDER BY at DESC LIMIT 1", [userId]);
  return row ? page(row) : null;
};

/** `keep` là cất vào sổ. Trang đã cất vẫn sửa được. Trả về null khi mã trang này không phải của người đang viết. */
export async function saveDiary(userId: string, { id, prompt, lines }: Pick<DiaryPage, "id" | "prompt" | "lines">, keep = false): Promise<number | null> {
  const at = Date.now();
  // Bản nháp bị xóa trắng thì bỏ hẳn. Trang đã cất thì giữ chữ cũ, muốn bỏ phải bấm Xóa trong sổ.
  if (!written(lines)) { await run("DELETE FROM diary WHERE user_id = ? AND id = ? AND done = 0", [userId, id]); return at; }
  const changed = await run(`INSERT INTO diary (id, user_id, prompt, lines, done, created_at, at) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET prompt = excluded.prompt, lines = excluded.lines, done = MAX(done, excluded.done), at = excluded.at WHERE diary.user_id = excluded.user_id`,
  [id, userId, prompt, JSON.stringify(lines), keep ? 1 : 0, at, at]);
  return changed ? at : null;
}
export const removeDiary = (userId: string, id: string) => run("DELETE FROM diary WHERE user_id = ? AND id = ?", [userId, id]);

/** Gợi ý ít dùng nhất đứng trước, nên viết hết một vòng mới gặp lại. */
export async function promptOrder(userId: string): Promise<string[]> {
  const used = new Map((await all<{ prompt: string; n: number }>("SELECT prompt, COUNT(*) AS n FROM diary WHERE user_id = ? GROUP BY prompt", [userId])).map((r) => [r.prompt, r.n]));
  return diaryPrompts.map((p) => p.id).sort((a, b) => (used.get(a) ?? 0) - (used.get(b) ?? 0));
}

/** Chỉ chỉ ra chỗ nên xem lại, không đưa cách sửa: đây là sổ của người học. */
export function checkDiary(lines: Lines): Review {
  return { by: "quy-tac", points: [], words: countWords(lines.join(" ")), notes: lines.flatMap((l) => findMistakes(l)).slice(0, 8).map(({ quote, hint }) => ({ quote, hint })) };
}
export { diaryPrompt };
