import "server-only";
import { getCustomSet, isCustomSetId } from "./custom-sets.ts";
import { all, batch, one, run } from "./db.ts";
import { lookupFull } from "./dict-store.ts";
import { nextReview } from "./engine.ts";
import { dayInVietnam, inDays } from "./study.ts";
import { findSet, picOf, sets } from "./word-sets.ts";
import { ipa, lookup } from "./words.ts";
import type { WordSet } from "@content/tu-vung/khuon.ts";

export type Card = {
  word: string; meaning: string; example: string; translation: string; ipa: string | null; pic?: number;
  /** Câu người học tự đặt với từ này. */
  mine?: string;
};
export type SavedWord = Card & { box: number; dueOn: string | null; seen: number; hits: number };
export type Row = { word: string; meaning: string; example: string; translation: string; box: number; due_on: string | null; seen: number; hits: number; mine?: string | null };

const SESSION = 15;
/** Nhớ được hai lần liền thì coi là đã quen, đủ để thử tự đặt câu. */
export const READY_BOX = 2;
/** Thẻ kèm câu người học tự đặt, nếu có. */
const WITH_MINE = "SELECT words.*, (SELECT text FROM word_sentences s WHERE s.user_id = words.user_id AND s.word = words.word) AS mine FROM words";
export const card = (r: Row): SavedWord => ({
  word: r.word, meaning: r.meaning, example: r.example, translation: r.translation, box: r.box, dueOn: r.due_on, seen: r.seen, hits: r.hits, ipa: r.word.includes(" ") ? null : ipa(r.word),
  pic: picOf(r.word, r.meaning), ...(r.mine && { mine: r.mine }),
});

export const listWords = async (userId: string): Promise<SavedWord[]> =>
  (await all<Row>("SELECT * FROM words WHERE user_id = ? ORDER BY due_on IS NULL, due_on, added_at DESC", [userId])).map(card);

export const dueCards = async (userId: string): Promise<Card[]> =>
  (await all<Row>(`${WITH_MINE} WHERE user_id = ? AND due_on <= ? ORDER BY due_on, box, added_at LIMIT ?`, [userId, dayInVietnam(), SESSION])).map(card);

const INSERT = `INSERT INTO words (user_id, word, meaning, example, translation, due_on, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(user_id, word) DO UPDATE SET due_on = COALESCE(words.due_on, excluded.due_on), box = CASE WHEN words.due_on IS NULL THEN 0 ELSE words.box END`;

export const hasWord = async (userId: string, word: string) => !!(await one("SELECT 1 FROM words WHERE user_id = ? AND word = ?", [userId, word]));

/** Lưu một từ vừa chạm trong bài hoặc tra ở từ điển. Câu chứa từ đó được giữ làm ví dụ. */
export async function saveWord(userId: string, raw: string, sentence: string): Promise<boolean> {
  const info = lookup(raw);
  if (info) {
    const at = sentence.toLowerCase().indexOf(info.shown.toLowerCase());
    const example = at < 0 ? "" : `${sentence.slice(0, at)}*${sentence.slice(at, at + info.shown.length)}*${sentence.slice(at + info.shown.length)}`;
    await run(INSERT, [userId, info.word, info.vi, example, "", inDays(1), Date.now()]);
    return true;
  }
  const full = await lookupFull(raw);
  if (!full || !full.senses[0]?.glosses[0]) return false;
  const ex = full.examples[0];
  let example = "";
  let translation = "";
  if (sentence) {
    const at = sentence.toLowerCase().indexOf(full.shown.toLowerCase());
    example = at < 0 ? sentence : `${sentence.slice(0, at)}*${sentence.slice(at, at + full.shown.length)}*${sentence.slice(at + full.shown.length)}`;
  } else if (ex) {
    const escaped = full.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    example = ex.en.replace(new RegExp(`\\b(${escaped})\\b`, "i"), "*$1*");
    translation = ex.vi;
  }
  await run(INSERT, [userId, full.word, full.senses[0].glosses[0].slice(0, 160), example.slice(0, 260), translation.slice(0, 260), inDays(1), Date.now()]);
  return true;
}

export const removeWord = (userId: string, word: string) => run("DELETE FROM words WHERE user_id = ? AND word = ?", [userId, word]);

/** Lấy cả bộ vào lượt ôn hôm nay, dành cho người đã biết sơ và chỉ muốn ôn. */
export async function addDeck(userId: string, id: string): Promise<boolean> {
  const set = isCustomSetId(id) ? await getCustomSet(userId, id) : findSet(id);
  if (!set) return false;
  const now = Date.now();
  await batch(set.words.map((w, i) => ({ sql: INSERT, args: [userId, w.word, w.meaning, w.example, w.translation, dayInVietnam(), now + i] })));
  return true;
}

/** Đang học: mới gặp hoặc vừa quên. Đang ôn: đã nhớ từ hai lần. Đã thuộc: qua hết các mốc. */
export type WordState = "dang-hoc" | "dang-on" | "da-thuoc";
export const stateOf = (w: Pick<SavedWord, "box" | "dueOn">): WordState => (w.dueOn === null ? "da-thuoc" : w.box >= 2 ? "dang-on" : "dang-hoc");

export type SetView = WordSet & { saved: number; learned: number };

export async function getSets(userId: string): Promise<SetView[]> {
  const mine = new Map((await listWords(userId)).map((w) => [w.word, w]));
  return sets.map((s) => {
    const saved = s.words.flatMap((w) => mine.get(w.word) ?? []);
    return { ...s, saved: saved.length, learned: saved.filter((w) => w.dueOn === null).length };
  });
}

export type WordStats = Record<WordState, number> & { total: number; due: number; seen: number; hits: number };

export async function getWordStats(userId: string): Promise<WordStats> {
  const [words, days] = await Promise.all([
    listWords(userId), one<{ seen: number | null; hits: number | null }>("SELECT SUM(seen) AS seen, SUM(hits) AS hits FROM word_days WHERE user_id = ?", [userId]),
  ]);
  const today = dayInVietnam();
  const count = (s: WordState) => words.filter((w) => stateOf(w) === s).length;
  return {
    "dang-hoc": count("dang-hoc"), "dang-on": count("dang-on"), "da-thuoc": count("da-thuoc"), total: words.length,
    due: words.filter((w) => w.dueOn && w.dueOn <= today).length, seen: days?.seen ?? 0, hits: days?.hits ?? 0,
  };
}

/** Ghi một lần trả lời vào thống kê của từ và của ngày. */
export const countDay = (userId: string, word: string, right: boolean, day = dayInVietnam()) => [
  { sql: "UPDATE words SET seen = seen + 1, hits = hits + ? WHERE user_id = ? AND word = ?", args: [Number(right), userId, word] },
  { sql: "INSERT INTO word_days (user_id, day, seen, hits) VALUES (?, ?, 1, ?) ON CONFLICT(user_id, day) DO UPDATE SET seen = seen + 1, hits = hits + excluded.hits", args: [userId, day, Number(right)] },
];

/** Trả lời một thẻ. Nhớ đủ các mốc thì từ đó coi như đã thuộc. `ready`: từ đã quen mà chưa có câu tự đặt. */
export async function answerCard(userId: string, word: string, remembered: boolean, at = Date.now()): Promise<{ next: string | null; ready: boolean } | null> {
  const row = await one<Row>(`${WITH_MINE} WHERE user_id = ? AND word = ?`, [userId, word]);
  if (!row) return null;
  const plan = nextReview(row.box, remembered);
  const next = plan ? dayInVietnam(at + plan.days * 86_400_000) : null;
  await batch([
    { sql: "UPDATE words SET box = ?, due_on = ? WHERE user_id = ? AND word = ?", args: [plan?.box ?? row.box, next, userId, word] },
    ...countDay(userId, word, remembered, dayInVietnam(at)),
  ]);
  return { next, ready: !row.mine && (!plan || plan.box >= READY_BOX) };
}

const CARRY_DAYS = 7, CARRY_MAX = 80;
/** Thẻ để mang theo khi mất mạng: từ tới hẹn trong một tuần tới. */
export const cardsToCarry = async (userId: string): Promise<(Card & { due: string })[]> =>
  (await all<Row>(`${WITH_MINE} WHERE user_id = ? AND due_on <= ? ORDER BY due_on, box, added_at LIMIT ?`, [userId, inDays(CARRY_DAYS), CARRY_MAX]))
    .map(card).map(({ word, meaning, example, translation, ipa, pic, mine, dueOn }) => ({ word, meaning, example, translation, ipa, pic, mine, due: dueOn! }));

/** Ghi các câu trả lời làm lúc mất mạng, theo đúng ngày đã làm. Từ nào sau đó đã ôn trên trang rồi, hoặc gửi trùng, thì bỏ qua. */
export async function answerAway(userId: string, replies: { word: string; remembered: boolean; at: number }[]): Promise<number> {
  let saved = 0;
  for (const r of [...replies].sort((a, b) => a.at - b.at)) {
    const at = Math.min(Date.now(), Math.max(r.at, Date.now() - 60 * 86_400_000));
    const row = await one<Row>("SELECT * FROM words WHERE user_id = ? AND word = ? AND due_on <= ?", [userId, r.word, dayInVietnam(at)]);
    if (row && await answerCard(userId, r.word, r.remembered, at)) saved++;
  }
  return saved;
}
