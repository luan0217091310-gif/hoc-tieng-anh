import { expect, test } from "vitest";
import { grammar, grammarLessons } from "@content/ngu-phap/index.ts";
import { grammarLevels } from "@content/ngu-phap/types.ts";
import { getLessonStatus, getReviewList, getStudy, startLesson, submitAnswer } from "@/lib/study.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();

test("mỗi chủ điểm có sơ đồ, hai ví dụ và câu hỏi riêng", () => {
  const seen = new Set<string>();
  expect(grammar).toHaveLength(30);
  expect(new Set(grammar.map(g => g.slug)).size).toBe(30);
  expect(new Set(grammar.map(g => g.level))).toEqual(new Set(grammarLevels));
  for (const g of grammar) {
    expect(grammarLevels).toContain(g.level);
    expect(g.parts.length).toBeGreaterThanOrEqual(2);
    expect(new Set(g.parts.map(part => part[1])).size).toBe(g.parts.length);
    expect(g.parts.every(part => part.length === 2 && part.every(Boolean))).toBe(true);
    expect([g.use, g.formula, g.vi, ...g.example, g.pitfall, g.hint].every(Boolean)).toBe(true);
    expect(g.practice.length).toBeGreaterThanOrEqual(8);
    expect(g.practice.length).toBeLessThanOrEqual(10);
    for (const [sentence, options, clue, reason] of g.practice) {
      expect(seen.has(sentence), sentence).toBe(false);
      seen.add(sentence);
      expect(sentence.split("___")).toHaveLength(2);
      expect(new Set(options).size).toBe(4);
      expect(clue).not.toBe(reason);
      expect(clue && reason).toBeTruthy();
      expect([g.hint, clue].join(" ")).not.toContain("“" + options[0] + "”");
    }
  }
});

test("các chủ điểm đều mở được, không gửi lời giải trước, lưu câu dở và xếp ôn câu sai", async () => {
  const user = await newUser();
  for (const lesson of grammarLessons) {
    const id = await startLesson(user, lesson.id);
    const study = await getStudy(user, id!);
    expect(study?.item?.key).toBe(lesson.items[0].id);
    expect(JSON.stringify(study)).not.toContain(lesson.items[0].explain);
    expect(JSON.stringify(study)).not.toContain("correctIndex");
  }
  const lesson = grammarLessons[0];
  const id = await startLesson(user, lesson.id);
  const outcome = await submitAnswer(user, id!, { position: 0, answer: { type: "unknown" } });
  expect(typeof outcome).toBe("object");
  expect(await startLesson(user, lesson.id)).toBe(id);
  expect((await getStudy(user, id!))?.item?.key).toBe(lesson.items[1].id);
  expect((await getLessonStatus(user)).get(lesson.id)?.open?.position).toBe(1);
  expect((await getReviewList(user)).later[0].point).toBe(lesson.title);
  expect((await getReviewList(await newUser())).later).toHaveLength(0);
});
