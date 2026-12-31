import "server-only";
import { CLINIC_ITEMS, type ClinicGroupId } from "@content/sua-loi.ts";
import type { Level } from "@content/types.ts";
import { diffWords, type DiffPart } from "./compare.ts";
import { run } from "./db.ts";
import { normalize } from "./grade.ts";
import { inDays } from "./study.ts";

/* Phòng sửa lỗi người Việt hay mắc.
 * Toàn bộ vị trí lỗi, câu đúng, giải thích và đáp án câu tự viết chỉ trả về từ máy chủ sau khi người học nộp. */

export type ClientClinicItem = {
  id: string;
  group: ClinicGroupId;
  level: Level;
  segments: string[];
  meaningVi: string;
};

export function getClinicClientItems(): ClientClinicItem[] {
  return CLINIC_ITEMS.map(({ id, group, level, segments, meaningVi }) => ({
    id,
    group,
    level,
    segments,
    meaningVi,
  }));
}

export type ClinicFixGradeResult = {
  ok: boolean;
  spotOk: boolean;
  fixOk: boolean;
  queuedReview: boolean;
  errorIndices: number[];
  correct: string;
  accepted: string[];
  whyVi: string;
  practiceVi: string;
  parts: DiffPart[];
};

/** Chấm bước 1 (bấm chỗ sai + sửa câu). Câu sai được đưa vào bảng `reviews` (lịch ôn sẵn có). */
export async function gradeClinicFix(
  userId: string,
  id: string,
  pickedIndex: number | null,
  editedText: string,
): Promise<ClinicFixGradeResult | null> {
  const item = CLINIC_ITEMS.find((x) => x.id === id);
  if (!item) return null;

  const original = item.segments.join(" ");
  const givenNorm = normalize(editedText);
  const sameAsWrong = givenNorm === normalize(original);
  const spotOk = pickedIndex !== null && item.errorIndices.includes(pickedIndex);
  const fixOk = !sameAsWrong && givenNorm.length > 0 && item.accepted.some((ans) => normalize(ans) === givenNorm);
  const ok = spotOk && fixOk;

  // Chọn câu đúng gần nhất với câu người học viết để tô khác biệt chính xác.
  const bestAccepted = item.accepted.reduce((best, cur) =>
    diffWords(cur, editedText).score > diffWords(best, editedText).score ? cur : best,
  );
  const diff = diffWords(bestAccepted, editedText);

  let queuedReview = false;
  if (!ok) {
    await run(
      `INSERT INTO reviews (user_id, item_id, box, due_on) VALUES (?, ?, 0, ?)
       ON CONFLICT(user_id, item_id) DO UPDATE SET box = 0, due_on = excluded.due_on`,
      [userId, item.id, inDays(1)],
    );
    queuedReview = true;
  }

  return {
    ok,
    spotOk,
    fixOk,
    queuedReview,
    errorIndices: item.errorIndices,
    correct: item.correct,
    accepted: item.accepted,
    whyVi: item.whyVi,
    practiceVi: item.practiceVi,
    parts: diff.parts,
  };
}

export type ClinicPracticeGradeResult = {
  ok: boolean;
  sample: string;
  accepted: string[];
  parts: DiffPart[];
};

/** Chấm bước 2: câu tương tự để người học tự viết lại. */
export function gradeClinicPractice(id: string, text: string): ClinicPracticeGradeResult | null {
  const item = CLINIC_ITEMS.find((x) => x.id === id);
  if (!item) return null;
  const givenNorm = normalize(text);
  const ok = givenNorm.length > 0 && item.practiceAnswers.some((ans) => normalize(ans) === givenNorm);
  const bestSample = item.practiceAnswers.reduce((best, cur) =>
    diffWords(cur, text).score > diffWords(best, text).score ? cur : best,
  );
  const diff = diffWords(bestSample, text);
  return {
    ok,
    sample: item.practiceAnswers[0],
    accepted: item.practiceAnswers,
    parts: diff.parts,
  };
}
