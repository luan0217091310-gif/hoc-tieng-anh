import "server-only";
import { randomUUID } from "node:crypto";
import type { Line } from "@content/types.ts";
import type { SetWord, WordSet } from "@content/tu-vung/khuon.ts";
import { wordLines, exampleLines } from "./audio-id.ts";
import { getCustomSet, isCustomSetId } from "./custom-sets.ts";
import { batch, one, run } from "./db.ts";
import { nextReview } from "./engine.ts";
import { mixed, normalize } from "./grade.ts";
import type { Play } from "./labels.ts";
import { dayInVietnam, inDays, sound, type Sound } from "./study.ts";
import { confusable, findSet, findWord, keyOfWord, partsOf, sameMeaning, sets, wordKey } from "./word-sets.ts";
import { countDay, listWords } from "./vocab.ts";
import { ipa } from "./words.ts";

/** Kiểu của từng câu. `tron` là lượt trộn, không phải kiểu câu. */
export type Mode = Exclude<Play, "tron">;
export type PlayOption = { value: string; pic?: number };
/** Phần gửi xuống trình duyệt: không có từ cần tìm. */
export type PlayQuestion = {
  id: string; mode: Mode; pic?: number; meaning?: string; sentence?: string; translation?: string; audio?: string;
  options?: PlayOption[]; letters?: number[];
};
export type WordCard = { word: string; meaning: string; pic?: number; ipa: string | null; example: string; translation: string; sound: Sound; exampleSound?: Sound };

const ROUND = 12;
export const MINE = "cua-toi";

export const wordCard = (w: Pick<SetWord, "word" | "meaning" | "pic" | "example" | "translation">): WordCard => ({
  word: w.word, meaning: w.meaning, pic: w.pic, example: w.example, translation: w.translation,
  ipa: w.word.includes(" ") ? null : ipa(w.word), sound: sound(wordLines(w.word)), exampleSound: w.example ? sound(exampleLines(w.example)) : undefined,
});

const clip = (lines: Line[]) => sound(lines).audio;

/** Nghĩa tiếng Việt viết y như từ tiếng Anh (yoga, karate). Hiện nghĩa ra là lộ đáp án. */
const tellsAnswer = (w: SetWord) => ` ${w.meaning.toLowerCase().split(/[^\p{L}\p{N}]+/u).join(" ")} `.includes(` ${w.word.toLowerCase()} `);

/** Các kiểu câu làm được với từ này. Thiếu tiếng hoặc câu ví dụ, hay nghĩa làm lộ đáp án, thì bỏ kiểu đó. */
export const modesFor = (w: SetWord): Mode[] => [
  ...(tellsAnswer(w) ? [] : ["hinh"] as const), ...(clip(wordLines(w.word)) ? ["nghe", "chep"] as const : []), ...(w.example.split("*").length === 3 ? ["dien"] as const : []), ...(tellsAnswer(w) ? [] : ["go"] as const), "ghep",
];

/** Lượt Trộn: mỗi từ lấy kiểu câu đang ít gặp nhất mà từ đó làm được, nên lượt nào cũng chia đều chứ không trông vào may rủi. */
export function spreadModes(can: Mode[][], seed: string): Mode[] {
  const all: Mode[] = ["hinh", "nghe", "chep", "dien", "go"];
  const turn = mixed(all.length, seed).map((i) => all[i]), used = new Map<Mode, number>();
  return can.map((list) => {
    const pick = turn.filter((m) => list.includes(m)).reduce((a, b) => ((used.get(b) ?? 0) < (used.get(a) ?? 0) ? b : a));
    used.set(pick, (used.get(pick) ?? 0) + 1);
    return pick;
  });
}

/** Từ gây nhiễu lấy trong cùng bộ (bổ sung từ bộ chung nếu là bộ tự tạo có quá ít từ), không dùng từ dễ lẫn. */
export function others(target: SetWord, pool: SetWord[], count: number, seed: string, fits: (w: SetWord) => boolean = () => true, allowFallback = false): SetWord[] {
  const at = pool.indexOf(target);
  // Hai từ trong bộ có thể dùng chung một hình (travel, flight): hình đã gợi tới từ dễ lẫn thì từ nào mang nó cũng bỏ.
  const seen = new Set(pool.filter((w) => w.pic && confusable(w, target)).map((w) => w.pic));
  const fit = (w: SetWord) => fits(w) && !(w.pic && seen.has(w.pic));
  const near = pool.map((w, i) => ({ w, far: Math.abs(i - at) + (w.kind === target.kind ? 0 : pool.length) })).filter(({ w }) => w !== target && fit(w) && !confusable(w, target))
    .sort((a, b) => a.far - b.far).map((x) => x.w);
  const picked: SetWord[] = [];
  const close = near.slice(0, count * 3);
  for (const w of [...mixed(close.length, seed).map((i) => close[i]), ...near.slice(count * 3)]) {
    if (picked.length === count) break;
    if (!picked.some((p) => confusable(p, w))) picked.push(w);
  }
  if (allowFallback && picked.length < count) {
    const fallback = sets[0]?.words ?? [];
    for (const w of fallback) {
      if (picked.length === count) break;
      if (w !== target && fit(w) && !confusable(w, target) && !picked.some((p) => confusable(p, w))) picked.push(w);
    }
  }
  return picked;
}

type WordEntry = { set: WordSet; word: SetWord };

export async function findSetFor(userId: string, setId: string): Promise<WordSet | undefined> {
  if (isCustomSetId(setId)) return (await getCustomSet(userId, setId)) ?? undefined;
  return findSet(setId);
}

async function resolveWord(userId: string, setId: string, id: string, cachedSet?: WordSet): Promise<WordEntry | undefined> {
  const builtIn = findWord(id);
  if (builtIn) return builtIn;
  const set = cachedSet ?? (isCustomSetId(setId) ? (await getCustomSet(userId, setId)) ?? undefined : undefined);
  if (!set) return undefined;
  const word = set.words.find((w) => wordKey(set.id, w.word) === id);
  return word ? { set, word } : undefined;
}

function questionFrom(found: WordEntry, id: string, mode: Mode, seed: string): PlayQuestion {
  const { set, word } = found;
  const custom = isCustomSetId(set.id);
  const shuffle = <T,>(list: T[]) => mixed(list.length, `${seed}|${id}|thu-tu`).map((i) => list[i]);
  const letters = word.word.split(" ").map((p) => p.length);
  const names = () => shuffle([word, ...others(word, set.words, 3, `${seed}|${id}`, undefined, custom)]).map((w) => ({ value: w.word }));
  switch (mode) {
    case "hinh": return { id, mode, pic: word.pic, meaning: word.meaning, options: names() };
    case "dien": {
      const [before, , after] = word.example.split("*");
      return { id, mode, sentence: `${before}___${after}`, translation: word.translation, options: names() };
    }
    case "nghe": {
      const audio = clip(wordLines(word.word));
      const drawn = word.pic ? others(word, set.words, 3, `${seed}|${id}`, (w) => !!w.pic, false) : [];
      if (drawn.length === 3) return { id, mode, audio, options: shuffle([word, ...drawn]).map((w) => ({ value: String(w.pic), pic: w.pic })) };
      return { id, mode, audio, options: shuffle([word, ...others(word, set.words, 3, `${seed}|${id}`, undefined, custom)]).map((w) => ({ value: w.meaning })) };
    }
    case "chep": return { id, mode, audio: clip(wordLines(word.word)), letters };
    case "go": case "ghep": return { id, mode, pic: word.pic, meaning: word.meaning, letters };
  }
}

type RoundRow = { set_id: string; part: number; play: Play; seed: string; ids: string; done: string };
/** 1: đúng ngay. 0: sai, còn phải hỏi lại. 2: sai rồi làm lại đúng. */
type Done = Record<string, 0 | 1 | 2>;
export type Round = { setId: string; part: number; play: Play; title: string; questions: PlayQuestion[]; done: Done; /** Các bàn ghép cặp, mỗi bàn năm từ. */ boards?: string[][] };
export const BOARD = 5;

async function build(userId: string, row: RoundRow): Promise<Round> {
  const custom = isCustomSetId(row.set_id) ? (await getCustomSet(userId, row.set_id)) ?? undefined : undefined;
  const rawIds = JSON.parse(row.ids) as string[];
  const resolved: { id: string; entry: WordEntry }[] = [];
  for (const id of rawIds) {
    const entry = await resolveWord(userId, row.set_id, id, custom);
    if (entry) resolved.push({ id, entry });
  }
  const order = mixed(resolved.length, row.seed);
  const modes = row.play === "tron" ? spreadModes(order.map((i) => modesFor(resolved[i].entry.word)), row.seed) : null;
  const questions = order.map((i, n) => {
    const { id, entry } = resolved[i];
    return questionFrom(entry, id, modes ? modes[n] : (row.play as Mode), row.seed);
  });
  const byId = new Map(resolved.map((r) => [r.id, r.entry.word.word]));
  const boards = row.play === "ghep"
    ? Array.from({ length: Math.ceil(questions.length / BOARD) }, (_, i) => questions.slice(i * BOARD, (i + 1) * BOARD).map((q) => byId.get(q.id)!).sort()) : undefined;
  return { setId: row.set_id, part: row.part, play: row.play, title: roundTitle(row.set_id, row.part, custom?.name), questions, done: JSON.parse(row.done) as Done, boards };
}

export const roundTitle = (setId: string, part: number, customName?: string) =>
  setId === MINE ? "Từ của tôi" : `${customName ?? findSet(setId)?.name ?? "Từ vựng"}${part ? `, phần ${part}` : ""}`;

const openRow = (userId: string) => one<RoundRow>("SELECT * FROM word_rounds WHERE user_id = ?", [userId]);
const finished = (ids: string[], done: Done) => ids.every((id) => done[id]);

/** Lượt đang dở của người học, để hiện nút học tiếp. Đã xong thì null. */
export async function openRound(userId: string): Promise<{ setId: string; part: number; play: Play; title: string; left: number } | null> {
  const row = await openRow(userId);
  if (!row) return null;
  const custom = isCustomSetId(row.set_id) ? (await getCustomSet(userId, row.set_id)) ?? undefined : undefined;
  const rawIds = JSON.parse(row.ids) as string[];
  const ids: string[] = [];
  for (const id of rawIds) if (await resolveWord(userId, row.set_id, id, custom)) ids.push(id);
  const done = JSON.parse(row.done) as Done;
  return !ids.length || finished(ids, done) ? null : { setId: row.set_id, part: row.part, play: row.play, title: roundTitle(row.set_id, row.part, custom?.name), left: ids.filter((id) => !done[id]).length };
}

/** Từ của một lượt mới. Phần 0 là cả bộ: lấy từ chưa học trước, rồi tới từ hay quên. */
async function pick(userId: string, setId: string, part: number, play: Play, seed: string): Promise<string[]> {
  const mine = await listWords(userId);
  let words: { key: string; word: SetWord }[];
  if (setId === MINE) {
    words = mine.filter((w) => w.dueOn !== null).sort((a, b) => a.box - b.box || (a.dueOn! < b.dueOn! ? -1 : 1))
      .flatMap((w) => { const key = keyOfWord(w.word); const found = key && findWord(key); return found ? [{ key: key!, word: found.word }] : []; }).slice(0, ROUND);
  } else {
    const set = await findSetFor(userId, setId);
    if (!set) return [];
    const parts = partsOf(set);
    const all = (part ? parts[part - 1]?.words ?? [] : set.words).map((word) => ({ key: wordKey(set.id, word.word), word }));
    const box = new Map(mine.map((w) => [w.word, w.dueOn === null ? 9 : w.box]));
    words = part ? all : mixed(all.length, seed).map((i) => all[i]).sort((a, b) => (box.get(a.word.word) ?? -1) - (box.get(b.word.word) ?? -1));
  }
  const fits = play === "tron" ? words : words.filter(({ word }) => modesFor(word).includes(play));
  if (play !== "ghep") return fits.slice(0, ROUND).map((w) => w.key);
  const table: typeof fits = [];
  for (const w of fits) if (table.length < 10 && !table.some((t) => confusable(t.word, w.word))) table.push(w);
  return table.map((w) => w.key);
}

/** Mở lượt chơi: đang dở đúng phần này thì về chỗ cũ, không thì xếp lượt mới. */
export async function openPlay(userId: string, setId: string, part: number, play: Play): Promise<Round | null> {
  const row = await openRow(userId);
  if (row && row.set_id === setId && row.part === part && row.play === play && !finished(JSON.parse(row.ids) as string[], JSON.parse(row.done) as Done)) {
    const existing = await build(userId, row);
    if (existing.questions.length) return existing;
  }
  const seed = randomUUID();
  const ids = await pick(userId, setId, part, play, seed);
  if (!ids.length) return null;
  const fresh = { set_id: setId, part, play, seed, ids: JSON.stringify(ids), done: "{}" };
  await run("INSERT OR REPLACE INTO word_rounds (user_id, set_id, part, play, seed, ids, done, updated_at) VALUES (?, ?, ?, ?, ?, ?, '{}', ?)",
    [userId, setId, part, play, seed, fresh.ids, Date.now()]);
  return build(userId, fresh);
}

/** Lượt đang mở, dựng lại y như lúc bắt đầu. */
export async function currentRound(userId: string): Promise<Round | null> {
  const row = await openRow(userId);
  if (!row || finished(JSON.parse(row.ids) as string[], JSON.parse(row.done) as Done)) return null;
  const round = await build(userId, row);
  return round.questions.length ? round : null;
}

const rightAnswer = (w: SetWord, mode: Mode, given: string) =>
  mode === "nghe" ? given === String(w.pic ?? "") || given === w.meaning : normalize(given) === normalize(w.word);

/** Chấm một câu. Lần đầu mới ghi vào thống kê và lịch ôn; hỏi lại chỉ để nhớ thêm. */
export async function answerPlay(userId: string, id: string, given: string): Promise<{ right: boolean; card: WordCard } | null> {
  const row = await openRow(userId);
  if (!row) return null;
  const found = await resolveWord(userId, row.set_id, id);
  const asked = found ? (await build(userId, row)).questions.find((q) => q.id === id) : undefined;
  if (!found || !asked) return null;
  const done = JSON.parse(row.done) as Done;
  const right = rightAnswer(found.word, asked.mode, given);
  if (done[id] === undefined) {
    await recordWord(userId, found.word, right);
    done[id] = right ? 1 : 0;
  } else if (done[id] === 0 && right) done[id] = 2;
  await run("UPDATE word_rounds SET done = ?, updated_at = ? WHERE user_id = ?", [JSON.stringify(done), Date.now(), userId]);
  return { right, card: wordCard(found.word) };
}

/** Gợi ý chữ đầu cho câu phải gõ, chỉ gửi khi người học bấm xin. */
export async function playHint(userId: string, id: string): Promise<string | null> {
  const row = await openRow(userId);
  if (!row || !(JSON.parse(row.ids) as string[]).includes(id)) return null;
  const found = await resolveWord(userId, row.set_id, id);
  return found ? found.word.word.split(" ").map((p) => p[0] + "·".repeat(p.length - 1)).join(" ") : null;
}

/** Từ mới gặp thì hẹn ngày mai. Đúng khi tới hẹn mới giãn lịch; sai thì mai gặp lại. */
async function recordWord(userId: string, w: SetWord, right: boolean) {
  const old = await one<{ box: number; due_on: string | null; meaning: string }>("SELECT box, due_on, meaning FROM words WHERE user_id = ? AND word = ?", [userId, w.word]);
  const today = dayInVietnam();
  const steps: { sql: string; args: (string | number | null)[] }[] = [];
  if (!old)
    steps.push({ sql: "INSERT INTO words (user_id, word, meaning, example, translation, due_on, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)", args: [userId, w.word, w.meaning, w.example, w.translation, inDays(1), Date.now()] });
  else if (!right || (old.due_on !== null && old.due_on <= today)) {
    const plan = nextReview(old.box, right);
    steps.push({ sql: "UPDATE words SET box = ?, due_on = ? WHERE user_id = ? AND word = ?", args: [plan?.box ?? old.box, plan ? inDays(plan.days) : null, userId, w.word] });
  }
  if (old && !sameMeaning(old.meaning, w.meaning))
    steps.push({ sql: "UPDATE words SET meaning = ? WHERE user_id = ? AND word = ?", args: [`${old.meaning}; ${w.meaning}`, userId, w.word] });
  await batch([...steps, ...countDay(userId, w.word, right)]);
}
