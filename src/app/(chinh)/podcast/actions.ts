"use server";

import { requireLearner } from "@/lib/page.ts";
import { run } from "@/lib/db.ts";
import { episode, grade, timing } from "./store.ts";

export async function transcript(slug: string) {
  await requireLearner();
  const e = episode(slug);
  if (!e) throw new Error("Không có tập này.");
  const times = timing(e);
  return e.script.map(([voice, text], i) => ({
    name: voice.endsWith("W") ? "May" : "Ben", text, at: times[i],
  }));
}

export async function answer(slug: string, index: number, picked: number) {
  const { user } = await requireLearner();
  return grade(user.id, slug, index, picked);
}

export async function redo(slug: string) {
  const { user } = await requireLearner();
  await run("UPDATE podcast_progress SET answers='[]' WHERE user_id=? AND slug=?", [user.id, slug]);
}
