// Khuôn của bài học và câu hỏi. Người soạn chỉ cần theo các hàm ở cuối tệp.

export const SKILLS = ["nghe", "noi", "doc", "viet", "tu"] as const;
export type Skill = (typeof SKILLS)[number];

export const LEVELS = ["A2", "B1", "B2"] as const;
export type Level = (typeof LEVELS)[number];

export const TOPICS = ["cong-viec", "doi-song", "du-lich", "mua-sam", "suc-khoe", "cong-nghe"] as const;
export type Topic = (typeof TOPICS)[number];

/** W, M: giọng Mỹ nữ, nam. BW, BM: giọng Anh nữ, nam. */
export type Voice = "W" | "M" | "BW" | "BM";
export type Line = [Voice, string];

export type Passage = {
  form: "email" | "thong-bao" | "tin-nhan" | "bai-bao" | "danh-gia";
  title?: string;
  meta?: [string, string][];
  body: string[];
};

type Base = {
  /** Điểm kiến thức, dùng để thống kê lỗi hay sai. */
  point: string;
  explain: string;
  audio?: Line[];
  passage?: Passage;
};

/** Chọn một trong bốn. Đáp án đúng luôn viết ĐẦU TIÊN; máy chủ tự xáo khi đưa ra. */
export type Choice = Base & { kind: "choice"; ask?: string; sentence?: string; options: [string, string, string, string] };
/** Gõ câu trả lời. `given` là câu gốc; có ___ thì chỉ cần điền từ. */
export type Write = Base & { kind: "write"; ask: string; given: string; answers: string[] };
/** Nghe rồi chép lại. */
export type Dictation = Base & { kind: "dictation"; say: Line };
/** Xếp các cụm thành câu. `chunks` viết theo đúng thứ tự. */
export type Order = Base & { kind: "order"; ask: string; chunks: string[]; alt?: string[] };
/** Đọc to theo mẫu. */
export type Read = Base & { kind: "read"; text: string; voice?: Voice };
/** Nói một câu theo tình huống. Mỗi nhóm trong `must` cần có ít nhất một cách nói. */
export type Say = Base & { kind: "say"; ask: string; answers: string[]; must: string[][] };

export type Item = Choice | Write | Dictation | Order | Read | Say;

export type Lesson = {
  id: string;
  skill: Skill;
  level: Level;
  topic: Topic;
  title: string;
  /** Câu còn trống hiện trên bảng ở trang chính. */
  hook: string;
  tip: { text: string; examples: [en: string, vi: string][] };
  audio?: Line[];
  passage?: Passage;
  items: Item[];
};

export type PlacementItem = Item & { skill: Skill; level: Level };

export const choice = (
  point: string,
  q: { ask: string } | { sentence: string } | { ask: string; sentence: string },
  options: Choice["options"],
  explain: string,
  extra: Pick<Base, "audio" | "passage"> = {},
): Choice => ({ kind: "choice", point, options, explain, ...q, ...extra });

export const write = (point: string, ask: string, given: string, answers: string[], explain: string): Write => ({
  kind: "write", point, ask, given, answers, explain,
});

export const dictation = (say: Line, explain: string, point = "Chép chính tả"): Dictation => ({
  kind: "dictation", point, say, explain,
});

export const order = (point: string, ask: string, chunks: string[], explain: string, alt?: string[]): Order => ({
  kind: "order", point, ask, chunks, explain, ...(alt ? { alt } : {}),
});

export const read = (text: string, explain: string, point = "Phát âm", voice?: Voice): Read => ({ kind: "read", point, text, explain, voice });

export const say = (point: string, ask: string, answers: string[], must: string[][], explain: string): Say => ({
  kind: "say", point, ask, answers, must, explain,
});
