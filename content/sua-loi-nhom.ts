/* Danh sách mã và nhãn tiếng Việt cho 10 nhóm lỗi trong Phòng sửa lỗi.
 * Tách khỏi content/sua-loi.ts để các tệp phía trình duyệt (labels.ts, sua-loi-client.tsx)
 * không bao giờ kéo 80 câu hỏi, đáp án và lời giải thích vào gói JS gửi xuống trình duyệt. */

export const CLINIC_GROUPS = [
  "thieu-be",
  "thua-very",
  "although-but",
  "because-so",
  "thieu-mao-tu",
  "so-nhieu",
  "thi-qua-khu",
  "gioi-tu",
  "trat-tu-tinh-tu",
  "cau-hoi-gian-tiep",
] as const;

export type ClinicGroupId = (typeof CLINIC_GROUPS)[number];

export const CLINIC_GROUP_LABELS: Record<ClinicGroupId, string> = {
  "thieu-be": "Thiếu động từ “be”",
  "thua-very": "Thừa “very” trước động từ",
  "although-but": "Ghép “although… but”",
  "because-so": "Ghép “because… so”",
  "thieu-mao-tu": "Thiếu mạo từ (a, an, the)",
  "so-nhieu": "Số nhiều và danh từ không đếm được",
  "thi-qua-khu": "Thì quá khứ đơn",
  "gioi-tu": "Giới từ hay nhầm",
  "trat-tu-tinh-tu": "Trật tự tính từ và danh từ",
  "cau-hoi-gian-tiep": "Câu hỏi gián tiếp",
};
