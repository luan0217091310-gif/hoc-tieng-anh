import type { Line } from "../types.ts";

export const levels = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Level = typeof levels[number];
export const shows = ["Góc phố nhỏ", "Sau giờ tan ca", "Nghĩ thêm một chút"] as const;
export const showIndex = (level: Level) => level === "C1" ? 2 : level.startsWith("B") ? 1 : 0;
export type Episode = {
  slug: string;
  level: Level;
  topic: string;
  title: string;
  vi: string;
  script: Line[];
  vocab: [word: string, meaning: string][];
  questions: [question: string, answer: string, second: string, third: string, why: string][];
};
