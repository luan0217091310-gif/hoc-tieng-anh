import "server-only";
import { scenes } from "@content/ngoai-doi.ts";
import { episodes } from "@content/podcast/index.ts";
import { stories } from "@content/truyen/index.ts";
import { VIDEOS } from "@content/video.ts";
import { all, one } from "./db.ts";
import { getFinished } from "./study.ts";

export type Merit = { id: string; text: string };

/** Những việc người học đã làm được, đếm từ dữ liệu thật. Việc nào chưa có thì không nhắc tới. */
export async function getMerits(userId: string): Promise<Merit[]> {
  const finishedMedia = async (table: string, need: Map<string, number>) =>
    (await all<{ slug: string; n: number }>(`SELECT slug, json_array_length(answers) n FROM ${table} WHERE user_id = ?`, [userId])).filter((r) => r.n >= (need.get(r.slug) ?? Infinity)).length;
  const questions = (list: { slug: string; questions: unknown[] }[]) => new Map(list.map((x) => [x.slug, x.questions.length]));
  const [finished, words, days, read, heard, seen, out] = await Promise.all([
    getFinished(userId),
    one<{ learned: number; saved: number }>("SELECT COALESCE(SUM(due_on IS NULL), 0) learned, COUNT(*) saved FROM words WHERE user_id = ?", [userId]),
    one<{ n: number }>("SELECT COUNT(*) n FROM (SELECT date(created_at / 1000 + 25200, 'unixepoch') day FROM answers WHERE user_id = ? UNION SELECT day FROM word_days WHERE user_id = ?)", [userId, userId]),
    finishedMedia("story_progress", questions(stories)), finishedMedia("podcast_progress", questions(episodes)), finishedMedia("video_progress", questions(VIDEOS)), finishedMedia("scene_progress", questions(scenes)),
  ]);
  const lessons = new Set(finished.map((f) => f.lessonId)).size;
  const list: [string, number, string][] = [
    ["bai", lessons, `học xong ${lessons} bài`],
    ["thuoc", words?.learned ?? 0, `thuộc ${words?.learned} từ tiếng Anh`],
    ["tu", words?.saved ?? 0, `làm quen ${words?.saved} từ tiếng Anh`],
    ["truyen", read, `đọc xong ${read} truyện`],
    ["podcast", heard, `nghe xong ${heard} tập podcast`],
    ["video", seen, `xem hiểu ${seen} video`],
    ["ngoai-doi", out, `nghe hiểu ${out} cảnh ngoài đời`],
    ["ngay", days?.n ?? 0, `ngồi vào bàn học ${days?.n} ngày`],
  ];
  return list.filter(([, n]) => n > 0).map(([id, , text]) => ({ id, text }));
}
