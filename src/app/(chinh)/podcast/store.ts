import "server-only";
import { readFileSync } from "node:fs";
import { episodes } from "@content/podcast/index.ts";
import type { Episode } from "@content/podcast/types.ts";
import { audioId } from "@/lib/audio-id.ts";
import { mediaProgress } from "@/lib/media-progress.ts";

export const episode = (slug: string) => episodes.find(e => e.slug === slug);

export function timing(e: Episode): number[] {
  const id = audioId(e.script);
  return JSON.parse(readFileSync(`public/audio/${id}.json`, "utf8"));
}

const media = mediaProgress("podcast_progress", "", (slug) => {
  const e = episode(slug);
  return e && { questions: e.questions, seconds: timing(e).at(-1)! };
});

export const { progress, remember, grade, redo } = media;
export const questions = (e: Episode) => media.questions(e.slug);
export const results = (e: Episode, json?: string) => media.results(e.slug, json);
