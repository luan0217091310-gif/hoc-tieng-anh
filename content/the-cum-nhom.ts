/* Nhãn nhóm, chủ đề và mẹo chung cho trang Thẻ cụm và Họ từ.
 * Tách khỏi content/cum-tu.ts và content/ho-tu.ts để thành phần phía trình duyệt
 * không bao giờ kéo đáp án hay lời giải thích của trò chơi vào gói JS gửi xuống trình duyệt. */

export const COLLOCATION_TOPICS = [
  "cong-viec",
  "doi-song",
  "hoc-tap",
  "di-lai",
  "mua-sam",
  "cam-xuc",
] as const;

export type CollocationTopic = (typeof COLLOCATION_TOPICS)[number];

export const COLLOCATION_TOPIC_LABELS: Record<CollocationTopic, string> = {
  "cong-viec": "Công việc & văn phòng",
  "doi-song": "Đời sống hằng ngày",
  "hoc-tap": "Học tập & kỹ năng",
  "di-lai": "Đi lại & du lịch",
  "mua-sam": "Mua sắm & tiền bạc",
  "cam-xuc": "Giao tiếp & cảm xúc",
};

export const CORE_VERBS = ["make", "do", "take", "have", "get"] as const;
export type CoreVerb = (typeof CORE_VERBS)[number];

export const CORE_VERB_GUIDE: Record<CoreVerb, string> = {
  make: "Tạo ra, quyết định hoặc gây ra kết quả mới (make a decision, make a mistake, make progress).",
  do: "Làm việc, bài tập, việc nhà hoặc hoạt động chung (do homework, do business, do the dishes).",
  take: "Lấy, mất thời gian, chụp ảnh, ghi chú hoặc nghỉ ngơi (take a break, take notes, take a photo).",
  have: "Ăn uống, trải nghiệm, cuộc họp hoặc tình trạng (have lunch, have a meeting, have a headache).",
  get: "Nhận được, trở nên hoặc tới nơi (get ready, get lost, get permission, get a promotion).",
};

export const WORD_FORM_POS = ["dt", "đt", "tt", "trt"] as const;
export type WordFormPos = (typeof WORD_FORM_POS)[number];

export const WORD_FORM_LABELS: Record<WordFormPos, string> = {
  dt: "Danh từ",
  "đt": "Động từ",
  tt: "Tính từ",
  trt: "Trạng từ",
};

export const COLLOCATION_LEVELS = ["A2", "B1", "B2"] as const;
export type CollocationLevel = (typeof COLLOCATION_LEVELS)[number];
