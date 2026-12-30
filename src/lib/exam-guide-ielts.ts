import type { Part } from "@content/types.ts";
import type { PartGuideInfo } from "./exam-guide.ts";

/** Hướng dẫn từng phần của đề IELTS Academic. Số câu, thời gian theo mô tả đề trên ielts.org; ví dụ tự viết. */
export const IELTS_DETAILS: Record<Extract<Part, `i${string}`>, PartGuideInfo> = {
  il1: {
    what: "Nghe hai người trao đổi về một việc hằng ngày, như đăng ký dịch vụ hoặc hỏi chỗ ở, rồi điền chữ và số còn thiếu vào phiếu.",
    standardCount: "10 câu",
    time: "Khoảng 7 phút, băng phát một lần. Có thời gian đọc trước câu hỏi của từng nửa.",
    scoring: "Mỗi câu đúng một điểm. Tổng 40 câu Nghe đổi ra thang 0–9. Viết sai chính tả là mất điểm.",
    steps: [
      "Đọc phiếu trước khi băng chạy, đoán chỗ trống cần tên, số, ngày hay đồ vật.",
      "Câu hỏi đi đúng thứ tự trong băng: điền xong câu này thì mắt chuyển ngay sang câu sau.",
      "Gõ đúng chữ nghe được, không đổi sang chữ cùng nghĩa.",
    ],
    pitfalls: [
      "Ghi con số đầu tiên nghe thấy, trong khi người nói sửa lại ngay sau đó.",
      "Viết quá số chữ đề cho phép, câu đó tính sai dù ý đúng.",
    ],
    sample: { prompt: "Phiếu thuê phòng tập, điền một chữ hoặc một số:", english: "Room needed for ___ people", answer: "14 (gõ số hay gõ “fourteen” đều được)", why: "Băng nói “about twelve… actually, two more have just joined, so fourteen”. Con số sau chữ “actually” mới là số cuối cùng." },
  },
  il2: {
    what: "Nghe một người giới thiệu về nơi chốn hoặc dịch vụ quen thuộc, như bảo tàng, khu dân cư, rồi trả lời trắc nghiệm và nối thông tin.",
    standardCount: "10 câu",
    time: "Khoảng 7 phút, băng phát một lần.",
    scoring: "Mỗi câu đúng một điểm, tính vào 40 câu Nghe.",
    steps: [
      "Với câu nối, đọc kỹ danh sách lựa chọn trước vì danh sách không đọc theo thứ tự trong băng.",
      "Gạch chữ khóa ở từng câu, chờ người nói nhắc tới rồi mới chọn.",
      "Mỗi lựa chọn trong băng thường được nói bằng chữ khác: “free” có thể là “there is no charge”.",
    ],
    pitfalls: [
      "Chọn ngay khi nghe đúng một chữ có trong đáp án.",
      "Mất dấu một câu rồi mải nghĩ, lỡ luôn hai câu sau. Hãy bỏ qua và bắt câu kế.",
    ],
    sample: { prompt: "Nối nơi chốn với thông tin:", english: "The rooftop garden ___", options: ["A. closes in winter", "B. must be booked", "C. has no entrance fee"], answer: "B. must be booked", why: "Người nói bảo “you'll need to reserve a time slot online”, tức là phải đặt chỗ trước." },
  },
  il3: {
    what: "Nghe hai đến bốn người bàn chuyện học, thường là sinh viên với nhau hoặc với giảng viên, về bài tập hay kế hoạch nghiên cứu.",
    standardCount: "10 câu",
    time: "Khoảng 8 phút, băng phát một lần.",
    scoring: "Mỗi câu đúng một điểm, tính vào 40 câu Nghe.",
    steps: [
      "Phân biệt ai đang nói: câu hỏi thường hỏi ý của đúng một người, hoặc điều cả hai đồng ý.",
      "Nghe các chữ báo đổi ý: “I thought… but”, “to be honest”, “you've convinced me”.",
      "Đọc trước cả ba, bốn lựa chọn và tự nói lại ngắn gọn mỗi lựa chọn khác nhau ở đâu.",
    ],
    pitfalls: [
      "Lấy ý kiến lúc đầu của người nói, trong khi cuối đoạn họ đã đổi ý.",
      "Lẫn điều một người đề nghị với điều cả nhóm quyết định.",
    ],
    sample: { prompt: "Câu hỏi mẫu:", english: "What do the students decide to change in their survey?", options: ["A. the number of questions", "B. the order of questions", "C. the age group", "D. the closing date"], answer: "B. the order of questions", why: "Một người muốn bớt câu hỏi, người kia không chịu; cuối cùng cả hai đồng ý “just move the easy ones to the front”." },
  },
  il4: {
    what: "Nghe một bài giảng ngắn về chủ đề học thuật rồi điền chữ vào bản ghi tóm tắt.",
    standardCount: "10 câu",
    time: "Khoảng 8 phút, băng phát một lần, thường không nghỉ giữa bài.",
    scoring: "Mỗi câu đúng một điểm, tính vào 40 câu Nghe. Đây thường là phần khó nhất.",
    steps: [
      "Đọc các đề mục của bản ghi để biết bài giảng đi qua những ý nào.",
      "Đoán loại từ ở chỗ trống: sau “the” thường là danh từ, sau “to” thường là động từ.",
      "Nghe câu chuyển ý như “Turning to…”, “The second problem…” để biết mình đang ở mục nào.",
    ],
    pitfalls: [
      "Thiếu “s” của danh từ số nhiều.",
      "Cố hiểu hết bài giảng thay vì chỉ bắt chữ đang thiếu.",
    ],
    sample: { prompt: "Điền một chữ vào bản ghi:", english: "Early lighthouse lamps burned ___", answer: "oil (đúng một chữ như đề yêu cầu)", why: "Người giảng nói “long before electricity, keepers relied on oil”. Chỉ một chữ, đúng như đề yêu cầu." },
  },
  ir1: {
    what: "Bài đọc thứ nhất, dễ nhất trong ba bài: kể sự việc hoặc mô tả. Hay gặp câu đúng, sai, không nói tới và câu điền chữ.",
    standardCount: "13 câu",
    time: "Nên dành khoảng 17 phút trong 60 phút của phần Đọc.",
    scoring: "Mỗi câu đúng một điểm. Tổng 40 câu Đọc đổi ra thang 0–9.",
    steps: [
      "Đọc lướt tiêu đề và câu đầu mỗi đoạn trong hai phút để biết đoạn nào nói gì.",
      "Câu hỏi cùng một dạng thường đi theo thứ tự bài, nên tìm câu sau ở phía dưới câu trước.",
      "Bài nói giống câu hỏi: True. Bài nói ngược lại: False. Bài không hề nói tới: Not given.",
    ],
    pitfalls: [
      "Chọn False khi bài chỉ không nhắc tới. False phải có câu trong bài nói ngược lại.",
      "Điền chữ của mình thay vì chép đúng chữ trong bài.",
    ],
    sample: { prompt: "Bài viết: “The bridge opened in 1932 and was painted grey.”", english: "The bridge took four years to build.", options: ["A. True", "B. False", "C. Not given"], answer: "C. Not given", why: "Bài chỉ nói năm mở cầu và màu sơn, không nói xây mất bao lâu, nên không thể kết luận đúng hay sai." },
  },
  ir2: {
    what: "Bài đọc thứ hai, chủ đề công việc hoặc giáo dục. Hay gặp câu nối tiêu đề với đoạn và nối ý kiến với người nói.",
    standardCount: "13 câu",
    time: "Nên dành khoảng 20 phút.",
    scoring: "Mỗi câu đúng một điểm, tính vào 40 câu Đọc.",
    steps: [
      "Nối tiêu đề: đọc câu đầu và câu cuối của đoạn, tự đặt tên đoạn bằng tiếng Việt rồi mới tìm tiêu đề gần nhất.",
      "Nối người: tìm họ tên trong bài trước (chữ viết hoa dễ thấy), đọc hai câu quanh đó.",
      "Danh sách tiêu đề luôn dư vài cái, không cần dùng hết.",
    ],
    pitfalls: [
      "Chọn tiêu đề vì có một chữ trùng với đoạn, trong khi chữ đó chỉ là chi tiết nhỏ.",
      "Đọc kỹ từng chữ từ đầu bài rồi hết giờ ở bài thứ ba.",
    ],
    sample: { prompt: "Đoạn văn nói quán cà phê mất khách vì đường bị rào suốt một năm, và chủ quán phải bán bánh qua mạng.", options: ["A. A change forced by building work", "B. How to bake for beginners"], answer: "A. A change forced by building work", why: "Ý chính là việc làm đường buộc quán đổi cách bán. Bánh chỉ là chi tiết." },
  },
  ir3: {
    what: "Bài đọc thứ ba, khó nhất: bàn luận, có quan điểm của người viết. Hay gặp câu đồng ý hay không với người viết, trắc nghiệm và hoàn thành câu.",
    standardCount: "14 câu",
    time: "Nên để dành ít nhất 20 phút.",
    scoring: "Mỗi câu đúng một điểm, tính vào 40 câu Đọc.",
    steps: [
      "Phân biệt sự kiện với ý kiến của người viết: tìm “arguably”, “it is hard to accept”, “surprisingly”.",
      "Yes: người viết nghĩ như vậy. No: người viết nghĩ ngược lại. Not given: không biết người viết nghĩ gì.",
      "Trắc nghiệm: tự trả lời bằng lời mình trước, rồi mới nhìn bốn lựa chọn.",
    ],
    pitfalls: [
      "Lấy ý kiến của người được trích lời làm ý kiến của người viết.",
      "Để trống câu khó. Sai không bị trừ điểm, nên luôn chọn một đáp án.",
    ],
    sample: { prompt: "Bài viết: “Critics call the plan a waste of money, but the figures suggest otherwise.”", english: "The writer believes the plan wastes money.", options: ["A. Yes", "B. No", "C. Not given"], answer: "B. No (người viết nghĩ ngược lại)", why: "Người chê là “critics”, còn người viết nói số liệu cho thấy điều ngược lại." },
  },
  iw1: {
    what: "Nhìn bảng số liệu, biểu đồ hoặc sơ đồ rồi viết đoạn mô tả ít nhất 150 từ. Chỉ tả và so sánh, không nêu ý kiến.",
    standardCount: "1 bài (chiếm một phần ba điểm Viết)",
    time: "Nên dành 20 phút trong 60 phút của phần Viết.",
    scoring: "Bốn tiêu chí ngang nhau: đủ ý theo đề, mạch lạc, từ vựng, ngữ pháp. Bài 2 nặng gấp đôi bài này.",
    steps: [
      "Câu đầu: nói lại đề bằng chữ khác, đủ cái gì, ở đâu, khi nào.",
      "Câu tổng quan: nêu một hai điểm nổi bật nhất, chưa cần số.",
      "Hai đoạn thân bài: gom số liệu theo nhóm giống nhau, chọn số đáng nói để so sánh.",
    ],
    pitfalls: [
      "Đọc lại từng con số trong bảng mà không so sánh gì.",
      "Thiếu câu tổng quan. Không có câu này thì khó vượt điểm 5 ở tiêu chí đầu.",
    ],
    sample: { prompt: "Câu tổng quan mẫu cho bảng số khách của bốn bảo tàng:", answer: "Overall, visitor numbers rose at every museum except the smallest one, and the gap between the most and least popular widened considerably.", why: "Nêu xu hướng chung và chỗ khác biệt nhất, chưa cần con số cụ thể." },
  },
  iw2: {
    what: "Viết bài luận ít nhất 250 từ về một vấn đề xã hội: nêu ý kiến, bàn hai mặt, hoặc nguyên nhân và cách giải quyết.",
    standardCount: "1 bài (chiếm hai phần ba điểm Viết)",
    time: "Nên dành 40 phút.",
    scoring: "Bốn tiêu chí ngang nhau: trả lời đúng câu hỏi, mạch lạc, từ vựng, ngữ pháp.",
    steps: [
      "Đọc kỹ đề hỏi mấy ý. “Discuss both views and give your opinion” là ba việc: mặt này, mặt kia, và ý của bạn.",
      "Năm phút lập dàn ý: mở bài, hai đoạn thân bài, kết. Mỗi đoạn một ý chính, một lời giải thích, một ví dụ.",
      "Để năm phút cuối soát chia động từ, mạo từ và dấu câu.",
    ],
    pitfalls: [
      "Học thuộc đoạn mẫu rồi chép vào. Giám khảo nhận ra và trừ điểm.",
      "Chỉ bàn một mặt khi đề yêu cầu cả hai.",
    ],
    sample: { prompt: "Câu nêu ý kiến mẫu cho đề về làm việc tại nhà:", answer: "While remote work clearly saves time, I believe that new employees in particular learn faster when they share a room with experienced colleagues.", why: "Thừa nhận mặt kia bằng “While”, rồi nói rõ ý của mình và nhắm vào một nhóm người cụ thể." },
  },
  is1: {
    what: "Giám khảo hỏi những câu ngắn về bạn: nhà cửa, việc học, việc làm, sở thích.",
    standardCount: "Khoảng 8–12 câu hỏi ngắn; đề này rút còn 4 câu",
    time: "4–5 phút. Ở đây mỗi câu có 30 giây để nói.",
    scoring: "Cả bài Nói chấm chung bốn tiêu chí: trôi chảy và mạch lạc, từ vựng, ngữ pháp, phát âm.",
    steps: [
      "Trả lời thẳng câu hỏi trước, rồi thêm một lý do hoặc một ví dụ: hai, ba câu là vừa.",
      "Dùng chuyện thật của mình, dễ nói hơn chuyện bịa.",
      "Nghe không rõ thì xin nhắc lại: “Sorry, could you say that again?”. Hỏi lại không bị trừ điểm.",
    ],
    pitfalls: [
      "Trả lời đúng một chữ “Yes” rồi im.",
      "Nói bài học thuộc, giọng đều đều.",
    ],
    sample: { prompt: "Giám khảo hỏi: “Do you like the area where you live?”", answer: "Yes, very much. It's quiet, and there's a small market at the end of my street, so I hardly ever need to drive.", why: "Trả lời thẳng, thêm một nhận xét và một chi tiết cụ thể." },
  },
  is2: {
    what: "Nhận thẻ đề có một chủ đề và vài gợi ý, chuẩn bị một phút rồi tự nói tới hai phút.",
    standardCount: "1 bài nói",
    time: "1 phút chuẩn bị, nói tối đa 2 phút.",
    scoring: "Tính chung với phần 1 và phần 3. Phần này cho giám khảo thấy bạn nói dài có mạch lạc không.",
    steps: [
      "Trong một phút, ghi mỗi gợi ý hai ba chữ khóa, không viết cả câu.",
      "Đi lần lượt theo gợi ý trên thẻ, dành nhiều thời gian nhất cho câu “explain why”.",
      "Hết ý thì kể thêm: lúc đó cảm thấy thế nào, bây giờ còn nhớ gì.",
    ],
    pitfalls: [
      "Nói xong trong 40 giây rồi dừng.",
      "Đổi chủ đề giữa chừng vì thấy bí chữ.",
    ],
    sample: { prompt: "Câu mở đầu mẫu cho thẻ “một món quà bạn nhớ mãi”:", answer: "I'd like to talk about an old bicycle that my grandfather gave me when I started secondary school.", why: "Vào thẳng chủ đề, có vật, người tặng và thời điểm, nên những câu sau tự có chỗ để kể." },
  },
  is3: {
    what: "Giám khảo hỏi sâu hơn về chủ đề của phần 2, nhưng nói về xã hội nói chung chứ không về riêng bạn.",
    standardCount: "Khoảng 4–6 câu hỏi; đề này có 4 câu",
    time: "4–5 phút. Ở đây mỗi câu có 60 giây.",
    scoring: "Tính chung với phần 1 và phần 2. Đây là chỗ phân biệt mức 6 với mức 7 trở lên.",
    steps: [
      "Nêu ý chính, giải thích, cho ví dụ, rồi nói thêm một ngoại lệ hoặc mặt kia.",
      "Cần thời gian nghĩ thì nói “That's an interesting question. I suppose…”, đừng im lặng.",
      "So sánh xưa với nay, người trẻ với người già, thành phố với nông thôn: hết ý thì đổi góc nhìn.",
    ],
    pitfalls: [
      "Chỉ kể chuyện của mình trong khi câu hỏi hỏi về mọi người.",
      "Trả lời “I don't know” rồi dừng.",
    ],
    sample: { prompt: "Giám khảo hỏi: “Why do some people prefer handmade gifts?”", answer: "I suppose it's because they show effort. Anyone can order something online, whereas a handmade gift tells you that someone spent time thinking about you.", why: "Có ý chính, có so sánh bằng “whereas”, và nói về mọi người chứ không chỉ về mình." },
  },
};
