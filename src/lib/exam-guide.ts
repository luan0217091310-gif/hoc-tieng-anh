import type { Part } from "@content/types.ts";
import type { ExamSet } from "./exam.ts";

export type PartSample = {
  /** Ngữ cảnh ngắn của câu mẫu (tự viết mới, không lấy từ đề thi). */
  prompt: string;
  /** Dòng tiếng Anh của đề mẫu (nếu có). */
  english?: string;
  /** Các lựa chọn (nếu là câu trắc nghiệm). */
  options?: string[];
  /** Đáp án hoặc bài mẫu ngắn. */
  answer: string;
  /** Giải thích từng bước vì sao chọn hoặc viết như vậy. */
  why: string;
};

export type PartGuideInfo = {
  what: string;
  /** Mô tả số câu chuẩn ETS; màn hình sẽ kèm thêm số câu thật của đề đang mở. */
  standardCount: string;
  /** Mô tả thời gian chuẩn khi thi thật. */
  time: string;
  scoring: string;
  steps: string[];
  pitfalls: string[];
  sample: PartSample;
};

/** Hướng dẫn đầy đủ trước mỗi phần thi TOEIC (tự viết mới, giữ ngôn ngữ đời thường). */
export const PART_DETAILS: Record<Part, PartGuideInfo> = {
  p1: {
    what: "Nhìn một bức ảnh rồi nghe bốn câu mô tả (A, B, C, D), chọn câu tả đúng nhất những gì thực sự có trong ảnh.",
    standardCount: "6 câu (đề rút gọn: 2 câu)",
    time: "Khoảng 3 giây nhìn ảnh trước mỗi câu và 5 giây chọn đáp án sau khi băng đọc xong.",
    scoring: "Tính vào điểm phần Nghe (5–495 điểm). Mỗi câu đúng đều có giá trị như nhau, bỏ trống tính sai.",
    steps: [
      "Nhìn nhanh ảnh trước khi băng chạy: có người hay chỉ có đồ vật, họ đang làm gì, đồ nằm ở đâu.",
      "Nghe kỹ chủ ngữ và động từ chính của từng câu A, B, C, D; loại ngay câu nói hành động không có trong ảnh.",
      "Giữ tay ở lựa chọn hợp lý nhất cho tới khi nghe hết câu D để tránh bẫy nghe sớm.",
    ],
    pitfalls: [
      "Nghe thấy một từ đúng đồ vật trong ảnh rồi chọn vội, bỏ qua hành động hoặc giới từ vị trí bị sai.",
      "Nhầm âm gần giống nhau (ví dụ: “walking” và “working”, “glass” và “grass”).",
    ],
    sample: {
      prompt: "Ảnh một người đàn ông cầm ô đi dưới mưa gần bến xe buýt.",
      options: [
        "A. He is repairing a bicycle.",
        "B. He is holding an umbrella outdoors.",
        "C. He is sitting inside a library.",
        "D. He is painting a wooden fence.",
      ],
      answer: "B. He is holding an umbrella outdoors.",
      why: "Loại A, C, D vì không có xe đạp, thư viện hay hàng rào. Câu B khớp cả hành động “holding an umbrella” lẫn bối cảnh ngoài trời.",
    },
  },
  p2: {
    what: "Nghe một câu hỏi hoặc câu nói ngắn, sau đó nghe ba lời đáp (A, B, C) và chọn câu trả lời tự nhiên nhất. Câu hỏi và đáp án không hiện chữ trên màn hình.",
    standardCount: "25 câu (đề rút gọn: 6 câu)",
    time: "Mỗi câu có 2 giây chuẩn bị và 5 giây để chọn sau khi nghe xong ba lời đáp.",
    scoring: "Tính vào điểm phần Nghe (5–495 điểm). Bỏ trống tính sai, nên luôn chọn phương án hợp lý nhất.",
    steps: [
      "Tập trung tuyệt đối vào hai chữ đầu của câu hỏi (Who, When, Where, Why, How, Do/Did/Could…) để đoán kiểu thông tin cần nghe.",
      "Loại ngay phương án lặp lại từ trong câu hỏi nhưng sai nghĩa, hoặc trả lời Yes/No cho câu hỏi Wh-.",
      "Chú ý các câu trả lời gián tiếp kiểu “I haven't checked yet” hoặc “Ask Ms. Tran” — rất hay là đáp án đúng.",
    ],
    pitfalls: [
      "Mất tập trung ở đầu câu nên không nghe kịp từ để hỏi, dẫn tới đoán nhầm.",
      "Bị cuốn theo đáp án có cùng một từ phát âm giống câu hỏi (bẫy lặp từ).",
    ],
    sample: {
      prompt: "Nghe câu hỏi rồi chọn lời đáp hợp lý:",
      english: "When will the printer technician arrive?",
      options: [
        "A. Yes, it prints very fast.",
        "B. Right after our lunch break.",
        "C. On the third floor near the stairs.",
      ],
      answer: "B. Right after our lunch break.",
      why: "Câu hỏi bắt đầu bằng “When” (khi nào). A trả lời “Yes” và lặp từ “print”, C chỉ nơi chốn. Chỉ B trả lời thời gian.",
    },
  },
  p3: {
    what: "Nghe một đoạn hội thoại ngắn giữa hai hoặc ba người (thường ở công ty, cửa hàng, sân bay), rồi trả lời ba câu hỏi cho mỗi đoạn.",
    standardCount: "39 câu / 13 đoạn (đề rút gọn: 6 câu / 2 đoạn)",
    time: "Có 12 giây đọc trước ba câu hỏi của mỗi đoạn và 24 giây (8 giây mỗi câu) để chọn sau khi băng dừng.",
    scoring: "Tính vào điểm phần Nghe (5–495 điểm). Ba câu hỏi trong cùng một đoạn thường đi theo đúng thứ tự lời thoại.",
    steps: [
      "Tranh thủ 12 giây trước khi băng chạy để đọc lướt cả ba câu hỏi (chưa cần đọc hết 12 đáp án), gạch ý cần bắt: ở đâu, vấn đề gì, ai sẽ làm gì.",
      "Nghe theo thứ tự: câu 1 hay nằm ở 1–2 lượt đầu, câu 2 ở giữa, câu 3 ở lượt cuối.",
      "Chú ý giọng người đàn ông và người phụ nữ khi câu hỏi nêu rõ “the man” hay “the woman”.",
    ],
    pitfalls: [
      "Cố đọc kỹ từng chữ ở cả 4 đáp án rồi bị lỡ mất lượt mở đầu của băng.",
      "Chọn thông tin được nhắc trước khi hai người đổi ý (hay đi sau “actually”, “instead”, “but”).",
    ],
    sample: {
      prompt: "Câu hỏi mẫu trong đoạn hội thoại đặt phòng họp:",
      english: "What does the woman suggest doing next?",
      options: [
        "A. Moving the meeting to a larger room",
        "B. Cancelling the visitor's trip",
        "C. Ordering coffee from another shop",
        "D. Printing fewer handouts",
      ],
      answer: "A. Moving the meeting to a larger room",
      why: "Câu hỏi hỏi hành động kế tiếp của người phụ nữ → tập trung nghe nửa cuối đoạn thoại, đặc biệt các mẫu đề nghị như “Let's…”, “We could…”, “How about…”.",
    },
  },
  p4: {
    what: "Nghe một bài nói ngắn do một người trình bày (thông báo ở sân bay, tin nhắn thoại, hướng dẫn tham quan, giới thiệu sự kiện), rồi trả lời ba câu hỏi.",
    standardCount: "30 câu / 10 bài nói (đề rút gọn: 6 câu / 2 bài nói)",
    time: "Có 12 giây đọc trước câu hỏi và 24 giây (8 giây mỗi câu) để chọn đáp án sau khi băng dừng.",
    scoring: "Tính vào điểm phần Nghe (5–495 điểm). Ba câu hỏi bám theo trình tự từ đầu tới cuối bài nói.",
    steps: [
      "Đọc nhanh ba câu hỏi trước khi băng phát để biết mình cần tìm ai nói, nói ở đâu, thay đổi gì hay yêu cầu người nghe làm gì.",
      "Căng tai ở hai câu đầu (bối cảnh, mục đích) và câu cuối (lời dặn, việc người nghe cần làm tiếp).",
      "Nếu lỡ mất một chi tiết, chọn nhanh phương án hợp lý nhất rồi sang ngay câu tiếp theo để không trượt cả đoạn sau.",
    ],
    pitfalls: [
      "Nghe sót số giờ, số cổng hoặc ngày đã được sửa lại sau cụm “not…”, “instead of…”.",
      "Suy diễn ngoài bài thay vì bám đúng điều người nói thông báo.",
    ],
    sample: {
      prompt: "Câu hỏi mẫu trong thông báo ở bảo tàng:",
      english: "What are listeners asked to do before leaving?",
      options: [
        "A. Return their audio guides at the desk",
        "B. Sign up for a membership card",
        "C. Wait outside the west gate",
        "D. Buy a map at the gift shop",
      ],
      answer: "A. Return their audio guides at the desk",
      why: "Câu hỏi yêu cầu của người nói luôn nằm ở gần cuối thông báo, thường đi sau “Please remember to…”, “Don't forget to…”.",
    },
  },
  p5: {
    what: "Hoàn thành câu đơn có một chỗ trống bằng cách chọn một trong bốn từ hoặc cụm từ (kiểm tra ngữ pháp và từ vựng).",
    standardCount: "30 câu (đề rút gọn: 12 câu)",
    time: "Nằm chung trong quỹ thời gian phần Đọc (75 phút đề đủ, 22 phút đề rút gọn). Nên giữ khoảng 20–30 giây mỗi câu.",
    scoring: "Tính vào điểm phần Đọc (5–495 điểm). Làm nhanh và chắc Part 5 giúp dư thời gian cho Part 7.",
    steps: [
      "Nhìn bốn đáp án trước: nếu là bốn dạng của cùng một từ (danh từ, tính từ, trạng từ, động từ) thì chỉ cần xét cấu trúc quanh chỗ trống.",
      "Nếu bốn đáp án khác nghĩa hoàn toàn, đọc trọn câu để nắm ngữ cảnh và cụm từ hay đi cùng nhau.",
      "Gặp câu khó quá 40 giây thì chọn tạm một đáp án, đánh dấu trong đầu rồi đi tiếp.",
    ],
    pitfalls: [
      "Dịch từng chữ cả câu dài cho câu hỏi từ loại đơn giản, làm mất nhiều phút cho bài đọc phía sau.",
      "Nhầm giới từ đi với cụm danh từ (ví dụ “due to”, “despite”) với liên từ đi với mệnh đề (“because”, “although”).",
    ],
    sample: {
      prompt: "Câu mẫu kiểm tra từ loại:",
      english: "The new scheduling tool works much more ___ than the old spreadsheet.",
      options: ["A. efficient", "B. efficiently", "C. efficiency", "D. efficiencies"],
      answer: "B. efficiently",
      why: "Chỗ trống bổ nghĩa cho động từ thường “works” sau “more” → cần trạng từ “efficiently”.",
    },
  },
  p6: {
    what: "Điền vào bốn chỗ trống trong một văn bản hoàn chỉnh (email, thông báo, bài báo ngắn), gồm ba câu chọn từ/cụm và một câu chọn cả câu phù hợp mạch văn.",
    standardCount: "16 câu / 4 đoạn (đề rút gọn: 4 câu / 1 đoạn)",
    time: "Nằm chung trong phần Đọc (nên dành khoảng 8–10 phút cho 4 đoạn đề đủ, 2–3 phút cho 1 đoạn đề rút gọn).",
    scoring: "Tính vào điểm phần Đọc (5–495 điểm). Mỗi chỗ trống tính như một câu độc lập.",
    steps: [
      "Đọc lướt tiêu đề và hai câu đầu để biết bài thuộc loại nào (email mời, báo cáo, thông báo) và mốc thời gian chung (quá khứ, hiện tại, tương lai).",
      "Với chỗ trống từ/cụm: xét cả câu trước và câu sau để khớp thì động từ và từ nối (“However”, “Therefore”).",
      "Với chỗ trống điền cả câu: đọc liền câu đứng ngay trước và ngay sau để tìm đại từ thay thế (“this”, “they”, “such changes”) khớp mạch ý.",
    ],
    pitfalls: [
      "Chỉ nhìn đúng câu có chỗ trống nên chọn sai thì động từ hoặc sai từ nối so với câu đứng ngay trước.",
      "Chọn câu điền vào đoạn nghe có vẻ hay nhưng lặp ý hoặc lệch chủ ngữ so với câu sau.",
    ],
    sample: {
      prompt: "Câu mẫu kiểm tra liên kết giữa hai câu:",
      english: "The downtown branch will close for repairs next Monday. ___, customers can use our Northside office.",
      options: ["A. In the meantime", "B. For instance", "C. Even though", "D. Regardless of"],
      answer: "A. In the meantime",
      why: "Câu đầu nói chi nhánh đóng cửa tạm để sửa, câu sau nêu giải pháp trong lúc chờ sửa → “In the meantime” (trong lúc đó) khớp nghĩa và ngữ pháp.",
    },
  },
  p7: {
    what: "Đọc hiểu các văn bản thực tế (tin nhắn, email, thông báo, quảng cáo, bài báo, và bộ hai–ba bài liên quan nhau) rồi trả lời câu hỏi chi tiết, ý chính và suy luận.",
    standardCount: "54 câu (đề rút gọn: 14 câu)",
    time: "Phần tốn thời gian nhất trong phần Đọc — nên dành 50–55 phút ở đề đủ (khoảng 15 phút ở đề rút gọn).",
    scoring: "Tính vào điểm phần Đọc (5–495 điểm). Câu hỏi dễ và khó có điểm ngang nhau, nên đừng sa lầy một câu quá lâu.",
    steps: [
      "Đọc tiêu đề và dòng người gửi/nhận để biết ngay ngữ cảnh văn bản.",
      "Đọc câu hỏi trước để tìm từ khóa (tên riêng, ngày tháng, con số, chủ đề) rồi quét nhanh đoạn chứa thông tin đó.",
      "Với bộ nhiều bài đọc (double/triple passage), câu cuối thường đòi ghép dữ kiện từ hai bài (ví dụ lịch ở bài 1 và email đổi giờ ở bài 2).",
    ],
    pitfalls: [
      "Đọc dịch toàn bộ bài từ chữ đầu tới chữ cuối rồi mới xem câu hỏi, khiến thiếu giờ ở các đoạn cuối.",
      "Bỏ sót chữ “NOT” trong câu hỏi “Which of the following is NOT mentioned?”.",
    ],
    sample: {
      prompt: "Đoạn mẫu: “All staff workshops begin at 9:30 a.m. in Room 204, except Friday's session, which has been moved to the main hall.”",
      english: "Where will Friday's workshop be held?",
      options: ["A. In Room 204", "B. In the main hall", "C. In the training lab", "D. Online"],
      answer: "B. In the main hall",
      why: "Chú ý từ ngoại lệ “except Friday's session” — Room 204 là lịch chung, riêng thứ Sáu chuyển sang “the main hall”.",
    },
  },
  s1: {
    what: "Đọc to hai đoạn văn ngắn (thông báo, quảng cáo, giới thiệu dịch vụ) sao cho rõ âm, ngắt nhịp tự nhiên và đúng ngữ điệu.",
    standardCount: "2 câu",
    time: "Mỗi câu có 45 giây chuẩn bị và 45 giây đọc to.",
    scoring: "Thang 0–3 điểm cho mỗi câu (theo tiêu chí phát âm, trọng âm và ngữ điệu của ETS).",
    steps: [
      "Trong 45 giây chuẩn bị, đọc nhẩm một lượt để tìm các từ khó đọc và đánh dấu chỗ ngắt hơi theo dấu phẩy, dấu chấm.",
      "Lên giọng nhẹ ở các mục đầu trong chuỗi liệt kê (A, B, and C) và hạ giọng ở mục cuối.",
      "Đọc tốc độ vừa phải, rõ âm cuối (/s/, /t/, /ed/) thay vì đọc thật nhanh.",
    ],
    pitfalls: [
      "Nuốt âm cuối hoặc đọc đều đều không ngắt hơi giữa các vế câu dài.",
      "Đọc vội khiến vấp từ rồi dừng quá lâu giữa câu.",
    ],
    sample: {
      prompt: "Đoạn mẫu đọc to (chú ý dấu phẩy và chuỗi ba món):",
      english: "Welcome to Green Park Bakery. Every morning, we bake fresh bread, apple pies, and warm muffins. Visit us before nine o'clock for a free cup of tea.",
      answer: "Ngắt nhẹ sau “Every morning”, lên giọng ở “fresh bread”, “apple pies”, hạ giọng ở “warm muffins”. Nhấn vào “fresh”, “nine o'clock”, “free”.",
      why: "Ngắt nhịp đúng cụm nghĩa giúp người nghe hiểu ngay thông tin chính mà không cần nói nhanh.",
    },
  },
  s2: {
    what: "Nhìn một bức ảnh đời thường và miêu tả bằng tiếng Anh càng rõ càng tốt: bối cảnh, người, hành động và chi tiết xung quanh.",
    standardCount: "2 câu",
    time: "45 giây chuẩn bị và 30 giây nói cho mỗi ảnh.",
    scoring: "Thang 0–3 điểm mỗi câu, chấm từ vựng tả cảnh, ngữ pháp (đặc biệt thì hiện tại tiếp diễn) và độ rõ ràng.",
    steps: [
      "Câu 1 nói tổng quan: ảnh chụp ở đâu (“This picture was taken in…”).",
      "Câu 2–3 tả người nổi bật nhất và việc họ đang làm bằng “is/are + V-ing”.",
      "Câu 4–5 tả đồ vật quanh đó theo vị trí (“on the left”, “in the background”) và thêm một câu cảm nhận nhẹ.",
    ],
    pitfalls: [
      "Chỉ liệt kê rời rạc từng danh từ mà không tạo thành câu đủ chủ ngữ – động từ.",
      "Dùng thì hiện tại đơn thay vì hiện tại tiếp diễn cho hành động đang diễn ra trong ảnh.",
    ],
    sample: {
      prompt: "Ảnh một tiệm sách nhỏ có hai khách đang xem kệ sách gần cửa sổ.",
      answer: "This picture was taken in a small bookstore. Two customers are standing near the window and looking at books on a wooden shelf. On the right, there is a small table with a lamp. It looks quiet and comfortable.",
      why: "Đi đúng khung 4 lớp (nơi chụp → người và hành động → vị trí đồ vật → cảm nhận), câu ngắn nhưng đúng ngữ pháp.",
    },
  },
  s3: {
    what: "Trả lời ba câu hỏi ngắn liên tiếp về một chủ đề quen thuộc như cuộc gọi khảo sát (thói quen hằng ngày, mua sắm, sở thích).",
    standardCount: "3 câu (câu 5–7)",
    time: "3 giây chuẩn bị mỗi câu; 15 giây nói cho câu 5 và 6, 30 giây cho câu 7.",
    scoring: "Thang 0–3 điểm mỗi câu; trả lời thẳng vào câu hỏi và đủ ý trong thời gian quy định.",
    steps: [
      "Câu 5–6 (15 giây): trả lời trực tiếp ngay câu đầu, nếu đề hỏi hai ý (ví dụ “ở đâu” và “bao lâu một lần”) thì chia thành hai câu ngắn.",
      "Câu 7 (30 giây): nêu ý chính → thêm lý do (“because…”) → kể một ví dụ ngắn của chính bạn.",
      "Không cần từ ngữ cầu kỳ; giữ mạch nói liền, tránh im lặng kéo dài.",
    ],
    pitfalls: [
      "Trả lời thiếu ý thứ hai trong câu hỏi ghép hai vế.",
      "Ở câu 7 nói vòng vo mở bài mất hết nửa thời gian mà chưa kịp nêu lý do.",
    ],
    sample: {
      prompt: "Câu hỏi mẫu (15 giây):",
      english: "How do you usually travel to work or school, and how long does it take?",
      answer: "I usually go to work by motorbike. It takes about twenty minutes, or a bit longer when it rains.",
      why: "Trả lời trọn cả hai vế (phương tiện + thời gian) trong hai câu ngắn, tự nhiên và vừa khít 15 giây.",
    },
  },
  s4: {
    what: "Đọc một bảng lịch trình hoặc thông báo có sẵn rồi trả lời ba câu hỏi của người gọi điện (gồm hỏi chi tiết, sửa thông tin sai và liệt kê nhiều mục).",
    standardCount: "3 câu (câu 8–10)",
    time: "45 giây xem bảng trước câu 8; 3 giây chuẩn bị cho câu 9–10; thời gian nói lần lượt là 15 giây, 15 giây và 30 giây.",
    scoring: "Thang 0–3 điểm mỗi câu; ưu tiên độ chính xác thông tin từ bảng và cách diễn đạt thành câu hoàn chỉnh.",
    steps: [
      "Tận dụng 45 giây đầu đọc kỹ tiêu đề, ngày giờ, địa điểm và dòng ghi chú nhỏ (rất hay được hỏi ở câu 9).",
      "Câu 9 thường có một chi tiết sai → mở đầu bằng “I'm sorry, but actually…” rồi đọc đúng thông tin trên bảng.",
      "Câu 10 yêu cầu kể đủ tất cả mục cùng loại → đánh dấu hết các dòng khớp rồi đọc lần lượt bằng “First,… Second,…”.",
    ],
    pitfalls: [
      "Chỉ đọc cộc lốc từ khóa trên bảng (“Monday, nine”) mà không ghép thành câu có chủ ngữ, động từ.",
      "Bỏ sót một mục khi câu 10 hỏi “all sessions / both events”.",
    ],
    sample: {
      prompt: "Trên lịch ghi: “Workshop: Public Speaking — Room 3B, 10:00 a.m. (Free for members)”. Người gọi hỏi: “I heard the workshop costs $20. Is that right?”",
      answer: "Actually, that's not right. The public speaking workshop is free for members, and it starts at ten o'clock in Room 3B.",
      why: "Sửa thẳng chi tiết sai một cách lịch sự rồi bổ sung giờ và phòng để người nghe nắm đủ.",
    },
  },
  s5: {
    what: "Nêu ý kiến cá nhân về một chủ đề công việc hoặc đời sống, bảo vệ quan điểm bằng lý do và ví dụ cụ thể.",
    standardCount: "1 câu (câu 11)",
    time: "45 giây chuẩn bị và 60 giây nói.",
    scoring: "Thang 0–5 điểm (trọng số cao nhất phần Nói): đánh giá lập trường rõ ràng, triển khai ý mạch lạc, ví dụ thuyết phục và phát âm.",
    steps: [
      "10 giây đầu: chọn hẳn một lập trường rõ ràng (đồng ý hoặc không đồng ý, chọn A hoặc B).",
      "Nêu lý do thứ nhất kèm một ví dụ ngắn từ trải nghiệm thật hoặc người quen.",
      "Nêu lý do thứ hai, rồi kết bằng một câu ngắn chốt lại ý kiến của bạn.",
    ],
    pitfalls: [
      "Nói nước đôi “cả hai đều tốt” khiến câu trả lời loãng và hết giờ trước khi kịp nêu ví dụ.",
      "Lặp đi lặp lại cùng một ý bằng nhiều câu khác nhau thay vì thêm ví dụ cụ thể.",
    ],
    sample: {
      prompt: "Đề mẫu: “Do you prefer working alone or in a team?”",
      answer: "I prefer working in a team. First, people bring different ideas, so we solve problems faster. For example, last month my teammate spotted a mistake in our budget that I had missed. Second, sharing tasks makes busy weeks much less stressful. For these reasons, I think teamwork produces better results.",
      why: "Đi đúng khung 4 phần: lập trường → lý do 1 + ví dụ thật → lý do 2 → câu chốt.",
    },
  },
  w1: {
    what: "Nhìn năm bức ảnh và viết MỘT câu hoàn chỉnh cho mỗi ảnh, bắt buộc dùng đúng hai chữ đề cho (được phép chia thì hoặc đổi số ít/nhiều).",
    standardCount: "5 câu",
    time: "8 phút chung cho cả 5 câu (trung bình khoảng 1,5 phút mỗi câu).",
    scoring: "Thang 0–3 điểm mỗi câu; chấm hai tiêu chí chính: đúng ngữ pháp và câu có nghĩa khớp với bức ảnh, dùng đủ hai chữ.",
    steps: [
      "Xem nhanh hai chữ bắt buộc thuộc loại từ nào (danh từ, động từ hay liên từ như “while”, “because”).",
      "Viết một câu đơn giản, rõ ràng bằng hiện tại tiếp diễn cho hành động đang diễn ra trong ảnh.",
      "Đọc lại để kiểm tra: đủ hai chữ chưa, có mạo từ “a/the”, số nhiều “-s”, viết hoa đầu câu và dấu chấm cuối câu chưa.",
    ],
    pitfalls: [
      "Viết hai câu tách biệt thay vì đúng một câu duy nhất.",
      "Quên chia động từ hoặc viết thiếu một trong hai chữ bắt buộc.",
    ],
    sample: {
      prompt: "Ảnh một người phụ nữ đang đọc báo trên ghế công viên. Hai chữ bắt buộc: newspaper / bench.",
      answer: "A woman is reading a newspaper on a park bench.",
      why: "Một câu hoàn chỉnh, dùng đủ cả “newspaper” và “bench”, đúng thì hiện tại tiếp diễn và đủ mạo từ “a”.",
    },
  },
  w2: {
    what: "Đọc một email ngắn rồi viết thư trả lời theo đúng các yêu cầu trong đề (ví dụ: hỏi hai câu, đưa một đề nghị, hoặc giải thích vấn đề).",
    standardCount: "2 câu (câu 6 và 7)",
    time: "10 phút cho mỗi email; hết một email là chuyển sang email kế, không quay lại.",
    scoring: "Thang 0–4 điểm mỗi câu; chấm đủ ý đề yêu cầu, bố cục email gọn gàng, từ vựng và ngữ pháp đúng.",
    steps: [
      "Đọc kỹ dòng yêu cầu tiếng Việt/tiếng Anh xem đề bắt buộc mấy câu hỏi, mấy đề nghị hay mấy thông tin.",
      "Chia thư thành ba phần rõ ràng: lời chào → thân thư (mỗi yêu cầu một đến hai câu) → lời kết và ký tên.",
      "Dành 1–2 phút cuối đếm lại từng yêu cầu trong đề và rà lỗi chính tả, chia động từ.",
    ],
    pitfalls: [
      "Viết hay nhưng sót mất một yêu cầu (ví dụ đề đòi hai câu hỏi mà chỉ viết một câu).",
      "Quên lời chào hoặc lời kết thư, hoặc nhầm vai người gửi và người nhận.",
    ],
    sample: {
      prompt: "Đề mẫu: Đồng nghiệp mời tham gia buổi họp trực tuyến. Trả lời email: xác nhận tham dự và hỏi MỘT câu về tài liệu cần chuẩn bị.",
      answer: "Hi Linh,\n\nThank you for the invitation. I will be glad to join the online meeting tomorrow at nine.\n\nCould you let me know if I should prepare any slides before we start?\n\nBest regards,\nNam",
      why: "Đủ chào – xác nhận – một câu hỏi rõ dấu hỏi – kết thư; ngắn gọn, đúng văn phong công sở.",
    },
  },
  w3: {
    what: "Viết một bài luận ngắn bày tỏ quan điểm về một chủ đề quen thuộc trong công việc hoặc cuộc sống, kèm lý do và ví dụ cụ thể.",
    standardCount: "1 câu (câu 8)",
    time: "30 phút. Bài thi thật khuyến nghị viết tối thiểu 300 chữ (bài luyện trên trang gợi ý từ 200 chữ trở lên).",
    scoring: "Thang 0–5 điểm (trọng số cao nhất phần Viết): chấm lập luận chặt chẽ, tổ chức đoạn rõ ràng, từ vựng và độ đa dạng câu.",
    steps: [
      "3–4 phút đầu lập dàn ý nhanh 4 đoạn: Mở bài (nêu rõ quan điểm) → Lý do 1 + ví dụ → Lý do 2 + ví dụ (hoặc nhìn mặt ngược lại) → Kết bài.",
      "Mỗi thân đoạn giữ một ý chính ở câu đầu, dùng ví dụ cụ thể có người/việc/kết quả thay vì nói chung chung.",
      "Dành 4–5 phút cuối soát lỗi cơ bản: hòa hợp chủ ngữ – động từ, thì quá khứ trong ví dụ, dấu câu và chính tả.",
    ],
    pitfalls: [
      "Viết dài một khối không chia đoạn, hoặc lạc sang chuyện khác không trả lời trực tiếp câu hỏi.",
      "Viết quá ngắn dưới mức yêu cầu hoặc không đưa ví dụ cụ thể nào.",
    ],
    sample: {
      prompt: "Khung mở bài và câu kết mẫu cho đề “Is it better to live in a big city or a small town?”:",
      answer: "Mở bài: “Many people debate whether big cities or small towns offer a better life. In my opinion, living in a small town is healthier and more affordable.”\nKết bài: “In short, although large cities provide more job options, the calm pace and lower costs of a small town make it a better home for most families.”",
      why: "Mở bài nói thẳng lập trường ngay câu thứ hai; kết bài nhắc nhẹ phía đối lập rồi chốt lại quan điểm của mình.",
    },
  },
};

/** Đếm số câu theo từng phần có mặt trong danh sách steps của một đề thi. */
export function examPartList(steps: { part: Part; groups: { part: Part; items: unknown[] }[] }[]): { part: Part; count: number }[] {
  const counts = new Map<Part, number>();
  for (const s of steps) {
    for (const g of s.groups) {
      counts.set(g.part, (counts.get(g.part) ?? 0) + g.items.length);
    }
  }
  return [...counts].map(([part, count]) => ({ part, count }));
}

export const EXAM_MODE_INFO = {
  that: {
    name: "Thi như thật",
    short: "Thi thật",
    summary: "Đúng giờ như phòng thi, không gợi ý, phần nghe phát một lần và không quay lại. Nộp xong có khoảng điểm TOEIC ước tính.",
  },
  luyen: {
    name: "Luyện có gợi ý",
    short: "Luyện",
    summary: "Có hướng dẫn trước từng phần và nút gợi ý cho từng câu (không lộ đáp án), không giới hạn giờ, dừng lúc nào cũng được. Không quy ra điểm TOEIC.",
  },
} as const;

export function modeSummary(set: ExamSet, mode: "that" | "luyen"): string {
  if (mode === "luyen") return EXAM_MODE_INFO.luyen.summary;
  if (set === "noi-1" || set === "viet-1") return "Đúng giờ chuẩn bị và làm bài từng câu, không có gợi ý. Nộp xong so với bài mẫu hoặc nhờ AI chấm.";
  return EXAM_MODE_INFO.that.summary;
}
