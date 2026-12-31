import type { Part } from "@content/types.ts";

/** Một câu trích cần tô, kèm số câu hỏi dùng nó. */
export type Mark = { n: number; quote: string };
export type Slice = { text: string; from: number; /** Các câu hỏi có chứng cứ ở đây. */ on: number[]; /** Các câu hỏi có chứng cứ bắt đầu đúng ở đây. */ starts: number[] };

/** Cắt một đoạn chữ theo các câu trích, kể cả khi hai câu hỏi cùng dựa vào một chỗ hoặc chồng lên nhau. */
export function slices(text: string, marks: Mark[]): Slice[] {
  const spans = marks.flatMap(({ n, quote }) => { const from = text.indexOf(quote); return from < 0 ? [] : [{ n, from, to: from + quote.length }]; });
  const cuts = [...new Set([0, text.length, ...spans.flatMap((s) => [s.from, s.to])])].sort((a, b) => a - b);
  return cuts.slice(0, -1).map((from, i) => ({
    text: text.slice(from, cuts[i + 1]), from,
    on: spans.filter((s) => s.from <= from && s.to >= cuts[i + 1]).map((s) => s.n),
    starts: spans.filter((s) => s.from === from).map((s) => s.n),
  }));
}

export type Timed = { key: string; part: Part; from: number; count: number };
/** `extra`: số giây nhiều hơn nhịp chung của đề, âm là nhanh hơn. */
export type Slow = Timed & { seconds: number; extra: number };

/** Dưới chừng này giây thì mới lướt qua, chưa tính là đã làm. */
const GLANCE = 5;

/** Ba nhóm câu tốn nhiều giờ hơn nhịp chung nhất. `pace` là số giây đề cho mỗi câu. */
export const slowest = (groups: Timed[], times: Record<string, number>, pace: number): Slow[] =>
  groups.flatMap((g) => { const seconds = Math.round(times[g.key] ?? 0); return seconds < GLANCE ? [] : [{ ...g, seconds, extra: Math.round(seconds - pace * g.count) }]; })
    .sort((a, b) => b.extra - a.extra).slice(0, 3);

/** 200 thành "3 phút 20 giây". */
export function spent(seconds: number): string {
  const m = Math.floor(seconds / 60), s = Math.round(seconds % 60);
  return [m && `${m} phút`, (s || !m) && `${s} giây`].filter(Boolean).join(" ");
}
export const span = (from: number, count: number) => (count > 1 ? `Câu ${from}–${from + count - 1}` : `Câu ${from}`);
