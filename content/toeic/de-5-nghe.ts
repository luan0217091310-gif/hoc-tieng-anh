import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-5";

export const de5Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "doi-song", [
    p1("tuong-kinh", "BW", ["A person is walking past some large pictures.", "A person is hanging a picture on a wall.", "Some windows are being washed.", "Two people are shaking hands."],
      "Một người đeo ba lô đi ngang hai bức chân dung lớn sau tường kính: “walking past some large pictures”. Tranh đã treo sẵn, không ai đang treo."),
    p1("buoi-nhac", "M", ["Some people in the crowd have raised their hands.", "The audience is seated at round tables.", "A singer is signing some posters.", "The seats in the hall are all empty."],
      "Nhìn từ sau lưng đám đông, vài người giơ tay: “have raised their hands”. Mọi người đều đứng, không có bàn ghế."),
    p1("nguoi-ban-hang", "W", ["A man is sitting behind some baskets.", "A man is weighing some vegetables.", "A man is taking off his cap.", "Some baskets are being loaded onto a truck."],
      "Người đàn ông đội mũ ngồi sau các rổ hàng: “sitting behind some baskets”. Mũ vẫn trên đầu, ông không cân gì cả."),
    p1("trai-cay-cat", "BM", ["Some fruit has been cut in half.", "Some fruit is being put into a bag.", "A bowl of soup is on the table.", "Vegetables are growing in a garden."],
      "Cam, bưởi, lựu bổ đôi, thấy cả ruột bên trong: “has been cut in half”. Không có người, không có túi."),
    p1("keo-dan", "W", ["A musician is performing outdoors.", "A musician is putting away an instrument.", "Some people are dancing in the street.", "An umbrella is being closed."],
      "Một người đứng ngoài phố kéo vĩ cầm: “performing outdoors”. Phía sau có mấy cây dù, nhưng dù đang mở và không ai đụng tới."),
    p1("gian-hang-do-kho", "M", ["Some decorations are hanging in front of a shop.", "Customers are lining up to pay.", "A shelf is being taken down.", "Some flowers are being watered."],
      "Nhiều chùm ớt, tỏi kết thành dây treo trước quầy: “hanging in front of a shop”. Trong ảnh không có khách."),
  ]),

  unit(S, "p2", 1, "A2", "mua-sam", [
    p2("câu hỏi How much", ["W", "How much are these gloves?"], "M", ["Twelve dollars a pair.", "They're made of wool.", "Two sizes larger."],
      "“How much” hỏi giá: mười hai đô một đôi. Hai câu kia nói chất liệu và cỡ."),
    p2("câu hỏi Where", ["BM", "Where's the nearest cash machine?"], "BW", ["Next to the post office.", "I paid in cash.", "The machine is broken again."],
      "“Where” hỏi chỗ rút tiền: cạnh bưu điện. “Cash” và “machine” lặp lại để gây nhầm."),
    p2("câu hỏi When", ["W", "When is the payment due?"], "BM", ["At the end of the month.", "Four hundred euros.", "By credit card."],
      "“Due” là tới hạn. Hỏi lúc nào nên đáp cuối tháng; hai câu kia nói số tiền và cách trả."),
    p2("câu hỏi Who", ["M", "Who's organizing the summer party?"], "W", ["Someone from marketing.", "It was a lot of fun.", "In the garden."],
      "“Who” hỏi người tổ chức: ai đó bên phòng tiếp thị. Hai câu kia nói nơi chốn và cảm nhận."),
    p2("câu hỏi có không", ["BW", "Do you have this shirt in blue?"], "M", ["Only in a small size.", "I feel great, thanks.", "It's a short skirt."],
      "Có màu xanh nhưng chỉ còn cỡ nhỏ. “Blue” còn nghĩa là buồn, nên “I feel great” là bẫy; “skirt” gần âm với “shirt”."),
    p2("câu hỏi What", ["M", "What color should we paint the store?"], "BW", ["How about light green?", "It's a nice painting.", "The store closes at nine."],
      "Hỏi sơn màu gì, người nữ gợi ý xanh lá nhạt. Trả lời bằng một câu gợi ý là chuyện thường."),
    p2("câu hỏi How many", ["W", "How many tickets have we sold so far?"], "BM", ["About three hundred.", "At the main entrance.", "It isn't far from here."],
      "“So far” là tới giờ. “Isn't far” lấy lại chữ “far” với nghĩa xa."),
    p2("lời đề nghị", ["BM", "Would you like a bag for that?"], "W", ["No, I have my own.", "It's on sale.", "Yes, I like it here."],
      "Người bán hỏi có cần túi không, khách bảo có túi riêng rồi."),
    p2("câu hỏi Why", ["M", "Why is the bank closed today?"], "BW", ["It's a national holiday.", "Close to the river.", "I'd like to open an account."],
      "Hỏi lý do đóng cửa: ngày lễ. “Close to” là gần, khác với “closed”."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu kể", ["BW", "I think there's a mistake on my bill."], "M", ["Let me have a look at it.", "My name is Bill.", "It's a miss, not a hit."],
      "Khách báo hóa đơn sai, người nam xin xem lại. “Bill” còn là tên người, dùng làm bẫy."),
    p2("câu hỏi đuôi", ["M", "You haven't signed the contract yet, have you?"], "W", ["My lawyer's still reading it.", "Yes, I've met him.", "It's a sign of spring."],
      "Luật sư còn đang đọc, tức là chưa ký. Trong “a sign of spring”, “sign” là dấu hiệu."),
    p2("câu hỏi lựa chọn", ["W", "Do you want to pay now or when you check out?"], "BM", ["I'd rather do it now.", "Check the list again.", "Yes, that's right."],
      "Hỏi chọn trả bây giờ hay lúc trả phòng. “I'd rather” là tôi thích… hơn. Không đáp “Yes” được."),
    p2("câu hỏi phủ định", ["BM", "Isn't the discount supposed to end tonight?"], "BW", ["They've added another week.", "The end of the street.", "I counted them twice."],
      "Khuyến mãi được kéo dài thêm một tuần, nên không kết thúc tối nay. “Counted” gần âm với “discount”."),
    p2("lời gợi ý", ["W", "Why don't we hold the event in the park?"], "M", ["What if it rains?", "Because it was too dark.", "Hold the door, please."],
      "“Why don't we…?” là rủ làm gì. Người nam lo trời mưa. “Because” là bẫy vì đây không phải câu hỏi lý do."),
    p2("trả lời gián tiếp", ["BW", "How did the new shop do in its first month?"], "BM", ["We had to order more stock.", "On the first floor.", "I'll do it tomorrow."],
      "Phải nhập thêm hàng, tức là bán rất chạy. Câu đáp không nói thẳng “good”."),
    p2("lời đề nghị", ["M", "Can you count the money before we close?"], "W", ["Sure, once the last customer leaves.", "It's close to midnight.", "You can count on me to be there early."],
      "Cô nhận lời, đợi khách cuối về rồi đếm. “Count on” là tin cậy vào ai, nghĩa khác hẳn."),
    p2("câu hỏi Which", ["BM", "Which account did you send the money to?"], "BW", ["The one ending in forty-two.", "About nine hundred pounds.", "On my way to the bank."],
      "Hỏi tài khoản nào: cái có số cuối bốn mươi hai. Hai câu kia nói số tiền và lúc nào."),
    p2("câu hỏi có không", ["W", "Have the speakers for the concert arrived?"], "M", ["They're being set up right now.", "He speaks very softly.", "The concert was wonderful."],
      "“Speakers” ở đây là loa, đang được lắp. “He speaks very softly” đi theo nghĩa người nói."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("câu kể", ["BM", "This card reader keeps refusing my card."], "W", ["It's been doing that all morning.", "I'm an early reader.", "Refuse goes in the green bin."],
      "Người nữ cho biết máy lỗi cả buổi sáng, không phải tại thẻ. Trong “refuse goes in the green bin”, “refuse” là rác."),
    p2("trả lời gián tiếp", ["BW", "Can we afford to hire a band this year?"], "M", ["Have you seen the budget?", "It's higher than that.", "A rubber band will do."],
      "Hỏi ngược “đã xem ngân sách chưa” là cách nói khó lắm. “Rubber band” là dây thun."),
    p2("câu hỏi đuôi", ["W", "Interest rates went up again, didn't they?"], "BM", ["By a quarter of a percent.", "Yes, it's very interesting.", "They went by bus."],
      "Lãi suất tăng một phần tư phần trăm. “Interesting” chỉ cùng gốc chữ, nghĩa khác."),
    p2("câu hỏi How", ["M", "How will guests find the entrance in the dark?"], "BW", ["We're putting lanterns along the path.", "By the end of the evening.", "It's a dark blue door."],
      "Hỏi khách tìm lối vào bằng cách nào: có đèn lồng dọc lối đi."),
    p2("câu hỏi có không", ["BM", "Did the auditors find anything?"], "W", ["They only started yesterday.", "The audience loved it.", "I found my keys."],
      "Kiểm toán mới bắt đầu hôm qua nên chưa có kết quả. “Audience” gần âm với “auditors”."),
    p2("lời mời", ["BW", "Care to join us for the opening of the gallery?"], "M", ["I'll have to check with my wife.", "Take care on the stairs.", "It opens inward."],
      "“Care to…?” là lời mời thân mật. Người nam phải hỏi vợ đã. “Take care” là cẩn thận."),
    p2("câu hỏi Whose", ["W", "Whose idea was it to give away free umbrellas?"], "BM", ["I'd love to take credit for it.", "They're ideal for rain.", "Three hundred of them."],
      "“Take credit for” là nhận công. Ông nói vui là muốn nhận lắm, tức là không phải ý của mình."),
  ]),

  unit(S, "p3", 1, "A2", "mua-sam", questions([
    ["Nơi nói chuyện", "Where are the speakers?", ["In a shoe store", "In a bank", "In a gym", "In a hospital"], "“Do you have them in a size forty?”, “the heel”: tiệm giày."],
    ["Vấn đề", "What is wrong with the shoes?", ["They are too small", "They are too expensive", "They are the wrong color", "They are damaged"], "“They hurt my toes”: giày chật."],
    ["Việc sắp làm", "What will the man do next?", ["Look for another pair", "Call a different store", "Repair the heel", "Give a discount"], "“Let me look in the back”: ông vào kho tìm cỡ khác."],
  ], { audio: [
    ["W", "Excuse me. I love these, but they hurt my toes. Do you have them in a size forty?"], ["M", "Let me look in the back. Do you want the same color?"],
    ["W", "Black would be fine, too. It's for a job interview."], ["M", "Then you should be comfortable. Have a seat, please. I'll be right back."],
  ] })),
  unit(S, "p3", 2, "A2", "cong-viec", questions([
    ["Nơi nói chuyện", "Where does the conversation take place?", ["At a bank", "At a supermarket", "At a post office", "At a library"], "“I'd like to open an account”: ngân hàng."],
    ["Chi tiết", "What did the woman forget?", ["Her passport", "Her glasses", "Her money", "Her address"], "“I left my passport at home.”"],
    ["Chi tiết", "What time does the office close?", ["At 4:30", "At 5:30", "At 4:00", "At 3:30"], "“We're open until half past four.”"],
  ], { audio: [
    ["BW", "Good afternoon. I'd like to open an account, please."], ["BM", "Certainly. I'll need to see your passport and a letter with your address on it."],
    ["BW", "I have the letter, but I left my passport at home. I live just ten minutes away."], ["BM", "No problem. We're open until half past four today. Just come straight to my desk when you're back."],
  ] })),
  unit(S, "p3", 3, "B1", "doi-song", questions([
    ["Ý chính", "What are the speakers planning?", ["A street festival", "A wedding", "A school trip", "A house move"], "Họ bàn chỗ bán đồ ăn, sân khấu, đóng đường cho lễ hội khu phố."],
    ["Vấn đề", "What problem does the man mention?", ["There are not enough toilets", "The band has canceled", "The street is too narrow", "The food is too expensive"], "“Last year, people waited half an hour for the toilets.”"],
    ["Chi tiết", "What will the woman ask the school?", ["Whether its building can be used", "Whether children can sing", "Whether it can lend some chairs", "Whether it can print flyers"], "“I'll ask the school if they can keep their building open.”"],
  ], { audio: [
    ["W", "Only three weeks until the street festival! The city has agreed to close the road from noon to midnight."], ["M", "Great. And we have eleven food stands this time. My only worry is the toilets. Last year, people waited half an hour for the toilets."],
    ["W", "I remember. My son still talks about it. Can we rent more?"], ["M", "I tried. They're all gone because of the marathon."],
    ["W", "Then I'll ask the school if they can keep their building open. It's right on the corner."],
  ] })),
  unit(S, "p3", 4, "B1", "cong-viec", questions([
    ["Mục đích gọi", "Why does the man call the woman?", ["To ask about an unusual payment", "To offer her a loan", "To tell her about a new branch", "To invite her to an event"], "Ngân hàng gọi hỏi một khoản tiền lạ trên thẻ."],
    ["Chi tiết", "What did the woman buy?", ["A musical instrument", "A plane ticket", "A painting", "A bicycle"], "“It's a cello for my daughter”: đàn cello."],
    ["Chi tiết", "What does the man suggest?", ["Calling the bank before a big purchase", "Paying with cash", "Getting a second card", "Changing her password"], "“Next time, just give us a quick call before you buy something large.”"],
  ], { audio: [
    ["BM", "Hello, Ms. Aydin. This is Neil from Harbor Bank. We've stopped a payment of four thousand pounds from your card. Was that you?"], ["BW", "Oh! Yes, that was me. It's a cello for my daughter. I'm standing in the shop."],
    ["BM", "I see. We were worried because you usually spend about thirty pounds at a time."], ["BW", "Believe me, I'm worried, too."],
    ["BM", "I'll let it go through now. Next time, just give us a quick call before you buy something large."], ["BW", "I will. Thank you for watching."],
  ] })),
  unit(S, "p3", 5, "B1", "mua-sam", questions([
    ["Vai người nói", "Who most likely is the woman?", ["A store manager", "A customer", "A fashion model", "A window cleaner"], "Bà giao việc trang trí tủ kính và nói “our customers”: quản lý cửa hàng."],
    ["Chi tiết", "What does the man want to put in the window?", ["One red coat", "Twenty sweaters", "A Christmas tree", "A large television"], "“Just one red coat, and nothing else.”"],
    ["Hàm ý", "What does the woman mean when she says, “You have until Friday”?", ["She will let the man try his idea", "She wants the man to leave", "The store will close on Friday", "The coat must be sold soon"], "Bà nghi ngờ nhưng cho ông thử tới thứ Sáu xem sao."],
  ], { audio: [
    ["W", "Eric, have you thought about the front window? Everybody else on the street has already changed theirs."], ["M", "I have. I'd like to take everything out. Just one red coat, and nothing else."],
    ["W", "One coat? We have two hundred things to sell."], ["M", "I walked down the street and counted. Every window has at least twenty things in it, and I can't remember a single one. People would stop for ours."],
    ["W", "Or they'd think that we're closing down. Hmm. You have until Friday."], ["M", "Thank you! I'll need a ladder."],
  ] })),
  unit(S, "p3", 6, "B1", "cong-viec", questions([
    ["Chi tiết", "What did the woman lose?", ["Her ticket", "Her coat", "Her phone", "Her seat"], "“I can't find my ticket.”"],
    ["Chi tiết", "How does the man check her information?", ["He looks up her name", "He calls her friend", "He checks her bank card", "He looks at a photo"], "“Ada Brandt. Yes, here you are, row F”: ông tìm tên trong danh sách."],
    ["Việc sắp làm", "What will the woman most likely do next?", ["Leave her bag at the desk", "Buy a new ticket", "Go home", "Meet the band"], "“Large bags have to stay here at the desk”: bà gửi túi ở quầy."],
  ], { audio: [
    ["BW", "I'm so sorry. The show starts in ten minutes, and I can't find my ticket. I'm sure it was in this bag."], ["M", "Don't worry. Did you buy it online? What's your name?"],
    ["BW", "Yes, last month. Ada Brandt."], ["M", "Ada Brandt. Yes, here you are, row F. I'll print you a new one."],
    ["BW", "You've saved my evening."], ["M", "My pleasure. Just one thing. Large bags have to stay here at the desk. And I think that I can see why you couldn't find anything in there."],
  ] })),
  unit(S, "p3", 7, "B1", "cong-viec", questions([
    ["Ý chính", "What does the man want to do?", ["Borrow money for a business", "Sell his boat", "Buy a house", "Close his account"], "Ông xin vay mua thuyền mở dịch vụ chở khách: vay làm ăn."],
    ["Chi tiết", "What does the woman like about the plan?", ["The man already has customers", "The boat is very cheap", "The man has worked in a bank", "The city needs a bridge"], "“You already have bookings for June. That tells me more than any number.”"],
    ["Chi tiết", "What does the woman say is missing?", ["The cost of insurance", "A photo of the boat", "The man's signature", "A letter from the city"], "“You've forgotten the insurance.”"],
  ], { audio: [
    ["M", "So, that's my plan. I'd buy a small boat and take visitors up the river to the old monastery. There's no road, so it's the only way."], ["W", "I read it twice last night, Mr. Costa. I especially liked one page. You already have bookings for June. That tells me more than any number."],
    ["M", "The hotel put my name on a list, and people just started to call."], ["W", "There's one thing, though. You've forgotten the insurance. For a boat with passengers, that's about three thousand a year."],
    ["M", "Oh. Does that mean no?"], ["W", "It means that you need to borrow a little more. Fix that page, and come back on Thursday."],
  ] })),
  unit(S, "p3", 8, "B1", "mua-sam", questions([
    ["Vấn đề", "What problem are the speakers discussing?", ["Too few people visit on Tuesdays", "Prices have gone up", "A cook has left", "The oven is broken"], "“Every Tuesday, we have more waiters than guests.”"],
    ["Chi tiết", "What does the man suggest?", ["Letting guests choose the music", "Closing on Tuesdays", "Lowering all prices", "Advertising on the radio"], "“On Tuesdays, let people bring their own records, and we'll play them.”"],
    ["Chi tiết", "What does the woman want to know?", ["Whether the record player works", "How much a band costs", "Who will wash the dishes", "Where the guests live"], "“Does that old record player still work?”"],
  ], { audio: [
    ["BW", "It's the same every week. Every Tuesday, we have more waiters than guests."], ["BM", "I've been thinking about that. You know the old record player behind the bar?"],
    ["BW", "The one with the plant on it?"], ["BM", "Exactly. On Tuesdays, let people bring their own records, and we'll play them. Everyone over forty has a box in the cellar. And everyone under thirty thinks that it's cool."],
    ["BW", "I actually like that. It costs nothing. Does that old record player still work?"], ["BM", "Let's move the plant and find out."],
  ] })),
  unit(S, "p3", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers discussing?", ["Whether to accept only cards", "How to count money", "Where to open a branch", "When to raise prices"], "Ba người bàn có nên thôi nhận tiền mặt."],
    ["Chi tiết", "Why does the first woman support the change?", ["It would save an hour every evening", "Customers have asked for it", "The bank requires it", "Coins are heavy"], "“We'd save an hour every evening”: khỏi đếm tiền."],
    ["Chi tiết", "What concern does the man have?", ["Older customers would stop coming", "The cards might be stolen", "The Internet is slow", "The staff would earn less"], "“Mrs. Dale is ninety. She pays with coins, and she comes every single day.”"],
  ], { audio: [
    ["W", "The bakery next door has stopped taking cash. We should do the same. No counting, no trips to the bank. We'd save an hour every evening."], ["BW", "And nobody would try to break in at night."],
    ["M", "But what about people like Mrs. Dale? Mrs. Dale is ninety. She pays with coins, and she comes every single day."], ["W", "How many people still pay in cash?"],
    ["M", "About one in ten. But that one is usually over seventy, and stays for a chat."], ["BW", "Then maybe we keep one cash register instead of three. We'd save most of the time, and we wouldn't lose Mrs. Dale."],
    ["W", "That's fair. Let's try it for a month."],
  ] })),
  unit(S, "p3", 10, "B2", "cong-viec", questions([
    ["Nơi làm việc", "What most likely is the woman's job?", ["An accountant", "An artist", "A hotel manager", "A tailor"], "Bà nói về hóa đơn, thuế, bảng tính giờ: kế toán."],
    ["Vấn đề", "What mistake has the man been making?", ["He charges too little", "He pays his taxes late", "He loses his receipts", "He works without a contract"], "“You're earning less per hour than your own assistant”: tính tiền thấp quá."],
    ["Chi tiết", "What will the man do with his next customer?", ["Ask for a higher price", "Offer a discount", "Refuse the job", "Send the bill earlier"], "“The next one will hear the new price.”"],
  ], { audio: [
    ["W", "Come in, Mr. Lavelle. I've gone through your papers. The good news is that you have more work than ever."], ["BM", "And yet there's never any money left. I make chairs from morning to night."],
    ["W", "That's the bad news. I divided what you earn by the hours that you wrote down. You're earning less per hour than your own assistant."], ["BM", "That can't be right. Can it?"],
    ["W", "Your prices are from eight years ago. Wood costs twice as much now."], ["BM", "I was always afraid that people would go somewhere else."],
    ["W", "You have a waiting list of five months. I don't think they will."], ["BM", "All right. The next one will hear the new price."],
  ] })),
  unit(S, "p3", 11, "B2", "doi-song", questions([
    ["Ý chính", "What event are the speakers talking about?", ["A charity run", "A cooking contest", "A book fair", "A car show"], "“Every runner pays twenty dollars, and all of it goes to the children's hospital”: chạy gây quỹ."],
    ["Chi tiết", "What has changed since last year?", ["The number of people has doubled", "The route is shorter", "The hospital has moved", "The price has gone up"], "“Last year, we had four hundred runners. As of this morning, it's over eight hundred.”"],
    ["Chi tiết", "What does the man offer to do?", ["Bake for the runners", "Run with a camera", "Drive an ambulance", "Design a T-shirt"], "“My bakery can give you a thousand rolls.”"],
  ], { audio: [
    ["M", "How are things going for Sunday?"], ["BW", "I'm a little scared, to be honest. Last year, we had four hundred runners. As of this morning, it's over eight hundred."],
    ["M", "But that's fantastic! Every runner pays twenty dollars, and all of it goes to the children's hospital, right?"], ["BW", "Every cent. But they'll all be hungry at the finish line, and I've only ordered four hundred bananas."],
    ["M", "My bakery can give you a thousand rolls. We'd just have to start the ovens a bit earlier."], ["BW", "You'd do that? I could hug you."],
    ["M", "Just save me a number. I'm running, too."],
  ] })),
  unit(S, "p3", 12, "B2", "cong-nghe", questions([
    ["Ý chính", "What is the woman's complaint about?", ["The bank's telephone app", "A lost credit card", "A closed branch", "A high fee"], "Bà không đăng nhập được vào ứng dụng ngân hàng."],
    ["Chi tiết", "Why can't the woman log in?", ["Her face looks different", "Her phone is too old", "She has forgotten her number", "The app is being repaired"], "“You registered your face with long hair and glasses”: máy không nhận ra mặt vì bà đã đổi kiểu tóc, bỏ kính."],
    ["Chi tiết", "What does the man tell the woman to do?", ["Type in a code", "Put on a hat", "Buy a new phone", "Come to the bank"], "“Type in that code instead.”"],
  ], { audio: [
    ["W", "Hello. Your app won't let me in. It says, “Person not recognized,” and it's been saying that since yesterday."], ["M", "I'm sorry about that. May I ask you a strange question? Have you changed anything about your appearance?"],
    ["W", "Well, I cut my hair very short on Saturday. And I stopped wearing glasses last month."], ["M", "That's it, then. You registered your face with long hair and glasses."],
    ["W", "So the app doesn't like my new hair either. My sister said the same thing."], ["M", "I'm sure it looks great. I'm sending you a message with six numbers. Type in that code instead, and then you can take a new picture."],
  ] })),
  unit(S, "p3", 13, "B2", "mua-sam", questions([
    ["Vai người nói", "Who most likely are the speakers?", ["Owners of a shop", "Bank employees", "Journalists", "Travel guides"], "Họ bàn hàng nào bán chạy, có nên tiếp tục nhập: chủ cửa hàng."],
    ["Chi tiết", "What surprised the man?", ["The candles sold better than the books", "The rent went down", "The shop was full on Monday", "A customer returned everything"], "“We earn more with the candles by the door than with all the books.”"],
    ["Chi tiết", "What do the speakers decide?", ["To keep the candles in a corner", "To stop selling books", "To move to a new street", "To hire another person"], "“One corner for candles, and the rest stays as it is.”"],
  ], { audio: [
    ["M", "I've finally finished the numbers for this year. You won't believe this. We earn more with the candles by the door than with all the books."], ["W", "The candles? I only bought those because the table looked empty."],
    ["M", "I know. So, from a business point of view, we should be a candle shop."], ["W", "I didn't leave the bank to sell candles, Paul."],
    ["M", "Neither did I. But they paid the rent in February."], ["W", "Then let them pay the rent. One corner for candles, and the rest stays as it is."],
    ["M", "Agreed. And maybe a few books about candles."],
  ] })),

  unit(S, "p4", 1, "A2", "mua-sam", questions([
    ["Mục đích", "What is the announcement about?", ["A lost child", "A new product", "A sale on shoes", "A fire drill"], "“We have a little boy at the information desk”: bé trai đi lạc."],
    ["Chi tiết", "What is the boy wearing?", ["A yellow raincoat", "A blue cap", "Red boots", "A green sweater"], "“He's wearing a yellow raincoat.”"],
    ["Chi tiết", "Where should his family go?", ["To the second floor", "To the parking lot", "To the main entrance", "To the toy department"], "“Please come to the information desk on the second floor.”"],
  ], { audio: [["W", "Attention, please. We have a little boy at the information desk. His name is Tim, and he's four years old. He's wearing a yellow raincoat, and he's holding a toy elephant. He isn't afraid, and he's just eaten two cookies, but he would like to see his grandfather. Please come to the information desk on the second floor, next to the escalator. Thank you."]] })),
  unit(S, "p4", 2, "A2", "cong-viec", questions([
    ["Nơi được gọi", "What kind of business has the caller reached?", ["A bank", "A dentist", "A movie theater", "A taxi company"], "“Thank you for calling Mercer Bank.”"],
    ["Chi tiết", "What should callers do if they lose a card?", ["Press two", "Press one", "Visit a branch", "Send an e-mail"], "“If you have lost your card, press two.”"],
    ["Chi tiết", "When are the branches closed?", ["On Sundays", "On Saturdays", "On Mondays", "In the morning"], "“Our branches are open from Monday to Saturday”: Chủ nhật đóng cửa."],
  ], { audio: [["BM", "Thank you for calling Mercer Bank. To hear how much money is in your account, press one. If you have lost your card, press two. We will stop the card immediately, and you'll get a new one within three days. To speak to one of our staff, press three, and please have your account number ready. Our branches are open from Monday to Saturday, from nine to five. We will never ask for your password on the phone."]] })),
  unit(S, "p4", 3, "B1", "doi-song", questions([
    ["Mục đích", "What is the purpose of the talk?", ["To open an event", "To sell tickets", "To thank a doctor", "To describe a recipe"], "Người nói chào khách và khai mạc chợ thủ công."],
    ["Chi tiết", "What rule does the market have?", ["Sellers must make everything themselves", "Everything costs ten dollars", "Customers must bring bags", "Children cannot enter alone"], "“Everything here was made by the person who is selling it.”"],
    ["Chi tiết", "What will happen at three o'clock?", ["Visitors can try making a bowl", "The market will close", "A band will play", "Prizes will be given"], "“At three o'clock, you can sit down at the wheel and make a bowl yourself.”"],
  ], { audio: [["BW", "Good morning, and welcome to the tenth Riverside Craft Market! We started with six tables and a lot of rain. Today, there are ninety-four of them, and look at that sky. As always, we have one rule. Everything here was made by the person who is selling it. So ask questions! They love to talk about their work. At three o'clock, you can sit down at the wheel and make a bowl yourself. It won't be beautiful, but it will be yours. Have a wonderful day."]] })),
  unit(S, "p4", 4, "B1", "cong-viec", questions([
    ["Mục đích gọi", "Why is the speaker calling?", ["To give news about a loan", "To change a meeting", "To ask for a document", "To say that he is ill"], "“Your loan has been approved”: báo khoản vay được duyệt."],
    ["Chi tiết", "What will Ms. Okoye use the money for?", ["A second food truck", "A new house", "A trip abroad", "A music school"], "“You can go and buy your second food truck.”"],
    ["Chi tiết", "What must Ms. Okoye do by Friday?", ["Sign some papers", "Pay a deposit", "Choose a color", "Send her address"], "“You need to come in and sign the papers by Friday.”"],
  ], { audio: [["M", "Hello, Ms. Okoye. It's Anton Berg from City Credit. I have good news, so I didn't want to wait until Monday. Your loan has been approved, and you can go and buy your second food truck. The rate is the one we talked about, four point two percent for five years. You need to come in and sign the papers by Friday. It takes about twenty minutes. By the way, three people in my office voted for your spicy noodles, so please think about parking the new truck on our street."]] })),
  unit(S, "p4", 5, "B1", "mua-sam", questions([
    ["Ý chính", "What is being advertised?", ["A repair service for clothes", "A clothing sale", "A sewing course", "A washing machine"], "“Bring us your favorite jacket, and we'll mend it”: dịch vụ sửa quần áo."],
    ["Chi tiết", "How long does the service usually take?", ["Two days", "One hour", "One week", "A month"], "“Most repairs are ready in two days.”"],
    ["Chi tiết", "What do customers get this month?", ["A free button", "A new jacket", "A cup of tea", "Half off everything"], "“This month, every missing button is replaced for free.”"],
  ], { audio: [["W", "There's a hole in your favorite jacket. You could throw it away. Or you could bring it to Second Stitch. Bring us your favorite jacket, and we'll mend it so well that you won't find the place again. Or, if you like, we'll do the opposite. We'll use bright red thread, so that everybody can see that it has a story. Most repairs are ready in two days. And this month, every missing button is replaced for free. Second Stitch, on Garden Road, between the bakery and the bank."]] })),
  unit(S, "p4", 6, "B1", "doi-song", questions([
    ["Chủ đề", "What is the report about?", ["A shop without staff", "A new shopping street", "A bank robbery", "A cheese festival"], "Bản tin về cửa hàng ở nông trại không có người bán, khách tự bỏ tiền vào hộp."],
    ["Chi tiết", "How do customers pay?", ["They put money in a box", "They call the owner", "They pay once a month", "They use a machine"], "“You take what you need, and you put the money in a wooden box.”"],
    ["Chi tiết", "What did the owner find at the end of the year?", ["There was more money than expected", "The box had been stolen", "Nobody had come", "The cheese was gone"], "“There was forty euros too much in the box.”"],
  ], { audio: [["BM", "Would you leave your shop open all night, with nobody inside? Farmer Greta Holm does. In her little shop near the village of Tarp, there are eggs, cheese, and potatoes, but no one to sell them. You take what you need, and you put the money in a wooden box. “Everybody told me that I would lose everything,” she says. Last December, she sat down and checked a whole year. There was forty euros too much in the box. Some people, it turns out, don't like to wait for their change."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Shop assistants", "Bank customers", "Security guards", "Film actors"], "Người nói dạy nhân viên bán hàng cách chào khách."],
    ["Chi tiết", "What does the speaker tell the listeners NOT to say?", ["“Can I help you?”", "“Good morning.”", "“See you soon.”", "“Thank you.”"], "Câu “Can I help you?” khiến khách đáp “no” theo thói quen."],
    ["Chi tiết", "What does the speaker suggest doing instead?", ["Talking about the product in the customer's hand", "Waiting by the door", "Offering a discount", "Asking about the weather"], "“Look at what the person is holding, and say one useful thing about it.”"],
  ], { audio: [["BW", "Let me show you something. I walk into your shop, and you say, “Can I help you?” What do I answer? “No, thanks, I'm just looking.” Everyone says that. It's a habit, like saying “fine” when you have a headache. And now the conversation is over. So please, never say it again. Instead, look at what the person is holding, and say one useful thing about it. “That one is warmer than it looks.” “That blue is hard to photograph.” Then walk away. I promise you, in half a minute, they'll come and find you. Let's try it. Who wants to be the customer?"]] })),
  unit(S, "p4", 8, "B2", "cong-viec", questions([
    ["Chủ đề", "What is the speaker mainly talking about?", ["How to save money", "How to choose a bank", "How to buy a house", "How to ask for a raise"], "Diễn giả chỉ cách để dành tiền: chuyển ngay khi có lương."],
    ["Chi tiết", "According to the speaker, when should people put money aside?", ["On the day they are paid", "At the end of the month", "After a vacation", "Once a year"], "“Move the money on the day you're paid.”"],
    ["Hàm ý", "Why does the speaker mention brushing teeth?", ["To compare saving to a daily habit", "To advertise a product", "To talk about dentists' prices", "To make a break in the talk"], "Đánh răng không cần nghĩ hay quyết tâm. Người nói muốn việc để dành cũng thành thói quen như vậy."],
  ], { audio: [["M", "Most people do it like this. They get paid, they live, and if something is left at the end of the month, they save it. And what's left at the end of the month? Exactly. Nothing. So turn it around. Move the money on the day you're paid, before you've seen it. Start with an amount so small that it feels silly. Twenty dollars is fine. You don't need a strong will. Nobody needs a strong will to brush their teeth. You just do it, because you've always done it. In a year, you won't remember the twenty dollars, but you'll have a very different feeling when the washing machine breaks."]] })),
  unit(S, "p4", 9, "B2", "doi-song", questions([
    ["Nơi nói chuyện", "Where is the talk taking place?", ["In a concert hall", "In a bank", "In a school kitchen", "At an airport"], "“The orchestra”, “this hall”, “our drummer”: phòng hòa nhạc."],
    ["Vấn đề", "What problem does the hall have?", ["The roof needs repairs", "The piano is missing", "Tickets are too cheap", "The orchestra is leaving"], "“On rainy nights, we put eleven buckets on the balcony”: mái dột."],
    ["Chi tiết", "What can people do for one hundred dollars?", ["Have their name put on a seat", "Meet the orchestra", "Play the piano", "Get a free ticket"], "“For a hundred dollars, we'll put your name on a seat.”"],
  ], { audio: [["BW", "Good evening, and welcome. Before the orchestra begins, I'd like to talk to you about water. This hall is a hundred and twenty years old, and so is its roof. On rainy nights, we put eleven buckets on the balcony, and our drummer says that they're not even in time. A new roof costs a lot of money. The city will pay half. For the other half, we need you. For a hundred dollars, we'll put your name on a seat, or your mother's name, or your dog's. There's a table in the lobby during the break. And now, please turn off your phones, and enjoy the music. The forecast is dry."]] })),
  unit(S, "p4", 10, "B2", "cong-viec", questions([
    ["Mục đích", "What is the purpose of the talk?", ["To report on the year's results", "To introduce a new chef", "To apologize to customers", "To close a branch"], "Người nói báo cáo kết quả kinh doanh cả năm với cổ đông."],
    ["Chi tiết", "What did the company do in the spring?", ["It closed its online shop", "It bought another company", "It lowered wages", "It opened ten stores"], "“In the spring, we closed our online shop.”"],
    ["Chi tiết", "What does the speaker say about the workers?", ["They will share the profit", "They will work fewer hours", "They asked for new uniforms", "They have all been replaced"], "“A tenth of this profit goes to the people who earned it.”"],
  ], { audio: [["BM", "Ladies and gentlemen, a year ago, I stood here and had to tell you that we'd lost two million. Today, I can tell you that we've earned three. What happened? In the spring, we closed our online shop. I know, everyone else is doing the opposite. But we sell mattresses. People want to lie down on them first, and half of what we sent out came back to us. Now, we have longer opening hours, better beds to try, and free coffee. One more thing before your questions. A tenth of this profit goes to the people who earned it, from the drivers to the cleaners. I hope that you'll agree that this is money well spent."]] })),
];
