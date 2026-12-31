import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-11";

export const de11Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "doi-song", [
    p5("Giới từ", "The cows stay outside ___ the summer.", ["in", "on", "at", "of"], "Mùa trong năm đi với “in”: “in the summer”."),
    p5("So sánh", "These tomatoes are ___ than the ones in the shop.", ["sweeter", "sweet", "sweetest", "sweetly"], "Có “than” là so sánh hơn: “sweeter”."),
    p5("Thì của động từ", "My parents ___ this house ten years ago.", ["bought", "buy", "have bought", "are buying"], "“Ten years ago” là mốc đã qua nên dùng quá khứ: “bought”."),
    p5("Lượng từ", "There are ___ eggs in the basket.", ["some", "any", "much", "a little"], "Câu khẳng định, “eggs” đếm được: “some eggs”."),
    p5("Cụm động từ", "Please turn ___ the light when you leave the room.", ["off", "of", "at", "to"], "Tắt đèn là “turn off the light”. “Of” chỉ gần chữ."),
    p5("Từ nối", "The box is ___ heavy that I cannot carry it.", ["so", "very", "too", "enough"], "“So heavy that…” là nặng đến mức. “Too heavy” đi với “to carry”."),
    p5("Đại từ", "The architect showed us ___ drawings.", ["her", "she", "hers", "herself"], "Trước danh từ “drawings” cần “her”."),
    p5("Vốn từ", "We get milk from ___.", ["cows", "crows", "clouds", "coats"], "Sữa từ con bò: “cows”. “Crows” là con quạ."),
    p5("Từ nối", "The house stays warm ___ it has thick walls.", ["because", "but", "or", "until"], "Tường dày là lý do nhà ấm: “because”."),
    p5("Động từ khuyết thiếu", "___ you help me carry this table, please?", ["Could", "May", "Shall", "Are"], "Nhờ người khác giúp thì dùng “Could you…?”"),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Câu bị động", "Cheese ___ on this farm for two hundred years.", ["has been made", "has made", "is making", "makes"], "Phô mai được làm ra, và việc này kéo dài tới nay: “has been made”."),
    p5("Vốn từ", "Solar panels ___ sunlight into electricity.", ["turn", "burn", "learn", "earn"], "“Turn A into B” là biến cái này thành cái kia."),
    p5("Loại từ", "The kitchen was designed so that everything is ___ to reach.", ["easy", "easily", "ease", "easiness"], "Sau “is” cần tính từ: “easy to reach” là dễ với tới."),
    p5("Câu điều kiện", "If we had more land, we ___ more trees.", ["would plant", "will plant", "planted", "have planted"], "Điều không có thật ở hiện tại: “if we had…, we would plant…”"),
    p5("Từ nối", "The builders finished the roof ___ it started to rain.", ["before", "during", "despite", "unless"], "“Before” đi với cả câu. “During” và “despite” chỉ đi với danh từ."),
    p5("Giới từ", "Farmers depend ___ the weather.", ["on", "in", "of", "at"], "“Depend on” là phụ thuộc vào."),
    p5("Đại từ quan hệ", "She is the designer ___ lamp won first prize.", ["whose", "who", "which", "whom"], "Cái đèn của cô ấy: “whose lamp”."),
    p5("Dạng V-ing", "I am not used to ___ up so early.", ["getting", "get", "got", "be getting"], "“Be used to” là quen với, theo sau là V-ing."),
    p5("Loại từ", "The price includes the ___ of the old windows.", ["removal", "remove", "removed", "remover"], "Giữa “the” và “of” cần danh từ chỉ việc tháo đi: “removal”."),
    p5("Đại từ", "You don't have to push the door. It closes by ___.", ["itself", "it", "its", "own"], "“By itself” là tự nó, không cần ai làm."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The barn is in ___ good condition for its age.", ["remarkably", "remarkable", "remark", "remarked"], "Bổ nghĩa cho tính từ “good” cần trạng từ: “remarkably good”."),
    p5("Vốn từ", "The company plans to ___ its dependence on oil.", ["reduce", "produce", "deduce", "seduce"], "Giảm sự phụ thuộc là “reduce its dependence”."),
    p5("Câu điều kiện", "___ the new windows been installed earlier, we would have saved a lot of money.", ["Had", "If", "Have", "Were"], "Bỏ “if” thì đảo “had” lên đầu: “Had the new windows been installed…”"),
    p5("Đại từ quan hệ", "The building, ___ was designed by a student, has won three prizes.", ["which", "that", "what", "where"], "Mệnh đề nằm giữa hai dấu phẩy dùng “which”, không dùng “that”."),
    p5("Giới từ", "The soil in this valley is rich ___ minerals.", ["in", "of", "by", "on"], "“Rich in” là giàu, chứa nhiều."),
    p5("Đảo ngữ", "Only after the test ___ how much heat the house was losing.", ["did we realize", "we realized", "we did realize", "realized we"], "“Only after…” đứng đầu câu thì đảo trợ động từ: “did we realize”."),
    p5("Giới từ", "The farm has been run ___ the same family for five generations.", ["by", "from", "in", "of"], "Câu bị động, người làm đi với “by”."),
    p5("Từ nối", "The design is simple, ___ elegant.", ["yet", "unless", "despite", "nor"], "“Simple, yet elegant” là đơn giản mà vẫn đẹp."),
    p5("Thể giả định", "The architect recommended that the wall ___ moved.", ["be", "being", "been", "to be"], "Sau “recommend that” dùng nguyên thể: “be moved”."),
    p5("Phân từ", "This year's harvest was far smaller than ___.", ["expected", "expecting", "expect", "expectation"], "“Than expected” là so với điều đã được dự tính."),
  ]),

  unit(S, "p6", 1, "A2", "mua-sam", blanks({
    form: "thong-bao", title: "Fresh eggs",
    body: ["Take as many eggs as you need, and put the money [1] the red box. One egg costs thirty cents. [2]",
      "Please bring back [3] empty boxes. We can use them again.",
      "The hens like visitors, but please do not [4] them any bread. They have already had breakfast. They will tell you that they haven't."],
  }, [
    ["Giới từ", ["into", "out", "from", "of"], "“Put something into a box” là bỏ vào hộp."],
    ["Chọn câu", ["We cannot always be here, so we trust you.", "Our neighbor sells flowers in town.", "Red is a beautiful color.", "There were no eggs last year."], "Không có ai đứng bán, khách tự bỏ tiền: chủ tin khách."],
    ["Đại từ", ["your", "you", "yours", "yourself"], "Trước “empty boxes” cần “your”."],
    ["Dạng động từ", ["give", "giving", "to give", "gave"], "Sau “do not” là động từ nguyên thể: “do not give”."],
  ])),
  unit(S, "p6", 2, "B1", "cong-nghe", blanks({
    form: "email", title: "Your roof has started work", meta: [["From", "Bright Roof"], ["To", "Ada and Felix Okafor"]],
    body: ["Dear Ms. and Mr. Okafor,", "Your solar panels [1] yesterday at noon. By the evening, they had made enough electricity for eleven loads of laundry. [2]",
      "On sunny days, you will make more than you need. The rest goes to your neighbors, and you will be paid [3] it.",
      "Please do not try to clean the panels [4]. The rain will do that for you, and it never falls off the roof.", "Bright Roof"],
  }, [
    ["Câu bị động", ["were connected", "connected", "connect", "are connecting"], "Tấm pin được người thợ nối điện: “were connected”."],
    ["Chọn câu", ["You can follow this on the little screen in your hall.", "Laundry should be washed at sixty degrees.", "The panels will be delivered next month.", "We do not work on roofs."], "“This” là lượng điện làm ra. Tấm pin đã chạy rồi nên không thể tháng sau mới giao."],
    ["Giới từ", ["for", "of", "to", "at"], "“Be paid for something” là được trả tiền cho cái gì."],
    ["Đại từ", ["yourselves", "you", "your", "himself"], "Viết cho hai người: “yourselves” là tự hai người làm."],
  ])),
  unit(S, "p6", 3, "B1", "cong-viec", blanks({
    form: "bai-bao", title: "Number 7 comes home",
    body: ["Every chair that Ida Holm builds has a number and a birthday. If something breaks, the owner can send it back, and she repairs it [1] free. [2]",
      "“A chair should be older than the person [3] is sitting on it,” says Holm.",
      "Last week, number 7 came back after forty-one years. It had been bitten by three dogs and [4] by two children. Holm gave it a new leg and sent it home the next day. She did not touch the paint."],
  }, [
    ["Giới từ", ["for", "at", "by", "in"], "“For free” là miễn phí."],
    ["Chọn câu", ["She does not sell many, but she knows each of them.", "She has never met a customer.", "Tables are more difficult to build.", "Her birthday is in March."], "Ghế nào cũng có số và ngày sinh, nên bà nhớ từng cái."],
    ["Đại từ quan hệ", ["who", "whose", "whom", "what"], "Thay cho người và làm chủ ngữ của “is sitting”: “who”."],
    ["Phân từ", ["painted", "paint", "painting", "painter"], "Song song với “bitten”: “had been bitten… and painted”."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Those are not corridors", meta: [["From", "Lund and Park Architects"], ["To", "Parents of Hillside School"]],
    body: ["Dear parents,", "Many of you have asked us why the corridors in the new school building will be so [1]. The answer is simple. They are not corridors. [2]",
      "We spent a week in the old building [3] drawing a single line. We saw children who were sitting on the stairs, standing in corners, and leaning on radiators. They were explaining math to each other.",
      "Children, [4], do not learn only when somebody is standing in front of them. We would like to give them a place for the rest.", "Lund and Park Architects"],
  }, [
    ["Loại từ", ["wide", "widely", "width", "widen"], "Sau “be so” cần tính từ: “wide” là rộng."],
    ["Chọn câu", ["They are rooms in which children can meet, read, and argue.", "They will be painted next summer.", "The old building will be sold.", "Every classroom has a number."], "“They” là các hành lang vừa nói. Câu này cho biết chúng thật ra là gì."],
    ["Từ nối", ["before", "unless", "despite", "because of"], "Họ quan sát cả tuần rồi mới vẽ: “before drawing a single line”."],
    ["Từ nối", ["after all", "in case", "as well as", "even though"], "“After all” là suy cho cùng, nhắc lại điều ai cũng biết."],
  ])),

  unit(S, "p7", 1, "A2", "doi-song", questions([
    ["Chi tiết", "What can people get for free?", ["Something that is good for gardens", "A ride on a horse", "Fresh vegetables", "Old shoes"], "“Our horses make it every day, and your roses will love it.”: phân ngựa bón cây."],
    ["Chi tiết", "What should people bring?", ["Their own bags", "Some roses", "Money", "Food for the horses"], "“Please bring your own bags.”"],
  ], { passage: { form: "thong-bao", title: "Free! As much as you can carry", body: ["Our horses make it every day, and your roses will love it.", "Please bring your own bags. The big pile is behind the barn. You cannot miss it. Just follow your nose."] } })),
  unit(S, "p7", 2, "A2", "doi-song", questions([
    ["Suy luận", "What does Leo want to do?", ["Paint a wall", "Cook some soup", "Buy a blender", "Clean the basement"], "Anh hỏi tên màu sơn và còn sơn không, vì súp văng lên tường."],
    ["Hàm ý", "At 3:18, what does Leo most likely mean when he writes, “Could you make it seven”?", ["He needs more time", "He will be home late", "He wants to eat later", "He has cooked for seven people"], "Mia nói sáu giờ về. Leo xin bảy giờ để kịp sơn lại bức tường."],
  ], { passage: { form: "tin-nhan", body: ["Leo (3:12): What's the name of the color in our kitchen?", "Mia (3:13): Winter White. Why?", "Leo (3:14): Do we have any left?", "Mia (3:15): Half a can, in the basement. What happened?", "Leo (3:16): The blender was open. It was tomato soup.", "Mia (3:17): I'll be home at six.", "Leo (3:18): Could you make it seven?"] } })),
  unit(S, "p7", 3, "A2", "mua-sam", questions([
    ["Chi tiết", "What can visitors pick in August?", ["Plums", "Cherries", "Apples", "Strawberries"], "Bảng ghi mận vào tháng Tám."],
    ["Chi tiết", "Which fruit can be picked for the longest time?", ["Apples", "Plums", "Cherries", "Strawberries"], "Chỉ có táo kéo dài hai tháng: “September and October”."],
  ], { passage: { form: "lich", title: "Sunny Hill Farm: when to come", body: ["Our gardens are open every day from nine to six. Ladders are free."], table: [["Fruit", "When", "Where"], ["Strawberries", "June", "Field 1"], ["Cherries", "July", "By the river"], ["Plums", "August", "Behind the shop"], ["Apples", "September and October", "On the hill"]] } })),
  unit(S, "p7", 4, "B1", "mua-sam", questions([
    ["Vấn đề", "What is Mr. Ferri's problem?", ["He has received too many lamps", "His lamp is broken", "His lamp is too bright", "He has not received his order"], "“I ordered one desk lamp. On Wednesday, forty of them arrived.”"],
    ["Chi tiết", "What does Mr. Ferri want the company to do?", ["Pick something up", "Send another package", "Give him a job", "Lower the price"], "“Could somebody please pick up the other thirty-nine?”"],
  ], { passage: { form: "email", title: "One lamp, please", meta: [["From", "Ugo Ferri"], ["To", "Lumen Design"]], body: ["Hello,", "On Monday, I ordered one desk lamp. On Wednesday, forty of them arrived. The driver was very friendly, and we needed an hour.", "I have looked at my order again, and it really says “1.” Could somebody please pick up the other thirty-nine? I cannot get to my bed.", "By the way, it is an excellent lamp. I have tried it. I have tried all of them at the same time, and my neighbor came over to ask if I was all right.", "Ugo Ferri"] } })),
  unit(S, "p7", 5, "B1", "doi-song", questions([
    ["Ý chính", "What is the web page about?", ["Renting two hens", "Buying a small house", "Visiting a farm", "Learning to cook eggs"], "“For $45, we bring you two hens”, và hai tuần sau họ đến đón về."],
    ["Chi tiết", "What do customers have to do every evening?", ["Close a door", "Collect the eggs", "Call the farm", "Clean the garden"], "“Every evening, you close the door of their house, because of the fox.”"],
    ["Chi tiết", "What happens after two weeks?", ["Customers can decide to keep the hens", "Customers have to pay again", "Customers get two more hens", "Customers have to write a report"], "“If you cannot say goodbye, you can keep them.”"],
  ], { passage: { form: "trang-web", title: "Two hens for two weeks", body: ["Are you dreaming of having your own hens, but you are not sure? Try it first. For $45, we bring you two hens, a small wooden house, and enough food for fourteen days.", "It is not much work. In the morning, you open the door of their house, and you say thank you for the eggs. Every evening, you close the door of their house, because of the fox.", "After two weeks, we come back. If you cannot say goodbye, you can keep them. About half of our customers do. The other half usually ask if we also have a rooster. Please talk to your neighbors before you ask us that."] } })),
  unit(S, "p7", 6, "B1", "du-lich", questions([
    ["Ý chính", "What is special about the things in this museum?", ["They do not work well", "They are very old", "They are made of glass", "They were found in the sea"], "Bảo tàng trưng bày đồ thiết kế dở: ấm trà rót vào tay, cái nĩa mềm."],
    ["Chi tiết", "What are visitors asked to do?", ["Try to use the things", "Keep their hands in their pockets", "Draw a picture", "Speak quietly"], "“In our museum, you have to touch everything.”"],
    ["Chi tiết", "How can visitors get in for free?", ["By bringing something from home", "By coming on a Monday", "By working in the kitchen", "By finding the exit"], "“Bring us something from your home that has made you angry for years, and you do not have to pay.”"],
  ], { passage: { form: "quang-cao", title: "The Museum of Bad Ideas", body: ["Here you can see a teapot that pours the tea onto your hand. A fork that is too soft for potatoes. An umbrella with a hole for the smoke of your pipe. All of them were really sold.", "In our museum, you have to touch everything. Nobody learns anything from looking at a bad door. You have to push it, and then pull it, and then read the sign.", "Tickets cost $8. Bring us something from your home that has made you angry for years, and you do not have to pay. Last month, we were given nineteen can openers."] } })),
  unit(S, "p7", 7, "B1", "doi-song", questions([
    ["Ý chính", "What happens in the village on Fridays?", ["The streetlights stay off", "The school is closed", "There is a market", "The shops open late"], "“On the first Friday of every month, the village of Tarn turns off its streetlights.”"],
    ["Lý do", "Why did it happen for the first time?", ["There was a technical problem", "A teacher asked for it", "The village wanted to save money", "Tourists asked for it"], "“It began with a broken cable.”"],
    ["Chi tiết", "What do visitors have to do?", ["Leave their cars outside the village", "Bring their own lamps", "Stay for the whole night", "Pay the teacher"], "“They have to park at the bottom of the hill and walk up without a lamp.”"],
  ], { passage: { form: "bai-bao", title: "First Friday", body: ["On the first Friday of every month, the village of Tarn turns off its streetlights. The bakery covers its window, and the church bell is the only thing that tells people where they are.", "It began with a broken cable. For one night, there was no light at all. “I am sixty-eight,” says shop owner Pilar Roig, “and I had never seen so many stars above my own house. I woke up my husband. Then I woke up everybody else.”", "The cable was repaired the next day, and forty people went to the mayor to complain. Now a teacher explains the sky from the roof of the school. Visitors are welcome, but they have to park at the bottom of the hill and walk up without a lamp. “Your eyes need twenty minutes,” says Roig. “So does the hill.”"] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To suggest a smaller house", "To ask for more money", "To invite guests for Christmas", "To recommend a hotel"], "Kiến trúc sư khuyên bỏ bớt phòng ngủ, làm bếp lớn hơn."],
    ["Chi tiết", "According to Mr. Ode, what could the clients do with the money for one room?", ["Pay for a hotel for many years", "Buy a larger piece of land", "Travel around the world", "Build a garage"], "“For that money, your guests could sleep in the best hotel in town every Christmas for a hundred years.”"],
    ["Chi tiết", "What would Mr. Ode like to make bigger?", ["The kitchen", "The bathroom", "The garden", "The bedrooms"], "“I would rather give you a bigger kitchen”."],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Then you said, “At Christmas.””", ["[3]", "[1]", "[2]", "[4]"], "Ông hỏi khách hay tới lúc nào, đầu dây im lặng, rồi mới có câu trả lời “At Christmas”."],
  ], { passage: { form: "email", title: "Five bedrooms", meta: [["From", "Bastian Ode, architect"], ["To", "Lena and Jakub Varga"]], body: ["Dear Ms. and Mr. Varga,", "You have asked me for a house with five bedrooms. [1] In your letter, however, I counted only two people and a cat. I called you and asked who the other rooms were for. “For our guests,” you said. [2] When I asked how often they came, it was quiet on the phone for a while. [3]", "One room costs about forty thousand dollars. For that money, your guests could sleep in the best hotel in town every Christmas for a hundred years. They would even get breakfast. [4]", "I would rather give you a bigger kitchen, with a table for fourteen people and a window to the west. You will use it every day. The guests will be happy there, too, and at eleven o'clock, they will go home.", "Bastian Ode"] } })),
  unit(S, "p7", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["A field that is used for two things", "A new kind of sheep", "The price of raspberries", "A farmer who is retiring"], "Cùng một đám ruộng, bên trên làm ra điện, bên dưới trồng quả mâm xôi."],
    ["Lý do", "Why do the raspberries grow well?", ["They are protected from strong sun", "They get more water", "They are a new kind", "They are planted later"], "“The panels protect them from the sun in the afternoon and from hail.”"],
    ["Suy luận", "What is suggested about Mr. Brandl's father?", ["He changed his mind", "He paid for the panels", "He never eats raspberries", "He works for the bank"], "Lúc đầu ông cụ không nói chuyện với con suốt ba tuần, giờ ông dẫn khách đi xem."],
    ["Vốn từ trong bài", "The word “figures” in paragraph 2 is closest in meaning to", ["numbers", "shapes", "bodies", "drawings"], "Số ký mâm xôi thu được là “numbers”. “Figure” còn là hình dáng, nhưng không phải ở đây."],
  ], { passage: { form: "bai-bao", title: "Two harvests from one field", body: ["When Tobias Brandl told his father that he wanted to put solar panels above the raspberries, the old man did not speak to him for three weeks. A field, he believed, was for growing food.", "It still is. The panels stand on tall legs, and the plants grow under them. “I expected to lose a third of the fruit,” says Brandl. “When I saw the figures after the first summer, I counted again.” There were more raspberries than before, not fewer. The panels protect them from the sun in the afternoon and from hail. And the electricity is enough for four hundred homes.", "The people who pick the fruit are happy, too, because they work in the shade. On Sundays, Brandl's father shows visitors around. He tells them that it was a difficult decision, but that he had always known it would work."] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "What has happened?", ["A model has been destroyed", "A meeting has been moved", "A building has fallen down", "A colleague is ill"], "“The model of the concert hall has just fallen down the stairs.”"],
    ["Chi tiết", "When is the meeting?", ["At two o'clock", "At eleven o'clock", "At ten o'clock", "At five o'clock"], "“The mayor's coming at two.”"],
    ["Hàm ý", "At 10:24, what does Yuki most likely mean when she writes, “Does the mayor like chocolate”?", ["The model could be made of cake", "The mayor should get a gift", "Lunch should be ordered", "The meeting should be more fun"], "Chồng Yuki làm bánh. Cô nghĩ tới chuyện làm lại mô hình bằng bánh."],
    ["Suy luận", "What is suggested about the roof?", ["It was the hardest part to repair", "It was not damaged", "It is made of sugar", "It will be cut first"], "“The roof survived.”: chỉ có mái là còn nguyên."],
  ], { passage: { form: "tin-nhan", body: ["Dan Fox (10:18): The model of the concert hall has just fallen down the stairs.", "Yuki Mori (10:19): No! Six weeks of work! How bad is it?", "Dan Fox (10:20): The roof survived. The rest is a puzzle.", "Clara Neri (10:21): The mayor's coming at two. We can't build that again in four hours.", "Yuki Mori (10:24): Does the mayor like chocolate?", "Clara Neri (10:25): Yuki, this isn't the time.", "Yuki Mori (10:26): My husband's a baker. Give me the plans. He's fast, and he's very exact.", "Dan Fox (10:28): Could he put our real roof on it?", "Clara Neri (10:29): I can't believe that I'm writing this. Tell him that the windows are 4 centimeters high.", "Yuki Mori (1:52): We're in the elevator. Nobody breathe."] } })),

  unit(S, "p7", 11, "B1", "doi-song", questions([
    ["Chi tiết", "What do customers receive in every season?", ["A photo", "A bottle of juice", "A letter from the farmer", "A young tree"], "“We send you a photo of your tree in every season.”"],
    ["Nối hai bài", "How much did Ms. Dahl pay?", ["$80", "$50", "$30", "$90"], "Bà chọn cây già hơn người chồng tám mươi tuổi, tức là loại trên tám mươi năm: 80 đô."],
    ["Lý do", "Why did Ms. Dahl adopt a tree?", ["It was a birthday present", "She likes to bake", "She has a large garden", "She wanted to sell apples"], "“My husband turned eighty last spring”, và bà muốn tặng ông một cái cây già hơn ông."],
    ["Vấn đề", "What is Ms. Dahl's problem?", ["She has too little space", "The apples are too small", "The tree is ill", "She does not like apples"], "“We live in a small apartment, and our fridge is as big as a suitcase.”"],
    ["Nối hai bài", "What will the farm most likely suggest?", ["Making juice from the apples", "Choosing a younger tree", "Coming back in spring", "Selling the fridge"], "Trang web ghi nông trại ép táo thành nước, để được cả năm: hợp với người không có chỗ chứa."],
  ], {
    passage: { form: "trang-web", title: "Adopt an apple tree", body: ["You pay for one year, and all of the apples from your tree are yours. We send you a photo of your tree in every season. If you like, we can make juice from your apples. It keeps for a year, and you can pick it up whenever you want."], table: [["Your tree", "Price", "Apples"], ["Under 10 years old", "$30", "about 10 kilos"], ["10 to 80 years old", "$50", "about 40 kilos"], ["Over 80 years old", "$80", "about 90 kilos"]] },
    more: [{ form: "email", title: "Our old lady", meta: [["From", "Selma Dahl"], ["To", "Sunny Hill Farm"]], body: ["Hello,", "My husband turned eighty last spring. He said that he was now older than everything around him, so I gave him one of your trees. I chose one that is older than he is. We call her the old lady.", "We love the photos. She looked wonderful in the snow. However, it is September now, and we have just understood what ninety kilos means. We live in a small apartment, and our fridge is as big as a suitcase.", "Do you have an idea? My husband does not want to give any of them away. He says that she made them for him.", "Selma Dahl"] }],
  })),
  unit(S, "p7", 12, "B2", "cong-viec", questions([
    ["Chi tiết", "What is NOT one of the rules?", ["It must look modern", "It must be cheap", "Birds must not be able to open it", "It must be easy to empty"], "Luật chỉ đòi rẻ, dễ đổ rác và quạ không mở được. Không nói gì về vẻ hiện đại."],
    ["Nối hai bài", "How was Ms. Aho's idea tested?", ["With the help of crows", "By a group of children", "In a rainstorm", "By the cleaning staff"], "Luật ghi quạ không được mở nổi, và ban giám khảo đã thử với “eleven crows in City Park”."],
    ["Vốn từ trong bài", "In the e-mail, the word “drew” in paragraph 1 is closest in meaning to", ["attracted", "sketched", "pulled", "copied"], "“Drew a lot of attention” là thu hút sự chú ý: “attracted”. “Sketched” là nghĩa vẽ."],
    ["Chi tiết", "What does Ms. Aho have to do next?", ["Send a parent's signature", "Pay for the materials", "Make a smaller model", "Write a letter to the mayor"], "“We need the signature of one of your parents.”"],
    ["Suy luận", "What is suggested about Ms. Aho?", ["She is a child", "She works for the city", "She has won before", "She is afraid of birds"], "Ban giám khảo viết: “you are nine years old”."],
  ], {
    passage: { form: "trang-web", title: "Design our new trash can!", body: ["The city needs six hundred new trash cans, and we want your ideas. Everyone can take part.", "Your trash can must be cheap, it must be easy to empty with one hand, and the crows must not be able to open it. They have opened every other one.", "Send us a model that is no bigger than a shoebox by March 15. The winner gets $2,000."] },
    more: [{ form: "email", title: "You are in the final", meta: [["From", "Greta Lindh, City Design Office"], ["To", "Elsa Aho"]], body: ["Dear Ms. Aho,", "Congratulations! Your model drew a lot of attention in our office, and then in City Park. We put it on the grass with half a sandwich in it.", "There are eleven crows in City Park. The cleverest one opened last year's winner in four minutes. She worked on yours for two days. On the third day, she sat down next to it and shouted at us.", "You are now one of three people in the final. We would like to build a real one, and we will pay for the materials. There is only one small thing. You wrote that you are nine years old. That is no problem at all, but we need the signature of one of your parents.", "Greta Lindh"] }],
  })),
  unit(S, "p7", 13, "B2", "doi-song", questions([
    ["Lý do", "Why will the electricity be turned off?", ["Old cables have to be replaced", "Someone did not pay a bill", "A storm is coming", "A new house is being connected"], "“We are replacing the old cables on Orchard Lane.”"],
    ["Chi tiết", "What are people told to do?", ["Keep the fridge closed", "Stay at home", "Buy candles", "Turn on all the lamps"], "“Please do not open your fridge during this time.”"],
    ["Nối hai bài", "Why is Mr. Lindqvist worried?", ["Some eggs need to stay warm", "His fridge is full", "He is expecting guests", "He has to work on Sunday"], "Trứng sắp nở đúng Chủ nhật mất điện, mà máy ấp phải giữ ấm."],
    ["Nối ba bài", "For how many hours will the battery most likely be needed?", ["Six", "Two", "Eight", "Twenty-one"], "Điện tắt từ tám giờ sáng tới hai giờ chiều, là sáu tiếng."],
    ["Chi tiết", "What does Ms. Costa ask for?", ["A photo of the chicks", "Some fresh eggs", "Money for the battery", "A cup of coffee"], "“please send us a photo when they are dry”."],
  ], {
    passage: { form: "thong-bao", title: "No electricity on Sunday", body: ["We are replacing the old cables on Orchard Lane. There will be no electricity on Sunday, April 6, from 8:00 a.m. to 2:00 p.m.", "Please do not open your fridge during this time. If you use medical equipment at home, call us before Friday.", "City Power"] },
    more: [
      { form: "email", title: "Nineteen eggs", meta: [["From", "Anders Lindqvist, 14 Orchard Lane"], ["To", "City Power"], ["Date", "April 2"]], body: ["Hello,", "I do not have any medical equipment, but I have nineteen eggs. They are lying in a machine in my kitchen that keeps them at exactly the right temperature. Chicks need twenty-one days. I have counted three times, and day twenty-one is Sunday.", "If it gets cold in there for more than half an hour, that will be the end of it. My granddaughter has already given all of them names.", "Is there anything that you can do? Could the old cables wait until Monday?", "Anders Lindqvist"] },
      { form: "email", title: "Re: Nineteen eggs", meta: [["From", "Marina Costa, City Power"], ["To", "Anders Lindqvist"], ["Date", "April 3"]], body: ["Dear Mr. Lindqvist,", "The cables cannot wait, because sixty people are coming to work on them. But neither can the eggs.", "One of our technicians will be at your door at 7:30 on Sunday with a battery. We normally use it for traffic lights. It will easily keep nineteen eggs warm until the electricity is back, and probably also your coffee.", "There is no charge. But please send us a photo when they are dry. The whole office wants to know if there really are nineteen.", "Marina Costa"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "du-lich", questions([
    ["Chi tiết", "What should visitors to the City Hall basement bring?", ["A lamp", "A ticket", "Warm shoes", "A map"], "Bảng ghi ở dòng này: “Bring a lamp”."],
    ["Nối hai bài", "Why might it be difficult for Ms. Visser to visit the building?", ["It has a lot of stairs", "It is far from her home", "It is only open in the evening", "It is very dark"], "Tháp nước có 214 bậc thang, mà bà tám mươi bốn tuổi, đầu gối đau."],
    ["Lý do", "Why is the water tower important to Ms. Visser?", ["She used to live there", "She designed it", "She got married there", "She wants to buy it"], "“I was born in the water tower.”"],
    ["Chi tiết", "What does Mr. Smit ask Ms. Visser to do?", ["Talk to the visitors", "Sell tickets", "Paint a wall", "Climb the stairs slowly"], "“Would you sit up there for an hour and tell people what you told me?”"],
    ["Nối ba bài", "When will Ms. Visser most likely be picked up?", ["Before 9 a.m.", "At noon", "At 1 p.m.", "After 4 p.m."], "Ông Smit đón bà nửa tiếng trước giờ mở cửa, mà tháp nước mở lúc 9 giờ."],
  ], {
    passage: { form: "lich", title: "Open Doors: September 14", body: ["Once a year, you can see what is behind the walls of our city. Everything is free."], table: [["Building", "Open", "Please note"], ["Water tower", "9 to 12", "214 steps"], ["Old power station", "10 to 4", "Very loud"], ["Glass House", "1 to 5", "Sign up first"], ["City Hall basement", "10 to 2", "Bring a lamp"]] },
    more: [
      { form: "email", title: "The yellow room", meta: [["From", "Femke Visser"], ["To", "Open Doors"], ["Date", "September 1"]], body: ["Dear Sir or Madam,", "I was born in the water tower. My father looked after the pumps, and we had three rooms at the very top. Mine was yellow. From my bed, I could see ships that nobody else in the city could see yet.", "I left when I was nineteen, and I have never been back. I am eighty-four now, and my knees are not what they used to be. Is there any other way to get to the top?", "I would only like to know if it is still yellow.", "Femke Visser"] },
      { form: "email", title: "Re: The yellow room", meta: [["From", "Jeroen Smit, Open Doors"], ["To", "Femke Visser"], ["Date", "September 3"]], body: ["Dear Ms. Visser,", "There is a small elevator that was built for the pumps. It is not for visitors, but you are not a visitor.", "I went up this morning. The room has been white for many years. Then I scratched the paint next to the window with my key, and there it was. Yellow.", "Would you sit up there for an hour and tell people what you told me? I would pick you up at home, half an hour before we open. I have also left the key on the windowsill, in case you would like to scratch a little yourself.", "Jeroen Smit"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "mua-sam", questions([
    ["Chi tiết", "According to the web page, who decides what is in the box?", ["Nature", "The customer", "A cook", "The driver"], "“You do not choose what is in it, and neither do we. The weather does.”"],
    ["Nối hai bài", "How much does Mr. Riis pay for a box?", ["$30", "$22", "$15", "$45"], "Nhà ông có năm người, bảng ghi thùng cho bốn tới sáu người giá 30 đô."],
    ["Vấn đề", "What is Mr. Riis's complaint?", ["He gets the same vegetable again and again", "The boxes arrive too late", "The vegetables are not fresh", "The boxes are too heavy"], "“This was the eleventh cabbage since November.”"],
    ["Nối hai bài", "Who has probably heard about Mr. Riis's e-mail?", ["Other customers", "The local newspaper", "His children's teacher", "The bus driver"], "Bà Kofi đã hỏi những khách khác và gửi kèm chín công thức họ gửi về."],
    ["Chi tiết", "What are the Riis children invited to do?", ["Plant something", "Cook with the farmer", "Paint a box", "Ride on a tractor"], "“They can each plant a row of whatever they like.”"],
  ], {
    passage: { form: "trang-web", title: "The Green Box", body: ["Every Friday, we bring a box of fresh vegetables to your door. You do not choose what is in it, and neither do we. The weather does."], table: [["Box", "For", "Price"], ["Small", "one or two people", "$15"], ["Medium", "three people", "$22"], ["Large", "four to six people", "$30"]] },
    more: [
      { form: "email", title: "Cabbage", meta: [["From", "Tomas Riis"], ["To", "The Green Box"], ["Date", "February 7"]], body: ["Hello,", "There are five of us, and we have been your customers since the fall. Your carrots are the best that I have ever eaten. But we need to talk about the cabbage.", "This was the eleventh cabbage since November. We have had it as a soup, as a salad, and as a cake. My son has started to eat at his friend's house on Fridays. My daughters have given the last one a face, and now we cannot eat it, because it is called Uncle Rolf.", "Is there anything else that grows in winter?", "Tomas Riis"] },
      { form: "email", title: "Re: Cabbage", meta: [["From", "Adwoa Kofi, The Green Box"], ["To", "Tomas Riis"], ["Date", "February 9"]], body: ["Dear Mr. Riis,", "I read your e-mail to my husband, and then we both looked at the field. It is minus nine degrees out there. The only thing that is still standing is cabbage. It is very proud of itself.", "I have asked our other customers for help, and I am sending you their nine best recipes. Number four has made grown men cry.", "Things will be better in May. Would your children like to visit us in March? They can each plant a row of whatever they like. In summer, it will be in your box, with their names on it. Please bring Uncle Rolf.", "Adwoa Kofi"] },
    ],
  })),
];
