import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import { lessonItemIds, run } from "@/lib/db.ts";
import { getExam, saveExam, startExam } from "@/lib/exam-store.ts";
import { formatStudyTime, getStudyStats90, getToeicAnalysis, MIN_PART_SAMPLE, recentDays, STATS_DAYS } from "@/lib/stats.ts";
import { getOpen } from "@/lib/study.ts";
import { correct, newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

// Mốc thời gian cố định: 15:00 giờ Việt Nam (08:00 UTC) ngày 20/06/2026 để tính ngày chính xác.
const NOW = Date.UTC(2026, 5, 20, 8, 0, 0);
const DAY = 86_400_000;

async function insertLessonRun(opts: {
  id: string;
  userId: string;
  lessonId: string;
  startedAt: number;
  stepMs: number;
  leadMs: number;
  rightCount: number;
  kind?: "lesson" | "preview";
  status?: "open" | "done";
  withRetry?: boolean;
}) {
  const lesson = lessons.find((l) => l.id === opts.lessonId)!;
  const ids = lessonItemIds(lesson.id, lesson.items);
  const kind = opts.kind ?? "lesson";
  const status = opts.status ?? "done";
  const firstEnd = opts.startedAt + opts.leadMs + Math.max(0, ids.length - 1) * opts.stepMs;
  const endAt = opts.withRetry ? firstEnd + 25_000 : firstEnd;
  const score = opts.rightCount / ids.length;

  await run(
    "INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, position, status, before, score, started_at, updated_at, data) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, NULL)",
    [opts.id, opts.userId, kind, lesson.skill, lesson.id, JSON.stringify(ids), ids.length, status, score, opts.startedAt, endAt],
  );

  for (let i = 0; i < ids.length; i++) {
    const ok = i < opts.rightCount ? 1 : 0;
    const at = opts.startedAt + opts.leadMs + i * opts.stepMs;
    await run(
      "INSERT INTO answers (study_id, position, user_id, item_id, given, correct, first, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)",
      [opts.id, i, opts.userId, ids[i], JSON.stringify({ kind: "choice", index: ok ? 0 : 1 }), ok, at],
    );
  }
  if (opts.withRetry && opts.rightCount < ids.length) {
    // Một lần làm lại câu sai ở cuối bài (first = 0): không được tăng số câu đã làm.
    await run(
      "INSERT INTO answers (study_id, position, user_id, item_id, given, correct, first, created_at) VALUES (?, ?, ?, ?, ?, 1, 0, ?)",
      [opts.id, ids.length, opts.userId, ids[opts.rightCount], JSON.stringify({ kind: "choice", index: 0 }), endAt],
    );
  }
}

it("tài khoản mới: trả đủ 90 ngày trống và ghi chưa đủ dữ liệu TOEIC", async () => {
  const stats = await getStudyStats90(user, NOW);
  expect(stats.days).toHaveLength(STATS_DAYS);
  expect(stats.days.at(-1)!.day).toBe("2026-06-20");
  expect(stats.activeDays).toBe(0);
  expect(stats.totalLessons).toBe(0);
  expect(stats.totalQuestions).toBe(0);
  expect(stats.totalSeconds).toBe(0);
  expect(stats.bySkill.every((s) => s.lessons === 0 && s.questions === 0 && s.seconds === 0)).toBe(true);

  const toeic = await getToeicAnalysis(user, NOW);
  expect(toeic.totalQuestions).toBe(0);
  expect(toeic.parts).toEqual([]);
  expect(toeic.weakestPart).toBeNull();
  expect(toeic.patterns).toEqual([]);
  expect(toeic.nextSteps).toEqual([]);
});

it("thống kê 90 ngày khớp hoàn toàn với số đếm tay (gồm bài học, làm lại, đề thi có câu bỏ trống, bỏ preview và dữ liệu > 90 ngày)", async () => {
  // 1) Hôm nay (2026-06-20): làm xong toeic-p5-1 (8 câu tu: 5 đúng, 3 sai) + 1 lần làm lại (first = 0).
  // Thời gian: câu đầu 30s + 7 khoảng * 40s + 1 lần làm lại 25s = 335s.
  await insertLessonRun({
    id: "st-today",
    userId: user,
    lessonId: "toeic-p5-1",
    startedAt: NOW - 10 * 60_000,
    leadMs: 30_000,
    stepMs: 40_000,
    rightCount: 5,
    withRetry: true,
  });

  // 2) 3 ngày trước (2026-06-17): làm xong toeic-p6-1 (4 câu doc: 4 đúng, 0 sai).
  // Thời gian: câu đầu 45s + 3 khoảng * 60s = 225s.
  await insertLessonRun({
    id: "st-3d",
    userId: user,
    lessonId: "toeic-p6-1",
    startedAt: NOW - 3 * DAY - 10 * 60_000,
    leadMs: 45_000,
    stepMs: 60_000,
    rightCount: 4,
  });

  // 3) Bài xem thử hôm nay (kind = 'preview'): phải bị loại trừ.
  await insertLessonRun({
    id: "st-preview",
    userId: user,
    lessonId: "toeic-p5-2",
    startedAt: NOW - 5 * 60_000,
    leadMs: 30_000,
    stepMs: 30_000,
    rightCount: 8,
    kind: "preview",
  });

  // 4) Bài làm từ 100 ngày trước: ngoài cửa sổ 90 ngày, phải bị loại trừ.
  await insertLessonRun({
    id: "st-old",
    userId: user,
    lessonId: "toeic-p3-1",
    startedAt: NOW - 100 * DAY,
    leadMs: 30_000,
    stepMs: 30_000,
    rightCount: 6,
  });

  // 5) 10 ngày trước (2026-06-10): thi thử Đề rút gọn trong 20 phút, trả lời 5 câu đầu phần nghe (3 đúng, 2 sai), 45 câu còn lại bỏ trống.
  const examId = await startExam(user, "de-ngan");
  const view = await getExam(user, examId);
  if (!view || view === "done") throw new Error("Không mở được đề thử");
  const firstFive = view.steps.flatMap((s) => s.groups.flatMap((g) => g.items)).slice(0, 5);
  const examAnswers: Record<string, number> = {};
  firstFive.forEach((item, idx) => {
    const rightAns = correct(item);
    if (rightAns.type !== "choice") throw new Error("Cần câu trắc nghiệm");
    examAnswers[item.key] = idx < 3 ? rightAns.index : (rightAns.index + 1) % 4;
  });
  await saveExam(user, examId, { step: 0, left: 600, over: false, answers: examAnswers, finish: true });
  const examFinish = NOW - 10 * DAY;
  const examStart = examFinish - 20 * 60_000;
  await run("UPDATE studies SET started_at = ?, updated_at = ? WHERE id = ?", [examStart, examFinish, examId]);
  await run("UPDATE answers SET created_at = ? WHERE study_id = ?", [examFinish, examId]);

  const stats = await getStudyStats90(user, NOW);
  expect(stats.activeDays).toBe(3);
  expect(stats.totalLessons).toBe(2);
  expect(stats.totalQuestions).toBe(8 + 4 + 5);
  expect(stats.totalRight).toBe(5 + 4 + 3);
  expect(stats.totalGraded).toBe(17);
  expect(stats.totalSeconds).toBe(335 + 225 + 1200);

  const byDay = new Map(stats.days.map((d) => [d.day, d]));
  expect(byDay.get("2026-06-20")).toMatchObject({ questions: 8, right: 5, graded: 8, seconds: 335 });
  expect(byDay.get("2026-06-20")!.sessions).toHaveLength(1);
  expect(byDay.get("2026-06-17")).toMatchObject({ questions: 4, right: 4, graded: 4, seconds: 225 });
  expect(byDay.get("2026-06-10")).toMatchObject({ questions: 5, right: 3, graded: 5, seconds: 1200 });
  expect(byDay.get("2026-06-19")).toMatchObject({ questions: 0, right: 0, graded: 0, seconds: 0, sessions: [] });

  const bySkill = new Map(stats.bySkill.map((s) => [s.skill, s]));
  expect(bySkill.get("tu")).toMatchObject({ lessons: 1, questions: 8, right: 5, graded: 8, seconds: 335 });
  expect(bySkill.get("doc")).toMatchObject({ lessons: 1, questions: 4, right: 4, graded: 4, seconds: 225 });
  expect(bySkill.get("nghe")).toMatchObject({ lessons: 0, questions: 5, right: 3, graded: 5, seconds: 1200 });
  expect(bySkill.get("noi")).toMatchObject({ lessons: 0, questions: 0, right: 0, graded: 0, seconds: 0 });
  expect(bySkill.get("viet")).toMatchObject({ lessons: 0, questions: 0, right: 0, graded: 0, seconds: 0 });
});

it("phân tích TOEIC xếp phần yếu lên đầu, tách phần chưa đủ dữ liệu và gợi ý đúng bài nên luyện tiếp", async () => {
  // Part 5: 2/8 đúng (25%, đủ mẫu >= 4).
  await insertLessonRun({
    id: "t-p5",
    userId: user,
    lessonId: "toeic-p5-1",
    startedAt: NOW - 2 * DAY,
    leadMs: 20_000,
    stepMs: 30_000,
    rightCount: 2,
  });
  // Part 6: 3/4 đúng (75%, đủ mẫu >= 4).
  await insertLessonRun({
    id: "t-p6",
    userId: user,
    lessonId: "toeic-p6-1",
    startedAt: NOW - DAY,
    leadMs: 20_000,
    stepMs: 30_000,
    rightCount: 3,
  });
  // Part 3: chỉ làm 2 câu (0/2 đúng -> chưa đủ mẫu < MIN_PART_SAMPLE).
  const p3 = lessons.find((l) => l.id === "toeic-p3-1")!;
  const p3Ids = lessonItemIds(p3.id, p3.items).slice(0, 2);
  await run(
    "INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, position, status, before, score, started_at, updated_at, data) VALUES ('t-p3', ?, 'lesson', 'nghe', 'toeic-p3-1', ?, 2, 'open', NULL, NULL, ?, ?, NULL)",
    [user, JSON.stringify(lessonItemIds(p3.id, p3.items)), NOW - 3600_000, NOW - 3500_000],
  );
  for (let i = 0; i < 2; i++) {
    await run(
      "INSERT INTO answers (study_id, position, user_id, item_id, given, correct, first, created_at) VALUES ('t-p3', ?, ?, ?, '{\"kind\":\"choice\",\"index\":1}', 0, 1, ?)",
      [i, user, p3Ids[i], NOW - 3550_000 + i * 20_000],
    );
  }

  const analysis = await getToeicAnalysis(user, NOW);
  expect(analysis.totalQuestions).toBe(8 + 4 + 2);
  expect(analysis.parts.map((p) => [p.part, p.right, p.total, p.enough])).toEqual([
    ["p5", 2, 8, true],
    ["p6", 3, 4, true],
    ["p3", 0, 2, false],
  ]);
  expect(analysis.weakestPart?.part).toBe("p5");
  expect(analysis.patterns.length).toBeGreaterThan(0);
  expect(analysis.patterns.some((pt) => pt.part === "p5" && pt.wrong > 0)).toBe(true);
  // Gợi ý bài luyện tiếp theo từ Part 5 (chưa học toeic-p5-2) và Part 6 (chưa học toeic-p6-2), không kết luận Part 3 khi < MIN_PART_SAMPLE.
  expect(analysis.nextSteps.map((s) => s.part)).toEqual(["p5", "p6"]);
  expect(analysis.nextSteps[0].lesson.id).toBe("toeic-p5-2");
  expect(analysis.nextSteps[0].reason).toContain("25%");
  expect(analysis.recentPractice.map((r) => r.title)).toHaveLength(2);
  expect(MIN_PART_SAMPLE).toBe(4);
});

it("định dạng thời gian học và chuỗi ngày Việt Nam chính xác", () => {
  expect(formatStudyTime(0)).toBe("0 phút");
  expect(formatStudyTime(42)).toBe("dưới 1 phút");
  expect(formatStudyTime(125)).toBe("2 phút");
  expect(formatStudyTime(3600)).toBe("1 giờ");
  expect(formatStudyTime(5400)).toBe("1 giờ 30 phút");

  const { keys } = recentDays(90, NOW);
  expect(keys).toHaveLength(90);
  expect(keys[0]).toBe("2026-03-23");
  expect(keys.at(-1)).toBe("2026-06-20");
});
