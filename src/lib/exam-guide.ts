import type { Part } from "@content/types.ts";
import { IELTS_DETAILS } from "./exam-guide-ielts.ts";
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

/** Hướng dẫn đầy đủ trước mỗi phần thi (tự viết mới, giữ ngôn ngữ đời thường). */
export const PART_DETAILS: Record<Part, PartGuideInfo> = {
  ...IELTS_DETAILS,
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
  vl1: {
    what: "Nghe 8 thông báo, hướng dẫn hoặc tin nhắn ngắn độc lập, mỗi đoạn chỉ phát một lần và trả lời 1 câu hỏi bốn lựa chọn.",
    standardCount: "8 câu (Nghe Phần 1)",
    time: "Nằm trong tổng 40 phút phần Nghe. Có vài giây đọc câu hỏi trước mỗi đoạn và khoảng 10 giây chọn đáp án.",
    scoring: "Tính vào điểm Nghe VSTEP (35 câu quy ra thang 0–10, làm tròn 0,5). Không trừ điểm câu sai.",
    steps: [
      "Đọc thật nhanh câu hỏi và gạch nhẩm từ khóa chính (thời gian, địa điểm, hành động cần làm) trước khi băng chạy.",
      "Nghe trọn cả thông báo, chú ý các câu sửa lại kế hoạch hoặc điều kiện ngoại lệ ở cuối đoạn.",
      "Chọn ngay phương án hợp nhất rồi chuyển mắt sang câu kế tiếp, không dừng tiếc câu cũ.",
    ],
    pitfalls: [
      "Chọn ngay con số hoặc giờ xuất hiện đầu tiên mà không nghe câu đính chính phía sau.",
      "Mải đọc bốn phương án dài trong lúc băng đang chạy nên lỡ ý chính.",
    ],
    sample: {
      prompt: "Nghe thông báo thư viện về việc đổi giờ mở cửa cuối tuần:",
      english: "What time will the main library close on Sunday?",
      options: ["A. At 5:00 p.m.", "B. At 6:00 p.m.", "C. At 7:00 p.m.", "D. At 8:00 p.m."],
      answer: "B. At 6:00 p.m.",
      why: "Nếu thông báo nói bình thường đóng lúc 8 giờ nhưng Chủ nhật này bảo trì hệ thống nên đóng sớm hai tiếng, đáp án là 6 giờ.",
    },
  },
  vl2: {
    what: "Nghe 3 đoạn hội thoại hằng ngày hoặc nơi làm việc, mỗi hội thoại gồm 4 câu hỏi về bối cảnh, chi tiết và thái độ người nói.",
    standardCount: "12 câu (3 hội thoại × 4 câu)",
    time: "Nằm trong tổng 40 phút phần Nghe; có khoảng 15 giây đọc trước bốn câu hỏi của từng đoạn.",
    scoring: "Tính vào điểm Nghe VSTEP (thang 0–10, làm tròn 0,5).",
    steps: [
      "Tranh thủ 15 giây đọc câu hỏi để biết mình sắp nghe về ai, ở đâu và có vấn đề gì.",
      "Bám theo thứ tự câu hỏi: thông thường 4 câu hỏi đi theo đúng mạch thời gian của đoạn hội thoại.",
      "Chú ý giọng điệu đồng tình, ngạc nhiên hay từ chối khéo để trả lời câu hỏi thái độ.",
    ],
    pitfalls: [
      "Chỉ tập trung vào một người nói mà bỏ sót câu chốt quyết định của người kia.",
      "Bỏ lỡ câu hỏi cuối về bước tiếp theo do nghe chưa hết đoạn.",
    ],
    sample: {
      prompt: "Hai đồng nghiệp bàn chuyện dời lịch họp dự án sang chiều thứ Năm:",
      english: "Why does the woman suggest moving the meeting?",
      options: ["A. The projector is broken.", "B. The client arrives later than planned.", "C. She has a dentist appointment.", "D. The report is still incomplete."],
      answer: "B. The client arrives later than planned.",
      why: "Lắng nghe mệnh đề sau “because” hoặc “since” khi người phụ nữ nêu lý do đổi lịch.",
    },
  },
  vl3: {
    what: "Nghe 3 bài nói chuyện, bài giảng ngắn hoặc phỏng vấn chuyên sâu hơn, mỗi bài 5 câu hỏi kiểm tra ý chính, chi tiết và suy luận (mức B2–C1).",
    standardCount: "15 câu (3 bài nói × 5 câu)",
    time: "Nằm trong tổng 40 phút phần Nghe; có khoảng 20 giây đọc trước 5 câu hỏi của mỗi bài.",
    scoring: "Tính vào điểm Nghe VSTEP (thang 0–10, làm tròn 0,5).",
    steps: [
      "Đọc trước 5 câu hỏi để chia bài nói thành các chặng thông tin (mở đầu → nguyên nhân/ví dụ → kết luận).",
      "Nghe các cụm chuyển ý như “first”, “however”, “as a result”, “the main drawback” để biết câu trả lời sắp xuất hiện.",
      "Với câu suy luận, kết hợp quan điểm chung của diễn giả thay vì tìm từ trùng nguyên văn.",
    ],
    pitfalls: [
      "Bị rối khi gặp một từ chuyên ngành lạ rồi bỏ lỡ cả phần sau dù câu hỏi không hỏi từ đó.",
      "Nhầm ví dụ minh họa nhỏ với ý chính của cả bài giảng.",
    ],
    sample: {
      prompt: "Bài nói ngắn về lợi ích của công viên nhỏ trong khu đô thị đông dân:",
      english: "What is the main topic of the talk?",
      options: ["A. Building wider highways", "B. Small green spaces in crowded cities", "C. Traditional rural farming", "D. Indoor office plants"],
      answer: "B. Small green spaces in crowded cities",
      why: "Câu mở đầu và phần tóm kết của bài giảng luôn nhắc lại chủ đề bao quát nhất.",
    },
  },
  vr1: {
    what: "Bài đọc thứ nhất trong 4 bài đọc VSTEP, chủ đề đời sống quen thuộc (khoảng bậc 3 / B1), gồm 10 câu hỏi.",
    standardCount: "10 câu (Bài đọc 1/4)",
    time: "Nằm trong 60 phút chung của phần Đọc (nên dành khoảng 12–13 phút cho bài này để dư giờ cho bài 3 và 4).",
    scoring: "Tính vào điểm Đọc VSTEP (40 câu quy ra thang 0–10, làm tròn 0,5).",
    steps: [
      "Đọc tiêu đề và câu đầu mỗi đoạn trong 1 phút để nắm bản đồ bài viết.",
      "Trả lời nhóm câu hỏi chi tiết và từ đồng nghĩa theo đúng thứ tự đoạn văn, giữ câu hỏi ý chính lại cuối cùng.",
      "Đối chiếu lại đúng dòng chứa bằng chứng trước khi chốt đáp án.",
    ],
    pitfalls: [
      "Mất quá nhiều thời gian cho bài đầu khiến thiếu giờ ở bài học thuật cuối cùng.",
      "Suy diễn bằng kiến thức ngoài đời thay vì căn cứ vào nội dung bài viết.",
    ],
    sample: {
      prompt: "Bài giới thiệu một nhóm chạy bộ cộng đồng cuối tuần ở thành phố:",
      english: "According to paragraph 2, how can beginners join the group?",
      options: ["A. Pay an annual fee online", "B. Show up at the park gate on Saturday morning", "C. Submit a medical report first", "D. Run at least ten kilometers alone"],
      answer: "B. Show up at the park gate on Saturday morning",
      why: "Tìm từ khóa “beginners” trong đoạn 2 sẽ thấy hướng dẫn đăng ký trực tiếp tại cổng công viên.",
    },
  },
  vr2: {
    what: "Bài đọc thứ hai ở mức B1–B2 (khoảng 450–500 từ), gồm 10 câu hỏi kiểm tra thông tin chi tiết, đại từ thay thế và mục đích đoạn văn.",
    standardCount: "10 câu (Bài đọc 2/4)",
    time: "Nằm trong 60 phút phần Đọc (nên dành khoảng 14–15 phút).",
    scoring: "Tính vào điểm Đọc VSTEP (thang 0–10, làm tròn 0,5).",
    steps: [
      "Với câu hỏi đại từ (“they”, “it”, “this”), đọc kỹ câu ngay trước nó và kiểm tra số ít / số nhiều.",
      "Với câu hỏi “NOT true”, gạch từng ý đã tìm thấy trong bài để loại trừ chắc chắn.",
      "Chú ý cách diễn đạt lại bằng từ đồng nghĩa giữa bài đọc và phương án đúng.",
    ],
    pitfalls: [
      "Chọn phương án lặp nguyên văn một từ trong bài nhưng bị đảo ngược nghĩa khẳng định / phủ định.",
      "Đọc quá lướt các từ hạn định như “only”, “rarely”, “most”.",
    ],
    sample: {
      prompt: "Câu hỏi tìm từ thay thế trong bài đọc về thư viện số:",
      english: "The word “they” in paragraph 3 refers to ____.",
      options: ["A. printed books", "B. local schools", "C. library members", "D. older computers"],
      answer: "C. library members",
      why: "Thay lần lượt từng phương án vào vị trí của “they” xem câu có khớp nghĩa và đúng chủ thể hành động hay không.",
    },
  },
  vr3: {
    what: "Bài đọc thứ ba ở mức B2, nội dung xã hội hoặc khoa học thường thức, gồm 10 câu hỏi có thêm câu đoán nghĩa từ theo ngữ cảnh và suy luận.",
    standardCount: "10 câu (Bài đọc 3/4)",
    time: "Nằm trong 60 phút phần Đọc (nên dành khoảng 15–16 phút).",
    scoring: "Tính vào điểm Đọc VSTEP (thang 0–10, làm tròn 0,5).",
    steps: [
      "Với câu hỏi từ vựng, đọc trọn câu chứa từ đó và câu liền kề để bắt manh mối giải thích hoặc tương phản.",
      "Phân biệt rõ ý của tác giả với quan điểm của người khác được trích dẫn trong bài.",
      "Nếu bí một câu quá 90 giây, chọn phương án khả dĩ nhất rồi đi tiếp để kịp làm Bài 4.",
    ],
    pitfalls: [
      "Chọn nghĩa phổ biến nhất của từ thay vì nghĩa đúng trong ngữ cảnh bài đọc.",
      "Bỏ trống câu hỏi khi hết giờ (thi VSTEP không trừ điểm câu sai).",
    ],
    sample: {
      prompt: "Câu hỏi đoán nghĩa từ trong ngữ cảnh bài viết về làm việc từ xa:",
      english: "The word “flexible” in paragraph 2 is closest in meaning to ____.",
      options: ["A. adaptable", "B. expensive", "C. permanent", "D. strict"],
      answer: "A. adaptable",
      why: "Đoạn văn nói nhân viên được đổi khung giờ theo lịch gia đình, nên “flexible” đồng nghĩa với “adaptable” (linh hoạt).",
    },
  },
  vr4: {
    what: "Bài đọc thứ tư ở mức B2–C1, mang tính phân tích hoặc học thuật sâu hơn, gồm 10 câu hỏi về lập luận, giọng điệu tác giả và câu chèn ý.",
    standardCount: "10 câu (Bài đọc 4/4)",
    time: "Nằm trong 60 phút phần Đọc (nên dành khoảng 16–18 phút).",
    scoring: "Tính vào điểm Đọc VSTEP (thang 0–10, làm tròn 0,5).",
    steps: [
      "Theo dõi mạch lập luận từng đoạn: tác giả đang nêu hiện tượng, so sánh hai giả thuyết hay phản biện?",
      "Với câu hỏi giọng điệu (tone/attitude), để ý các tính từ và trạng từ đánh giá như “promising”, “cautious”, “overstated”.",
      "Chừa 2 phút cuối kiểm tra phiếu trả lời để bảo đảm cả 40 câu Đọc đều đã chọn.",
    ],
    pitfalls: [
      "Chọn đáp án mang thái độ cực đoan (“completely useless”, “always”) khi bài viết thực tế phân tích cân bằng.",
      "Hết giờ ngay ở bài 4 vì tốn quá nhiều phút cho các bài trước.",
    ],
    sample: {
      prompt: "Câu hỏi thái độ tác giả trong bài phân tích trí tuệ nhân tạo hỗ trợ y tế:",
      english: "What is the author's attitude toward diagnostic software?",
      options: ["A. Cautiously optimistic", "B. Completely hostile", "C. Indifferent", "D. Purely humorous"],
      answer: "A. Cautiously optimistic",
      why: "Bài viết ghi nhận lợi ích phát hiện sớm nhưng nhắc vẫn cần bác sĩ kiểm chứng — tức là lạc quan có thận trọng.",
    },
  },
  vw1: {
    what: "Viết một bức thư hoặc email dài tối thiểu 120 từ phản hồi một tình huống thực tế (thư thân mật cho bạn hoặc thư trang trọng cho cơ quan/đối tác).",
    standardCount: "1 bài (chiếm 1/3 điểm Viết)",
    time: "20 phút (nằm trong 60 phút kỹ năng Viết).",
    scoring: "Thang 0–10 (chiếm 1/3 tổng điểm Viết): đánh giá mức hoàn thành mọi ý đề hỏi, tổ chức thư, vốn từ và độ chính xác ngữ pháp.",
    steps: [
      "Xác định ngay văn phong (thân mật hay trang trọng) và gạch ra đủ 3–4 ý đề bài yêu cầu trả lời.",
      "Viết theo bố cục chuẩn: Lời chào → Lý do viết thư → Thân thư trả lời đủ từng câu hỏi của đề → Lời kết và ký tên.",
      "Đếm số chữ đạt trên 120 từ và dành 3 phút cuối soát lỗi thì, giới từ, chính tả.",
    ],
    pitfalls: [
      "Bỏ sót một ý phụ trong đề bài (ví dụ đề hỏi 3 câu nhưng chỉ trả lời 2).",
      "Lẫn lộn giọng thân mật và trang trọng trong cùng một bức thư.",
    ],
    sample: {
      prompt: "Đề mẫu: Viết email khoảng 120 từ phản hồi bạn cùng lớp hỏi kinh nghiệm học buổi tối và rủ cùng lập nhóm ôn tập.",
      answer: "Hi Minh,\n\nThanks for your message. I am happy to share how I organize my evening study...\n\nBest,\nAn",
      why: "Mở đầu thân mật đúng đối tượng, trả lời lần lượt mọi ý đề hỏi và kết thư tự nhiên.",
    },
  },
  vw2: {
    what: "Viết một bài luận dài tối thiểu 250 từ trình bày quan điểm, phân tích ưu nhược điểm hoặc nêu nguyên nhân – giải pháp cho một vấn đề xã hội.",
    standardCount: "1 bài (chiếm 2/3 điểm Viết)",
    time: "40 phút (nằm trong 60 phút kỹ năng Viết).",
    scoring: "Thang 0–10 (chiếm 2/3 tổng điểm Viết): chấm tính thuyết phục, mạch lạc giữa các đoạn, sự đa dạng từ vựng B2–C1 và ngữ pháp.",
    steps: [
      "Dành 5 phút lập dàn ý 4 đoạn: Mở bài (dẫn đề + nêu rõ lập trường) → Thân bài 1 (luận điểm + giải thích + ví dụ) → Thân bài 2 (luận điểm 2 hoặc phản biện cân bằng) → Kết bài.",
      "Mỗi thân đoạn bắt đầu bằng câu chủ đề rõ ràng và dùng từ nối tự nhiên (However, Furthermore, As a result).",
      "Bảo đảm độ dài từ 250 chữ trở lên, dành 5 phút cuối soát lỗi ngữ pháp và lặp từ.",
    ],
    pitfalls: [
      "Viết dưới 250 từ hoặc chỉ liệt kê ý mà không giải thích và không có ví dụ.",
      "Đưa quá nhiều ý rời rạc trong một đoạn khiến bài thiếu chiều sâu.",
    ],
    sample: {
      prompt: "Khung mở bài mẫu cho đề bàn về lợi ích và mặt trái của học trực tuyến:",
      answer: "Online learning has transformed how adults and university students access education. While studying through a screen offers unmatched convenience, I believe a blended model works best because learners still need direct human interaction.",
      why: "Giới thiệu ngắn bối cảnh rồi nêu thẳng quan điểm cân bằng, mở đường rõ cho hai thân đoạn phía sau.",
    },
  },
  vs1: {
    what: "Phần 1 Nói (Tương tác xã hội): trả lời các câu hỏi ngắn về 2 chủ đề đời sống quen thuộc (sở thích, công việc, đi lại, thói quen...).",
    standardCount: "1 phần (2 chủ đề, 6 câu hỏi ngắn)",
    time: "Khoảng 3 phút, không có thời gian chuẩn bị dài (có 15 giây đọc qua các câu hỏi).",
    scoring: "Tính vào điểm Nói VSTEP (thang 0–10): chấm phát âm, độ trôi chảy, từ vựng và ngữ pháp tự nhiên.",
    steps: [
      "Trả lời trực tiếp từng câu hỏi rồi mở rộng thêm 1–2 câu nêu lý do hoặc ví dụ ngắn thay vì chỉ nói Yes/No.",
      "Giữ tốc độ vừa phải, nói rõ âm cuối và chuyển tự nhiên từ chủ đề 1 sang chủ đề 2.",
      "Dùng các cụm mở lời quen thuộc như “Actually…”, “In my free time…”, “The main reason is…”.",
    ],
    pitfalls: [
      "Trả lời quá cộc lốc 3–4 từ khiến giám khảo không đủ dữ liệu đánh giá trình độ.",
      "Nói lan man quá lâu ở câu đầu tiên rồi hết giờ cho các câu sau.",
    ],
    sample: {
      prompt: "Chủ đề mẫu: Thói quen đọc sách và buổi cuối tuần.",
      answer: "I usually read for twenty minutes before bed because it helps me unwind after looking at screens all day. Most of the time, I choose short biographies or practical books about health.",
      why: "Trả lời thẳng tần suất, thêm lý do và loại sách cụ thể trong hai câu gọn gàng.",
    },
  },
  vs2: {
    what: "Phần 2 Nói (Thảo luận giải pháp): nhận một tình huống cùng 3 phương án gợi ý; chọn 1 phương án tốt nhất và giải thích vì sao không chọn 2 phương án còn lại.",
    standardCount: "1 phần (1 tình huống, 3 lựa chọn)",
    time: "1 phút chuẩn bị và tối đa 3 phút trình bày.",
    scoring: "Tính vào điểm Nói VSTEP (thang 0–10): chấm khả năng lập luận so sánh, liên kết ý và sử dụng từ vựng phù hợp ngữ cảnh.",
    steps: [
      "Trong 1 phút chuẩn bị: chốt ngay 1 lựa chọn dễ nói nhất, ghi 2 lý do ủng hộ và 1 hạn chế cho mỗi phương án bị loại.",
      "Nói theo khung 4 bước: Nhắc lại tình huống + chốt lựa chọn → 2 lý do chọn → Lý do loại 2 phương án kia → Kết luận ngắn.",
      "Dùng từ nối so sánh rõ ràng: “Compared to…”, “On the other hand…”, “Although it sounds appealing…”.",
    ],
    pitfalls: [
      "Chỉ nói về phương án mình chọn mà quên giải thích vì sao không chọn hai phương án còn lại.",
      "Lưỡng lự không chốt rõ phương án nào là lựa chọn cuối cùng.",
    ],
    sample: {
      prompt: "Tình huống mẫu: Chọn quà chia tay đồng nghiệp giữa sách, cây để bàn và bữa tối chung.",
      answer: "If I had to choose a farewell gift, I would go with a team dinner because shared memories last longer than objects. A book can be hard to pick if we do not know their exact taste, and a desk plant might be inconvenient to carry home.",
      why: "Chốt ngay lựa chọn, nêu lý do thuyết phục và loại hợp lý hai phương án còn lại.",
    },
  },
  vs3: {
    what: "Phần 3 Nói (Phát triển chủ đề): trình bày một bài nói có tổ chức về chủ đề lớn (dựa theo 3 ý gợi ý trên sơ đồ hoặc ý riêng) và trả lời ngắn các câu hỏi mở rộng.",
    standardCount: "1 phần (1 chủ đề + 3 câu hỏi mở rộng)",
    time: "1 phút chuẩn bị và tối đa 3 phút nói + trả lời mở rộng.",
    scoring: "Tính vào điểm Nói VSTEP (thang 0–10): phần phân loại rõ nhất mức B2 và C1 qua chiều sâu lập luận và cấu trúc câu.",
    steps: [
      "Trong 1 phút chuẩn bị: chọn 2–3 ý gợi ý trên màn hình, gắn cho mỗi ý một ví dụ đời thực ngắn gọn.",
      "Mở bài giới thiệu chủ đề → Lần lượt phát triển từng ý có từ nối (First of all, Second, Finally) → Chốt lại bằng một câu tóm tắt → Trả lời thêm các câu hỏi mở rộng cuối đề.",
      "Giữ bình tĩnh nếu vấp từ: diễn đạt bằng cụm từ đơn giản hơn thay vì im lặng quá lâu.",
    ],
    pitfalls: [
      "Đọc nguyên văn 3 cụm từ gợi ý trên đề mà không giải thích hay thêm ví dụ.",
      "Quên trả lời phần câu hỏi mở rộng phía dưới đề.",
    ],
    sample: {
      prompt: "Chủ đề mẫu: Lợi ích của việc học ngoại ngữ đối với người đi làm (cơ hội nghề nghiệp, mở rộng hiểu biết, tự tin du lịch).",
      answer: "Learning a foreign language brings major benefits to working adults. First, it opens up better career opportunities because many companies collaborate with international partners. Second, reading news or books in another language broadens our perspective...",
      why: "Có câu mở chủ đề, triển khai từng ý bằng lý do và ví dụ rõ ràng.",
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
  if (set === "vstep-1") {
    return mode === "luyen"
      ? "Chế độ luyện đề VSTEP: có hướng dẫn trước từng phần và nút gợi ý không lộ đáp án, không giới hạn giờ, nghe lại tự do. Không quy ra điểm chính thức."
      : "Đúng nhịp thi VSTEP bậc 3–5: Nghe 35 câu phát một lần, Đọc 40 câu (60 phút), Viết 2 bài (60 phút) và Nói 3 phần. Nộp xong có khoảng điểm ước tính thang 10.";
  }
  if (set === "ielts-1") {
    return mode === "luyen"
      ? "Chế độ luyện đề IELTS: có hướng dẫn trước từng phần và nút gợi ý không lộ đáp án, không giới hạn giờ, nghe lại tự do. Không quy ra điểm."
      : "Đúng nhịp thi IELTS Academic: Nghe 40 câu phát một lần, Đọc 40 câu (60 phút), Viết 2 bài (60 phút) và Nói 3 phần. Nộp xong có khoảng điểm ước tính thang 9.";
  }
  if (mode === "luyen") return EXAM_MODE_INFO.luyen.summary;
  if (set === "noi-1" || set === "noi-2" || set === "viet-1" || set === "viet-2") return "Đúng giờ chuẩn bị và làm bài từng câu, không có gợi ý. Nộp xong so với bài mẫu hoặc nhờ AI chấm.";
  return EXAM_MODE_INFO.that.summary;
}
