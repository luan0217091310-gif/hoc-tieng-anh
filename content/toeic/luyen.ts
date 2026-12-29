import type { Lesson } from "../types.ts";
import { blanks, p1, p2, p5, questions } from "./khuon.ts";

/* Bài luyện từng phần. Có mẹo riêng cho dạng câu hỏi, chấm ngay từng câu. */

export const toeicLuyen: Lesson[] = [
  {
    id: "toeic-p1-1", skill: "nghe", level: "A2", topic: "doi-song", part: "p1", set: "luyen",
    title: "Tả ảnh: người và vật", hook: "Two people are ___ side by side.",
    tip: { text: "Nhìn ảnh trước, tự hỏi ai đang làm gì và đồ vật nằm ở đâu. Loại ngay câu nhắc tới thứ không có trong ảnh. Ảnh không có người thì câu “is being + động từ” hầu như luôn sai.",
      examples: [["The table has been set.", "Bàn đã được bày sẵn."], ["The table is being set.", "Có người đang bày bàn."]] },
    items: [
      p1("chay-bo", "W", ["Two people are running along a road.", "Two people are resting on a bench.", "A road is being repaired.", "Some cars are stopped at a light."], "Hai người đang chạy trên đường: “running along a road”. Không có ghế, xe hơi hay việc sửa đường."),
      p1("loi-di-bo", "M", ["Some people are on a moving walkway.", "Some people are boarding a plane.", "A man is opening a window.", "Passengers are waiting in line."], "“Moving walkway” là băng chuyền chở người đi bộ, hay thấy ở sân bay. Họ đang đi chứ không xếp hàng."),
      p1("quan-ca-phe", "BW", ["Employees are working behind a counter.", "Customers are sitting at a table.", "A sign is being taken down.", "A woman is sweeping the floor."], "Hai nhân viên đứng làm việc sau quầy: “behind a counter”. Tấm bảng ở trên tường, không ai tháo xuống."),
      p1("cong-nhan", "BM", ["A worker is wearing a safety helmet.", "A worker is putting on his gloves.", "A worker is digging a hole.", "A worker is talking on the phone."], "“Is wearing” là đang đội sẵn trên người; “is putting on” là đang làm động tác mặc vào. Đề hay gài hai cụm này."),
      p1("truoc-nha", "W", ["A bicycle is parked in front of a building.", "A bicycle is being repaired.", "Some flowers are being planted.", "A man is standing at the door."], "Xe đạp dựng trước nhà: “is parked in front of”. Ảnh không có người nên “being repaired”, “being planted” đều sai."),
      p1("hop-nhom", "M", ["Some people are sitting around a table.", "Some people are shaking hands.", "A man is writing on a board.", "Drinks are being poured into glasses."], "Họ ngồi quanh bàn: “sitting around a table”. Ly nước đã có sẵn trên bàn, không ai đang rót."),
    ],
  },
  {
    id: "toeic-p2-1", skill: "nghe", level: "A2", topic: "cong-viec", part: "p2", set: "luyen",
    title: "Hỏi đáp: bắt chữ để hỏi", hook: "___ does the store open?",
    tip: { text: "Chữ đầu câu quyết định gần hết: when cần giờ, where cần chỗ, who cần người. Câu hỏi bắt đầu bằng when, where, who, why, how thì không bao giờ trả lời bằng yes hay no.",
      examples: [["Where is the meeting?", "Họp ở đâu?"], ["In room five.", "Ở phòng số năm."]] },
    items: [
      p2("câu hỏi Where", ["W", "Where did you park the car?"], "M", ["Behind the hotel.", "Yes, it's a nice park.", "About an hour ago."], "“Where” cần nơi chốn: phía sau khách sạn. “Park” vừa là đỗ xe vừa là công viên, đề dùng để gài."),
      p2("câu hỏi When", ["M", "When will the package arrive?"], "W", ["Sometime tomorrow.", "In a large box.", "To the front office."], "“When” cần thời gian: “Sometime tomorrow”, một lúc nào đó ngày mai."),
      p2("câu hỏi Who", ["BW", "Who left this umbrella here?"], "BM", ["I think it's Emma's.", "On the left side.", "It's raining again."], "“Who” hỏi người. “Left” trong câu hỏi là quá khứ của “leave”, không phải bên trái."),
      p2("câu hỏi có không", ["M", "Is the copy machine working now?"], "BW", ["Yes, they fixed it this morning.", "A cup of coffee, please.", "I work on the third floor."], "Câu hỏi “Is…” trả lời được bằng “Yes”: máy vừa sửa sáng nay."),
      p2("câu hỏi How much", ["W", "How much is this lamp?"], "M", ["It's thirty dollars.", "It's too bright.", "Just one, thanks."], "“How much is…” hỏi giá."),
      p2("lời mời", ["BM", "Would you like to join us for lunch?"], "W", ["I'd love to, thanks.", "It was delicious.", "He joined last year."], "Lời mời thì nhận bằng “I'd love to”. “Joined” chỉ lặp âm."),
    ],
  },
  {
    id: "toeic-p2-2", skill: "nghe", level: "B1", topic: "cong-viec", part: "p2", set: "luyen",
    title: "Hỏi đáp: trả lời vòng", hook: "I'm not ___. Ask Karen.",
    tip: { text: "Ở mức khó, câu đúng thường không trả lời thẳng: “tôi không rõ”, “hỏi Karen đi”, “chưa quyết định”. Câu nào lặp lại y âm trong câu hỏi thì nên nghi ngờ.",
      examples: [["Who's leading the tour?", "Ai dẫn đoàn vậy?"], ["They haven't decided yet.", "Họ chưa quyết định."]] },
    items: [
      p2("trả lời gián tiếp", ["M", "Which hotel are we staying at?"], "W", ["Let me check my e-mail.", "For three nights.", "She stayed at home."], "Chưa nhớ nên xem lại email. Đây là cách trả lời vòng rất hay gặp."),
      p2("câu kể", ["BW", "The projector in this room doesn't work."], "BM", ["Let's use the one next door.", "It's an interesting project.", "I work here, too."], "Nghe báo máy chiếu hỏng, phản hồi hợp lý là dùng máy phòng bên. “Project” gần âm với “projector”."),
      p2("câu hỏi phủ định", ["W", "Didn't you order more envelopes?"], "M", ["They're arriving this afternoon.", "In alphabetical order.", "The letter was short."], "Ý là có đặt rồi, chiều nay tới. “Order” ở câu gài nghĩa là thứ tự."),
      p2("lời gợi ý", ["BM", "How about taking a short break?"], "BW", ["Good idea, I need some water.", "Be careful, it's glass.", "I took the bus."], "“How about…-ing” là rủ. “Break” còn nghĩa là vỡ, nên có câu gài về thủy tinh."),
      p2("câu hỏi đuôi", ["W", "This is the last train tonight, isn't it?"], "M", ["No, there's one more at midnight.", "It lasts for an hour.", "I trained her myself."], "Hỏi xác nhận có phải chuyến cuối không, trả lời: còn một chuyến lúc nửa đêm."),
      p2("trả lời gián tiếp", ["M", "Can you work my shift on Saturday?"], "W", ["I have a wedding that day.", "Press the shift key.", "Saturday was busy."], "Không nói “no” nhưng “hôm đó tôi có đám cưới” tức là không làm thay được."),
    ],
  },
  {
    id: "toeic-p3-1", skill: "nghe", level: "A2", topic: "mua-sam", part: "p3", set: "luyen",
    title: "Hội thoại ngắn: ở đâu, vấn đề gì", hook: "Someone is coming to ___ it.",
    tip: { text: "Mỗi đoạn có ba câu hỏi, thường theo đúng thứ tự lời thoại. Đọc lướt cả ba câu hỏi trước khi bấm nghe để biết cần bắt điều gì.",
      examples: [["What is the problem?", "Vấn đề là gì? (nghe đoạn giữa)"], ["What will the man do next?", "Ông ấy sắp làm gì? (nghe câu cuối)"]] },
    items: [
      ...questions([
        ["Nơi nói chuyện", "Where is the conversation taking place?", ["At a bakery", "At a bank", "At a flower shop", "At a school"], "Có “birthday cake”, “chocolate”: tiệm bánh."],
        ["Vấn đề", "What is the problem?", ["A name is spelled wrong", "The cake is too small", "The store is closing", "The price is higher"], "“Her name has two N's”: tên trên bánh viết thiếu một chữ N."],
        ["Việc sắp làm", "What will the man do?", ["Fix the cake", "Give the money back", "Bake a new cake", "Call his manager"], "“I can fix that in five minutes.”"],
      ], { audio: [["W", "Hi, I'm here to pick up a birthday cake. The name is Rowe."], ["M", "Here it is. Chocolate with strawberries on top. Is everything all right?"], ["W", "It looks lovely, but my daughter's name is Hannah. Her name has two N's."], ["M", "Oh, I'm so sorry. Have a seat. I can fix that in five minutes."]] }),
      ...questions([
        ["Ý chính", "What are the speakers talking about?", ["A washing machine", "A new apartment", "A repair bill", "A swimming pool"], "Người nam báo máy giặt dưới tầng hầm hỏng."],
        ["Chi tiết", "When will the repair person come?", ["On Thursday", "Tonight", "On Sunday", "Next week"], "“Someone is coming on Thursday.”"],
        ["Chi tiết", "What does the woman suggest?", ["Using the machine in the next building", "Washing clothes by hand", "Buying a new machine", "Waiting until Friday"], "“You can use the one in Building C.”"],
      ], { audio: [["BM", "Hello, the washing machine in the basement is out of order again."], ["BW", "I know, I'm sorry. Someone is coming on Thursday to repair it."], ["BM", "Thursday? I have no clean shirts for work."], ["BW", "You can use the one in Building C until then. I'll give you a key."]] }),
    ],
  },
  {
    id: "toeic-p3-2", skill: "nghe", level: "B2", topic: "cong-viec", part: "p3", set: "luyen",
    title: "Hội thoại có câu hàm ý", hook: "What does the man ___ when he says that?",
    tip: { text: "Với câu “What does he mean when he says…”, nghĩa nằm ở câu ngay trước đó. Hỏi: người kia vừa cần gì, và câu này đáp lại điều đó ra sao?",
      examples: [["Can you finish by five? My kids get home at four.", "Bạn xong trước năm giờ được không? Con tôi về lúc bốn giờ. (ý: khó lắm)"]] },
    items: [
      ...questions([
        ["Ý chính", "What are the speakers discussing?", ["A broken delivery van", "A late payment", "A new driver", "A lost package"], "Xe giao hàng không nổ máy được: “the van won't start”."],
        ["Hàm ý", "What does the woman mean when she says, “My brother owns a garage”?", ["She may be able to get help", "She needs a parking space", "She wants to change jobs", "She does not trust her brother"], "Người nam cần sửa xe trước chín giờ. Bà nhắc anh trai có xưởng sửa xe, ý là nhờ được."],
        ["Việc sắp làm", "What will the man most likely do next?", ["Call the first customers", "Drive to the garage", "Buy a new van", "Go home"], "“I'll let the first customers know we'll be a little late.”"],
      ], { audio: [["M", "The van won't start, and I have eleven deliveries this morning. Every repair shop I called is busy until the afternoon."], ["W", "My brother owns a garage. It's just around the corner."], ["M", "Really? Do you think he could look at it before nine?"], ["W", "I'll ask him right now. He usually starts early."], ["M", "You're a lifesaver. I'll let the first customers know we'll be a little late."]] }),
      ...questions([
        ["Chủ đề", "What is the conversation mainly about?", ["Choosing a software company", "Hiring an accountant", "Planning a vacation", "Moving to a bigger office"], "Họ so hai công ty phần mềm: Corvo và Lumen."],
        ["Chi tiết", "What does the man like about Lumen?", ["Its customer support", "Its low price", "Its new office", "Its long history"], "“They answer the phone at midnight”: hỗ trợ khách rất tốt."],
        ["Việc sắp làm", "What does the woman say she will do?", ["Ask for a free trial", "Sign a contract today", "Visit both companies", "Speak to the lawyer"], "“I'll ask both of them for a one-month free trial.”"],
      ], { audio: [["BW", "We need to choose the new accounting software this week. Corvo is twenty percent cheaper."], ["BM", "It is, but my friend's company uses Lumen, and they answer the phone at midnight. When our system fails at the end of the month, that matters more than the price."], ["BW", "That's a fair point. Still, I don't want to decide without seeing them in action."], ["BM", "Neither do I."], ["BW", "Then I'll ask both of them for a one-month free trial."]] }),
    ],
  },
  {
    id: "toeic-p4-1", skill: "nghe", level: "A2", topic: "du-lich", part: "p4", set: "luyen",
    title: "Bài nói ngắn: thông báo và lời nhắn", hook: "May I have your ___, please?",
    tip: { text: "Hai câu đầu thường cho biết ai nói, nói với ai, ở đâu. Câu cuối thường bảo người nghe làm gì. Giữ tai căng nhất ở hai chỗ đó.",
      examples: [["This is a message for Ms. Lee.", "Đây là lời nhắn cho cô Lee."], ["Please wait at the front desk.", "Vui lòng chờ ở quầy lễ tân."]] },
    items: [
      ...questions([
        ["Nơi thông báo", "Where is the announcement being made?", ["At an airport", "At a bus station", "At a stadium", "At a hospital"], "Có “flight 208”, “gate”: sân bay."],
        ["Chi tiết", "What has changed?", ["The gate number", "The departure time", "The destination", "The seat numbers"], "“Will now leave from gate twelve, not gate nine”: đổi cửa ra máy bay."],
        ["Chi tiết", "Who should board first?", ["Families with small children", "Passengers at the back", "People with large bags", "The crew"], "“We will begin with families with small children.”"],
      ], { audio: [["W", "Attention, passengers on flight 208 to Lisbon. Your flight will now leave from gate twelve, not gate nine. The departure time has not changed. Boarding starts in ten minutes. We will begin with families with small children. Please have your passport and boarding pass ready. Thank you."]] }),
      ...questions([
        ["Người gọi", "Who most likely is the speaker?", ["A mechanic", "A taxi driver", "A car salesperson", "A police officer"], "Ông đã kiểm tra phanh và lốp xe: thợ sửa xe."],
        ["Vấn đề", "What does the speaker say about the front tires?", ["They need to be replaced", "They are brand new", "They are the wrong size", "They were stolen"], "“The front tires are nearly worn out” và ông khuyên thay luôn."],
        ["Chi tiết", "What should Mr. Brandt do before noon?", ["Call the speaker back", "Pick up his car", "Pay the bill", "Order new brakes"], "“Please call me back before noon.”"],
      ], { audio: [["BM", "Hello, Mr. Brandt. This is Leo from Eastside Auto. We've repaired your brakes, and they work perfectly now. While we were checking your car, we noticed that the front tires are nearly worn out. I'd recommend new ones before winter. We have them here, and it would cost a hundred and sixty dollars. If you'd like us to do it today, please call me back before noon."]] }),
    ],
  },
  {
    id: "toeic-p4-2", skill: "nghe", level: "B2", topic: "cong-viec", part: "p4", set: "luyen",
    title: "Bài nói dài: họp và phát thanh", hook: "Sales have ___ for the third month in a row.",
    tip: { text: "Bài khó hay đổi cách nói: trong bài là “half the price”, trong đáp án là “a discount”. Nghe ý, đừng chờ nghe đúng chữ in trong đáp án.",
      examples: [["We'll be short-staffed.", "Chúng ta sẽ thiếu người."], ["There won't be enough workers.", "Sẽ không đủ nhân viên. (cùng ý)"]] },
    items: [
      ...questions([
        ["Người nghe", "Who most likely are the listeners?", ["Restaurant workers", "Hotel guests", "Farmers", "Food critics"], "Có “servers”, “kitchen”, “menu”, “tables”: nhân viên nhà hàng."],
        ["Chi tiết", "What will be different starting tomorrow?", ["The menu will be shorter", "The restaurant will open earlier", "Prices will go up", "Uniforms will be blue"], "“We're cutting it from sixty dishes to twenty-five”: thực đơn ngắn lại."],
        ["Chi tiết", "What are the listeners asked to do this afternoon?", ["Taste some dishes", "Clean the kitchen", "Print the menus", "Call some guests"], "“The kitchen will prepare every dish so that you can try it”: nếm thử món."],
      ], { audio: [["W", "Thanks for coming in early, everyone. As you know, guests have been waiting too long for their food, and the reason is simple: our menu is too long. So starting tomorrow, we're cutting it from sixty dishes to twenty-five. The kitchen will be faster, and the food will be fresher. Servers, guests are going to ask you what's good, so you need to know. At three this afternoon, the kitchen will prepare every dish so that you can try it. Come hungry."]] }),
      ...questions([
        ["Chủ đề", "What is the news report about?", ["A plan to close a street to cars", "A new subway line", "A bicycle race", "A rise in fuel prices"], "Thành phố định cấm xe hơi trên Market Street vào cuối tuần."],
        ["Chi tiết", "Why are some shop owners worried?", ["Customers may not come", "Rents may increase", "Deliveries will cost more", "Noise will be a problem"], "Họ sợ khách không lái xe tới được sẽ đi chỗ khác: “will shop somewhere else”."],
        ["Chi tiết", "What can listeners do on Tuesday?", ["Attend a public meeting", "Vote in an election", "Ride a bus for free", "Visit a new market"], "“A public meeting will be held on Tuesday at seven.”"],
      ], { audio: [["M", "In local news, the city is planning to close Market Street to cars on weekends, beginning in April. Officials say the street will be safer and more pleasant for people on foot. Not everyone is happy, however. Some shop owners fear that customers who can't drive there will shop somewhere else. A similar plan in Halden actually increased sales, but that was in summer. A public meeting will be held on Tuesday at seven in City Hall, and everyone is welcome to speak."]] }),
    ],
  },
  {
    id: "toeic-p5-1", skill: "tu", level: "A2", topic: "cong-viec", part: "p5", set: "luyen",
    title: "Điền từ: nhìn vị trí đoán loại từ", hook: "She speaks very ___.",
    tip: { text: "Khi bốn lựa chọn cùng một gốc từ, đừng dịch cả câu. Nhìn chữ đứng cạnh chỗ trống: trước danh từ cần tính từ, cạnh động từ cần trạng từ, sau “the, a, his” cần danh từ.",
      examples: [["a careful driver", "tài xế cẩn thận (tính từ)"], ["drive carefully", "lái xe cẩn thận (trạng từ)"]] },
    items: [
      p5("Loại từ", "Please read the instructions ___ before using the machine.", ["carefully", "careful", "care", "caring"], "Bổ nghĩa cho động từ “read” nên cần trạng từ “carefully”."),
      p5("Loại từ", "The ___ of the new bridge took three years.", ["construction", "construct", "constructive", "constructed"], "Giữa “the” và “of” phải là danh từ: “construction”."),
      p5("Thì của động từ", "The shop usually ___ at ten on Saturdays.", ["opens", "open", "opening", "is opened"], "“Usually” nói việc thường xuyên, chủ ngữ số ít nên thêm “-s”."),
      p5("Giới từ", "The keys are ___ the top drawer.", ["in", "on", "to", "of"], "Đồ nằm bên trong ngăn kéo: “in the drawer”."),
      p5("Đại từ", "Mr. Cole forgot ___ umbrella at the restaurant.", ["his", "him", "he", "himself"], "Trước danh từ “umbrella” cần tính từ sở hữu: “his”."),
      p5("Từ nối", "The hotel was small ___ very comfortable.", ["but", "or", "so", "because"], "“Nhỏ” và “rất thoải mái” trái ý nhau nên nối bằng “but”."),
      p5("Lượng từ", "There aren't ___ seats left on the morning flight.", ["many", "much", "a little", "any more of"], "“Seats” đếm được, số nhiều, nên dùng “many”."),
      p5("Vốn từ", "You can ___ this shirt for a bigger one within a week.", ["exchange", "remind", "prevent", "arrive"], "“Exchange A for B” là đổi A lấy B."),
    ],
  },
  {
    id: "toeic-p5-2", skill: "tu", level: "B1", topic: "cong-viec", part: "p5", set: "luyen",
    title: "Điền từ: thì, bị động, từ nối", hook: "The package was ___ yesterday.",
    tip: { text: "Tìm chữ chỉ thời gian trước (yesterday, since, by next week), rồi hỏi chủ ngữ tự làm hay được người khác làm. Hai bước này loại được ba lựa chọn sai.",
      examples: [["The report was sent.", "Báo cáo đã được gửi. (bị động)"], ["Anna sent the report.", "Anna đã gửi báo cáo. (chủ động)"]] },
    items: [
      p5("Câu bị động", "Lunch ___ in the main dining room from noon to two.", ["is served", "serves", "is serving", "has served"], "Bữa trưa được dọn ra nên dùng bị động “is served”."),
      p5("Thì của động từ", "By the time the guests arrive, we ___ the tables.", ["will have set", "set", "have set", "were setting"], "“By the time” + hiện tại nói về tương lai, việc xong trước đó dùng “will have + V3”."),
      p5("Từ nối", "___ you have any questions, please contact the front desk.", ["If", "That", "Whether", "Unless"], "“If you have any questions” là cách nói quen thuộc. “Unless” là trừ khi, ngược nghĩa."),
      p5("Giới từ", "The museum is closed ___ repairs until next month.", ["for", "with", "among", "into"], "“Closed for repairs”: đóng cửa để sửa chữa."),
      p5("Danh động từ", "Mr. Evans suggested ___ the meeting until Monday.", ["postponing", "to postpone", "postpone", "postponed"], "Sau “suggest” dùng “-ing”, không dùng “to”."),
      p5("Vốn từ", "The restaurant has an excellent ___ for its seafood.", ["reputation", "relation", "reservation", "reception"], "“A reputation for…” là có tiếng về. “Reservation” là đặt bàn, dễ nhầm vì cùng bối cảnh nhà hàng."),
      p5("Đại từ quan hệ", "Customers ___ orders are over $100 receive free shipping.", ["whose", "who", "which", "whom"], "“Orders” là của khách hàng, quan hệ sở hữu, nên dùng “whose”."),
      p5("So sánh", "Of the three offers, this one is the ___.", ["most attractive", "more attractive", "attractive", "attractively"], "“Of the three” là so trong nhóm ba cái nên dùng so sánh nhất."),
    ],
  },
  {
    id: "toeic-p5-3", skill: "tu", level: "B2", topic: "cong-viec", part: "p5", set: "luyen",
    title: "Điền từ: cụm từ hay ra", hook: "The offer is ___ to change.",
    tip: { text: "Ở mức này, bốn lựa chọn thường gần nghĩa nhau. Điều phân biệt là chữ đi kèm: “comply with”, “subject to”, “in accordance with”. Học theo cụm, đừng học chữ lẻ.",
      examples: [["comply with the rules", "tuân theo quy định"], ["be subject to change", "có thể thay đổi"]] },
    items: [
      p5("Vốn từ", "All prices are ___ to change without notice.", ["subject", "likely", "able", "possible"], "“Subject to change” là cụm cố định: có thể thay đổi."),
      p5("Vốn từ", "Every factory must ___ with the new safety regulations.", ["comply", "obey", "follow", "accept"], "Chỉ “comply” đi với “with”. “Obey” và “follow” đi thẳng với tân ngữ."),
      p5("Trạng từ", "The branch in Oslo is performing ___ well this year.", ["exceptionally", "exceptional", "exception", "except"], "Bổ nghĩa cho trạng từ “well” phải là trạng từ: “exceptionally well”."),
      p5("Đảo ngữ", "Not only ___ the deadline, but they also came in under budget.", ["did they meet", "they met", "they did meet", "have they meet"], "“Not only” đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ."),
      p5("Từ nối", "The flight was canceled ___ the thick fog.", ["due to", "because", "since", "in order to"], "Sau chỗ trống là danh từ “the thick fog” nên dùng “due to”. “Because” cần một mệnh đề."),
      p5("Vốn từ", "Mr. Haas will ___ the position of director in January.", ["assume", "resume", "consume", "presume"], "“Assume a position” là nhận chức. Bốn chữ đều có đuôi “-sume” nhưng nghĩa khác hẳn."),
      p5("Phân từ", "The documents ___ in the blue folder must be signed today.", ["contained", "containing", "contain", "contains"], "“Tài liệu được đựng trong bìa xanh”: nghĩa bị động, rút gọn thành “contained in”."),
      p5("Giới từ", "The team finished the project well ___ schedule.", ["ahead of", "in front of", "before of", "prior"], "“Ahead of schedule” là sớm hơn kế hoạch."),
    ],
  },
  {
    id: "toeic-p6-1", skill: "doc", level: "B1", topic: "cong-viec", part: "p6", set: "luyen",
    title: "Điền vào đoạn văn: thư gửi khách", hook: "We apologize ___ the delay.",
    tip: { text: "Khác với Part 5, ở đây phải đọc câu trước và câu sau chỗ trống. Với câu chọn cả câu, tìm chữ nối như “these”, “however”, “for example” ở câu kế bên.",
      examples: [["Several items are missing. These include two lamps.", "“These” chỉ về “several items” ở câu trước."]] },
    items: blanks({
      form: "email", title: "Your order is delayed", meta: [["From", "Willow Garden Center"], ["To", "Joan Pratt"]],
      body: ["Dear Ms. Pratt,", "Thank you for ordering two apple trees from our website. Unfortunately, the trees will not be sent this week as [1]. The recent cold weather has made it unsafe to move young plants.",
        "We now expect to send your order on March 20. [2] However, if you would rather not wait, we will [3] return your money.",
        "We apologize [4] the delay and hope to make your garden more beautiful soon."],
    }, [
      ["Vốn từ", ["planned", "planted", "planning", "plan"], "“As planned” nghĩa là như dự định. “Planted” là được trồng, gài vì bài nói về cây."],
      ["Chọn câu", ["You do not need to do anything.", "The trees are already in your garden.", "Apples are good for your health.", "Our store has a new sign."], "Câu sau có “However, if you would rather not wait”, nên câu trước phải nói trường hợp chờ: không cần làm gì thêm."],
      ["Trạng từ", ["gladly", "glad", "gladness", "gladden"], "Đứng giữa “will” và “return” để bổ nghĩa cho động từ nên dùng trạng từ."],
      ["Giới từ", ["for", "about", "of", "to"], "“Apologize for something”; “apologize to somebody”."],
    ]),
  },
  {
    id: "toeic-p6-2", skill: "doc", level: "B2", topic: "doi-song", part: "p6", set: "luyen",
    title: "Điền vào đoạn văn: bài báo địa phương", hook: "The old station will be ___ into a museum.",
    tip: { text: "Thì của động từ trong bài phải khớp với câu chuyện chung. Tìm mốc năm, chữ “next”, “last” trong cả bài chứ không chỉ trong câu có chỗ trống.",
      examples: [["The park will open in May.", "Việc chưa xảy ra, nên các câu sau cũng ở tương lai."]] },
    items: blanks({
      form: "bai-bao", title: "New life for the old station",
      body: ["The railway station on Dock Road, which closed in 1988, will finally be [1] into a museum. The city council approved the plan last night after a long discussion.",
        "Work on the building [2] next spring and should take about two years. The famous clock tower will be repaired, [3] the waiting room will become a café.",
        "Not everyone voted for the plan. [4] Council member Ada Frost disagrees. “An empty building costs money too,” she said, “and it gives us nothing.”"],
    }, [
      ["Vốn từ", ["turned", "made up", "taken", "gone"], "“Turn A into B” là biến A thành B; ở đây dùng bị động “be turned into”."],
      ["Thì của động từ", ["will begin", "began", "has begun", "beginning"], "“Next spring” là tương lai nên dùng “will begin”."],
      ["Từ nối", ["while", "unless", "despite", "until"], "“While” nối hai việc song song: tháp đồng hồ được sửa, còn phòng chờ thành quán cà phê."],
      ["Chọn câu", ["Some members feel it is too expensive.", "The café will serve lunch.", "Trains were often late in 1988.", "The museum in Halden is larger."], "Câu sau: bà Frost “disagrees” và nói tòa nhà bỏ trống cũng tốn tiền. Vậy câu trước phải là ý chê tốn kém."],
    ]),
  },
  {
    id: "toeic-p7-1", skill: "doc", level: "A2", topic: "mua-sam", part: "p7", set: "luyen",
    title: "Đọc hiểu: phiếu và tin ngắn", hook: "This coupon is ___ until May 31.",
    tip: { text: "Đọc câu hỏi trước, gạch chữ chính, rồi quét bài tìm chữ cùng nghĩa. Các con số như ngày, giá, giờ là chỗ câu hỏi hay nhắm tới.",
      examples: [["valid until May 31", "dùng được tới hết 31 tháng 5"]] },
    items: [
      ...questions([
        ["Chi tiết", "What can customers get with this coupon?", ["A free drink", "A free lunch", "A lower price on cake", "A second coupon"], "“Buy any sandwich and get a free coffee or tea.”"],
        ["Chi tiết", "When can the coupon NOT be used?", ["On Sundays", "On Mondays", "In the morning", "In April"], "“Not valid on Sundays”: không dùng được Chủ nhật."],
      ], { passage: { form: "phieu", title: "Corner Café coupon", body: ["Buy any sandwich and get a free coffee or tea.", "Valid until May 31. Not valid on Sundays. One coupon per person.", "Show this coupon before you pay."] } }),
      ...questions([
        ["Mục đích bài", "Why did Mr. Doyle write this message?", ["To tell his neighbors about some noise", "To sell a piano", "To invite people to a concert", "To ask for a quiet apartment"], "Ông báo trước là có người tới chuyển đàn piano nên hơi ồn."],
        ["Chi tiết", "How long will the work take?", ["About two hours", "All day", "Ten minutes", "Until Saturday"], "“It should take about two hours.”"],
      ], { passage: { form: "thong-bao", title: "Sorry in advance!", body: ["Dear neighbors,", "On Saturday morning, four men will carry a piano up to my apartment on the fourth floor. It should take about two hours, starting at ten. They will be noisy, and the stairs will be hard to use.", "I am sorry for the trouble. If you hear me practicing late at night, please tell me!", "Frank Doyle, 4A"] } }),
    ],
  },
  {
    id: "toeic-p7-2", skill: "doc", level: "B1", topic: "cong-viec", part: "p7", set: "luyen",
    title: "Đọc hiểu: thư và bài báo", hook: "The article is mainly ___ a small shop.",
    tip: { text: "Câu “What is NOT mentioned” ngược với các câu khác: ba lựa chọn có trong bài, một lựa chọn không có. Tìm từng cái trong bài rồi gạch đi.",
      examples: [["What is NOT mentioned?", "Điều gì không được nhắc tới?"]] },
    items: [
      ...questions([
        ["Mục đích bài", "What is the purpose of the letter?", ["To announce a rent increase", "To end an agreement", "To offer a new apartment", "To ask for repairs"], "“Your rent will go up by $40 a month.”"],
        ["Chi tiết", "What is given as a reason for the change?", ["The cost of heating", "A new parking area", "A change of owner", "Damage from a storm"], "“The cost of heating the building has risen.”"],
        ["Chi tiết", "What is NOT mentioned as an improvement?", ["A larger garden", "New windows", "Better lights in the hallway", "A room for bicycles"], "Thư kể cửa sổ mới, đèn hành lang và phòng để xe đạp. Không nhắc gì tới vườn."],
      ], { passage: { form: "email", title: "Your rent from January", meta: [["From", "Kessler Property"], ["To", "Residents of 18 Oak Lane"]], body: ["Dear residents,", "From January 1, your rent will go up by $40 a month. This is the first increase in three years. The cost of heating the building has risen, and we can no longer cover it.", "This year we put in new windows, added brighter lights in the hallway, and turned the old storage area into a room for bicycles. We hope these changes have made your home more comfortable.", "If you have questions, our office is open every weekday morning."] } }),
      ...questions([
        ["Ý chính", "What is the article mainly about?", ["A shop that repairs things for free", "A factory that is closing", "A course for engineers", "A sale of old furniture"], "Mỗi tháng một lần, nhóm tình nguyện sửa đồ miễn phí cho người dân."],
        ["Suy luận", "What is suggested about the volunteers?", ["Many of them are retired", "They are paid by the city", "They are all engineers", "They work every day"], "“Most of us have stopped working, but our hands haven't”: phần lớn đã nghỉ hưu."],
        ["Vốn từ trong bài", "The word “fix” in the article is closest in meaning to", ["repair", "decide", "attach", "sell"], "Ở đây “fix” là sửa: “repair”."],
      ], { passage: { form: "bai-bao", title: "Bring us your broken things", body: ["On the first Saturday of every month, the hall behind St. Mary's Church fills with broken toasters, silent radios, and chairs with three legs.", "“People bring us things that shops won't touch,” says Walter Finn, who used to fix elevators. “Most of us have stopped working, but our hands haven't.”", "The repair café has twenty volunteers. The work is free, though visitors can leave a few coins for coffee. Last year the group repaired 640 objects. “The best part,” says Mr. Finn, “is the face of someone who hears a grandmother's radio play again.”"] } }),
    ],
  },
  {
    id: "toeic-p7-3", skill: "doc", level: "B2", topic: "cong-viec", part: "p7", set: "luyen",
    title: "Đọc hiểu: nối hai bài với nhau", hook: "The answer is in ___ texts.",
    tip: { text: "Bộ hai, ba bài luôn có ít nhất một câu phải ghép thông tin từ hai nơi: bài này cho điều kiện, bài kia cho bảng giá hoặc lịch. Thấy tên riêng hay con số lặp ở cả hai bài thì đánh dấu lại.",
      examples: [["Bài 1: classes for beginners are on Monday. Bài 2: I have never danced before.", "Ghép lại: người này nên học thứ Hai."]] },
    items: questions([
      ["Chi tiết", "What does the gym offer all new members?", ["A free first month", "A free towel", "A personal trainer", "A parking card"], "“Join before June 1 and your first month is free.”"],
      ["Mục đích bài", "Why does Mr. Osei write the e-mail?", ["To ask which membership to choose", "To complain about a class", "To cancel his membership", "To apply for a job"], "Ông tả nhu cầu rồi hỏi “Which one would you recommend?”"],
      ["Nối hai bài", "Which membership best fits Mr. Osei?", ["Evening", "Basic", "Family", "Weekend"], "Ông chỉ rảnh sau bảy giờ tối các ngày thường và muốn bơi. “Evening” dùng từ 6 giờ tối và có hồ bơi."],
      ["Nối hai bài", "How much would that membership cost Mr. Osei each month?", ["$32", "$25", "$40", "$70"], "Evening giá $40, giảm 20 phần trăm cho nhân viên bệnh viện, còn $32."],
      ["Chi tiết", "Where does Mr. Osei work?", ["At a hospital", "At a swimming pool", "At a school", "At a restaurant"], "“I am a nurse at Halden Hospital.”"],
    ], {
      passage: { form: "trang-web", title: "Northside Gym memberships", body: ["Join before June 1 and your first month is free. Hospital and school employees save 20 percent every month."], table: [["Membership", "Hours", "Includes", "Per month"], ["Basic", "Weekdays, 6 a.m. to 4 p.m.", "Gym only", "$25"], ["Evening", "Weekdays, 6 to 11 p.m.", "Gym and pool", "$40"], ["Weekend", "Saturday and Sunday", "Gym and pool", "$30"], ["Family", "Any time, four people", "Gym, pool, classes", "$90"]] },
      more: [{ form: "email", title: "Which membership?", meta: [["From", "Kofi Osei"], ["To", "Northside Gym"]], body: ["Hello,", "I am a nurse at Halden Hospital, and I would like to start exercising again after a long break. My doctor says swimming would be good for my back.", "I am free on weekdays after seven in the evening. On weekends I usually work. I looked at your website, but I am not sure which membership is right for me. Which one would you recommend?", "Kofi Osei"] }],
    }),
  },
];
