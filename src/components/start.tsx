import type { Skill } from "@content/types.ts";
import Link from "@/components/di.tsx";
import { startDrillAction, startExamAction, startLessonAction, startPlacementAction, startReviewAction } from "@/lib/actions.ts";
import type { PlanStep } from "@/lib/engine.ts";
import type { ExamMode, ExamSet } from "@/lib/exam.ts";
import { focusTitle, MIX } from "@/lib/loai-loi.ts";
import { SET_NAME, SKILL_NAME } from "@/lib/labels.ts";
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

/** Luyện một loại lỗi, hoặc ôn trộn khi `focus` là MIX. */
export const StartDrill = ({ focus, className, children, label }: Props & { focus: string }) => (
  <form action={startDrillAction} className="contents">
    <input type="hidden" name="focus" value={focus} />
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);

export const StartPlacement = ({ skill, className, children, label }: Props & { skill: Skill }) => (
  <form action={startPlacementAction} className="contents">
    <input type="hidden" name="skill" value={skill} />
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);

export const StartExam = ({ set, mode = "that", className, children, label }: Props & { set: ExamSet; mode?: ExamMode }) => (
  <form action={startExamAction} className="contents">
    <input type="hidden" name="set" value={set} />
    {mode !== "that" && <input type="hidden" name="mode" value={mode} />}
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);

/** Đề mà lộ trình gợi ý. */
const SUGGESTED: ExamSet = "de-ngan";

export function stepTitle(step: PlanStep): string {
  switch (step.kind) {
    case "review": return `Ôn ${Math.min(10, step.count)} câu từng sai`;
    case "words": return `Ôn ${Math.min(15, step.count)} từ đã lưu`;
    case "mix": return focusTitle(MIX);
    case "exam": return `Thi thử TOEIC: ${SET_NAME[SUGGESTED].toLowerCase()}`;
    case "lesson": return `${SKILL_NAME[step.lesson.skill]}: ${step.lesson.title}`;
  }
}

/** Câu còn dở trên bảng ứng với mỗi loại việc. */
export function stepSentence(step: PlanStep): string {
  switch (step.kind) {
    case "review": return "You have seen this sentence ___.";
    case "words": return "I know this word by ___.";
    case "mix": return "I know when to use ___.";
    case "exam": return "My TOEIC score is about ___.";
    case "lesson": return step.lesson.hook || "The answer is ___.";
  }
}

/** Nút mở một bước của lộ trình, dùng ở trang chính và trang kết quả. */
export function StartStep({ step, className, children, label }: Props & { step: PlanStep }) {
  switch (step.kind) {
    case "review": return <StartReview className={className}>{children}</StartReview>;
    case "words": return <Link href="/on-tu" className={className} aria-label={label}>{children}</Link>;
    case "mix": return <StartDrill focus={MIX} className={className} label={label}>{children}</StartDrill>;
    case "exam": return <StartExam set={SUGGESTED} className={className} label={label}>{children}</StartExam>;
    case "lesson": return <StartLesson id={step.lesson.id} className={className} label={label}>{children}</StartLesson>;
  }
}
