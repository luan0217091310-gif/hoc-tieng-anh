import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-1";

export const de1Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "doi-song", [
    p1("hai-xe-dap", "W", ["Two women are riding bicycles side by side.", "Two women are locking their bicycles.", "A cyclist is putting on a helmet.", "Some bicycles are parked in a row."],
      "Hai người đang đạp xe cạnh nhau: “riding… side by side”. Không ai khóa xe hay đội mũ, và xe đang chạy chứ không đỗ."),
    p1("dau-bep", "M", ["A man is preparing food at a counter.", "A man is washing some dishes.", "A man is serving a customer.", "A man is painting the shelves."],
      "Anh đang cúi làm đồ ăn trên quầy: “preparing food”. Trong ảnh không có khách, và kệ chỉ để đồ."),
    p1("ban-an", "BW", ["A table has been set for a meal.", "Some customers are looking at a menu.", "A waiter is clearing the table.", "Some chairs are being repaired."],
      "Bàn đã bày sẵn đĩa, ly, dao nĩa: “has been set”. Ảnh không có người, nên câu nào nói ai đang làm gì đều sai."),
    p1("ban-ve", "BM", ["Two workers are pointing at some plans.", "Two workers are climbing a ladder.", "Some paper is being thrown away.", "A man is taking off his vest."],
      "Hai người mặc áo phản quang chỉ tay lên bản vẽ: “pointing at some plans”. “Plans” ở đây là bản vẽ, không phải kế hoạch."),
    p1("cua-hang-trai-cay", "W", ["Fruit is displayed in baskets outside a shop.", "A shopper is paying for some oranges.", "Baskets are being loaded onto a truck.", "The shop is closed for the day."],
      "Trái cây bày trong giỏ trước cửa hàng: “displayed… outside a shop”. Không có người mua và không có xe tải."),
    p1("thang-cuon", "M", ["A person is riding up an escalator.", "A crowd is waiting for an elevator.", "Some workers are cleaning the floor.", "A man is packing his suitcase."],
      "Có người đứng trên thang cuốn đi lên: “riding up an escalator”. “Elevator” là thang máy, dễ nghe nhầm với “escalator”."),
  ]),

  unit(S, "p2", 1, "A2", "cong-viec", [
    p2("câu hỏi When", ["W", "When does the training session start?"], "M", ["At nine thirty.", "In the main hall.", "Yes, it was useful."],
      "“When” hỏi thời gian nên cần giờ: “At nine thirty.” “In the main hall” trả lời cho “Where”."),
    p2("câu hỏi Where", ["M", "Where can I find the printer paper?"], "W", ["In the cabinet by the door.", "About two hundred pages.", "I'll print it later."],
      "“Where” hỏi chỗ: “In the cabinet by the door.” Hai câu kia lặp âm “paper, print” để gây nhầm."),
    p2("câu hỏi Who", ["BW", "Who's meeting the clients at the airport?"], "M", ["Daniel said he would.", "At terminal two.", "Their flight was late."],
      "“Who” hỏi người: Daniel đã nhận việc đó. “Terminal two” là nơi chốn."),
    p2("câu hỏi How long", ["W", "How long did the repair take?"], "BM", ["Almost three hours.", "It's five meters long.", "A new battery."],
      "“How long… take” hỏi mất bao lâu, nên trả lời bằng khoảng thời gian. “Five meters long” là chiều dài."),
    p2("câu hỏi Why", ["M", "Why is the parking lot closed?"], "W", ["They're painting new lines.", "Until Friday.", "It's near the entrance."],
      "“Why” hỏi lý do: đang sơn vạch mới. Lý do không nhất thiết bắt đầu bằng “Because”."),
    p2("câu hỏi có không", ["BM", "Have you finished the sales report?"], "W", ["I'm just checking the numbers.", "It's on sale now.", "He reports to Ms. Lin."],
      "Người nữ ngầm nói chưa xong hẳn, còn đang kiểm số. “Sale” và “reports” chỉ lặp âm."),
    p2("câu hỏi lựa chọn", ["W", "Would you like tea or coffee?"], "M", ["Coffee, please.", "Yes, I would.", "The copy is ready."],
      "Câu hỏi “A or B” không trả lời bằng “Yes”. “Copy” nghe gần giống “coffee”."),
    p2("lời đề nghị", ["BW", "Could you help me move this table?"], "BM", ["Sure, where do you want it?", "A table for four.", "No, I moved last year."],
      "“Could you…” là nhờ giúp. “Sure” là nhận lời, rồi hỏi đặt ở đâu."),
    p2("câu hỏi How often", ["M", "How often do you check the inventory?"], "BW", ["Once a week.", "In the storage room.", "We ordered ten boxes."],
      "“How often” hỏi mức độ thường xuyên: một tuần một lần."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu hỏi đuôi", ["W", "You've worked with this supplier before, haven't you?"], "M", ["Yes, twice last year.", "I'll buy more supplies.", "Before the meeting."],
      "Câu hỏi đuôi trả lời như câu hỏi có không: đã làm hai lần. “Supplies” lặp âm với “supplier”."),
    p2("câu kể", ["BM", "The elevator is out of order again."], "W", ["I'll call maintenance.", "I ordered it online.", "Press the third button."],
      "Đây là câu báo tin, không phải câu hỏi. Phản hồi hợp lý là gọi bộ phận bảo trì. “Out of order” là hỏng, không liên quan tới đặt hàng."),
    p2("câu hỏi Which", ["W", "Which of these logos do you prefer?"], "BM", ["The one with the blue circle.", "Yes, I prefer tea.", "It's a well-known brand."],
      "“Which” yêu cầu chọn một trong số: “The one with…” là cách chỉ ra cái đã chọn."),
    p2("câu hỏi phủ định", ["M", "Isn't the workshop supposed to be today?"], "BW", ["No, it was moved to Thursday.", "At the shoe shop.", "I suppose he can."],
      "“Isn't it…?” hỏi để xác nhận. “No” ở đây nghĩa là không phải hôm nay, đã dời sang thứ Năm."),
    p2("trả lời gián tiếp", ["BW", "Where should I send the invoice?"], "M", ["Didn't Karen give you the address?", "Two hundred dollars.", "By the end of the day."],
      "Trả lời bằng một câu hỏi khác là dạng rất hay gặp: địa chỉ thì Karen có đưa rồi mà."),
    p2("lời gợi ý", ["M", "Why don't we take the train instead?"], "W", ["That would save time.", "Because it was raining.", "Platform number four."],
      "“Why don't we…” là gợi ý, không hỏi lý do, nên “Because…” là bẫy. Câu đúng là đồng tình: vậy sẽ nhanh hơn."),
    p2("câu hỏi How", ["W", "How did the interview go?"], "BM", ["Better than I expected.", "By bus, I think.", "The view is beautiful."],
      "“How did it go?” hỏi diễn ra thế nào, không hỏi đi bằng gì. “View” nằm trong “interview” nên dễ nhầm."),
    p2("câu hỏi có không", ["BM", "Do you know if the store accepts credit cards?"], "BW", ["I've always paid in cash.", "Yes, it's a birthday card.", "The store opens at ten."],
      "Người nữ không chắc, vì luôn trả tiền mặt. Trả lời gián tiếp kiểu “tôi không biết” rất phổ biến ở phần này."),
    p2("câu hỏi What", ["W", "What did the manager say about the budget?"], "M", ["She wants to see more details.", "On the second floor.", "He manages two teams."],
      "“What did… say” hỏi nội dung: bà ấy muốn xem chi tiết hơn."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("trả lời gián tiếp", ["BW", "Will the new software be ready by Monday?"], "BM", ["We're still fixing a few problems.", "It's very soft.", "I read it on Monday."],
      "Không nói “no” nhưng ý là khó kịp: vẫn còn sửa vài lỗi. “Soft”, “read” là chữ gần âm."),
    p2("trả lời gián tiếp", ["M", "Who's going to replace Ms. Ortega when she retires?"], "W", ["They haven't announced it yet.", "In the same place.", "She bought new tires."],
      "Chưa công bố ai thay, nên không có tên người. “Tires” gần âm với “retires”."),
    p2("câu kể", ["W", "I can't find the contract you left on my desk."], "M", ["Try the blue folder.", "Yes, we signed a contract.", "Turn left at the corner."],
      "Người nữ báo không tìm thấy hợp đồng, người nam chỉ chỗ: thử xem bìa hồ sơ xanh."),
    p2("câu hỏi đuôi", ["BM", "The delivery charge is included, isn't it?"], "BW", ["Only for orders over fifty dollars.", "I'll charge my phone.", "It was delivered to the lobby."],
      "Có miễn phí giao, nhưng chỉ khi đơn trên năm mươi đô. “Charge” còn nghĩa sạc pin, dùng làm bẫy."),
    p2("câu hỏi lựa chọn", ["W", "Should we hold the reception indoors or in the garden?"], "BM", ["It depends on the weather.", "She works at reception.", "Hold the door, please."],
      "Chưa chọn bên nào mà nói tùy thời tiết. Đây là cách trả lời hợp lý cho câu “A or B”."),
    p2("lời đề nghị", ["M", "Would you mind reviewing this draft before noon?"], "BW", ["Not at all, leave it with me.", "The drafty window.", "It had good reviews."],
      "“Would you mind…?” hỏi có phiền không, nên “Not at all” nghĩa là đồng ý giúp."),
    p2("trả lời gián tiếp", ["BW", "How many people signed up for the seminar?"], "M", ["Registration doesn't close until Friday.", "The sign is on the wall.", "It lasted two hours."],
      "Chưa có con số cuối cùng vì thứ Sáu mới đóng đăng ký."),
  ]),

  unit(S, "p3", 1, "A2", "mua-sam", questions([
    ["Nơi nói chuyện", "Where most likely are the speakers?", ["In a clothing store", "In a library", "At a hotel", "At a post office"], "Có “jacket”, “size”, “fitting room” (phòng thử đồ), nên họ ở cửa hàng quần áo."],
    ["Chi tiết", "What is the problem with the jacket?", ["It is too small", "It is too expensive", "It is the wrong color", "It has a hole"], "Người nam nói “a bit tight”, tức là hơi chật."],
    ["Việc sắp làm", "What will the woman do next?", ["Look for another size", "Call a different store", "Give a refund", "Close the fitting room"], "Bà nói “Let me check if we have a large in the back”: đi tìm cỡ lớn hơn trong kho."],
  ], { audio: [
    ["W", "How does the jacket fit?"], ["M", "I like the color, but it's a bit tight around the shoulders. Do you have it in a bigger size?"],
    ["W", "Let me check if we have a large in the back. You can wait here by the fitting room."], ["M", "Thanks. I'll keep this one for now, just in case."],
  ] })),
  unit(S, "p3", 2, "A2", "cong-viec", questions([
    ["Ý chính", "What are the speakers mainly discussing?", ["A lunch order", "A job opening", "A travel plan", "A broken phone"], "Họ bàn đặt bánh mì kẹp cho buổi họp: “order lunch for the meeting”."],
    ["Chi tiết", "How many people will attend the meeting?", ["Twelve", "Two", "Ten", "Twenty"], "Lúc đầu mười người, sau thêm hai người từ chi nhánh, thành mười hai."],
    ["Việc sắp làm", "What does the man offer to do?", ["Make a phone call", "Pick up the food", "Change the room", "Cancel the meeting"], "Ông nói “I'll call the café now”: gọi điện cho quán."],
  ], { audio: [
    ["BW", "Paul, did you order lunch for the meeting tomorrow?"], ["BM", "Not yet. I was going to get sandwiches for ten people."],
    ["BW", "Two more are coming from the Leeds office, so make it twelve. And one of them doesn't eat meat."], ["BM", "No problem. I'll call the café now, before they close."],
  ] })),
  unit(S, "p3", 3, "B1", "du-lich", questions([
    ["Vai người nói", "Who most likely is the man?", ["A hotel clerk", "A taxi driver", "A tour guide", "A travel writer"], "Ông tra thông tin đặt phòng và báo giờ nhận phòng: nhân viên khách sạn."],
    ["Chi tiết", "Why is the woman's room not ready?", ["She arrived early", "She booked the wrong date", "The room is being painted", "The hotel is full"], "Nhận phòng từ ba giờ, còn bà đến lúc trưa: “check-in starts at three”."],
    ["Việc sắp làm", "What does the man suggest the woman do?", ["Leave her bags", "Change hotels", "Pay a deposit", "Take a bus tour"], "“You can leave your luggage with us”: gửi hành lý rồi đi dạo."],
  ], { audio: [
    ["W", "Hello, I have a reservation under the name Morgan."], ["M", "Welcome, Ms. Morgan. I see your booking, but check-in starts at three, and it's only noon. I'm afraid the room is still being cleaned."],
    ["W", "Oh, my train got in earlier than I planned."], ["M", "You can leave your luggage with us and have a walk around the old town. I'll text you as soon as the room is ready."],
  ] })),
  unit(S, "p3", 4, "B1", "cong-nghe", questions([
    ["Mục đích gọi", "Why is the woman calling?", ["She cannot log in to a system", "She wants to buy a computer", "She lost her phone", "She needs a new desk"], "“I can't get into the payroll system”: không vào được hệ thống."],
    ["Chi tiết", "What did the woman do yesterday?", ["She changed her password", "She installed a program", "She worked from home", "She met the technician"], "Bà nói “I changed my password yesterday”."],
    ["Việc sắp làm", "What does the man ask the woman to do?", ["Restart her computer", "Come to his office", "Send him an e-mail", "Wait until tomorrow"], "“Could you restart your computer and try again?”: khởi động lại máy."],
  ], { audio: [
    ["BM", "Technical support, Greg speaking."], ["W", "Hi, this is Alice from accounting. I can't get into the payroll system this morning. It says my password is wrong."],
    ["BM", "Did you change it recently?"], ["W", "Yes, I changed my password yesterday, because the system asked me to."],
    ["BM", "Then your computer may still be using the old one. Could you restart your computer and try again? I'll stay on the line."],
  ] })),
  unit(S, "p3", 5, "B1", "doi-song", questions([
    ["Ý chính", "What is the conversation mainly about?", ["Repairing a kitchen sink", "Renting an apartment", "Buying new furniture", "Painting a bathroom"], "“Water is leaking under the kitchen sink”: rò nước dưới bồn rửa."],
    ["Chi tiết", "When will someone come to the apartment?", ["This afternoon", "Tomorrow morning", "This weekend", "Next Monday"], "Người nam nói thợ có thể tới “between two and four this afternoon”."],
    ["Chi tiết", "What does the woman say she will do?", ["Ask a neighbor to open the door", "Stay home from work", "Turn on the heating", "Leave a key in the mailbox"], "Bà đi làm nên “I'll ask my neighbor to let him in”."],
  ], { audio: [
    ["W", "Hi, this is Dana in apartment 5B. Water is leaking under the kitchen sink, and it's getting worse."], ["M", "I'm sorry to hear that. I can send a plumber between two and four this afternoon."],
    ["W", "I'll be at work then, but I'll ask my neighbor to let him in. She works from home."], ["M", "That's fine. In the meantime, please turn off the water under the sink."],
  ] })),
  unit(S, "p3", 6, "B1", "cong-viec", questions([
    ["Ý chính", "What are the speakers preparing for?", ["A trade show", "A birthday party", "A job interview", "A sports event"], "“The trade show in Chicago”: hội chợ thương mại."],
    ["Chi tiết", "What has not arrived yet?", ["The brochures", "The banners", "The samples", "The tickets"], "“The brochures are still at the printer's”: tờ giới thiệu vẫn ở nhà in."],
    ["Hàm ý", "Why does the man say, “It's only two blocks away”?", ["To offer to collect something", "To complain about the traffic", "To give directions to a client", "To suggest a different hotel"], "Người nữ lo nhà in giao không kịp. Ông nói chỗ đó chỉ cách hai dãy phố, ý là ông tự đi lấy được."],
  ], { audio: [
    ["W", "Are we ready for the trade show in Chicago?"], ["M", "Almost. The banners and samples are packed, but the brochures are still at the printer's."],
    ["W", "We leave tomorrow at seven. If they deliver them in the afternoon, we'll miss them."], ["M", "It's only two blocks away. I'm going out for lunch anyway."],
    ["W", "That would be a big help. Thank you."],
  ] })),
  unit(S, "p3", 7, "B1", "suc-khoe", questions([
    ["Nơi nói chuyện", "Where does the woman most likely work?", ["At a dental clinic", "At a gym", "At a drugstore", "At an insurance company"], "“Dr. Shah's dental office”: phòng khám răng."],
    ["Mục đích gọi", "Why does the man want to change his appointment?", ["He has to travel for work", "He is feeling better", "He forgot the address", "He has a cold"], "“My company is sending me to Berlin that day”: phải đi công tác."],
    ["Chi tiết", "What time will the man's new appointment be?", ["8:30", "9:00", "3:15", "5:30"], "Ông cần giờ trước khi đi làm, nên chọn “Tuesday at eight thirty”."],
  ], { audio: [
    ["W", "Dr. Shah's dental office. How may I help you?"], ["M", "Hi, I have an appointment on the fifteenth, but my company is sending me to Berlin that day. Can I move it?"],
    ["W", "Of course. The following week we have Monday at three fifteen, or Tuesday at eight thirty."], ["M", "Tuesday is better. I can come before work."],
    ["W", "Great, I've changed it. We'll send you a reminder the day before."],
  ] })),
  unit(S, "p3", 8, "B1", "cong-viec", questions([
    ["Vai người nói", "What department do the speakers most likely work in?", ["Human resources", "Shipping", "Research", "Security"], "Họ đọc hồ sơ và chọn người phỏng vấn, nên là bộ phận nhân sự."],
    ["Chi tiết", "What impressed the woman about the applicant?", ["He speaks three languages", "He owns a company", "He lives nearby", "He won an award"], "“One really stands out. He speaks three languages”: người này nổi hẳn lên vì nói được ba thứ tiếng."],
    ["Việc sắp làm", "What will the man probably do this afternoon?", ["Contact an applicant", "Write an advertisement", "Move to another office", "Train a new employee"], "Ông nói sẽ mời phỏng vấn: “I'll invite him for an interview this afternoon”."],
  ], { audio: [
    ["M", "Have you looked at the applications for the sales position?"], ["BW", "Yes, all thirty of them. One really stands out. He speaks three languages, and he already knows our Asian markets."],
    ["M", "You mean Mr. Park? I liked his letter, too. His salary request is a little high, though."], ["BW", "It is, but let's at least talk to him."],
    ["M", "Agreed. I'll invite him for an interview this afternoon."],
  ] })),
  unit(S, "p3", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the main topic of the conversation?", ["Lowering shipping costs", "Hiring more drivers", "Opening a new warehouse", "Designing a package"], "Cả ba bàn cách giảm chi phí vận chuyển đã tăng 20%."],
    ["Chi tiết", "What does the second man recommend?", ["Using smaller boxes", "Raising prices", "Changing suppliers", "Closing on weekends"], "“Half of our boxes are bigger than they need to be”: ông đề nghị dùng hộp nhỏ hơn."],
    ["Việc sắp làm", "What does the woman ask for?", ["A cost estimate", "A list of drivers", "A signed contract", "A product sample"], "“Could you work out how much we would save?”: bà muốn con số ước tính."],
  ], { audio: [
    ["W", "Our shipping costs went up twenty percent last quarter. Any ideas on how to bring them down?"], ["M", "We could ask the carrier for a discount, but we tried that in the spring."],
    ["BM", "What about the boxes? Half of our boxes are bigger than they need to be, and the carrier charges by size."], ["W", "I hadn't thought of that. Could you work out how much we would save with smaller ones?"],
    ["BM", "Sure. I'll have some figures for you by Wednesday."],
  ] })),
  unit(S, "p3", 10, "B2", "mua-sam", questions([
    ["Vấn đề", "What is the man's complaint?", ["He was charged for an extra item", "His order arrived damaged", "The website is not working", "He received the wrong color"], "Hóa đơn tính hai cái đèn, ông chỉ mua một: bị tính tiền dư."],
    ["Chi tiết", "What information does the woman request?", ["An order number", "A home address", "A credit card number", "A date of birth"], "“Could you read me your order number?”"],
    ["Chi tiết", "What does the woman offer the man?", ["A discount on his next purchase", "Free delivery today", "A second lamp", "A store membership"], "Ngoài hoàn tiền, bà tặng mười phần trăm cho lần mua sau: “ten percent off your next purchase”."],
  ], { audio: [
    ["BW", "Brightline Lighting, customer service."], ["M", "Hello. I ordered one desk lamp from your website, but my bill shows two."],
    ["BW", "I'm sorry about that. Could you read me your order number?"], ["M", "Yes, it's 4-4-8-1-7."],
    ["BW", "I see the mistake. I'll return the extra amount to your account today, and I'd like to offer you ten percent off your next purchase."], ["M", "That's kind of you. Thanks."],
  ] })),
  unit(S, "p3", 11, "B2", "cong-viec", questions([
    ["Ý chính", "What problem are the speakers discussing?", ["A venue is not available", "A speaker is ill", "A budget was rejected", "An invitation has a mistake"], "“The Harbor Room is being renovated”: phòng đang sửa, không dùng được."],
    ["Hàm ý", "What does the woman mean when she says, “We've already sent the invitations”?", ["Changing the date would be difficult", "The event will be very popular", "She has finished her work", "The invitations look good"], "Người nam gợi ý lùi ngày. Bà nói thư mời đã gửi, ý là khó đổi ngày nữa."],
    ["Việc sắp làm", "What will the speakers most likely do next?", ["Visit a different location", "Print new invitations", "Cancel the event", "Order some flowers"], "“Let's go and look at it at lunchtime”: đi xem nhà hàng bên sông."],
  ], { audio: [
    ["BM", "Bad news. The hotel called, and the Harbor Room is being renovated. We can't use it for the client dinner."], ["W", "The dinner is in three weeks!"],
    ["BM", "They said it will be ready in June. Could we move the dinner?"], ["W", "We've already sent the invitations. What about that restaurant by the river? It has a private room upstairs."],
    ["BM", "Good idea. Let's go and look at it at lunchtime."],
  ] })),
  unit(S, "p3", 12, "B2", "cong-nghe", questions([
    ["Ý chính", "What kind of product are the speakers discussing?", ["A fitness application", "A digital camera", "A kitchen tool", "A video game"], "Có “track their runs”, “the first screen”: ứng dụng theo dõi tập luyện."],
    ["Chi tiết", "According to the woman, what do users dislike?", ["The number of steps to start", "The monthly price", "The color of the screen", "The sound of the voice"], "“It takes five taps before you can start a run”: phải bấm quá nhiều bước mới bắt đầu."],
    ["Chi tiết", "When will the new version be tested?", ["In two weeks", "Tomorrow", "Next month", "At the end of the year"], "“We can put it in front of testers in two weeks”."],
  ], { audio: [
    ["M", "What did we learn from the user interviews?"], ["BW", "People like that they can track their runs, and nobody complained about the price. But it takes five taps before you can start a run, and that annoys them."],
    ["M", "So we need one big start button on the first screen."], ["BW", "Exactly. The design team has a sketch. If you approve it today, we can put it in front of testers in two weeks."],
    ["M", "Send it over. I'll look at it right after this."],
  ] })),
  unit(S, "p3", 13, "B2", "cong-viec", questions([
    ["Vai người nói", "Who most likely is the woman?", ["A store manager", "A bank teller", "A news reporter", "A building owner"], "Bà cân nhắc đổi giờ mở cửa và giữ khách quen, việc của người quản lý cửa hàng."],
    ["Chi tiết", "What change does the man suggest?", ["Opening later on weekdays", "Hiring a security guard", "Selling fewer products", "Moving to a new address"], "“Hardly anyone comes in before ten on weekdays”, nên ông đề nghị mở cửa lúc mười giờ."],
    ["Hàm ý", "What is the woman concerned about?", ["Losing regular customers", "Paying higher rent", "Finding parking spaces", "Training new staff"], "Bà nhắc nhóm khách quen lớn tuổi luôn đến lúc chín giờ, sợ họ không vui."],
  ], { audio: [
    ["M", "I've been looking at our sales by the hour. Hardly anyone comes in before ten on weekdays."], ["W", "So you think we should open at ten instead of nine?"],
    ["M", "It would let us have more staff at lunch, when there's always a line."], ["W", "I see your point, but there's a small group of older customers who come at nine every day. They've been with us for years, and I'd hate to upset them."],
    ["M", "Maybe we could try it for a month and ask them what they think."],
  ] })),

  unit(S, "p4", 1, "A2", "du-lich", questions([
    ["Nơi thông báo", "Where is the announcement being made?", ["On a train", "On an airplane", "At a museum", "In a restaurant"], "“This train to Brighton”, “dining car”: thông báo trên tàu."],
    ["Chi tiết", "What can passengers do in car four?", ["Buy food", "Leave luggage", "Buy tickets", "Use a computer"], "Toa số bốn là “dining car”, bán đồ ăn nóng và đồ uống."],
    ["Chi tiết", "What should passengers for Lewes do?", ["Sit in the front cars", "Change trains", "Show a passport", "Call a taxi"], "Sân ga ngắn nên người xuống Lewes phải ngồi hai toa đầu: “the first two cars”."],
  ], { audio: [["BW", "Good morning, and welcome aboard this train to Brighton. The dining car is car number four, where you can buy hot food and drinks. The platform at Lewes is short. If you are getting off at Lewes, please sit in the first two cars of the train. Our next stop is Croydon, in twelve minutes. Thank you for traveling with us."]] })),
  unit(S, "p4", 2, "A2", "mua-sam", questions([
    ["Ý chính", "What is being advertised?", ["A furniture sale", "A cooking class", "A moving company", "A new bakery"], "Quảng cáo giường, bàn, ghế giảm giá: “sofas, beds, and dining tables”."],
    ["Chi tiết", "When does the event end?", ["On Sunday", "On Friday", "On Saturday", "On Monday"], "“From Friday to Sunday”: kết thúc Chủ nhật."],
    ["Chi tiết", "What will the first fifty customers receive?", ["A free cushion", "A free breakfast", "Free delivery", "A gift card"], "“The first fifty customers will get a free cushion.”"],
  ], { audio: [["M", "Is your sofa older than your car? Then come to Hartley's Home Store this weekend! From Friday to Sunday, all sofas, beds, and dining tables are thirty percent off. The first fifty customers will get a free cushion. We're on Mill Road, next to the cinema, and parking is free. Hartley's Home Store: make your house feel like home."]] })),
  unit(S, "p4", 3, "B1", "cong-viec", questions([
    ["Mục đích", "What is the purpose of the message?", ["To confirm an interview", "To cancel a delivery", "To ask for a payment", "To offer a discount"], "Mở đầu bằng “I'm calling to confirm your interview”."],
    ["Chi tiết", "What should Mr. Reyes bring?", ["Photo identification", "A laptop", "A reference letter", "A lunch"], "Cần giấy tờ có ảnh để vào tòa nhà: “bring a photo ID”."],
    ["Chi tiết", "Why should Mr. Reyes use the side entrance?", ["The front doors are being repaired", "The front desk is closed", "It is closer to the train", "The interview is outdoors"], "“The front doors are being repaired this week.”"],
  ], { audio: [["W", "Hello, this message is for Carlos Reyes. This is Janet Wu from Meridian Bank. I'm calling to confirm your interview on Thursday at ten a.m. Please bring a photo ID, because you'll need it to enter the building. Also, the front doors are being repaired this week, so please use the side entrance on Cedar Street. If you have any questions, call me at 555-0142. We look forward to meeting you."]] })),
  unit(S, "p4", 4, "B1", "doi-song", questions([
    ["Chủ đề", "What is the broadcast mainly about?", ["The weather", "Road repairs", "A sports match", "A local election"], "Bản tin nói về mưa, nắng và nhiệt độ: “your local weather”."],
    ["Chi tiết", "What are listeners advised to do this evening?", ["Avoid driving near the river", "Water their gardens", "Stay away from the airport", "Close their stores early"], "Mưa lớn có thể làm ngập “roads near the river”, nên tránh lái xe ở đó."],
    ["Chi tiết", "What will the weather be like on the weekend?", ["Sunny", "Snowy", "Windy", "Foggy"], "“Sunny skies on Saturday and Sunday.”"],
  ], { audio: [["BM", "Good afternoon. This is Neil Foster with your local weather. The light rain we've had all day will become heavy after six this evening. Roads near the river may flood, so please avoid driving there tonight if you can. The rain will stop by tomorrow afternoon, and you can expect sunny skies on Saturday and Sunday, with a high of twenty-four degrees. Next, the sports news with Tina Bell."]] })),
  unit(S, "p4", 5, "B1", "cong-viec", questions([
    ["Người nghe", "Who most likely are the listeners?", ["New employees", "Tourists", "Factory inspectors", "Students on a trip"], "“Welcome to your first day”: nhân viên mới."],
    ["Chi tiết", "What will the listeners do first?", ["Have their pictures taken", "Watch a video", "Meet the president", "Eat lunch"], "Việc đầu tiên là “go downstairs and have your photo taken” để làm thẻ."],
    ["Chi tiết", "What does the speaker say about the cafeteria?", ["Lunch is free today", "It opens at noon", "It is on the top floor", "It is being painted"], "“Today your lunch is on us”: công ty mời bữa trưa hôm nay. “On us” nghĩa là chúng tôi trả."],
  ], { audio: [["W", "Good morning, everyone, and welcome to your first day at Larkin Foods. I'm Priya, and I'll be your guide this morning. First, we'll go downstairs and have your photo taken for your ID card. After that, we'll tour the factory. Please keep your safety glasses on at all times. At twelve thirty, we'll go to the cafeteria. Usually you pay with your card, but today your lunch is on us."]] })),
  unit(S, "p4", 6, "B1", "du-lich", questions([
    ["Nơi nói", "Where are the listeners?", ["At a historic house", "At a flower market", "On a boat", "In a theater"], "“This house was built in 1820” và đi qua từng phòng: tham quan nhà cổ."],
    ["Chi tiết", "What are the listeners asked not to do?", ["Touch the furniture", "Ask questions", "Take photographs", "Walk in the garden"], "“Please don't touch the furniture.” Chụp ảnh thì được, chỉ không bật đèn."],
    ["Việc sắp làm", "What will the group see last?", ["The garden", "The kitchen", "The library", "The gift shop"], "“We'll finish in the garden”: kết thúc ở khu vườn."],
  ], { audio: [["BW", "Welcome to Ashford House. My name is Helen. This house was built in 1820 for a rich tea merchant, and his family lived here for more than a hundred years. We'll begin in the library, then see the kitchen and the bedrooms upstairs. You may take photos without a flash, but please don't touch the furniture, as some pieces are very old. We'll finish in the garden, where you can stay as long as you like."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Ý chính", "What is the speaker announcing?", ["A change to the work schedule", "A company merger", "A new product line", "A retirement party"], "Từ tháng sau nhân viên được chọn giờ bắt đầu: thay đổi lịch làm việc."],
    ["Chi tiết", "What must all employees continue to do?", ["Be in the office from ten to three", "Work on Saturdays", "Wear a uniform", "Report to security"], "Giờ bắt buộc có mặt là “between ten and three”."],
    ["Việc sắp làm", "What are the listeners asked to do by Friday?", ["Tell their manager their hours", "Complete a safety course", "Clean out their desks", "Submit travel receipts"], "“Let your manager know your preferred hours by Friday.”"],
  ], { audio: [["M", "Before we finish, I have some news about working hours. Many of you told us in the survey that the morning traffic is a problem. So, starting next month, you'll be able to choose when you start, any time between seven and ten. We do ask everyone to be in the office between ten and three, so that teams can meet. Please let your manager know your preferred hours by Friday. We'll try this for six months and then decide whether to keep it."]] })),
  unit(S, "p4", 8, "B2", "cong-nghe", questions([
    ["Chủ đề", "What is the main topic of the podcast episode?", ["Saving battery power", "Buying a used phone", "Taking better photos", "Learning to write code"], "Tập này nói cách để pin điện thoại dùng được lâu hơn."],
    ["Chi tiết", "What does the speaker say is a common mistake?", ["Closing applications all the time", "Using a phone case", "Turning off the phone at night", "Charging at work"], "Nhiều người cứ tắt ứng dụng liên tục, nhưng “opening them again uses even more power”."],
    ["Chi tiết", "Who is Dr. Amara Cole?", ["A battery researcher", "A photographer", "A store owner", "A radio host"], "Khách mời là người “studies batteries at Weston University”."],
  ], { audio: [["BM", "Hello, and welcome back to Everyday Tech. Today we're talking about how to make your phone's battery last longer. Let me start with a common mistake. Many people close their apps all day long because they think it saves power. In fact, opening them again uses even more power than leaving them alone. What really helps is a darker screen. Later in the show, I'll be joined by Dr. Amara Cole, who studies batteries at Weston University. But first, a word from our sponsor."]] })),
  unit(S, "p4", 9, "B2", "cong-viec", questions([
    ["Mục đích", "Why is the speaker thanking the listeners?", ["They finished a project early", "They donated money", "They worked during a holiday", "They found a mistake"], "“You opened it two weeks ahead of schedule”: mở cầu sớm hai tuần so với kế hoạch."],
    ["Chi tiết", "What was the most difficult part of the work?", ["The bad weather", "The lack of workers", "The price of steel", "The noise at night"], "“The storms in March” làm công việc khó nhất."],
    ["Hàm ý", "Why does the speaker say, “I walked across it this morning”?", ["To show that he is proud", "To explain why he is late", "To complain about the distance", "To describe his exercise plan"], "Ông kể tự đi bộ qua cầu sáng nay để bày tỏ niềm tự hào về công trình."],
  ], { audio: [["BM", "Thank you all for coming tonight. A year ago, many people said this bridge would never open on time. You opened it two weeks ahead of schedule. It wasn't easy. The storms in March stopped our work for nine days, and that was the hardest part of the whole project. But you came back and worked twice as hard. I walked across it this morning. There were children on bicycles and people taking photos. That is what you built. So please enjoy your dinner. You have earned it."]] })),
  unit(S, "p4", 10, "B2", "mua-sam", questions([
    ["Người gọi", "Where does the speaker most likely work?", ["At a repair shop", "At a car rental company", "At a hospital", "At a music school"], "Ông báo về cái máy đang sửa: “your espresso machine”, “new pump”."],
    ["Vấn đề", "What problem does the speaker mention?", ["A part is no longer made", "A machine was stolen", "A payment was not received", "A customer gave the wrong address"], "“The company doesn't make that pump anymore”: hãng không còn sản xuất linh kiện."],
    ["Chi tiết", "What does the speaker ask Ms. Novak to decide?", ["Whether to accept a used part", "Which color she prefers", "When to pick up her car", "How to pay her bill"], "Có một cái bơm đã qua sử dụng còn tốt, ông hỏi bà có muốn dùng không."],
  ], { audio: [["M", "Hi, Ms. Novak. This is Sam from Corner Repairs. I've looked at your espresso machine, and I found the problem: it needs a new pump. Unfortunately, the machine is fifteen years old, and the company doesn't make that pump anymore. I did find a used one in good condition for forty dollars, and I can give you a three-month guarantee on it. If you'd like me to go ahead, just call me back before Saturday. If not, there's no charge for the inspection."]] })),
];
