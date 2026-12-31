import type { WhyNot } from "./types.ts";

/** Viết gọn lời giải theo bài: { "p5-1": [[ba lý do của câu 1], [câu 2], …] } thành mã câu đầy đủ. */
export const theoBai = (set: string, units: Record<string, string[][]>): WhyNot =>
  Object.fromEntries(Object.entries(units).flatMap(([unit, list]) => list.map((why, i) => [`${set}-${unit}-${i + 1}`, why])));
