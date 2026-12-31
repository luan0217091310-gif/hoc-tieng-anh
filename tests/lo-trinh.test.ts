import { describe, expect, it } from "vitest";
import { lessonsA1 } from "@content/a1/index.ts";
import { lessons } from "@content/index.ts";
import { LEVELS, SKILLS, type Level, type Skill } from "@content/types.ts";
import {
  buildPlan, FROM_ZERO, nextReview, placementStep, reached, REVIEW_DAYS, studyLevel, targetAbility, toeicEstimate, updateAbility,
  type Abilities, type Finished, type PlanInput,
} from "@/lib/engine.ts";

const even = (value: number): Abilities => Object.fromEntries(SKILLS.map((s) => [s, value]));
const input = (extra: Partial<PlanInput> = {}): PlanInput => ({ abilities: even(150), goal: "toeic", toeic: 650, topics: [], finished: [], dueReviews: 0, ...extra });
const skillsOf = (i: PlanInput, n: number) => buildPlan(i, lessons, n).flatMap((s) => (s.kind === "lesson" ? s.lesson.skill : []));

function place(size: number, answer: (level: Level) => boolean) {
  const results: Record<Level, boolean[]> = { A1: [], A2: [], B1: [], B2: [], C1: [] };
  for (let asked = 0; ; asked++) {
    const step = placementStep(results, size);
    if (step.done) return { value: step.value, asked };
    results[step.level].push(answer(step.level));
  }
}

describe("xếp trình độ", () => {
  it.each([[null, 0], ["A1", 1], ["A2", 2], ["B1", 3], ["B2", 4], ["C1", 5]] as const)("người biết tới %s được xếp đúng %s", (level, known) => {
    for (const size of [3, 4]) {
      const { value, asked } = place(size, (l) => LEVELS.indexOf(l) < known);
      expect(reached(value)).toBe(level);
      expect(asked).toBeLessThanOrEqual(size * 3);
    }
  });

  it("đoán bừa cả bài thì hiếm khi lọt lên B1", () => {
    let seed = 7;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const runs = Array.from({ length: 4000 }, () => reached(place(4, () => random() < 0.25).value));
    expect(runs.filter((r) => r === "B1" || r === "B2" || r === "C1").length / 4000).toBeLessThan(0.07);
  });
});

describe("tăng giảm độ khó", () => {
  it("học tốt thì lên, đoán bừa thì không", () => {
    let good = 150, guess = 150;
    for (let i = 0; i < 40; i++) {
      good = updateAbility(good, "B1", i % 10 !== 0, 0.25);
      guess = updateAbility(guess, "B1", i % 4 === 0, 0.25);
    }
    expect(good).toBeGreaterThan(200);
    expect(guess).toBeLessThan(150);
  });

  const done = (score: number, level: Level = "B1", skill: Skill = "nghe"): Finished => ({ lessonId: `x${Math.random()}`, skill, level, score });
  it("hai bài quá khó thì lùi, xong hai bài dễ thì quay lại mức cũ", () => {
    expect(studyLevel(150, "nghe", [done(0.4), done(0.2)])).toEqual({ level: "A2", shift: "down" });
    expect(studyLevel(150, "nghe", [done(0.8, "A2"), done(1, "A2"), done(0.4), done(0.2)]).level).toBe("B1");
  });
  it("hai bài đúng gần hết thì tiến, hụt thì quay về", () => {
    expect(studyLevel(150, "nghe", [done(1), done(1)])).toEqual({ level: "B2", shift: "up" });
    expect(studyLevel(150, "nghe", [done(0.2, "B2"), done(1), done(1)]).level).toBe("B1");
  });
});

describe("lộ trình", () => {
  it("đã đạt B2 ở cả năm kỹ năng thì tiếp tục học C1", () => {
    expect(targetAbility(null, even(320))).toBe(400);
    expect(studyLevel(250, "nghe", [1, 2].map(n => ({
      lessonId: String(n), level: "B2", skill: "nghe", score: 1,
    })))).toEqual({level: "C1", shift: "up"});
    const plan = buildPlan(input({abilities: even(320), toeic: null, goal: "giao-tiep"}), lessons, 12);
    const next = plan.flatMap(p => p.kind === "lesson" ? [p.lesson] : []);
    expect(new Set(next.map(l => l.skill))).toEqual(new Set(SKILLS));
    expect(next.every(l => l.level === "C1")).toBe(true);
  });
  it("kỹ năng yếu được xếp nhiều bài hơn, các kỹ năng khác vẫn có mặt", () => {
    const list = skillsOf(input({ abilities: { ...even(230), noi: 60 }, goal: "giao-tiep" }), 12);
    const count = (s: Skill) => list.filter((x) => x === s).length;
    expect(list[0]).toBe("noi");
    for (const s of SKILLS.filter((x) => x !== "noi")) expect(count("noi")).toBeGreaterThan(count(s));
    expect(new Set(list).size).toBeGreaterThanOrEqual(4);
  });

  it("đọc B1, nói A2 thì nhận bài khác mức nhau", () => {
    const plan = buildPlan(input({ abilities: { ...even(150), doc: 220, noi: 60 } }), lessons, 12);
    const levels = (s: Skill) => new Set(plan.flatMap((p) => (p.kind === "lesson" && p.lesson.skill === s ? p.lesson.level : [])));
    expect(levels("doc")).toEqual(new Set(["B2"]));
    expect(levels("noi")).toEqual(new Set(["A2"]));
  });

  it("mục tiêu đổi thì thứ tự đổi", () => {
    const share = (goal: PlanInput["goal"]) => skillsOf(input({ goal }), 10).filter((s) => s === "noi").length;
    expect(share("giao-tiep")).toBeGreaterThan(share("toeic"));
  });

  it("đủ câu đến hạn thì ôn trước, ít câu thì học bài mới", () => {
    expect(buildPlan(input({ dueReviews: 6 }), lessons, 3)[0].kind).toBe("review");
    expect(buildPlan(input({ dueReviews: 2 }), lessons, 3)[0].kind).toBe("lesson");
  });

  it("ưu tiên chủ đề đã chọn và luôn nói lý do", () => {
    const plan = buildPlan(input({ topics: ["du-lich"] }), lessons, 5);
    expect(plan.every((p) => p.reason.length > 20)).toBe(true);
    expect(plan.some((p) => p.kind === "lesson" && p.lesson.topic === "du-lich" && p.reason.includes("Du lịch"))).toBe(true);
  });

  it("học hết mọi bài vẫn có bài kế tiếp, là bài lâu chưa gặp", () => {
    const finished = lessons.map((l) => ({ lessonId: l.id, skill: l.skill, level: l.level, score: 0.8 }));
    const plan = buildPlan(input({ finished }), lessons, 3);
    expect(plan).toHaveLength(3);
    const first = plan[0];
    if (first.kind !== "lesson") throw new Error();
    const ofSkill = finished.filter((f) => f.skill === first.lesson.skill);
    expect(first.lesson.id).toBe(ofSkill.at(-1)!.lessonId);
  });

  it("chưa đo kỹ năng nào vẫn xếp được bài", () => expect(buildPlan(input({ abilities: {} }), lessons, 5)).toHaveLength(5));
});

describe("người mới bắt đầu", () => {
  const zero = (extra: Partial<PlanInput> = {}) => input({ abilities: even(FROM_ZERO), goal: "giao-tiep", toeic: null, ...extra });
  const lessonOf = (plan: ReturnType<typeof buildPlan>) => plan.flatMap((p) => (p.kind === "lesson" ? [p.lesson] : []));

  it("mỗi chặng có đủ năm kỹ năng, tám chặng thành bốn mươi bài", () => {
    expect(lessonsA1).toHaveLength(40);
    for (const s of SKILLS) expect(lessonsA1.filter((l) => l.skill === s).map((l) => l.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${s}-a1-${n}`));
  });
  it("chỉ nhận bài A1, đúng thứ tự từng bài, chủ đề yêu thích không làm đảo", () => {
    const list = lessonOf(buildPlan(zero({ topics: ["du-lich"] }), lessons, 15));
    expect(new Set(list.map((l) => l.level))).toEqual(new Set(["A1"]));
    for (const s of SKILLS) {
      const mine = list.filter((l) => l.skill === s).map((l) => l.id);
      expect(mine).toEqual(mine.map((_, i) => `${s}-a1-${i + 1}`));
    }
  });
  it("mốc đầu tiên là A2, không đòi B1 ngay", () => expect(reached(targetAbility(null, even(FROM_ZERO)))).toBe("A2"));
  it("làm đúng đều thì lên dần tới A1; học hết bài A1 thì sang A2", () => {
    let value = FROM_ZERO;
    for (let i = 0; i < 80; i++) value = updateAbility(value, "A1", i % 10 !== 0, 0.25);
    expect(reached(value)).toBe("A1");
    const finished = lessonsA1.map((l): Finished => ({ lessonId: l.id, skill: l.skill, level: "A1", score: 0.85 }));
    expect(new Set(lessonOf(buildPlan(zero({ finished }), lessons, 10)).map((l) => l.level))).toEqual(new Set(["A2"]));
  });
  it("mới đúng hết hai bài đầu thì chưa nhảy lên A2", () => {
    const done = (n: number): Finished[] => Array.from({ length: n }, (_, i) => ({ lessonId: `tu-a1-${i + 1}`, skill: "tu", level: "A1", score: 1 }));
    expect(studyLevel(FROM_ZERO, "tu", done(2)).level).toBe("A1");
    expect(studyLevel(FROM_ZERO, "tu", done(6))).toEqual({ level: "A2", shift: "up" });
  });
  it("lời giải thích nói đúng lý do: vừa lùi về A1, hay vừa đúng sáu bài A1", () => {
    const done = (level: Level, score: number, n: number): Finished[] => Array.from({ length: n }, (_, i) => ({ lessonId: `tu-${level.toLowerCase()}-${i + 1}`, skill: "tu", level, score }));
    const reason = (value: number, finished: Finished[]) => buildPlan(zero({ abilities: { ...even(value), tu: value }, finished }), lessons, 60).flatMap((s) => (s.kind === "lesson" && s.lesson.skill === "tu" ? [s.reason] : []))[0];
    expect(reason(30, done("A2", 0.3, 2))).toContain("gần đây sai hơn nửa, lùi về A1");
    expect(reason(FROM_ZERO, done("A1", 1, 6))).toContain("Sáu bài");
    expect(reason(150, done("B1", 1, 2))).toContain("Hai bài");
  });
  it("không quy ra điểm TOEIC khi chưa tới A1", () => expect(toeicEstimate(even(FROM_ZERO))).toBeNull());
  it("người học cũ đang ở 30 điểm vẫn học tiếp bài A2 như trước", () => expect(studyLevel(30, "doc", []).level).toBe("A2"));
});

describe("TOEIC", () => {
  it("khớp bảng ETS tại các mốc", () => {
    const at = (v: number) => { const e = toeicEstimate(even(v))!; return e.listening + e.reading; };
    expect(at(100)).toBe(225);
    expect(at(200)).toBe(550);
    expect(at(300)).toBe(785);
    expect(at(400)).toBe(945);
    expect(at(500)).toBe(at(400));
  });
  it("không ước tính khi chưa đo đủ", () => expect(toeicEstimate({ nghe: 200, doc: 200 })).toBeNull());
  it("mục tiêu cao hơn cần trình độ cao hơn", () => {
    const list = [450, 550, 650, 750, 850].map((t) => targetAbility(t, {}));
    expect(list).toEqual([...list].sort((a, b) => a - b));
    expect(reached(targetAbility(550, {}))).toBe("B1");
  });
});

it("ôn lại: nhớ thì giãn dần rồi thôi, quên thì bắt đầu lại", () => {
  let state: ReturnType<typeof nextReview> = nextReview(0, false);
  const days = [state!.days];
  while ((state = nextReview(state!.box, true))) days.push(state.days);
  expect(days).toEqual(REVIEW_DAYS);
  expect(nextReview(3, false)).toEqual({ box: 0, days: 1 });
});
