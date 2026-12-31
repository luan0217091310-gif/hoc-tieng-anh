import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-9";

export const de9Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "doi-song", [
    p5("Giới từ", "You can borrow this film ___ two weeks.", ["for", "since", "at", "on"], "“For two weeks” là trong hai tuần. “Since” đi với một mốc thời gian."),
    p5("Đại từ", "This is my library card. Where is ___?", ["yours", "your", "you", "yourself"], "“Yours” thay cho “your library card”, đứng một mình."),
    p5("Thì của động từ", "I ___ my bag on the bus yesterday.", ["left", "leave", "have left", "am leaving"], "“Yesterday” là chuyện đã qua nên dùng quá khứ: “left”."),
    p5("Loại từ", "The teacher explained the answer very ___.", ["clearly", "clear", "clearing", "clearness"], "Bổ nghĩa cho “explained” cần trạng từ: “clearly”."),
    p5("So sánh", "This exercise is ___ than the last one.", ["easier", "easy", "easily", "easiest"], "Có “than” là so sánh hơn: “easier”."),
    p5("Vốn từ", "Keep your ___ if you want to return the shoes later.", ["receipt", "recipe", "reason", "record"], "Muốn trả hàng phải có biên lai: “receipt”. “Recipe” là công thức nấu ăn."),
    p5("Từ nối", "I called the shop, ___ nobody answered.", ["but", "because", "if", "or"], "Gọi rồi mà không ai nghe, hai ý trái nhau: “but”."),
    p5("Động từ khuyết thiếu", "You ___ eat in the reading room. It is not allowed.", ["must not", "do not have to", "are not", "have not"], "Bị cấm thì dùng “must not”. “Do not have to” là không bắt buộc, vẫn được phép."),
    p5("Lượng từ", "___ student gets a free notebook on the first day.", ["Each", "All", "Many", "Few"], "“Student” số ít và động từ là “gets”, nên dùng “Each”."),
    p5("Vốn từ", "The store will ___ my phone for free.", ["repair", "prepare", "compare", "appear"], "Sửa điện thoại là “repair”."),
  ]),
  unit(S, "p5", 2, "B1", "doi-song", [
    p5("Câu bị động", "All of the books must ___ by Friday.", ["be returned", "return", "returned", "be returning"], "Sách được người mượn trả lại, nghĩa bị động: “must be returned”."),
    p5("Vốn từ", "We are sorry for any ___ during the repair work.", ["inconvenience", "independence", "invention", "instruction"], "“Inconvenience” là sự bất tiện. Câu này hay gặp trên bảng thông báo."),
    p5("Loại từ", "Thank you for your ___ while we look for your order.", ["patience", "patient", "patiently", "patients"], "Sau “your” cần danh từ chỉ sự kiên nhẫn: “patience”. “Patients” là những người bệnh."),
    p5("Dạng V-ing", "Would you mind ___ a few minutes?", ["waiting", "to wait", "wait", "waited"], "Sau “Would you mind” dùng V-ing: “waiting”."),
    p5("Giới từ", "The machine comes ___ a two-year warranty.", ["with", "by", "of", "into"], "“Come with” là có kèm theo."),
    p5("Đại từ quan hệ", "The woman ___ you spoke to yesterday is our manager.", ["whom", "whose", "which", "what"], "Thay cho người, làm tân ngữ của “spoke to”: “whom”."),
    p5("Từ nối", "___ you have lost your receipt, we are unable to exchange the lamp.", ["Since", "Although", "Until", "Whether"], "“Since” ở đây là vì: vì mất biên lai nên không đổi cái đèn được."),
    p5("Vốn từ", "She ___ the exam because she had studied every day.", ["passed", "past", "paused", "posted"], "“Pass an exam” là thi đậu. “Past” đọc giống nhưng là quá khứ hoặc đi qua."),
    p5("Câu tường thuật", "The clerk said that the part ___ the next day.", ["would arrive", "has arrived", "arriving", "to arrive"], "Kể lại lời nói trong quá khứ, “will” đổi thành “would”: “would arrive”."),
    p5("Đại từ", "The students did the whole project by ___.", ["themselves", "them", "their", "theirs"], "“By themselves” là tự làm, không ai giúp."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "Customers often praise the ___ of our staff.", ["helpfulness", "helpful", "helpfully", "helped"], "Giữa “the” và “of” cần danh từ: “helpfulness” là sự tận tình."),
    p5("Vốn từ", "The warranty does not ___ damage that is caused by water.", ["cover", "recover", "discover", "uncover"], "Bảo hành “cover” cái gì là chịu trách nhiệm cho cái đó."),
    p5("Phân từ", "Customers ___ for more than ten minutes will be called back.", ["waiting", "waited", "wait", "to be waited"], "“Customers waiting” là gọn của “customers who are waiting”."),
    p5("Giới từ", "The teacher insists ___ seeing every draft.", ["on", "in", "for", "at"], "“Insist on doing something” là nhất quyết đòi làm gì."),
    p5("So sánh kép", "The more you read, the ___ your vocabulary becomes.", ["richer", "rich", "richest", "richly"], "“The more…, the richer…” là càng… càng…"),
    p5("Vốn từ", "Please ___ the problem in as much detail as possible.", ["describe", "subscribe", "prescribe", "inscribe"], "“Describe the problem” là mô tả vấn đề."),
    p5("Đảo ngữ", "Hardly ___ the phone down when it rang again.", ["had I put", "I had put", "I put", "have I put"], "“Hardly” đứng đầu câu thì đảo trợ động từ: “Hardly had I put… when…”"),
    p5("Từ nối", "You may renew a book twice, ___ nobody else has asked for it.", ["provided", "despite", "owing to", "so as"], "“Provided” là miễn là, với điều kiện là."),
    p5("Thì của động từ", "Ms. Hahn ___ here for thirty years when she retired last June.", ["had taught", "has taught", "teaches", "was taught"], "Việc kéo dài tới một lúc trong quá khứ: “had taught”."),
    p5("Vốn từ", "The course was canceled due to ___ demand.", ["insufficient", "inefficient", "indifferent", "independent"], "“Insufficient demand” là không đủ người muốn học."),
  ]),

  unit(S, "p6", 1, "A2", "doi-song", blanks({
    form: "thong-bao", title: "Join the Fern Street Library",
    body: ["You do not need money to join our library. You only need a card. [1] one, please show us a letter with your name and address on it.",
      "Children can choose their [2] books, but a parent has to sign the form. [3] It is the yellow paper next to the door.",
      "Please be [4] on the second floor. People are reading there, and some of them are sleeping."],
  }, [
    ["Dạng động từ", ["To get", "Get", "Gets", "Got"], "“To get one” là để có được một tấm thẻ: chỉ mục đích."],
    ["Vốn từ", ["own", "owner", "owning", "owned"], "“Their own books” là sách của riêng mình, tự mình chọn."],
    ["Chọn câu", ["You can find it at the entrance.", "Most children like animals.", "The books on the first floor are new.", "The library was built in 1960."], "“It” là tờ đơn vừa nhắc. Câu sau tả tờ đơn màu vàng cạnh cửa."],
    ["Loại từ", ["quiet", "quietly", "quite", "quietness"], "Sau “be” cần tính từ: “quiet”. “Quite” là khá, chỉ gần chữ."],
  ])),
  unit(S, "p6", 2, "B1", "mua-sam", blanks({
    form: "email", title: "Your blender", meta: [["From", "Petra Lindholm, Kitchen Service"], ["To", "Luis Moreno"]],
    body: ["Dear Mr. Moreno,", "Thank you for sending us your blender. I took it apart this morning and [1] a small plastic spoon between the knives.",
      "The spoon had stopped the motor, but the motor itself is fine. [2] I have cleaned it, put in two new screws, and tested it with a kilo of carrots.",
      "Normally, the warranty does not cover this kind of damage. [3], you have been our customer since 1999, so there is no charge. I am sending the spoon back, too, in case someone is looking [4] it.", "Petra Lindholm"],
  }, [
    ["Dạng động từ", ["found", "founded", "find", "finding"], "Song song với “took”, dùng quá khứ của “find”: “found”. “Founded” là thành lập."],
    ["Chọn câu", ["So you do not need to buy a new machine.", "Carrots contain a lot of water.", "We have not opened the package yet.", "The warranty is printed on yellow paper."], "Mô-tơ còn tốt, vì vậy khỏi mua máy mới. Câu sau kể tiếp việc đã sửa."],
    ["Từ nối", ["However", "Although", "Because", "Unless"], "Bảo hành không chịu, nhưng ông là khách lâu năm nên miễn phí: hai ý trái nhau, có dấu phẩy, dùng “However”."],
    ["Giới từ", ["for", "of", "by", "with"], "“Look for” là tìm: biết đâu có người đang tìm cái muỗng."],
  ])),
  unit(S, "p6", 3, "B1", "doi-song", blanks({
    form: "bai-bao", title: "Reading at seventy-one",
    body: ["When Rosa Delgado was a child, there was no school in her village. Last year, at the age of seventy-one, she [1] for a reading class at the library.",
      "“The first word that I read by myself was “exit,”” she says, laughing. [2] Now she reads the labels in the supermarket, the names of the streets, and the letters from her son in Canada. “For years, my neighbor read them to me,” she says. “She always knew everything [3] I did.”",
      "Ms. Delgado has missed only one class [4] far. That was the day on which her grandson was born."],
  }, [
    ["Cụm động từ", ["signed up", "gave up", "broke down", "ran out"], "“Sign up for a class” là đăng ký một lớp học."],
    ["Chọn câu", ["It was written above the classroom door.", "The library has a small garden.", "Her son moved away in 1998.", "She does not like to laugh."], "“It” là chữ “exit” vừa nhắc, vốn hay ghi trên cửa ra vào."],
    ["Từ nối", ["before", "during", "than", "of"], "Hàng xóm đọc thư giùm nên biết chuyện trước cả bà: “before I did”."],
    ["Cụm từ", ["so", "too", "as", "very"], "“So far” là cho tới giờ."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Our evening courses", meta: [["From", "Judith Okonkwo, Adult Education Center"], ["To", "All teachers"]],
    body: ["Dear colleagues,", "The number of people in our evening courses has fallen [1] over the past three years. We asked those who had left why they did not come back. Most of them had liked the courses. What they had not liked was the time.",
      "Many of our students start work at six in the morning. [2] From September, we will therefore offer the most popular courses on Saturday mornings [3] on weekday evenings.",
      "I know that this is a lot to ask. Anyone who [4] teach on a Saturday will get the following Monday off. Please write to me by June 1.", "Judith Okonkwo"],
  }, [
    ["Loại từ", ["steadily", "steady", "steadiness", "steadied"], "Bổ nghĩa cho “has fallen” cần trạng từ: “steadily” là đều đặn."],
    ["Chọn câu", ["At eight in the evening, they can hardly keep their eyes open.", "They would like to have more homework.", "The building stays open until ten.", "Saturday is a popular day for shopping."], "Dậy từ sáng sớm nên tối thì buồn ngủ. Câu sau có “therefore” nối từ lý do này."],
    ["Từ nối", ["rather than", "except", "in case", "as well"], "“Rather than” là thay vì: sáng thứ Bảy thay vì tối trong tuần."],
    ["Dạng động từ", ["agrees to", "agree to", "agreeing to", "is agreed"], "“Anyone” là số ít nên dùng “agrees to teach”."],
  ])),

  unit(S, "p7", 1, "A2", "doi-song", questions([
    ["Chi tiết", "When can people return their books?", ["At any time", "Only in the morning", "On weekdays only", "When the library is open"], "“Our book box is open day and night.”"],
    ["Chi tiết", "What did somebody put into the box last week?", ["Something to eat", "Some letters", "An animal", "Old clothes"], "“Last week, somebody returned a pizza.”"],
  ], { passage: { form: "thong-bao", title: "Closed? No problem!", body: ["Our book box is open day and night. Open the green door, put your book in, and close the door again.", "Please put in only books. Last week, somebody returned a pizza. It was not even ours."] } })),
  unit(S, "p7", 2, "A2", "doi-song", questions([
    ["Lý do", "Why does Ms. Lin write to Mr. Ford?", ["Her son says that he is ill", "Her son has lost his book", "She will be late for a meeting", "She has a question about homework"], "“Tim is ill today. He can't come to school.”"],
    ["Hàm ý", "At 8:11, what does Ms. Lin most likely mean when she writes, “I see”?", ["She understands why Tim wants to stay at home", "She is looking at a photo", "She agrees that Tim needs a doctor", "She would like to see the test"], "Nghe có bài kiểm tra toán lúc mười giờ, cô hiểu ra Tim giả bệnh. Hai phút sau cô báo Tim sẽ tới."],
  ], { passage: { form: "tin-nhan", body: ["Grace Lin (8:05): Good morning, Mr. Ford. Tim is ill today. He can't come to school.", "Alan Ford (8:07): I'm sorry to hear that. What's wrong?", "Grace Lin (8:08): He says that his stomach hurts. He looks fine to me.", "Alan Ford (8:10): We have a math test at ten.", "Grace Lin (8:11): I see.", "Grace Lin (8:13): He'll be there in twenty minutes."] } })),
  unit(S, "p7", 3, "A2", "doi-song", questions([
    ["Chi tiết", "What time does the Polish class begin?", ["At 10:00 a.m.", "At 5:30 p.m.", "At 7:00 a.m.", "At 8:00 p.m."], "Lớp tiếng Ba Lan học thứ Bảy, và “The Saturday class begins at 10:00 a.m.”"],
    ["Chi tiết", "How often does the Spanish 2 class meet?", ["Twice a week", "Once a week", "Every day", "Twice a month"], "Bảng ghi Spanish 2 học thứ Ba và thứ Năm."],
  ], { passage: { form: "lich", title: "Summer courses at the Language House", body: ["The evening classes begin at 5:30 p.m. The Saturday class begins at 10:00 a.m."], table: [["Course", "Days", "First class"], ["Spanish 1", "Monday and Wednesday", "July 3"], ["Spanish 2", "Tuesday and Thursday", "July 4"], ["Italian 1", "Friday", "July 7"], ["Polish 1", "Saturday", "July 8"]] } })),
  unit(S, "p7", 4, "B1", "mua-sam", questions([
    ["Mục đích bài", "Why did Mr. Keller write the e-mail?", ["To ask for a new product", "To thank a police officer", "To report a car accident", "To order a birthday gift"], "“What do I have to do to get a new one?”: ông muốn đổi cây dù mới."],
    ["Chi tiết", "What does Mr. Keller send with his e-mail?", ["Two photos", "The umbrella", "A receipt", "A weather report"], "“I have attached two photos.”"],
  ], { passage: { form: "email", title: "No longer a king", meta: [["From", "Bruno Keller"], ["To", "Storm King Umbrellas"]], body: ["Hello,", "Your umbrella is called Storm King. Last Tuesday, there was a storm, and it is no longer a king. It flew across the street and landed on a police car.", "I have attached two photos. The first one shows the umbrella. The second one shows the police officer, who was very kind about it.", "Your web page says, “Guaranteed for five years.” I bought mine in March. What do I have to do to get a new one?", "Bruno Keller"] } })),
  unit(S, "p7", 5, "B1", "doi-song", questions([
    ["Ý chính", "What can people do at this place?", ["Borrow useful objects", "Buy used furniture", "Rent a room", "Take cooking lessons"], "“You can borrow what you do not need to own.”"],
    ["Chi tiết", "What should members do if something breaks?", ["Tell the staff", "Buy a new one", "Repair it at home", "Pay twenty-five dollars"], "“If something breaks, tell us. We will not be angry.”"],
    ["Suy luận", "What is suggested about the blue machine?", ["Nobody knows what it does", "It is broken", "It is very popular", "It belongs to a volunteer"], "Họ đang tìm “somebody who knows what the blue machine on shelf nine is for”."],
  ], { passage: { form: "trang-web", title: "The Library of Things", body: ["How often do you use your drill? Once a year? At the Library of Things, you can borrow what you do not need to own: drills, tents, sewing machines, and a very large soup pot.", "Membership costs $25 a year, and you can keep each thing for a week. Please bring it back clean. If something breaks, tell us. We will not be angry. Our volunteers repair things every Thursday, and they love a challenge.", "What we need at the moment: a second ladder, and somebody who knows what the blue machine on shelf nine is for."] } })),
  unit(S, "p7", 6, "B1", "cong-nghe", questions([
    ["Chi tiết", "What can Milo do?", ["Change an address", "Repair a product", "Answer the phone", "Write a complaint"], "“I can tell you where your package is, change your address, and cancel an order.”"],
    ["Chi tiết", "How can customers reach a human being?", ["By writing one word", "By sending their password", "By calling before seven", "By giving their order number"], "“If your problem is unusual, please write “person.””"],
    ["Chi tiết", "What do customers NOT have to do when a person answers?", ["Tell the whole story again", "Wait for a reply", "Write in English", "Give their name"], "“You do not have to explain everything again.”"],
  ], { passage: { form: "trang-web", title: "You are talking to a machine", body: ["Hello! I am Milo, and I am a computer program. I can tell you where your package is, change your address, and cancel an order. I do this at any hour, and I never get tired.", "There are things that I am not good at. If your problem is unusual, please write “person.” A human being will answer between 7 a.m. and 10 p.m. You do not have to explain everything again, because they can read what you wrote to me.", "Please never send me your password. I will not ask for it. If somebody does, it is not me."] } })),
  unit(S, "p7", 7, "B1", "doi-song", questions([
    ["Chi tiết", "What was Mr. Petrovic's job before he drove the bus?", ["Math teacher", "Musician", "Engineer", "Police officer"], "Ông “had been a math teacher before he retired”."],
    ["Chi tiết", "What can the winner do?", ["Choose the music", "Sit next to the driver", "Get off first", "Write the next problem"], "“Whoever solves it first may choose the music.”"],
    ["Suy luận", "What is true about the bus ride today?", ["It is quieter than it used to be", "It is shorter than before", "It costs less", "It has fewer passengers"], "“For years, it was loud. Now it is almost silent.”"],
  ], { passage: { form: "bai-bao", title: "Seven times eight", body: ["Every afternoon, forty children ride home through the hills on Stan Petrovic's bus. The trip takes fifty minutes. For years, it was loud. Now it is almost silent, at least until the last stop.", "It began when a girl asked him what seven times eight was. Petrovic, who had been a math teacher before he retired, told her how to find out. The next day, five children sat behind him. Today, he writes a problem on a board before he starts the engine. Whoever solves it first may choose the music.", "“I never look at the board while I'm driving,” he says. “And I never tell them the answer. I just say “warmer” or “colder.””"] } })),
  unit(S, "p7", 8, "B2", "doi-song", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To argue against a plan", "To ask for new books", "To announce a chess club", "To thank a council member"], "Hội đồng muốn đóng thư viện ngày thứ Hai. Bà đưa lý do không nên."],
    ["Suy luận", "Why do the two gentlemen most likely come to the library?", ["It is warm there", "They want to learn chess", "They need a computer", "They are waiting for the nurse"], "Họ chơi cờ cạnh lò sưởi “because it is cold at home”."],
    ["Chi tiết", "What does Ms. Yusuf suggest?", ["Closing at another time", "Lending fewer books", "Buying more computers", "Opening on Sundays"], "“If we really have to close, please let it be Saturday morning.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Your numbers do not show them.”", ["[3]", "[1]", "[2]", "[4]"], "“Them” là tất cả những người vừa kể, không ai mượn sách nên không có trong số liệu. Câu này đứng cuối đoạn đó."],
  ], { passage: { form: "email", title: "Come and see us on a Monday", meta: [["From", "Amina Yusuf, City Library"], ["To", "Paul Hendry, City Council"]], body: ["Dear Mr. Hendry,", "I have read that the council would like to save money by closing the library on Mondays. [1] On paper, this makes sense. We lend fewer books on Mondays than on any other day.", "However, I invite you to come by next Monday and see who is here. You will find people who are looking for work and need a computer. You will find two old gentlemen who play chess next to the radiator because it is cold at home. [2] You will find a nurse who has just finished the night shift and would like to sit somewhere quiet. None of these people will borrow a book. [3]", "If we really have to close, please let it be Saturday morning. [4] At that time, most of our readers have somewhere else to go.", "Amina Yusuf"] } })),
  unit(S, "p7", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["How a company learns from complaints", "How to build a chair", "Why workers are unhappy", "How to record a phone call"], "Cả công ty cùng nghe cuộc gọi giận nhất tuần để biết phải sửa gì."],
    ["Chi tiết", "What are the employees NOT told?", ["Who answered the call", "What the customer said", "How long the call was", "What the question is"], "“The name of the person who took the call is never mentioned.”"],
    ["Suy luận", "What is suggested about the instructions?", ["They have become easier to follow", "They are longer than before", "They are written by customers", "They are no longer printed"], "Bản hướng dẫn được thử bởi “people who have never held a hammer”, nên người mới cũng hiểu."],
    ["Vốn từ trong bài", "The word “admits” in paragraph 2 is closest in meaning to", ["confesses", "enters", "refuses", "allows"], "Giám đốc thừa nhận lúc đầu ai cũng ghét: “confesses”. “Admit” còn nghĩa là cho vào, nhưng không phải ở đây."],
  ], { passage: { form: "bai-bao", title: "The angriest call of the week", body: ["On Monday mornings, the two hundred employees of the furniture maker Holm and Daughter sit down together and listen to a complaint. It is a recording of a real phone call, and it is always the angriest one of the week.", "“At first, people hated it,” admits director Birte Holm. “They thought that we wanted to punish somebody.” In fact, the name of the person who took the call is never mentioned. The question is always the same: What could we have done a month ago so that this call would never have happened?", "The answers have changed the company. Screws now come in small bags with numbers on them. Instructions are tested by people who have never held a hammer. And the recordings are getting shorter. Last Monday's lasted eleven seconds. A man was upset because his new chair was so comfortable that he had missed his train."] } })),
  unit(S, "p7", 10, "B2", "doi-song", questions([
    ["Vấn đề", "Why does Ms. Stone need help?", ["She has lost her voice", "She has missed the bus", "She has forgotten her notes", "She has two classes at the same time"], "“I've lost my voice. I can't say a word.”"],
    ["Hàm ý", "At 7:05, what does Ms. Amador most likely mean when she writes, “I only know what happened yesterday”?", ["She does not know much about history", "She has read the newspaper", "She was at school yesterday", "She has forgotten something important"], "Cô nói đùa rằng chuyện xưa thì cô không biết, nên không dạy lịch sử được."],
    ["Chi tiết", "Why is Mr. Dunne a good choice?", ["He was there when it happened", "He used to teach history", "He built the new bridge", "He has a clear voice"], "“Isn't our cook's father over a hundred? He was there.”"],
    ["Suy luận", "What is suggested at 7:16?", ["Mr. Dunne has agreed to come", "Mr. Dunne is not at home", "Mr. Dunne is still asleep", "Mr. Dunne needs a car"], "“He's already putting on his tie”: ông đang sửa soạn để tới lớp."],
  ], { passage: { form: "tin-nhan", body: ["Maya Stone (7:02): I've lost my voice. I can't say a word. Can anyone take my history class at nine?", "Jon Webb (7:04): I'm teaching at nine. Ruth?", "Ruth Amador (7:05): History? I only know what happened yesterday.", "Maya Stone (7:06): It's about the night when the old bridge burned down.", "Jon Webb (7:08): Wait. Isn't our cook's father over a hundred? He was there.", "Ruth Amador (7:09): Mr. Dunne! He lives across the street. He tells that story to everyone who stands still.", "Maya Stone (7:10): Would he do it?", "Ruth Amador (7:16): I've just rung his bell. He's already putting on his tie.", "Maya Stone (7:17): You're wonderful. I'll come, too. I just won't talk."] } })),

  unit(S, "p7", 11, "B1", "mua-sam", questions([
    ["Chi tiết", "How long is the battery covered?", ["For two years", "For one year", "For ten years", "It is not covered"], "Bảng ghi pin được bảo hành hai năm."],
    ["Nối hai bài", "Which part will the company replace for free?", ["The motor", "The glass bowl", "The knives", "The battery"], "Máy mua ba năm trước. Mô-tơ bảo hành mười năm nên còn hạn, tô thủy tinh chỉ một năm nên hết hạn."],
    ["Chi tiết", "What happened to the glass bowl?", ["It fell on the floor", "It got too hot", "It was lost", "It was never delivered"], "“The glass bowl fell on the floor. That was the cat's fault.”"],
    ["Nối hai bài", "What is true about sending the machine?", ["The company will pay for it", "It takes three weeks", "It is not possible", "A neighbor will do it"], "Thẻ bảo hành ghi “We pay for shipping both ways.”"],
    ["Chi tiết", "Why does Ms. Farouk need the machine by May 20?", ["She is cooking for many people", "She is going on vacation", "Her warranty will end", "She wants to sell it"], "“A hundred people are coming to our spring dinner.”"],
  ], {
    passage: { form: "phieu", title: "SilverLine kitchen machines: your warranty", body: ["Please keep your receipt. We pay for shipping both ways."], table: [["Part", "Covered for"], ["Motor", "Ten years"], ["Battery", "Two years"], ["Glass bowl", "One year"], ["Knives", "Not covered"]] },
    more: [{ form: "email", title: "The cat and the motor", meta: [["From", "Dina Farouk"], ["To", "SilverLine"], ["Date", "May 2"]], body: ["Hello,", "Three years ago, I bought one of your machines for my soup kitchen, and I love it. Unfortunately, two things went wrong last week. First, the glass bowl fell on the floor. That was the cat's fault. Then the motor stopped, and that was nobody's fault.", "I have the receipt here in front of me. Where should I send the machine? I need it back by May 20, because a hundred people are coming to our spring dinner.", "Dina Farouk"] }],
  })),
  unit(S, "p7", 12, "B2", "doi-song", questions([
    ["Chi tiết", "According to the web page, who can take a course for half the price?", ["People who are looking for work", "People who sign up early", "People who take two courses", "People who live near the school"], "“People who are over sixty-five or looking for work pay half.”"],
    ["Nối hai bài", "Which course did Mr. Nagy choose?", ["Writing Your Life", "Public Speaking", "Basic Repairs at Home", "Bookkeeping for Beginners"], "Khóa thứ Năm, và ông muốn viết lại sáu mươi tám năm đời mình cho cháu."],
    ["Nối hai bài", "How much will Mr. Nagy most likely pay?", ["$55", "$110", "$75", "$60"], "Khóa giá 110 đô. Ông sáu mươi tám tuổi, trên sáu mươi lăm nên trả một nửa: 55 đô."],
    ["Nối hai bài", "Why would the course normally be canceled?", ["Too few people have joined", "The teacher is ill", "The room is too small", "The price is too low"], "Phải có ít nhất tám người, mà chỉ có năm người đăng ký."],
    ["Vốn từ trong bài", "In the e-mail, the word “single” in paragraph 3 is closest in meaning to", ["one", "lonely", "unmarried", "simple"], "“Lose a single chapter” là mất dù chỉ một chương: “one”. “Unmarried” là nghĩa dùng cho người."],
  ], {
    passage: { form: "trang-web", title: "Evening School: autumn courses", body: ["People who are over sixty-five or looking for work pay half. If fewer than eight people join a course, it will be canceled."], table: [["Course", "Day", "Price"], ["Bookkeeping for Beginners", "Monday", "$180"], ["Public Speaking", "Tuesday", "$150"], ["Basic Repairs at Home", "Wednesday", "$120"], ["Writing Your Life", "Thursday", "$110"]] },
    more: [{ form: "email", title: "Your Thursday course", meta: [["From", "Evening School"], ["To", "Walter Nagy"]], body: ["Dear Mr. Nagy,", "You signed up for our Thursday course, and we loved your letter. What a good idea to write down your sixty-eight years for your granddaughter!", "Unfortunately, only five people have joined. Normally, that would be the end of it. But your teacher, Ms. Abara, has read the five letters, and she refuses to give up. She has offered to teach the course in her own living room, with tea, for the same price.", "Her apartment is on the third floor, and there is no elevator. Would that be a problem for you? We would hate to lose a single chapter.", "Evening School"] }],
  })),
  unit(S, "p7", 13, "B2", "doi-song", questions([
    ["Chi tiết", "What has changed at the library?", ["Readers no longer pay for late books", "Readers can keep books for a year", "The library has moved", "The library has fewer books"], "“The Central Library will no longer charge for late books.”"],
    ["Nối hai bài", "Why can Mr. Lang not borrow another book right now?", ["His book is more than thirty days late", "He has lost his card", "He owes a lot of money", "He lives too far away"], "Quy định mới: trễ quá ba mươi ngày thì không mượn được cho tới khi trả. Sách của ông mượn từ năm 1987."],
    ["Chi tiết", "Why did Mr. Lang not return the book earlier?", ["He was ashamed", "He was still reading it", "He thought that it was lost", "He was at sea"], "“With every year, the fine grew, and so did my shame.”"],
    ["Chi tiết", "What did the library do in 1990?", ["It bought another copy", "It wrote to Mr. Lang", "It started a sailing course", "It changed its rules"], "Thư viện “bought a new copy in 1990” vì tưởng sách đã mất."],
    ["Suy luận", "What is true about Mr. Lang's book?", ["Another book was away even longer", "It is the oldest book in the library", "It has to be paid for", "It cannot be used anymore"], "Có cuốn mượn từ năm 1961, nên bà đùa “you are not even our winner”."],
  ], {
    passage: { form: "thong-bao", title: "No more fines!", body: ["From March 1, the Central Library will no longer charge for late books.", "If a book is more than thirty days late, you cannot borrow anything new until you bring it back. Books that are lost still have to be paid for."] },
    more: [
      { form: "email", title: "A book about knots", meta: [["From", "Otto Lang"], ["To", "Central Library"], ["Date", "March 5"]], body: ["Dear library,", "In 1987, I borrowed a book about knots for my sailing exam. I passed. I sailed for thirty years, and I never brought the book back. With every year, the fine grew, and so did my shame.", "Yesterday, I read that you no longer charge for late books. It is lying here on my kitchen table, with a coffee stain on page 40. May I bring it back myself? I would like to borrow another one, if you still trust me.", "Otto Lang"] },
      { form: "email", title: "Re: A book about knots", meta: [["From", "Hana Suzuki, Central Library"], ["To", "Otto Lang"], ["Date", "March 6"]], body: ["Dear Mr. Lang,", "Please do! Your card will work again the moment you put the book on my desk. We thought that it was lost and bought a new copy in 1990, so now we will have two. Only one of them has seen the ocean.", "By the way, 212 books have come home since Monday. One of them was borrowed in 1961, so you are not even our winner.", "Hana Suzuki"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "doi-song", questions([
    ["Chi tiết", "According to the web page, how much do teachers pay?", ["Nothing", "Half of the price", "The same as children", "Twenty-five dollars"], "“Teachers enter for free.”"],
    ["Nối hai bài", "Which program will Mr. Mbeki's students most likely do?", ["Build a Bridge", "Colors and Light", "Inside a Robot", "The World under Water"], "Học sinh mười và mười một tuổi: đúng nhóm 9 tới 12 của “Build a Bridge”."],
    ["Nối hai bài", "Why will the class be divided?", ["It has more than twenty-five children", "The children speak different languages", "The bus is too small", "One group will arrive later"], "Mỗi chương trình nhận tối đa 25 em, lớp có 31 em."],
    ["Nối ba bài", "How long will the students spend watching the stars?", ["45 minutes", "60 minutes", "90 minutes", "Two hours"], "Thư trả lời ghi nhóm chờ sẽ xem “Stars at Noon”, bảng ghi chương trình đó dài 45 phút."],
    ["Chi tiết", "How does Ms. Vogt answer the question about the wheelchair?", ["She tells a story about another visitor", "She sends a map of the building", "She suggests a different program", "She asks for more information"], "Bà kể cây cầu chắc nhất từ trước tới giờ do một cô bé ngồi xe lăn làm."],
  ], {
    passage: { form: "trang-web", title: "School classes at the Science House", body: ["Each program is for up to 25 children. Larger classes are divided into two groups. Teachers enter for free."], table: [["Program", "Age", "Length"], ["Colors and Light", "6 to 8", "60 minutes"], ["Build a Bridge", "9 to 12", "90 minutes"], ["Inside a Robot", "13 to 16", "2 hours"], ["Stars at Noon", "All ages", "45 minutes"]] },
    more: [
      { form: "email", title: "Our visit on April 17", meta: [["From", "Carlos Mbeki"], ["To", "Science House"]], body: ["Hello,", "I would like to visit you with my class on April 17. There are thirty-one of them, and they are ten and eleven years old. We have to leave at one o'clock, because our bus driver has another trip.", "One of my students uses a wheelchair. Can he do everything that the others do? He hates to sit and watch.", "Carlos Mbeki"] },
      { form: "email", title: "Re: Our visit on April 17", meta: [["From", "Ilse Vogt, Science House"], ["To", "Carlos Mbeki"]], body: ["Dear Mr. Mbeki,", "We look forward to meeting all thirty-one of you! The first group will start at 9:30 and the second one at 11:00, so everyone will be finished by 12:30. While one group is building, the other one can see “Stars at Noon.”", "About your student: The strongest bridge in the history of our museum was built last year by a girl in a wheelchair. Then she drove across it. Please tell him that he will have to do better than that.", "Ilse Vogt"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "doi-song", questions([
    ["Chi tiết", "What should customers send together with a toy?", ["A note about the problem", "A photo of the toy", "Some old cloth", "A payment"], "“Send us the patient with a short note about what is wrong.”"],
    ["Chi tiết", "What happened to Captain?", ["He was damaged in a washing machine", "He was forgotten on a train", "He was bitten by a dog", "He was left in the rain"], "“The washing machine ate his left ear.”"],
    ["Nối ba bài", "Why did Dr. Novotny most likely use an old coat?", ["The new ear should not look new", "New cloth was too expensive", "Ida asked for a coat", "It was the only gray thing in the shop"], "Mẹ Ida viết “Please do not give him an ear that looks new.”"],
    ["Nối hai bài", "When will Captain leave the toy hospital?", ["Before Ida starts school", "On Ida's first day of school", "After Ida has started school", "On Ida's birthday"], "Ida vào học ngày 20. Bác sĩ viết ngày 12 rằng ngày mai Captain sẽ về nhà."],
    ["Chi tiết", "What does Dr. Novotny want instead of money?", ["News about school", "A photo of Ida", "A gray sock", "A visit from Ida"], "“You can pay me by telling me what school is like.”"],
  ], {
    passage: { form: "trang-web", title: "The Toy Hospital", body: ["Has your bear lost an eye? Has your doll stopped talking? Send us the patient with a short note about what is wrong. Most operations take a week. New eyes are always free."] },
    more: [
      { form: "email", title: "Captain", meta: [["From", "Helga Strand"], ["To", "The Toy Hospital"], ["Date", "June 8"]], body: ["Dear Dr. Novotny,", "Captain is a gray rabbit. My daughter Ida, who is five, has slept next to him every night of her life. On Sunday, the washing machine ate his left ear.", "Please do not give him an ear that looks new. Ida says that he would feel strange. She has packed a sock for him, which is his blanket, and she would like to know if it will hurt.", "Could he be back by the 20th? That is the day when she starts school.", "Helga Strand"] },
      { form: "email", title: "Your rabbit is very brave", meta: [["From", "Emil Novotny"], ["To", "Ida Strand"], ["Date", "June 12"]], body: ["Dear Ida,", "Captain felt nothing, because he was asleep under his sock. His new ear used to be part of my old winter coat. It is just as soft and just as gray as the other one. Nobody will notice, except you.", "He has made friends with a bear from Norway, but he misses you. Tomorrow, he will travel home.", "This operation was a special one, so I do not want any money. You can pay me by telling me what school is like. I have forgotten.", "Dr. Emil Novotny"] },
    ],
  })),
];
