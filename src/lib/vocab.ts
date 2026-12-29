import "server-only";
import { decks, type Deck } from "@content/bo-tu.ts";
import { all, batch, one, run } from "./db.ts";
import { nextReview } from "./engine.ts";
import { dayInVietnam, inDays } from "./study.ts";
import { ipa, lookup } from "./words.ts";

export type Card = { word: string; meaning: string; example: string; translation: string; ipa: string | null };
export type SavedWord = Card & { box: number; dueOn: string | null };
type Row = { word: string; meaning: string; example: string; translation: string; box: number; due_on: string | null };

const SESSION = 15;
const card = (r: Row): SavedWord => ({
  word: r.word, meaning: r.meaning, example: r.example, translation: r.translation, box: r.box, dueOn: r.due_on, ipa: r.word.includes(" ") ? null : ipa(r.word),
});

export const listWords = async (userId: string): Promise<SavedWord[]> =>
  (await all<Row>("SELECT * FROM words WHERE user_id = ? ORDER BY due_on IS NULL, due_on, added_at DESC", [userId])).map(card);

export const dueCards = async (userId: string): Promise<Card[]> =>
  (await all<Row>("SELECT * FROM words WHERE user_id = ? AND due_on <= ? ORDER BY due_on, box, added_at LIMIT ?", [userId, dayInVietnam(), SESSION])).map(card);

const INSERT = `INSERT INTO words (user_id, word, meaning, example, translation, due_on, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(user_id, word) DO UPDATE SET due_on = COALESCE(words.due_on, excluded.due_on), box = CASE WHEN words.due_on IS NULL THEN 0 ELSE words.box END`;

export const hasWord = async (userId: string, word: string) => !!(await one("SELECT 1 FROM words WHERE user_id = ? AND word = ?", [userId, word]));

/** Lưu một từ vừa chạm trong bài. Câu chứa từ đó được giữ làm ví dụ. */
export async function saveWord(userId: string, raw: string, sentence: string): Promise<boolean> {
  const info = lookup(raw);
  if (!info) return false;
  const at = sentence.toLowerCase().indexOf(info.shown.toLowerCase());
  const example = at < 0 ? "" : `${sentence.slice(0, at)}*${sentence.slice(at, at + info.shown.length)}*${sentence.slice(at + info.shown.length)}`;
  await run(INSERT, [userId, info.word, info.vi, example, "", inDays(1), Date.now()]);
  return true;
}

export const removeWord = (userId: string, word: string) => run("DELETE FROM words WHERE user_id = ? AND word = ?", [userId, word]);

export async function addDeck(userId: string, id: string): Promise<boolean> {
  const deck = decks.find((d) => d.id === id);
  if (!deck) return false;
  const now = Date.now();
  await batch(deck.words.map((w, i) => ({ sql: INSERT, args: [userId, w.word, w.meaning, w.example, w.translation, dayInVietnam(), now + i] })));
  return true;
}

export type DeckView = Deck & { learned: number; saved: number };

export async function getDecks(userId: string): Promise<DeckView[]> {
  const mine = new Map((await listWords(userId)).map((w) => [w.word, w]));
  return decks.map((d) => {
    const saved = d.words.flatMap((w) => mine.get(w.word) ?? []);
    return { ...d, saved: saved.length, learned: saved.filter((w) => w.dueOn === null).length };
  });
}

/** Trả lời một thẻ. Nhớ đủ các mốc thì từ đó coi như đã thuộc. */
export async function answerCard(userId: string, word: string, remembered: boolean): Promise<{ next: string | null } | null> {
  const row = await one<Row>("SELECT * FROM words WHERE user_id = ? AND word = ?", [userId, word]);
  if (!row) return null;
  const plan = nextReview(row.box, remembered);
  const next = plan ? inDays(plan.days) : null;
  await run("UPDATE words SET box = ?, due_on = ? WHERE user_id = ? AND word = ?", [plan?.box ?? row.box, next, userId, word]);
  return { next };
}
