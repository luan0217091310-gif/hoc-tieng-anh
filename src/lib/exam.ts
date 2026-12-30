import type { Item, Part, TestSet } from "../../content/types.ts";

export type ExamSet = Exclude<TestSet, "luyen">;
export type ExamKind = "nghe-doc" | "noi" | "viet" | "vstep";
export type ExamMode = "that" | "luyen";
export const EXAM_MODES = ["that", "luyen"] as const;

/** Bố cục và thời gian theo cấu trúc ETS (TOEIC) và Quyết định 729/QĐ-BGDĐT (VSTEP bậc 3–5). */
export const EXAMS: Record<ExamSet, { kind: ExamKind; about: string; minutes: string; readingSeconds?: number }> = {
  "de-ngan": { kind: "nghe-doc", about: "50 câu, đủ bảy phần. Hợp để làm lần đầu hoặc khi ít thời gian.", minutes: "khoảng 35 phút", readingSeconds: 22 * 60 },
  "de-1": { kind: "nghe-doc", about: "200 câu, đúng số câu và thời gian như thi thật.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-2": { kind: "nghe-doc", about: "200 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "noi-1": { kind: "noi", about: "11 câu, cần micro và chỗ yên tĩnh.", minutes: "khoảng 20 phút" },
  "noi-2": { kind: "noi", about: "11 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 20 phút" },
  "viet-1": { kind: "viet", about: "8 câu: 5 câu tả ảnh, 2 email, 1 bài nêu ý kiến.", minutes: "khoảng 60 phút" },
  "viet-2": { kind: "viet", about: "8 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 60 phút" },
  "vstep-1": { kind: "vstep", about: "Đủ 4 kỹ năng bậc 3–5: Nghe 35 câu, Đọc 40 câu, Viết 2 bài, Nói 3 phần.", minutes: "khoảng 172 phút", readingSeconds: 60 * 60 },
};
export const EXAM_SETS = Object.keys(EXAMS) as ExamSet[];
export const isVstep = (set: ExamSet) => EXAMS[set].kind === "vstep";
export const isVstepPart = (part: Part) => part.startsWith("v");

export const LISTENING_PARTS: Part[] = ["p1", "p2", "p3", "p4", "vl1", "vl2", "vl3"];
export const isListening = (part: Part) => LISTENING_PARTS.includes(part);
/** Số giây để trả lời sau khi băng dừng, tính cho mỗi câu. */
export const answerSeconds = (part: Part) => (part === "p1" || part === "p2" ? 5 : part === "vl1" ? 10 : 8);
/** Số giây nhìn ảnh hoặc đọc trước câu hỏi. Khi thi thật, người ta tranh thủ đọc lúc băng nghỉ giữa các câu. */
export const LISTENING_PREP: Partial<Record<Part, number>> = { p1: 3, p2: 2, p3: 12, p4: 12, vl1: 5, vl2: 15, vl3: 20 };
export const WRITING_SECONDS: Partial<Record<Part, number>> = { w1: 8 * 60, w2: 10 * 60, w3: 30 * 60, vw1: 20 * 60, vw2: 40 * 60 };

/** Thời gian của một câu nói. Câu đọc to: 45 giây chuẩn bị, 45 giây đọc. */
export const speakingTime = (item: Item) => (item.kind === "speak" ? { prep: item.prep, seconds: item.seconds } : { prep: 45, seconds: 45 });

/** Trọng số mỗi câu của phần Nói và Viết (TOEIC theo ETS; VSTEP Viết 1/3 và 2/3, Nói đều nhau). */
export const maxPoints = (part: Part) =>
  part === "vw1" ? 1 : part === "vw2" ? 2 : part === "vs1" || part === "vs2" || part === "vs3" ? 1
    : part === "s5" || part === "w3" ? 5 : part === "w2" ? 4 : 3;

const round5 = (n: number) => Math.round(n / 5) * 5;
const roundHalf = (n: number) => Math.round(n * 2) / 2;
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

/** Phần Nói hoặc Viết TOEIC, thang 0 tới 200. `earned` là tổng điểm AI chấm theo từng câu. */
export function openRange(earned: number, max: number): Range {
  const middle = 200 * (max ? earned / max : 0);
  return { low: between(Math.round((middle - 20) / 10) * 10, 0, 200), high: between(Math.round((middle + 20) / 10) * 10, 0, 200) };
}

/** Khoảng ước tính thang 0–10 của VSTEP (làm tròn 0,5 điểm theo Quyết định 729/QĐ-BGDĐT). */
export function vstepRange(right: number, total: number): Range {
  const middle = 10 * (total ? right / total : 0);
  return { low: between(roundHalf(middle - 0.5), 0, 10), high: between(roundHalf(middle + 0.5), 0, 10) };
}

/** Quy đổi điểm trung bình thang 10 sang bậc VSTEP (Bậc 3/B1: 4,0–5,5; Bậc 4/B2: 6,0–8,0; Bậc 5/C1: 8,5–10,0). */
export function vstepBandLabel(score: number): string {
  if (score >= 8.5) return "Bậc 5 (C1)";
  if (score >= 6) return "Bậc 4 (B2)";
  if (score >= 4) return "Bậc 3 (B1)";
  return "Chưa tới Bậc 3";
}

export const formatVstep = (r: Range) => `${r.low.toFixed(1).replace(".", ",")}–${r.high.toFixed(1).replace(".", ",")}`;

export type VstepResult = { listening?: Range; reading?: Range; writing?: Range; speaking?: Range; overall?: Range };

export const scoreText = (r: { listening?: Range; reading?: Range; open?: Range; vstep?: VstepResult; practice?: boolean; parts?: { right: number; total: number }[] }) => {
  if (r.practice) {
    const total = r.parts?.reduce((n, p) => n + p.total, 0) ?? 0;
    const right = r.parts?.reduce((n, p) => n + p.right, 0) ?? 0;
    return total ? `Luyện: đúng ${right}/${total} câu` : "Luyện có gợi ý";
  }
  if (r.vstep) {
    if (r.vstep.overall) return `${formatVstep(r.vstep.overall)} / 10 (ước tính)`;
    if (r.vstep.listening && r.vstep.reading) {
      const avg = { low: roundHalf((r.vstep.listening.low + r.vstep.reading.low) / 2), high: roundHalf((r.vstep.listening.high + r.vstep.reading.high) / 2) };
      return `Nghe & Đọc: ${formatVstep(avg)} / 10`;
    }
  }
  return r.listening && r.reading ? `${r.listening.low + r.reading.low}–${r.listening.high + r.reading.high} điểm`
    : r.open ? `${r.open.low}–${r.open.high} trên 200` : "Chưa chấm điểm";
};
