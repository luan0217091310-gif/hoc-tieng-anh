import "server-only";
import { readFileSync } from "node:fs";
import { scenes, type Scene } from "@content/ngoai-doi.ts";
import { audioId } from "./audio-id.ts";
import { mediaProgress } from "./media-progress.ts";

export const findScene = (slug: string) => scenes.find((s) => s.slug === slug);

/** Mốc bắt đầu của từng lượt nói, thêm một mốc cuối bài. */
export const timing = (s: Scene): number[] => JSON.parse(readFileSync(`public/audio/${audioId(s.lines)}.json`, "utf8"));

const media = mediaProgress("scene_progress", "nd/", (slug) => { const s = findScene(slug); return s && { questions: s.questions, seconds: timing(s).at(-1)! }; });
export const { progress, grade, redo } = media;
export const questions = (s: Scene) => media.questions(s.slug);
export const results = (s: Scene, json?: string) => media.results(s.slug, json);

export type ScriptLine = { name: string; text: string; from: number; to: number; traps: { said: string; heard: string; why: string }[] };

/** Lời thoại chỉ rời máy chủ khi đã trả lời hết câu hỏi. */
export function script(s: Scene, answered: number): ScriptLine[] | null {
  if (answered < s.questions.length) return null;
  const times = timing(s);
  return s.lines.map(([voice, text], i) => ({
    name: s.who[voice]!, text, from: times[i], to: times[i + 1],
    // Một cụm xuất hiện nhiều lần thì chỉ giải thích ở lần đầu.
    traps: s.traps.filter(([said]) => s.lines.findIndex((l) => l[1].includes(said)) === i).map(([said, heard, why]) => ({ said, heard, why })),
  }));
}
