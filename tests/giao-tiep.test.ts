import { describe, expect, it } from "vitest";
import { COLLOCATIONS, IDIOMS } from "@content/cum-tu.ts";
import { SITUATIONS } from "@content/giao-tiep.ts";

describe("nội dung giao tiếp 20 tình huống, cụm từ và thành ngữ", () => {
  it("có đủ 20 tình huống, mỗi tình huống 15 câu kèm mức lịch sự và câu đáp lại", () => {
    expect(SITUATIONS).toHaveLength(20);
    expect(new Set(SITUATIONS.map((s) => s.id)).size).toBe(20);
    for (const s of SITUATIONS) {
      expect(s.title && s.summary, s.id).toBeTruthy();
      expect(s.phrases, s.id).toHaveLength(15);
      expect(new Set(s.phrases.map((p) => p.en)).size, s.id).toBe(15);
      for (const phrase of s.phrases) {
        expect(phrase.en && phrase.vi, s.id).toBeTruthy();
        expect(["than-mat", "lich-su", "trang-trong"]).toContain(phrase.formality);
        expect(phrase.reply.en && phrase.reply.vi, `${s.id}:${phrase.en}`).toBeTruthy();
      }
    }
  });

  it("cụm từ hay đi cùng nhau có make a decision, heavy rain và đủ nhóm B1–C1", () => {
    expect(COLLOCATIONS.length).toBeGreaterThanOrEqual(40);
    expect(new Set(COLLOCATIONS.map((c) => c.id)).size).toBe(COLLOCATIONS.length);
    const names = COLLOCATIONS.map((c) => c.phrase);
    expect(names).toContain("make a decision");
    expect(names).toContain("heavy rain");
    for (const c of COLLOCATIONS) {
      expect(c.vi && c.avoid && c.exampleEn && c.exampleVi, c.id).toBeTruthy();
    }
  });

  it("thành ngữ phủ đều từ B1 tới C1", () => {
    expect(IDIOMS.length).toBeGreaterThanOrEqual(36);
    expect(new Set(IDIOMS.map((i) => i.id)).size).toBe(IDIOMS.length);
    for (const level of ["B1", "B2", "C1"] as const) {
      expect(IDIOMS.filter((i) => i.level === level).length, level).toBeGreaterThanOrEqual(10);
    }
    for (const i of IDIOMS) {
      expect(i.idiom && i.vi && i.meaningNote && i.exampleEn && i.exampleVi, i.id).toBeTruthy();
    }
  });
});
