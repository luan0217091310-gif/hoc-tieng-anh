import "server-only";
import { practiceSets } from "@content/nghe-noi/index.ts";
import type { PracticeSet } from "@content/nghe-noi/types.ts";
import type { Line } from "@content/types.ts";
import { diffWords, type Diff } from "./compare.ts";
import { all, one, run } from "./db.ts";
import type { WordSounds } from "./pronounce.ts";
import { soundsOf } from "./sounds.ts";
import { sound, type Sound } from "./study.ts";

/* Luyện theo bộ câu: chép chính tả và nói theo. Không tính vào trình độ, vì cùng một câu được làm đi làm lại. */

export const MODES = ["chep", "noi"] as const;
export type Mode = (typeof MODES)[number];
export const isMode = (m: unknown): m is Mode => MODES.includes(m as Mode);

/** Kết quả một câu. `score` 0–1, null là đã làm nhưng không chấm. `weak` là các âm chưa rõ. */
export type LineResult = { score: number | null; weak?: string[] };
export type Place = { position: number; lines: (LineResult | null)[] };

export const findSet = (id: string): PracticeSet | undefined => practiceSets.find((s) => s.id === id);

type Row = { set_id: string; mode: Mode; position: number; lines: string };
const toPlace = (row: Row | undefined): Place => ({ position: row?.position ?? 0, lines: row ? JSON.parse(row.lines) : [] });

export async function getPlace(userId: string, setId: string, mode: Mode): Promise<Place> {
  return toPlace(await one<Row>("SELECT * FROM practice WHERE user_id = ? AND set_id = ? AND mode = ?", [userId, setId, mode]));
}

export async function getPlaces(userId: string): Promise<Map<string, Place>> {
  const rows = await all<Row>("SELECT * FROM practice WHERE user_id = ?", [userId]);
  return new Map(rows.map((r) => [`${r.set_id}/${r.mode}`, toPlace(r)]));
}

/** Ghi kết quả một câu và dời chỗ đang học sang câu kế. Làm lại câu cũ thì không bị kéo lùi. */
export async function saveLine(userId: string, set: PracticeSet, mode: Mode, line: number, result: LineResult) {
  const place = await getPlace(userId, set.id, mode);
  const lines = Array.from({ length: set.lines.length }, (_, i) => (i === line ? result : place.lines[i] ?? null));
  await run(`INSERT INTO practice VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, set_id, mode) DO UPDATE SET position = excluded.position, lines = excluded.lines, updated_at = excluded.updated_at`,
    [userId, set.id, mode, Math.max(place.position, line + 1), JSON.stringify(lines), Date.now()]);
}

export const restart = (userId: string, setId: string, mode: Mode) =>
  run("DELETE FROM practice WHERE user_id = ? AND set_id = ? AND mode = ?", [userId, setId, mode]);

const spoken = (set: PracticeSet, line: number): Line[] => [[set.voice, set.lines[line][0]]];

/** Câu cần chép, gửi xuống trước khi trả lời nên không kèm chữ nào của câu, chỉ có số từ. */
export type DictationLine = { sound: Sound; words: number };
export const dictationLines = (set: PracticeSet): DictationLine[] =>
  set.lines.map(([en], i) => ({ sound: sound(spoken(set, i)), words: en.split(/\s+/).length }));

export type DictationResult = Diff & { right: number; total: number; vi: string; note: string };

export async function checkDictation(userId: string, set: PracticeSet, line: number, text: string): Promise<DictationResult> {
  const [en, vi, note] = set.lines[line];
  const diff = diffWords(en, text);
  await saveLine(userId, set, "chep", line, { score: diff.score });
  const shown = diff.parts.filter((p) => p.kind !== "extra");
  return { ...diff, right: shown.filter((p) => p.kind === "ok").length, total: shown.length, vi, note };
}

/** Câu để nói theo: chữ hiện sẵn, kèm các âm cần đọc để trình duyệt tự chấm. */
export type ShadowLine = { sound: Sound; en: string; vi: string; note: string; words: WordSounds[] };
export const shadowLines = (set: PracticeSet): ShadowLine[] =>
  set.lines.map(([en, vi, note], i) => ({ sound: sound(spoken(set, i)), en, vi, note, words: soundsOf(en) }));

