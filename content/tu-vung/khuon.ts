/** Khuôn của bộ từ theo chủ đề. Tách riêng để tệp nội dung chỉ còn chữ. */
export const WORD_LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type WordLevel = (typeof WORD_LEVELS)[number];

export const WORD_GROUPS = [
  "con-nguoi", "doi-song", "an-uong", "thien-nhien", "di-lai", "cong-viec", "hoc-tap", "giai-tri", "khoa-hoc", "xa-hoi", "ngon-ngu", "toeic", "hoc-thuat", "bai-hoc",
] as const;
export type WordGroup = (typeof WORD_GROUPS)[number];

export type WordKind = "dt" | "đt" | "tt" | "trt";

/** `pic` là số hình trong bộ ARASAAC, tệp nằm ở public/tu. Trong `example`, từ cần nhớ đặt giữa hai dấu sao. */
export type SetWord = { word: string; kind?: WordKind; meaning: string; pic?: number; level: WordLevel; example: string; translation: string };
export type WordSet = { id: string; name: string; group: WordGroup; cover?: number; words: SetWord[] };

/** Mỗi dòng: từ|loại từ|nghĩa|số hình|trình độ|câu ví dụ|bản dịch. Hai cột cuối bỏ trống được. */
export function bo(id: string, name: string, group: WordGroup, cover: number, raw: string): WordSet {
  return {
    id, name, group, cover,
    words: raw.trim().split("\n").map((line) => {
      const [word, kind, meaning, pic, level, example = "", translation = ""] = line.split("|");
      return { word, kind: kind as WordKind, meaning, pic: pic ? Number(pic) : undefined, level: level as WordLevel, example, translation };
    }),
  };
}
