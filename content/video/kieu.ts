export const VIDEO_LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type VideoLevel = (typeof VIDEO_LEVELS)[number];

export const VIDEO_GROUPS = [
  { id: "phim-anna", name: "Phim Anna ở Washington", what: "Anna dọn tới thành phố mới, tìm bạn, tìm việc. Mỗi tập là một câu chuyện năm phút." },
  { id: "thanh-ngu", name: "Thành ngữ trong một phút", what: "Mỗi video một thành ngữ: đóng vai trước, giải thích sau." },
  { id: "tro-chuyen", name: "Trò chuyện và ngữ pháp", what: "Hỏi thăm người ốm, gọi điện, viết email, thương lượng: nói sao cho phải." },
  { id: "phat-am", name: "Phát âm", what: "Thầy John Russell chỉ từng âm, từng chỗ nhấn, chừa lúc cho bạn đọc theo." },
  { id: "tin-tuc", name: "Đọc tin tức", what: "Phân biệt tin thật và tin giả, xét một bài báo có đáng tin không." },
] as const;
export type VideoGroup = (typeof VIDEO_GROUPS)[number]["id"];

/** Mốc giây tính theo video gốc. */
export type VideoCue = { start: number; end: number; en: string; vi: string };

export type VideoLesson = {
  slug: string;
  voaId: string;
  group: VideoGroup;
  title: string;
  englishTitle: string;
  series: string;
  level: VideoLevel;
  durationSec: number;
  summary: string;
  publishedAt: string;
  /** Cụm đáng nhớ trong video, kèm nghĩa. */
  phrases: [en: string, vi: string][];
  /** Đáp án đúng viết trước. Không gửi xuống trình duyệt trước khi người học trả lời. */
  questions: [question: string, answer: string, second: string, third: string, why: string][];
  cues: VideoCue[];
};

export const VIDEO_SOURCE = "VOA Learning English (Voice of America)";
export const VIDEO_SOURCE_URL = "https://learningenglish.voanews.com";
export const VIDEO_LICENSE = "Phạm vi công cộng (Public Domain, tác phẩm Chính phủ Hoa Kỳ, 17 U.S.C. § 105)";

/** Số thứ tự câu phụ đề ứng với giây hiện tại, hoặc -1 nếu đang ở ngoài mọi câu. */
export function findCueAt(cues: VideoCue[], timeSec: number): number {
  return cues.findIndex((c, i) => timeSec >= c.start && (i === cues.length - 1 ? timeSec <= c.end : timeSec < c.end));
}
