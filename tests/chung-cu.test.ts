import { describe, expect, it } from "vitest";
import { proofs } from "@content/chung-cu/index.ts";
import { TRAP_CODE } from "@content/chung-cu/types.ts";
import { lessons } from "@content/index.ts";
import type { Item } from "@content/types.ts";
import { places, proofOf } from "../src/lib/chung-cu.ts";
import { lessonItemIds } from "../src/lib/db.ts";
import { TRAP_NAME } from "../src/lib/labels.ts";

const tested = lessons.filter((l) => l.set && l.items.every((i) => i.kind === "hear" || i.kind === "choice" || i.kind === "write"));

describe("câu chứng cứ của đề thi", () => {
  it("mọi nhóm câu Nghe, Đọc đều có, và đủ một dòng cho mỗi câu", () => {
    expect(tested.reduce((n, l) => n + l.items.length, 0)).toBeGreaterThan(600);
    for (const l of tested) expect(proofs[l.id]?.length, l.id).toBe(l.items.length);
    const known = new Set(tested.map((l) => l.id));
    expect(Object.keys(proofs).filter((id) => !known.has(id))).toEqual([]);
  });

  it("câu trích nào cũng có thật trong bài, đúng từng chữ và chỉ ở một chỗ", () => {
    const wrong: string[] = [];
    for (const l of tested) l.items.forEach((item, i) => {
      const line = proofs[l.id][i], quotes = line.includes(" ") ? line.slice(line.indexOf(" ") + 1).split(" | ") : [];
      // Phần 1 nhìn ảnh nên chứng cứ nằm ở ảnh.
      if (l.part === "p1") { if (quotes.length) wrong.push(`${l.id}#${i + 1} không cần trích`); return; }
      if (!quotes.length) wrong.push(`${l.id}#${i + 1} thiếu câu trích`);
      for (const q of quotes) {
        const n = places(item, l).reduce((sum, t) => sum + t.split(q).length - 1, 0);
        if (n !== 1) wrong.push(`${l.id}#${i + 1} thấy ${n} chỗ: ${q}`);
      }
    });
    expect(wrong).toEqual([]);
  });

  it("bẫy nào cũng nằm trong danh sách, có tên tiếng Việt, và đủ cho từng lựa chọn sai", () => {
    for (const l of tested) l.items.forEach((item, i) => {
      const codes = proofs[l.id][i].split(" ")[0];
      expect(codes, `${l.id}#${i + 1}`).toMatch(/^(-+|[a-z]+)$/);
      if (!codes.startsWith("-")) {
        expect("options" in item && item.options.length - 1, `${l.id}#${i + 1}`).toBe(codes.length);
        for (const c of codes) expect(Object.keys(TRAP_CODE), `${l.id}#${i + 1}`).toContain(c);
      }
    });
    for (const id of Object.values(TRAP_CODE)) expect(TRAP_NAME[id]).toBeTruthy();
  });

  it("câu đã sửa ở trang quản lý thì không đi kèm chứng cứ, bẫy cũ", () => {
    const l = tested.find((x) => x.id === "de-1-p3-1")!, [first] = l.items as Extract<Item, { kind: "choice" }>[], id = lessonItemIds(l.id, l.items)[0];
    expect(proofOf(id, first, l)?.quotes).toEqual(["You can wait here by the fitting room."]);
    expect(proofOf(id, { ...first, audio: [["W", "A new line."]] }, null)?.quotes).toEqual([]);
    expect(proofOf(id, { ...first, options: [first.options[0], "At a zoo", ...first.options.slice(2)] }, l)?.traps.slice(0, 2)).toEqual([null, null]);
  });
});
