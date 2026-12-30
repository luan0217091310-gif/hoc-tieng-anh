import type { Item, Part, TestSet } from "../../content/types.ts";

export type ExamSet = Exclude<TestSet, "luyen">;
export type ExamKind = "nghe-doc" | "noi" | "viet";
export type ExamMode = "that" | "luyen";
export const EXAM_MODES = ["that", "luyen"] as const;

/** Bố cục và thời gian theo cấu trúc ETS công bố; đề rút gọn giữ đúng nhịp từng câu nhưng ít câu hơn. */
export const EXAMS: Record<ExamSet, { kind: ExamKind; about: string; minutes: string; readingSeconds?: number }> = {
  "de-ngan": { kind: "nghe-doc", about: "50 câu, đủ bảy phần. Hợp để làm lần đầu hoặc khi ít thời gian.", minutes: "khoảng 35 phút", readingSeconds: 22 * 60 },
  "de-1": { kind: "nghe-doc", about: "200 câu, đúng số câu và thời gian như thi thật.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "noi-1": { kind: "noi", about: "11 câu, cần micro và chỗ yên tĩnh.", minutes: "khoảng 20 phút" },
  "noi-2": { kind: "noi", about: "11 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 20 phút" },
  "viet-1": { kind: "viet", about: "8 câu: 5 câu tả ảnh, 2 email, 1 bài nêu ý kiến.", minutes: "khoảng 60 phút" },
  "viet-2": { kind: "viet", about: "8 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 60 phút" },
};
export const EXAM_SETS = Object.keys(EXAMS) as ExamSet[];

export const LISTENING_PARTS: Part[] = ["p1", "p2", "p3", "p4"];
export const isListening = (part: Part) => LISTENING_PARTS.includes(part);
/** Số giây để trả lời sau khi băng dừng, tính cho mỗi câu. */
export const answerSeconds = (part: Part) => (part === "p1" || part === "p2" ? 5 : 8);
/** Số giây nhìn ảnh hoặc đọc trước câu hỏi. Khi thi thật, người ta tranh thủ đọc lúc băng nghỉ giữa các câu. */
export const LISTENING_PREP: Partial<Record<Part, number>> = { p1: 3, p2: 2, p3: 12, p4: 12 };
export const WRITING_SECONDS: Partial<Record<Part, number>> = { w1: 8 * 60, w2: 10 * 60, w3: 30 * 60 };

/** Thời gian của một câu nói. Câu đọc to: 45 giây chuẩn bị, 45 giây đọc. */
export const speakingTime = (item: Item) => (item.kind === "speak" ? { prep: item.prep, seconds: item.seconds } : { prep: 45, seconds: 45 });

/** Trọng số mỗi câu của phần Nói và Viết theo thang điểm ETS công bố cho từng câu. */
export const maxPoints = (part: Part) => (part === "s5" || part === "w3" ? 5 : part === "w2" ? 4 : 3);

const round5 = (n: number) => Math.round(n / 5) * 5;
const between = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

export type Range = { low: number; high: number };

/**
 * ETS không công bố bảng đổi số câu đúng ra điểm, nên ở đây chia đều theo tỉ lệ đúng và luôn đưa ra một khoảng.
 * Đề càng ít câu thì khoảng càng rộng.
 */
export function sectionRange(right: number, total: number): Range {
  const middle = 5 + 490 * (total ? right / total : 0);
  const spread = total >= 90 ? 30 : 65;
  return { low: between(round5(middle - spread), 5, 495), high: between(round5(middle + spread), 5, 495) };
}

/** Phần Nói hoặc Viết, thang 0 tới 200. `earned` là tổng điểm AI chấm theo từng câu. */
export function openRange(earned: number, max: number): Range {
  const middle = 200 * (max ? earned / max : 0);
  return { low: between(Math.round((middle - 20) / 10) * 10, 0, 200), high: between(Math.round((middle + 20) / 10) * 10, 0, 200) };
}

export const scoreText = (r: { listening?: Range; reading?: Range; open?: Range; practice?: boolean; parts?: { right: number; total: number }[] }) => {
  if (r.practice) {
    const total = r.parts?.reduce((n, p) => n + p.total, 0) ?? 0;
    const right = r.parts?.reduce((n, p) => n + p.right, 0) ?? 0;
    return total ? `Luyện: đúng ${right}/${total} câu` : "Luyện có gợi ý";
  }
  return r.listening && r.reading ? `${r.listening.low + r.reading.low}–${r.listening.high + r.reading.high} điểm`
    : r.open ? `${r.open.low}–${r.open.high} trên 200` : "Chưa chấm điểm";
};
