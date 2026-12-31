// Khuôn của bài học và câu hỏi. Người soạn chỉ cần theo các hàm ở cuối tệp.

export const SKILLS = ["nghe", "noi", "doc", "viet", "tu"] as const;
export type Skill = (typeof SKILLS)[number];

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Level = (typeof LEVELS)[number];

export const TOPICS = ["cong-viec", "doi-song", "du-lich", "mua-sam", "suc-khoe", "cong-nghe"] as const;
export type Topic = (typeof TOPICS)[number];

/** W, M: giọng Mỹ nữ, nam. BW, BM: giọng Anh nữ, nam. */
export type Voice = "W" | "M" | "BW" | "BM";
export type Line = [Voice, string];

export const FORMS = ["email", "thong-bao", "tin-nhan", "bai-bao", "danh-gia", "quang-cao", "lich", "hoa-don", "trang-web", "phieu"] as const;

export type Passage = {
  form: (typeof FORMS)[number];
  title?: string;
  meta?: [string, string][];
  /** Trong bài điền từ, [1] [2]… là các chỗ trống. */
  body: string[];
  /** Hàng đầu là tên cột. */
  table?: string[][];
};

/** Các phần của đề TOEIC (p1–p7, s1–s5, w1–w3), VSTEP bậc 3–5 (vl1–vl3, vr1–vr4, vw1–vw2, vs1–vs3) và IELTS Academic (il1–il4, ir1–ir3, iw1–iw2, is1–is3). */
export const PARTS = [
  "p1", "p2", "p3", "p4", "p5", "p6", "p7",
  "s1", "s2", "s3", "s4", "s5",
  "w1", "w2", "w3",
  "vl1", "vl2", "vl3",
  "vr1", "vr2", "vr3", "vr4",
  "vw1", "vw2",
  "vs1", "vs2", "vs3",
  "il1", "il2", "il3", "il4",
  "ir1", "ir2", "ir3",
  "iw1", "iw2",
  "is1", "is2", "is3",
] as const;
export type Part = (typeof PARTS)[number];
/** "luyen" là bài luyện từng phần; các bộ còn lại chỉ hiện trong phần thi thử. */
export const SETS = ["luyen", "de-ngan", "de-1", "de-2", "de-3", "de-4", "de-5", "de-6", "de-7", "de-8", "de-9", "de-10", "de-11", "de-12", "noi-1", "noi-2", "viet-1", "viet-2", "vstep-1", "ielts-1"] as const;
export type TestSet = (typeof SETS)[number];

/** Bốn lựa chọn của câu trắc nghiệm thường. */
export type Four = [string, string, string, string];

type Base = {
  /** Mã cố định của câu (dùng khi chèn vào giữa, đổi chỗ hoặc bỏ câu trong content/ để không lệch lịch sử). */
  id?: string;
  /** Điểm kiến thức, dùng để thống kê lỗi hay sai. */
  point: string;
  explain: string;
  audio?: Line[];
  passage?: Passage;
  /** Bài đọc thứ hai, thứ ba đi kèm. */
  more?: Passage[];
  /** Tên ảnh trong public/anh. */
  image?: string;
  /** Lời dặn chung cho một cụm câu trong đề thi. Các câu liền nhau ghi giống nhau thì chỉ hiện một lần. */
  lead?: string;
};

/**
 * Chọn một trong bốn. Đáp án đúng luôn viết ĐẦU TIÊN; máy chủ tự xáo khi đưa ra.
 * Có `bank` thì các lựa chọn hiện đúng thứ tự trong đó, không xáo, và số lựa chọn tùy ý: True / False / Not given, nối tiêu đề, nối tên người.
 */
export type Choice = Base & { kind: "choice"; ask?: string; sentence?: string; options: string[]; bank?: string[] };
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

/** Nghe các câu trả lời rồi chọn A, B, C, D; chữ chỉ hiện sau khi trả lời. Câu đúng viết ĐẦU TIÊN, thứ tự đọc tự xáo. */
export type Hear = Base & { kind: "hear"; prompt?: Line; voice: Voice; options: string[] };

/**
 * Một ý cần có trong bài nói, bài viết. `any` là các chữ cho biết ý đó đã có.
 * Chỉ ghi cụm đủ rõ: thấy là máy xác nhận, không thấy thì bảo người học tự xem lại. `#` là một số đếm, `??` là hai dấu hỏi.
 */
export type Point = { text: string; any: string[] };
/** Nói tự do. Thời gian tính bằng giây, chỉ dùng khi thi thử. */
export type Speak = Base & { kind: "speak"; ask: string; cue?: string; prep: number; seconds: number; points: Point[]; model: string };
/** Viết câu, email hoặc đoạn văn. `words` là các chữ bắt buộc dùng. */
export type Compose = Base & { kind: "compose"; ask: string; cue?: string; words?: string[]; min: number; points: Point[]; model: string };
/** Đóng vai. Khi không có AI thì đi theo `turns`; có AI thì `scene` và `goals` là đề bài cho AI. */
export type Turn = { say: string; hint: string; any: string[]; sample: string };
export type Talk = Base & { kind: "talk"; scene: string; you: string; partner: string; voice: Voice; goals: string[]; turns: Turn[]; bye: string };

export type Item = Choice | Write | Dictation | Order | Read | Say | Hear | Speak | Compose | Talk;
/** Các dạng mở: không có một đáp án duy nhất, không đưa vào phần ôn lại. */
export const OPEN_KINDS: Item["kind"][] = ["speak", "compose", "talk"];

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
  part?: Part;
  set?: TestSet;
  items: Item[];
};

export type PlacementItem = Item & { skill: Skill; level: Level };

export const choice = (
  point: string,
  q: { ask: string } | { sentence: string } | { ask: string; sentence: string },
  options: Four,
  explain: string,
  extra: Pick<Base, "id" | "audio" | "passage" | "more" | "image" | "lead"> = {},
): Choice => ({ kind: "choice", point, options, explain, ...q, ...extra });

/** Chọn trong một danh sách dùng chung, giữ nguyên thứ tự. `right` phải là một mục của `bank`. */
export const match = (point: string, sentence: string, right: string, bank: string[], explain: string, extra: Pick<Base, "lead" | "audio" | "passage"> = {}): Choice => ({
  kind: "choice", point, sentence, options: [right, ...bank.filter((b) => b !== right)], bank, explain, ...extra,
});

export const write = (point: string, ask: string, given: string, answers: string[], explain: string, extra: Pick<Base, "lead" | "audio" | "passage"> = {}): Write => ({
  kind: "write", point, ask, given, answers, explain, ...extra,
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

export const point = (text: string, ...any: string[]): Point => ({ text, any });

export const speak = (
  p: string, ask: string, model: string, points: Point[], explain: string,
  extra: Partial<Pick<Speak, "id" | "cue" | "image" | "passage" | "prep" | "seconds">> = {},
): Speak => ({ kind: "speak", point: p, ask, model, points, explain, prep: 45, seconds: 30, ...extra });

export const compose = (
  p: string, ask: string, min: number, points: Point[], model: string, explain: string,
  extra: Partial<Pick<Compose, "id" | "cue" | "image" | "passage" | "words">> = {},
): Compose => ({ kind: "compose", point: p, ask, min, points, model, explain, ...extra });

export const turn = (sayIt: string, hint: string, any: string[], sample: string): Turn => ({ say: sayIt, hint, any, sample });
