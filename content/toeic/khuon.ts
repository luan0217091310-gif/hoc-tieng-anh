import { choice, type Choice, type Hear, type Lesson, type Level, type Line, type Part, type Passage, type TestSet, type Topic, type Voice } from "../types.ts";

/* Cách viết gọn cho câu hỏi TOEIC. Đáp án đúng luôn viết đầu tiên. */

export type Q = [point: string, ask: string, options: Choice["options"], explain: string];

export const p1 = (image: string, voice: Voice, options: [string, string, string, string], explain: string): Hear =>
  ({ kind: "hear", point: "Part 1: tả ảnh", image, voice, options, explain });

export const p2 = (point: string, prompt: Line, voice: Voice, options: [string, string, string], explain: string): Hear =>
  ({ kind: "hear", point: `Part 2: ${point}`, prompt, voice, options, explain });

export const p5 = (point: string, sentence: string, options: Choice["options"], explain: string): Choice => choice(point, { sentence }, options, explain);

export const questions = (qs: Q[], extra: { audio?: Line[]; passage?: Passage; more?: Passage[] } = {}) =>
  qs.map(([point, ask, options, explain]) => choice(point, { ask }, options, explain, extra));

export const blanks = (passage: Passage, qs: [point: string, options: Choice["options"], explain: string][]) =>
  qs.map(([point, options, explain], i) => choice(point, { ask: `Blank [${i + 1}]` }, options, explain, { passage }));

const SKILL = { p1: "nghe", p2: "nghe", p3: "nghe", p4: "nghe", p5: "tu", p6: "doc", p7: "doc" } as const;

/** Một nhóm câu trong đề thi thử. Nhóm nghe dùng chung một đoạn, nhóm đọc dùng chung bài đọc. */
export const unit = (set: TestSet, part: keyof typeof SKILL, n: number, level: Level, topic: Topic, items: Lesson["items"]): Lesson => ({
  id: `${set}-${part}-${n}`, skill: SKILL[part], level, topic, title: `Part ${part[1]}, nhóm ${n}`, hook: "", tip: { text: "", examples: [] },
  part: part as Part, set, items,
});
