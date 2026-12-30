import { createHash } from "node:crypto";
import { decks } from "@content/bo-tu.ts";
import { NEAR } from "@content/tu-vung/gan-nhau.ts";
import { wordSets } from "@content/tu-vung/index.ts";
import type { SetWord, WordLevel, WordSet } from "@content/tu-vung/khuon.ts";
import { TOPIC_NAME } from "./labels.ts";

const senses = (meaning: string) => meaning.toLowerCase().split(/[,;(]/).map((s) => s.trim()).filter(Boolean);
export const sameMeaning = (a: string, b: string) => { const other = new Set(senses(b)); return senses(a).some((s) => other.has(s)); };

const drawn = new Map(wordSets.flatMap((s) => s.words).filter((w) => w.pic).map((w) => [w.word.toLowerCase(), w]));
/** Hình của một từ, chỉ lấy khi nghĩa khớp: "chest" là ngực thì không dùng hình rương. */
export function picOf(word: string, meaning: string): number | undefined {
  const w = drawn.get(word.toLowerCase());
  return w && sameMeaning(w.meaning, meaning) ? w.pic : undefined;
}

/** Mọi bộ từ: chủ đề có hình, rồi tới các bộ mười từ đi cùng bài học. */
export const sets: WordSet[] = [
  ...wordSets,
  ...decks.map((d): WordSet => {
    const words = d.words.map((w): SetWord => ({ ...w, level: d.level, pic: picOf(w.word, w.meaning) }));
    return { id: d.id, name: `${TOPIC_NAME[d.topic]} ${d.level}`, group: "bai-hoc", cover: words.find((w) => w.pic)?.pic, words };
  }),
];
export const findSet = (id: string) => sets.find((s) => s.id === id);

export type Part = { number: number; words: SetWord[]; levels: WordLevel[] };

/** Chia bộ thành các phần chừng mười từ, giữ thứ tự dễ trước khó sau. */
export function partsOf(set: WordSet): Part[] {
  const count = Math.max(1, Math.round(set.words.length / 10));
  return Array.from({ length: count }, (_, i) => {
    const words = set.words.slice(Math.floor((i * set.words.length) / count), Math.floor(((i + 1) * set.words.length) / count));
    return { number: i + 1, words, levels: [...new Set(words.map((w) => w.level))] };
  });
}

/** Mã của từ trong câu hỏi gửi xuống trình duyệt, để không lộ từ cần tìm. */
export const wordKey = (setId: string, word: string) => createHash("sha1").update(`${setId}/${word}`).digest("hex").slice(0, 12);
const byKey = new Map(sets.flatMap((set) => set.words.map((word) => [wordKey(set.id, word.word), { set, word }] as const)));
export const findWord = (key: string) => byKey.get(key);
const byName = new Map(sets.toReversed().flatMap((set) => set.words.map((word) => [word.word.toLowerCase(), wordKey(set.id, word.word)] as const)));
export const keyOfWord = (word: string) => byName.get(word.toLowerCase());

const nearGroups = new Map<string, number[]>();
NEAR.forEach((group, i) => group.forEach((w) => nearGroups.set(w, [...(nearGroups.get(w) ?? []), i])));

/** Hai từ dễ bị coi là cùng đúng thì không đứng chung một câu hỏi. */
export function confusable(a: SetWord, b: SetWord): boolean {
  if (a.word.toLowerCase() === b.word.toLowerCase() || (a.pic && a.pic === b.pic) || sameMeaning(a.meaning, b.meaning)) return true;
  const mine = nearGroups.get(a.word);
  return !!mine && (nearGroups.get(b.word) ?? []).some((g) => mine.includes(g));
}
