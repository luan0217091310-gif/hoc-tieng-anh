import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { diaryPrompts } from "@content/nhat-ky.ts";
import { stepLessons } from "@content/viet-tung-buoc.ts";
import { getOpen } from "@/lib/study.ts";
import { emptyTexts, fillFrame, framed, seed, type StepTexts } from "@/lib/ghep-cau.ts";
import { checkDiary, countDiary, diaryPage, listDiary, openDraft, promptOrder, removeDiary, saveDiary, type Lines } from "@/lib/nhat-ky.ts";
import { countWords, findMistakes, usesWord } from "@/lib/rules.ts";
import { checkStep, getSteps, getStepStatus, nextLesson, openLesson, reopenSteps, saveSteps, SUBMITTED } from "@/lib/viet-buoc.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const lesson = stepLessons[0];
const texts = (over: Partial<StepTexts>): StepTexts => ({ ...emptyTexts(), ...over });
const wrong = (r: ReturnType<typeof checkStep>) => r.points.filter((p) => !p.ok && !p.maybe).map((p) => p.text);

describe("nội dung viết từng bước", () => {
  it("16 bài: A2 tám, B1 năm, B2 ba; mã không trùng", () => {
    expect(["A2", "B1", "B2"].map((l) => stepLessons.filter((s) => s.level === l).length)).toEqual([8, 5, 3]);
    expect(new Set(stepLessons.map((s) => s.id)).size).toBe(16);
  });
  it.each(stepLessons.map((l) => [l.id, l] as const))("%s: khung nào điền gợi ý nào cũng ra câu đúng, bài mẫu qua được máy dò", (_, l) => {
    for (const f of l.frames) {
      expect(f.text.split("___")).toHaveLength(2);
      for (const t of f.tries) expect([fillFrame(f, t), findMistakes(fillFrame(f, t)).map((n) => n.quote)]).toEqual([fillFrame(f, t), []]);
    }
    const [a, b, c] = framed(l, l.frames.map((f) => f.tries[0]) as StepTexts["gaps"]);
    const model = checkStep(l, 4, texts({ para: l.model, paraSeed: `${a} ${b} ${c}` }), true);
    expect([model.notes, wrong(model)]).toEqual([[], []]);
    expect(l.link.words.some((w) => usesWord(l.model, w))).toBe(true);
    expect(countWords(l.model)).toBeGreaterThanOrEqual(l.min);
    expect(checkStep(l, 3, texts({ topic: l.model.split(/(?<=[.!?]) /)[0] })).points.every((p) => p.ok)).toBe(true);
    // Chép y nguyên hai câu xuống thì chưa tính là đã nối.
    expect(wrong(checkStep(l, 2, texts({ join: `${a} ${b}` })))).toContain("Hai câu đã thành một");
    // Mở đầu bằng khung còn chỗ trống thì nhắc điền.
    for (const o of l.topic.openers) expect(wrong(checkStep(l, 3, texts({ topic: o })))).toContain("Điền hết chỗ trống ___");
  });
  it("câu trong bài mẫu có câu nối thật của bước 2", () => {
    for (const l of stepLessons) {
      const joined = l.model.split(/(?<=[.!?]) /).find((s) => l.link.words.some((w) => usesWord(s, w)))!;
      const r = checkStep(l, 2, texts({ join: joined }));
      expect([l.id, r.notes, wrong(r)]).toEqual([l.id, [], []]);
    }
  });
  it("60 gợi ý nhật ký, mã và tên không trùng, câu mở đầu không có lỗi", () => {
    expect(diaryPrompts).toHaveLength(60);
    expect(new Set(diaryPrompts.map((p) => p.id)).size).toBe(60);
    expect(new Set(diaryPrompts.map((p) => p.title)).size).toBe(60);
    for (const p of diaryPrompts) expect([p.start, findMistakes(`${p.start} it.`).filter((n) => !/^\d/.test(n.quote)).map((n) => n.quote)]).toEqual([p.start, []]);
  });
});

describe("bước sau dùng lại câu của bước trước", () => {
  const gaps: StepTexts["gaps"] = ["six o'clock", " make breakfast. ", "go to work by motorbike"];
  it("điền thừa dấu chấm vẫn ra câu gọn; chỗ trống đầu câu thì viết hoa", () => {
    expect(framed(lesson, gaps)).toEqual(["I usually get up at six o'clock.", "I need to make breakfast before eight.", "After breakfast, I go to work by motorbike."]);
    expect(fillFrame({ text: "___ is best." }, "autumn")).toBe("Autumn is best.");
  });
  it("chưa sửa thì đổi theo bước trước, đã sửa thì giữ nguyên chữ của người học", () => {
    let t = seed(2, lesson, texts({ gaps }));
    expect(t.join).toBe("I usually get up at six o'clock. I need to make breakfast before eight.");
    t = seed(2, lesson, { ...t, gaps: ["seven", gaps[1], gaps[2]] });
    expect(t.join).toContain("at seven.");
    t = { ...t, join: "I get up at seven because I need to make breakfast.", topic: "My mornings are busy." };
    expect(seed(2, lesson, { ...t, gaps }).join).toBe(t.join);
    t = seed(4, lesson, t);
    expect(t.para).toBe("My mornings are busy. I get up at seven because I need to make breakfast. After breakfast, I go to work by motorbike.");
    expect(wrong(checkStep(lesson, 4, t))).toContain("Có thêm câu của riêng bạn");
    expect(wrong(checkStep(lesson, 4, { ...t, para: `${t.para} I love the first cup of tea before my children get up.` }))).toEqual([]);
  });
});

describe("máy dò của bước nối câu", () => {
  const notes = (id: string, join: string, submitted = false) => checkStep(stepLessons.find((l) => l.id === id)!, 2, texts({ join }), submitted).notes;
  it("bắt dấu câu quanh however, although, but, unless", () => {
    expect(notes("vb-lam-tu-xa", "It saves time, however, it can feel lonely.", true)[0].fix).toBe("; however,");
    expect(notes("vb-lam-tu-xa", "It saves time; however it can feel lonely.")[0].hint).toContain("thiếu một dấu");
    expect(notes("vb-hoc-tieng-anh", "Although I have little time my English is better.")).toHaveLength(1);
    expect(notes("vb-nguoi-than", "She works hard but we have time to talk.", true)[0].fix).toBe("d, but");
    expect(notes("vb-do-nhua", "Shops will keep giving bags unless customers don't bring their own.")).toHaveLength(1);
  });
  it("không báo nhầm câu đúng", () => {
    expect(notes("vb-nguoi-than", "My room is small but bright.")).toEqual([]);
    expect(notes("vb-lam-tu-xa", "It saves time. However, it can feel lonely.")).toEqual([]);
    expect(notes("vb-do-nhua", "Unless we act now, plastic will not disappear.")).toEqual([]);
    expect(notes("vb-chuyen-di", "It was raining when we arrived.")).toEqual([]);
    expect(notes("vb-lam-tu-xa", "A ban, however, would only move the problem.")).toEqual([]);
    expect(notes("vb-hoc-tieng-anh", "Although I am busy, I practice while I wait for the bus.")).toEqual([]);
    expect(findMistakes("We had phở at a small café with my friend Hương.")).toEqual([]);
  });
  it("“my brother don't” cũng là lỗi, còn “my brother and my sister don't” thì đúng", () => {
    expect(findMistakes("My brother don't like onions.")[0].fix).toBe("My brother doesn't");
    expect(findMistakes("My brother and my sister don't like onions.")).toEqual([]);
  });
  it("trước khi nộp chỉ có gợi ý, không có cách sửa", () => {
    const t = texts({ para: "She don't like it.", paraSeed: "" });
    expect(checkStep(lesson, 4, t).notes[0]).not.toHaveProperty("fix");
    expect(checkStep(lesson, 4, t, true).notes[0].fix).toBe("She doesn't");
  });
});

describe("lưu bài viết từng bước", () => {
  it("đang dở thì vào lại đúng bước, đúng chữ; bài mẫu chỉ có sau khi nộp", async () => {
    expect(await getSteps(user, lesson)).toEqual({ step: 1, texts: emptyTexts(), at: 0 });
    const t = texts({ gaps: ["six", "", ""] });
    await saveSteps(user, lesson.id, 2, t);
    const open = await getSteps(user, lesson);
    expect([open.step, open.texts, open.result]).toEqual([2, t, undefined]);
    expect(JSON.stringify(openLesson(lesson))).not.toContain(lesson.model.slice(0, 30));
    expect(JSON.stringify(openLesson(lesson))).not.toContain(lesson.note.slice(0, 30));
    await saveSteps(user, lesson.id, 4, { ...t, para: "Done." }, true);
    const shown = await getSteps(user, lesson);
    expect([shown.step, shown.result?.model]).toEqual([SUBMITTED, lesson.model]);
    // Nháp gửi trễ không kéo bài đã nộp về đang dở.
    expect(await saveSteps(user, lesson.id, 2, t)).toBeNull();
    await reopenSteps(user, lesson.id);
    const again = await getSteps(user, lesson);
    expect([again.step, again.texts.para, again.result]).toEqual([4, "Done.", undefined]);
    expect((await getStepStatus(user)).get(lesson.id)!.doneAt).not.toBeNull();
  });
  it("người khác không thấy bài của mình", async () => {
    await saveSteps(user, lesson.id, 3, texts({ topic: "Mine." }));
    expect((await getSteps(await newUser(), lesson)).texts.topic).toBe("");
  });
  it("gợi ý bài kế: bài dở trước, rồi bài hợp mức, và luôn nói vì sao", async () => {
    expect(nextLesson(await getStepStatus(user), null)).toMatchObject({ lesson: { id: stepLessons[0].id }, why: expect.stringContaining("chưa đo") });
    expect(nextLesson(await getStepStatus(user), "B1")!.lesson.level).toBe("B1");
    await saveSteps(user, "vb-mua", 3, emptyTexts());
    expect(nextLesson(await getStepStatus(user), "B1")).toMatchObject({ lesson: { id: "vb-mua" }, why: "Bạn đang viết dở ở bước 3." });
    for (const l of stepLessons) await saveSteps(user, l.id, 4, texts({ para: "x" }), true);
    expect(nextLesson(await getStepStatus(user), "B1")).toBeNull();
  });
});

describe("nhật ký ba câu", () => {
  const id = "6f1f6b0a-3c1e-4c3e-9b1a-0c5d2f7e1a01", prompt = diaryPrompts[0].id, lines: Lines = ["This morning, I had rice.", "", ""];
  it("nháp còn nguyên khi quay lại, cất vào sổ rồi vẫn sửa được, xóa thì mất hẳn", async () => {
    await saveDiary(user, { id, prompt, lines });
    expect((await openDraft(user))!.lines).toEqual(lines);
    await saveDiary(user, { id, prompt, lines: [lines[0], "I ate at home.", ""] }, true);
    expect(await openDraft(user)).toBeNull();
    await saveDiary(user, { id, prompt, lines: [lines[0], "I ate at work.", ""] });
    expect(await diaryPage(user, id)).toMatchObject({ done: true, lines: [lines[0], "I ate at work.", ""] });
    // Trang đã cất mà lỡ xóa trắng ô thì chữ cũ vẫn còn trong sổ.
    await saveDiary(user, { id, prompt, lines: ["", " ", ""] });
    expect((await diaryPage(user, id))!.lines[1]).toBe("I ate at work.");
    await removeDiary(user, id);
    expect(await countDiary(user)).toBe(0);
  });
  it("chỉ chủ tài khoản đọc, sửa, xóa được", async () => {
    const other = await newUser();
    await saveDiary(user, { id, prompt, lines }, true);
    expect(await diaryPage(other, id)).toBeNull();
    expect(await listDiary(other, 10)).toEqual([]);
    expect(await saveDiary(other, { id, prompt, lines: ["Stolen.", "", ""] })).toBeNull();
    await removeDiary(other, id); await saveDiary(other, { id, prompt, lines: ["", "", ""] });
    expect((await diaryPage(user, id))!.lines).toEqual(lines);
    await removeDiary(user, id);
  });
  it("gợi ý chưa dùng đứng trước", async () => {
    expect((await promptOrder(user))[0]).toBe(diaryPrompts[0].id);
    await saveDiary(user, { id: crypto.randomUUID(), prompt: diaryPrompts[0].id, lines });
    const order = await promptOrder(user);
    expect([order[0], order.at(-1), order.length]).toEqual([diaryPrompts[1].id, diaryPrompts[0].id, 60]);
  });
  it("máy dò chỉ ra chỗ nên xem, không bao giờ đưa cách sửa", () => {
    const r = checkDiary(["She don't like tea.", "I go to home", ""]);
    expect(r.by).toBe("quy-tac");
    expect(r.notes.length).toBeGreaterThanOrEqual(2);
    expect(JSON.stringify(r)).not.toContain("fix");
  });
});
