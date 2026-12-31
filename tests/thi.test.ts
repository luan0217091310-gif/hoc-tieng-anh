import { beforeAll, beforeEach, expect, it } from "vitest";
import { PARTS } from "@content/types.ts";
import { sectionRange, scoreText } from "@/lib/exam.ts";
import { advanceClock, HIDDEN_SLEEP_MS, remainingSeconds, VISIBLE_SLEEP_MS, type ClockState } from "@/lib/exam-clock.ts";
import { PART_DETAILS } from "@/lib/exam-guide.ts";
import { getExam, getExamHint, getExamResult, getExams, saveExam, startExam, type ExamView, type RawAnswer } from "@/lib/exam-store.ts";
import { normalize } from "@/lib/grade.ts";
import { getAbilities, getOpen, getPartScores, getReviewList } from "@/lib/study.ts";
import { correct, itemOf, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

const items = (e: ExamView) => e.steps.flatMap((s) => s.groups.flatMap((g) => g.items));
const view = async (id: string) => { const e = await getExam(user, id); if (!e || e === "done") throw new Error(String(e)); return e; };
const right = (e: ExamView): Record<string, RawAnswer> => Object.fromEntries(items(e).map((i) => {
  const a = correct(i);
  return [i.key, a.type === "choice" ? a.index : a.type === "text" ? a.text : a.type === "speech" ? a.heard[0] : null];
}));
const save = (e: ExamView, answers: Record<string, RawAnswer>, extra = {}) => saveExam(user, e.id, { step: 3, left: 100, over: false, answers, ...extra });

it.each(["de-1", "de-2", "de-3", "de-4", "de-5", "de-6", "de-7", "de-8", "de-9", "de-10", "de-11", "de-12"] as const)("%s không kèm đáp án, lời thoại hay giải thích", async (set) => {
  const e = await view(await startExam(user, set));
  expect(items(e)).toHaveLength(200);
  expect(e.steps.map((s) => s.groups.at(-1)!.from + s.groups.at(-1)!.items.length - 1).at(-1)).toBe(200);
  const text = JSON.stringify(e);
  expect(text).not.toMatch(/"(explain|transcript|say|correct\w*)":/);
  for (const i of items(e)) { const it = itemOf(i.key); if (it.kind === "hear") expect(text).not.toContain(it.options[0]); }
});

it("dừng giữa chừng rồi vào lại còn nguyên chỗ, giờ, nhóm đọc, giai đoạn nghe và câu đã làm", async () => {
  const e = await view(await startExam(user, "de-ngan"));
  const key = items(e)[0].key;
  await save(e, { [key]: 2, "cau-la": 1 }, { group: 4, phase: "pick" });
  expect(await startExam(user, "de-ngan")).toBe(e.id);
  const again = await view(e.id);
  expect([again.step, again.group, again.phase, again.left, again.answers]).toEqual([3, 4, "pick", 100, { [key]: 2 }]);
  expect((await getOpen(user))[0]).toMatchObject({ kind: "exam", position: 1, total: 50 });
  expect(await getExam("nguoi-khac", e.id)).toBeNull();
});

it("làm đúng hết thì được khoảng điểm cao nhất, từng phần đúng số câu", async () => {
  const e = await view(await startExam(user, "de-ngan"));
  expect(await save(e, right(e), { finish: true })).toBe("done");
  const r = (await getExamResult(user, e.id))!;
  expect(r.result.listening!.high).toBe(495);
  expect(r.result.reading!.high).toBe(495);
  expect(r.result.parts.every((p) => p.right === p.total)).toBe(true);
  expect((await getPartScores(user)).reduce((n, p) => n + p.total, 0)).toBe(50);
  expect((await getExams(user)).past).toHaveLength(1);
  // Nộp lần hai không ghi thêm.
  expect(await save(e, {}, { finish: true })).toBe("done");
  expect((await getPartScores(user)).reduce((n, p) => n + p.total, 0)).toBe(50);
});

it("câu bỏ trống tính sai nhưng không kéo trình độ xuống, không vào danh sách ôn", async () => {
  const e = await view(await startExam(user, "de-ngan"));
  const first = items(e)[0];
  const good = right(e)[first.key] as number;
  await save(e, { [first.key]: (good + 1) % 4 }, { finish: true, over: true });
  const r = (await getExamResult(user, e.id))!;
  expect(r.result.over).toBe(true);
  expect(r.result.parts.reduce((n, p) => n + p.right, 0)).toBe(0);
  expect((await getReviewList(user)).later).toHaveLength(1);
  expect(Object.keys(await getAbilities(user))).toEqual(["nghe"]);
  const shown = r.groups[0].items[0];
  expect(shown.options!.filter((o) => o.mine || o.right)).toHaveLength(2);
});

it("đề nói và viết: thời gian đúng, chưa có AI thì không cho điểm", async () => {
  for (const set of ["noi-1", "noi-2"] as const) expect((await view(await startExam(user, set))).steps.map((s) => [s.part, s.prep, s.seconds]), set).toEqual([
    ["s1", 45, 45], ["s1", 45, 45], ["s2", 45, 30], ["s2", 45, 30], ["s3", 3, 15], ["s3", 3, 15], ["s3", 3, 30], ["s4", 45, 15], ["s4", 3, 15], ["s4", 3, 30], ["s5", 45, 60],
  ]);
  for (const set of ["viet-1", "viet-2"] as const) {
    const writing = await view(await startExam(user, set));
    expect(writing.steps.map((s) => [s.part, s.groups.length, s.seconds]), set).toEqual([["w1", 5, 480], ["w2", 1, 600], ["w2", 1, 600], ["w3", 1, 1800]]);
    await save(writing, right(writing), { finish: true });
    const r = (await getExamResult(user, writing.id))!;
    expect(r.result.open, set).toBeUndefined();
    expect(r.ungraded, set).toBe(8);
    expect(r.groups.flatMap((g) => g.items).every((i) => i.review!.points.every((p) => p.ok)), set).toBe(true);
  }
});

it("khoảng điểm nằm trong thang và tăng theo số câu đúng", () => {
  const list = [0, 25, 50, 75, 100].map((n) => sectionRange(n, 100));
  expect(list[0].low).toBe(5);
  expect(list[4].high).toBe(495);
  for (let i = 1; i < list.length; i++) expect(list[i].low).toBeGreaterThan(list[i - 1].low);
});

it("đồng hồ thi tính theo giờ thật khi tab bị ẩn và bị làm chậm nhịp", () => {
  let state: ClockState = { remainingMs: 480_000, last: { mono: 1_000, wall: 100_000, hidden: false } };
  // Chuyển sang tab khác sau 300 ms
  state = advanceClock(state, { mono: 1_300, wall: 100_300, hidden: true }).state;
  // Giả lập trình duyệt chỉ đánh thức mỗi 1,7 giây trong 70 giây (giống đo thật trên Edge)
  let t = 1_300;
  let w = 100_300;
  for (let i = 0; i < 41; i++) {
    t += 1_700; w += 1_700;
    state = advanceClock(state, { mono: t, wall: w, hidden: true }).state;
  }
  // Sau 5 phút, trình duyệt đánh thức mỗi 60 giây một lần
  for (let i = 0; i < 3; i++) {
    t += 60_000; w += 60_000;
    const step = advanceClock(state, { mono: t, wall: w, hidden: true });
    expect(step.slept).toBe(false);
    state = step.state;
  }
  // Quay lại tab thi
  t += 500; w += 500;
  state = advanceClock(state, { mono: t, wall: w, hidden: false }).state;
  const elapsed = t - 1_000;
  expect(state.remainingMs).toBe(480_000 - elapsed);
  expect(remainingSeconds(state.remainingMs)).toBe(Math.ceil((480_000 - elapsed) / 1000));
});

it("đồng hồ thi không trừ giờ khi máy ngủ hoặc đổi giờ hệ thống", () => {
  const start: ClockState = { remainingMs: 300_000, last: { mono: 5_000, wall: 1_000_000, hidden: false } };
  // Máy ngủ 2 phút lúc đang mở tab thi (Windows: cả mono và wall cùng nhảy)
  const visSleep = advanceClock(start, { mono: 5_000 + VISIBLE_SLEEP_MS + 60_000, wall: 1_000_000 + VISIBLE_SLEEP_MS + 60_000, hidden: false });
  expect(visSleep.slept).toBe(true);
  expect(visSleep.state.remainingMs).toBe(300_000);

  // Máy ngủ 3 phút lúc tab đang ẩn (vượt ngưỡng đánh thức 75 giây)
  const hiddenStart: ClockState = { remainingMs: 300_000, last: { mono: 5_000, wall: 1_000_000, hidden: true } };
  const hiddenSleep = advanceClock(hiddenStart, { mono: 5_000 + HIDDEN_SLEEP_MS + 60_000, wall: 1_000_000 + HIDDEN_SLEEP_MS + 60_000, hidden: false });
  expect(hiddenSleep.slept).toBe(true);
  expect(hiddenSleep.state.remainingMs).toBe(300_000);

  // macOS/Linux ngủ 5 phút: mono hầu như không tăng, wall nhảy 5 phút
  const unixSleep = advanceClock(start, { mono: 5_500, wall: 1_300_500, hidden: false });
  expect(unixSleep.slept).toBe(true);
  expect(unixSleep.state.remainingMs).toBe(300_000);

  // Giờ hệ thống lùi lại do đồng bộ NTP: đồng hồ vẫn trừ theo mono bình thường
  const ntpBack = advanceClock(start, { mono: 6_000, wall: 900_000, hidden: false });
  expect(ntpBack.slept).toBe(false);
  expect(ntpBack.state.remainingMs).toBe(299_000);

  // Chạm 0 thì dừng ở 0, không âm
  const nearEnd: ClockState = { remainingMs: 10_000, last: { mono: 1_000, wall: 100_000, hidden: true } };
  const zero = advanceClock(nearEnd, { mono: 31_000, wall: 130_000, hidden: false });
  expect(zero.state.remainingMs).toBe(0);
  expect(remainingSeconds(zero.state.remainingMs)).toBe(0);
});

it("chế độ Thi như thật chặn gợi ý; chế độ Luyện có gợi ý trả đúng gợi ý và không lộ đáp án hay bài mẫu", async () => {
  for (const set of ["de-ngan", "noi-1", "viet-1"] as const) {
    const strictId = await startExam(user, set, "that");
    const strictExam = await view(strictId);
    expect(strictExam.mode).toBe("that");
    expect(JSON.stringify(strictExam)).not.toMatch(/"(hint|hints|explain|transcript|model|correct\w*)":/);
    const firstKey = items(strictExam)[0].key;
    expect(await getExamHint(user, strictId, firstKey)).toBe("forbidden");

    const practiceId = await startExam(user, set, "luyen");
    expect(practiceId).not.toBe(strictId);
    const practiceExam = await view(practiceId);
    expect(practiceExam.mode).toBe("luyen");
    // Gợi ý không được gửi kèm đề.
    expect(JSON.stringify(practiceExam)).not.toMatch(/"(hint|hints|explain|transcript|model|correct\w*)":/);

    for (const item of items(practiceExam)) {
      const hint = await getExamHint(user, practiceId, item.key);
      if (!hint || hint === "forbidden") throw new Error(`Thiếu gợi ý cho ${item.key}`);
      expect(hint.hint.length).toBeGreaterThan(10);
      const joined = ` ${normalize(`${hint.point} ${hint.hint} ${hint.tips.join(" ")}`)} `;
      const raw = itemOf(item.key);
      if (raw.kind === "choice" || raw.kind === "hear") {
        const ans = normalize(raw.options[0]);
        if (ans.length >= 3) expect(joined, `${item.key} lộ đáp án "${ans}"`).not.toContain(` ${ans} `);
      }
      if (raw.kind === "hear" && raw.prompt) {
        const promptNorm = normalize(raw.prompt[1]);
        if (promptNorm.length >= 3) expect(joined, `${item.key} lộ lời thoại`).not.toContain(` ${promptNorm} `);
      }
      if (raw.kind === "speak" || raw.kind === "compose") {
        const modelNorm = normalize(raw.model);
        expect(joined, `${item.key} lộ bài mẫu`).not.toContain(` ${modelNorm.slice(0, 30)} `);
      }
    }
    // Người khác không lấy được gợi ý của lượt này.
    expect(await getExamHint("nguoi-khac", practiceId, firstKey)).toBeNull();
  }
});

it("chế độ Luyện có gợi ý không quy ra điểm TOEIC và không cập nhật trình độ", async () => {
  const practiceId = await startExam(user, "de-ngan", "luyen");
  const e = await view(practiceId);
  expect(await save(e, right(e), { finish: true })).toBe("done");
  const r = (await getExamResult(user, practiceId))!;
  expect(r.mode).toBe("luyen");
  expect(r.result.practice).toBe(true);
  expect(r.result.listening).toBeUndefined();
  expect(r.result.reading).toBeUndefined();
  expect(r.result.parts.reduce((n, p) => n + p.right, 0)).toBe(50);
  expect(scoreText(r.result)).toContain("Luyện:");
  expect(await getAbilities(user)).toEqual({});
});

it("hướng dẫn đủ cả 15 phần thi TOEIC với đủ 7 mục", () => {
  for (const part of PARTS) {
    const info = PART_DETAILS[part];
    expect(info.what.length).toBeGreaterThan(15);
    expect(info.standardCount.length).toBeGreaterThan(2);
    expect(info.time.length).toBeGreaterThan(5);
    expect(info.scoring.length).toBeGreaterThan(10);
    expect(info.steps.length).toBeGreaterThanOrEqual(3);
    expect(info.pitfalls.length).toBeGreaterThanOrEqual(2);
    expect(info.sample.answer.length).toBeGreaterThan(5);
    expect(info.sample.why.length).toBeGreaterThan(10);
  }
});
