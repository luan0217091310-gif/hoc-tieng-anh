"use server";

import { grammar, grammarLessons } from "@content/ngu-phap/index.ts";
import { requireLearner } from "@/lib/page.ts";
import { getStudy } from "@/lib/study.ts";

export async function hint(studyId: string, position: number, step: number) {
  const { user } = await requireLearner();
  const study = await getStudy(user.id, studyId);
  if (!study?.item || study.position !== position) return null;
  for (const [n, lesson] of grammarLessons.entries()) {
    const index = lesson.items.findIndex(i => i.id === study.item?.key);
    if (index !== -1) return [grammar[n].hint, grammar[n].practice[index][2]][step] ?? null;
  }
  return null;
}
