import { choice, type Lesson } from "../types.ts";
import { basics } from "./basics.ts";
import { beginner } from "./beginner.ts";
import { elementary } from "./elementary.ts";
import { intermediate } from "./intermediate.ts";
import { upper } from "./upper.ts";
import { advanced } from "./advanced.ts";

export const grammar = [basics[0], ...beginner, ...elementary, basics[1], ...intermediate, ...upper, basics[2], ...advanced];
export const lessonId = (slug: string) => "np-" + slug;

// Bộ tính độ khó hiện chỉ có A2–B2. Nhãn hiển thị luôn lấy từ chủ điểm.
export const grammarLessons: Lesson[] = grammar.map(g => ({
  id: lessonId(g.slug), skill: "tu", topic: "doi-song",
  level: g.level === "A1" ? "A2" : g.level === "C1" ? "B2" : g.level,
  title: g.title, hook: g.practice[0][0], tip: { text: "", examples: [] },
  items: g.practice.map(([sentence, options, , reason], i) =>
    choice(g.title, { sentence }, options, reason, { id: lessonId(g.slug) + "-" + (i + 1) })),
}));
