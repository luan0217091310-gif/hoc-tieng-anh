import type { Level, Skill, Topic } from "@content/types.ts";

export const SKILL_NAME: Record<Skill, string> = { nghe: "Nghe", noi: "Nói", doc: "Đọc", viet: "Viết", tu: "Từ và ngữ pháp" };

export const TOPIC_NAME: Record<Topic, string> = {
  "cong-viec": "Công việc", "doi-song": "Đời sống", "du-lich": "Du lịch",
  "mua-sam": "Mua sắm", "suc-khoe": "Sức khỏe", "cong-nghe": "Công nghệ",
};

export const GOALS = {
  toeic: { name: "thi TOEIC", hint: "Nghe, đọc và ngữ pháp được xếp nhiều hơn" },
  "cong-viec": { name: "dùng trong công việc", hint: "Viết email và nói chuyện công việc nhiều hơn" },
  "giao-tiep": { name: "giao tiếp hằng ngày", hint: "Nói và nghe được xếp nhiều hơn" },
  "du-lich": { name: "đi du lịch", hint: "Nói và nghe được xếp nhiều hơn" },
} as const;
export type Goal = keyof typeof GOALS;

export const TOEIC_TARGETS = [450, 550, 650, 750, 850] as const;

export const FORM_NAME = { email: "Email", "thong-bao": "Thông báo", "tin-nhan": "Tin nhắn", "bai-bao": "Bài báo ngắn", "danh-gia": "Bài đánh giá" } as const;

export type Reached = Level | null;
export const levelText = (level: Reached) => level ?? "Chưa tới A2";

/** Đang ở câu nào. Câu sai hỏi lại cuối bài được đếm riêng, để số câu của bài không tăng lên khi làm sai. */
export const placeText = ({ position, fresh, total }: { position: number; fresh: number; total: number }) =>
  position < fresh ? `câu ${position + 1} trên ${fresh}` : `phần làm lại, câu ${position - fresh + 1} trên ${total - fresh}`;
