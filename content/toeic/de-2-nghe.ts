import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-2";

export const de2Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "doi-song", [
    p1("rot-ca-phe", "W", ["Hot water is being poured from a pot.", "Some cups are being washed in a sink.", "A man is ordering at a counter.", "Coffee beans are being put into a bag."],
      "Một bàn tay cầm ấm, nước đang chảy xuống phễu: “is being poured from a pot”. Ảnh không có bồn rửa, không có ai gọi món."),
    p1("dat-cho", "M", ["Some dogs are sitting on the ground.", "Some dogs are running through a field.", "People are buying food for their pets.", "A man is washing a dog."],
      "Bốn con chó ngồi trên nền gạch, có dây dắt: “sitting on the ground”. Không con nào chạy, không ai tắm cho chó."),
    p1("ngoi-ghe", "BW", ["A man is seated on a bench.", "A man is taking off his backpack.", "A bench is being painted.", "Several people are waiting in line."],
      "Người đàn ông ngồi trên ghế dài, quay lưng lại: “is seated on a bench”. Ba lô vẫn đeo trên vai, không phải đang cởi ra."),
    p1("ve-tuong", "BM", ["A man is working on a painting of a flower.", "A man is planting flowers in a garden.", "A man is hanging a sign above a door.", "A man is closing a window."],
      "Anh ấy phun sơn vẽ bông hoa lên tường: “working on a painting of a flower”. “Planting flowers” là trồng hoa thật, bẫy vì cùng có chữ “flower”."),
    p1("cau-ca", "W", ["A girl is standing near the edge of the water.", "Two children are swimming in a lake.", "A boat is tied to a tree.", "A family is having a picnic on the grass."],
      "Bé gái cầm cần câu đứng sát mép nước: “near the edge of the water”. Không ai bơi, không có thuyền hay đồ ăn."),
    p1("ke-sach", "M", ["The shelves are filled with books.", "Some books have fallen on the floor.", "A woman is reading in a library.", "The shelves are being taken apart."],
      "Kệ gỗ đầy sách: “are filled with books”. Ảnh không có người và không thấy sàn nhà."),
  ]),

  unit(S, "p2", 1, "A2", "cong-viec", [
    p2("câu hỏi What time", ["M", "What time does the bank close today?"], "W", ["At five o'clock.", "Yes, every day.", "It's close to the park."],
      "Hỏi giờ thì cần giờ: “At five o'clock.” “Close to” nghĩa là gần, khác với “close” là đóng cửa."),
    p2("câu hỏi Whose", ["W", "Whose umbrella is this?"], "BM", ["I think it's Maria's.", "By the front door.", "It's raining again."],
      "“Whose” hỏi của ai: “it's Maria's”. Hai câu kia chỉ gợi tới mưa và chỗ để ô."),
    p2("câu hỏi Where", ["BM", "Where did you put the new brochures?"], "W", ["On the shelf behind you.", "They look very nice.", "Last Tuesday."],
      "“Where” hỏi chỗ: trên kệ sau lưng bạn. “Last Tuesday” trả lời cho “When”."),
    p2("câu hỏi When", ["W", "When will the new chairs be delivered?"], "M", ["Sometime next week.", "To the third floor.", "Twelve of them."],
      "“When” hỏi lúc nào: tuần sau. “To the third floor” là nơi giao, “Twelve” là số lượng."),
    p2("câu hỏi How much", ["M", "How much is a one-day ticket?"], "BW", ["Eighteen dollars.", "It lasts one day.", "At the ticket office."],
      "“How much” hỏi giá tiền: mười tám đô. “It lasts one day” lặp “one day” để gây nhầm."),
    p2("câu hỏi có không", ["BW", "Is there a pharmacy near here?"], "M", ["Yes, just around the corner.", "It's for my cough.", "He works on a farm."],
      "Hỏi có tiệm thuốc gần đây không, người nam chỉ ngay chỗ. “Cough” chỉ gợi tới chuyện mua thuốc, còn “farm” nghe giống phần đầu của “pharmacy”."),
    p2("câu hỏi Who", ["W", "Who designed the company logo?"], "BM", ["A friend of the owner.", "I resigned in June.", "It's blue and white."],
      "“Who” hỏi người: một người bạn của chủ công ty. “Resigned” (nghỉ việc) gần âm với “designed”."),
    p2("lời mời", ["M", "Would you like to join us for lunch?"], "W", ["Sorry, I've already eaten.", "I joined two years ago.", "The lunch menu, please."],
      "Đây là lời mời ăn trưa. Từ chối lịch sự bằng lý do: tôi ăn rồi."),
    p2("câu hỏi How many", ["BM", "How many people are in your department?"], "W", ["Fifteen, including me.", "Most people like it.", "In the apartment upstairs."],
      "“How many people” hỏi số người. “Apartment” gần âm với “department”."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu kể", ["W", "I'm having trouble opening this file."], "M", ["Try saving it to your desktop first.", "The door sticks sometimes.", "It opened last spring."],
      "Người nữ kể mình không mở được tệp, người nam mách cách làm. “Door” và “opened” chỉ ăn theo chữ “opening”."),
    p2("câu hỏi đuôi", ["M", "The train to Boston leaves from platform six, doesn't it?"], "BW", ["No, it was changed to platform two.", "I'm training a new assistant.", "He left an hour ago."],
      "Câu hỏi đuôi để xác nhận. “No” rồi sửa lại: đã đổi sang sân ga số hai. “Training” lặp âm với “train”."),
    p2("câu hỏi Why", ["BW", "Why did Mr. Hassan cancel the meeting?"], "BM", ["He had to see a client.", "At two thirty.", "In the large meeting room."],
      "“Why” hỏi lý do: ông ấy phải gặp khách. Hai câu kia trả lời cho “When” và “Where”."),
    p2("câu hỏi lựa chọn", ["M", "Do you want to drive, or should I?"], "W", ["I'd be happy to.", "It's a long road.", "Yes, a hard drive."],
      "Hỏi ai lái: “I'd be happy to” nghĩa là để tôi lái cho. “Hard drive” là ổ cứng máy tính."),
    p2("câu hỏi phủ định", ["W", "Haven't you met our new accountant yet?"], "BM", ["Yes, we were introduced this morning.", "Open a bank account.", "The meeting starts at noon."],
      "“Haven't you… yet?” hỏi đã gặp chưa. “Yes” là gặp rồi, sáng nay được giới thiệu."),
    p2("lời đề nghị", ["BM", "Could you water my plants while I'm away?"], "W", ["Sure, just leave me a key.", "I'll have a glass of water.", "The plant opened in May."],
      "Nhờ tưới cây lúc đi vắng. “Sure” là nhận lời. “The plant opened in May” dùng “plant” nghĩa là nhà máy."),
    p2("trả lời gián tiếp", ["M", "What's the password for the guest network?"], "BW", ["It's written on the board over there.", "Our guests arrive at six.", "I passed him in the hallway."],
      "Không đọc mật khẩu mà chỉ chỗ xem: ghi trên bảng đằng kia. “Passed” gần âm với “password”."),
    p2("câu hỏi How far", ["W", "How far is the convention center from the hotel?"], "M", ["You can walk there in ten minutes.", "Not since last year.", "I stayed for three nights."],
      "“How far” hỏi khoảng cách, có thể trả lời bằng thời gian đi: đi bộ mười phút."),
    p2("lời gợi ý", ["BW", "Let's put the sofa next to the window."], "M", ["Won't the sun damage the color?", "So far, so good.", "I closed it already."],
      "Đáp lại lời gợi ý bằng một lo ngại: nắng làm phai màu thì sao. “So far” gần âm với “sofa”."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("trả lời gián tiếp", ["M", "Has the committee chosen a winner?"], "W", ["They're meeting again on Thursday.", "It's cold this winter.", "I chose the soup."],
      "Thứ Năm họ còn họp nữa, tức là chưa chọn xong. “Winter” gần âm với “winner”."),
    p2("câu kể", ["BW", "The copier on this floor is making a strange noise."], "BM", ["A technician is on her way.", "Two copies, please.", "Turn the music down."],
      "Báo máy phô tô kêu lạ, người nam cho biết thợ đang tới. “On her way” là đang trên đường."),
    p2("câu hỏi Which", ["W", "Which supplier gave us the lowest price?"], "M", ["I'm still comparing the offers.", "The shelves are too low.", "It was a nice surprise."],
      "Chưa biết bên nào rẻ nhất vì còn đang so sánh. Trả lời gián tiếp kiểu này rất hay gặp."),
    p2("câu hỏi đuôi", ["BM", "You're not leaving before the presentation, are you?"], "W", ["I wouldn't miss it.", "A gift for the presenter.", "It's on your left."],
      "“I wouldn't miss it” nghĩa là nhất định sẽ ở lại xem. “Left” và “presenter” chỉ lặp âm."),
    p2("câu hỏi có không", ["W", "Did you hear that the Denver office is closing?"], "BM", ["When was that announced?", "It's closer than you think.", "Yes, I can hear you."],
      "Người nam ngạc nhiên nên hỏi lại: thông báo lúc nào vậy? “I can hear you” là nghe thấy tiếng, khác nghĩa."),
    p2("lời đề nghị", ["M", "Do you mind if I open the window a little?"], "BW", ["Please do, it's warm in here.", "He has a brilliant mind.", "It opens at nine."],
      "“Do you mind if…?” hỏi có phiền không. “Please do” là cứ mở đi."),
    p2("câu hỏi How", ["BW", "How are we going to finish this order by Friday?"], "M", ["I've asked two people to work overtime.", "In alphabetical order.", "It was finished in 2010."],
      "“How” hỏi bằng cách nào: đã nhờ hai người làm thêm giờ. Trong “in alphabetical order”, “order” là thứ tự."),
  ]),

  unit(S, "p3", 1, "A2", "mua-sam", questions([
    ["Nơi nói chuyện", "Where does the conversation most likely take place?", ["At a flower shop", "At a hospital", "At a bakery", "At a farm"], "Có “roses”, “bunch” (bó), “card”: họ đang ở tiệm hoa."],
    ["Chi tiết", "Who are the flowers for?", ["The man's mother", "The man's wife", "The man's teacher", "The man's boss"], "“It's my mother's seventieth birthday”: hoa tặng mẹ."],
    ["Việc sắp làm", "What will the man do next?", ["Write a card", "Pay online", "Choose a cake", "Call his sister"], "Người nữ đưa thiệp và bút: “You can write it while I wrap these”. Ông nhận lời."],
  ], { audio: [
    ["W", "Good morning. Can I help you find something?"], ["M", "Yes, I'd like a bunch of flowers. It's my mother's seventieth birthday."],
    ["W", "How lovely. These yellow roses came in this morning. Would you like a card, too? You can write it while I wrap these."], ["M", "Yes, please. Do you have a pen I could use?"],
  ] })),
  unit(S, "p3", 2, "A2", "suc-khoe", questions([
    ["Nơi nói chuyện", "Where are the speakers?", ["At a fitness center", "At a swimwear store", "At a doctor's office", "At a language school"], "“Yoga class”, “mats and towels”: phòng tập thể dục."],
    ["Chi tiết", "When is the next beginner class?", ["Tonight", "Tomorrow", "On Saturday", "Next month"], "“The next class for beginners is tonight at seven.”"],
    ["Chi tiết", "What should the woman bring?", ["Some water", "A mat", "A towel", "A photograph"], "Thảm và khăn có sẵn, chỉ cần mang nước: “Just bring some water”."],
  ], { audio: [
    ["BW", "Hi, I'd like to try a yoga class, but I've never done yoga before."], ["BM", "That's fine. The next class for beginners is tonight at seven, and your first one is free."],
    ["BW", "Great. Do I need to buy a mat?"], ["BM", "No, we have mats and towels here. Just bring some water, and wear something comfortable."],
  ] })),
  unit(S, "p3", 3, "B1", "cong-nghe", questions([
    ["Ý chính", "What are the speakers discussing?", ["A problem with a projector", "A new telephone system", "A computer sale", "A broken window"], "“The projector won't turn on”: máy chiếu không lên."],
    ["Chi tiết", "What does the man suggest?", ["Using a different room", "Buying a new cable", "Canceling the training", "Calling the manufacturer"], "“Room 12 is free”: ông đề nghị đổi sang phòng khác."],
    ["Việc sắp làm", "What will the woman most likely do next?", ["Put a note on a door", "Turn off the lights", "Send a bill", "Move a table"], "Bà nói “I'll leave a note on the door” để người tới sau biết phòng mới."],
  ], { audio: [
    ["W", "Omar, the projector won't turn on, and the training starts in fifteen minutes."], ["M", "Did you check the cable? It gets loose sometimes."],
    ["W", "I did. I even tried another plug."], ["M", "Then let's not waste time. Room 12 is free all morning, and the screen in there works fine."],
    ["W", "OK. I'll leave a note on the door so that nobody gets lost."],
  ] })),
  unit(S, "p3", 4, "B1", "du-lich", questions([
    ["Vai người nói", "Who most likely is the woman?", ["A car rental agent", "A police officer", "A mechanic", "A bus driver"], "Bà đưa chìa khóa xe, hỏi mấy ngày thì trả: nhân viên cho thuê xe."],
    ["Chi tiết", "What change does the man ask for?", ["A larger car", "A lower price", "A later flight", "A different driver"], "Đi thêm hai người nên ông hỏi “something with more space”."],
    ["Chi tiết", "What does the woman remind the man to do?", ["Fill the tank", "Wash the car", "Call his friends", "Park near the airport"], "“Please bring it back with a full tank”: đổ đầy xăng trước khi trả."],
  ], { audio: [
    ["W", "Here is your booking, Mr. Alvarez: a small car for three days."], ["M", "Actually, two friends are joining me, and we have a lot of bags. Do you have something with more space?"],
    ["W", "Let me look. Yes, there's a family car for fifteen dollars more a day."], ["M", "Perfect, I'll take it."],
    ["W", "Here are the keys. Please bring it back with a full tank, or we'll have to charge you for the gas."],
  ] })),
  unit(S, "p3", 5, "B1", "cong-viec", questions([
    ["Ý chính", "Why does the woman thank the man?", ["He covered her shift", "He found her phone", "He drove her home", "He fixed her computer"], "“Thanks for taking my shift on Sunday”: làm ca thay cho bà."],
    ["Chi tiết", "What did the woman do on Sunday?", ["She went to a wedding", "She visited a museum", "She moved to a new house", "She took an exam"], "“My cousin's wedding was beautiful.”"],
    ["Chi tiết", "What does the man ask the woman to do?", ["Work on the twentieth", "Show him some photos", "Speak to the manager", "Train a new waiter"], "Ông có buổi hòa nhạc ngày hai mươi nên hỏi bà làm thay: “Could you work for me on the twentieth?”"],
  ], { audio: [
    ["W", "Thanks for taking my shift on Sunday, Ben. My cousin's wedding was beautiful."], ["M", "You're welcome. It was a quiet day, so I didn't mind."],
    ["W", "Well, I owe you one. Just tell me when you need a day off."], ["M", "Funny you should say that. I have concert tickets for the twentieth. Could you work for me on the twentieth?"],
    ["W", "Let me check my calendar. Yes, that's fine."],
  ] })),
  unit(S, "p3", 6, "B1", "doi-song", questions([
    ["Mục đích gọi", "Why is the man calling?", ["To ask about an apartment", "To order some furniture", "To report a lost cat", "To sell his house"], "“I'm calling about the two-bedroom apartment on Lake Street.”"],
    ["Chi tiết", "What does the man like about the apartment?", ["It is near his office", "It has a garden", "It is on the top floor", "It has new windows"], "“I work two streets away”: gần chỗ làm."],
    ["Hàm ý", "Why does the woman say, “I've had eleven calls today”?", ["To suggest that the man should hurry", "To explain why she is tired", "To say that her phone is broken", "To ask the man to call back later"], "Nhiều người hỏi thì căn hộ dễ hết. Bà nói vậy để giục ông tới xem sớm."],
  ], { audio: [
    ["M", "Hello, I'm calling about the two-bedroom apartment on Lake Street. Is it still available?"], ["BW", "It is. The rent is nine hundred a month, and pets are allowed."],
    ["M", "That sounds good. I work two streets away, so I could walk to the office. May I come and see it next week?"], ["BW", "You may, but I've had eleven calls today."],
    ["M", "Oh, I see. Then how about this evening?"],
  ] })),
  unit(S, "p3", 7, "B1", "mua-sam", questions([
    ["Vấn đề", "What is the woman's problem?", ["She does not have a receipt", "She bought the wrong size", "Her card was not accepted", "Her package is late"], "“It was a present, so I don't have a receipt”: đồ được tặng nên không có hóa đơn."],
    ["Chi tiết", "What is wrong with the coffee maker?", ["It leaks water", "It is too loud", "It makes cold coffee", "It has no lid"], "“Water comes out of the bottom”: nước rỉ ra dưới đáy."],
    ["Chi tiết", "What does the man offer to do?", ["Exchange the item", "Give the woman cash", "Repair the item", "Call the woman's friend"], "Không có hóa đơn thì không hoàn tiền, nhưng “I can give you a new one”."],
  ], { audio: [
    ["W", "Hello. My friend bought this coffee maker here, but water comes out of the bottom every time I use it."], ["BM", "I'm sorry to hear that. Do you have the receipt?"],
    ["W", "No, it was a present, so I don't have a receipt. It's still in the original box, though."], ["BM", "We can't return the money without one. But I can see it's our brand, so I can give you a new one right now."],
    ["W", "That's all I need. Thank you so much."],
  ] })),
  unit(S, "p3", 8, "B1", "cong-viec", questions([
    ["Nơi làm việc", "Where do the speakers most likely work?", ["At a newspaper", "At a restaurant", "At a law firm", "At a camera store"], "“The front page”, “the article”, “we print in an hour”: tòa soạn báo."],
    ["Vấn đề", "What is the problem?", ["A photograph is not clear enough", "An article is too long", "A reporter is ill", "A printer is out of paper"], "“It looks terrible when it's this large”: phóng to thì ảnh bị mờ."],
    ["Chi tiết", "How much time do the speakers have?", ["One hour", "Two hours", "Half an hour", "One day"], "“We print in an hour.”"],
  ], { audio: [
    ["BW", "Leo, have you seen the front page? The photo of the mayor isn't sharp. It looks terrible when it's this large."], ["M", "You're right. It was taken on someone's phone. Could we make it smaller?"],
    ["BW", "Then we'd have a big empty space next to the article."], ["M", "Dana was at the event, too, with a real camera. I'll ask her for a better one."],
    ["BW", "Please do it now. We print in an hour."],
  ] })),
  unit(S, "p3", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers mainly discussing?", ["Where to open a new branch", "How to train new staff", "When to launch a website", "Whether to raise prices"], "Họ so hai địa điểm cho cửa hàng thứ hai: trung tâm và gần trường đại học."],
    ["Chi tiết", "What concern does the woman have about the downtown location?", ["The rent is high", "The street is noisy", "The building is old", "The space is too large"], "“The rent is almost double.”"],
    ["Chi tiết", "What does the second man point out about the university area?", ["It is empty in the summer", "It has no parking", "It is hard to reach by bus", "It already has three bookstores"], "“From June to August the students are gone”: mùa hè vắng khách."],
  ], { audio: [
    ["W", "So, we have two choices for our second bookstore: downtown, or next to the university."], ["M", "Downtown gets more people walking by. I'd go with that."],
    ["W", "It does, but the rent is almost double. The university space is cheaper, and students buy books."], ["BM", "Only for nine months of the year. From June to August the students are gone, and that's our busiest season."],
    ["W", "Good point. Let me ask the downtown owner if he'd accept a longer contract at a lower rent."],
  ] })),
  unit(S, "p3", 10, "B2", "cong-nghe", questions([
    ["Ý chính", "What did the company recently do?", ["It introduced a new booking system", "It moved to another building", "It hired a new director", "It closed its call center"], "“Since we switched to the new booking system”: vừa đổi hệ thống đặt chỗ."],
    ["Vấn đề", "What do older customers find difficult?", ["Creating an account", "Reading the menu", "Finding the office", "Understanding the prices"], "“They get stuck when they have to create an account.”"],
    ["Việc sắp làm", "What will the man most likely do?", ["Add a telephone number to a page", "Send letters to customers", "Lower the price of a service", "Return to the old system"], "Người nữ muốn trang đó ghi số điện thoại để khách gọi, ông đáp “I can add that before lunch”."],
  ], { audio: [
    ["BW", "Since we switched to the new booking system, the number of online bookings has gone up by a third."], ["M", "That's great news. Any complaints?"],
    ["BW", "Mostly from older customers. They can choose a date easily enough, but they get stuck when they have to create an account."], ["M", "We could let people book without one, but that would take the developers a few weeks."],
    ["BW", "Let's plan that. In the meantime, can we show our phone number on that page, so they can call for help?"], ["M", "Of course. I can add that before lunch."],
  ] })),
  unit(S, "p3", 11, "B2", "cong-viec", questions([
    ["Người nói", "Who most likely is the man?", ["A building inspector", "A real estate agent", "A chef", "A delivery driver"], "Ông kiểm tra an toàn của nhà bếp, nói tới quy định và báo cáo: thanh tra."],
    ["Vấn đề", "What problem does the man find?", ["An exit is blocked", "A fire alarm is missing", "The kitchen is dirty", "The lights do not work"], "“There are boxes in front of the back door, and that's an emergency exit”: lối thoát hiểm bị chặn."],
    ["Hàm ý", "What does the woman mean when she says, “Give me ten minutes”?", ["She will fix the problem immediately", "She wants the man to wait outside", "She needs time to cook", "She is about to finish her shift"], "Bà xin mười phút để dọn mấy cái thùng, tức là làm ngay bây giờ."],
  ], { audio: [
    ["M", "Thank you for showing me around, Ms. Costa. The kitchen is very clean, and all the fire alarms work."], ["W", "I'm glad to hear it. So, did we pass?"],
    ["M", "Not quite. There are boxes in front of the back door, and that's an emergency exit. It has to be clear at all times."], ["W", "Oh, those came this morning. Give me ten minutes."],
    ["M", "All right. I'll finish writing my report in the meantime. If the door is clear when I'm done, I won't need to come back."],
  ] })),
  unit(S, "p3", 12, "B2", "du-lich", questions([
    ["Ý chính", "What are the speakers planning?", ["A business trip", "A family vacation", "A company picnic", "A film festival"], "Họ xếp lịch gặp khách ở Madrid và Lisbon: chuyến công tác."],
    ["Chi tiết", "Why does the woman prefer the train?", ["She can work during the journey", "It is faster than flying", "She is afraid of flying", "It is the cheapest choice"], "“I can prepare my slides on the way”: ngồi tàu thì làm việc được. Chính bà nhận là đi tàu lâu hơn."],
    ["Việc sắp làm", "What does the man say he will do?", ["Change a hotel reservation", "Contact the clients in Madrid", "Prepare the slides", "Ask for a refund"], "Đi tàu nên tới tối thứ Ba, ông sẽ “move the hotel in Lisbon to Tuesday”."],
  ], { audio: [
    ["BM", "I've looked at flights for your trip. You could leave Madrid on Wednesday morning and be in Lisbon by ten."], ["W", "Is there a train? I know it takes longer, but I can prepare my slides on the way."],
    ["BM", "There's one on Tuesday afternoon, right after your last meeting. It gets in late in the evening."], ["W", "That's perfect. Then I won't have to get up early on Wednesday."],
    ["BM", "In that case, I'll move the hotel in Lisbon to Tuesday. It's booked from Wednesday at the moment."],
  ] })),
  unit(S, "p3", 13, "B2", "cong-viec", questions([
    ["Ý chính", "What does the man want to change?", ["The way customers give opinions", "The color of a package", "The hours of a call center", "The name of a product"], "Ông muốn bỏ bản khảo sát dài hai mươi câu: đổi cách lấy ý kiến khách."],
    ["Chi tiết", "What does the man say about the current survey?", ["Few people complete it", "It costs too much", "It is only in English", "It was written last month"], "“Only four percent of people get to the end”: rất ít người làm hết."],
    ["Chi tiết", "What does the woman want to do first?", ["Test an idea with a small group", "Hire a survey company", "Speak to the president", "Offer customers a gift"], "“Let's try it with a hundred customers before we change anything.”"],
  ], { audio: [
    ["M", "Do you have a minute? I'd like to talk about our customer survey. It has twenty questions, and only four percent of people get to the end."], ["BW", "I know, but every department wants its own questions in there."],
    ["M", "What if we asked just one question, right after the purchase? Something like, what almost stopped you from buying today?"], ["BW", "That's a clever question. We'd learn a lot from the answers. But the other departments may not like it."],
    ["M", "We could show them what we find out."], ["BW", "All right. Let's try it with a hundred customers before we change anything."],
  ] })),

  unit(S, "p4", 1, "A2", "mua-sam", questions([
    ["Nơi thông báo", "Where is the announcement being made?", ["In a supermarket", "In a movie theater", "On a bus", "In a school"], "“Shoppers”, “fruit and vegetable section”, “checkout”: siêu thị."],
    ["Chi tiết", "What can shoppers get for free?", ["A taste of cheese", "A shopping bag", "A cup of coffee", "A loaf of bread"], "“Come and taste three new cheeses for free.”"],
    ["Chi tiết", "What time will the store close today?", ["At 6:00", "At 5:00", "At 8:00", "At 9:00"], "Hôm nay đóng sớm: “we close at six today, not at nine”."],
  ], { audio: [["W", "Good afternoon, shoppers. Strawberries are half price today in our fruit and vegetable section. And don't miss the cheese counter at the back of the store, where you can come and taste three new cheeses for free. Please remember that we close at six today, not at nine, because of the holiday. If you have fewer than ten items, you can use the fast checkout next to the exit. Thank you for shopping with us."]] })),
  unit(S, "p4", 2, "A2", "du-lich", questions([
    ["Người nói", "Who most likely is the speaker?", ["A tour guide", "A bus mechanic", "A hotel guest", "A history teacher"], "Người nói dẫn đoàn đi tham quan, dặn giờ quay lại xe: hướng dẫn viên."],
    ["Chi tiết", "How long will the group stay at the castle?", ["Two hours", "One hour", "Half an hour", "All afternoon"], "“We have two hours here.”"],
    ["Chi tiết", "What does the speaker say about lunch?", ["It is included in the price", "It will be on the bus", "It starts at noon", "It is not very good"], "“Lunch is included in your ticket.”"],
  ], { audio: [["BM", "All right, everyone, here we are at Dunmore Castle. We have two hours here. You can climb the tower for a wonderful view of the sea, but be careful, because the steps are wet. After that, we'll drive to the village of Ross for lunch. Lunch is included in your ticket, so you don't need to pay. Please be back at the bus at one o'clock. If you get lost, look for my red umbrella."]] })),
  unit(S, "p4", 3, "B1", "suc-khoe", questions([
    ["Mục đích", "Why is the speaker calling?", ["To change an appointment", "To give test results", "To offer a job", "To ask for directions"], "Bác sĩ bận việc gấp, “we need to move your eye exam”: đổi lịch hẹn."],
    ["Chi tiết", "What should Mr. Bell do if the new time is not good?", ["Call before noon", "Send an e-mail", "Come early", "See another doctor"], "“If that doesn't work for you, please call us before noon tomorrow.”"],
    ["Chi tiết", "Why should Mr. Bell avoid driving after the visit?", ["He may not see clearly", "The parking lot is closed", "He will be very tired", "The roads will be icy"], "Thuốc nhỏ mắt làm mờ mắt vài giờ: “everything will look a little cloudy”."],
  ], { audio: [["BW", "Hello, this is a message for Mr. Thomas Bell. This is Rita from Clearview Eye Clinic. Dr. Yoon has to be at the hospital on Monday, so we need to move your eye exam. We have an opening on Wednesday at two fifteen. If that doesn't work for you, please call us before noon tomorrow. Also, the doctor will put drops in your eyes, and everything will look a little cloudy for a few hours. So please don't drive yourself home. Thank you."]] })),
  unit(S, "p4", 4, "B1", "doi-song", questions([
    ["Chủ đề", "What is the report mainly about?", ["Traffic conditions", "A new shopping mall", "A bicycle race", "Airport delays"], "Bản tin nói đường nào kẹt, đi lối nào: tình hình giao thông."],
    ["Chi tiết", "What caused the problem on Highway 9?", ["A truck lost its load", "A bridge was closed", "There was heavy snow", "A traffic light was broken"], "Xe tải làm rơi hàng ra đường: “a truck dropped hundreds of oranges across two lanes”."],
    ["Chi tiết", "What are drivers advised to do?", ["Take Forest Avenue", "Wait until evening", "Use the airport road", "Travel by train"], "“Take Forest Avenue instead.”"],
  ], { audio: [["M", "It's seven forty, and this is Jack Mills with your morning traffic. If you're heading into the city on Highway 9, I have bad news and some rather strange news. A truck dropped hundreds of oranges across two lanes near exit fourteen. Nobody was hurt, but cleaning up will take at least another hour. Cars are hardly moving, so take Forest Avenue instead. The bridge and the airport road are both clear. I'll be back with more in fifteen minutes."]] })),
  unit(S, "p4", 5, "B1", "cong-viec", questions([
    ["Mục đích", "What is the purpose of the talk?", ["To explain how to use a machine", "To introduce a new manager", "To sell some office furniture", "To announce a sale"], "Người nói chỉ cách dùng máy pha cà phê mới của văn phòng."],
    ["Chi tiết", "What must be done every evening?", ["The machine must be cleaned", "The beans must be replaced", "The kitchen must be locked", "The cups must be counted"], "“The last person to leave in the evening should press the cleaning button.”"],
    ["Hàm ý", "What does the speaker mean when she says, “I learned that the hard way”?", ["She made the mistake herself", "She attended a difficult course", "She read a long book of instructions", "She does not like the new machine"], "Cô từng quên đặt cốc và cà phê chảy tràn ra bàn. “Learn something the hard way” là bị rồi mới nhớ."],
  ], { audio: [["W", "OK, everyone, this is our new coffee machine, and it's easier than it looks. First, put your cup under the tap. Don't forget the cup. I learned that the hard way, and we had coffee all over the counter. Next, choose your drink on the screen and press start. That's all. There's just one rule: the last person to leave in the evening should press the cleaning button. It takes two minutes, and if nobody does it, the machine won't work the next morning."]] })),
  unit(S, "p4", 6, "B1", "cong-nghe", questions([
    ["Ý chính", "What is being advertised?", ["A language application", "A pair of headphones", "A travel agency", "A radio station"], "“Learn Spanish in ten minutes a day” trên điện thoại: ứng dụng học ngoại ngữ."],
    ["Chi tiết", "What does the speaker say is special about the product?", ["The lessons are based on real conversations", "It was made by teachers", "It works only on tablets", "It has the most users"], "“Every lesson comes from a real conversation, recorded on the street.”"],
    ["Chi tiết", "How can listeners get one month for free?", ["By entering a code", "By calling a number", "By visiting a store", "By inviting a friend"], "“Just enter the code RADIO.”"],
  ], { audio: [["BM", "You studied Spanish at school, but when the waiter in Madrid asked you a question, you just smiled and pointed at the menu. Sound familiar? With Hola Daily, you learn Spanish in ten minutes a day, on your phone, wherever you are. There are no lists of rules. Every lesson comes from a real conversation, recorded on the street. Try it today. Just enter the code RADIO, and your first month is free. Hola Daily: next time, answer the waiter."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Store managers", "New customers", "Fashion students", "Truck drivers"], "Người nói nhắc “your stores”, “your staff”: nói với các quản lý cửa hàng."],
    ["Vấn đề", "According to the speaker, what do customers dislike?", ["Waiting to pay", "The store's music", "The quality of the clothes", "The prices online"], "“They love the clothes, but they hate the lines at the register.”"],
    ["Chi tiết", "What will the listeners receive next week?", ["Mobile payment devices", "New uniforms", "A list of customers", "Free samples"], "Mỗi cửa hàng nhận bốn máy cầm tay để tính tiền ngay tại chỗ: “four small devices”."],
  ], { audio: [["BW", "Good morning, and thank you for coming in from all twelve locations. I've been reading what customers say about us, and one thing is clear. They love the clothes, but they hate the lines at the register. On a Saturday, some of them wait fifteen minutes, and others simply put the clothes down and leave. So, next week, each of your stores will get four small devices that let your staff take a payment anywhere in the shop. Please choose two people to come to a short training session on Monday, and they can teach the others."]] })),
  unit(S, "p4", 8, "B2", "doi-song", questions([
    ["Người nói", "What is the speaker's job?", ["She is an author", "She is a chef", "She is a doctor", "She is a journalist"], "Bà nói về cuốn sách mới của mình và sẽ ký tặng: nhà văn."],
    ["Chi tiết", "Where did the speaker get the idea for her book?", ["From some old letters", "From a television show", "From a trip to Asia", "From a friend's dream"], "“I found a box of letters under the floor.”"],
    ["Việc sắp làm", "What will the speaker do next?", ["Read from her book", "Sign copies of her book", "Answer questions", "Show a film"], "“Let me read you the first page.” Hỏi đáp và ký sách đều để sau."],
  ], { audio: [["W", "Thank you, and good evening. It's wonderful to see a full bookstore on a rainy Tuesday. People often ask me where the idea for this novel came from, and for once I have a good answer. Six years ago, my husband and I bought an old house, and when we were fixing the kitchen, I found a box of letters under the floor. They were written by a young nurse in 1919, and she never sent them. I still don't know why. This book is my guess. Let me read you the first page. After that, I'll take your questions, and I'm happy to sign copies at the end."]] })),
  unit(S, "p4", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the speaker mainly talking about?", ["The results of a trial", "The history of a company", "A plan to hire more staff", "A competitor's product"], "Ông báo kết quả ba tháng thử giao hàng bằng xe đạp điện: “the trial”."],
    ["Chi tiết", "What advantage of the bicycles surprised the speaker?", ["They were faster than the vans", "They were cheaper to buy", "They could carry more", "They worked well in the rain"], "“What I didn't expect is that they were also quicker”: nhanh hơn xe tải vì không kẹt đường."],
    ["Chi tiết", "What does the speaker ask the listeners to consider?", ["Using bicycles in more cities", "Buying larger vans", "Ending the project", "Raising delivery fees"], "“I'd like you to think about whether we should do the same in Leeds and Bristol.”"],
  ], { audio: [["M", "As you know, we replaced five of our delivery vans in York with electric bicycles in March. The trial ended last week, and I have the numbers here. We expected lower costs, and we got them: we spent forty percent less on fuel and parking. What I didn't expect is that they were also quicker. In the city center, a bicycle made nine more stops a day than a van, because it never sits in traffic. There is one limit. Anything over thirty kilos still needs a van. Before our next meeting, I'd like you to think about whether we should do the same in Leeds and Bristol."]] })),
  unit(S, "p4", 10, "B2", "mua-sam", questions([
    ["Mục đích", "What is the purpose of the message?", ["To respond to a complaint", "To advertise a sale", "To confirm a payment", "To ask for a review"], "Người nói xin lỗi vì cái bàn giao thiếu ốc vít: trả lời lời phàn nàn của khách."],
    ["Chi tiết", "What has the speaker already done?", ["Sent the missing parts", "Returned the money", "Ordered a new table", "Visited the customer's home"], "“I put a full set in the mail this morning”: đã gửi bộ ốc vít."],
    ["Hàm ý", "Why does the speaker mention his own phone number?", ["So the customer can avoid waiting", "So the customer can offer him a job", "Because the office has moved", "Because the website is not working"], "Khách từng phải chờ máy bốn mươi phút, nên ông cho số riêng để khỏi chờ nữa."],
  ], { audio: [["BM", "Hello, Mrs. Whitfield. This is Colin Marsh, the customer service manager at Oak and Pine. I read your e-mail about the dining table, and I'm truly sorry. A table without screws is not much of a table. I put a full set in the mail this morning, and you should have it by Thursday. You also wrote that you waited forty minutes on our phone line, which isn't acceptable. So here is my own number: 555-0186. If anything else is missing, please call me directly. And of course, we'll return the delivery fee."]] })),
];
