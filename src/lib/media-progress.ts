import "server-only";
import { all, one, run } from "@/lib/db.ts";
import { mixed } from "@/lib/grade.ts";

/** Đáp án đúng viết trước, sau đó hai đáp án sai và lời giải thích. */
export type MediaQuestion = [question: string, answer: string, second: string, third: string, why: string];
type Row = { slug: string; seconds: number; answers: string };

/** Chỗ đang nghe dở và mấy câu hỏi cuối bài, dùng chung cho podcast, video và Nghe như ngoài đời. Đáp án chỉ rời máy chủ sau khi người học trả lời. */
export function mediaProgress(table: "podcast_progress" | "video_progress" | "scene_progress", prefix: string, find: (slug: string) => { questions: MediaQuestion[]; seconds: number } | undefined) {
  const order = (slug: string, i: number) => mixed(3, `${prefix}${slug}/${i}`);
  const results = (slug: string, json = "[]") => (JSON.parse(json) as number[]).map((picked, i) => ({ picked, right: order(slug, i).indexOf(0), why: find(slug)!.questions[i][4] }));

  return {
    results,
    progress: (user: string) => all<Row>(`SELECT slug, seconds, answers FROM ${table} WHERE user_id=?`, [user]),
    questions: (slug: string) => find(slug)!.questions.map(([ask, ...options], i) => ({ ask, options: order(slug, i).map((n) => options[n]) })),
    async remember(user: string, slug: string, seconds: number) {
      const found = find(slug);
      if (!found || !Number.isFinite(seconds) || seconds < 0 || seconds > found.seconds + 1) return false;
      await run(`INSERT INTO ${table}(user_id,slug,seconds) VALUES(?,?,?) ON CONFLICT(user_id,slug) DO UPDATE SET seconds=excluded.seconds`, [user, slug, seconds]);
      return true;
    },
    async grade(user: string, slug: string, i: number, picked: number) {
      const found = find(slug);
      if (!found || !Number.isInteger(i) || !found.questions[i] || ![0, 1, 2].includes(picked)) throw new Error("Lựa chọn không hợp lệ.");
      await run(`INSERT OR IGNORE INTO ${table}(user_id,slug) VALUES (?,?)`, [user, slug]);
      await run(`UPDATE ${table} SET answers=json_insert(answers, '$[#]', ?) WHERE user_id=? AND slug=? AND json_array_length(answers)=?`, [picked, user, slug, i]);
      const row = await one<Row>(`SELECT answers FROM ${table} WHERE user_id=? AND slug=?`, [user, slug]);
      return results(slug, row!.answers);
    },
    redo: (user: string, slug: string) => run(`UPDATE ${table} SET answers='[]' WHERE user_id=? AND slug=?`, [user, slug]),
  };
}

export type QuizQuestion = { ask: string; options: string[] };
export type QuizResult = { picked: number; right: number; why: string };
