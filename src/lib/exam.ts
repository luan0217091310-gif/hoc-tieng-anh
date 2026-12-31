import type { Item, Part, TestSet } from "../../content/types.ts";

export type ExamSet = Exclude<TestSet, "luyen">;
export type ExamKind = "nghe-doc" | "noi" | "viet" | "vstep" | "ielts";
export type ExamMode = "that" | "luyen";
export const EXAM_MODES = ["that", "luyen"] as const;

/** Bố cục và thời gian theo cấu trúc ETS (TOEIC), Quyết định 729/QĐ-BGDĐT (VSTEP bậc 3–5) và mô tả đề IELTS Academic trên ielts.org. */
export const EXAMS: Record<ExamSet, { kind: ExamKind; about: string; minutes: string; readingSeconds?: number }> = {
  "de-ngan": { kind: "nghe-doc", about: "50 câu, đủ bảy phần. Hợp để làm lần đầu hoặc khi ít thời gian.", minutes: "khoảng 35 phút", readingSeconds: 22 * 60 },
  "de-1": { kind: "nghe-doc", about: "200 câu, đúng số câu và thời gian như thi thật.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-2": { kind: "nghe-doc", about: "200 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-3": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: văn phòng, công tác, nhà hàng, bảo trì.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-4": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: nhân sự, tuyển dụng, giao hàng, du lịch.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-5": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: tài chính, ngân hàng, bán lẻ, sự kiện.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-6": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: sản xuất, kho vận, công nghệ, khách sạn.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-7": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: bất động sản, xây dựng, y tế, hội thảo.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-8": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: tiếp thị, quảng cáo, truyền thông, xuất nhập khẩu.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-9": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: dịch vụ khách hàng, bảo hành, giáo dục, thư viện.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-10": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: hàng không, giao thông, thể thao, cộng đồng.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-11": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: nông nghiệp sạch, năng lượng, kiến trúc, thiết kế.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "de-12": { kind: "nghe-doc", about: "200 câu mới. Chủ đề: hợp đồng, pháp lý doanh nghiệp, hội nghị quốc tế, khởi nghiệp.", minutes: "khoảng 2 giờ", readingSeconds: 75 * 60 },
  "noi-1": { kind: "noi", about: "11 câu, cần micro và chỗ yên tĩnh.", minutes: "khoảng 20 phút" },
  "noi-2": { kind: "noi", about: "11 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 20 phút" },
  "viet-1": { kind: "viet", about: "8 câu: 5 câu tả ảnh, 2 email, 1 bài nêu ý kiến.", minutes: "khoảng 60 phút" },
  "viet-2": { kind: "viet", about: "8 câu mới, cùng cách thi với đề số 1.", minutes: "khoảng 60 phút" },
  "vstep-1": { kind: "vstep", about: "Đủ 4 kỹ năng bậc 3–5: Nghe 35 câu, Đọc 40 câu, Viết 2 bài, Nói 3 phần.", minutes: "khoảng 172 phút", readingSeconds: 60 * 60 },
  "ielts-1": { kind: "ielts", about: "Đủ 4 kỹ năng: Nghe 40 câu, Đọc 40 câu, Viết 2 bài, Nói 3 phần.", minutes: "khoảng 2 giờ 45 phút", readingSeconds: 60 * 60 },
};
export const EXAM_SETS = Object.keys(EXAMS) as ExamSet[];

/** Kỳ thi mà một đề hoặc một phần thuộc về. VSTEP và IELTS thi liền bốn kỹ năng, TOEIC tách riêng từng đề. */
export type Family = "toeic" | "vstep" | "ielts";
export const FAMILIES: Record<Family, { name: string; href: string; /** Thang điểm cao nhất của một kỹ năng, dùng cho đề bốn kỹ năng. */ top: number }> = {
  toeic: { name: "TOEIC", href: "/toeic", top: 495 }, vstep: { name: "VSTEP", href: "/vstep", top: 10 }, ielts: { name: "IELTS", href: "/ielts", top: 9 },
};
export const familyOf = (set: ExamSet): Family => { const { kind } = EXAMS[set]; return kind === "vstep" || kind === "ielts" ? kind : "toeic"; };
export const partFamily = (part: Part): Family => (part[0] === "v" ? "vstep" : part[0] === "i" ? "ielts" : "toeic");
/** Trong đề bốn kỹ năng, chữ thứ hai của mã phần cho biết kỹ năng: l nghe, r đọc, w viết, s nói. */
export const isFourSkill = (part: Part, skill: "l" | "r" | "w" | "s") => part[1] === skill;

export const LISTENING_PARTS: Part[] = ["p1", "p2", "p3", "p4", "vl1", "vl2", "vl3", "il1", "il2", "il3", "il4"];
export const isListening = (part: Part) => LISTENING_PARTS.includes(part);
/** Số giây để trả lời sau khi băng dừng, tính cho mỗi câu. */
export const answerSeconds = (part: Part) => (part === "p1" || part === "p2" ? 5 : part === "vl1" ? 10 : 8);
/** Số giây nhìn ảnh hoặc đọc trước câu hỏi. Khi thi thật, người ta tranh thủ đọc lúc băng nghỉ giữa các câu. */
export const LISTENING_PREP: Partial<Record<Part, number>> = { p1: 3, p2: 2, p3: 12, p4: 12, vl1: 5, vl2: 15, vl3: 20, il1: 25, il2: 25, il3: 30, il4: 30 };
export const WRITING_SECONDS: Partial<Record<Part, number>> = { w1: 8 * 60, w2: 10 * 60, w3: 30 * 60, vw1: 20 * 60, vw2: 40 * 60, iw1: 20 * 60, iw2: 40 * 60 };

/** Thời gian của một câu nói. Câu đọc to: 45 giây chuẩn bị, 45 giây đọc. */
export const speakingTime = (item: Item) => (item.kind === "speak" ? { prep: item.prep, seconds: item.seconds } : { prep: 45, seconds: 45 });

/** Trọng số mỗi câu của phần Nói và Viết. TOEIC theo ETS. VSTEP và IELTS: Viết bài 2 gấp đôi bài 1. Nói IELTS: ba phần nặng như nhau, phần 1 và 3 có bốn câu nên bài nói dài tính bằng bốn. */
export const maxPoints = (part: Part) =>
  part === "vw1" || part === "iw1" ? 1 : part === "vw2" || part === "iw2" ? 2 : part === "is2" ? 4 : isFourSkill(part, "s") ? 1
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

/** Số câu đúng trên 40 của từng mức điểm IELTS, từ cao xuống. ielts.org chỉ công bố mức 5, 6, 7, 8; các mức ở giữa là ước tính. */
const IELTS_CUTS: Record<"listening" | "reading", [right: number, band: number][]> = {
  listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]],
  reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]],
};
const around = (band: number): Range => ({ low: between(band - 0.5, 0, 9), high: between(band + 0.5, 0, 9) });

/** Khoảng ước tính thang 0–9 của IELTS cho phần Nghe hoặc Đọc. */
export function ieltsRange(skill: "listening" | "reading", right: number, total: number): Range {
  const of40 = total ? (right / total) * 40 : 0;
  return around(IELTS_CUTS[skill].find(([cut]) => of40 >= cut)![1]);
}

/** Phần Viết, Nói của đề bốn kỹ năng: `earned` trên `max` là phần điểm AI cho. */
export const openBand = (family: Family, earned: number, max: number): Range =>
  (family === "ielts" ? around(roundHalf(9 * (max ? earned / max : 0))) : vstepRange(earned, max));

/** Điểm chung: trung bình các kỹ năng, làm tròn tới nửa điểm gần nhất (6,25 thành 6,5). */
export const averageRange = (list: Range[]): Range => {
  const mean = (end: keyof Range) => roundHalf(list.reduce((s, r) => s + r[end], 0) / list.length);
  return { low: mean("low"), high: mean("high") };
};

/** Bậc CEFR ứng với điểm IELTS, theo bảng của ielts.org. */
export function ieltsLevel(score: number): string {
  if (score >= 8.5) return "C2";
  if (score >= 7) return "C1";
  if (score >= 5.5) return "B2";
  if (score >= 4) return "B1";
  return "chưa tới B1";
}

/** Quy đổi điểm trung bình thang 10 sang bậc VSTEP (Bậc 3/B1: 4,0–5,5; Bậc 4/B2: 6,0–8,0; Bậc 5/C1: 8,5–10,0). */
export function vstepBandLabel(score: number): string {
  if (score >= 8.5) return "Bậc 5 (C1)";
  if (score >= 6) return "Bậc 4 (B2)";
  if (score >= 4) return "Bậc 3 (B1)";
  return "Chưa tới Bậc 3";
}

export const formatHalf = (r: Range) => `${r.low.toFixed(1).replace(".", ",")}–${r.high.toFixed(1).replace(".", ",")}`;

/** Khoảng điểm từng kỹ năng của đề VSTEP hoặc IELTS. */
export type FourSkills = { listening?: Range; reading?: Range; writing?: Range; speaking?: Range; overall?: Range };

export const scoreText = (r: { listening?: Range; reading?: Range; open?: Range; vstep?: FourSkills; ielts?: FourSkills; practice?: boolean; parts?: { right: number; total: number }[] }) => {
  if (r.practice) {
    const total = r.parts?.reduce((n, p) => n + p.total, 0) ?? 0;
    const right = r.parts?.reduce((n, p) => n + p.right, 0) ?? 0;
    return total ? `Luyện: đúng ${right}/${total} câu` : "Luyện có gợi ý";
  }
  const four = r.vstep ?? r.ielts, top = FAMILIES[r.ielts ? "ielts" : "vstep"].top;
  if (four?.overall) return `${formatHalf(four.overall)} / ${top} (ước tính)`;
  if (four?.listening && four.reading) return `Nghe & Đọc: ${formatHalf(averageRange([four.listening, four.reading]))} / ${top}`;
  return r.listening && r.reading ? `${r.listening.low + r.reading.low}–${r.listening.high + r.reading.high} điểm`
    : r.open ? `${r.open.low}–${r.open.high} trên 200` : "Chưa chấm điểm";
};
