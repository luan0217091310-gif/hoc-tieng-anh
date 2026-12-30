"use server";

import { requireLearner } from "@/lib/page.ts";
import { videoProgress } from "@/lib/video-store.ts";

export async function answer(slug: string, index: number, picked: number) {
  const { user } = await requireLearner();
  return videoProgress.grade(user.id, slug, index, picked);
}

export async function redo(slug: string) {
  const { user } = await requireLearner();
  await videoProgress.redo(user.id, slug);
}
