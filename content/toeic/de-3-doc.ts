import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-3";

export const de3Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "cong-viec", [
    p5("Giới từ", "The staff meeting will begin ___ nine o'clock.", ["at", "on", "in", "for"], "Trước giờ cụ thể dùng “at”: “at nine o'clock”."),
    p5("Đại từ", "Ms. Hart asked the waiter to bring ___ the bill.", ["her", "she", "hers", "herself"], "Sau động từ “bring” cần tân ngữ: “bring her the bill”."),
    p5("Hòa hợp chủ ngữ", "All of the windows in the office ___ cleaned twice a year.", ["are", "is", "was", "has been"], "Chủ ngữ là “windows”, số nhiều, nên dùng “are”."),
    p5("Loại từ", "The new printer is much ___ than the old one.", ["faster", "fast", "fastest", "more fast"], "Có “than” nên dùng so sánh hơn. “Fast” ngắn nên thêm “-er”."),
    p5("Vốn từ", "The restaurant is ___ for dinner every day except Sunday.", ["open", "opposite", "early", "ready-made"], "Quán mở cửa: “open for dinner”. “Opposite” là đối diện."),
    p5("Thì của động từ", "Mr. Sato ___ to the Paris office last month.", ["moved", "moves", "will move", "is moving"], "“Last month” là tháng trước nên dùng quá khứ đơn."),
    p5("Từ nối", "The flight was canceled ___ there was heavy snow.", ["because", "although", "until", "but"], "Tuyết dày là lý do hủy chuyến bay nên dùng “because”."),
    p5("Loại từ", "Please speak ___ when you talk to a customer on the phone.", ["politely", "polite", "politeness", "more polite"], "Bổ nghĩa cho động từ “speak” cần trạng từ: “politely”."),
    p5("Lượng từ", "We have ___ empty rooms on the fifth floor this week.", ["a few", "a little", "much", "every"], "“Rooms” đếm được, số nhiều, nên dùng “a few”. “A little” đi với thứ không đếm được."),
    p5("Vốn từ", "Guests can leave their ___ at the front desk until noon.", ["luggage", "language", "landing", "leader"], "Khách gửi hành lý ở quầy: “luggage”. “Language” là ngôn ngữ, chỉ giống mặt chữ."),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Loại từ", "The chef's ___ to use local vegetables made the restaurant popular.", ["decision", "decide", "decisive", "decidedly"], "Sau sở hữu cách “the chef's” cần danh từ: “decision”."),
    p5("Thì của động từ", "Our company ___ with the same cleaning service since 2015.", ["has worked", "works", "worked", "is working"], "“Since 2015” là từ đó tới nay nên dùng hiện tại hoàn thành."),
    p5("Câu bị động", "Breakfast is ___ in the garden when the weather is good.", ["served", "serving", "serves", "to serve"], "Bữa sáng được phục vụ, nghĩa bị động: “is served”."),
    p5("Vốn từ", "Employees must ___ their travel plans with a manager first.", ["discuss", "talk", "speak", "say"], "“Discuss something with somebody” không cần giới từ. “Talk” và “speak” phải có “about”."),
    p5("Giới từ", "The repair work was finished two days ahead ___ schedule.", ["of", "from", "to", "than"], "“Ahead of schedule” là sớm hơn lịch."),
    p5("Đại từ quan hệ", "The technician ___ installed the heating system will return on Monday.", ["who", "which", "whom", "whose"], "Thay cho người (“the technician”) và làm chủ ngữ của “installed” nên dùng “who”."),
    p5("Động từ thêm -ing", "Would you mind ___ this package to the third floor?", ["taking", "take", "to take", "taken"], "Sau “mind” dùng động từ thêm “-ing”: “mind taking”."),
    p5("Từ nối", "___ the hotel was full, the manager found us a room nearby.", ["Although", "Because of", "Despite", "So"], "Hai ý trái nhau và phía sau là một câu đủ chủ ngữ, động từ: “Although”. “Despite” phải đi với danh từ."),
    p5("Vốn từ", "Because of the holiday, the delivery has been ___ until Tuesday.", ["postponed", "purchased", "prevented", "pretended"], "“Postpone until” là dời tới lúc nào đó."),
    p5("So sánh", "The conference room upstairs is twice ___ large as this one.", ["as", "so", "more", "than"], "“Twice as large as” là rộng gấp đôi."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Vốn từ", "The building must be ___ once a year by a safety officer.", ["inspected", "inspired", "insisted", "inserted"], "“Inspect a building” là kiểm tra tòa nhà. “Inspire” là truyền cảm hứng."),
    p5("Câu điều kiện", "If we had booked earlier, we ___ a better price for the rooms.", ["would have gotten", "will get", "had gotten", "would get"], "Vế “if” dùng quá khứ hoàn thành, nói điều đã không xảy ra, nên vế chính là “would have” và quá khứ phân từ."),
    p5("Loại từ", "The invoice was sent to the wrong department by an ___ clerk.", ["inexperienced", "inexperience", "experiences", "inexperiencedly"], "Trước danh từ “clerk” cần tính từ: “an inexperienced clerk”, nhân viên chưa có kinh nghiệm."),
    p5("Vốn từ", "The two companies reached an ___ after six weeks of talks.", ["agreement", "argument", "appointment", "advertisement"], "“Reach an agreement” là đạt được thỏa thuận."),
    p5("Thức giả định", "The director insisted that every expense report ___ checked twice.", ["be", "is being", "was", "has been"], "Sau “insist that” khi yêu cầu, động từ để nguyên thể: “be checked”."),
    p5("Từ nối", "The restaurant takes no reservations; ___, guests should arrive before seven.", ["therefore", "nevertheless", "for instance", "likewise"], "Không nhận đặt bàn, vì vậy nên tới sớm: “therefore”."),
    p5("Phân từ", "___ in 1902, the hotel is the oldest in the region.", ["Built", "Building", "To build", "Having built"], "Khách sạn được xây, nghĩa bị động, nên dùng quá khứ phân từ: “Built in 1902”."),
    p5("Vốn từ", "Ms. Okafor is ___ for approving all travel requests.", ["responsible", "responsive", "respectful", "respective"], "“Be responsible for” là chịu trách nhiệm về việc gì."),
    p5("Đại từ", "Neither of the elevators ___ working when the inspector arrived.", ["was", "were being", "have been", "are"], "“Neither of” coi như số ít, và việc xảy ra trong quá khứ (“arrived”) nên dùng “was”."),
    p5("Vốn từ", "The new menu has been well ___ by both regular and first-time guests.", ["received", "retrieved", "accepted to", "believed"], "“Be well received” là được đón nhận tốt."),
  ]),

  unit(S, "p6", 1, "A2", "cong-viec", blanks({
    form: "thong-bao", title: "Kitchen on the third floor",
    body: ["The kitchen on the third floor will be closed from Monday to Wednesday. During this time, workers [1] a new sink and paint the walls.",
      "You can use the kitchen on the first floor. It is smaller, so please do not leave dirty cups [2] the table. [3]",
      "Please take your food out of the refrigerator before Friday evening. Anything that is still there on Saturday will be [4] away."],
  }, [
    ["Thì của động từ", ["will put in", "put in", "have put in", "were putting in"], "Việc sẽ làm trong tuần tới nên dùng “will put in”."],
    ["Giới từ", ["on", "in", "at", "to"], "Để cốc trên mặt bàn: “on the table”."],
    ["Chọn câu", ["Everyone needs the space.", "The walls will be yellow.", "The sink was very old.", "Lunch costs six dollars."], "Câu trước xin đừng để cốc bẩn vì bếp nhỏ, nên câu hợp nhất là ai cũng cần chỗ."],
    ["Vốn từ", ["thrown", "gone", "looked", "given"], "“Throw away” là vứt đi. Đồ ăn còn lại sẽ bị vứt."],
  ])),
  unit(S, "p6", 2, "B1", "du-lich", blanks({
    form: "email", title: "Your trip to Hamburg", meta: [["From", "Travel desk"], ["To", "Lucia Moreno"]],
    body: ["Dear Ms. Moreno,", "Your train tickets and hotel room for the Hamburg trip are now [1]. You will find both documents attached to this message.",
      "The hotel is a ten-minute walk from the client's office. [2], breakfast is included, so you will not need to claim it as an expense.",
      "Please remember to keep the receipts for all other meals. [3] If your plans change, tell us at least two days in advance; [4], we may not be able to get the money back."],
  }, [
    ["Loại từ", ["confirmed", "confirming", "confirmation", "confirms"], "Vé và phòng đã được xác nhận, nghĩa bị động: “are now confirmed”."],
    ["Từ nối", ["In addition", "Even so", "Instead", "By contrast"], "Kể thêm một điều tốt nữa về khách sạn: “In addition”."],
    ["Chọn câu", ["You can hand them in when you return.", "The train leaves from platform nine.", "Hamburg is famous for its harbor.", "The client has moved to Berlin."], "“Them” thay cho “the receipts” ở câu trước: nộp hóa đơn khi về."],
    ["Từ nối", ["otherwise", "therefore", "besides", "similarly"], "Nếu không báo trước hai ngày thì có thể mất tiền: “otherwise”."],
  ])),
  unit(S, "p6", 3, "B1", "doi-song", blanks({
    form: "bai-bao", title: "One table, eight strangers",
    body: ["Eating alone while traveling can feel lonely. A small restaurant in Lisbon thinks it has found the [1].",
      "At Mesa Oito, there is only one table, and it has eight chairs. Guests cannot choose who sits next to them. [2] “In the beginning, people look at their phones,” says owner Rita Campos. “By the time the soup [3], everybody is talking.”",
      "Dinner costs thirty euros, and the restaurant is nearly always full. Ms. Campos has been asked to add a second table, but she has [4] refused. “Then it would be just another restaurant,” she says."],
  }, [
    ["Vốn từ", ["answer", "question", "reason", "mistake"], "Đi ăn một mình thì buồn, quán nghĩ mình đã tìm ra lời giải: “the answer”."],
    ["Chọn câu", ["That is the whole idea.", "The chairs are quite expensive.", "Lisbon has many hills.", "Tables can be booked for two."], "Khách không được chọn người ngồi cạnh, và đó chính là chủ ý của quán."],
    ["Thì của động từ", ["arrives", "will arrive", "arrived", "arriving"], "Kể thói quen, vế chính là “is talking”, nên sau “by the time” dùng hiện tại đơn."],
    ["Trạng từ", ["always", "ever", "yet", "soon"], "Bà lần nào cũng từ chối: “has always refused”."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Maintenance contract", meta: [["From", "Clearwater Services"], ["To", "Hotel Belmonte"]],
    body: ["Dear Mr. Rossi,", "Our contract to look after your swimming pool will come to an end on May 31. [1] it, you only need to sign the attached form.",
      "Over the past year, our staff visited your hotel 48 times and responded to every emergency call [2] two hours. [3]",
      "Prices for chemicals have gone up, but we have decided not to pass this cost on to customers [4] have been with us for more than three years. Your monthly fee will therefore stay the same."],
  }, [
    ["Động từ nguyên thể", ["To renew", "Renewing", "Renewed", "Having renewed"], "Chỉ mục đích: để gia hạn hợp đồng thì chỉ cần ký. “To renew it”."],
    ["Giới từ", ["within", "during", "among", "along"], "“Within two hours” là trong vòng hai tiếng."],
    ["Chọn câu", ["We are proud of this record.", "The pool is closed in winter.", "We do not answer calls at night.", "Our office has a new address."], "Câu trước khoe đã tới 48 lần và luôn tới nhanh: tự hào về thành tích này."],
    ["Đại từ quan hệ", ["who", "which", "whose", "whom"], "Thay cho “customers” (người) và làm chủ ngữ của “have been”: “who”."],
  ])),

  unit(S, "p7", 1, "A2", "doi-song", questions([
    ["Chi tiết", "When is the restaurant closed?", ["On Mondays", "On Sundays", "In the evening", "In August"], "“Closed on Mondays.”"],
    ["Chi tiết", "Who gets a lower price?", ["People who eat early", "Large families", "New customers", "Local students"], "“Order before 6 p.m. and pay 20 percent less.”"],
  ], { passage: { form: "quang-cao", title: "Nonna Pia", body: ["Fresh pasta, made in front of you. Open from noon to 10 p.m. Closed on Mondays.", "Order before 6 p.m. and pay 20 percent less.", "We do not take reservations, but we do have comfortable chairs, a warm fire, and free olives for people who wait."] } })),
  unit(S, "p7", 2, "A2", "cong-viec", questions([
    ["Vấn đề", "What is the problem?", ["Ella cannot open a door", "Ella forgot a meeting", "Hugo lost his phone", "Hugo is ill"], "“My card doesn't open the back door”: thẻ của Ella không mở được cửa."],
    ["Hàm ý", "At 7:52, what does Hugo most likely mean when he writes, “Two minutes”?", ["He will come and help soon", "He is on a short break", "The door closes quickly", "The meeting is almost over"], "Ella hỏi có ai ở trong mở giúp không. Hugo đáp “Two minutes”, ý là hai phút nữa xuống tới."],
  ], { passage: { form: "tin-nhan", body: ["Ella (7:49): Are you in the office yet? My card doesn't open the back door.", "Hugo (7:50): They changed the system last night. You need a new card from the security desk.", "Ella (7:51): The desk isn't open until 8:30, and it's raining. Can anybody let me in?", "Hugo (7:52): Two minutes. I'm on the fourth floor.", "Ella (7:52): You're a hero. I have warm bread with me."] } })),
  unit(S, "p7", 3, "A2", "mua-sam", questions([
    ["Chi tiết", "What did Mr. Novak buy the most of?", ["Glasses", "Plates", "Forks", "Chairs"], "Trong hóa đơn, ly là 60 cái, nhiều nhất."],
    ["Chi tiết", "What will happen on June 9?", ["The items will be delivered", "The bill must be paid", "The store will close", "Mr. Novak will visit the store"], "“Delivery: June 9, before 10 a.m.” Hạn trả tiền là ngày 30."],
  ], { passage: { form: "hoa-don", title: "Restaurant Supply House", meta: [["Customer", "Jan Novak, Café Linde"], ["Order date", "June 2"], ["Payment due", "June 30"]], body: ["Delivery: June 9, before 10 a.m. Please check all items while the driver is still there. Broken items will be replaced for free."], table: [["Item", "Number", "Total"], ["Water glasses", "60", "$120"], ["Dinner plates", "40", "$160"], ["Forks", "40", "$48"], ["Outdoor chairs", "8", "$312"]] } })),
  unit(S, "p7", 4, "B1", "cong-viec", questions([
    ["Mục đích bài", "Why did Ms. Bright write the e-mail?", ["To ask staff to choose a day", "To complain about lunch", "To cancel a dinner", "To introduce a chef"], "“Please tell me by Thursday which evening suits you better”: xin mọi người chọn ngày."],
    ["Chi tiết", "What should people with food allergies do?", ["Write to Ms. Bright", "Bring their own food", "Call the restaurant", "Stay at home"], "“If there is anything you cannot eat, let me know in the same message.”"],
  ], { passage: { form: "email", title: "Team dinner", meta: [["From", "Paula Bright"], ["To", "Design team"]], body: ["Hi all,", "To celebrate the end of the Lindon project, the company is inviting us to dinner at Saffron House. They can seat fourteen of us on either June 11 or June 18. Please tell me by Thursday which evening suits you better.", "If there is anything you cannot eat, let me know in the same message. The chef has promised to cook something special for everyone.", "Paula"] } })),
  unit(S, "p7", 5, "B1", "du-lich", questions([
    ["Mục đích bài", "What is the purpose of the information?", ["To explain rules for business travel", "To advertise a travel agency", "To describe a new airline", "To invite people to a conference"], "Bài ghi quy định đi công tác: đi lại, ở, ăn uống."],
    ["Chi tiết", "When can an employee fly in business class?", ["When the flight is longer than six hours", "When a manager is also traveling", "When economy class is full", "When the trip is on a weekend"], "“Business class is allowed only on flights of more than six hours.”"],
    ["Chi tiết", "What will the company NOT pay for?", ["Drinks from the hotel refrigerator", "A taxi at night", "Breakfast", "Train tickets"], "“We do not pay for films or for anything from the refrigerator in your room.”"],
  ], { passage: { form: "trang-web", title: "Before you travel for work", body: ["Take the train if the journey is under four hours. For longer distances, book an economy ticket at least two weeks ahead. Business class is allowed only on flights of more than six hours.", "You may spend up to $150 a night on a hotel and up to $45 a day on meals. We do not pay for films or for anything from the refrigerator in your room.", "Taxis are fine after 9 p.m. or if you are carrying heavy equipment. At other times, please use public transportation."] } })),
  unit(S, "p7", 6, "B1", "doi-song", questions([
    ["Chi tiết", "How did the writer find out about the restaurant?", ["A taxi driver told her", "She read a magazine", "She saw an advertisement", "Her hotel suggested it"], "“My taxi driver said that he takes his mother there.”"],
    ["Chi tiết", "What did the writer NOT like?", ["The music", "The soup", "The service", "The price"], "“The music was too loud for a conversation.”"],
    ["Suy luận", "What is suggested about the restaurant?", ["It may be hard to find", "It is near the airport", "It has several branches", "It only serves soup"], "“There is no sign outside. Look for the blue door”: không có biển hiệu nên khó tìm."],
  ], { passage: { form: "danh-gia", title: "Behind the blue door", meta: [["By", "Ingrid Solberg"], ["Rating", "4 out of 5"]], body: ["I was in town for one night and did not want to eat at the hotel again. My taxi driver said that he takes his mother there, and I decided that this was better than any guidebook.", "He was right. The onion soup was the best I have ever had, and the waiter remembered my name after hearing it once. Two courses and a glass of wine cost me less than twenty-five dollars.", "Two small warnings. There is no sign outside. Look for the blue door. And the music was too loud for a conversation, so do not bring a client."] } })),
  unit(S, "p7", 7, "B1", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["A man who repairs office chairs", "A new furniture factory", "The history of an office", "A back pain treatment"], "Bài kể về ông Eero Laine, người đi sửa ghế văn phòng."],
    ["Chi tiết", "What did Mr. Laine do before?", ["He sold new furniture", "He was a doctor", "He drove a bus", "He worked in a bank"], "“For ten years, he sold new furniture to large companies.”"],
    ["Chi tiết", "According to Mr. Laine, what is usually wrong with an old chair?", ["One small part is broken", "The color is out of fashion", "The seat is too hard", "The legs are too short"], "“Nine times out of ten, it is one small part that costs four euros.”"],
  ], { passage: { form: "bai-bao", title: "The chair doctor", body: ["When an office chair breaks, most companies throw it away. Eero Laine cannot watch that happen. For ten years, he sold new furniture to large companies. “I saw perfectly good chairs in the trash behind the same buildings,” he remembers.", "Today, he visits offices around Tampere with a small van full of wheels, screws, and springs. He repairs about thirty chairs a day, and he charges eighteen euros for each. “People think the whole chair is dead,” he says. “Nine times out of ten, it is one small part that costs four euros.”", "Mr. Laine is now teaching two young assistants. He hopes that one day every town will have a chair doctor."] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To report the results of an inspection", "To advertise cooking classes", "To order new equipment", "To apply for a license"], "Thư báo kết quả kiểm tra bếp ngày 3 tháng 10."],
    ["Chi tiết", "What did the inspector find in good order?", ["The temperature of the refrigerators", "The light above the stairs", "The back door", "The first-aid box"], "“All refrigerators were at the correct temperature.” Ba thứ kia nằm trong phần phải sửa."],
    ["Chi tiết", "What must Ms. Duarte do by October 24?", ["Send photographs of the repairs", "Pay a fine", "Close the kitchen", "Attend a meeting"], "“Please send us photographs of the finished work by October 24.”"],
    ["Vốn từ trong bài", "The word “minor” in paragraph 1 is closest in meaning to", ["small", "young", "secret", "early"], "“A few minor problems” là vài lỗi nhỏ. “Minor” còn chỉ người chưa đủ tuổi, nhưng không hợp ở đây."],
  ], { passage: { form: "email", title: "Your kitchen", meta: [["From", "City Food Safety Office"], ["To", "Beatriz Duarte, Café Miramar"], ["Date", "October 5"]], body: ["Dear Ms. Duarte,", "Thank you for your cooperation during our visit on October 3. In general, your kitchen is clean and well organized, and all refrigerators were at the correct temperature. We found only a few minor problems.", "The light above the cellar stairs does not work, the back door does not close completely, and the first-aid box is missing burn cream. None of these is serious enough to close the café, but each could cause an accident.", "Please send us photographs of the finished work by October 24. If we receive them on time, no second visit will be necessary, and you will get your green certificate for the window.", "Harold Finney, Inspector"] } })),
  unit(S, "p7", 9, "B2", "cong-nghe", questions([
    ["Ý chính", "What is the article about?", ["Meetings held while walking", "A new telephone for offices", "The price of office buildings", "A city park"], "Công ty cho nhân viên họp trong lúc đi bộ ngoài trời."],
    ["Chi tiết", "What did the company notice after six months?", ["Meetings became shorter", "Staff bought better shoes", "Fewer people came to work", "Sales went down"], "“The average meeting had dropped from forty minutes to twenty-two.”"],
    ["Chi tiết", "According to Ms. Falk, what kind of meeting should stay indoors?", ["One where people need to look at figures", "One with a new customer", "One held in the morning", "One with only two people"], "“If you need to look at figures together, stay inside.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Nobody could type while walking.”", ["[2]", "[1]", "[3]", "[4]"], "Câu này giải thích vì sao phải cử một người nhớ và ghi lại sau, nên đứng ngay sau chỗ nói lúc đầu quên mất các quyết định."],
  ], { passage: { form: "bai-bao", title: "Talking on their feet", body: ["At the software company Norrsken, a small sign hangs next to every meeting room: “Could you do this outside?” [1] More and more often, the answer is yes. Groups of two or three now hold their meetings while walking along the river.", "The idea came from project leader Astrid Falk, whose back hurt from sitting. At first, there was a problem: good ideas were forgotten on the way back. [2] Now one person in each group has the job of remembering, and writes down the decisions as soon as they return.", "After six months, the average meeting had dropped from forty minutes to twenty-two. [3] “When it rains, people get to the point very quickly,” laughs Ms. Falk.", "She does not think that every meeting should move outdoors. “If you need to look at figures together, stay inside,” she says. “But if you need to solve a disagreement, walk. It is hard to be angry with someone who is looking in the same direction as you.” [4]"] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "Why did Mr. Baptiste contact the group?", ["The dining room is too cold", "A guest has complained", "The menus are late", "A waiter is missing"], "“It's fifteen degrees in the dining room”: phòng ăn lạnh, lò sưởi hỏng."],
    ["Chi tiết", "What does Ms. Quinn say about the technician?", ["He cannot come before eight", "He has already left", "He is on vacation", "He needs a key"], "“The earliest he can be here is eight.”"],
    ["Hàm ý", "At 4:41, what does Mr. Baptiste most likely mean when he writes, “That could actually work”?", ["He likes the idea of serving guests upstairs", "He believes the heater will start", "He thinks the technician is right", "He agrees to close the restaurant"], "Ms. Osman vừa đề nghị dọn bàn lên phòng tiệc tầng trên, nơi có hệ thống sưởi riêng. Ông thấy cách đó được."],
    ["Việc sắp làm", "What will Ms. Quinn do next?", ["Telephone the guests", "Light some candles", "Repair the heater", "Cook some soup"], "“I'll call everyone with a reservation”: gọi báo cho khách đã đặt bàn."],
  ], { passage: { form: "tin-nhan", body: ["Luc Baptiste (4:36): Bad news. The heating has stopped again. It's fifteen degrees in the dining room, and we have thirty-two guests tonight.", "Mara Quinn (4:38): I've just talked to the technician. The earliest he can be here is eight.", "Luc Baptiste (4:39): Our first guests come at six thirty. Should we cancel?", "Aylin Osman (4:40): Wait. The party room upstairs has its own heating, doesn't it? We could carry the tables up there.", "Luc Baptiste (4:41): That could actually work. It holds forty. The food would have to go up the stairs, though.", "Aylin Osman (4:42): I'll ask two of the kitchen helpers to stay longer. They'll be glad to have the hours.", "Mara Quinn (4:43): Then I'll call everyone with a reservation and tell them to use the side entrance.", "Luc Baptiste (4:44): You two are the best. I'll start with the chairs."] } })),

  unit(S, "p7", 11, "B1", "du-lich", questions([
    ["Chi tiết", "Which train does NOT run on weekends?", ["The 7:10", "The 9:25", "The 12:40", "The 16:05"], "Bảng ghi chuyến 7:10 chỉ chạy từ thứ Hai tới thứ Sáu."],
    ["Mục đích bài", "Why did Ms. Vance write to Mr. Oduya?", ["To tell him about her arrival", "To ask for a ticket", "To cancel a visit", "To thank him for lunch"], "Cô báo chuyến tàu mình đi và nhờ ông ra đón."],
    ["Nối hai bài", "What time will Ms. Vance arrive in Port Ellis?", ["At 11:55", "At 9:40", "At 15:10", "At 18:35"], "Cô đi chuyến 9:25. Trong bảng, chuyến này tới Port Ellis lúc 11:55."],
    ["Nối hai bài", "What can Ms. Vance do on her train?", ["Buy something to eat", "Sleep in a bed", "Take her bicycle", "Sit in a silent car"], "Bảng ghi chuyến 9:25 có toa bán đồ ăn, và cô cũng định ăn sáng trên tàu."],
    ["Chi tiết", "What does Ms. Vance ask Mr. Oduya to bring?", ["An umbrella", "A contract", "A sandwich", "A map"], "“Could you bring an extra umbrella?”"],
  ], {
    passage: { form: "lich", title: "Trains from Ashford to Port Ellis", body: ["Seats can be reserved for two dollars. Bicycles are not allowed on trains with a dining car."], table: [["Leaves", "Arrives", "Notes"], ["7:10", "9:40", "Monday to Friday only"], ["9:25", "11:55", "Dining car"], ["12:40", "15:10", "Bicycles allowed"], ["16:05", "18:35", "Bicycles allowed"]] },
    more: [{ form: "email", title: "Saturday", meta: [["From", "Nora Vance"], ["To", "Felix Oduya"]], body: ["Hi Felix,", "I'm all set for Saturday. I wanted to take the early train, but it only runs during the week, so I'll be on the 9:25. That's better anyway, because I can have breakfast on board and read your report one more time.", "The forecast says rain, and my suitcase is already full. Could you bring an extra umbrella? I'll wait for you under the station clock.", "Nora"] }],
  })),
  unit(S, "p7", 12, "B2", "doi-song", questions([
    ["Chi tiết", "What must customers do to get the group menu?", ["Order it three days ahead", "Pay in cash", "Come on a weekday", "Bring at least twenty people"], "“Please order the group menu at least three days ahead.”"],
    ["Mục đích bài", "What is the main purpose of Mr. Greco's e-mail?", ["To make a reservation", "To apply for a job", "To ask for a recipe", "To complain about a meal"], "Ông đặt bàn cho mười hai người vào tối thứ Năm."],
    ["Nối hai bài", "Which menu will Mr. Greco's group most likely have?", ["Menu B", "Menu A", "Menu C", "Menu D"], "Ông cần món không thịt và muốn dưới 35 đô mỗi người. Menu B có món rau, giá $32."],
    ["Nối hai bài", "What will the group receive for free?", ["Coffee", "Bread", "A cake", "Parking"], "Thực đơn ghi nhóm từ mười người trở lên được mời cà phê. Nhóm ông có mười hai người."],
    ["Chi tiết", "Why does Mr. Greco ask for a quiet table?", ["One guest does not hear well", "They will discuss a contract", "A baby will be with them", "They want to watch a film"], "“Our oldest engineer does not hear well.”"],
  ], {
    passage: { form: "phieu", title: "The Copper Pot: menus for groups", body: ["For eight people or more. Please order the group menu at least three days ahead. Groups of ten or more get coffee for free."], table: [["Menu", "Main course", "Price per person"], ["Menu A", "Roast chicken", "$26"], ["Menu B", "Roast chicken or vegetable pie", "$32"], ["Menu C", "Beef or grilled fish", "$39"], ["Menu D", "Beef, fish, or vegetable pie", "$46"]] },
    more: [{ form: "email", title: "Dinner for twelve", meta: [["From", "Marco Greco"], ["To", "The Copper Pot"], ["Date", "Monday, April 6"]], body: ["Hello,", "I would like to book a table for twelve people this Thursday at seven. We are engineers from three countries, and we have been repairing the same bridge for eight months. It opens on Friday, so we have something to celebrate.", "Three of us do not eat meat. My company pays up to thirty-five dollars for each person, drinks not included.", "If possible, please give us a quiet table. Our oldest engineer does not hear well, and he has the best stories.", "Marco Greco"] }],
  })),
  unit(S, "p7", 13, "B2", "cong-viec", questions([
    ["Chi tiết", "According to the notice, what must be done by Friday?", ["Desks must be emptied", "Passwords must be changed", "Forms must be signed", "Lunch must be ordered"], "“Please empty your desk by Friday at noon.”"],
    ["Nối hai bài", "On which floor will Mr. Weber's team work during the renovation?", ["The second floor", "The first floor", "The fourth floor", "The fifth floor"], "Ông Weber ở phòng kế toán. Thông báo ghi kế toán chuyển xuống tầng hai."],
    ["Vấn đề", "What is Mr. Weber worried about?", ["The safety of some documents", "The noise on the street", "The size of his chair", "The cost of the work"], "“The cabinets hold seven years of contracts”: ông lo cho giấy tờ quan trọng."],
    ["Nối ba bài", "What will happen on Thursday evening?", ["Ms. Adeyemi will help move the cabinets", "The walls will be painted", "The team will have a party", "The elevator will be repaired"], "Ông Weber xin chuyển tủ hồ sơ riêng, và cô Adeyemi hẹn “I will come on Thursday at six with two people”."],
    ["Chi tiết", "What does Ms. Adeyemi ask Mr. Weber to do?", ["Lock the cabinets", "Order boxes", "Work from home", "Choose a color"], "“Please lock the cabinets and keep the keys yourself.”"],
  ], {
    passage: { form: "thong-bao", title: "Renovation of the third floor", body: ["From Monday, March 9, the third floor will be closed for three weeks. We are replacing the carpet, the lights, and the windows.", "Accounting will move to the second floor, and the sales team will move to the fifth floor. Please empty your desk by Friday at noon. The movers will take boxes, chairs, and computers over the weekend.", "Questions? Write to Tola Adeyemi in Building Services."] },
    more: [
      { form: "email", title: "Our cabinets", meta: [["From", "Stefan Weber"], ["To", "Tola Adeyemi"], ["Date", "Tuesday, March 3"]], body: ["Dear Tola,", "Your notice mentions boxes, chairs, and computers, but not the six metal cabinets behind my desk. The cabinets hold seven years of contracts, and I would not feel comfortable if strangers moved them on a weekend when nobody from accounting is here.", "Is there another way? My team and I could stay late one evening this week and do it ourselves, but we would need a cart.", "Stefan"] },
      { form: "email", title: "Re: Our cabinets", meta: [["From", "Tola Adeyemi"], ["To", "Stefan Weber"], ["Date", "Tuesday, March 3"]], body: ["Hi Stefan,", "You are right, and I am glad you asked. Six full cabinets are too heavy for people who sit at a desk all day, so please do not lift them. I will come on Thursday at six with two people from my team and a proper cart. It should not take more than an hour.", "Please lock the cabinets and keep the keys yourself. You are welcome to walk next to them the whole way.", "Tola"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "du-lich", questions([
    ["Chi tiết", "What is offered to guests who stay three nights?", ["The use of a bicycle", "A free dinner", "A larger room", "A tour of the city"], "“Stay three nights or more, and we will lend you a bicycle for free.”"],
    ["Nối hai bài", "What was wrong with the information on the web page?", ["The time of the last airport bus", "The price of the rooms", "The hotel's address", "The time of breakfast"], "Trang ghi xe cuối lúc 11:30 đêm, còn bà Lindqvist tới bến lúc 11 giờ thì chuyến cuối đã chạy từ 10:30."],
    ["Chi tiết", "How did Ms. Lindqvist get to the hotel?", ["By taxi", "By bus", "On foot", "By bicycle"], "“I had to take a taxi for thirty-eight dollars.”"],
    ["Nối ba bài", "How much money will Ms. Lindqvist receive?", ["$38", "$30", "$11", "$90"], "Bà trả taxi 38 đô. Khách sạn viết sẽ trả lại “the full cost of your taxi”."],
    ["Chi tiết", "What does Mr. Amari say about the bus company?", ["It changed its schedule without telling the hotel", "It has raised its prices", "It has bought new buses", "It is looking for drivers"], "“The bus company changed its winter schedule and did not tell us.”"],
  ], {
    passage: { form: "trang-web", title: "Harbor Lights Hotel", body: ["Forty quiet rooms, two streets from the conference center. Breakfast from 6 a.m., because we know that you have early meetings.", "The airport bus stops at our door. It runs every half hour, and the last one leaves the airport at 11:30 p.m.", "Stay three nights or more, and we will lend you a bicycle for free."] },
    more: [
      { form: "email", title: "The airport bus", meta: [["From", "Karin Lindqvist"], ["To", "Harbor Lights Hotel"], ["Date", "November 20"]], body: ["Hello,", "I stayed with you last week for a conference. The room was lovely, and breakfast at six saved my mornings.", "However, your web page says that the airport bus runs until late in the evening. I arrived at the bus stop at eleven at night, and a sign told me that the last bus had left at 10:30. I had to take a taxi for thirty-eight dollars.", "I am not angry, but other guests may have the same problem.", "Karin Lindqvist"] },
      { form: "email", title: "Re: The airport bus", meta: [["From", "Idris Amari"], ["To", "Karin Lindqvist"], ["Date", "November 21"]], body: ["Dear Ms. Lindqvist,", "I am very sorry, and thank you for such a kind message. The bus company changed its winter schedule and did not tell us. We should have checked.", "I have corrected the web page this morning. We would also like to pay back the full cost of your taxi. Please send me a photo of the receipt, and the money will be on your card by the end of the week.", "Idris Amari, Manager"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the first e-mail?", ["To ask for prices", "To report damage", "To offer a job", "To cancel a contract"], "Bà Tran xin báo giá lau kính cho tòa nhà bốn tầng."],
    ["Nối hai bài", "Which service will Ms. Tran most likely choose?", ["Glass Plus", "Basic", "Night Service", "Full Year"], "Bà cần lau cả trong lẫn ngoài, trong giờ làm việc và chỉ một lần trước lễ khai trương: đúng gói Glass Plus."],
    ["Chi tiết", "When will the opening party take place?", ["On September 18", "On September 15", "On September 2", "On September 30"], "“Our opening party is on September 18.”"],
    ["Nối ba bài", "Why will Ms. Tran pay less than the listed price?", ["The windows on one floor are new", "She is a regular customer", "She will pay in cash", "The work will be done at night"], "Email cuối viết tầng trệt vừa lắp kính mới, thợ lắp đã lau rồi, nên chỉ tính ba tầng."],
    ["Chi tiết", "What does Mr. Doyle ask Ms. Tran to do?", ["Move some plants", "Close the street", "Turn off the lights", "Prepare some water"], "“Please move the plants away from the windows on the second floor.”"],
  ], {
    passage: { form: "email", title: "Cleaning our windows", meta: [["From", "Mai Tran, Lotus Books"], ["To", "Skyline Cleaning"], ["Date", "September 2"]], body: ["Hello,", "We are opening a bookstore in the old bank on Market Street. The building has four floors, and the windows have not been cleaned for years, inside or outside. Our opening party is on September 18, and I would like the sun to be able to come in by then.", "We only need this done once, and someone will be in the building every day from nine to five. Could you send me your prices?", "Mai Tran"] },
    more: [
      { form: "phieu", title: "Skyline Cleaning: services", body: ["Prices are for one floor. We bring our own water and ladders."], table: [["Service", "What we clean", "Price per floor"], ["Basic", "Outside only, one visit", "$60"], ["Glass Plus", "Inside and outside, one visit", "$95"], ["Night Service", "Inside and outside, after 8 p.m.", "$140"], ["Full Year", "Inside and outside, every month", "$70 a month"]] },
      { form: "email", title: "Re: Cleaning our windows", meta: [["From", "Conor Doyle"], ["To", "Mai Tran"], ["Date", "September 4"]], body: ["Dear Ms. Tran,", "I walked past your building this morning and had a look. The glass on the ground floor is new, and the people who put it in have already cleaned it. I will only charge you for the other three floors.", "We can come on September 15. Please move the plants away from the windows on the second floor, or they will get a shower too.", "My daughter has already asked me when the store opens.", "Conor Doyle"] },
    ],
  })),
];
