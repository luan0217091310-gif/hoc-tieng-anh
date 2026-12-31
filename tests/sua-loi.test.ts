import { beforeAll, describe, expect, it } from "vitest";
import { CLINIC_GROUPS, CLINIC_ITEMS, clinicReviewLessons } from "@content/sua-loi.ts";
import { normalize } from "@/lib/grade.ts";
import { CLINIC_GROUP_NAME } from "@/lib/labels.ts";
import { findMistakes } from "@/lib/rules.ts";
import { getReviewList } from "@/lib/study.ts";
import { getClinicClientItems, gradeClinicFix, gradeClinicPractice } from "@/lib/sua-loi.ts";
import { newUser, useTempDb } from "./may-thu.ts";

beforeAll(useTempDb);

describe("phòng sửa lỗi người Việt hay mắc", () => {
  it("có đủ 80 câu chia đúng 10 nhóm, mã không trùng và mỗi câu đúng đều sạch lỗi", () => {
    expect(CLINIC_GROUPS).toHaveLength(10);
    expect(CLINIC_ITEMS).toHaveLength(80);
    expect(new Set(CLINIC_ITEMS.map((i) => i.id)).size).toBe(80);
    expect(new Set(CLINIC_ITEMS.map((i) => i.segments.join(" ").toLowerCase())).size).toBe(80);

    for (const g of CLINIC_GROUPS) {
      expect(CLINIC_GROUP_NAME[g], g).toBeTruthy();
      expect(CLINIC_ITEMS.filter((i) => i.group === g)).toHaveLength(8);
    }

    for (const item of CLINIC_ITEMS) {
      const wrong = item.segments.join(" ");
      expect(item.errorIndices.length, item.id).toBeGreaterThanOrEqual(1);
      for (const idx of item.errorIndices) {
        expect(idx, item.id).toBeGreaterThanOrEqual(0);
        expect(idx, item.id).toBeLessThan(item.segments.length);
      }
      expect(item.accepted[0], item.id).toBe(item.correct);
      expect(item.meaningVi && item.whyVi && item.practiceVi, item.id).toBeTruthy();
      expect(item.practiceAnswers.length, item.id).toBeGreaterThanOrEqual(1);

      for (const ans of item.accepted) {
        expect(normalize(ans), `${item.id}: đáp án không được giống câu sai`).not.toBe(normalize(wrong));
      }
      // Câu đúng mẫu và câu mẫu tự viết không bị máy dò quy tắc bắt lỗi ngữ pháp/chính tả.
      expect(findMistakes(item.correct), `${item.id}: ${item.correct}`).toEqual([]);
      expect(findMistakes(item.practiceAnswers[0]), `${item.id} practice: ${item.practiceAnswers[0]}`).toEqual([]);
    }
  });

  it("dữ liệu gửi xuống trình duyệt không lộ vị trí lỗi, câu đúng, giải thích hay đáp án tự viết", () => {
    const client = getClinicClientItems();
    expect(client).toHaveLength(80);
    const json = JSON.stringify(client);
    expect(json).not.toContain("errorIndices");
    expect(json).not.toContain("accepted");
    expect(json).not.toContain("practiceAnswers");
    for (const item of CLINIC_ITEMS) {
      expect(json).not.toContain(item.correct);
      expect(json).not.toContain(item.whyVi);
    }
  });

  it("chấm đúng nhiều cách sửa hợp lệ, chấm câu tự viết tương tự và đưa câu sai vào lịch ôn sẵn có", async () => {
    const userId = await newUser();
    const pairItem = CLINIC_ITEMS.find((x) => x.id === "sl-although-but-1")!;

    // Cách sửa 1: bấm "but" và bỏ "but"
    const res1 = await gradeClinicFix(userId, pairItem.id, 4, "Although it was raining, we went for a walk.");
    expect(res1?.ok).toBe(true);
    expect(res1?.queuedReview).toBe(false);

    // Cách sửa 2: bấm "Although" và bỏ "Although"
    const res2 = await gradeClinicFix(userId, pairItem.id, 0, "It was raining, but we went for a walk.");
    expect(res2?.ok).toBe(true);

    // Làm sai câu khác -> phải đưa vào lịch ôn sẵn có (bảng reviews)
    const beItem = CLINIC_ITEMS.find((x) => x.id === "sl-thieu-be-1")!;
    const bad = await gradeClinicFix(userId, beItem.id, 0, "My brother very tall.");
    expect(bad?.ok).toBe(false);
    expect(bad?.queuedReview).toBe(true);

    const reviewList = await getReviewList(userId);
    expect(reviewList.later.some((r) => r.point.includes("Thiếu động từ"))).toBe(true);
    expect(clinicReviewLessons).toHaveLength(10);

    // Chấm bước tự viết câu tương tự
    expect(gradeClinicPractice(beItem.id, beItem.practiceAnswers[0])?.ok).toBe(true);
    expect(gradeClinicPractice(beItem.id, "My sister friendly.")?.ok).toBe(false);
  });
});
