import "server-only";
import { stories } from "@content/truyen/index.ts";
import type { Story } from "@content/truyen/types.ts";
import { all, one, run } from "@/lib/db.ts";
import { mixed } from "@/lib/grade.ts";

export type Progress = { slug: string; saved: number; paragraph: number | null; answers: string };
export const progress = (user: string) =>
  all<Progress>("SELECT * FROM story_progress WHERE user_id = ?", [user]);

export function storyBySlug(slug: string) {
  const story = stories.find(s => s.slug === slug);
  if (!story) throw new Error("Không tìm thấy truyện.");
  return story;
}

export async function bookmark(user: string, slug: string, saved: boolean) {
  storyBySlug(slug);
  await run(`INSERT INTO story_progress(user_id,slug,saved) VALUES (?,?,?)
    ON CONFLICT(user_id,slug) DO UPDATE SET saved=excluded.saved`, [user, slug, Number(saved)]);
}

export async function remember(user: string, slug: string, paragraph: number) {
  const story = storyBySlug(slug);
  if (!Number.isInteger(paragraph) || !story.paras[paragraph]) throw new Error("Không có đoạn này.");
  await run(`INSERT INTO story_progress(user_id,slug,paragraph) VALUES (?,?,?)
    ON CONFLICT(user_id,slug) DO UPDATE SET paragraph=excluded.paragraph`, [user, slug, paragraph]);
}

function order(story: Story, i: number) {
  return mixed(3, story.slug + "/" + i);
}

export function questions(story: Story) {
  return story.questions.map(([ask, ...choices], i) => ({ ask, options: order(story, i).map(k => choices[k]) }));
}

export function results(story: Story, data = "[]") {
  const answers: number[] = JSON.parse(data);
  return answers.map((picked, i) => ({
    picked, right: order(story, i).indexOf(0), why: story.questions[i][4],
  }));
}

export async function respond(user: string, slug: string, i: number, picked: number) {
  const story = storyBySlug(slug);
  if (!Number.isInteger(i) || !story.questions[i] || ![0, 1, 2].includes(picked)) throw new Error("Lựa chọn không hợp lệ.");
  await run("INSERT OR IGNORE INTO story_progress(user_id,slug) VALUES (?,?)", [user, slug]);
  await run(`UPDATE story_progress SET answers=json_insert(answers, '$[#]', ?)
    WHERE user_id=? AND slug=? AND json_array_length(answers)=?`, [picked, user, slug, i]);
  const row = await one<Progress>("SELECT * FROM story_progress WHERE user_id=? AND slug=?", [user, slug]);
  return results(story, row!.answers);
}
