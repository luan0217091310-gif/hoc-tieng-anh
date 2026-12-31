import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-5";

export const de5Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "mua-sam", [
    p5("Giới từ", "The bank is closed ___ Sundays.", ["on", "in", "at", "to"], "Trước thứ trong tuần dùng “on”: “on Sundays” là các Chủ nhật."),
    p5("Đại từ", "Mr. Kim forgot ___ wallet at the checkout.", ["his", "him", "he", "himself"], "Trước danh từ “wallet” cần từ chỉ sở hữu: “his wallet”."),
    p5("Thì của động từ", "The store ___ a new sofa last month.", ["bought", "buys", "has bought", "is buying"], "“Last month” là lúc đã qua hẳn nên dùng quá khứ đơn: “bought”."),
    p5("So sánh", "This is the ___ shop on the whole street.", ["oldest", "older", "old", "more old"], "“The… on the whole street” là nhất trong cả nhóm nên dùng “oldest”."),
    p5("Vốn từ", "Please keep your ___ in case you want to return the shirt.", ["receipt", "recipe", "reception", "reason"], "Muốn trả áo thì phải giữ hóa đơn: “receipt”. “Recipe” là công thức nấu ăn."),
    p5("Loại từ", "The cashier counted the money ___.", ["carefully", "careful", "care", "caring"], "Bổ nghĩa cho động từ “counted” cần trạng từ: “carefully”."),
    p5("Từ nối", "The shoes were nice, ___ they were too expensive.", ["but", "so", "or", "because"], "Đẹp nhưng mắc quá: hai ý trái nhau nên dùng “but”."),
    p5("Hòa hợp chủ ngữ", "The prices in this shop ___ very low.", ["are", "is", "has", "be"], "Chủ ngữ là “the prices”, số nhiều, nên dùng “are”. “Shop” chỉ là phần thêm vào."),
    p5("Động từ khuyết thiếu", "Customers ___ pay by card or in cash.", ["can", "are", "have", "able"], "“Can pay” là có thể trả. “Able” phải có “are” ở trước và “to” ở sau: “are able to pay”."),
    p5("Lượng từ", "How ___ does it cost to rent the hall?", ["much", "many", "long", "often"], "Hỏi giá tiền dùng “how much”."),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Vốn từ", "You can ___ money from any of our cash machines.", ["withdraw", "withstand", "win", "waste"], "“Withdraw money” là rút tiền. “Withstand” là chịu đựng được."),
    p5("Câu bị động", "The invitations ___ to all guests yesterday.", ["were sent", "sent", "have sent", "are sending"], "Thiệp được gửi đi, và là việc hôm qua: bị động ở quá khứ, “were sent”."),
    p5("Loại từ", "The bank offers free financial ___ to young families.", ["advice", "advise", "advisable", "advisory"], "Sau tính từ “financial” cần danh từ: “advice” là lời khuyên. “Advise” là động từ."),
    p5("Giới từ", "The price of coffee rose ___ ten percent this year.", ["by", "at", "with", "from"], "Nói tăng thêm bao nhiêu dùng “by”: “rose by ten percent”."),
    p5("Động từ thêm -ing", "Ms. Lopez suggested ___ the concert to a larger hall.", ["moving", "to move", "move", "moved"], "Sau “suggest” dùng động từ thêm “-ing”: “suggested moving”."),
    p5("Câu điều kiện", "If you ___ before noon, your order will arrive tomorrow.", ["pay", "will pay", "paid", "paying"], "Vế “if” nói chuyện tương lai có thật thì dùng hiện tại đơn: “if you pay”."),
    p5("Vốn từ", "All ticket sales are ___; we cannot give your money back.", ["final", "fine", "last", "late"], "“Sales are final” là đã mua thì không trả lại. “Last” là cuối cùng trong một dãy."),
    p5("Đại từ", "We have two payment plans, and ___ of them is free for students.", ["neither", "nothing", "no", "any"], "Có hai thứ và cả hai đều không: “neither of them”. “No” đi thẳng với danh từ, không có “of”."),
    p5("Từ nối", "The shop stayed open ___ the heating was broken.", ["although", "despite", "because of", "during"], "Phía sau là cả một câu nên dùng “although”. “Despite” đi với danh từ."),
    p5("Vốn từ", "The festival attracted visitors from all ___ the country.", ["over", "around of", "above", "through of"], "“From all over the country” là từ khắp cả nước."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The bank's ___ to close the branch surprised many customers.", ["decision", "decide", "decisive", "decidedly"], "Sau “the bank's” cần danh từ: “decision to close” là quyết định đóng cửa."),
    p5("Vốn từ", "Interest is ___ at the end of every quarter.", ["calculated", "celebrated", "circulated", "cultivated"], "Tiền lãi được tính vào cuối quý: “calculated”."),
    p5("Phân từ", "The money ___ at last night's concert will go to a local school.", ["raised", "raising", "rose", "raises"], "Số tiền quyên được: rút gọn từ “which was raised”, nghĩa bị động."),
    p5("Giới từ", "The store will accept returns ___ thirty days of purchase.", ["within", "among", "beside", "toward"], "“Within thirty days” là trong vòng ba mươi ngày."),
    p5("Đảo ngữ", "___ have we seen so many visitors on a Monday.", ["Rarely", "Usually", "Often", "Always"], "Từ mang nghĩa phủ định đứng đầu câu thì đảo “have” lên trước chủ ngữ: “Rarely have we seen”."),
    p5("Vốn từ", "The two banks have announced plans to ___ next year.", ["merge", "emerge", "submerge", "immerse"], "Hai ngân hàng nhập làm một: “merge”. “Emerge” là nổi lên, xuất hiện."),
    p5("Đại từ quan hệ", "The hall, ___ was built in 1910, holds six hundred people.", ["which", "that", "where", "what"], "Phần nằm giữa hai dấu phẩy chỉ thêm thông tin nên dùng “which”, không dùng “that”."),
    p5("Từ nối", "Sales fell in the spring; ___, profits remained steady.", ["nevertheless", "therefore", "furthermore", "for instance"], "Bán ít đi mà lãi vẫn giữ: hai ý trái nhau nên dùng “nevertheless”."),
    p5("Thì của động từ", "By the end of this year, we ___ three new stores.", ["will have opened", "have opened", "opened", "are opening"], "“By the end of this year” là tới một mốc trong tương lai thì đã xong: “will have opened”."),
    p5("Vốn từ", "The discount does not ___ to items that are already on sale.", ["apply", "reply", "supply", "imply"], "“Apply to” là áp dụng cho. Ba từ kia chỉ giống phần đuôi."),
  ]),

  unit(S, "p6", 1, "A2", "mua-sam", blanks({
    form: "thong-bao", title: "Our shop is moving",
    body: ["Dear customers,", "On October 3, Lily's Shoes will move to a bigger shop [1] the street. You will find us at number 40, next to the pharmacy.",
      "We do not want to carry everything, [2] all shoes are half price this week. [3]",
      "Our telephone number will stay the same. Come and see us in our new home! The first fifty visitors [4] a free pair of socks."],
  }, [
    ["Giới từ", ["across", "among", "between", "into"], "“Across the street” là bên kia đường."],
    ["Từ nối", ["so", "but", "or", "if"], "Không muốn khiêng hết, vì vậy bán nửa giá: “so”."],
    ["Chọn câu", ["There are still many sizes to choose from.", "The pharmacy opens at eight.", "Socks are made of cotton.", "The street is very long."], "Đang nói giày giảm nửa giá, nên câu hợp nhất là vẫn còn nhiều cỡ để chọn."],
    ["Thì của động từ", ["will get", "got", "have got", "getting"], "Việc trong ngày khai trương sắp tới nên dùng “will get”."],
  ])),
  unit(S, "p6", 2, "B1", "cong-viec", blanks({
    form: "email", title: "Your new card is on its way", meta: [["From", "Mercer Bank"], ["To", "Tobias Falk"]],
    body: ["Dear Mr. Falk,", "Your bank card will stop working at the end of this month. A new one is already in the mail and should [1] you within five days. You can keep your old PIN.",
      "When the card arrives, please sign it on the back. [2] Then cut the old card into small pieces and throw it away.",
      "If you pay for anything online, such as music or a newspaper, remember to give the company your new card number. [3], your payments may be refused.",
      "Please do not reply to this message. We will never ask you [4] your PIN by e-mail."],
  }, [
    ["Vốn từ", ["reach", "arrive", "come", "get to be"], "“Reach you” là tới tay bạn, đi thẳng với tân ngữ. “Arrive” không đi thẳng với “you”."],
    ["Chọn câu", ["Without your name on it, shops may not accept it.", "The bank opened in 1902.", "Your old card was blue.", "Newspapers are cheaper online."], "Câu trước bảo ký tên ở mặt sau, nên câu sau nói vì sao: không có tên thì tiệm có thể không nhận."],
    ["Từ nối", ["Otherwise", "Similarly", "Meanwhile", "At last"], "“Otherwise” là nếu không thì: không báo số mới thì bị từ chối."],
    ["Giới từ", ["for", "with", "to", "of"], "“Ask someone for something” là xin, đòi ai cái gì."],
  ])),
  unit(S, "p6", 3, "B1", "doi-song", blanks({
    form: "bai-bao", title: "The dress library",
    body: ["Most people wear a wedding dress for one day and keep it in a box for fifty years. Clara Dunn thinks that this is a [1]. Last spring, she opened a dress library in the center of Leeds.",
      "It works like a library for books. Women bring in a dress that they no longer need, and others may borrow it for a week. There is no charge, but every dress [2] before it comes back. [3]",
      "Inside each dress, there is a small pocket with a card. Every bride writes her name and one sentence on it. “Some cards have six names on them [4],” says Ms. Dunn. “I cry a lot in this job.”"],
  }, [
    ["Vốn từ", ["waste", "taste", "paste", "haste"], "Mặc một ngày rồi cất năm mươi năm thì uổng: “a waste”."],
    ["Câu bị động", ["must be cleaned", "must clean", "must cleaning", "must have clean"], "Váy phải được giặt sạch, nghĩa bị động: “must be cleaned”."],
    ["Chọn câu", ["So far, 140 women have been married in a borrowed dress.", "Leeds has several large libraries.", "Books are cheaper than dresses.", "The center can be reached by bus."], "Đoạn này tả cách mượn váy, nên câu kết hợp nhất là đã có bao nhiêu người mượn. Ba câu kia lạc đề."],
    ["Trạng từ", ["already", "yet", "ever", "still not"], "“Already” ở cuối câu là đã rồi, tỏ ý nhanh hơn mình tưởng."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Changes to the spring fair", meta: [["From", "Noor Hassan, Events Team"], ["To", "All exhibitors"]],
    body: ["Dear exhibitors,", "Thank you for signing up for the spring fair. We have received far more applications than we expected. [1], we have decided to add a second hall.",
      "This means that some stands will move. You will find your new number in the attached plan. [2] If you would rather be near a door or a window, write to us by Friday.",
      "Please also note that all stands must be ready by 8 a.m. on the opening day. For safety reasons, no vehicles will be [3] inside the halls after that time.",
      "We look forward to [4] you in April."],
  }, [
    ["Từ nối", ["As a result", "On the contrary", "Even so", "In other words"], "Nhiều đơn hơn dự kiến, kết quả là thêm một sảnh: “As a result”."],
    ["Chọn câu", ["We have tried to respect everyone's wishes.", "The fair costs nothing to visit.", "Spring is a pleasant time of year.", "The second hall was painted white."], "Câu trước nói số quầy mới, câu sau nói ai muốn chỗ khác thì viết thư, nên ở giữa hợp nhất là đã cố chiều ý mọi người."],
    ["Vốn từ", ["permitted", "admired", "committed", "submitted"], "Xe không được phép vào: “permitted”. Ba từ kia chỉ na ná về mặt chữ."],
    ["Động từ thêm -ing", ["welcoming", "welcome", "welcomed", "be welcoming"], "“Look forward to” đi với động từ thêm “-ing”: “to” ở đây là giới từ."],
  ])),

  unit(S, "p7", 1, "A2", "mua-sam", questions([
    ["Chi tiết", "What can customers get for free?", ["A coffee", "A cake", "A cup", "A newspaper"], "“Buy nine coffees and the tenth one is free.”"],
    ["Chi tiết", "What is NOT true about the card?", ["It can be used only once", "It can be used in all three cafés", "It has no end date", "It can be given to a friend"], "Thẻ dùng tới mười lần mới đầy. Ba ý kia đều có trong bài."],
  ], { passage: { form: "phieu", title: "Bean There coffee card", body: ["Buy nine coffees and the tenth one is free. Show this card every time you buy a coffee, and we will put a stamp on it.", "You can use the card in all three of our cafés. It never ends, and you may give it to a friend. Sorry, we cannot replace lost cards."] } })),
  unit(S, "p7", 2, "A2", "doi-song", questions([
    ["Chi tiết", "Why does Leo write to Amy?", ["He has an extra ticket", "He lost his ticket", "He wants to sell his guitar", "He is sick"], "“My brother is ill, so I have a ticket for you”: dư một vé."],
    ["Hàm ý", "At 5:14, what does Amy most likely mean when she writes, “Is that a question”?", ["She would love to go", "She did not understand", "She needs time to think", "She does not like the band"], "Leo hỏi có muốn đi không. Amy đáp kiểu “còn phải hỏi”, tức là quá muốn."],
  ], { passage: { form: "tin-nhan", body: ["Leo (5:12): Are you free tonight? My brother is ill, so I have a ticket for you if you want it. The Paper Moons, eight o'clock, City Hall.", "Leo (5:13): Do you want to come?", "Amy (5:14): Is that a question? I know every one of their songs!", "Leo (5:15): Great. Meet me at the fountain at half past seven.", "Amy (5:16): I'll buy the drinks. Tell your brother to get well soon."] } })),
  unit(S, "p7", 3, "A2", "mua-sam", questions([
    ["Chi tiết", "How much did the customer pay in total?", ["$31", "$36", "$24", "$12"], "Hóa đơn ghi “Total: $31” sau khi trừ giảm giá."],
    ["Chi tiết", "Why did the customer pay less?", ["She used a birthday discount", "She returned a plate", "She bought three plates", "She paid in cash"], "“Birthday discount: -$5.”"],
  ], { passage: { form: "hoa-don", title: "The Blue Kitchen", meta: [["Date", "March 9"], ["Customer", "Olga Petrova"]], body: ["Birthday discount: -$5. Total: $31. Paid by card.", "Happy birthday, Olga! If a plate is broken when you open the box, bring it back within two weeks."], table: [["Item", "Number", "Price"], ["Dinner plate", "2", "$24"], ["Wooden spoon", "1", "$12"]] } })),
  unit(S, "p7", 4, "B1", "cong-viec", questions([
    ["Mục đích bài", "Why did Mr. Novak write the e-mail?", ["To ask for more time to pay", "To close his account", "To order new ovens", "To thank a customer"], "“May I pay the June amount in July?”: xin trả trễ một tháng."],
    ["Chi tiết", "Why is Mr. Novak short of money?", ["A road was closed", "He bought a house", "Prices went up", "He lost a contract"], "Đường trước tiệm bị đào nên khách không tới: “the street in front of my bakery has been closed”."],
  ], { passage: { form: "email", title: "My June payment", meta: [["From", "Jan Novak"], ["To", "Mercer Bank, business loans"]], body: ["Dear Ms. Lind,", "I have paid back my loan on time every month for four years. This month, I need your help.", "For six weeks now, the street in front of my bakery has been closed because the city is putting in new water pipes. People can smell my bread, but they cannot get to it. The work will be finished on June 20.", "May I pay the June amount in July, together with the next one? I attach a letter from the city.", "Jan Novak"] } })),
  unit(S, "p7", 5, "B1", "doi-song", questions([
    ["Ý chính", "What is the web page about?", ["Renting a hall", "Buying a farm", "Joining a dance class", "Finding a job"], "Trang cho thuê sảnh nhà kho cũ để làm tiệc."],
    ["Chi tiết", "What is included in the price?", ["Tables and chairs", "Food", "Flowers", "A band"], "“The price includes tables and chairs for ninety guests.”"],
    ["Chi tiết", "What must guests do at midnight?", ["Turn off the music", "Leave the building", "Clean the kitchen", "Move their cars"], "“Music must stop at midnight, because the horses next door need to sleep.”"],
  ], { passage: { form: "trang-web", title: "The Old Barn", body: ["Are you planning a wedding, a birthday, or a company party? Our barn is two hundred years old and has room for ninety people. It has a new kitchen, a wooden dance floor, and a view of the hills.", "One evening costs $700. The price includes tables and chairs for ninety guests. You may bring your own food, or we can give you the names of three good cooks in the village.", "Music must stop at midnight, because the horses next door need to sleep. You are welcome to stay and talk until two."] } })),
  unit(S, "p7", 6, "B1", "mua-sam", questions([
    ["Ý chính", "What is the article about?", ["A supermarket checkout for slow shoppers", "A new way to pay by phone", "A supermarket that is closing", "A fast delivery service"], "Bài viết về quầy tính tiền chậm, dành cho người thích trò chuyện."],
    ["Chi tiết", "Where did the idea come from?", ["A cashier", "A customer", "A doctor", "A newspaper"], "“The idea came from Marijke Vos, who has worked at the checkout for thirty years.”"],
    ["Chi tiết", "What happened after the first month?", ["More stores copied the idea", "The checkout was closed", "Prices were raised", "The cashier retired"], "“Eleven other stores have opened one of their own.”"],
  ], { passage: { form: "bai-bao", title: "Please take your time", body: ["In most supermarkets, everything has to go fast. At a store in the Dutch town of Zeist, there is now one checkout where nobody is in a hurry. A sign above it says, “Time for a chat.”", "The idea came from Marijke Vos, who has worked at the checkout for thirty years. “For some of my customers, I am the only person they talk to all day,” she says. “And behind them, there is always someone who looks at the clock.”", "The slow checkout was meant as a test for one month. Since then, eleven other stores have opened one of their own. Surprisingly, it is not only used by older people. Students like it, too."] } })),
  unit(S, "p7", 7, "B1", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the notice?", ["To warn customers about false messages", "To announce new opening hours", "To advertise a savings account", "To explain a new fee"], "Ngân hàng báo khách coi chừng tin nhắn giả danh ngân hàng."],
    ["Chi tiết", "What do the false messages ask people to do?", ["Click on a link", "Visit a branch", "Send a photo", "Call a doctor"], "“They ask you to click on a link and type in your password.”"],
    ["Chi tiết", "What should people do if they have already answered?", ["Call the bank at once", "Wait for a letter", "Buy a new phone", "Write to the police by mail"], "“Call us at once on 555-0177, day or night.”"],
  ], { passage: { form: "thong-bao", title: "Is that message really from us?", body: ["This week, many of our customers have received a text message with our name on it. It says that their account will be closed today. It is not from us.", "The messages are easy to recognize. They want you to hurry. They ask you to click on a link and type in your password. And they often begin with “Dear customer,” because the people who send them do not know your name.", "If you get one, delete it. If you have already answered, do not feel ashamed. It happens to clever people every day. Call us at once on 555-0177, day or night."] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "Why is Ms. Tran writing to the shop owners?", ["To suggest a joint event", "To raise their rent", "To complain about noise", "To sell her shop"], "Bà rủ các chủ tiệm trên phố cùng mở cửa buổi tối thứ Năm."],
    ["Chi tiết", "What does Ms. Tran say about the shopping center?", ["It is open longer than the street's shops", "It has lower prices", "It was built last year", "It will close soon"], "“The shopping center is open until ten, and we lock our doors at six.”"],
    ["Chi tiết", "What are the shop owners asked to bring to the meeting?", ["One idea", "Some money", "A list of prices", "A cake"], "“All I ask is that each of you brings one idea.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “It worked.”", ["[2]", "[1]", "[3]", "[4]"], "“It” là việc thử mở cửa tới chín giờ hồi tháng Mười. Câu ngắn này đứng ngay sau chuyện thử, trước con số chứng minh."],
  ], { passage: { form: "email", title: "Thursday nights on Mill Street", meta: [["From", "Mai Tran, Mill Street Books"], ["To", "Shop owners of Mill Street"]], body: ["Dear neighbors,", "We all know the problem. Most people work until five or six. The shopping center is open until ten, and we lock our doors at six. [1]", "Last October, I tried something. I kept my bookshop open until nine on four Thursdays and put a lamp outside. [2] On those evenings, I sold more than on the whole of Saturday. People told me that they would have liked to go somewhere else afterward, but the street was dark. [3]", "So what if we all did it together, once a month? The baker could sell soup. The music shop could play. We would not need to spend much, only to agree on a date. [4]", "Let's meet at my shop on Monday at seven. All I ask is that each of you brings one idea.", "Mai Tran"] } })),
  unit(S, "p7", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["How children learn about money", "Why toys are expensive", "How to open a school", "Why banks are closing"], "Bài kể về trường cho học sinh mở ngân hàng nhỏ để học về tiền."],
    ["Chi tiết", "What do the children use as money?", ["Buttons", "Coins", "Paper stars", "Stones"], "“The money is made of buttons.”"],
    ["Suy luận", "Why did the teacher let the bank run out of buttons?", ["So that the children would learn from the problem", "Because buttons were too expensive", "Because she had forgotten to buy more", "So that the class could end earlier"], "Cô nói “I saw it coming, and I said nothing”: cô cố ý để các em tự gặp chuyện rồi tự hiểu."],
    ["Vốn từ trong bài", "The word “sound” in paragraph 3 is closest in meaning to", ["sensible", "noisy", "healthy", "silent"], "“Sound advice” là lời khuyên hợp lý. “Sound” ở đây không phải âm thanh."],
  ], { passage: { form: "bai-bao", title: "The bank of buttons", body: ["At a primary school in Turku, there is a bank in the corner of Room 6. It is open on Tuesdays, it has two managers, and they are both nine years old. The money is made of buttons.", "Children earn buttons for small jobs, and they can spend them on pencils or on an extra story. They can also lend them to the bank. In the first month, the managers were generous and lent buttons to everyone who asked. Then, one Tuesday, ten children wanted their buttons back, and the box was empty. “I saw it coming, and I said nothing,” says teacher Aino Laine.", "There were tears. After that, the class sat down and wrote its own rules. Never lend out more than half. Ask people what they need it for. It is sound advice, and some adults have paid a lot more than buttons to learn it."] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "What problem are the writers dealing with?", ["The stage is too small", "The guests are late", "The cake is missing", "The lights do not work"], "Dàn nhạc có mười bốn người mà sân khấu chỉ đủ tám."],
    ["Chi tiết", "Why did the misunderstanding happen?", ["The band has grown", "The contract was lost", "The date was changed", "The hall was sold"], "“They were eight when we booked them.” Nay họ là mười bốn người."],
    ["Hàm ý", "At 3:18, what does Ms. Sato most likely mean when she writes, “Leave it with me”?", ["She will take care of the problem", "She wants to keep the stage", "She will wait at the hall", "She does not agree"], "Cô nhận lo việc tìm thêm sàn: “Leave it with me” là cứ để tôi lo."],
    ["Chi tiết", "What will be moved?", ["Two tables", "The piano", "The guests' cars", "The kitchen"], "“If we move two tables back, there's room.”"],
  ], { passage: { form: "tin-nhan", body: ["Marco Bellini (3:11): Bad news from the hall. The band is here, and there are fourteen of them. The stage is big enough for eight.", "Rika Sato (3:12): Fourteen? They were eight when we booked them.", "Marco Bellini (3:13): They've grown. They also have a harp.", "Owen Price (3:14): Could half of them stand on the floor in front?", "Marco Bellini (3:15): The singer says no. They need to see each other.", "Owen Price (3:16): The dance school has a floor that comes in pieces. I've seen them carry it. But it's at the other end of town, and the dinner starts at six.", "Rika Sato (3:18): Leave it with me. The owner is my cousin.", "Marco Bellini (3:19): If we move two tables back, there's room for another three meters.", "Rika Sato (3:26): Done. They'll be there at four with the van. Marco, please find the harp a dry place."] } })),

  unit(S, "p7", 11, "B1", "mua-sam", questions([
    ["Chi tiết", "What is true about all the accounts?", ["They can be opened online", "They have no monthly fee", "They are for students", "They include a credit card"], "“You can open any of them online in ten minutes.”"],
    ["Nối hai bài", "Which account will Ms. Moreau probably open?", ["Traveler", "Basic", "Family", "Saver"], "Cô hay làm việc ở nước ngoài và bực vì bị thu phí rút tiền. Gói Traveler rút ở nước nào cũng miễn phí."],
    ["Chi tiết", "What does Ms. Moreau do for a living?", ["She takes photographs", "She drives a taxi", "She works in a bank", "She teaches French"], "“I take pictures of buildings for magazines.”"],
    ["Nối hai bài", "How much will Ms. Moreau pay every month?", ["$6", "$0", "$9", "$3"], "Bảng ghi gói Traveler giá $6 một tháng."],
    ["Chi tiết", "What does Ms. Moreau want to know?", ["Whether she can keep her account number", "When the bank closes", "Whether her sister can join", "How to take out a loan"], "“Can I keep my old account number?”"],
  ], {
    passage: { form: "trang-web", title: "Choose your account", body: ["We have four accounts. You can open any of them online in ten minutes, and you can change to another one whenever you like."], table: [["Account", "Good for", "Per month"], ["Basic", "Everyday payments", "$0"], ["Saver", "Putting money aside", "$3"], ["Traveler", "No fee for cash in any country", "$6"], ["Family", "Up to five cards", "$9"]] },
    more: [{ form: "email", title: "A question before I join", meta: [["From", "Lucie Moreau"], ["To", "Open Bank"]], body: ["Hello,", "I take pictures of buildings for magazines, so I am in a different country almost every week. Last year, my bank took $212 from me just because I used cash machines abroad. When I saw that number, I decided to look for a new bank.", "I have found the right account on your page, I think. I have only one question. Can I keep my old account number? Forty magazines have it, and I do not want to write forty letters.", "Lucie Moreau"] }],
  })),
  unit(S, "p7", 12, "B2", "doi-song", questions([
    ["Chi tiết", "What does the advertisement say about the festival?", ["It takes place on a farm", "It lasts for a week", "It is free for everyone", "It is held in winter"], "“Three days of music on Hollow Farm.”"],
    ["Nối hai bài", "What type of ticket did Mr. Grant most likely buy?", ["Family tent", "One day", "Three days", "Silver bed"], "Ông đi cùng vợ và hai con, ngủ trong lều có sẵn: đúng vé gia đình có lều."],
    ["Chi tiết", "What was Mr. Grant's favorite part?", ["The quiet mornings", "The loud concerts", "The food trucks", "The fireworks"], "“The best hour was seven in the morning.”"],
    ["Nối hai bài", "Which promise in the advertisement was NOT kept?", ["Free water", "A quiet area for families", "A doctor on site", "Buses to the station"], "Quảng cáo hứa có nước uống miễn phí khắp nơi. Ông Grant viết phải trả ba đô một chai."],
    ["Vốn từ trong bài", "In the review, the word “spotless” is closest in meaning to", ["very clean", "very small", "hard to find", "brightly lit"], "“Spot” là vết bẩn, “spotless” là không một vết bẩn: rất sạch."],
  ], {
    passage: { form: "quang-cao", title: "Hollow Farm Festival, July 14 to 16", body: ["Three days of music on Hollow Farm. Forty bands, two stages, and one very patient cow.", "Free water everywhere. A quiet area for families. A doctor on site, day and night. Buses to the station every half hour."], table: [["Ticket", "What you get", "Price"], ["One day", "Friday, Saturday, or Sunday", "$45"], ["Three days", "Bring your own tent", "$110"], ["Family tent", "Four people, tent included", "$290"], ["Silver bed", "A real bed for one", "$340"]] },
    more: [{ form: "danh-gia", title: "We'll be back, with bottles", meta: [["By", "Peter Grant"], ["Rating", "4 out of 5"]], body: ["My wife and I took our two children to their first festival. The tent was ready when we arrived, with four beds and even a lamp. The toilets were spotless, which I had not expected.", "The best hour was seven in the morning. A man played the cello next to the pond, and there were perhaps twenty of us, with coffee and bare feet.", "One star less for this: it was thirty-three degrees on Saturday, and we had to pay three dollars for every bottle of water. The organizers told me that the pipes had broken. That can happen, but then the bottles should have been free."] }],
  })),
  unit(S, "p7", 13, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the first e-mail?", ["To ask about a bill", "To book a room", "To cancel an event", "To recommend a cook"], "Bà Ortega hỏi về hai khoản không hiểu trên hóa đơn."],
    ["Nối hai bài", "Which charge on the bill was a mistake?", ["The second microphone", "The coffee", "The hall", "The extra hour"], "Bà nói chỉ dùng một micro. Khách sạn trả lời micro thứ hai tính nhầm và bỏ khoản đó."],
    ["Nối ba bài", "How much will Ms. Ortega pay after the correction?", ["$1,070", "$1,110", "$1,030", "$800"], "Tổng cũ là $1,110, trừ $40 tiền micro thứ hai còn $1,070. Khoản một tiếng thêm vẫn giữ."],
    ["Chi tiết", "Why was an extra hour charged?", ["The meeting ended late", "The staff arrived early", "The guests ordered dinner", "The clock was wrong"], "“Your group left the hall at six, an hour later than planned.”"],
    ["Chi tiết", "What does Mr. Weber offer Ms. Ortega?", ["Free coffee at the next meeting", "A free night", "A new hall", "A gift for her boss"], "“The coffee will be on us next time.”"],
  ], {
    passage: { form: "hoa-don", title: "Hotel Lindenhof", meta: [["To", "Ortega Consulting"], ["Event", "Meeting on May 12"]], body: ["Total: $1,110. Please pay within thirty days."], table: [["Item", "Amount"], ["Hall, 9 a.m. to 5 p.m.", "$800"], ["Coffee and cake for 20", "$160"], ["Extra hour", "$110"], ["Second microphone", "$40"]] },
    more: [
      { form: "email", title: "Two questions", meta: [["From", "Rosa Ortega"], ["To", "Hotel Lindenhof"], ["Date", "May 20"]], body: ["Hello,", "Thank you for a very pleasant day. Everyone loved the hall, and one of my colleagues has asked for the cake recipe.", "I do not understand two things on your bill. We used only one microphone, because the second one did not work. And what is the extra hour? We had booked the hall for the whole day.", "Rosa Ortega"] },
      { form: "email", title: "Re: Two questions", meta: [["From", "Stefan Weber"], ["To", "Rosa Ortega"], ["Date", "May 21"]], body: ["Dear Ms. Ortega,", "You are right about the microphone. We should not have charged you for something that did not work, and I have taken it off the bill.", "As for the extra hour, your group left the hall at six, an hour later than planned. Two of our staff had to stay to prepare the room for a wedding. I hope that you understand.", "I would be happy to see you again. The coffee will be on us next time. The recipe is attached, but please do not show it to the hotel across the street.", "Stefan Weber"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "doi-song", questions([
    ["Mục đích bài", "What is the notice about?", ["A museum's request for help", "A change of address", "A lost painting", "A new café"], "Bảo tàng cần người tình nguyện cho Đêm Bảo tàng."],
    ["Nối hai bài", "Which job does Ms. Okafor want?", ["Reading stories to children", "Checking coats", "Guiding groups", "Selling drinks"], "Bà không đứng lâu được và từng đọc truyện trên đài, hợp với việc đọc truyện, được ngồi."],
    ["Nối hai bài", "What time will Ms. Okafor's job begin?", ["At 6 p.m.", "At 7 p.m.", "At 9 p.m.", "At 5 p.m."], "Bảng ghi đọc truyện cho trẻ từ 6 giờ tới 8 giờ tối."],
    ["Nối ba bài", "What did Mr. Finch change for Ms. Okafor?", ["The room", "The date", "The books", "The pay"], "Bảng ghi phòng đọc truyện ở tầng ba. Ông Finch dời xuống tầng trệt vì bà đau gối."],
    ["Chi tiết", "What does Mr. Finch ask Ms. Okafor to bring?", ["Her own favorite book", "A chair", "A photograph", "Her grandchildren"], "“Please bring the book that you loved most when you were eight.”"],
  ], {
    passage: { form: "thong-bao", title: "Museum Night needs you", body: ["On Saturday, September 19, our doors will be open until midnight. We expect three thousand visitors, and we cannot do it alone. Can you give us two hours? You will get a free dinner and a ticket for a year.", "Write to Alan Finch by September 5."], table: [["Job", "Time", "Place"], ["Checking coats", "5 to 7 p.m.", "Entrance"], ["Reading stories to children", "6 to 8 p.m.", "Third floor"], ["Guiding groups", "7 to 9 p.m.", "All floors"], ["Selling drinks", "9 to 11 p.m.", "Garden"]] },
    more: [
      { form: "email", title: "I have a voice", meta: [["From", "Grace Okafor"], ["To", "Alan Finch"], ["Date", "August 28"]], body: ["Dear Mr. Finch,", "I am seventy-four years old, and my knees are even older. I cannot stand for long, and stairs are my enemies. But I have a good voice. For twenty years, I read bedtime stories on the radio.", "Some of your visitors' parents may have fallen asleep to me. I would be glad to do it again for their children.", "Grace Okafor"] },
      { form: "email", title: "Re: I have a voice", meta: [["From", "Alan Finch"], ["To", "Grace Okafor"], ["Date", "August 29"]], body: ["Dear Ms. Okafor,", "I had to read your name twice. I was one of those children! When I told my mother, she asked if she could come, too.", "I have moved the reading corner to the ground floor, right beside the entrance, so you will not meet a single stair. There will be an armchair and a lamp.", "We have plenty of books, but please bring the book that you loved most when you were eight.", "Alan Finch"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "cong-viec", questions([
    ["Ý chính", "What does the article report?", ["A chain will close some stores", "A chain will change its name", "A new store has opened", "A manager has won a prize"], "“Hartley's will close nine of its forty stores by the end of the year.”"],
    ["Chi tiết", "According to the article, what will happen to the workers?", ["They will be offered jobs in other stores", "They will retire early", "They will receive a bonus", "They will work from home"], "“All workers will be offered a job in another store.”"],
    ["Nối hai bài", "What is the problem with the store in Wick?", ["The nearest other store is far away", "It sells too little", "The building is old", "It has no manager"], "Bà Muir viết cửa hàng gần nhất cách Wick hai tiếng lái xe, nên lời hứa chuyển chỗ làm không dùng được."],
    ["Nối ba bài", "What will most likely happen to the store in Wick?", ["Its workers will own it", "It will become a school", "It will be closed in July", "It will move to a bigger town"], "Bà Muir đề nghị để nhân viên mua lại, và ông Hartley trả lời đồng ý bán với giá một bảng."],
    ["Chi tiết", "What condition does Mr. Hartley set?", ["The name must be changed", "The store must stay open for ten years", "The workers must pay in cash", "The prices must stay the same"], "“You will have to find a new name.”"],
  ], {
    passage: { form: "bai-bao", title: "Hartley's to close nine stores", body: ["The department store chain Hartley's will close nine of its forty stores by the end of the year. Most of them are in small towns in the north, among them Wick, Thurso, and Nairn.", "“More people are shopping online, and heating a big building costs more every winter,” said company head James Hartley. All workers will be offered a job in another store, he added."] },
    more: [
      { form: "email", title: "Before you lock the door in Wick", meta: [["From", "Fiona Muir"], ["To", "James Hartley"], ["Date", "March 14"]], body: ["Dear Mr. Hartley,", "I have worked in your store in Wick for twenty-six years. I read in the newspaper that I will be offered a job in another store. The nearest one is a two-hour drive from here.", "We are eleven people. We know what the town needs, and it is not evening dresses. It is boots, school clothes, and wool. We have talked about it for three nights, and we would like to buy the store from you. We do not have much money. What would you ask for?", "Fiona Muir"] },
      { form: "email", title: "Re: Before you lock the door in Wick", meta: [["From", "James Hartley"], ["To", "Fiona Muir"], ["Date", "March 19"]], body: ["Dear Ms. Muir,", "My grandfather opened the store in Wick with borrowed money and forty pairs of boots. I think that he would have liked your letter.", "I would ask for one pound. It would cost me more than that to empty the building. You will have to find a new name, because ours belongs to the bank as much as to me. Everything on the shelves is yours.", "My lawyer will call you on Monday. Good luck, and please keep a pair of boots for me, size 43.", "James Hartley"] },
    ],
  })),
];
