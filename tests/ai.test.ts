import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { lessons } from "@content/index.ts";
import type { Item } from "@content/types.ts";
import { newUser, useTempDb } from "./may-thu.ts";

// Máy chủ giả đóng vai Anthropic: kiểm tra đường đi của dữ liệu, không kiểm tra chất lượng câu trả lời.
type Call = { model: string; system: { text: string }[]; messages: { content: string }[]; fallbacks: unknown };
let calls: Call[] = [];
let reply: (call: Call) => { status?: number; stop?: string; body: unknown };
const server = createServer((req, res) => {
  let raw = "";
  req.on("data", (d) => (raw += d)).on("end", () => {
    const call = JSON.parse(raw) as Call;
    calls.push(call);
    const { status = 200, stop = "end_turn", body } = reply(call);
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(status === 200
      ? { id: "msg_1", type: "message", role: "assistant", model: call.model, content: [{ type: "text", text: JSON.stringify(body) }], stop_reason: stop, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } }
      : { type: "error", error: { type: "authentication_error", message: "x" } }));
  });
});

vi.hoisted(() => { process.env.AI_DAILY = "3"; process.env.ANTHROPIC_API_KEY = "khoa-gia"; });
useTempDb();
const study = () => import("@/lib/study.ts");
let user = "";

beforeAll(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  await (await study()).getOpen("khoi-dong");
}, 30_000);
afterAll(() => { server.close(); });
beforeEach(async () => { calls = []; user = await newUser(); });

const find = <K extends Item["kind"]>(kind: K) => {
  for (const l of lessons) for (const i of l.items) if (!l.set && i.kind === kind) return { lesson: l, item: i as Extract<Item, { kind: K }> };
  throw new Error(kind);
};
async function openAt(kind: Item["kind"]) {
  const { startLesson, getStudy, submitAnswer } = await study();
  let view = (await getStudy(user, (await startLesson(user, find(kind).lesson.id))!))!;
  while (view.item!.kind !== kind) {
    const r = await submitAnswer(user, view.id, { position: view.position, answer: { type: "unknown" } });
    if (typeof r === "string") throw new Error(r);
    view = r.next;
  }
  return view;
}
const good = (note: { quote: string; hint: string; fix: string }[] = []) => ({ praise: "Có lý do rõ.", points: find("compose").item.points.map((_, index) => ({ index, ok: true })), notes: note, score: 0.8 });

it("góp ý bài viết: gửi đúng đề, bỏ lỗi AI bịa ra, không gửi thông tin người học", async () => {
  const { reviewDraft, submitAnswer } = await study();
  const view = await openAt("compose");
  reply = () => ({ body: good([{ quote: "She go", hint: "Xem lại động từ", fix: "She goes" }, { quote: "không có trong bài", hint: "x", fix: "y" }]) });
  const review = (await reviewDraft(user, view.id, view.position, "She go home."))!;
  expect(review).toMatchObject({ by: "ai", score: 0.8, notes: [{ quote: "She go", hint: "Xem lại động từ" }] });
  expect(review.notes[0].fix).toBeUndefined();
  expect(calls[0].messages[0].content).toContain("She go home.");
  expect(JSON.stringify(calls[0])).not.toContain(user);
  expect(calls[0].fallbacks).toBe("default");
  // Nộp nguyên bài vừa được xem thì dùng lại góp ý, không gọi AI lần hai.
  const r = await submitAnswer(user, view.id, { position: view.position, answer: { type: "text", text: "She go home." } });
  if (typeof r === "string") throw new Error(r);
  expect(calls).toHaveLength(1);
  expect(r.reveal).toMatchObject({ correct: true, review: { notes: [{ fix: "She goes" }] } });
});

it.each([["khóa hỏng", { status: 401, body: {} }], ["AI từ chối", { stop: "refusal", body: {} }]])("%s: vẫn góp ý theo quy tắc và nói rõ lý do", async (_, answer) => {
  const { reviewDraft } = await study();
  const view = await openAt("compose");
  reply = () => answer;
  const review = (await reviewDraft(user, view.id, view.position, "She go home."))!;
  expect(review.by).toBe("quy-tac");
  expect(review.notice).toBeTruthy();
});

it("hết lượt trong ngày thì chuyển sang quy tắc", async () => {
  const { reviewDraft } = await study();
  const view = await openAt("compose");
  reply = () => ({ body: good() });
  const by: string[] = [];
  for (let i = 0; i < 4; i++) by.push((await reviewDraft(user, view.id, view.position, `She goes home ${i}.`))!.by);
  expect(by).toEqual(["ai", "ai", "ai", "quy-tac"]);
});

it("đóng vai với AI: nối tiếp lời thoại, gom ý đã nói và gợi ý sửa", async () => {
  const { talkOn, submitAnswer } = await study();
  const view = await openAt("talk");
  const { item } = find("talk");
  reply = () => ({ body: { reply: "Sure, what time?", met: [0, 99], better: "I'd like to book.", why: "Lịch sự hơn.", over: true } });
  const r = (await talkOn(user, view.id, view.position, "I want book.", false))!;
  expect(r.tip).toEqual({ better: "I'd like to book.", why: "Lịch sự hơn." });
  expect(r.work).toMatchObject({ ai: true, over: true, met: [0] });
  expect(r.work.lines!.map((l) => l.text)).toEqual([item.turns[0].say, "I want book.", "Sure, what time?"]);
  // Câu AI vừa nghĩ ra chưa có tệp ghi sẵn nên trình duyệt đọc.
  expect(r.work.lines!.at(-1)!.say).toEqual([[item.voice, "Sure, what time?"]]);
  const done = await submitAnswer(user, view.id, { position: view.position, answer: { type: "done" } });
  if (typeof done === "string") throw new Error(done);
  expect(done.reveal!.review).toMatchObject({ by: "ai", notes: [{ quote: "I want book.", fix: "I'd like to book." }] });
});

it("chấm đề viết: cộng điểm theo trọng số, ra khoảng điểm", async () => {
  const { startExam, getExam, saveExam, gradeExam, getExamResult } = await import("@/lib/exam-store.ts");
  const exam = await getExam(user, await startExam(user, "viet-1"));
  if (!exam || exam === "done") throw new Error();
  const key = exam.steps[3].groups[0].items[0].key;
  await saveExam(user, exam.id, { step: 3, left: 0, over: false, answers: { [key]: "I think working from home is good." }, finish: true });
  reply = () => ({ body: { praise: "x", points: [], notes: [], score: 1 } });
  expect(await gradeExam(user, exam.id)).toBeNull();
  const r = (await getExamResult(user, exam.id))!;
  // Một bài 5 điểm trên tổng 5×3 + 2×4 + 5 = 28.
  expect(r.result.open).toEqual({ low: 20, high: 60 });
  expect(r.ungraded).toBe(0);
});
