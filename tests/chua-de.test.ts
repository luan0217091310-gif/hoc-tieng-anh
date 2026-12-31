import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { slices, slowest, span, spent } from "@/lib/chua-de.ts";
import { getExam, getExamResult, saveExam, startExam, type ExamView, type RawAnswer } from "@/lib/exam-store.ts";
import type { ExamSet } from "@/lib/exam.ts";
import { run } from "@/lib/db.ts";
import { getOpen, startDrill } from "@/lib/study.ts";
import { correct, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const open = async (set: ExamSet) => { const e = await getExam(user, await startExam(user, set)); if (!e || e === "done") throw new Error(String(e)); return e; };
const items = (e: ExamView) => e.steps.flatMap((s) => s.groups.flatMap((g) => g.items));
const send = (e: ExamView, answers: Record<string, RawAnswer>, extra = {}) => saveExam(user, e.id, { step: 0, left: null, over: false, answers, ...extra });

describe("tô câu chứng cứ", () => {
  it("cắt đúng chỗ, ghép lại vẫn nguyên văn, hai câu hỏi chồng nhau vẫn tô đủ", () => {
    const text = "The shop opens at nine and closes at five.";
    const cut = slices(text, [{ n: 1, quote: "opens at nine and" }, { n: 2, quote: "nine and closes" }, { n: 3, quote: "not here" }]);
    expect(cut.map((s) => s.text).join("")).toBe(text);
    expect(cut.map((s) => [s.text, s.on])).toEqual([["The shop ", []], ["opens at ", [1]], ["nine and", [1, 2]], [" closes", [2]], [" at five.", []]]);
    expect(cut.flatMap((s) => s.starts)).toEqual([1, 2]);
    expect(slices(text, [])).toEqual([{ text, from: 0, on: [], starts: [] }]);
  });
});

describe("chỗ tốn giờ", () => {
  it("so với nhịp chung của đề, không để nhóm nhiều câu luôn đứng đầu", () => {
    const g = (key: string, from: number, count: number) => ({ key, from, count, part: "p7" as const });
    const list = slowest([g("a", 1, 10), g("b", 11, 2), g("c", 13, 2), g("d", 15, 5), g("e", 20, 1)], { a: 460, b: 200, c: 100, d: 210, e: 2 }, 45);
    expect(list.map((s) => [s.key, s.extra])).toEqual([["b", 110], ["a", 10], ["c", 10]]);
    expect([spent(200), spent(60), spent(9), spent(0), span(147, 2), span(5, 1)]).toEqual(["3 phút 20 giây", "1 phút", "9 giây", "0 giây", "Câu 147–148", "Câu 5"]);
  });

  it("lưu giờ từng nhóm, vào lại vẫn còn, không nhận nhóm lạ và không lùi", async () => {
    const e = await open("de-ngan"), groups = e.steps.at(-1)!.groups, [a, b] = groups.slice(-2);
    expect(e.times).toEqual({});
    await send(e, {}, { times: { [a.key]: 300, [b.key]: 20, "nhom-la": 50 } });
    await send(e, {}, { times: { [a.key]: 100 } });
    expect((await open("de-ngan")).times).toEqual({ [a.key]: 300, [b.key]: 20 });
    await send(e, {}, { finish: true });
    const { reading } = (await getExamResult(user, e.id))!;
    expect(reading).toMatchObject({ minutes: 22, questions: groups.reduce((n, g) => n + g.items.length, 0) });
    expect(reading!.slow![0]).toMatchObject({ key: a.key, from: a.from, count: a.items.length, seconds: 300 });
  });

  it("lượt làm từ trước khi biết đo thì ghi chưa đo, dù về sau có gửi giờ", async () => {
    const e = await open("de-ngan");
    await run("UPDATE studies SET data = json_remove(data, '$.times') WHERE id = ?", [e.id]);
    await send(e, {}, { times: { [e.steps.at(-1)!.groups[0].key]: 90 }, finish: true });
    expect((await getExamResult(user, e.id))!.reading!.slow).toBeNull();
  });
});

describe("chữa bài sau khi nộp", () => {
  it("chọn sai thì gọi tên bẫy đã dính, có câu trích và loại câu nên luyện", async () => {
    const e = await open("de-1");
    // Câu nào cũng chọn lựa chọn sai đầu tiên hiện ra.
    await send(e, Object.fromEntries(items(e).map((i) => { const a = correct(i); return [i.key, a.type === "choice" ? (a.index === 0 ? 1 : 0) : null]; })), { finish: true });
    const r = (await getExamResult(user, e.id))!, all = r.groups.flatMap((g) => g.items);
    expect(all).toHaveLength(200);
    expect(all.every((i) => i.proof || i.image)).toBe(true);
    const fell = all.filter((i) => i.options!.some((o) => o.mine && o.trap));
    expect(r.traps.reduce((n, t) => n + t.count, 0)).toBe(fell.length);
    expect(fell.length).toBeGreaterThan(120);
    expect(all.flatMap((i) => i.options!).filter((o) => o.right && o.trap)).toEqual([]);
    expect(await startDrill(user, r.weak!.id)).toBeTruthy();
  });

  it("đang làm thì không có câu trích hay tên bẫy nào gửi xuống", async () => {
    for (const set of ["de-1", "vstep-1", "ielts-1"] as const) {
      const text = JSON.stringify(await open(set));
      expect(text).not.toMatch(/"(proof|quotes|traps?|near)":/);
    }
  });

  it.each(["de-ngan", "vstep-1", "ielts-1"] as const)("%s: làm đúng hết thì không có bẫy, không có loại câu cần luyện", async (set) => {
    const e = await open(set);
    await send(e, Object.fromEntries(items(e).map((i) => { if (["speak", "compose", "read", "talk"].includes(i.kind)) return [i.key, null]; const a = correct(i); return [i.key, a.type === "choice" ? a.index : a.type === "text" ? a.text : null]; })), { finish: true });
    const r = (await getExamResult(user, e.id))!;
    expect([r.traps, r.weak]).toEqual([[], null]);
    expect(r.reading!.slow).toEqual([]);
  });

  it("đề Nói, Viết không có mục giờ đọc", async () => {
    const e = await open("viet-1");
    await send(e, {}, { finish: true });
    expect((await getExamResult(user, e.id))!.reading).toBeNull();
  });
});
