import "server-only";
import { readFileSync } from "node:fs";
import { episodes } from "@content/podcast/index.ts";
import type { Episode } from "@content/podcast/types.ts";
import { audioId } from "@/lib/audio-id.ts";
import { mixed } from "@/lib/grade.ts";
import { all, one, run } from "@/lib/db.ts";

export const episode = (slug: string) => episodes.find(e => e.slug === slug);

export function timing(e: Episode): number[] {
  const id = audioId(e.script);
  return JSON.parse(readFileSync(`public/audio/${id}.json`, "utf8"));
}

type Progress = { slug: string; seconds: number; answers: string };
export const progress = (user: string) =>
  all<Progress>("SELECT slug, seconds, answers FROM podcast_progress WHERE user_id=?", [user]);

export async function remember(user: string, slug: string, seconds: number) {
  const e = episode(slug);
  if (!e || !Number.isFinite(seconds) || seconds < 0 || seconds > timing(e).at(-1)! + 1) return false;
  await run(`INSERT INTO podcast_progress(user_id,slug,seconds) VALUES(?,?,?)
    ON CONFLICT(user_id,slug) DO UPDATE SET seconds=excluded.seconds`, [user, slug, seconds]);
  return true;
}

const order = (e: Episode, i: number) => mixed(3, e.slug + "/" + i);

export function questions(e: Episode) {
  return e.questions.map(([ask, ...options], i) => ({ ask, options: order(e, i).map(n => options[n]) }));
}

export function results(e: Episode, json = "[]") {
  const picked: number[] = JSON.parse(json);
  return picked.map((picked, i) => ({ picked, right: order(e, i).indexOf(0), why: e.questions[i][4] }));
}

export async function grade(user: string, slug: string, i: number, picked: number) {
  const e = episode(slug);
  if (!e || !Number.isInteger(i) || !e.questions[i] || ![0, 1, 2].includes(picked)) throw new Error("Lựa chọn không hợp lệ.");
  await run("INSERT OR IGNORE INTO podcast_progress(user_id,slug) VALUES (?,?)", [user, slug]);
  await run(`UPDATE podcast_progress SET answers=json_insert(answers, '$[#]', ?)
    WHERE user_id=? AND slug=? AND json_array_length(answers)=?`, [picked, user, slug, i]);
  const row = await one<Progress>("SELECT answers FROM podcast_progress WHERE user_id=? AND slug=?", [user, slug]);
  return results(e, row!.answers);
}
