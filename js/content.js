/*
 * Ngân hàng câu hỏi tự soạn (không chép đề có sẵn).
 * Mỗi câu: skill (doc | nghe | ngu_phap), level (A2 | B1 | B2),
 * answer là chỉ số (bắt đầu từ 0) của đáp án đúng trong options.
 * - passage: đoạn đọc (kỹ năng Đọc)
 * - text: lời thoại được đọc bằng giọng máy (kỹ năng Nghe); chỉ hiện sau khi trả lời
 */
const QUESTIONS = [
  // ===== ĐỌC =====
  {
    id: 'r-a2-1', skill: 'doc', level: 'A2',
    passage: 'Hi Lan, the meeting has been moved to 3 p.m. tomorrow. Please bring your laptop.\n— Minh',
    q: 'Cuộc họp được chuyển sang mấy giờ?',
    options: ['2 giờ chiều', '3 giờ chiều', '4 giờ chiều', '3 giờ sáng'], answer: 1,
    explain: '“3 p.m.” là 3 giờ chiều. “Tomorrow” là ngày mai. Minh cũng nhắc Lan mang theo laptop.',
  },
  {
    id: 'r-a2-2', skill: 'doc', level: 'A2',
    passage: 'The shop opens at 8 a.m. and closes at 6 p.m. from Monday to Saturday. It is closed on Sunday.',
    q: 'Cửa hàng đóng cửa vào ngày nào?',
    options: ['Thứ Bảy', 'Chủ nhật', 'Thứ Hai', 'Mỗi ngày'], answer: 1,
    explain: '“Closed on Sunday” nghĩa là Chủ nhật cửa hàng nghỉ. Thứ Bảy vẫn mở (“from Monday to Saturday”).',
  },
  {
    id: 'r-a2-3', skill: 'doc', level: 'A2',
    passage: 'Anna likes swimming. Every Saturday morning, she goes to the pool with her sister.',
    q: 'Anna thường đi bơi vào lúc nào?',
    options: ['Sáng thứ Hai', 'Sáng thứ Bảy', 'Buổi tối', 'Không bao giờ'], answer: 1,
    explain: '“Every Saturday morning” nghĩa là mỗi sáng thứ Bảy.',
  },
  {
    id: 'r-b1-1', skill: 'doc', level: 'B1',
    passage: 'Our flight was delayed by two hours because of the storm, so we missed the first part of the concert.',
    q: 'Vì sao họ lỡ phần đầu buổi hòa nhạc?',
    options: ['Vé bị hủy', 'Chuyến bay bị hoãn vì bão', 'Họ đến muộn vì kẹt xe', 'Buổi hòa nhạc bị hủy'], answer: 1,
    explain: '“Delayed” nghĩa là bị hoãn; “because of the storm” là vì bão. Buổi hòa nhạc vẫn diễn ra.',
  },
  {
    id: 'r-b1-2', skill: 'doc', level: 'B1',
    passage: 'Please note: the office will be closed next Monday for a public holiday. Emails sent that day will be answered on Tuesday.',
    q: 'Email gửi vào thứ Hai tuần sau sẽ được trả lời khi nào?',
    options: ['Ngay lập tức', 'Thứ Ba', 'Thứ Hai tuần sau nữa', 'Không bao giờ'], answer: 1,
    explain: 'Thứ Hai là ngày lễ nên văn phòng nghỉ, email được trả lời vào thứ Ba. “Public holiday” là ngày nghỉ lễ.',
  },
  {
    id: 'r-b1-3', skill: 'doc', level: 'B1',
    passage: 'Although the new phone is expensive, many people buy it because its camera is much better than the old model.',
    q: 'Vì sao nhiều người mua điện thoại mới?',
    options: ['Vì giá rẻ', 'Vì camera tốt hơn nhiều', 'Vì pin lâu hơn', 'Vì có nhiều màu'], answer: 1,
    explain: '“Although” nghĩa là mặc dù. Lý do chính là camera tốt hơn nhiều, dù giá đắt.',
  },
  {
    id: 'r-b2-1', skill: 'doc', level: 'B2',
    passage: 'Several members of the board argue that the decision was made too hastily, without consulting the staff who will be affected by it.',
    q: 'Theo đoạn văn, các thành viên phê bình quyết định này ở điểm nào?',
    options: [
      'Quá vội vàng, không hỏi ý kiến nhân viên bị ảnh hưởng',
      'Quá chậm chạp',
      'Quá công bằng',
      'Quá tốn kém nhưng hiệu quả',
    ], answer: 0,
    explain: '“Too hastily” là quá vội; “without consulting the staff” là không tham khảo nhân viên. “Affected by” nghĩa là bị ảnh hưởng bởi.',
  },
  {
    id: 'r-b2-2', skill: 'doc', level: 'B2',
    passage: 'Scientists believe the new drug is unlikely to receive approval before next year, since several further trials are still required.',
    q: 'Theo đoạn văn, thuốc mới có khả năng được duyệt khi nào?',
    options: [
      'Không có khả năng được duyệt trước năm sau',
      'Ngay trong tuần này',
      'Đã được duyệt từ trước',
      'Sẽ bị cấm vĩnh viễn',
    ], answer: 0,
    explain: '“Unlikely to … before next year” nghĩa là khó được duyệt trước năm sau, vì vẫn cần thêm thử nghiệm. “Trials” là các thử nghiệm.',
  },
  {
    id: 'r-b2-3', skill: 'doc', level: 'B2',
    passage: 'Had the manager read the report more carefully, he would have noticed the mistake before the contract was signed.',
    q: 'Câu này ngụ ý điều gì?',
    options: [
      'Người quản lý đã đọc kỹ báo cáo',
      'Người quản lý không đọc kỹ nên đã bỏ sót lỗi',
      'Lỗi trong báo cáo không quan trọng',
      'Hợp đồng chưa được ký',
    ], answer: 1,
    explain: 'Đây là câu điều kiện loại 3 (Had + S + V3): nói về điều đã không xảy ra trong quá khứ. Quản lý đã không đọc kỹ nên không phát hiện lỗi, và hợp đồng đã được ký.',
  },

  // ===== NGHE =====
  {
    id: 'n-a2-1', skill: 'nghe', level: 'A2',
    text: "The bus to the airport leaves at nine o'clock.",
    q: 'Xe buýt ra sân bay chạy lúc mấy giờ?',
    options: ['9 giờ', '6 giờ', '10 giờ', '9 giờ 30'], answer: 0,
    explain: '“Nine o\'clock” là 9 giờ đúng.',
  },
  {
    id: 'n-a2-2', skill: 'nghe', level: 'A2',
    text: 'Do you want coffee or tea?',
    q: 'Người nói đang hỏi điều gì?',
    options: ['Bạn muốn uống cà phê hay trà?', 'Bạn muốn ăn gì?', 'Bạn có đi làm không?', 'Bạn tên là gì?'], answer: 0,
    explain: '“Do you want … or …?” dùng để hỏi người nghe chọn một trong hai lựa chọn.',
  },
  {
    id: 'n-a2-3', skill: 'nghe', level: 'A2',
    text: 'My brother is twenty-five years old, and he works in a hospital.',
    q: 'Anh trai của người nói làm việc ở đâu?',
    options: ['Trường học', 'Bệnh viện', 'Ngân hàng', 'Nhà hàng'], answer: 1,
    explain: '“Works in a hospital” nghĩa là làm việc ở bệnh viện. “Twenty-five” là 25.',
  },
  {
    id: 'n-b1-1', skill: 'nghe', level: 'B1',
    text: "I'm sorry, but the train has been cancelled. The next one leaves in forty minutes from platform four.",
    q: 'Chuyến tàu tiếp theo khởi hành sau bao lâu, từ sân ga nào?',
    options: ['Sau 40 phút, sân ga số 4', 'Sau 14 phút, sân ga số 4', 'Sau 40 phút, sân ga số 14', 'Sau 4 tiếng, sân ga số 40'], answer: 0,
    explain: '“Forty minutes” là 40 phút; “platform four” là sân ga số 4. “Forty” và “fourteen” rất dễ nhầm khi nghe nhanh.',
  },
  {
    id: 'n-b1-2', skill: 'nghe', level: 'B1',
    text: "If you take the second turn on the left, you'll find the library right next to the bank.",
    q: 'Thư viện nằm ở đâu?',
    options: ['Ngay cạnh ngân hàng, sau ngã rẽ trái thứ hai', 'Đối diện ngân hàng', 'Ngã rẽ phải thứ hai', 'Cạnh bưu điện'], answer: 0,
    explain: 'Rẽ trái ở ngã rẽ thứ hai, thư viện nằm ngay cạnh ngân hàng (“right next to” nghĩa là ngay sát).',
  },
  {
    id: 'n-b1-3', skill: 'nghe', level: 'B1',
    text: 'She said she would have finished the report yesterday, but her computer broke down.',
    q: 'Điều gì khiến cô ấy chưa hoàn thành báo cáo?',
    options: ['Cô ấy quên mất', 'Máy tính bị hỏng', 'Sếp chưa gửi tài liệu', 'Cô ấy bị ốm'], answer: 1,
    explain: '“Her computer broke down” nghĩa là máy tính bị hỏng. “Would have finished” nói về việc lẽ ra đã xong.',
  },
  {
    id: 'n-b2-1', skill: 'nghe', level: 'B2',
    text: 'Despite the rain, the organisers decided to go ahead with the outdoor festival, although they moved the main stage indoors.',
    q: 'Ban tổ chức đã quyết định gì?',
    options: [
      'Hủy lễ hội',
      'Vẫn tổ chức lễ hội ngoài trời nhưng chuyển sân khấu chính vào trong nhà',
      'Dời lễ hội sang năm sau',
      'Chỉ tổ chức trong nhà',
    ], answer: 1,
    explain: '“Despite the rain” là dù trời mưa; “go ahead with” là tiếp tục tổ chức. Sân khấu chính được chuyển vào trong nhà.',
  },
  {
    id: 'n-b2-2', skill: 'nghe', level: 'B2',
    text: "I'd rather you didn't mention the budget cuts at the meeting; it's still a sensitive issue.",
    q: 'Người nói muốn gì?',
    options: [
      'Muốn thảo luận chi tiết về cắt giảm ngân sách',
      'Không muốn nhắc đến việc cắt giảm ngân sách trong cuộc họp',
      'Muốn tăng ngân sách',
      'Không quan tâm đến cuộc họp',
    ], answer: 1,
    explain: '“I\'d rather you didn\'t …” nghĩa là tôi muốn bạn đừng… “Sensitive issue” là vấn đề nhạy cảm.',
  },
  {
    id: 'n-b2-3', skill: 'nghe', level: 'B2',
    text: 'Not only did the team finish ahead of schedule, but they also came in under budget.',
    q: 'Đội làm việc đạt kết quả gì?',
    options: [
      'Hoàn thành trễ và vượt ngân sách',
      'Hoàn thành sớm hơn kế hoạch và tiết kiệm chi phí',
      'Hoàn thành đúng hạn nhưng tốn kém',
      'Không hoàn thành được việc',
    ], answer: 1,
    explain: '“Ahead of schedule” là sớm hơn kế hoạch; “under budget” là không vượt ngân sách. “Not only did … but …” đảo ngữ để nhấn mạnh.',
  },

  // ===== TỪ VỰNG & NGỮ PHÁP =====
  {
    id: 'g-a2-1', skill: 'ngu_phap', level: 'A2',
    q: 'She ___ to school every day.',
    options: ['go', 'goes', 'going', 'gone'], answer: 1,
    explain: 'Thì hiện tại đơn với chủ ngữ ngôi thứ ba số ít (she, he, it) thì động từ thêm -s/-es: she goes.',
  },
  {
    id: 'g-a2-2', skill: 'ngu_phap', level: 'A2',
    q: 'There ___ two apples on the table.',
    options: ['is', 'am', 'are', 'be'], answer: 2,
    explain: '“Two apples” là số nhiều nên đi với “are”: There are two apples.',
  },
  {
    id: 'g-a2-3', skill: 'ngu_phap', level: 'A2',
    q: 'Yesterday, I ___ a film with my friends.',
    options: ['watch', 'watched', 'watching', 'watches'], answer: 1,
    explain: '“Yesterday” là dấu hiệu của quá khứ đơn: động từ có đuôi -ed (watch → watched).',
  },
  {
    id: 'g-b1-1', skill: 'ngu_phap', level: 'B1',
    q: 'I have lived here ___ 2010.',
    options: ['for', 'since', 'from', 'during'], answer: 1,
    explain: '“Since” đi với mốc thời gian (since 2010). “For” đi với khoảng thời gian (for ten years).',
  },
  {
    id: 'g-b1-2', skill: 'ngu_phap', level: 'B1',
    q: 'If it ___ tomorrow, we will stay at home.',
    options: ['rains', 'rain', 'will rain', 'rained'], answer: 0,
    explain: 'Câu điều kiện loại 1: If + hiện tại đơn, will + động từ nguyên mẫu. Không dùng “will” sau “if”.',
  },
  {
    id: 'g-b1-3', skill: 'ngu_phap', level: 'B1',
    q: "I'm looking forward to ___ you again.",
    options: ['see', 'seeing', 'to see', 'seen'], answer: 1,
    explain: '“Look forward to” đi với V-ing: look forward to seeing you nghĩa là mong được gặp lại bạn.',
  },
  {
    id: 'g-b2-1', skill: 'ngu_phap', level: 'B2',
    q: 'Hardly ___ the room when the phone rang.',
    options: ['I had entered', 'had I entered', 'I entered', 'did I enter'], answer: 1,
    explain: 'Đảo ngữ với “Hardly”: Hardly + had + S + V3 + when… Nghĩa: tôi vừa bước vào phòng thì điện thoại reo.',
  },
  {
    id: 'g-b2-2', skill: 'ngu_phap', level: 'B2',
    q: 'The manager, ___ has worked here for ten years, decided to resign.',
    options: ['who', 'which', 'whom', 'whose'], answer: 0,
    explain: '“Who” thay cho người làm chủ ngữ trong mệnh đề quan hệ không xác định (có dấu phẩy).',
  },
  {
    id: 'g-b2-3', skill: 'ngu_phap', level: 'B2',
    q: 'The new policy aims to ___ the number of errors in production.',
    options: ['minimise', 'magnify', 'neglect', 'postpone'], answer: 0,
    explain: '“Minimise” nghĩa là giảm thiểu. “Magnify” là phóng đại, “neglect” là bỏ bê, “postpone” là hoãn lại, đều không hợp nghĩa.',
  },
];

if (typeof module !== 'undefined' && module.exports) module.exports = { QUESTIONS };
