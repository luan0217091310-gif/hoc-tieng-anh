import { choice, read, say, speak, point, type Lesson } from "./types.ts";

export const spoken: Lesson[] = [
  {
    id: "c1-nghe-cau", skill: "nghe", level: "C1", topic: "du-lich",
    title: "Lối đi qua cầu", hook: "The wording leaves room for ___.",
    tip: { text: "Tìm xem người nói đang đính chính câu chữ nào. Tách điều chắc chắn khỏi điều còn phụ thuộc vào hoàn cảnh.", examples: [["Subject to approval, we can begin.", "Nếu được duyệt, chúng ta có thể bắt đầu."]] },
    audio: [
      ["BM", "I gather the bridge is reopening on Monday. Shall I put the riverside walk back on the programme?"],
      ["BW", "The notice says access will be restored from Monday, which isn't quite the same thing. The engineers will be escorting residents across at intervals."],
      ["BM", "In other words, an entire coach party might be pushing our luck."],
      ["BW", "Precisely. The ferry would be an alternative, were it not for the tide. I'd stick to the hill route until we have something in writing."],
    ],
    items: [
      choice("Nghe lời đính chính", { ask: "What has actually been announced?" }, ["Limited access for locals","A permanent closure","Unrestricted travel","A new daily tour"], "Cư dân được kỹ sư dẫn qua theo từng đợt nên việc đi lại vẫn có giới hạn."),
      choice("Suy luận thành ngữ", { ask: "What does the man mean by pushing our luck?" }, ["Expecting too much","Driving too quickly","Saving money","Missing a deadline"], "Ông cho rằng xin cho cả đoàn qua có lẽ là đòi hỏi quá nhiều."),
      choice("Loại phương án", { ask: "Why is the crossing by boat unsuitable?" }, ["Water levels","Ticket prices","Staff illness","Engine trouble"], "Were it not for the tide nêu trở ngại là thủy triều."),
    ],
  },
  {
    id: "c1-nghe-thu-am", skill: "nghe", level: "C1", topic: "doi-song",
    title: "Bản thu còn thiếu", hook: "There is more to this than ___ the eye.",
    tip: { text: "Khi người kể sửa ý, xác định chi tiết thay đổi và xem nó ảnh hưởng gì tới kết luận ban đầu.", examples: [["On reflection, I stand corrected.", "Nghĩ lại, tôi xin nhận mình đã nhầm."]] },
    audio: [
      ["W", "We had intended to end the documentary with the mayor declaring the market open. Listening back, I noticed that the applause began several seconds before he spoke."],
      ["M", "A fault in the recording?"],
      ["W", "That was my first thought. Then a stallholder sent in a photograph. Just beyond the microphone, the woman who had spent ten years campaigning for the market was stepping onto the platform. We've asked her to record the closing words instead."],
    ],
    items: [
      choice("Trình tự sự kiện", { ask: "What puzzled the producer?" }, ["The timing of the applause","The length of the speech","The absence of a crowd","The volume of the music"], "Khán giả vỗ tay trước khi thị trưởng nói nên người làm phim thấy lạ."),
      choice("Bằng chứng bổ sung", { ask: "What prompted a different interpretation?" }, ["A photograph from a vendor","A technical report","A written complaint","A second microphone"], "Stallholder là người bán ở quầy. Bức ảnh của người này cho thấy một nhân vật khác bước lên."),
      choice("Suy ra mục đích", { ask: "Why change the ending?" }, ["To give the campaigner a voice","To shorten the film","To correct a date","To avoid background noise"], "Họ mời người vận động cho khu chợ nói lời kết để ghi nhận vai trò của bà."),
    ],
  },
  {
    id: "c1-noi-thoa-hiep", skill: "noi", level: "C1", topic: "mua-sam",
    title: "Thương lượng giá", hook: "Would there be any ___ for negotiation?",
    tip: { text: "Đưa ra một nhượng bộ cụ thể để đổi lấy điều bạn cần. Dùng câu hỏi thay cho mệnh lệnh.", examples: [["Could we meet halfway?", "Hai bên cùng nhường nhau một chút được không?"]] },
    items: [
      read("Were we to extend the contract, would you reconsider the annual fee?", "Ngắt sau contract. Were we to diễn đạt giả định một cách trang trọng.", "Đặt giả thiết", "BW"),
      say("Thương lượng", "Dùng in return for để đề nghị giao sớm đổi lấy thanh toán trước.", ["We can offer early delivery in return for payment in advance."], [["early delivery","deliver early"],["in return for"],["payment in advance","advance payment"]], "Đặt lợi ích bạn đưa ra trước in return for, rồi mới nêu điều kiện."),
      speak("Đề xuất thay thế", "Khách muốn giảm giá. Nêu lý do giữ giá, đề xuất thêm dịch vụ và hỏi khách có đồng ý không.",
        "Our costs have risen, so we cannot reduce the price. We could include installation at no extra charge. Would that arrangement work for you?",
        [point("Nêu lý do", "costs","because"),point("Đề xuất dịch vụ", "installation","delivery","support"),point("Hỏi ý khách", "would","could","does")],
        "Giải thích ngắn về chi phí và đưa ra một lợi ích khác để khách cân nhắc."),
    ],
  },
  {
    id: "c1-noi-ket-qua", skill: "noi", level: "C1", topic: "doi-song",
    title: "Báo cáo khảo sát", hook: "The change may be due ___ chance.",
    tip: { text: "Nói rõ kết quả áp dụng cho nhóm nào. Chừa chỗ cho một cách giải thích khác.", examples: [["The findings are preliminary.", "Đây mới là kết quả ban đầu."]] },
    items: [
      read("Encouraging as these findings may be, the sample is too narrow to justify a general claim.", "Ngắt sau be, nhấn narrow để nêu hạn chế.", "Giới hạn kết luận", "W"),
      say("Cảnh báo thiên lệch", "Dùng not necessarily để nói người trả lời chưa chắc đại diện cho tất cả cư dân.", ["Respondents do not necessarily represent all residents."], [["not necessarily"],["represent"],["residents"]], "Not necessarily cho biết kết luận có thể đúng nhưng chưa đủ cơ sở để khẳng định."),
      speak("Trình bày thận trọng", "Thư viện chỉ hỏi ý người đến vào sáng thứ Bảy. Nêu hạn chế, một nhóm bị bỏ sót và cách bổ sung.",
        "A survey on Saturday morning may miss people who work at weekends. We could reach those readers by sending the same questions online.",
        [point("Giới hạn thời điểm", "saturday","morning"),point("Nhóm bị bỏ sót", "work","workers","students"),point("Cách tiếp cận khác", "online","evening","phone")],
        "Nối cách lấy mẫu với đối tượng dễ bị bỏ sót rồi đề xuất một kênh tiếp cận họ."),
    ],
  },
];
