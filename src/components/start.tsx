import type { Skill } from "@content/types.ts";
import { startLessonAction, startPlacementAction, startReviewAction } from "@/lib/actions.ts";
import { Submit } from "./submit.tsx";

type Props = { className?: string; children: React.ReactNode; label?: string };

export const StartLesson = ({ id, className, children, label }: Props & { id: string }) => (
  <form action={startLessonAction} className="contents">
    <input type="hidden" name="lesson" value={id} />
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);

export const StartReview = ({ className, children }: Props) => (
  <form action={startReviewAction} className="contents"><Submit className={className}>{children}</Submit></form>
);

export const StartPlacement = ({ skill, className, children, label }: Props & { skill: Skill }) => (
  <form action={startPlacementAction} className="contents">
    <input type="hidden" name="skill" value={skill} />
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);
