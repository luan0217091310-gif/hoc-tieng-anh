import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { run } from "@/lib/db.ts";
import {
  getAbilities, getFinished, getOpen, getReviewList, getStudy, getSummary, saveGoal, startLesson, startPlacement, startReview, submitAnswer,
  type AnswerInput, type StudyView,
} from "@/lib/study.ts";

// Chạy với cơ sở dữ liệu thật trong thư mục tạm.
process.env.DATABASE_URL = pathToFileURL(path.join(mkdtempSync(path.join(tmpdir(), "hoc-")), "thu.db")).href;

let user = "";
let n = 0;
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => {
  user = `u${++n}`;
  await run("INSERT INTO users (id, username, name, password, created_at) VALUES (?, ?, 'Thử', 'x', 0)", [user, user]);
  await saveGoal(user, "toeic", 650, []);
});

const correct = (view: StudyView): AnswerInput["answer"] => {
  const item = lessons.flatMap((l) => l.items.map((it, i) => ({ key: `${l.id}-${i + 1}`, it }))).find((x) => x.key === view.item!.key)!.it;
  switch (item.kind) {
    case "choice": return { type: "choice", index: view.item!.options!.indexOf(item.options[0]) };
    case "write": return { type: "text", text: item.answers[0] };
    case "order": return { type: "order", order: item.chunks.map((c) => view.item!.chunks!.indexOf(c)) };
    case "dictation": return { type: "text", text: item.say[1] };
    case "read": return { type: "speech", heard: [item.text] };
    case "say": return { type: "speech", heard: [item.answers[0]] };
  }
};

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

it("xếp trình độ: không biết câu nào thì dừng sớm ở dưới A2, không lộ đáp án", async () => {
  let view = (await getStudy(user, await startPlacement(user, "tu")))!;
  let asked = 0;
  while (view.status === "open") {
    const r = await send(view, { type: "unknown" });
    expect(r.reveal).toBeNull();
    view = r.next;
    asked++;
  }
  expect(asked).toBe(4);
  expect((await getAbilities(user)).tu).toBeLessThan(100);
});

it("ôn lại: trả lời đúng thì hẹn xa hơn", async () => {
  await run("INSERT INTO reviews VALUES (?, 'tu-a2-1-1', 0, '2020-01-01')", [user]);
  const view = (await getStudy(user, (await startReview(user))!))!;
  expect((await send(view, correct(view))).next.status).toBe("done");
  const list = await getReviewList(user);
  expect([list.due.length, list.later.length]).toEqual([0, 1]);
});
