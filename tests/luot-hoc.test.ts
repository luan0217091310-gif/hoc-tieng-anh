import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { run } from "@/lib/db.ts";
import { FROM_ZERO } from "@/lib/engine.ts";
import {
  getAbilities, getEstimateCounts, getFinished, getOpen, getPlan, getReviewList, getStudy, getSummary, reviewDraft, saveDraft, startFromZero, startLesson, startPlacement, startReview, submitAnswer, talkOn,
  type AnswerInput, type StudyView,
} from "@/lib/study.ts";
import { correct as answerFor, itemOf, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const correct = (view: StudyView) => answerFor(view.item!);

async function send(view: StudyView, answer: AnswerInput["answer"]) {
  const r = await submitAnswer(user, view.id, { position: view.position, answer });
  if (typeof r === "string") throw new Error(r);
  return r;
}

const open = async (lesson: string) => (await getStudy(user, (await startLesson(user, lesson))!))!;

it("gửi cho trình duyệt không kèm đáp án, giải thích hay lời thoại", async () => {
  const text = JSON.stringify(await open("nghe-a2-1"));
  expect(text).not.toContain("dentist appointment at two");
  expect(text).not.toMatch(/explain|correctIndex|transcript|"answers"/);
});

it("dừng giữa chừng rồi vào lại đúng câu đang dở, đáp án không đổi chỗ", async () => {
  let view = await open("tu-a2-1");
  view = (await send(view, correct(view))).next;
  view = (await send(view, correct(view))).next;
  const again = await open("tu-a2-1");
  expect(again).toEqual(view);
  expect(again.position).toBe(2);
});

it("câu sai được hỏi lại cuối bài và vào danh sách ôn; điểm chỉ tính lần đầu", async () => {
  let view = await open("tu-a2-1");
  view = (await send(view, { type: "unknown" })).next;
  expect(view.total).toBe(6);
  while (view.status === "open") view = (await send(view, correct(view))).next;
  expect((await getFinished(user))[0].score).toBeCloseTo(4 / 5);
  expect((await getSummary(user, view)).mistakes).toHaveLength(1);
  const list = await getReviewList(user);
  expect([list.due.length, list.later.length]).toEqual([0, 1]);
});

it("lời thoại chỉ mở khi đã trả lời hết các câu hỏi về đoạn đó", async () => {
  let view = await open("nghe-b1-1");
  const opened: boolean[] = [];
  for (let i = 0; i < 3; i++) { const r = await send(view, correct(view)); opened.push(!!r.reveal!.transcript); view = r.next; }
  expect(opened).toEqual([false, false, true]);
});

it("gửi trùng một câu thì chỉ ghi một lần", async () => {
  const view = await open("tu-a2-1");
  const same = { position: 0, answer: correct(view) };
  const results = await Promise.all([submitAnswer(user, view.id, same), submitAnswer(user, view.id, same)]);
  expect(results.filter((r) => r === "stale")).toHaveLength(1);
  expect((await getStudy(user, view.id))!.position).toBe(1);
});

it("không mở được bài của người khác", async () => {
  const view = await open("tu-a2-1");
  expect(await getStudy("nguoi-khac", view.id)).toBeNull();
  expect(await submitAnswer("nguoi-khac", view.id, { position: 0, answer: { type: "unknown" } })).toBe("missing");
});

it("bỏ qua câu nói không tính sai, không vào danh sách ôn", async () => {
  let view = await open("noi-a2-1");
  while (view.status === "open") view = (await send(view, { type: "skip" })).next;
  expect((await getAbilities(user)).noi).toBeUndefined();
  expect((await getReviewList(user)).later).toHaveLength(0);
  expect((await getSummary(user, view)).total).toBe(0);
});

it("xếp trình độ: không biết câu nào thì dừng sớm ở mức mới bắt đầu, không lộ đáp án", async () => {
  let view = (await getStudy(user, await startPlacement(user, "tu")))!;
  let asked = 0;
  while (view.status === "open") {
    const r = await send(view, { type: "unknown" });
    expect(r.reveal).toBeNull();
    view = r.next;
    asked++;
  }
  expect(asked).toBe(6);
  expect((await getAbilities(user)).tu).toBeLessThan(0);
});

it("tự nhận mới bắt đầu: khỏi đo, vào bài A1, phần đã đo giữ nguyên", async () => {
  await run("INSERT INTO abilities VALUES (?, 'doc', 150, 1)", [user]);
  await startPlacement(user, "tu");
  await startFromZero(user);
  const abilities = await getAbilities(user);
  expect(abilities).toEqual({ doc: 150, tu: FROM_ZERO, nghe: FROM_ZERO, viet: FROM_ZERO, noi: FROM_ZERO });
  expect((await getPlan(user, profile, 8)).flatMap((s) => (s.kind === "lesson" && s.lesson.skill !== "doc" ? s.lesson.level : [])).every((l) => l === "A1")).toBe(true);
});

it("ôn lại: trả lời đúng thì hẹn xa hơn", async () => {
  await run("INSERT INTO reviews VALUES (?, 'tu-a2-1-1', 0, '2020-01-01')", [user]);
  const view = (await getStudy(user, (await startReview(user))!))!;
  expect((await send(view, correct(view))).next.status).toBe("done");
  const list = await getReviewList(user);
  expect([list.due.length, list.later.length]).toEqual([0, 1]);
});

/** Bỏ qua tới câu đầu tiên thuộc dạng cần thử. */
async function openAt(kind: "compose" | "talk" | "speak") {
  const lesson = lessons.find((l) => !l.set && l.items.some((i) => i.kind === kind))!;
  let view = await open(lesson.id);
  while (view.item!.kind !== kind) view = (await send(view, correct(view))).next;
  return view;
}

it("bài viết: lưu nháp, góp ý không lộ cách sửa, nộp xong mới có bài mẫu", async () => {
  const view = await openAt("compose");
  const item = itemOf(view.item!.key);
  if (item.kind !== "compose") throw new Error();
  expect(JSON.stringify(view)).not.toContain(item.model);
  expect(await saveDraft(user, view.id, view.position, "She go home.")).toBe(true);
  expect((await getStudy(user, view.id))!.item!.work!.text).toBe("She go home.");
  const review = (await reviewDraft(user, view.id, view.position, "She go home."))!;
  expect(review.by).toBe("quy-tac");
  expect(review.notes.length).toBeGreaterThan(0);
  expect(review.notes.every((n) => n.fix === undefined)).toBe(true);
  expect((await getStudy(user, view.id))!.item!.work!.review).toBeDefined();
  const { reveal } = await send(view, { type: "text", text: "She go home." });
  expect(reveal!.review!.notes.some((n) => n.fix)).toBe(true);
  expect(reveal!.answers).toEqual([item.model]);
  // Máy dò theo quy tắc thì không chấm đúng sai và không đổi trình độ.
  expect(reveal!.correct).toBeNull();
});

it("bài viết của người khác thì không lưu, không xem được", async () => {
  const view = await openAt("compose");
  expect(await saveDraft("nguoi-khac", view.id, view.position, "x")).toBe(false);
  expect(await reviewDraft("nguoi-khac", view.id, view.position, "x")).toBeNull();
});

it("đóng vai không có AI: chưa rõ ý thì nhắc, đủ các lượt thì kết thúc", async () => {
  const view = await openAt("talk");
  const item = itemOf(view.item!.key);
  if (item.kind !== "talk") throw new Error();
  const vague = (await talkOn(user, view.id, view.position, "Banana.", false))!;
  expect(vague.unclear).toEqual({ hint: item.turns[0].hint, sample: item.turns[0].sample });
  expect(vague.work.lines).toHaveLength(1);
  let work = vague.work;
  for (const t of item.turns) work = (await talkOn(user, view.id, view.position, t.sample, false))!.work;
  expect(work.over).toBe(true);
  expect(work.lines!.at(-1)!.text).toBe(item.bye);
  // Thoát ra vào lại vẫn còn lời thoại.
  expect((await getStudy(user, view.id))!.item!.work!.lines).toHaveLength(item.turns.length * 2 + 1);
  const { reveal } = await send(view, { type: "done" });
  expect(reveal!.review!.points.every((p) => p.ok)).toBe(true);
});

it("xem thử của người quản lý không tính vào kết quả", async () => {
  let view = (await getStudy(user, (await startLesson(user, "tu-a2-1", "preview"))!))!;
  view = (await send(view, { type: "unknown" })).next;
  while (view.status === "open") view = (await send(view, correct(view))).next;
  expect(await getFinished(user)).toHaveLength(0);
  expect(await getAbilities(user)).toEqual({});
  expect((await getReviewList(user)).later).toHaveLength(0);
});

const profile = { goal: "toeic" as const, toeic: 650, topics: [], skipped: [] };

it("lộ trình đủ bốn gợi ý mới dù ba bài đầu đều đang dở", async () => {
  const suggested = await getPlan(user, profile, 4);
  const ids = suggested.flatMap((s) => s.kind === "lesson" ? [s.lesson.id] : []).slice(0, 3);
  expect(ids).toHaveLength(3);
  for (const id of ids) await open(id);
  const rest = await getPlan(user, profile, 4);
  expect(rest).toHaveLength(4);
  for (const step of rest) if (step.kind === "lesson") expect(ids).not.toContain(step.lesson.id);
});

it("sai câu Nghe đầu tiên vẫn chọn bài A2 nhưng chưa kết luận trình độ", async () => {
  await send(await open("nghe-a2-1"), { type: "unknown" });
  const plan = await getPlan(user, profile, 5);
  const step = plan.find((s) => s.kind === "lesson" && s.lesson.skill === "nghe");
  if (step?.kind !== "lesson") throw new Error("Thiếu gợi ý Nghe");
  expect(step.lesson.level).toBe("A2");
  expect(step.reason).toMatch(/ước lượng từ 1 câu/);
  expect(step.reason).not.toContain("mới bắt đầu");

  let measurement = (await getStudy(user, await startPlacement(user, "nghe")))!;
  measurement = (await send(measurement, { type: "unknown" })).next;
  expect(await getEstimateCounts(user)).toEqual({ nghe: 1 });
  while (measurement.status === "open") measurement = (await send(measurement, { type: "unknown" })).next;
  expect(await getEstimateCounts(user)).toEqual({});
});

it("làm đủ nhiều câu thì ghi trình độ như thường, dù chưa làm bài đo", async () => {
  let done = 0;
  for (const l of lessons.filter((x) => x.skill === "nghe" && !x.set)) {
    if (done >= 20) break;
    expect(await getEstimateCounts(user)).toEqual(done ? { nghe: done } : {});
    let view = await open(l.id);
    while (view.status === "open") view = (await send(view, answerFor(view.item!))).next;
    done += view.fresh;
  }
  expect(done).toBeGreaterThanOrEqual(20);
  expect(await getEstimateCounts(user)).toEqual({});
});
