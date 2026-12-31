import "server-only";
import { all, one, run } from "./db.ts";
import { normalize } from "./grade.ts";
import { countWords, findMistakes, usesWord, type Review } from "./rules.ts";
import { card, READY_BOX, type Card, type Row } from "./vocab.ts";

/* Từ đã nhớ vài lần thì mời đặt một câu của chính mình. Mỗi từ giữ một câu, sửa thì ghi đè. */

export const ROUND = 5;
export const MAX_SENTENCE = 300;

const READY = `FROM words w WHERE w.user_id = ? AND (w.box >= ${READY_BOX} OR w.due_on IS NULL)
  AND NOT EXISTS (SELECT 1 FROM word_sentences s WHERE s.user_id = w.user_id AND s.word = w.word)`;

/** Những từ đã quen mà chưa có câu nào, từ nhớ lâu nhất đứng trước. Thứ tự cố định để vào lại vẫn gặp đúng từ đó. */
export const wordsToUse = async (userId: string, limit = ROUND): Promise<Card[]> =>
  (await all<Row>(`SELECT w.* ${READY} ORDER BY w.due_on IS NOT NULL, w.box DESC, w.added_at, w.word LIMIT ?`, [userId, limit])).map(card);
export const countToUse = async (userId: string) => (await one<{ n: number }>(`SELECT COUNT(*) AS n ${READY}`, [userId]))!.n;

export const wordCard = async (userId: string, word: string): Promise<Card | null> => {
  const row = await one<Row>("SELECT * FROM words WHERE user_id = ? AND word = ?", [userId, word]);
  return row ? card(row) : null;
};

export type Sentence = { word: string; meaning: string | null; text: string; at: number };
export const listSentences = (userId: string) =>
  all<Sentence>("SELECT s.word, s.text, s.at, w.meaning FROM word_sentences s LEFT JOIN words w ON w.user_id = s.user_id AND w.word = s.word WHERE s.user_id = ? ORDER BY s.at DESC", [userId]);
export const sentenceOf = async (userId: string, word: string) =>
  (await one<{ text: string }>("SELECT text FROM word_sentences WHERE user_id = ? AND word = ?", [userId, word]))?.text ?? null;
export const removeSentence = (userId: string, word: string) => run("DELETE FROM word_sentences WHERE user_id = ? AND word = ?", [userId, word]);

/** Dò câu theo quy tắc. Lần dò đầu chỉ gợi ý, cách sửa (`fix`) mở ra sau khi lưu. */
export function checkSentence(target: Pick<Card, "word" | "example">, text: string, saved = false): Review {
  const used = usesWord(text, target.word), words = countWords(text);
  const notes = findMistakes(text).map(({ fix, ...note }) => (saved && fix ? { ...note, fix } : note));
  if (target.example && normalize(text) === normalize(target.example.replaceAll("*", "")))
    notes.push({ quote: text.trim(), hint: "Câu này giống hệt câu ví dụ. Thử đổi thành chuyện của chính bạn." });
  return {
    by: "quy-tac", notes, words,
    points: [
      used ? { text: `Dùng “${target.word}”`, ok: true } : { text: `Dùng “${target.word}”`, ok: false, maybe: true },
      ...(words < 4 ? [{ text: "Câu đủ ý, từ 4 chữ trở lên", ok: false }] : []),
    ],
  };
}

export const saveSentence = (userId: string, word: string, text: string) =>
  run("INSERT INTO word_sentences (user_id, word, text, at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, word) DO UPDATE SET text = excluded.text, at = excluded.at", [userId, word, text.trim().replace(/\s+/g, " "), Date.now()]);
