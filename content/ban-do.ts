import type { Level, Skill } from "./types.ts";

/** Một chặng trên đường tới mục tiêu. `from` là trình độ cần có ở mỗi kỹ năng để qua chặng, cùng thước với lộ trình (A1 = 0, A2 = 100…).
 *  Các chặng có dấu + nằm giữa hai mức, theo cách chia của khung CEFR. Lời mô tả tự viết. */
export type Stage = { id: string; name: string; level: Level; from: number; title: string; can: Record<Skill, string> };

export const STAGES: Stage[] = [
  {
    id: "a1", name: "A1", level: "A1", from: 0, title: "Tự giới thiệu được",
    can: {
      nghe: "Nghe ra tên, số, giờ và giá tiền khi người ta nói chậm.",
      noi: "Nói tên, quê, công việc của mình; hỏi lại khi chưa nghe kịp.",
      doc: "Đọc biển báo, thực đơn, tin nhắn một hai câu.",
      viet: "Điền mẫu đơn, nhắn một câu hẹn giờ.",
      tu: "Dùng “am, is, are”, thì hiện tại đơn và những từ gặp mỗi ngày.",
    },
  },
  {
    id: "a2", name: "A2", level: "A2", from: 100, title: "Xoay xở việc hằng ngày",
    can: {
      nghe: "Hiểu thông báo ngắn ở sân bay, cửa hàng và ý chính của cuộc gọi đơn giản.",
      noi: "Hỏi đường, gọi món, kể hôm qua làm gì bằng những câu ngắn.",
      doc: "Đọc email ngắn, quảng cáo, lịch tàu xe và tìm đúng chi tiết mình cần.",
      viet: "Viết vài câu để xin nghỉ, cảm ơn hoặc hẹn gặp.",
      tu: "Phân biệt việc đã qua, đang làm và sắp làm; so sánh hơn và nhất.",
    },
  },
  {
    id: "a2-cong", name: "A2+", level: "A2", from: 150, title: "Kể một chuyện có đầu có cuối",
    can: {
      nghe: "Theo được cuộc trò chuyện chậm về công việc hay một chuyến đi.",
      noi: "Kể trọn một chuyện và nói lý do bằng “because”, “so”.",
      doc: "Đọc bài chừng nửa trang về chuyện quen thuộc, đoán được vài từ lạ.",
      viet: "Viết một đoạn ngắn về bản thân, các câu nối được với nhau.",
      tu: "Dùng thì hiện tại hoàn thành, “should, must, have to” trong việc quen.",
    },
  },
  {
    id: "b1", name: "B1", level: "B1", from: 200, title: "Tự lo khi đi xa và đi làm",
    can: {
      nghe: "Nắm ý chính của cuộc họp hay bản tin nói rõ ràng về chuyện quen.",
      noi: "Nói liền một phút về việc mình biết, có ý kiến và lý do.",
      doc: "Đọc email công việc, bản hướng dẫn, bài báo dễ và hiểu ý chính.",
      viet: "Viết email công việc đủ lời mở đầu, điều cần nhờ và lời kết.",
      tu: "Dùng câu điều kiện, câu bị động và mệnh đề có “who, which, that”.",
    },
  },
  {
    id: "b1-cong", name: "B1+", level: "B1", from: 250, title: "Xử lý việc bất ngờ",
    can: {
      nghe: "Nghe ra điều người nói thật sự muốn, không chỉ những chữ họ nói.",
      noi: "Đổi lịch, phàn nàn, giải thích sự cố mà không cần soạn trước.",
      doc: "Nối thông tin giữa hai, ba văn bản, như email kèm lịch họp.",
      viet: "Viết thư nêu vấn đề rồi đề nghị cách giải quyết.",
      tu: "Đổi dạng từ đúng chỗ (decide, decision) và dùng từ nối chuẩn.",
    },
  },
  {
    id: "b2", name: "B2", level: "B2", from: 300, title: "Tranh luận và bảo vệ ý mình",
    can: {
      nghe: "Theo kịp bài nói dài và cuộc họp nhiều người ở tốc độ thường.",
      noi: "Trò chuyện khá tự nhiên với người bản xứ, quên từ thì nói vòng được.",
      doc: "Đọc báo cáo, bài bình luận và nhận ra quan điểm của người viết.",
      viet: "Viết bài luận có luận điểm, ví dụ và phần đáp lại ý kiến trái ngược.",
      tu: "Dùng đảo ngữ, mệnh đề rút gọn và các cụm từ hay đi cùng nhau.",
    },
  },
  {
    id: "b2-cong", name: "B2+", level: "B2", from: 350, title: "Làm việc chuyên môn bằng tiếng Anh",
    can: {
      nghe: "Nghe bài giảng, hội thảo ngành mình và ghi lại được ý chính.",
      noi: "Thuyết trình rồi trả lời những câu hỏi không báo trước.",
      doc: "Đọc lướt tài liệu dài để lọc đúng phần cần, dù còn nhiều từ lạ.",
      viet: "Viết báo cáo, đề xuất mạch lạc, chỉnh được giọng trang trọng hay thân mật.",
      tu: "Chọn đúng từ trong một nhóm gần nghĩa và dùng tự nhiên cụm động từ.",
    },
  },
  {
    id: "c1", name: "C1", level: "C1", from: 400, title: "Nói và viết đúng sắc thái",
    can: {
      nghe: "Hiểu bài nói dài cả khi ý không được sắp rõ ràng, nghe ra ý đùa, ý mỉa.",
      noi: "Diễn đạt ý khó một cách trôi chảy, ít phải dừng lại tìm từ.",
      doc: "Đọc bài học thuật và hiểu cả điều người viết không nói thẳng.",
      viet: "Viết bài dài về đề tài phức tạp, bố cục chặt, giọng văn hợp người đọc.",
      tu: "Dùng thành ngữ, cách nói nhấn mạnh và câu phức mà vẫn tự nhiên.",
    },
  },
];
