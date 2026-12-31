import { notFound } from "next/navigation";
import { StepWriter } from "@/components/viet/buoc.tsx";
import { learning } from "@/lib/engine.ts";
import { WRITING } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities } from "@/lib/study.ts";
import { findStepLesson, getSteps, getStepStatus, nextLesson, openLesson } from "@/lib/viet-buoc.ts";

export const metadata = { title: WRITING.steps };

export default async function StepLessonPage({ params }: PageProps<"/viet-tung-buoc/[id]">) {
  const { user } = await requireLearner();
  const lesson = findStepLesson((await params).id);
  if (!lesson) notFound();
  const [state, status, abilities] = await Promise.all([getSteps(user.id, lesson), getStepStatus(user.id), getAbilities(user.id)]);
  // Bài kế tính như thể bài này đã nộp.
  status.set(lesson.id, { step: null, doneAt: state.at, at: state.at });
  const next = nextLesson(status, abilities.viet === undefined ? lesson.level : learning(abilities.viet))?.lesson;
  return <StepWriter key={lesson.id} who={user.id} lesson={openLesson(lesson)} first={{ step: state.step, texts: state.texts }} at={state.at} result={state.result} next={next ? { id: next.id, title: next.title } : null} />;
}
