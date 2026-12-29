import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { lessons } from "@content/index.ts";
import type { Item } from "@content/types.ts";
import { all, one, run } from "@/lib/db.ts";
import { newUser, useTempDb } from "./may-thu.ts";

// Máy chủ giả đóng vai Anthropic: kiểm tra đường đi của dữ liệu, không kiểm tra chất lượng câu trả lời.
type Call = { model: string; system: { text: string }[]; messages: { content: string }[]; fallbacks: unknown };
type Usage = { input_tokens: number; output_tokens: number; cache_read_input_tokens?: number; cache_creation_input_tokens?: number };
let calls: Call[] = [];
let reply: (call: Call) => { status?: number; stop?: string; body: unknown; usage?: Usage };
const server = createServer((req, res) => {
  let raw = "";
  req.on("data", (d) => (raw += d)).on("end", () => {
    const call = JSON.parse(raw) as Call;
    calls.push(call);
    const { status = 200, stop = "end_turn", body, usage = { input_tokens: 1, output_tokens: 1 } } = reply(call);
    const errType = status === 429 ? "rate_limit_error" : "authentication_error";
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(status === 200
      ? { id: "msg_1", type: "message", role: "assistant", model: call.model, content: [{ type: "text", text: JSON.stringify(body) }], stop_reason: stop, stop_sequence: null, usage }
      : { type: "error", error: { type: errType, message: "x" } }));
  });
});

vi.hoisted(() => { process.env.AI_DAILY = "3"; process.env.AI_DAILY_TOTAL = "50"; process.env.ANTHROPIC_API_KEY = "khoa-gia"; });
useTempDb();
const study = () => import("@/lib/study.ts");
let user = "";

beforeAll(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  await (await study()).getOpen("khoi-dong");
}, 30_000);
afterAll(() => { server.close(); });
beforeEach(async () => {
  calls = [];
  process.env.AI_DAILY = "3";
  process.env.AI_DAILY_TOTAL = "50";
  await run("DELETE FROM ai_usage");
  await run("DELETE FROM ai_site_usage").catch(() => {});
  await run("DELETE FROM ai_calls").catch(() => {});
  user = await newUser();
});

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

it("trần chung mỗi ngày của cả trang chặn được việc tạo nhiều tài khoản để vượt mức", async () => {
  const { reviewDraft, startLesson, getStudy, submitAnswer } = await study();
  process.env.AI_DAILY = "3";
  process.env.AI_DAILY_TOTAL = "4";
  reply = () => ({ body: good() });

  const openFor = async (u: string) => {
    let view = (await getStudy(u, (await startLesson(u, find("compose").lesson.id))!))!;
    while (view.item!.kind !== "compose") {
      const r = await submitAnswer(u, view.id, { position: view.position, answer: { type: "unknown" } });
      if (typeof r === "string") throw new Error(r);
      view = r.next;
    }
    return view;
  };

  const v1 = await openFor(user);
  for (let i = 0; i < 3; i++) expect((await reviewDraft(user, v1.id, v1.position, `User1 draft ${i}.`))!.by).toBe("ai");

  const user2 = await newUser();
  const v2 = await openFor(user2);
  expect((await reviewDraft(user2, v2.id, v2.position, "User2 draft 1."))!.by).toBe("ai");
  const capped = (await reviewDraft(user2, v2.id, v2.position, "User2 draft 2."))!;
  expect(capped.by).toBe("quy-tac");
  expect(capped.notice).toMatch(/cả trang|hết lượt/i);

  const user3 = await newUser();
  const v3 = await openFor(user3);
  expect((await reviewDraft(user3, v3.id, v3.position, "User3 draft 1."))!.by).toBe("quy-tac");
  expect(calls).toHaveLength(4);
});

it("lỗi AI không trừ lượt của người học; trần chung chỉ hoàn khi lỗi chưa tốn tiền", async () => {
  const { reviewDraft } = await study();
  process.env.AI_DAILY = "3";
  process.env.AI_DAILY_TOTAL = "5";
  const view = await openAt("compose");

  // 401 và 429 chưa tốn tiền: hoàn cả lượt cá nhân lẫn trần chung.
  reply = () => ({ status: 401, body: {} });
  expect((await reviewDraft(user, view.id, view.position, "Fail 401."))!.by).toBe("quy-tac");
  expect((await one<{ count: number }>("SELECT count FROM ai_site_usage"))!.count).toBe(0);
  reply = () => ({ status: 429, body: {} });
  expect((await reviewDraft(user, view.id, view.position, "Fail 429."))!.by).toBe("quy-tac");
  expect((await one<{ count: number }>("SELECT count FROM ai_site_usage"))!.count).toBe(0);

  // Refusal đã có phản hồi từ AI: hoàn lượt người học nhưng giữ trần chung.
  reply = () => ({ stop: "refusal", body: {} });
  expect((await reviewDraft(user, view.id, view.position, "Fail refusal."))!.by).toBe("quy-tac");
  expect((await one<{ count: number }>("SELECT count FROM ai_usage WHERE user_id = ?", [user]))!.count).toBe(0);
  expect((await one<{ count: number }>("SELECT count FROM ai_site_usage"))!.count).toBe(1);

  // Người học vẫn còn nguyên đủ 3 lượt AI của mình.
  reply = () => ({ body: good() });
  for (let i = 0; i < 3; i++) expect((await reviewDraft(user, view.id, view.position, `Good draft ${i}.`))!.by).toBe("ai");
  expect((await reviewDraft(user, view.id, view.position, "Good draft 4."))!.by).toBe("quy-tac");
});

it("AI dừng vì max_tokens vẫn tính vào trần chung để chặn tốn tiền, nhưng không trừ lượt người học", async () => {
  const { reviewDraft } = await study();
  process.env.AI_DAILY = "10";
  process.env.AI_DAILY_TOTAL = "2";
  const view = await openAt("compose");
  reply = () => ({ stop: "max_tokens", body: good(), usage: { input_tokens: 500, output_tokens: 16000 } });

  const results = [];
  for (let i = 0; i < 5; i++) results.push((await reviewDraft(user, view.id, view.position, `Long draft ${i}.`))!);
  // Chỉ gọi tới AI tối đa 2 lần đúng bằng trần chung AI_DAILY_TOTAL=2.
  expect(calls).toHaveLength(2);
  expect(results.every((r) => r.by === "quy-tac")).toBe(true);
  expect(results[2].notice).toMatch(/cả trang|hết lượt/i);
  expect((await one<{ count: number }>("SELECT count FROM ai_site_usage"))!.count).toBe(2);
  expect((await one<{ count: number }>("SELECT count FROM ai_usage WHERE user_id = ?", [user]))!.count).toBe(0);
  expect(await all("SELECT ok, output_tokens FROM ai_calls")).toMatchObject([
    { ok: 0, output_tokens: 16000 },
    { ok: 0, output_tokens: 16000 },
  ]);
});

it("lỗi ghi bảng ai_calls không làm mất câu trả lời hợp lệ của AI", async () => {
  const { reviewDraft } = await study();
  const view = await openAt("compose");
  reply = () => ({ body: good(), usage: { input_tokens: 10, output_tokens: 5 } });
  await run("CREATE TRIGGER fail_ai_calls BEFORE INSERT ON ai_calls BEGIN SELECT RAISE(ABORT, 'disk full'); END");
  try {
    const review = (await reviewDraft(user, view.id, view.position, "Valid answer."))!;
    expect(review.by).toBe("ai");
    expect(review.score).toBe(0.8);
  } finally {
    await run("DROP TRIGGER IF EXISTS fail_ai_calls");
  }
});

it("ghi lại số token đã dùng theo từng lượt gọi AI", async () => {
  const { reviewDraft } = await study();
  const view = await openAt("compose");
  reply = () => ({
    body: good(),
    usage: { input_tokens: 120, output_tokens: 45, cache_read_input_tokens: 30, cache_creation_input_tokens: 10 },
  });
  expect((await reviewDraft(user, view.id, view.position, "Token check sentence."))!.by).toBe("ai");

  const rows = await all<{ user_id: string; kind: string; input_tokens: number; output_tokens: number; cache_read_tokens: number; cache_creation_tokens: number; ok: number }>(
    "SELECT user_id, kind, input_tokens, output_tokens, cache_read_tokens, cache_creation_tokens, ok FROM ai_calls");
  expect(rows).toMatchObject([{
    user_id: user, kind: "review", input_tokens: 120, output_tokens: 45, cache_read_tokens: 30, cache_creation_tokens: 10, ok: 1,
  }]);
});

it("đóng vai bằng AI bị lỗi giữa chừng thì lùi sang kịch bản, giữ nguyên lời thoại và nói rõ đã đổi sang quy tắc", async () => {
  const { getStudy, submitAnswer, talkOn } = await study();
  const view = await openAt("talk");
  const { item } = find("talk");

  // Lượt 1: AI trả lời bình thường và đánh dấu đạt ý đầu tiên.
  reply = () => ({ body: { reply: "Of course, what date would you like?", met: [0], better: "", why: "", over: false } });
  const r1 = (await talkOn(user, view.id, view.position, "Hello, I want to check in.", false))!;
  expect(r1.work.ai).toBe(true);
  expect(r1.work.lines!.map((l) => l.text)).toEqual([item.turns[0].say, "Hello, I want to check in.", "Of course, what date would you like?"]);

  // Lượt 2: AI hỏng giữa chừng -> lùi sang kịch bản ở lượt chưa đạt (turns[1]), không mất lời thoại cũ.
  reply = () => ({ status: 401, body: {} });
  const r2 = (await talkOn(user, view.id, view.position, "Banana.", false))!;
  expect(r2.work.ai).toBe(false);
  expect(r2.work.notice).toMatch(/quy tắc|kịch bản/i);
  expect(r2.work.lines!.map((l) => l.text)).toEqual([item.turns[0].say, "Hello, I want to check in.", "Of course, what date would you like?"]);
  expect(r2.unclear).toEqual({ hint: item.turns[1].hint, sample: item.turns[1].sample });
  // Thoát ra vào lại vẫn giữ lời thoại, trạng thái quy tắc và thông báo.
  const reloaded = (await getStudy(user, view.id))!;
  expect(reloaded.item!.work!.ai).toBe(false);
  expect(reloaded.item!.work!.notice).toMatch(/quy tắc|kịch bản/i);
  expect(reloaded.item!.work!.lines).toHaveLength(3);

  // Nói tiếp các lượt còn lại theo kịch bản mà không gọi AI nữa.
  const callsBefore = calls.length;
  let work = r2.work;
  for (let i = 1; i < item.turns.length; i++) {
    work = (await talkOn(user, view.id, view.position, item.turns[i].sample, false))!.work;
  }
  expect(calls).toHaveLength(callsBefore);
  expect(work.over).toBe(true);
  expect(work.lines!.at(-1)!.text).toBe(item.bye);
  expect(work.lines!.some((l) => l.text === "Of course, what date would you like?")).toBe(true);

  const done = await submitAnswer(user, view.id, { position: view.position, answer: { type: "done" } });
  if (typeof done === "string") throw new Error(done);
  expect(done.reveal!.review!.by).toBe("quy-tac");
  expect(done.reveal!.review!.notice).toMatch(/quy tắc|kịch bản/i);
});

it("đóng vai: hết trần chung giữa chừng khi đang nói hợp lệ vẫn đi tiếp được, và không lỗi khi đã đủ ý", async () => {
  const { talkOn } = await study();
  process.env.AI_DAILY_TOTAL = "1";
  const view = await openAt("talk");
  const { item } = find("talk");
  // Lượt 1 dùng hết trần 1 lượt của cả trang, đánh dấu đủ mọi ý nhưng chưa kết thúc.
  reply = () => ({ body: { reply: "Anything else I can help with?", met: item.goals.map((_, i) => i), better: "", why: "", over: false } });
  const r1 = (await talkOn(user, view.id, view.position, "All done.", false))!;
  expect(r1.work.ai).toBe(true);

  // Lượt 2 hết trần chung -> lùi sang quy tắc và kết thúc gọn bằng lời chào kết (item.bye), không lỗi chỉ số.
  const r2 = (await talkOn(user, view.id, view.position, "No, thank you.", false))!;
  expect(r2.work.ai).toBe(false);
  expect(r2.work.over).toBe(true);
  expect(r2.work.notice).toMatch(/hết lượt.*quy tắc/i);
  expect(r2.work.lines!.map((l) => l.text)).toEqual([item.turns[0].say, "All done.", "Anything else I can help with?", "No, thank you.", item.bye]);
});

it("gọi song song nhiều lượt không vượt quá trần chung AI_DAILY_TOTAL", async () => {
  const { reviewDraft } = await study();
  process.env.AI_DAILY = "10";
  process.env.AI_DAILY_TOTAL = "3";
  const view = await openAt("compose");
  reply = () => ({ body: good() });

  const results = await Promise.all(
    Array.from({ length: 6 }, (_, i) => reviewDraft(user, view.id, view.position, `Parallel text ${i}.`)),
  );
  expect(results.filter((r) => r?.by === "ai")).toHaveLength(3);
  expect(results.filter((r) => r?.by === "quy-tac")).toHaveLength(3);
  expect(calls).toHaveLength(3);
});

it("scripts/tao-am-thanh.ts dùng đúng biến DATABASE_TOKEN", () => {
  const src = readFileSync("scripts/tao-am-thanh.ts", "utf8");
  expect(src).toContain("process.env.DATABASE_TOKEN");
  expect(src).not.toContain("DATABASE_AUTH_TOKEN");
});
