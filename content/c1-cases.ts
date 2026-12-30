import { choice, read, say, speak, point, type Lesson } from "./types.ts";

export const advancedCases: Lesson[] = [
  {
    id: "c1-nghe-quy", skill: "nghe", level: "C1", topic: "cong-viec",
    title: "Điều kiện tài trợ", hook: "I would hesitate to ___ that assumption.",
    tip: { text: "Phân biệt điều người nói công nhận với điều họ sẵn lòng cam kết. Nghe kỹ đoạn sau lời nhượng bộ.", examples: [["Promising as it sounds, I have reservations.", "Nghe có triển vọng đấy, nhưng tôi vẫn còn băn khoăn."]] },
    audio: [
      ["M", "The trustees have agreed to cover the cost of the exhibition. Surely we can dispense with the appeal now?"],
      ["W", "Only if you're prepared to exhibit the paintings in the dark. Their letter refers exclusively to transport and insurance."],
      ["M", "I took the reference to installation to include the lighting."],
      ["W", "So did I, until I rang them. They've agreed to reconsider, though I'd be reluctant to count on it. In the meantime, we could ask the theatre to lend us some equipment."],
    ],
    items: [
      choice("Sắc thái hài hước", { ask: "Why does the woman mention darkness?" }, ["To expose a gap in the funding", "To criticise the paintings", "To propose an evening event", "To warn about a power failure"], "Câu đùa về bóng tối nhấn mạnh khoản chi chưa được tài trợ."),
      choice("Sửa cách hiểu", { ask: "What changed the woman's understanding?" }, ["A phone conversation", "An insurance claim", "A revised contract", "A visit to the gallery"], "Cụm until I rang them cho biết cuộc gọi đã làm cô thay đổi cách hiểu."),
      choice("Đề xuất tạm thời", { ask: "What does she suggest doing while they wait?" }, ["Borrow equipment", "Raise ticket prices", "Return the paintings", "Postpone the opening"], "Lend us some equipment cho biết cô muốn mượn thiết bị trong lúc chờ."),
    ],
  },
  {
    id: "c1-doc-bao-tang", skill: "doc", level: "C1", topic: "doi-song",
    title: "Đọc số lượt khách", hook: "The headline tells only ___ of the story.",
    tip: { text: "So sánh đối tượng được đếm ở hai thời điểm. Chú ý những từ giới hạn kết luận của tác giả.", examples: [["The apparent decline merits a closer look.", "Sự sụt giảm bề ngoài đáng được xem xét kỹ hơn."]] },
    passage: { form: "bai-bao", title: "An unexpected audience", body: [
      "The museum attributes a sharp rise in attendance to its ambitious programme of evening talks. It would be churlish to deny the curators credit for attracting new visitors. The figures, however, warrant a qualification.",
      "Until March, the counter stood at the entrance to the galleries. It has since been moved to the street door, where it also registers customers heading straight to the independently operated cafe. The talks may well be popular. Precisely how popular is a question the counter can no longer answer.",
    ] },
    items: [
      choice("Đọc giọng điệu", { ask: "How does the writer view the curators?" }, ["They deserve some recognition", "They deliberately distorted the data", "They should run the cafe", "They oppose public lectures"], "It would be churlish to deny ... credit thừa nhận công sức của người phụ trách."),
      choice("Tìm biến số", { ask: "What makes the comparison unreliable?" }, ["The counting method changed", "The talks moved online", "The museum stopped selling tickets", "Opening hours were reduced"], "Vị trí bộ đếm thay đổi khiến nhóm người được tính cũng thay đổi."),
      choice("Đánh giá chứng cứ", { ask: "Which record would best address the final question?" }, ["Attendance at individual talks", "Sales at the cafe", "The number of paintings", "Staff working hours"], "Cần biết trực tiếp bao nhiêu người dự từng buổi để đo mức độ thu hút."),
    ],
  },
  {
    id: "c1-noi-phan-bien", skill: "noi", level: "C1", topic: "cong-viec",
    title: "Phản biện lịch sự", hook: "I take your ___ about the cost.",
    tip: { text: "Ghi nhận một điểm cụ thể rồi nêu giới hạn và đề xuất cách kiểm tra. Nhấn vào từ thể hiện sự dè dặt.", examples: [["I can see the appeal, up to a point.", "Tôi hiểu sức hấp dẫn của ý đó, ở một mức độ nhất định."]] },
    items: [
      read("Compelling though the figures are, they hardly justify such a sweeping conclusion.", "Ngắt sau are và nhấn hardly để người nghe nhận ra ý phản biện.", "Nhấn ý đối lập", "BM"),
      say("Nêu điều còn nghi ngại", "Nói bạn hiểu lập luận nhưng vẫn chưa bị thuyết phục. Dùng see và unconvinced.", ["I see your point, but I remain unconvinced."], [["see"], ["point", "argument"], ["unconvinced"]], "I see your point ghi nhận ý kiến, còn remain unconvinced cho thấy bạn chưa đồng ý."),
      speak("Đề nghị thử nghiệm", "Đồng nghiệp muốn bỏ mọi cuộc họp. Nói bằng tiếng Anh, ghi nhận lợi ích, nêu rủi ro và đề xuất thử trong hai tuần.",
        "Fewer meetings would certainly save time. My concern is that new staff might miss important decisions. Could we try the change for two weeks and then ask them what they missed?",
        [point("Ghi nhận lợi ích", "save time", "more time"), point("Nêu rủi ro", "concern", "risk", "might"), point("Thử hai tuần", "two weeks", "a fortnight")],
        "Nêu rõ ai có thể chịu ảnh hưởng để lời phản biện cụ thể. Kết bằng đề nghị có thời hạn."),
    ],
  },
];
