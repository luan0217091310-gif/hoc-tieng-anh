import { beforeAll, beforeEach, expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import type { Skill } from "@content/types.ts";
import { lessonItemIds, run } from "@/lib/db.ts";
import { abilityUpsert, getOpen, getProfile } from "@/lib/study.ts";
import { getWeek, getWeeks, isMonday, mondayOf } from "@/lib/tuan.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
let user = "";
beforeAll(async () => { await getOpen("khoi-dong"); }, 30_000);
beforeEach(async () => { user = await newUser(); });

// Thứ Tư 24/6/2026, 15 giờ ở Việt Nam. Tuần này bắt đầu từ thứ Hai 22/6.
const NOW = Date.UTC(2026, 5, 24, 8), DAY = 86_400_000;
const week = async (monday: string) => getWeek(user, (await getProfile(user))!, monday, NOW);

let n = 0;
async function learn(lessonId: string, at: number, rights: boolean[], before: number | null = null) {
  const lesson = lessons.find((l) => l.id === lessonId)!;
  const ids = lessonItemIds(lesson.id, lesson.items).slice(0, rights.length), id = `tuan-${++n}`;
  expect(ids).toHaveLength(rights.length);
  await run("INSERT INTO studies (id, user_id, kind, skill, lesson_id, queue, position, status, before, score, started_at, updated_at, data) VALUES (?, ?, 'lesson', ?, ?, ?, ?, 'done', ?, ?, ?, ?, NULL)",
    [id, user, lesson.skill, lesson.id, JSON.stringify(ids), ids.length, before, rights.filter(Boolean).length / ids.length, at, at + ids.length * 40_000]);
  for (const [i, ok] of rights.entries())
    await run("INSERT INTO answers (study_id, position, user_id, item_id, given, correct, first, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)",
      [id, i, user, ids[i], JSON.stringify({ kind: "choice", index: ok ? 0 : 1 }), ok ? 1 : 0, at + (i + 1) * 30_000]);
}
const able = (skill: Skill, value: number) => { const { sql, args } = abilityUpsert(user, skill, value); return run(sql, args); };
/** Đã đo trình độ thì số đo mới được coi là thật, không phải ước lượng. */
const placed = (skill: Skill, at: number) => run("INSERT INTO studies (id, user_id, kind, skill, queue, status, before, started_at, updated_at) VALUES (?, ?, 'placement', ?, '[]', 'done', NULL, ?, ?)", [`do-${++n}`, user, skill, at, at]);

it("tuần tính từ thứ Hai theo giờ Việt Nam", () => {
  expect(mondayOf(NOW)).toBe("2026-06-22");
  // 0 giờ 30 sáng thứ Hai ở Việt Nam vẫn là Chủ nhật theo giờ quốc tế.
  expect(mondayOf(Date.UTC(2026, 5, 21, 17, 30))).toBe("2026-06-22");
  expect(mondayOf(Date.UTC(2026, 5, 21, 16, 30))).toBe("2026-06-15");
  expect(isMonday("2026-06-22", NOW)).toBe(true);
  for (const bad of ["2026-06-23", "2026-06-29", "abc", "2026-13-45", undefined, ["2026-06-22"]]) expect(isMonday(bad, NOW), String(bad)).toBe(false);
});

it("chưa học gì: tuần trống, không bịa số, không gợi ý ép", async () => {
  const w = await week("2026-06-22");
  expect(w).toMatchObject({ current: true, empty: true, moved: [], unknown: [], solid: [], next: null, sessions: [] });
  expect(w.stats.days.map((d) => d.day)).toEqual(["2026-06-22", "2026-06-23", "2026-06-24", "2026-06-25", "2026-06-26", "2026-06-27", "2026-06-28"]);
  expect(await getWeeks(user)).toEqual([]);
});

it("mới học một ngày: đếm đúng bài, chưa đủ dữ liệu thì ghi chưa đo và gợi ý đo", async () => {
  await able("tu", 120);
  await learn("toeic-p5-1", NOW - DAY, [true, true, true, false], 118);
  const w = await week("2026-06-22");
  expect(w.empty).toBe(false);
  expect(w.stats).toMatchObject({ totalLessons: 1, totalQuestions: 4, totalRight: 3, activeDays: 1 });
  expect(w.sessions).toHaveLength(1);
  expect(w.moved).toEqual([]);
  expect(w.unknown).toEqual(["tu"]);
  expect(w.next).toEqual({ kind: "do", skill: "tu" });
  expect(await getWeeks(user)).toEqual([{ monday: "2026-06-22", questions: 4, words: 0 }]);
});

it("học nhiều tuần: mỗi tuần lấy đúng số đo đầu và cuối tuần của nó, chỗ yếu nhất có lý do", async () => {
  await placed("tu", NOW - 30 * DAY);
  // Tuần 8/6: từ 100 lên 110. Tuần 15/6: không học. Tuần 22/6: từ 110 lên 111, chưa đủ để gọi là nhích.
  await learn("toeic-p5-1", Date.UTC(2026, 5, 9, 8), [true, true, true, true, true, true, true, true], 100);
  for (const [i, id] of ["toeic-p5-2", "toeic-p5-3"].entries()) await learn(id, NOW - 2 * DAY + i * 3_600_000, Array(8).fill(false), 110);
  await able("tu", 111);
  const [old, blank, now] = [await week("2026-06-08"), await week("2026-06-15"), await week("2026-06-22")];
  expect(old.moved).toEqual([{ skill: "tu", from: 100, to: 110, up: true }]);
  expect(old.next).toBeNull();
  expect(blank.empty).toBe(true);
  expect(now.moved).toEqual([{ skill: "tu", from: 110, to: 111, up: false }]);
  expect(now.solid).toEqual([]);
  expect(now.next).toMatchObject({ kind: "loi" });
  if (now.next?.kind === "loi") expect(now.next.wrong).toBeGreaterThanOrEqual(2);
  expect((await getWeeks(user)).map((w) => w.monday)).toEqual(["2026-06-22", "2026-06-08"]);
});

it("đúng liền năm câu cùng loại mới gọi là vững, ôn từ cũng tính là có học", async () => {
  await learn("toeic-p5-1", Date.UTC(2026, 5, 16, 8), Array(8).fill(true), 100);
  await learn("toeic-p5-2", Date.UTC(2026, 5, 17, 8), Array(8).fill(true), 104);
  await learn("toeic-p5-3", Date.UTC(2026, 5, 18, 8), Array(8).fill(true), 108);
  const w = await week("2026-06-15");
  expect(w.solid.length).toBeLessThanOrEqual(3);
  for (const s of w.solid) expect(s.right).toBeGreaterThan(0);
  expect(w.next).toBeNull();

  await run("INSERT INTO word_days (user_id, day, seen, hits) VALUES (?, '2026-06-03', 12, 9)", [user]);
  const words = await week("2026-06-01");
  expect(words.empty).toBe(false);
  expect(words.extra.words).toBe(12);
  expect((await getWeeks(user)).at(-1)).toEqual({ monday: "2026-06-01", questions: 0, words: 12 });
});
