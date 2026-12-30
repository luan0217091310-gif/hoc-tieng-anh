"use server";

import { revalidatePath } from "next/cache";
import { requireLearner } from "@/lib/page.ts";
import { bookmark, remember, respond, storyBySlug } from "./store.ts";
import { run } from "@/lib/db.ts";

export async function saveStory(slug: string, saved: boolean) {
  const { user } = await requireLearner();
  await bookmark(user.id, slug, saved === true);
  revalidatePath("/truyen");
  revalidatePath("/truyen/" + slug);
}

export async function saveParagraph(slug: string, i: number) {
  const { user } = await requireLearner();
  await remember(user.id, slug, i);
}

export async function translate(slug: string, i: number) {
  await requireLearner();
  return storyBySlug(slug).paras[i][1];
}

export async function answerStory(slug: string, i: number, picked: number) {
  const { user } = await requireLearner();
  return respond(user.id, slug, i, picked);
}

export async function redo(slug: string) {
  const { user } = await requireLearner();
  await run("UPDATE story_progress SET answers='[]' WHERE user_id=? AND slug=?", [user.id, slug]);
}
