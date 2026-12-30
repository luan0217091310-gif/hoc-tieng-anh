import type { Lesson } from "../types.ts";
import { blanks, p1, p2, p5, questions, unit } from "./khuon.ts";

const S = "de-ngan";

/** Đề rút gọn: 20 câu nghe, 30 câu đọc, đủ bảy phần. */
export const deNgan: Lesson[] = [
  unit(S, "p1", 1, "A2", "mua-sam", [
    p1("cho-trai-cay", "BW", ["Someone is handing a piece of fruit to another person.", "Someone is cutting a piece of fruit.", "A scale is being cleaned.", "Some boxes are being closed."], "Một người đang đưa trái cây cho người kia: “handing… to”. Cái cân có trong ảnh nhưng không ai lau."),
    p1("ben-cua-so", "M", ["A man is standing in front of a large window.", "A man is opening a door.", "A man is getting on an airplane.", "A man is sitting on his luggage."], "Người đàn ông đứng trước cửa kính lớn. Máy bay ở ngoài sân, ông không lên máy bay."),
  ]),
  unit(S, "p2", 1, "B1", "cong-viec", [
    p2("câu hỏi Where", ["M", "Where's the nearest bank?"], "BW", ["Across from the station.", "It closes at four.", "Thank you very much."], "“Where” cần nơi chốn: đối diện nhà ga."),
    p2("câu hỏi When", ["W", "When did you start working here?"], "BM", ["Two years ago.", "At a small table.", "By car, usually."], "“When” cần thời gian. “By car” trả lời cho “How do you get here?”"),
    p2("câu hỏi Why", ["BW", "Why did Leo leave early?"], "M", ["He had to catch a train.", "At four o'clock.", "The leaves are falling."], "“Why” cần lý do: phải kịp chuyến tàu. “Leaves” gần âm với “leave”."),
    p2("lời đề nghị", ["M", "Could I borrow your stapler?"], "W", ["Sure, it's on my desk.", "Tomorrow at noon.", "Yes, I borrowed it."], "Xin mượn đồ thì trả lời “Sure” rồi chỉ chỗ."),
    p2("trả lời gián tiếp", ["W", "Is Mr. Hale joining us for dinner?"], "M", ["His flight was canceled.", "The fish, please.", "Yes, it was very good."], "Chuyến bay bị hủy, ngầm hiểu là ông không tới được."),
    p2("câu kể", ["BM", "I think we're out of printer ink."], "W", ["I'll order some more today.", "The door is open.", "Let's go outside."], "“Be out of” là hết. Phản hồi hợp lý là đặt mua thêm."),
  ]),
  unit(S, "p3", 1, "B1", "du-lich", questions([
    ["Nơi nói chuyện", "Where most likely are the speakers?", ["At a train station", "At a car rental office", "On a ferry", "In a theater"], "Có “platform”, “the ten fifteen to York”: nhà ga."],
    ["Vấn đề", "What is the woman's problem?", ["She missed her train", "She lost her ticket", "She is at the wrong station", "She has too many bags"], "“I just missed the ten fifteen to York”: lỡ tàu."],
    ["Chi tiết", "What does the man say about the next train?", ["It is slower", "It is full", "It costs more", "It leaves in an hour"], "“It stops at every village, so it takes thirty minutes longer”: chuyến sau chậm hơn."],
  ], { audio: [["W", "Excuse me. I just missed the ten fifteen to York. Can I use this ticket on the next train?"], ["M", "Yes, that ticket is good all day. The next one leaves in twenty minutes from platform six."], ["W", "Great. Will it get me there by noon?"], ["M", "Just about. It stops at every village, so it takes thirty minutes longer. But the views are nice."]] })),
  unit(S, "p3", 2, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers discussing?", ["The design of a package", "A magazine subscription", "The cost of a trip", "A new employee"], "Họ xem các mẫu hộp trà mới: “the new tea box”."],
    ["Chi tiết", "What did the test customers say about the green design?", ["It looks too much like another brand", "It is hard to open", "The letters are too small", "It is the most attractive"], "“They thought it was made by Everleaf”: khách tưởng là của hãng khác."],
    ["Hàm ý", "Why does the man say, “The printer needs our files on Friday”?", ["To suggest that there is little time", "To ask for a new printer", "To invite the woman to a meeting", "To explain a mistake"], "Bà muốn vẽ mẫu thứ ba. Ông nhắc hạn thứ Sáu, ý là không còn nhiều thời gian."],
  ], { audio: [["BW", "The results from the customer test are in. Most people liked the green design for the new tea box, but there's a problem. They thought it was made by Everleaf."], ["BM", "That's not good. What about the yellow one?"], ["BW", "Nobody confused it with another brand, but nobody loved it, either. I'd like to try a third version."], ["BM", "The printer needs our files on Friday."], ["BW", "Then let's keep the green one and just change the shape of the leaf."]] })),
  unit(S, "p4", 1, "A2", "mua-sam", questions([
    ["Mục đích", "What is the purpose of the message?", ["To say that an order is ready", "To announce a sale", "To change an appointment", "To ask for directions"], "“Your glasses are ready to be picked up”: kính đã làm xong."],
    ["Chi tiết", "What time does the store close on Saturdays?", ["At 2:00", "At 6:00", "At 5:00", "At noon"], "Ngày thường tới sáu giờ, “on Saturdays only until two”."],
    ["Chi tiết", "What is Ms. Grant asked to bring?", ["Her old glasses", "A receipt", "A photo", "Her passport"], "“Please bring your old glasses” để tiệm so và chỉnh gọng."],
  ], { audio: [["W", "Hello, Ms. Grant. This is Clear View Opticians. Your glasses are ready to be picked up. We're open until six on weekdays, and on Saturdays only until two. Please bring your old glasses, so that we can compare them and make sure the new ones fit well. See you soon."]] })),
  unit(S, "p4", 2, "B2", "cong-viec", questions([
    ["Nơi nói", "Where most likely is the talk being given?", ["At a factory", "At a concert hall", "At a bookstore", "At a farm"], "Có “assembly line”, “packing machine”, “ear protection”: nhà máy."],
    ["Chi tiết", "What will happen at two o'clock?", ["A machine will be tested", "A new worker will arrive", "The lunch break will start", "A video will be shown"], "“At two o'clock, we'll run it for the first time”: chạy thử máy mới."],
    ["Chi tiết", "What are the listeners asked to do?", ["Report unusual sounds", "Move their cars", "Work an extra hour", "Clean the machine"], "“If you hear anything strange, tell your team leader right away.”"],
  ], { audio: [["BM", "Quick update before we start the shift. The new packing machine has been installed on assembly line three. At two o'clock, we'll run it for the first time, and the technicians from Bern will be here to watch. It's louder than the old one, so ear protection is required in that area. During the test, please pay attention. If you hear anything strange, tell your team leader right away. If all goes well, it will save us about four hours a week."]] })),
  unit(S, "p5", 1, "B1", "cong-viec", [
    p5("Loại từ", "Thank you for your ___ response to our question.", ["quick", "quickly", "quickness", "quicken"], "Trước danh từ “response” cần tính từ."),
    p5("Thì của động từ", "The company ___ its new office in Lyon next month.", ["will open", "opened", "has opened", "opening"], "“Next month” là tương lai."),
    p5("Giới từ", "The meeting room is ___ the end of the hall.", ["at", "in", "to", "from"], "“At the end of the hall”: ở cuối hành lang."),
    p5("Đại từ", "The chefs prepared the whole dinner by ___.", ["themselves", "them", "their", "they"], "“By themselves”: tự họ làm, không ai giúp."),
    p5("Từ nối", "The train was late, ___ we missed the opening speech.", ["so", "because", "although", "but"], "Tàu trễ là nguyên nhân, lỡ bài phát biểu là kết quả: “so”."),
    p5("Câu bị động", "The windows ___ once a month by an outside company.", ["are cleaned", "clean", "are cleaning", "cleaned"], "Cửa sổ được lau, có “by an outside company” nên dùng bị động."),
    p5("Vốn từ", "The museum is free, but ___ are welcome.", ["donations", "directions", "decisions", "destinations"], "Vào cửa miễn phí nhưng hoan nghênh tiền ủng hộ: “donations”."),
    p5("Danh động từ", "She is interested in ___ about the job in Madrid.", ["hearing", "hear", "to hear", "heard"], "Sau giới từ “in” dùng “-ing”."),
    p5("So sánh", "The new route is not as ___ as the old one.", ["scenic", "more scenic", "most scenic", "scenery"], "Giữa “as… as” dùng tính từ nguyên dạng."),
    p5("Câu điều kiện", "If I ___ more time, I would learn another language.", ["had", "have", "will have", "having"], "Điều không có thật ở hiện tại: vế “if” dùng quá khứ, vế sau dùng “would”."),
    p5("Vốn từ", "The two companies have reached an ___ on the price.", ["agreement", "argument", "attempt", "increase"], "“Reach an agreement” là đi tới thỏa thuận."),
    p5("Đại từ quan hệ", "This is the building ___ the first factory stood.", ["where", "which", "that", "when"], "Chỉ nơi chốn và sau đó là câu đủ chủ ngữ, động từ: “where”."),
  ]),
  unit(S, "p6", 1, "B1", "cong-viec", blanks({
    form: "email", title: "Welcome to the team", meta: [["From", "Rita Solano"], ["To", "Owen Birch"]],
    body: ["Dear Owen,", "We are delighted that you will be [1] our design team on Monday. Please come to the front desk at 9 a.m. and ask for me.",
      "In the morning, I will show you around the building and [2] you to your colleagues. In the afternoon, you will set up your computer. [3]",
      "You do not need to bring anything special, but please [4] the attached form before you arrive.", "Best wishes,", "Rita"],
  }, [
    ["Vốn từ", ["joining", "attending", "entering", "connecting"], "“Join a team” là vào làm cùng nhóm. “Attend” dùng với buổi họp, lớp học."],
    ["Vốn từ", ["introduce", "explain", "present to", "announce"], "“Introduce you to your colleagues”: giới thiệu bạn với đồng nghiệp."],
    ["Chọn câu", ["Someone from technical support will help you.", "Computers are cheaper this year.", "Your application was received late.", "The front desk is closed on Mondays."], "Câu trước vừa nói tới việc cài máy tính, nên câu hợp nhất là có người của bộ phận kỹ thuật giúp."],
    ["Loại từ", ["complete", "completely", "completion", "completing"], "Sau “please” dùng động từ nguyên thể: “complete the form” là điền xong mẫu."],
  ])),
  unit(S, "p7", 1, "A2", "doi-song", questions([
    ["Chi tiết", "What was lost?", ["A gray cat", "A black bag", "A phone", "A set of keys"], "Tin tìm mèo xám tên Milo."],
    ["Chi tiết", "What are readers asked to do first if they find Milo?", ["Call Ms. Farrow", "Give him food", "Take him to a clinic", "Bring him to the park"], "“Please do not run after him. Call me”: gọi cho cô, đừng đuổi theo."],
  ], { passage: { form: "thong-bao", title: "Have you seen Milo?", body: ["Milo is a gray cat with white feet. He left our garden on Birch Street on Sunday evening and has not come home.", "He is friendly but afraid of loud noises. If you see him, please do not run after him. Call me at 555-0119, day or night, and I will come right away.", "Thank you, Jane Farrow"] } })),
  unit(S, "p7", 2, "B1", "cong-viec", questions([
    ["Mục đích bài", "What is the main purpose of the e-mail?", ["To explain a change in a delivery", "To ask for a discount", "To introduce a product", "To cancel a contract"], "Email báo giao sách làm hai đợt thay vì một."],
    ["Chi tiết", "When will the first books arrive?", ["On May 2", "On May 9", "On April 28", "On May 20"], "“The first 300 will reach you on May 2, as planned.”"],
    ["Chi tiết", "What does Ms. Reed offer?", ["To pay for the second delivery", "To send free samples", "To print the books again", "To visit the school"], "“There will be no charge for the second delivery.”"],
  ], { passage: { form: "email", title: "Your order of 500 books", meta: [["From", "Tessa Reed, Lantern Press"], ["To", "Hugo Lam, Westfield School"]], body: ["Dear Mr. Lam,", "I'm writing about the 500 copies of “First Science” that you ordered. A machine at our printer's broke down last week, so we cannot send everything at once.", "The first 300 will reach you on May 2, as planned. The other 200 will follow on May 9. There will be no charge for the second delivery.", "I know your classes begin on May 5. If 300 books are not enough for the first week, please tell me, and I will look for another solution.", "Kind regards,", "Tessa Reed"] } })),
  unit(S, "p7", 3, "B2", "cong-nghe", questions([
    ["Ý chính", "What is the article mainly about?", ["The effects of new office lights", "How to choose a desk lamp", "The history of electric light", "A shortage of electricity"], "Bài kể công ty Halvorsen thay đèn, rồi nhân viên thấy ra sao và chuyên gia nghĩ gì về kết quả đó."],
    ["Chi tiết", "What did employees report after the change?", ["They slept better", "They worked longer hours", "They took more breaks", "They needed glasses"], "“Two out of three said they slept better.”"],
    ["Suy luận", "What does Dr. Moe imply about the results?", ["Other changes may also have had an effect", "They were collected dishonestly", "They prove that light improves sleep", "They surprised everyone"], "Bà nhắc công ty cũng đổi giờ làm cùng tháng đó, nên chưa chắc là nhờ đèn."],
    ["Vốn từ trong bài", "The word “cool” in paragraph 1 is closest in meaning to", ["bluish", "fashionable", "calm", "cold"], "Ánh sáng “cool” là ánh sáng trắng xanh, trái với “warm” là vàng ấm."],
  ], { passage: { form: "bai-bao", title: "A softer light at work", body: ["Two years ago, the engineering firm Halvorsen replaced every light in its main office. The new lights are cool and bright in the morning, like the sky at noon, and turn slowly to a warm yellow after three o'clock.", "The company then asked its 240 employees how they felt. Two out of three said they slept better, and half said they had fewer headaches.", "Dr. Liv Moe, who studies sleep, finds the numbers interesting but wants to see more. “In the same month, the company also let people start work an hour later,” she points out. “That alone could explain a good night's sleep.” Halvorsen plans a second study in its new building, where only the lights will be different."] } })),
  unit(S, "p7", 4, "B2", "du-lich", questions([
    ["Chi tiết", "What is included in every room price?", ["Breakfast", "Parking", "Dinner", "A boat trip"], "“All prices include breakfast.”"],
    ["Nối hai bài", "Which room did Ms. Weiss most likely stay in?", ["The Garden Room", "The Lake Room", "The Tower Room", "The Family Room"], "Cô khen bước thẳng từ phòng ra bồn hoa và ghi phòng dưới đất không phải leo thang. Bảng chỉ có Garden Room ở tầng trệt."],
    ["Chi tiết", "What did Ms. Weiss dislike?", ["The slow Internet", "The cold breakfast", "The noisy street", "The hard bed"], "“The Internet was too slow for a video call.”"],
    ["Suy luận", "What does the hotel's answer suggest?", ["The problem will soon be solved", "The hotel will close in winter", "The manager disagrees with the review", "Guests must pay for the Internet"], "Quản lý cho biết đường truyền mới sẽ lắp trong tháng này."],
    ["Vốn từ trong bài", "In the review, the word “spotless” is closest in meaning to", ["very clean", "empty", "very bright", "colorful"], "“Spotless” là không một vết bẩn: rất sạch."],
  ], {
    passage: { form: "trang-web", title: "Hotel Seeblick", body: ["A small family hotel on the lake. All prices include breakfast."], table: [["Room", "Floor", "Sleeps", "Per night"], ["Garden Room", "Ground", "2", "$110"], ["Lake Room", "First", "2", "$140"], ["Tower Room", "Third", "2", "$160"], ["Family Room", "First", "4", "$190"]] },
    more: [
      { form: "danh-gia", title: "A quiet week by the lake", meta: [["By", "Karin Weiss"]], body: ["I hurt my knee in spring, so I was glad there were no stairs to climb. Every morning I stepped straight out of my room and into the flowers. The room was spotless, and the breakfast is worth getting up for.", "One small complaint: the Internet was too slow for a video call with my office. But perhaps that was a good thing!"] },
      { form: "tin-nhan", body: ["Hotel Seeblick: Dear Ms. Weiss, thank you for your kind words. You are right about the Internet. A faster line will be installed this month, so next time your office will be able to find you. We hope your knee is better!"] },
    ],
  })),
];
