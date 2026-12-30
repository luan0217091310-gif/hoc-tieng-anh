import type { Level, Topic, Voice } from "../types.ts";

/** Câu tiếng Anh, nghĩa tiếng Việt, và mẹo nghe hoặc phát âm (chỉ hiện sau khi người học đã làm câu đó). */
export type PracticeLine = [en: string, vi: string, note: string];

/**
 * Một bộ câu nối thành một mạch chuyện, dùng cho cả chép chính tả và nói theo.
 * Kết quả của người học ghi theo thứ tự câu trong bộ, nên câu mới chỉ thêm vào cuối, không đổi chỗ câu cũ.
 */
export type PracticeSet = { id: string; level: Level; topic: Topic; title: string; /** Giọng Mỹ, vì máy chấm phát âm theo giọng Mỹ. */ voice: Extract<Voice, "W" | "M">; lines: PracticeLine[] };
