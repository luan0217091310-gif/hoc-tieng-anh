"use server";
import { revalidatePath } from "next/cache";
import { findScene, grade, redo as clear } from "@/lib/ngoai-doi.ts";
import { requireLearner } from "@/lib/page.ts";

/** Câu cuối chấm xong thì trang được làm mới để hiện lời thoại. */
export async function answer(slug: string, index: number, picked: number) {
  const { user } = await requireLearner();
  const results = await grade(user.id, slug, index, picked);
  if (results.length >= findScene(slug)!.questions.length) revalidatePath(`/ngoai-doi/${slug}`);
  return results;
}

export async function redo(slug: string) {
  const { user } = await requireLearner();
  await clear(user.id, slug);
  revalidatePath(`/ngoai-doi/${slug}`);
}
