import { beforeAll, describe, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { familyOf, formatHalf, vstepBandLabel, vstepRange } from "@/lib/exam.ts";
import { PART_DETAILS } from "@/lib/exam-guide.ts";
import { buildExamHint } from "@/lib/exam-hint.ts";
import { getExam, getExamHint, getExamResult, getExams, saveExam, startExam } from "@/lib/exam-store.ts";
import { normalize } from "@/lib/grade.ts";
import { getOpen } from "@/lib/study.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);

describe("đề VSTEP số 1 (B1–C1)", () => {
  it("đổi điểm thang 10 và phân bậc B1/B2/C1 đúng Quyết định 729/QĐ-BGDĐT", () => {
    expect(familyOf("vstep-1")).toBe("vstep");
    expect(familyOf("de-1")).toBe("toeic");
    expect(vstepRange(28, 35)).toEqual({ low: 7.5, high: 8.5 });
    expect(formatHalf({ low: 7.5, high: 8.5 })).toBe("7,5–8,5");
    expect(vstepBandLabel(3.5)).toBe("Chưa tới Bậc 3");
    expect(vstepBandLabel(4.0)).toBe("Bậc 3 (B1)");
    expect(vstepBandLabel(5.5)).toBe("Bậc 3 (B1)");
    expect(vstepBandLabel(6.0)).toBe("Bậc 4 (B2)");
    expect(vstepBandLabel(8.0)).toBe("Bậc 4 (B2)");
    expect(vstepBandLabel(8.5)).toBe("Bậc 5 (C1)");
    expect(vstepBandLabel(10)).toBe("Bậc 5 (C1)");
  });

  it("có đủ hướng dẫn 12 phần của đề VSTEP và gợi ý không lộ đáp án hay bài mẫu", () => {
    const vstepParts = ["vl1", "vl2", "vl3", "vr1", "vr2", "vr3", "vr4", "vw1", "vw2", "vs1", "vs2", "vs3"] as const;
    for (const part of vstepParts) {
      const d = PART_DETAILS[part];
      expect(d.what && d.standardCount && d.time && d.scoring, part).toBeTruthy();
      expect(d.steps.length, part).toBeGreaterThanOrEqual(2);
      expect(d.pitfalls.length, part).toBeGreaterThanOrEqual(2);
      expect(d.sample.answer && d.sample.why, part).toBeTruthy();
    }

    const vstepLessons = lessons.filter((l) => l.set === "vstep-1");
    expect(vstepLessons.reduce((n, l) => n + l.items.length, 0)).toBe(80);
    for (const l of vstepLessons) {
      for (const item of l.items) {
        const hint = buildExamHint(item, l.part!);
        expect(hint.hint.length).toBeGreaterThan(10);
        const joined = ` ${normalize([hint.point, hint.hint, ...hint.tips].join(" "))} `;
        if (item.kind === "choice") {
          const ans = normalize(item.options[0]);
          if (ans.length >= 3) expect(joined.includes(` ${ans} `), `${l.id}: lộ đáp án`).toBe(false);
        }
        if (item.kind === "compose" || item.kind === "speak") {
          const model = normalize(item.model);
          expect(joined.includes(` ${model} `), `${l.id}: lộ bài mẫu`).toBe(false);
        }
      }
    }
  });

  it("vào phòng thi VSTEP đủ 4 kỹ năng, không lộ đáp án, chặn gợi ý khi Thi thật, không quy điểm khi Luyện", async () => {
    const userId = await newUser();

    // Tách riêng danh sách đề TOEIC và đề VSTEP
    const toeicList = await getExams(userId, "toeic");
    const vstepList = await getExams(userId, "vstep");
    expect(toeicList.cards.some((c) => c.set === "vstep-1")).toBe(false);
    expect(vstepList.cards.map((c) => c.set)).toEqual(["vstep-1"]);
    expect(vstepList.cards[0].questions).toBe(80);

    // Thi như thật: đủ 4 mode nghe -> doc -> viet -> noi, không lộ lời giải/bài mẫu, chặn gợi ý 403
    const realId = await startExam(userId, "vstep-1", "that");
    const realView = await getExam(userId, realId);
    expect(realView).not.toBeNull();
    if (!realView || realView === "done") throw new Error("không mở được đề VSTEP");
    expect(realView.total).toBe(80);
    expect(realView.steps.some((s) => s.mode === "nghe")).toBe(true);
    expect(realView.steps.some((s) => s.mode === "doc")).toBe(true);
    expect(realView.steps.some((s) => s.mode === "viet")).toBe(true);
    expect(realView.steps.some((s) => s.mode === "noi")).toBe(true);
    const rawJson = JSON.stringify(realView);
    expect(rawJson).not.toMatch(/"(explain|transcript|model|correct\w*)":/);
    expect(await getExamHint(userId, realId, realView.steps[0].groups[0].items[0].key)).toBe("forbidden");

    await saveExam(userId, realId, { step: 0, left: 600, over: false, answers: {}, finish: true });
    const realRes = await getExamResult(userId, realId);
    expect(realRes?.result.vstep?.listening).toEqual({ low: 0, high: 0.5 });
    expect(realRes?.result.vstep?.reading).toEqual({ low: 0, high: 0.5 });

    // Luyện có gợi ý: lấy được gợi ý, nộp xong không quy điểm
    const pracId = await startExam(userId, "vstep-1", "luyen");
    const pracView = await getExam(userId, pracId);
    if (!pracView || pracView === "done") throw new Error("không mở được đề VSTEP luyện");
    const hint = await getExamHint(userId, pracId, pracView.steps[0].groups[0].items[0].key);
    expect(hint && hint !== "forbidden" ? hint.hint.length : 0).toBeGreaterThan(10);

    await saveExam(userId, pracId, { step: 0, left: null, over: false, answers: {}, finish: true });
    const pracRes = await getExamResult(userId, pracId);
    expect(pracRes?.result.practice).toBe(true);
    expect(pracRes?.result.vstep).toBeUndefined();
  });
});
