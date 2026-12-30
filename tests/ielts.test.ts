import { beforeAll, describe, expect, it } from "vitest";
import { ielts } from "@content/ielts/index.ts";
import type { Item } from "@content/types.ts";
import { averageRange, familyOf, ieltsLevel, ieltsRange, scoreText } from "@/lib/exam.ts";
import { PART_DETAILS } from "@/lib/exam-guide.ts";
import { buildExamHint } from "@/lib/exam-hint.ts";
import { getExam, getExamHint, getExamResult, getExams, saveExam, startExam, type RawAnswer } from "@/lib/exam-store.ts";
import { normalize } from "@/lib/grade.ts";
import { getOpen } from "@/lib/study.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);

const PARTS = ["il1", "il2", "il3", "il4", "ir1", "ir2", "ir3", "iw1", "iw2", "is1", "is2", "is3"] as const;
const all = ielts.flatMap((l) => l.items.map((item, i) => ({ key: `${l.id}-${i + 1}`, item, lesson: l })));
const spoken = (item: Item) => (item.kind === "write" || item.kind === "choice" ? (item.audio ?? []).map(([, text]) => text).join(" ") : "");

describe("đề IELTS Academic số 1", () => {
  it("đổi điểm đúng các mốc ielts.org công bố, luôn là một khoảng", () => {
    expect(familyOf("ielts-1")).toBe("ielts");
    for (const [right, band] of [[16, 5], [23, 6], [30, 7], [35, 8]]) expect(ieltsRange("listening", right, 40)).toEqual({ low: band - 0.5, high: band + 0.5 });
    for (const [right, band] of [[15, 5], [23, 6], [30, 7], [35, 8]]) expect(ieltsRange("reading", right, 40)).toEqual({ low: band - 0.5, high: band + 0.5 });
    expect(ieltsRange("reading", 40, 40)).toEqual({ low: 8.5, high: 9 });
    expect(ieltsRange("listening", 0, 40)).toEqual({ low: 0, high: 0.5 });
    // Trung bình có phần lẻ ,25 thì làm tròn lên nửa điểm.
    expect(averageRange([{ low: 6, high: 7 }, { low: 6.5, high: 7.5 }])).toEqual({ low: 6.5, high: 7.5 });
    expect([3.5, 4, 5.5, 7, 8.5].map(ieltsLevel)).toEqual(["chưa tới B1", "B1", "B2", "C1", "C2"]);
  });

  it("chữ phải điền có thật trong băng hoặc trong bài, đúng số chữ đề cho phép", () => {
    for (const { key, item, lesson } of all) {
      if (item.kind !== "write") continue;
      const source = normalize(spoken(item) || [lesson.passage!.title, ...lesson.passage!.body].join(" "));
      const words = item.answers[0].split(" ").length;
      expect(words, key).toBeLessThanOrEqual(item.lead!.includes("HAI TỪ") ? 2 : 1);
      if (/^[A-Za-zé ]+$/.test(item.answers[0])) expect(` ${source} `.includes(` ${normalize(item.answers[0])} `), `${key}: ${item.answers[0]}`).toBe(true);
    }
  });

  it("danh sách để nối: một đáp án dùng một lần, có mục dư như đề thật", () => {
    for (const lead of new Set(all.map(({ item }) => ("lead" in item ? item.lead : undefined)))) {
      const group = all.filter(({ item }) => item.kind === "choice" && item.lead === lead && (item.bank?.length ?? 0) > 4);
      if (!group.length) continue;
      const right = group.map(({ item }) => (item.kind === "choice" ? item.options[0] : ""));
      expect(new Set(right).size, lead).toBe(group.length);
      const bank = group[0].item.kind === "choice" ? group[0].item.bank! : [];
      expect(bank.length - group.length, lead).toBe(2);
    }
  });

  it("có hướng dẫn đủ 12 phần, gợi ý không lộ đáp án hay bài mẫu", () => {
    for (const part of PARTS) expect(PART_DETAILS[part].steps.length, part).toBeGreaterThanOrEqual(3);
    for (const { key, item, lesson } of all) {
      const hint = buildExamHint(item, lesson.part!);
      expect(hint.hint.length, key).toBeGreaterThan(10);
      const said = ` ${normalize([hint.point, hint.hint, ...hint.tips].join(" "))} `;
      if (item.kind === "write") for (const a of item.answers) expect(said.includes(` ${normalize(a)} `), `${key}: ${a}`).toBe(false);
      if (item.kind === "compose" || item.kind === "speak") expect(said.includes(normalize(item.model)), key).toBe(false);
      // True, False, Not given là tên lựa chọn chung, ngoài ra không được nhắc đúng đáp án.
      if (item.kind === "choice" && (item.bank?.length ?? 4) !== 3) expect(said.includes(` ${normalize(item.options[0])} `), key).toBe(false);
    }
  });

  it("thi như thật: đủ bốn kỹ năng, không lộ đáp án, điền đúng thì được điểm, gõ sai một chữ thì không", async () => {
    const userId = await newUser();
    expect((await getExams(userId, "ielts")).cards.map((c) => [c.set, c.questions])).toEqual([["ielts-1", 91]]);
    expect((await getExams(userId, "vstep")).cards.some((c) => c.set === "ielts-1")).toBe(false);

    const id = await startExam(userId, "ielts-1", "that");
    const view = await getExam(userId, id);
    if (!view || view === "done") throw new Error("không mở được đề IELTS");
    expect([...new Set(view.steps.map((s) => s.mode))]).toEqual(["nghe", "doc", "viet", "noi"]);
    expect(JSON.stringify(view)).not.toMatch(/"(explain|transcript|model|correct\w*)":|"answers":\s*\[/);
    expect(JSON.stringify(view.steps)).not.toContain("the price has just gone up");
    expect(await getExamHint(userId, id, view.steps[0].groups[0].items[0].key)).toBe("forbidden");

    // Mỗi nửa phần Nghe là một nhóm năm câu chung một đoạn băng.
    const listening = view.steps.filter((s) => s.mode === "nghe").flatMap((s) => s.groups);
    expect(listening.map((g) => g.items.length)).toEqual(Array(8).fill(5));

    const answers: Record<string, RawAnswer> = {};
    const shown = view.steps.flatMap((s) => s.groups.flatMap((g) => g.items));
    let listened = 0;
    for (const [i, { item }] of all.entries()) {
      const at = shown[i];
      if (item.kind === "write") answers[at.key] = item.answers[0];
      if (item.kind === "choice") answers[at.key] = at.options!.indexOf(item.options[0]);
      if (i < 40 && item.kind === "write" && listened++ < 10) answers[at.key] = `${item.answers[0]}x`;
    }
    await saveExam(userId, id, { step: 3, left: 600, over: false, answers, finish: true });
    const { result } = (await getExamResult(userId, id))!;
    expect(result.parts.filter((p) => p.part.startsWith("il")).reduce((n, p) => n + p.right, 0)).toBe(30);
    expect(result.ielts).toMatchObject({ listening: { low: 6.5, high: 7.5 }, reading: { low: 8.5, high: 9 } });
    expect(result.vstep).toBeUndefined();
    // Chưa có AI chấm Viết và Nói thì chỉ nói điểm Nghe với Đọc: 7,5 tới 8,25 làm tròn thành 8,5.
    expect(scoreText(result)).toBe("Nghe & Đọc: 7,5–8,5 / 9");
  });
});
