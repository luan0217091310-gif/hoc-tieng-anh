import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-9";

export const de9Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "cong-viec", [
    p1("xuong-xe-co", "M", ["A person is working on an old car.", "A car is being driven onto a ship.", "Some tires are being sold at a counter.", "A person is cleaning a window."],
      "Người áo đỏ quỳ sửa chiếc ô tô cũ trong xưởng: “working on an old car”. Không có quầy hàng hay con tàu nào."),
    p1("sua-xe-may", "BW", ["A mechanic is crouching next to a scooter.", "A mechanic is riding a scooter down a street.", "Some scooters are being loaded onto a truck.", "A customer is putting on a helmet."],
      "Người thợ ngồi xổm cạnh bánh sau chiếc xe tay ga: “crouching next to a scooter”. Xe đứng yên, không ai lái."),
    p1("kinh-tren-ban-nhac", "BM", ["A pair of glasses is lying on some sheet music.", "A pair of glasses is being cleaned.", "A musician is playing a guitar.", "Some books are being put on a shelf."],
      "Cặp kính nằm trên bản nhạc: “lying on some sheet music”. Trong ảnh không có người."),
    p1("choi-dan-piano", "W", ["Someone is playing the piano.", "Someone is closing a suitcase.", "A piano is being carried up some stairs.", "Some musicians are standing on a stage."],
      "Bàn tay đang lướt trên phím đàn: “playing the piano”. Không thấy sân khấu hay ai khiêng đàn."),
    p1("pha-che", "M", ["A worker is standing behind a counter.", "A worker is sweeping the floor.", "Some customers are waiting in line.", "Some cups are being packed into boxes."],
      "Người pha chế đứng sau quầy, cạnh máy pha: “standing behind a counter”. Không có khách xếp hàng."),
    p1("tach-tra", "BW", ["A cup has been placed next to a laptop.", "A cup is being washed in a sink.", "A laptop is being put into a bag.", "Tea is being poured into a glass."],
      "Tách trà trắng đặt cạnh máy tính: “placed next to a laptop”. Không ai rót trà hay rửa tách."),
  ]),

  unit(S, "p2", 1, "A2", "doi-song", [
    p2("câu hỏi How long", ["M", "How long can I keep this book?"], "W", ["For three weeks.", "It's a long story.", "About forty pages."],
      "Hỏi được giữ sách bao lâu: ba tuần. Trong “a long story”, “long” là dài dòng."),
    p2("câu hỏi Where", ["W", "Where's the children's section?"], "BM", ["Upstairs, on the left.", "From nine to five.", "She has two children."],
      "“Where” hỏi chỗ: trên lầu, bên trái. “From nine to five” trả lời cho “When”."),
    p2("câu hỏi Who", ["BW", "Who teaches the evening class?"], "M", ["Mr. Ferreira does.", "At seven o'clock.", "A glass of water."],
      "“Who” hỏi người dạy: ông Ferreira. “Glass” gần âm với “class”."),
    p2("câu hỏi When", ["BM", "When did you buy this kettle?"], "BW", ["About a month ago.", "For making tea.", "At the store on Main Street."],
      "“When” hỏi mua lúc nào: khoảng một tháng trước. “At the store” trả lời cho “Where”."),
    p2("câu hỏi có không", ["W", "Do you have your receipt?"], "M", ["It's in my other bag.", "I received a letter.", "A piece of cake."],
      "Hỏi có biên lai không: để trong túi kia rồi. “Received” gần âm với “receipt”."),
    p2("câu hỏi What", ["BM", "What's wrong with the washing machine?"], "W", ["The door won't open.", "On the second floor.", "I washed it yesterday."],
      "Hỏi máy giặt bị gì: cửa không mở được. “Washed” chỉ lặp ý giặt."),
    p2("lời nhờ", ["BW", "Can I speak to the manager, please?"], "BM", ["That's me. How can I help?", "I speak three languages.", "She managed to finish."],
      "Xin gặp quản lý, và người nghe chính là quản lý. “Managed to” là xoay xở làm được."),
    p2("câu hỏi How many", ["M", "How many students are in your class?"], "BW", ["Eighteen this year.", "In Room 12.", "They're studying art."],
      "“How many” hỏi số học sinh: năm nay mười tám em. Số 12 là số phòng."),
    p2("câu hỏi Why", ["W", "Why are you returning these shoes?"], "BM", ["The left one is bigger.", "Turn it off, please.", "Size thirty-nine."],
      "Trả giày vì chiếc trái to hơn. “Size thirty-nine” trả lời cho câu hỏi cỡ mấy."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu kể", ["BW", "The copier on the third floor is broken again."], "M", ["I'll use the one downstairs, then.", "I'd like two copies.", "We had breakfast at nine."],
      "Máy hỏng nên người nam xuống lầu dùng máy khác. “Breakfast” gần âm với “broken”."),
    p2("câu hỏi đuôi", ["M", "This phone is still under warranty, isn't it?"], "W", ["Only until the end of the month.", "It's under the table.", "No, I'm not worried."],
      "Còn bảo hành tới cuối tháng. “Worried” gần âm với “warranty”."),
    p2("câu hỏi lựa chọn", ["BM", "Would you rather have a refund or a new one?"], "BW", ["I'd like my money back, please.", "Yes, that's right.", "It's quite new."],
      "Chọn lấy lại tiền, tức là “refund”. Hỏi chọn một trong hai thì không đáp “Yes” được."),
    p2("câu hỏi phủ định", ["W", "Didn't you get my message about the deadline?"], "BM", ["No, my phone's been off since lunch.", "It's a massage chair.", "The line is very long."],
      "Chưa nhận được vì điện thoại tắt từ trưa. “Massage” gần âm với “message”."),
    p2("lời gợi ý", ["M", "Why don't you ask the librarian?"], "W", ["She's helping someone right now.", "Because it's quiet.", "I asked for tea."],
      "“Why don't you…?” là lời khuyên. Người nữ chưa hỏi được vì cô thủ thư đang bận."),
    p2("câu hỏi How", ["BW", "How did your exam go?"], "M", ["I'll know on Monday.", "By train, usually.", "It's a good example."],
      "Thứ Hai mới có kết quả nên chưa biết. “Example” gần âm với “exam”."),
    p2("lời nhờ", ["BM", "Could you show me how to renew my card?"], "W", ["Sure. Do you have your phone with you?", "The show was sold out.", "It's a new car."],
      "Đồng ý giúp và hỏi có mang điện thoại không. “Car” gần âm với “card”."),
    p2("câu hỏi có không", ["W", "Has the technician called you back yet?"], "BM", ["I'm still waiting.", "My back hurts.", "It's very technical."],
      "Vẫn đang chờ, tức là chưa gọi lại. Trong “my back hurts”, “back” là cái lưng."),
    p2("câu hỏi How late", ["M", "How late can I call the help desk?"], "BW", ["Someone is there all night.", "These clothes are new.", "Next to the entrance."],
      "Hỏi gọi được tới mấy giờ: có người trực suốt đêm. “Clothes” và “entrance” không liên quan tới giờ giấc."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("câu kể", ["BM", "I've been on hold for twenty-five minutes."], "W", ["Would you like me to try from my phone?", "Hold the door, please.", "It's only five miles."],
      "“On hold” là chờ máy. Người nữ ngỏ ý gọi giúp bằng máy của mình."),
    p2("câu kể", ["W", "The repair will cost more than a new one."], "M", ["Then it isn't worth it.", "A pair of gloves.", "I'd like one more, please."],
      "Sửa đắt hơn mua mới thì không đáng sửa. “A pair” gần âm với “repair”."),
    p2("câu hỏi đuôi", ["BW", "You couldn't extend my deadline by a day or two, could you?"], "BM", ["That depends on your reason.", "It's an extension cord.", "I left two days ago."],
      "Có cho thêm ngày hay không còn tùy lý do. “Extension cord” là dây điện nối dài."),
    p2("câu hỏi How come", ["M", "How come this novel is never on the shelf?"], "BW", ["Someone always has it out.", "She came by herself.", "The shelf is made of oak."],
      "Lúc nào cũng có người mượn nên không thấy trên kệ. “Herself” gần âm với “shelf”."),
    p2("câu hỏi có không", ["W", "Do you think the parents will object to the new timetable?"], "BM", ["Only the ones who start work early.", "The table is new.", "It's a strange object."],
      "Chỉ phụ huynh đi làm sớm mới phản đối. Trong “a strange object”, “object” là đồ vật."),
    p2("câu hỏi Who", ["BM", "Who's going to break it to the class that the trip is off?"], "W", ["I was hoping you would.", "Turn it off, please.", "We took a short break."],
      "“Break it to someone” là báo tin buồn. Người nữ mong người nam nói giùm."),
    p2("trả lời gián tiếp", ["BW", "Should I have the screen replaced under the warranty?"], "M", ["I'm afraid that dropping it isn't covered.", "It's a nice place.", "Behind the screen."],
      "Làm rơi thì bảo hành không chịu, tức là không được. “Place” gần âm với “replaced”."),
  ]),

  unit(S, "p3", 1, "A2", "doi-song", questions([
    ["Nơi nói chuyện", "Where most likely are the speakers?", ["At a library", "At a pet store", "At a school", "At an animal doctor's"], "Bà tìm sách, ông giữ sách giùm và “someone else has it at the moment”: thư viện."],
    ["Chi tiết", "What will the woman's son get for his birthday?", ["A dog", "A book", "A phone", "A bicycle"], "“A dog! But he has to read the book first.”"],
    ["Chi tiết", "What will the man do on Friday?", ["Call the woman", "Buy a present", "Close early", "Visit her son"], "Sách về vào thứ Sáu, và “I'll call you when it's here.”"],
  ], { audio: [
    ["W", "Hi. I'm looking for a book about dogs. My son is getting one for his birthday."], ["BM", "A book or a dog?"],
    ["W", "A dog! But he has to read the book first."], ["BM", "That's smart. We have a very good one, but someone else has it at the moment. It'll be back on Friday."],
    ["W", "Could you keep it for me?"], ["BM", "Of course. I'll call you when it's here."],
  ] })),
  unit(S, "p3", 2, "A2", "mua-sam", questions([
    ["Vấn đề", "What is wrong with the man's watch?", ["It has stopped", "It is too big", "It fell into water", "It is missing"], "“My watch has stopped.”"],
    ["Chi tiết", "How much does the man have to pay?", ["Eight dollars", "Eighteen dollars", "Eighty dollars", "Nothing"], "“It's eight dollars, and I can do it while you wait.”"],
    ["Chi tiết", "Who did the watch belong to?", ["The man's father", "The man's brother", "The woman's uncle", "A customer"], "“It was my father's.”"],
  ], { audio: [
    ["M", "Good morning. My watch has stopped. It says ten past four, and it isn't."], ["BW", "Let me have a look. Ah, that's easy. It needs a new battery."],
    ["M", "Oh, good. I was afraid that it was broken. It was my father's."], ["BW", "It's a beautiful piece. It's eight dollars, and I can do it while you wait."],
    ["M", "Wonderful. How long will it take?"], ["BW", "You can count to a hundred. Slowly."],
  ] })),
  unit(S, "p3", 3, "B1", "doi-song", questions([
    ["Chi tiết", "What does the woman want to learn?", ["To play the piano", "To speak Spanish", "To drive a car", "To dance"], "“I'd like to learn the piano.”"],
    ["Vấn đề", "What is the woman worried about?", ["Her age", "The price", "The noise", "The time"], "“I'm sixty-eight. Isn't it too late?”"],
    ["Việc sắp làm", "What will the woman do on Wednesday?", ["Have her first lesson", "Buy an instrument", "Go to a concert", "Meet her grandchildren"], "“Come on Wednesday at four for a first lesson.”"],
  ], { audio: [
    ["BW", "Hello. I'd like to learn the piano. But I should tell you that I'm sixty-eight. Isn't it too late?"], ["M", "Not at all. Our oldest student is eighty-three. She plays much better than I dance."],
    ["BW", "I've had a piano at home for forty years. So far, I've only dusted it."], ["M", "Then your fingers already know where everything is. Do you have a favorite song?"],
    ["BW", "Yes. My mother used to sing it. I don't even know what it's called."], ["M", "Come on Wednesday at four for a first lesson. Hum it for me, and we'll start with that."],
  ] })),
  unit(S, "p3", 4, "B1", "cong-nghe", questions([
    ["Lý do gọi", "Why is the man calling?", ["His coffee machine shows a foreign language", "His coffee tastes bad", "His machine is too loud", "His order has not arrived"], "“It's talking to me in Finnish”: màn hình máy pha hiện tiếng Phần Lan."],
    ["Chi tiết", "What did the man do before he called?", ["He pressed every button", "He read the instructions", "He asked his neighbor", "He turned the machine off"], "“I've pressed every button that I could find.”"],
    ["Chi tiết", "What does the woman tell the man to do?", ["Hold two buttons down", "Send the machine back", "Buy a new cable", "Learn a few words"], "“Hold the first and the last button down for five seconds.”"],
  ], { audio: [
    ["W", "Morning Star Coffee Machines, good morning. How can I help you?"], ["BM", "Good morning. My new machine works, but it's talking to me in Finnish. At least, I think that it's Finnish."],
    ["W", "What does it say on the screen?"], ["BM", "“Tyhjennä.” I've pressed every button that I could find. Now it's asking me something, and I'm afraid to say yes."],
    ["W", "It only wants you to empty the water. Hold the first and the last button down for five seconds. Do you see a small flag?"], ["BM", "Yes! There it is. Oh, that's much better. It says, “Good morning, Kevin.”"],
  ] })),
  unit(S, "p3", 5, "B1", "doi-song", questions([
    ["Nơi làm việc", "Where do the speakers most likely work?", ["At a school", "At a museum", "At a bus company", "At a fire station"], "“The children”, “my class”: hai giáo viên."],
    ["Vấn đề", "What is the problem?", ["The bus is not coming", "The museum is closed", "A child is missing", "It is snowing"], "“The bus company just called. Their driver is ill.”"],
    ["Việc sắp làm", "What will the speakers do instead?", ["Visit the fire station on foot", "Show a film", "Take a train", "Have an early lunch"], "“The fire station is only ten minutes away on foot.”"],
  ], { audio: [
    ["W", "The bus company just called. Their driver is ill, and they don't have anyone else. We can't go to the museum."], ["M", "Oh no. The children have been talking about it for weeks. Forty of them are standing out there with their lunch bags."],
    ["W", "We need something else, and we need it in five minutes."], ["M", "The fire station is only ten minutes away on foot. My cousin works there."],
    ["W", "Would they let us in? Forty children?"], ["M", "I'll call him now. Last time, he let my class try on the helmets. I'm still finding one or two of them who don't want to do anything else."],
  ] })),
  unit(S, "p3", 6, "B1", "mua-sam", questions([
    ["Chi tiết", "What is the man returning?", ["A tent", "A raincoat", "A sleeping bag", "A pair of boots"], "“I bought this tent from you in June.”"],
    ["Chi tiết", "How did the man find out about the problem?", ["It rained on his trip", "He read a review", "His friend told him", "He washed it"], "“It rained on the second night, inside and outside.”"],
    ["Chi tiết", "What does the woman offer the man?", ["A better product for the same price", "Half of his money", "A free trip", "A repair kit"], "“Take this one instead. It's more expensive, but you won't pay the difference.”"],
  ], { audio: [
    ["M", "Good afternoon. I bought this tent from you in June. It says “waterproof” on the bag."], ["BW", "And it isn't?"],
    ["M", "It rained on the second night, inside and outside. My daughter woke up because her shoes were swimming."], ["BW", "I'm so sorry. That must have been awful. Do you still have the receipt?"],
    ["M", "I do, but you can't read it anymore. It was in the tent."], ["BW", "I believe you. Take this one instead. It's more expensive, but you won't pay the difference. I've slept in it myself, in Scotland, in April."],
    ["M", "Then it's been tested."],
  ] })),
  unit(S, "p3", 7, "B1", "doi-song", questions([
    ["Nơi làm việc", "Where do the speakers work?", ["At a library", "At a restaurant", "At a newspaper", "At a cinema"], "“Our readers”, “the shelves”: hai người làm ở thư viện."],
    ["Vấn đề", "What are people complaining about?", ["Students who talk and eat", "Books that are missing", "Chairs that are broken", "Rooms that are cold"], "“The students eat chips and talk.”"],
    ["Chi tiết", "What do the speakers decide to do?", ["Open a room where talking is allowed", "Close earlier", "Hire a guard", "Put up more signs"], "“We give them a room of their own, where they can talk.”"],
  ], { audio: [
    ["W", "Three more complaints this morning. Our readers say that the students eat chips and talk."], ["BM", "I know. I put up a sign that said “Quiet, please.” Somebody drew a smile on it."],
    ["W", "I don't want to send them away. Where else can they go after school? It's raining, and they're doing their homework together."], ["BM", "What about the room behind the shelves with the old newspapers? Nobody has opened that door in years."],
    ["W", "We could move the newspapers to the cellar. Then we give them a room of their own, where they can talk."], ["BM", "And eat chips."], ["W", "And sweep the floor on Fridays."],
  ] })),
  unit(S, "p3", 8, "B1", "mua-sam", questions([
    ["Vấn đề", "What is the woman's problem?", ["The warranty ended yesterday", "The refrigerator is too small", "She has lost the receipt", "The store has closed"], "“The two years were over yesterday”: vừa hết bảo hành hôm qua."],
    ["Chi tiết", "What does the man find in the computer?", ["An earlier call", "A wrong address", "A second order", "An unpaid bill"], "“I can see that you called us last Tuesday and waited for nineteen minutes.”"],
    ["Việc sắp làm", "What will happen tomorrow?", ["Someone will repair the refrigerator", "The woman will buy a new one", "The man will call again", "A new receipt will be sent"], "“A technician will be with you tomorrow morning, and you won't pay a cent.”"],
  ], { audio: [
    ["W", "Hello. My refrigerator has stopped working, and I've just looked at the papers. The two years were over yesterday. I suppose that I'm out of luck."], ["BM", "Yesterday? Let me check. When did the problem start?"],
    ["W", "About a week ago. I tried to call, but nobody picked up, and then my soup was burning."], ["BM", "Just a moment. I can see that you called us last Tuesday and waited for nineteen minutes."],
    ["W", "That's right. I know your music by heart now."], ["BM", "Then you were in time, and we weren't. A technician will be with you tomorrow morning, and you won't pay a cent."],
    ["W", "Thank you! Do you like soup?"],
  ] })),
  unit(S, "p3", 9, "B2", "doi-song", questions([
    ["Ý chính", "What are the speakers discussing?", ["Whether students may use phones", "How to choose new books", "When to start the school year", "Who should teach math"], "Ba người bàn có nên cấm điện thoại ở trường."],
    ["Vấn đề", "What is the second woman concerned about?", ["Parents want to reach their children", "Phones are expensive", "Teachers are too busy", "The lockers are too small"], "“Some parents panic if they can't reach their child for an hour.”"],
    ["Chi tiết", "What do the speakers agree to do?", ["Try a new rule for one month", "Buy phones for everyone", "Ask the city for advice", "Wait until next year"], "“Let's try it for a month, and then ask the students what they think.”"],
  ], { audio: [
    ["M", "I watched the lunch break today. Two hundred students, and the only sound was my own soup."], ["W", "That's why I'd like them to put their phones in their lockers until two o'clock."],
    ["BW", "I like the idea, but I'll be the one who answers the calls. Some parents panic if they can't reach their child for an hour."], ["W", "They can call the front desk. That's how my mother did it."],
    ["M", "And what about the teachers? If I ask a boy to put his phone away while mine is lying on my desk, he'll laugh at me."], ["W", "Then ours go into a box as well. Starting with mine."],
    ["BW", "All right. Let's try it for a month, and then ask the students what they think."], ["M", "They'll have to talk to us to tell us. That's already something."],
  ] })),
  unit(S, "p3", 10, "B2", "cong-viec", questions([
    ["Lý do", "Why does the man want to talk to the woman?", ["Her phone calls are very long", "She was late for work", "A customer complained about her", "She has asked for more money"], "“The average call here takes four minutes. Yours take eleven.”"],
    ["Chi tiết", "What did the man notice about the woman's customers?", ["They do not call a second time", "They are older than others", "They buy more products", "They call at night"], "“Your customers never call back.”"],
    ["Hàm ý", "What does the man imply when he says, “I've been counting the wrong thing”?", ["Long calls can be useful", "The computer is broken", "He made a mistake in the bill", "There are too few workers"], "Ông chỉ đếm số phút mà quên đếm số lần khách phải gọi lại. Gọi lâu mà xong hẳn thì lại tốt hơn."],
  ], { audio: [
    ["BM", "Sit down, Joan. I've been looking at the numbers. The average call here takes four minutes. Yours take eleven."], ["BW", "I know. I'm sorry. People tell me things. Yesterday, a man wanted to know how to clean his oven, and it turned out that his wife had always done it. She died in the spring."],
    ["BM", "I'm not finished. I looked at something else, too. Most people call us two or three times about the same problem. Your customers never call back."], ["BW", "Well, by then, the oven is clean."],
    ["BM", "I've been counting the wrong thing. Would you train the new people for a few weeks?"], ["BW", "I'd love to. But I warn you, it'll take a while."],
  ] })),
  unit(S, "p3", 11, "B2", "cong-viec", questions([
    ["Mục đích", "Why did the student come to see the professor?", ["She wants to change her topic", "She wants a better grade", "She has lost her notes", "She needs a letter for a job"], "“I think that I have to find a new topic.”"],
    ["Lý do", "What happened last week?", ["Someone published a book on the same subject", "The library lost a map", "The student was ill", "The deadline was changed"], "“Last week, someone in Dublin published a book about exactly the same bridges.”"],
    ["Chi tiết", "What does the professor suggest?", ["Contacting the author", "Reading more slowly", "Moving to Dublin", "Writing about ships"], "“Write to her. Tell her what you've found.”"],
  ], { audio: [
    ["W", "Professor Lloyd, do you have a minute? I think that I have to find a new topic."], ["BM", "After eight months? What's happened?"],
    ["W", "Last week, someone in Dublin published a book about exactly the same bridges. Four hundred pages. I read it in one night, and then I cried."], ["BM", "Did she find the letters from the engineer's wife? The ones that you showed me?"],
    ["W", "No. She writes that nothing is known about his family."], ["BM", "Then you have something that she doesn't. Write to her. Tell her what you've found."],
    ["W", "Won't she be annoyed?"], ["BM", "In thirty years, I've met only four people who wanted to talk about my subject. I've married one of them."],
  ] })),
  unit(S, "p3", 12, "B2", "doi-song", questions([
    ["Chi tiết", "Where did the man find the book?", ["In his father's desk", "On a train", "In a bookstore", "In his garden"], "“I was cleaning out my father's desk, and I found this.”"],
    ["Hàm ý", "What does the man mean when he says, “I've brought my checkbook”?", ["He expects to pay a large fine", "He wants to buy a book", "He would like to work there", "He has lost his library card"], "Sách trễ năm mươi hai năm nên ông tưởng sẽ bị phạt rất nhiều tiền."],
    ["Chi tiết", "What does the woman ask for instead of money?", ["The story of the book", "A second book", "A photo of the desk", "Help with the shelves"], "“Would you write down how it came back to us?”"],
  ], { audio: [
    ["M", "Good morning. I was cleaning out my father's desk, and I found this. It belongs to you. I'm afraid it's a little late."], ["W", "Let me see the stamp. May 1974. That's fifty-two years."],
    ["M", "I've brought my checkbook."], ["W", "Oh, please put it away. We stopped taking fines years ago. “Stars of the Southern Sky.” Did he travel?"],
    ["M", "Never. He drove a milk truck. But every summer, he put us on the roof of it and showed us the stars. I always wondered how he knew all their names."], ["W", "Would you write down how it came back to us? I'd like to put the page inside the book."],
    ["M", "Then I'd like to borrow it first. Legally, this time."],
  ] })),
  unit(S, "p3", 13, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers discussing?", ["Whether to sell parts for old products", "How to clean a kitchen", "Where to build a new factory", "Which toaster to buy"], "Công ty bàn có nên bán linh kiện để khách tự sửa máy nướng bánh."],
    ["Vấn đề", "What is the man worried about?", ["Selling fewer new products", "Hiring more engineers", "Paying higher taxes", "Losing his job"], "“If people can repair their toasters, they won't buy new ones.”"],
    ["Hàm ý", "Why does the woman mention her grandmother's mixer?", ["To show that lasting products win trust", "To describe an old recipe", "To complain about old machines", "To suggest a birthday present"], "Cái máy bền sáu mươi năm khiến cả nhà cô chỉ mua hãng đó: hàng sửa được thì người ta tin."],
  ], { audio: [
    ["M", "You want us to sell a heating wire for four dollars? If people can repair their toasters, they won't buy new ones."], ["W", "They write to us every week, Greg. They don't want a new toaster. They want the old one to work."],
    ["M", "And how do we live on four dollars?"], ["W", "I still have my grandmother's mixer. It's sixty years old, and I can get every part for it. Guess which company makes my kettle. And my oven. And my mother's."],
    ["M", "The same one, I suppose."], ["W", "Nobody in my family has ever looked at another brand. How much would you pay for an advertisement like that?"],
    ["M", "All right. Let's begin with the three parts that break most often."],
  ] })),

  unit(S, "p4", 1, "A2", "doi-song", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Students", "Shoppers", "Bus drivers", "Hotel guests"], "“Good morning, students.”"],
    ["Chi tiết", "What is different today?", ["Sports classes will be inside", "Lunch will be late", "There is no school", "The library is closed"], "“All sports classes will be in the hall today.”"],
    ["Chi tiết", "What did somebody lose?", ["A shoe", "A hat", "A key", "A book"], "“We found one blue shoe in the yard.”"],
  ], { audio: [["BW", "Good morning, students. This is Ms. Barnes with today's news. It snowed last night, so please walk slowly on the stairs outside. All sports classes will be in the hall today. For lunch, there's tomato soup or fish. And now, a strange question. We found one blue shoe in the yard. Only one. If you came to school with two shoes and you have only one now, please come to my office. Have a warm day."]] })),
  unit(S, "p4", 2, "A2", "doi-song", questions([
    ["Nơi làm việc", "Where does the speaker work?", ["At a library", "At an airport", "At a travel agency", "At a bookstore"], "“This is Ben from the city library.”"],
    ["Chi tiết", "What did the speaker find in a book?", ["A plane ticket", "A letter", "A photo", "Some money"], "“We found a plane ticket to Rome.”"],
    ["Chi tiết", "By what time should Ms. Novak come?", ["Six o'clock", "Seven o'clock", "Nine o'clock", "Noon"], "“We're here until six o'clock tonight.”"],
  ], { audio: [["M", "Hello, Ms. Novak. This is Ben from the city library. You brought back three books yesterday. Thank you for that. In one of them, we found a plane ticket to Rome. I hope that you're sitting down, because the ticket is for tomorrow morning! We're here until six o'clock tonight. If you can't come before then, please call me, and I'll put it in your mailbox on my way home. It was on page ninety-one, by the way. So you still have half of the story in front of you."]] })),
  unit(S, "p4", 3, "B1", "cong-nghe", questions([
    ["Vấn đề", "Why can the call not be answered right away?", ["Everyone is busy", "It is a holiday", "The number is wrong", "The office is moving"], "“All of our colleagues are helping other customers.”"],
    ["Chi tiết", "What does the speaker suggest doing first?", ["Switching the machine off and on", "Reading the instructions", "Checking the bill", "Calling the store"], "“Turn it off, count to ten, and turn it on again.”"],
    ["Chi tiết", "What happens if callers press one?", ["Someone will call them back", "They will hear music", "They will get a discount", "They will reach the manager"], "“Press one, and we'll call you back within the hour.”"],
  ], { audio: [["W", "Thank you for calling Brightway Internet. All of our colleagues are helping other customers at the moment. There are nine people in front of you. While you wait, you could try something that solves half of all problems. Find the small white box with the green lights. Turn it off, count to ten, and turn it on again. Did it work? Then you can hang up, and we wish you a lovely day. If it didn't, you don't have to listen to our music. Press one, and we'll call you back within the hour. Your place in the line won't be lost."]] })),
  unit(S, "p4", 4, "B1", "doi-song", questions([
    ["Nơi nói chuyện", "Where most likely are the listeners?", ["In a language class", "In a candy store", "In a bank", "In a kitchen"], "“Welcome to Portuguese for beginners.”"],
    ["Chi tiết", "What happens when someone makes a mistake?", ["A piece of candy goes into the jar", "The person has to pay", "The class starts again", "The teacher writes it down"], "“For every mistake, I'll put one piece of candy into this jar.”"],
    ["Hàm ý", "What does the speaker want the listeners to understand?", ["Mistakes are welcome", "Sweets are unhealthy", "The course is difficult", "Everyone must be on time"], "Càng sai nhiều thì cuối tuần càng có nhiều kẹo ăn, nên cứ mạnh dạn nói."],
  ], { audio: [["BM", "Good evening, and welcome to Portuguese for beginners. My name is Rui. You're probably nervous. You're afraid of saying something wrong. So let me show you this jar. It's empty now. For every mistake, I'll put one piece of candy into this jar. On Friday, we'll open it and eat everything together. Last year, I had a very careful group. They hardly said a word, and on Friday, there were three pieces for eleven people. It was a sad evening. So please, don't be careful. Be brave, be wrong, and think of Friday. Now, turn to your neighbor and say hello. Any way you like."]] })),
  unit(S, "p4", 5, "B1", "mua-sam", questions([
    ["Ý chính", "What is being advertised?", ["Backpacks", "Shoes", "Tents", "Watches"], "“A Tern backpack”: quảng cáo ba lô."],
    ["Chi tiết", "What does the company promise?", ["To repair its products for free", "To deliver within a day", "To lower its prices", "To buy back old products"], "“If it breaks, we'll repair it. Free of charge, for as long as you live.”"],
    ["Chi tiết", "What does the company ask its customers to send?", ["A story", "A receipt", "A drawing", "A payment"], "“Just put a note in the pocket and tell us where it's been.”"],
  ], { audio: [["BW", "It has been up a mountain. It has been under a bus. It has been a pillow, an umbrella, and once, for a very short time, a boat. A Tern backpack isn't made to look good in a shop. It's made to look good in twenty years. And if it breaks, we'll repair it. Free of charge, for as long as you live. You don't need a receipt, and you don't need an excuse. Just put a note in the pocket and tell us where it's been. We read every one of them, usually at lunch, and usually out loud. Tern. Carry on."]] })),
  unit(S, "p4", 6, "B1", "doi-song", questions([
    ["Chủ đề", "What is the news report about?", ["A library in a supermarket", "A new kind of bread", "A bookstore that has closed", "A school for cashiers"], "Kệ sách mượn miễn phí đặt giữa bánh mì và sữa trong siêu thị."],
    ["Chi tiết", "Who had the idea?", ["A cashier", "A librarian", "A teacher", "A customer"], "“The idea came from Mieke Bos, who works at the checkout.”"],
    ["Chi tiết", "What does Ms. Bos do for some customers?", ["She reads the first page to them", "She carries their bags", "She writes letters", "She bakes cakes"], "“She reads them the first page while she's scanning their potatoes.”"],
  ], { audio: [["M", "The library in the town of Elst closed three years ago. Today, the people of Elst borrow more books than ever before. You'll find them in the supermarket, between the bread and the milk. The idea came from Mieke Bos, who works at the checkout. “People told me that they had no time to go to a library,” she says. “But everybody has to buy bread.” There are eight hundred books, and nobody pays for them. You take one, and you bring it back with your empty bottles. And if a customer can't decide, Ms. Bos is happy to help. She reads them the first page while she's scanning their potatoes. The line gets a little longer, but so far, nobody has complained."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Teachers", "Doctors", "Radio hosts", "Parents"], "“Your students”, “ask your class a question”: giáo viên."],
    ["Chi tiết", "According to the speaker, what do most people do after a question?", ["They wait for only one second", "They repeat the question", "They write on the board", "They look at the clock"], "“Most of us wait for about one second.”"],
    ["Chi tiết", "What are the listeners asked to do now?", ["Practice being silent", "Write down five questions", "Leave the room", "Choose a partner"], "“I'm going to ask you a question, and then nobody will say a word for seven seconds.”"],
  ], { audio: [["W", "You ask your class a question. Then what happens? I've sat at the back of a lot of classrooms with a stopwatch, and I can tell you. Most of us wait for about one second. Then we get nervous, and we answer it ourselves, or we pick the girl who always knows. One second! You couldn't find your own glasses in one second. Now try something. Wait for seven. It feels like a week. Somebody will cough. But around the fifth second, a hand goes up that you've never seen before. It belongs to a child who needed time, not help. So let's practice, because it's harder than it sounds. I'm going to ask you a question, and then nobody will say a word for seven seconds. Ready?"]] })),
  unit(S, "p4", 8, "B2", "du-lich", questions([
    ["Nơi nói chuyện", "Where is the talk taking place?", ["In an old library", "In a prison", "In a farmhouse", "In a paper factory"], "“These shelves are five hundred years old”, “the books”: thư viện cổ."],
    ["Lý do", "Why were the books on chains?", ["They were extremely valuable", "They were dangerous", "They were very heavy", "They were for sale"], "“One of these books cost as much as a farm.”"],
    ["Chi tiết", "What can the visitors do?", ["Turn one page", "Take a book home", "Remove the chains", "Take photos with a flash"], "“Each of you may turn one page.”"],
  ], { audio: [["BM", "Watch your heads, please. People were shorter when this door was built. These shelves are five hundred years old, and so are most of the books. You'll notice the chains. Visitors often ask me whether the books were dangerous. Some of them were, I suppose. But the real reason is simpler. One of these books cost as much as a farm. If you left it lying around, somebody would walk out with your farm under his arm. So the reader came to the book, and not the other way around. Now, this one here is a copy. It was made last year, with the same kind of paper and the same kind of ink. Each of you may turn one page. Slowly, please. Listen to it. That's what reading used to sound like."]] })),
  unit(S, "p4", 9, "B2", "cong-viec", questions([
    ["Vai người nói", "Who most likely is the speaker?", ["The owner of a company", "A cook in a restaurant", "A lawyer", "A museum guide"], "“My grandfather started this company”, “we make pans”: người chủ hãng làm chảo."],
    ["Chi tiết", "What was in the package?", ["A pan with a broken handle", "A letter from a lawyer", "A new recipe", "A wedding photo"], "“Inside was one of our pans, and the handle had come off.”"],
    ["Chi tiết", "What did the company do with the old pan?", ["It hung it on the wall", "It sold it to a museum", "It threw it away", "It melted it down"], "“The old one hangs in our entrance hall.”"],
  ], { audio: [["W", "My grandfather started this company, and he had a big mouth. We make pans, and on every box, he printed the words “Good forever.” My lawyer hates those words. Two years ago, a package arrived from a village in Portugal. Inside was one of our pans, and the handle had come off. There was a note as well. “I bought this in 1969,” it said, “and I have made soup in it almost every day. You wrote “forever.” It has been fifty-five years.” We had a meeting about it. My lawyer talked for a long time. Then I walked down to the factory, and I sent her a new one, with a card that said, “Sorry. Please try again.” The old one hangs in our entrance hall. New employees ask about it on their first day, and that's all the training they need."]] })),
  unit(S, "p4", 10, "B2", "doi-song", questions([
    ["Vai người nói", "What is the speaker's job?", ["He takes care of the school building", "He is the principal", "He teaches history", "He writes speeches"], "“I'm the man with the keys”, “I've repaired your lockers”: người trông coi trường."],
    ["Chi tiết", "What do the students leave behind every summer?", ["Things in their lockers", "Messages on the board", "Bicycles in the yard", "Books in the library"], "“Every July, I empty your lockers.”"],
    ["Chi tiết", "What advice does the speaker give?", ["Learn people's names", "Work harder", "Travel far away", "Save money"], "“Wherever you go, learn the name of the person who has the keys.”"],
  ], { audio: [["BM", "I've never held a microphone before, so forgive me if I shout. Most years, a famous person stands here. This year, you asked for me, and I'm the man with the keys. I've repaired your lockers and mopped up your soup. I'm not going to tell you to follow your dreams. Every July, I empty your lockers, and I've seen where the dreams end up. Between a gym shoe and a banana, usually. But I'll tell you what I've learned from thirty years of doors. The people who said “Good morning, Frank” weren't always the best students. But they're the ones who come back to visit. So here's my advice. Wherever you go, learn the name of the person who has the keys. That's all. Now throw your hats, and please pick them up afterward."]] })),
];
