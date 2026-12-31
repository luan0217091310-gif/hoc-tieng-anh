import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { whyNot } from "@content/vi-sao/index.ts";
import { lessonItemIds } from "@/lib/db.ts";
import { getMistakeBook } from "@/lib/so-loi.ts";
import { getOpen, getStudy, getSummary, startLesson, submitAnswer } from "@/lib/study.ts";
import { reasons, wrongPick } from "@/lib/vi-sao.ts";
import { correct, itemOf, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const questions = [...lessons, ...grammarLessons].flatMap((l) => {
  const ids = lessonItemIds(l.id, l.items);
  return l.items.flatMap((item, i) => ("options" in item ? [{ id: ids[i], lesson: l, item }] : []));
});
const byId = new Map(questions.map((q) => [q.id, q]));
const flat = (s: string) => s.toLowerCase().replaceAll("’", "'").replace(/[^a-z0-9' ]+/g, " ").replace(/ +/g, " ").trim();

describe("lời giải cho từng đáp án sai", () => {
  it("câu nào có lời giải thì đủ đúng số lựa chọn sai, và mã câu có thật", () => {
    for (const [id, list] of Object.entries(whyNot)) {
      const q = byId.get(id);
      expect(q, `không có câu ${id}`).toBeDefined();
      expect(list.length, id).toBe(q!.item.options.length - 1);
      for (const reason of list) {
        expect(reason.length, id).toBeGreaterThanOrEqual(10);
        expect(reason, id).toMatch(/[À-ỹ]/);
        expect(reason, id).toMatch(/[.”]$/);
      }
    }
  });

  it("mọi câu trong bài luyện, bài ngữ pháp và Phần 5, 6 của đề TOEIC đều có lời giải", () => {
    const needed = questions.filter(({ lesson, item }) => !(item.kind === "choice" && item.bank) && (!lesson.set || lesson.set === "luyen" || (lesson.set.startsWith("de-") && ["p5", "p6"].includes(lesson.part!))));
    expect(needed.length).toBeGreaterThan(800);
    expect(needed.filter((q) => !whyNot[q.id]).map((q) => q.id)).toEqual([]);
  });

  it("bài nghe, bài đọc: câu trích từ bốn chữ trở lên khớp nguyên văn", () => {
    const off: string[] = [];
    let checked = 0;
    for (const [id, list] of Object.entries(whyNot)) {
      const { item, lesson } = byId.get(id)!;
      // Bài điền từ hay nêu cả cách viết sai và mẫu câu, nên không phải lời trích.
      if (lesson.part === "p6" || !(item.audio || lesson.audio || item.passage || lesson.passage)) continue;
      const source = flat(JSON.stringify([item, lesson.audio, lesson.passage]).replaceAll("\\\"", " "));
      for (const reason of list) for (const [, quote] of reason.matchAll(/“([^”]+)”/g)) {
        if (/[À-ỹ]/.test(quote)) continue;
        for (const part of quote.split("…")) {
          if (flat(part).split(" ").length < 4) continue;
          checked++;
          if (!source.includes(flat(part))) off.push(`${id}: ${part}`);
        }
      }
    }
    expect(checked).toBeGreaterThan(10);
    expect(off).toEqual([]);
  });
});

describe("đưa lời giải ra đúng lúc", () => {
  it("chỉ gửi sau khi trả lời, xếp theo thứ tự đang hiện, đáp án đúng để trống", async () => {
    const id = (await startLesson(user, "nghe-a2-1"))!;
    const view = (await getStudy(user, id))!, shown = view.item!, item = itemOf(shown.key);
    if (item.kind !== "choice") throw new Error("cần câu trắc nghiệm");
    for (const reason of whyNot[shown.key]) expect(JSON.stringify(view)).not.toContain(reason);

    const right = shown.options!.indexOf(item.options[0]), wrong = right ? 0 : 1;
    const r = await submitAnswer(user, id, { position: 0, answer: { type: "choice", index: wrong } });
    if (typeof r === "string") throw new Error(r);
    expect(r.reveal!.correctIndex).toBe(right);
    expect(r.reveal!.why).toEqual(shown.options!.map((o) => (o === item.options[0] ? null : whyNot[shown.key][item.options.indexOf(o) - 1])));
    // Câu sau chưa trả lời thì chưa có lời giải của nó.
    for (const reason of whyNot[r.next.item!.key]) expect(JSON.stringify(r.next)).not.toContain(reason);
  });

  it("câu nghe đáp án A, B, C cũng có lời giải đúng chỗ", async () => {
    const id = (await startLesson(user, "toeic-p2-1"))!;
    const view = (await getStudy(user, id))!, item = itemOf(view.item!.key);
    const r = await submitAnswer(user, id, { position: 0, answer: correct(view.item!) });
    if (typeof r === "string" || item.kind !== "hear") throw new Error("cần câu nghe");
    r.reveal!.heardOptions!.forEach((text, i) => expect(r.reveal!.why![i]).toBe(text === item.options[0] ? null : whyNot[view.item!.key][item.options.indexOf(text) - 1]));
  });

  it("trang kết quả và sổ lỗi nhắc lại đúng lựa chọn đã bấm", async () => {
    const id = (await startLesson(user, "nghe-a2-1"))!;
    let view = (await getStudy(user, id))!;
    const first = view.item!, item = itemOf(first.key);
    if (item.kind !== "choice") throw new Error("cần câu trắc nghiệm");
    const wrong = first.options!.findIndex((o) => o !== item.options[0]), picked = { text: first.options![wrong], why: whyNot[first.key][item.options.indexOf(first.options![wrong]) - 1] };
    while (view.status === "open") {
      const r = await submitAnswer(user, id, { position: view.position, answer: view.position === 0 ? { type: "choice", index: wrong } : correct(view.item!) });
      if (typeof r === "string") throw new Error(r);
      view = r.next;
    }
    expect((await getSummary(user, view)).mistakes).toEqual([expect.objectContaining({ key: first.key, picked })]);
  });

  it("câu bấm “Chưa biết” không có lựa chọn nào để giải thích", async () => {
    const id = (await startLesson(user, "nghe-a2-1"))!;
    let view = (await getStudy(user, id))!;
    const key = view.item!.key;
    while (view.status === "open") {
      const r = await submitAnswer(user, id, { position: view.position, answer: view.item!.key === key ? { type: "unknown" } : correct(view.item!) });
      if (typeof r === "string") throw new Error(r);
      view = r.next;
    }
    const slips = (await getMistakeBook(user)).entries.flatMap((e) => e.slips);
    expect(slips.map((s) => s.key)).toEqual([key]);
    expect(slips[0].picked).toBeUndefined();
  });

  it("câu đã sửa ở trang quản lý không đi kèm lời giải thích cũ", () => {
    const id = "nghe-a2-1-1", item = itemOf(id);
    if (item.kind !== "choice") throw new Error("cần câu trắc nghiệm");
    const [right, a, b, c] = item.options;
    const edited = { ...item, options: [right, "At noon", c, b] };
    expect(reasons(id, edited)).toEqual([null, null, whyNot[id][2], whyNot[id][1]]);
    expect(wrongPick(id, edited, { kind: "choice", index: 1 })).toBeUndefined();
    expect(wrongPick(id, item, { kind: "choice", index: 1 })).toEqual({ text: a, why: whyNot[id][0] });
    expect(reasons("khong-co", item)).toBeNull();
  });
});
