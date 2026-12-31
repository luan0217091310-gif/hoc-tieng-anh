import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-3";

export const de3Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "cong-viec", [
    p1("viet-so", "W", ["Someone is writing in a notebook.", "Someone is eating a croissant.", "Someone is pouring coffee into a cup.", "Someone is closing a laptop."],
      "Hai bàn tay đặt trên cuốn sổ mở, tay phải cầm bút viết: “writing in a notebook”. Bánh và cà phê chỉ nằm bên cạnh, không ai đụng tới."),
    p1("thay-dau", "BM", ["Some oil is being poured into an engine.", "A man is washing the windows of a car.", "A tire is being changed.", "A man is driving through a tunnel."],
      "Một người nghiêng can dầu, rót xuống máy xe: “is being poured into an engine”. Không thấy lốp xe hay kính xe đang được lau."),
    p1("bay-dia", "M", ["Food is being placed on some plates.", "Some plates are being stacked in a cupboard.", "Customers are reading a menu.", "A cook is cutting some bread."],
      "Hai bàn tay đang xếp đồ ăn lên các đĩa trắng: “being placed on some plates”. Đĩa bày hàng dài, không phải đang chồng lên nhau."),
    p1("cau-thang-ngoai", "BW", ["A man is standing on some steps.", "A man is painting a wall.", "Some people are sitting on a staircase.", "A handrail is being repaired."],
      "Chỉ có một người đàn ông đứng giữa cầu thang ngoài trời: “standing on some steps”. Không ai ngồi, không ai sơn hay sửa tay vịn."),
    p1("ban-lam-viec", "W", ["A laptop is sitting on a desk between some objects.", "A lamp is hanging from the ceiling.", "A telephone is being answered.", "Some books are lying on the floor."],
      "Máy tính nằm giữa bàn, quanh nó có sách, đèn, điện thoại: “between some objects”. Đèn đặt trên bàn chứ không treo trên trần."),
    p1("quan-nhin-tu-tren", "M", ["Some tables have been set up near the plants.", "The chairs are stacked against a wall.", "Waiters are carrying trays outside.", "The floor is covered with a carpet."],
      "Nhìn từ trên xuống thấy bàn ghế kê dọc theo hàng cây: “set up near the plants”. Sàn là sàn gỗ, không trải thảm."),
  ]),

  unit(S, "p2", 1, "A2", "cong-viec", [
    p2("câu hỏi Where", ["W", "Where can I get a visitor's badge?"], "BM", ["From the guard at the entrance.", "It's a bad idea.", "About fifty visitors."],
      "“Where” hỏi chỗ lấy thẻ: chỗ người bảo vệ ở cửa. “Bad” nghe gần giống “badge”."),
    p2("câu hỏi When", ["M", "When does the cafeteria open?"], "BW", ["Not until eleven thirty.", "On the ground floor.", "Yes, it's open to everyone."],
      "“When” hỏi giờ: tới mười một rưỡi mới mở. “On the ground floor” trả lời cho “Where”."),
    p2("câu hỏi Who", ["BW", "Who's going to pick up the clients at the airport?"], "M", ["Jenna offered to do it.", "Around six o'clock.", "By taxi or by train."],
      "“Who” hỏi người đi đón: Jenna nhận làm việc đó. Hai câu kia nói giờ và cách đi."),
    p2("câu hỏi What", ["M", "What did you order for lunch?"], "W", ["Just a bowl of soup.", "In alphabetical order.", "At the restaurant next door."],
      "Hỏi gọi món gì: một tô súp. “In alphabetical order” dùng nghĩa khác của “order” là thứ tự."),
    p2("câu hỏi How long", ["BM", "How long will the repairs take?"], "W", ["Two days at the most.", "It's about ten meters.", "The man from the repair shop."],
      "“How long” ở đây hỏi thời gian, nên đáp hai ngày. “Ten meters” là chiều dài."),
    p2("câu hỏi có không", ["W", "Is this seat taken?"], "BM", ["No, go ahead and sit down.", "I'll take the blue one.", "The theater has new seats."],
      "Hỏi ghế này có ai ngồi chưa. “Go ahead” là cứ tự nhiên."),
    p2("câu hỏi Which", ["M", "Which printer should I use?"], "BW", ["The one by the window.", "It was printed yesterday.", "Twenty copies, please."],
      "“Which” hỏi cái nào: máy gần cửa sổ. “Copies” và “printed” chỉ gợi tới chuyện in ấn."),
    p2("lời đề nghị giúp", ["BM", "Can I help you with those boxes?"], "W", ["Thanks, they're heavier than they look.", "It wasn't very helpful.", "I'll check the mailbox."],
      "Người nam ngỏ ý giúp, người nữ cảm ơn và nói thùng nặng hơn vẻ ngoài. “Mailbox” chỉ lặp chữ “box”."),
    p2("câu hỏi How often", ["W", "How often are the windows cleaned?"], "M", ["Every other month.", "They're always closed.", "With soap and warm water."],
      "“How often” hỏi bao lâu một lần. “Every other month” là hai tháng một lần."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu kể", ["M", "The elevator's still out of order."], "BW", ["I guess we're taking the stairs.", "I'd like to order now.", "It's on the second floor."],
      "Thang máy vẫn hỏng, nên “we're taking the stairs” là đi thang bộ. “Out of order” là hỏng, khác với “order” là gọi món."),
    p2("câu hỏi đuôi", ["BW", "You've been to our Toronto office before, haven't you?"], "BM", ["Only once, for a training course.", "It leaves from gate four.", "No, he works in Ottawa."],
      "Hỏi xác nhận đã tới chưa: mới một lần thôi. “He works in Ottawa” nói về một người khác, không phải người được hỏi."),
    p2("câu hỏi Why", ["W", "Why is the heating off in the lobby?"], "M", ["They're waiting for a spare part.", "Because the light is on.", "In the off season."],
      "Hỏi vì sao lò sưởi tắt: đang chờ phụ tùng thay. “Because the light is on” có “because” nhưng nói về đèn."),
    p2("câu hỏi lựa chọn", ["BM", "Should we meet here or at the client's office?"], "W", ["Here would be easier for me.", "Yes, we should.", "She's a new client."],
      "Hỏi chọn một trong hai chỗ, nên không trả lời “Yes” được. Người nữ chọn “here”."),
    p2("câu hỏi phủ định", ["M", "Didn't you receive the agenda I sent?"], "BW", ["Let me check my junk folder.", "A travel agent in town.", "He sent flowers."],
      "Chưa thấy lịch họp nên cô kiểm tra thư mục thư rác. “Agent” gần âm với “agenda”."),
    p2("lời mời", ["BW", "Why don't you join us for dinner with the suppliers?"], "BM", ["I have a flight at seven, unfortunately.", "Because the kitchen is closed.", "The supplies are in the closet."],
      "“Why don't you…?” là lời rủ, không phải hỏi lý do, nên “because” là bẫy. Ông bận chuyến bay bảy giờ."),
    p2("trả lời gián tiếp", ["W", "How much did the new carpet cost?"], "M", ["Omar has the receipt.", "Dark gray, I think.", "It covers the whole room."],
      "Không nói giá mà chỉ người giữ hóa đơn: hỏi Omar sẽ biết. Hai câu kia nói màu và diện tích."),
    p2("lời đề nghị", ["BM", "Could you send me the photos from the trip?"], "W", ["They're already in the shared folder.", "It was a long trip.", "He's a photographer."],
      "Ảnh đã nằm trong thư mục chung, tức là tự vào lấy được. Trả lời gián tiếp thay cho “yes”."),
    p2("câu hỏi có không", ["M", "Has the dishwasher been fixed yet?"], "BW", ["The mechanic just left.", "I'll have the fish.", "Yes, a set of dishes."],
      "Thợ vừa về, ý nói máy rửa bát sửa xong rồi. “Fish” và “dishes” chỉ lặp âm."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("trả lời gián tiếp", ["W", "Are you presenting at the sales meeting tomorrow?"], "BM", ["It's been moved to next week.", "A lovely present, thank you.", "Sales are up this month."],
      "Buổi họp dời sang tuần sau, nên mai không trình bày gì cả. Trong “a lovely present”, “present” là món quà."),
    p2("câu kể", ["BM", "We've almost run out of printer paper."], "W", ["There's a new box behind the door.", "I run every morning.", "I read it in the paper."],
      "“Run out of” là hết sạch. Người nữ chỉ chỗ còn giấy: thùng mới sau cánh cửa."),
    p2("câu hỏi đuôi", ["M", "The kitchen closes at ten, doesn't it?"], "W", ["We can still make you a sandwich.", "It's close to the station.", "Ten chairs should be enough."],
      "Bếp sắp đóng nhưng vẫn làm được bánh kẹp cho khách. Người nữ đoán ra ý khách muốn ăn."),
    p2("câu hỏi How", ["BW", "How did the interview with the new chef go?"], "M", ["We've already made her an offer.", "By the back door.", "She's going to the market."],
      "“How did it go?” hỏi diễn ra thế nào. Đã mời nhận việc, tức là buổi phỏng vấn rất tốt."),
    p2("câu hỏi có không", ["BM", "Do you know if the hotel provides a shuttle?"], "BW", ["I was planning to rent a car.", "Yes, the shutters are closed.", "It's a five-star hotel."],
      "Bà không để ý xe đưa đón vì định thuê ô tô. “Shutters” (cánh cửa chớp) gần âm với “shuttle”."),
    p2("lời gợi ý", ["W", "Maybe we should ask for a second opinion on the roof."], "M", ["I know someone who could take a look.", "The view is wonderful from up there.", "It took only a second."],
      "“A second opinion” là ý kiến của một người thứ hai. Người nam đồng ý và biết người xem giúp được."),
    p2("câu hỏi Whose", ["M", "Whose turn is it to lock up tonight?"], "BM", ["Check the list on the refrigerator.", "Turn left at the corner.", "I lost my keys."],
      "Hỏi tới lượt ai khóa cửa: xem danh sách dán trên tủ lạnh. “Turn left” dùng “turn” nghĩa là rẽ."),
  ]),

  unit(S, "p3", 1, "A2", "doi-song", questions([
    ["Nơi nói chuyện", "Where are the speakers?", ["At a restaurant", "At a train station", "At a furniture store", "At a hotel"], "“A table for two”, “our lunch menu”: nhà hàng."],
    ["Chi tiết", "Why does the man want to sit inside?", ["It is windy", "It is raining", "He has a dog with him", "He needs to make a call"], "“It's too windy out there”: ngoài trời gió quá."],
    ["Chi tiết", "What does the woman recommend?", ["The fish", "The chicken", "The salad", "The cake"], "“The fish is very good today.”"],
  ], { audio: [
    ["M", "Hello. A table for two, please. My wife is parking the car."], ["BW", "Of course. Would you like to sit in the garden?"],
    ["M", "It's too windy out there. Do you have anything inside?"], ["BW", "Yes, this one by the wall is free. Here's our lunch menu. The fish is very good today."],
  ] })),
  unit(S, "p3", 2, "A2", "cong-viec", questions([
    ["Chi tiết", "What is the man looking for?", ["A meeting room", "A coffee machine", "His manager", "The parking lot"], "“I'm looking for room 305.”"],
    ["Vai người nói", "Who most likely is the man?", ["A new employee", "A customer", "A cleaner", "A delivery driver"], "“It's my first day here”: ngày đầu đi làm."],
    ["Chi tiết", "What does the woman offer to do?", ["Walk with him", "Draw a map", "Call a guard", "Carry his bag"], "“I'm going that way, so I'll walk with you.”"],
  ], { audio: [
    ["BM", "Excuse me, I'm looking for room 305. It's my first day here, and there's a meeting for new staff."], ["W", "Welcome! You're on the wrong side of the building. Room 305 is across the bridge."],
    ["BM", "Oh no, it starts in five minutes."], ["W", "Don't worry. I'm going that way, so I'll walk with you."],
  ] })),
  unit(S, "p3", 3, "B1", "du-lich", questions([
    ["Vấn đề", "What problem does the woman mention?", ["Her room is too noisy", "Her key does not work", "Her suitcase is lost", "Her bill is wrong"], "“There's a party going on right above me”: phòng bị ồn."],
    ["Chi tiết", "Why is the woman in the city?", ["To give a speech", "To visit a friend", "To see a show", "To look for an apartment"], "“I'm giving a speech at eight tomorrow morning.”"],
    ["Chi tiết", "What will the man give the woman?", ["A room on a higher floor", "Free breakfast", "Some headphones", "A map of the city"], "“I can move you to the ninth floor”: đổi lên tầng chín."],
  ], { audio: [
    ["W", "Hi, I'm in room 412. There's a party going on right above me, and I can't sleep."], ["BM", "I'm very sorry. I'll ask them to be quiet right away."],
    ["W", "Thank you, but I'm giving a speech at eight tomorrow morning. I really need to rest."], ["BM", "I understand. In that case, I can move you to the ninth floor. There's nobody above you there."],
    ["W", "That would be perfect. I'll pack my things."],
  ] })),
  unit(S, "p3", 4, "B1", "cong-viec", questions([
    ["Vấn đề", "What is the problem?", ["Water is coming through a ceiling", "A light has gone out", "A door will not open", "The air is too cold"], "“Water is dripping from the ceiling”: nước nhỏ từ trần xuống."],
    ["Chi tiết", "What has the woman already done?", ["Moved the computers", "Called a plumber", "Turned off the water", "Closed the office"], "“I've moved the computers to the other side of the room.”"],
    ["Việc sắp làm", "What will the man do next?", ["Go to the floor above", "Bring a new computer", "Write a report", "Order some paint"], "“I'll go upstairs and check their sink first”: lên tầng trên xem bồn rửa."],
  ], { audio: [
    ["BW", "Hello, maintenance? This is Alice on the fourth floor. Water is dripping from the ceiling near the window."], ["M", "Is it getting close to anything electrical?"],
    ["BW", "It was, but I've moved the computers to the other side of the room. I also put a bucket under it."], ["M", "Good thinking. There's a kitchen right above you. I'll go upstairs and check their sink first."],
    ["BW", "Thanks. The bucket is already half full, so please hurry."],
  ] })),
  unit(S, "p3", 5, "B1", "cong-viec", questions([
    ["Ý chính", "What are the speakers discussing?", ["A farewell party", "A new schedule", "A job interview", "A birthday cake"], "“Before Victor retires on Friday”: tiệc chia tay đồng nghiệp về hưu."],
    ["Chi tiết", "What does the man suggest giving Victor?", ["A book of photos", "A watch", "A plant", "A bottle of wine"], "“We could make a book with photos from all the trips.”"],
    ["Chi tiết", "What does the woman ask the man to do?", ["Collect pictures from coworkers", "Reserve a restaurant", "Write a speech", "Keep the party a secret"], "“Could you ask everyone for their pictures?”"],
  ], { audio: [
    ["W", "Martin, we need to plan something before Victor retires on Friday."], ["BM", "I thought we were getting him a watch."],
    ["W", "He told me last week that he doesn't want to look at a clock ever again."], ["BM", "Ha! Well, he has driven our team to so many places. We could make a book with photos from all the trips."],
    ["W", "That's a wonderful idea. Could you ask everyone for their pictures? I'll find a shop that can print it by Thursday."],
  ] })),
  unit(S, "p3", 6, "B1", "du-lich", questions([
    ["Mục đích gọi", "Why is the woman calling?", ["To change a flight", "To book a hotel", "To ask about a lost bag", "To pay a bill"], "“Can I move my flight to Friday?”"],
    ["Chi tiết", "What does the man say about the morning flight?", ["It has no window seats", "It is full", "It is more expensive", "It has been canceled"], "“There's only a seat in the middle”: chỉ còn ghế giữa, không có ghế cạnh cửa sổ."],
    ["Hàm ý", "What does the woman mean when she says, “It's only an hour”?", ["She does not mind the seat", "She will arrive early", "She wants a cheaper ticket", "She cannot wait longer"], "Bay có một tiếng nên ngồi ghế giữa cũng được. Bà nói vậy để nhận chỗ đó."],
  ], { audio: [
    ["W", "Hello, I'm booked on Thursday's flight to Geneva, but my meeting there has been put off. Can I move my flight to Friday?"], ["M", "Certainly. May I have your booking number?"],
    ["W", "It's R, seven, four, two, K."], ["M", "Thank you. On Friday, there's a flight at eight in the morning and another at nine in the evening. In the morning, there's only a seat in the middle, I'm afraid."],
    ["W", "It's only an hour. I'll take it."],
  ] })),
  unit(S, "p3", 7, "B1", "mua-sam", questions([
    ["Nơi làm việc", "What kind of business is the man calling?", ["A kitchen equipment supplier", "A cooking school", "A moving company", "A newspaper"], "Ông gọi về cái lò nướng đã đặt cho nhà hàng: nơi bán thiết bị bếp."],
    ["Vấn đề", "What is wrong with the delivery?", ["The oven is too wide", "The oven is the wrong color", "The oven arrived broken", "The oven came late"], "“It won't go through the kitchen door”: lò rộng quá, không lọt cửa."],
    ["Chi tiết", "What does the woman suggest?", ["Taking the door off", "Sending the oven back", "Buying a smaller model", "Building a new kitchen"], "“If you take the door off, you'll have five more centimeters.”"],
  ], { audio: [
    ["BM", "Hi, this is Paolo from the Olive Branch restaurant. Your driver is here with our new oven, but it won't go through the kitchen door."], ["W", "Oh dear. How much space are you missing?"],
    ["BM", "About three centimeters. And we open in four hours."], ["W", "That happens more often than you think. If you take the door off, you'll have five more centimeters."],
    ["BM", "I never thought of that. Hold on, I'll find a screwdriver."],
  ] })),
  unit(S, "p3", 8, "B1", "cong-nghe", questions([
    ["Ý chính", "What does the woman need help with?", ["Joining an online meeting", "Printing a document", "Buying a telephone", "Finding a file"], "“I can't get into the video call”: không vào được cuộc họp trực tuyến."],
    ["Chi tiết", "What was the cause of the problem?", ["The invitation was for another day", "The Internet was slow", "Her password had expired", "Her camera was broken"], "“This invitation is for the ninth. Today is the eighth.”"],
    ["Hàm ý", "Why does the woman say, “Well, I'm certainly early”?", ["To laugh at her own mistake", "To complain about the man", "To ask for a break", "To invite the man to join"], "Bà vào họp sớm hẳn một ngày nên tự đùa về sự nhầm lẫn của mình."],
  ], { audio: [
    ["W", "Raj, do you have a second? I can't get into the video call with the Seoul office. It says that the meeting hasn't started."], ["M", "Maybe they're running late. Let me see the invitation."],
    ["W", "Here. I've been staring at this screen for ten minutes, and I even put on a jacket."], ["M", "Um, this invitation is for the ninth. Today is the eighth."],
    ["W", "Well, I'm certainly early. At least my jacket is ready."],
  ] })),
  unit(S, "p3", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers mainly discussing?", ["How to reduce food waste", "How to hire more cooks", "Where to buy vegetables", "When to open earlier"], "Họ bàn cách bớt đồ ăn thừa phải bỏ: “we throw away almost twenty kilos a day”."],
    ["Chi tiết", "What does the first man suggest?", ["Making the portions smaller", "Raising the prices", "Closing on Mondays", "Changing suppliers"], "“Let's just make the portions smaller.”"],
    ["Chi tiết", "What will the speakers do this week?", ["Weigh what comes back on the plates", "Print a new menu", "Visit another restaurant", "Ask customers to pay more"], "“For one week, we weigh everything that comes back on the plates.”"],
  ], { audio: [
    ["BW", "I looked at the numbers for the kitchen. We throw away almost twenty kilos a day."], ["M", "That's awful. Let's just make the portions smaller."],
    ["BM", "I'm not sure that's the problem. I wash the plates, remember? The meat is always gone. It's the rice that comes back."], ["BW", "Interesting. So we'd be cutting the wrong thing."],
    ["M", "Then let's find out properly. For one week, we weigh everything that comes back on the plates."], ["BW", "Agreed. Then we'll know exactly what to change."],
  ] })),
  unit(S, "p3", 10, "B2", "cong-viec", questions([
    ["Ý chính", "What is the conversation mainly about?", ["A business trip report", "A company car", "A training program", "A new customer"], "Người nam đang xem lại bản kê chi phí chuyến công tác của người nữ."],
    ["Vấn đề", "What is missing?", ["A receipt for a taxi", "A signature", "A hotel address", "A photograph"], "“There's no receipt for the taxi on the twelfth.”"],
    ["Chi tiết", "What does the man suggest the woman do?", ["Look for a record on her phone", "Pay for the ride herself", "Call the hotel", "Speak to the director"], "“The app keeps a record of every ride”: hóa đơn nằm trong ứng dụng gọi xe."],
  ], { audio: [
    ["BM", "Hi, Sofia. I'm going through your expenses from the Milan trip. Almost everything is fine."], ["W", "Almost? What did I do?"],
    ["BM", "There's no receipt for the taxi on the twelfth. It's forty-one euros, and I can't pay that back without some proof."], ["W", "Oh, I ordered that one with my phone, so the driver didn't give me anything."],
    ["BM", "Then you're in luck. The app keeps a record of every ride. Just send me a picture of it."], ["W", "I didn't know that. You'll have it in two minutes."],
  ] })),
  unit(S, "p3", 11, "B2", "cong-viec", questions([
    ["Vai người nói", "Who most likely is the woman?", ["A building manager", "A bank teller", "A tour guide", "A fashion designer"], "Bà lo việc thay thang máy cho tòa nhà và báo cho người thuê: quản lý tòa nhà."],
    ["Chi tiết", "What is the man worried about?", ["His patients cannot use the stairs", "The work will be noisy", "The rent will go up", "His office is too small"], "Ông là nha sĩ ở tầng năm: “Some of my patients are over eighty”, họ không leo thang bộ được."],
    ["Chi tiết", "What solution do the speakers agree on?", ["Using a room on the ground floor", "Closing the office for a month", "Doing the work at night", "Repairing the old elevator"], "“There's an empty office on the ground floor. You could use it for those three weeks.”"],
  ], { audio: [
    ["W", "Dr. Fenn, as I wrote in my letter, both elevators will be replaced in June. It'll take about three weeks."], ["M", "I saw that, and it worries me. My office is on the fifth floor. Some of my patients are over eighty."],
    ["W", "I thought about that. We could do the work at night, but then it would take more than two months."], ["M", "That's even worse. Is there any other way?"],
    ["W", "There's an empty office on the ground floor. You could use it for those three weeks, at no cost."], ["M", "I'd have to move one chair and some equipment, but yes, that would work."],
  ] })),
  unit(S, "p3", 12, "B2", "mua-sam", questions([
    ["Ý chính", "What does the man want to buy?", ["Uniforms for his staff", "Curtains for a hotel", "Shoes for running", "Towels for a gym"], "“I need new jackets for my waiters”: đồng phục cho nhân viên phục vụ."],
    ["Chi tiết", "What was the problem with the old jackets?", ["They were too warm", "They were too tight", "They lost their color", "They were hard to wash"], "“By nine o'clock everyone was sweating”: áo cũ nóng quá."],
    ["Việc sắp làm", "What will the man probably do next?", ["Try on a jacket himself", "Pay for forty jackets", "Measure his waiters", "Visit another store"], "Bà mời “put one on and carry this tray around the shop for ten minutes”, ông đồng ý thử."],
  ], { audio: [
    ["M", "Good afternoon. I run a restaurant, and I need new jackets for my waiters. About forty of them."], ["BW", "We have several styles. What did you use before?"],
    ["M", "Something like that black one. It looked great, but by nine o'clock everyone was sweating."], ["BW", "Then I'd suggest this cotton one. It's half the weight. But don't just believe me. Put one on and carry this tray around the shop for ten minutes."],
    ["M", "Seriously? All right, why not? I used to be a waiter, after all."],
  ] })),
  unit(S, "p3", 13, "B2", "cong-viec", questions([
    ["Nơi làm việc", "What department do the speakers most likely work in?", ["Marketing", "Security", "Accounting", "Shipping"], "Họ bàn về khẩu hiệu và bảng quảng cáo ở nhà ga: tiếp thị."],
    ["Vấn đề", "What does the woman dislike about the poster?", ["It has too many words", "It is too dark", "It shows the wrong product", "It costs too much"], "“Nobody reads forty words while running for a train.”"],
    ["Chi tiết", "What does the man propose?", ["Testing two versions at one station", "Asking a famous actor", "Buying time on television", "Canceling the campaign"], "“We could put up both versions at Central Station for a week.”"],
  ], { audio: [
    ["M", "So, what do you think of the poster for the train stations?"], ["W", "The picture is beautiful. But nobody reads forty words while running for a train."],
    ["M", "The director wrote those words himself, you know."], ["W", "I know. That's why I haven't slept. What if we kept only the last line? “Soup in three minutes.” That's all people need."],
    ["M", "I like it, but he'll want proof. We could put up both versions at Central Station for a week and see which one sells more soup."], ["W", "Good. Let the soup decide."],
  ] })),

  unit(S, "p4", 1, "A2", "du-lich", questions([
    ["Nơi thông báo", "Where is the announcement being made?", ["On an airplane", "In a taxi", "In a hotel", "At a bus stop"], "“This is your captain speaking”, “we'll be landing”: trên máy bay."],
    ["Chi tiết", "What does the speaker say about the weather in Oslo?", ["It is snowing", "It is sunny", "It is foggy", "It is windy"], "“It's snowing in Oslo.”"],
    ["Chi tiết", "What will passengers receive soon?", ["A hot drink", "A newspaper", "A blanket", "A form to complete"], "“The crew will come around with hot tea and coffee.”"],
  ], { audio: [["BM", "Good morning, ladies and gentlemen. This is your captain speaking. We'll be landing in about forty minutes, a little earlier than planned. It's snowing in Oslo, and the temperature is five degrees below zero, so keep your coats close to you. In a moment, the crew will come around with hot tea and coffee. After that, please return to your seats. Thank you for flying with us this morning."]] })),
  unit(S, "p4", 2, "A2", "cong-viec", questions([
    ["Mục đích", "What is the message about?", ["A closed parking lot", "A lost car key", "A new parking fee", "A car for sale"], "“The staff parking lot will be closed tomorrow.”"],
    ["Chi tiết", "Why will workers come to the building?", ["To paint lines", "To plant trees", "To check the lights", "To build a wall"], "“Workers are coming to paint new lines on the ground.”"],
    ["Chi tiết", "Where should employees park tomorrow?", ["Behind the supermarket", "In front of the library", "On Mill Road", "At the train station"], "“You can park for free behind the supermarket.”"],
  ], { audio: [["W", "Hello, everyone, this is Karen from the front desk. The staff parking lot will be closed tomorrow, that's Wednesday, for the whole day. Workers are coming to paint new lines on the ground. You can park for free behind the supermarket across the street. Please don't leave your car here tonight, because it will have to be moved. The lot will open again on Thursday morning. Thanks."]] })),
  unit(S, "p4", 3, "B1", "doi-song", questions([
    ["Chủ đề", "What is being advertised?", ["A restaurant", "A cooking show", "A supermarket", "A farm"], "Bài quảng cáo nói thực đơn đổi mỗi ngày và nơi đặt bàn: nhà hàng."],
    ["Chi tiết", "What is special about the business?", ["The menu changes every day", "It is open all night", "It has only one cook", "Children eat for free"], "“Our menu changes every day.”"],
    ["Chi tiết", "What does the speaker suggest that listeners do?", ["Reserve early for weekends", "Bring their own drinks", "Download a menu", "Come before noon"], "“Weekends fill up quickly, so call us a few days ahead.”"],
  ], { audio: [["BW", "What's for dinner tonight? At The Morning Boat, even we don't know until sunrise. That's when our chef walks down to the harbor and sees what the fishermen have caught. Our menu changes every day, and it's written by hand on the wall. If you like surprises, you'll love our table by the kitchen, where you can watch everything happen. Weekends fill up quickly, so call us a few days ahead. The Morning Boat, at the end of Pier Street."]] })),
  unit(S, "p4", 4, "B1", "cong-viec", questions([
    ["Mục đích gọi", "Why is the speaker calling?", ["To explain a delay", "To cancel an order", "To ask for payment", "To offer a discount"], "Thợ báo tới muộn: “I won't be at your office at ten as planned.”"],
    ["Chi tiết", "What does the speaker need to pick up?", ["A part for a machine", "A set of keys", "His lunch", "Some documents"], "“Your copier needs a new roller, and I have to pick one up.”"],
    ["Chi tiết", "What does the speaker ask Ms. Lindgren to do?", ["Leave the machine turned off", "Meet him at the store", "Empty the paper tray", "Call another company"], "“Please leave the copier turned off until I get there.”"],
  ], { audio: [["M", "Good morning, Ms. Lindgren. This is Pete from Copy Doctor. I'm afraid I won't be at your office at ten as planned. I looked at the photos you sent. Your copier needs a new roller, and I have to pick one up on the other side of town. I should be with you by one o'clock. In the meantime, please leave the copier turned off until I get there. If you turn it on, the damage could get worse. See you soon."]] })),
  unit(S, "p4", 5, "B1", "du-lich", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Employees going on a trip", "Tourists in a museum", "Airline pilots", "Hotel cooks"], "Người nói dặn nhân viên trước chuyến công tác dự hội chợ."],
    ["Chi tiết", "What should each listener carry in a small bag?", ["One clean shirt", "A laptop charger", "Some snacks", "A pair of shoes"], "“Put one clean shirt in your small bag.”"],
    ["Hàm ý", "What does the speaker imply when he says, “Ask me how I know”?", ["He once lost his luggage", "He has read many books", "He wants more questions", "He is not sure about something"], "Ông từng mất va li và phải mặc áo người khác lên phát biểu, nên mới dặn kỹ như vậy."],
  ], { audio: [["BM", "All right, team, just a few things before we leave for the trade fair in Lyon. The train is at six fifteen, so please be at the station by six. Your big suitcases will travel separately, in the van with our equipment. Vans get lost. So put one clean shirt in your small bag. Ask me how I know. I once gave a speech in a shirt that belonged to a hotel cook. Finally, keep every receipt, even for a cup of coffee."]] })),
  unit(S, "p4", 6, "B1", "cong-nghe", questions([
    ["Mục đích", "What is the purpose of the recorded message?", ["To give information about a power cut", "To sell electric heaters", "To announce new offices", "To thank customers"], "Lời ghi sẵn của công ty điện về vụ mất điện."],
    ["Chi tiết", "According to the message, what caused the problem?", ["A fallen tree", "A fire", "An old cable", "A traffic accident"], "“A tree has fallen on a line near Oak Hill.”"],
    ["Chi tiết", "Why should some callers press one?", ["Someone in their home needs medical equipment", "They want to pay a bill", "They have moved to a new address", "Their lights are working again"], "“If someone in your home depends on medical equipment, press one now.”"],
  ], { audio: [["W", "Thank you for calling Northern Electric. If you're calling about the lights being out on the west side of the city, we already know about it. A tree has fallen on a line near Oak Hill, and our team is on the way. We expect the power to be back by nine this evening. If someone in your home depends on medical equipment, press one now, and we will help you first. For all other questions, please stay on the line."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Mục đích", "What is the main purpose of the talk?", ["To explain a new way of working", "To introduce a new employee", "To describe a building's history", "To announce a pay rise"], "Người nói giới thiệu cách ngồi mới: không ai có bàn cố định nữa."],
    ["Chi tiết", "What did the company discover?", ["Many desks are empty every day", "Employees dislike the chairs", "The rent will double", "Meetings are too long"], "“On an average day, almost half of our desks are empty.”"],
    ["Chi tiết", "What will each employee get?", ["A locker", "A new telephone", "A private office", "An extra day off"], "“Everyone will get a locker with a key.”"],
  ], { audio: [["BW", "Thanks for coming, everyone. I know there's been some talk about the desks, so let me explain. We counted, and on an average day, almost half of our desks are empty, because people are traveling or working from home. So, starting in May, nobody will have a fixed desk. You'll sit where it makes sense that day: next to the people you're working with, or in the quiet room if you need to think. Everyone will get a locker with a key for personal things. And yes, you may still bring your plants. We'll give them the best window."]] })),
  unit(S, "p4", 8, "B2", "doi-song", questions([
    ["Người nói", "Who is the speaker?", ["A radio host", "A cook", "A bus driver", "A doctor"], "“Welcome back to City Table, the show about…”, đang mời khách lên sóng: người dẫn chương trình phát thanh."],
    ["Chi tiết", "What did Mr. Abara do before he opened his restaurant?", ["He repaired airplanes", "He taught history", "He sold cars", "He drove a taxi"], "“For fifteen years, he repaired airplanes.”"],
    ["Việc sắp làm", "What will listeners hear next?", ["An interview", "The weather report", "A song", "A list of recipes"], "Người dẫn chuẩn bị hỏi khách: “I'll ask him what the two jobs have in common.”"],
  ], { audio: [["M", "Welcome back to City Table, the show about the people who feed us. My guest today is Samuel Abara. Last month, his tiny restaurant, with only fourteen seats, was named the best new place in town. But here's the surprising part. For fifteen years, he repaired airplanes. He says that a good kitchen runs exactly like a good workshop: every tool has its place, and nobody shouts. In a moment, I'll ask him what the two jobs have in common, and why he still keeps a wrench next to his knives."]] })),
  unit(S, "p4", 9, "B2", "cong-viec", questions([
    ["Nơi nói chuyện", "Where is the talk most likely taking place?", ["At a factory", "At a school", "At a hospital", "At a bookstore"], "“Before you walk onto the factory floor”: dặn khách trước khi vào xưởng."],
    ["Chi tiết", "What are the listeners told to do with their phones?", ["Leave them in a box", "Use them to take photos", "Turn them to silent", "Give them to a coworker"], "“Please put your phone in this box.”"],
    ["Chi tiết", "According to the speaker, what does a yellow line mean?", ["Robots move behind it", "Visitors can eat there", "The floor is wet", "The tour ends there"], "“Behind it, our robots move, and they won't stop to say hello.”"],
  ], { audio: [["W", "Good afternoon, and welcome to Halden Bicycles. Before you walk onto the factory floor, I have three rules. First, everyone wears a helmet and glasses, even if you're only staying five minutes. Second, please put your phone in this box. It isn't because of secrets. People who look at a screen don't look where they're going. Third, never step over a yellow line. Behind it, our robots move, and they won't stop to say hello. If you follow these rules, you'll see how four hundred bicycles are born every day."]] })),
  unit(S, "p4", 10, "B2", "cong-viec", questions([
    ["Mục đích", "Why is the speaker giving the talk?", ["To accept an award", "To open a new hotel", "To say goodbye to a colleague", "To ask for money"], "“I'm honored to accept this prize”: phát biểu nhận giải."],
    ["Chi tiết", "What did the speaker's team change?", ["The way rooms are cleaned", "The price of the rooms", "The color of the walls", "The food at breakfast"], "“Two people clean each room together instead of one person alone.”"],
    ["Chi tiết", "According to the speaker, where did the idea come from?", ["A woman who cleaned rooms", "A guest from Japan", "A university study", "The hotel's owner"], "“It came from Teresa, who has cleaned rooms for twenty-two years.”"],
  ], { audio: [["BM", "Thank you. On behalf of everyone at the Hotel Alder, I'm honored to accept this prize for the best place to work. Three years ago, people were leaving us every month. Today, almost nobody does. What did we change? Something very small. Two people clean each room together instead of one person alone. It's faster, nobody has to lift a heavy bed by herself, and there's someone to talk to. I'd love to say that it was my idea. It wasn't. It came from Teresa, who has cleaned rooms for twenty-two years. All I did was listen. Teresa, please come up here."]] })),
];
