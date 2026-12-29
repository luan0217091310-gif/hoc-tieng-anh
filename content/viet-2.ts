import { compose, order, point, write, type Lesson } from "./types.ts";

/** Bài viết tự do: viết nháp, xem chỗ cần sửa, tự sửa, rồi mới mở bài mẫu. */
export const viet2: Lesson[] = [
  {
    id: "viet-a2-4", skill: "viet", level: "A2", topic: "doi-song",
    title: "Tự viết: giới thiệu gia đình", hook: "There are four ___ in my family.",
    tip: { text: "Câu ngắn, mỗi câu một ý. Nói về một người khác (she, he) thì nhớ thêm “-s” vào động từ.",
      examples: [["My sister works in a bank.", "Chị tôi làm ở ngân hàng."], ["There are four people in my family.", "Nhà tôi có bốn người."]] },
    items: [
      write("Hòa hợp chủ ngữ", "Sửa lỗi trong câu này.", "My mother work in a hospital.", ["My mother works in a hospital."], "“My mother” là ngôi thứ ba số ít nên động từ thêm “-s”: “works”."),
      order("Trật tự câu", "Nhà tôi có bốn người.", ["There are", "four people", "in my family"], "“There are” + số lượng + nơi chốn. Tiếng Anh không nói “My family has four people” nhiều bằng cách này."),
      compose("Viết đoạn ngắn", "Viết 4 đến 6 câu giới thiệu gia đình bạn.", 30, [point("Nhà có mấy người", "# people", "# members", "# family members", "# person", "# of us", "family of #"), point("Nói về ít nhất một người", "mother", "father", "brother", "sister", "husband", "wife", "son", "daughter", "parents", "grandmother", "grandfather", "mum", "mom", "dad", "grandma", "grandpa", "uncle", "aunt", "cousin", "child", "kid", "baby"), point("Người đó làm gì hoặc thích gì", "works", "likes", "loves", "enjoys", "studies", "cooks", "plays", "teaches", "teacher", "student", "driver", "doctor", "nurse", "farmer", "engineer", "worker", "drives", "sells", "runs", "grows", "goes to school", "retired", "housewife", "play")],
        "There are four people in my family: my parents, my younger sister, and me. We live in a small house in Da Nang. My father is a driver, and my mother works in a hospital. My sister is in high school. She likes drawing. On Sundays, we cook lunch together, and my father always makes the soup.",
        "Kể từng người, mỗi người một hoặc hai câu. Chi tiết nhỏ như “my father always makes the soup” làm đoạn văn có hồn."),
    ],
  },
  {
    id: "viet-a2-5", skill: "viet", level: "A2", topic: "du-lich",
    title: "Tự viết: nhắn chủ nhà trọ", hook: "Can I check in ___ in the evening?",
    tip: { text: "Tin nhắn cho người lạ cần ba thứ: chào, bạn là ai và khi nào tới, bạn cần hỏi gì. Kết bằng “Thank you”.",
      examples: [["We will arrive at about 10 p.m.", "Chúng tôi sẽ tới khoảng 10 giờ tối."], ["Can we check in late?", "Chúng tôi nhận phòng trễ được không?"]] },
    items: [
      write("Giới từ thời gian", "Điền một từ.", "We will arrive ___ Friday evening.", ["on"], "Đi với thứ trong tuần dùng “on”, kể cả khi có thêm “evening”."),
      compose("Viết tin nhắn", "Bạn đặt phòng trọ từ thứ Sáu tới Chủ nhật và sẽ tới trễ lúc 10 giờ tối. Viết tin nhắn cho chủ nhà: báo giờ tới, hỏi có nhận phòng trễ được không, hỏi chỗ đỗ xe.", 30,
        [point("Lời chào", "hi", "hello", "dear"), point("Báo giờ tới", "arrive at", "at 10", "at about 10", "about 10", "around 10", "by 10", "until 10", "10 p m", "10 pm", "around ten", "get there at", "be there at"), point("Hỏi nhận phòng trễ", "check in", "check in late", "late check"), point("Hỏi chỗ đỗ xe", "parking", "to park", "i park", "we park", "park my", "park our", "for my car", "for our car", "my motorbike", "leave my car"), point("Lời cảm ơn", "thank", "thanks")],
        "Hi Maria,\n\nMy name is Minh. I booked your room from Friday to Sunday. Our bus is late, so we will arrive at about 10 p.m. Can we still check in at that time? Also, is there a place to park our motorbike?\n\nThank you very much,\nMinh",
        "“Arrive at 10 p.m.” dùng “at” trước giờ. “Can we…?” đủ lịch sự cho tin nhắn thường ngày."),
    ],
  },
  {
    id: "viet-b1-4", skill: "viet", level: "B1", topic: "cong-viec",
    title: "Tự viết: email xin đổi lịch họp", hook: "Would it be possible to ___ our meeting?",
    tip: { text: "Email công việc gọn trong bốn dòng: lý do viết, giải thích ngắn, đề nghị cụ thể, câu kết. Đưa sẵn hai giờ trống để người kia chỉ việc chọn.",
      examples: [["I'm writing about our meeting on Tuesday.", "Tôi viết về buổi họp thứ Ba của chúng ta."], ["Would Wednesday at 2 or Thursday at 10 work for you?", "Thứ Tư 2 giờ hoặc thứ Năm 10 giờ có tiện cho bạn không?"]] },
    items: [
      write("Danh động từ", "Điền dạng đúng của từ trong ngoặc.", "I look forward to ___ (hear) from you.", ["hearing"], "“To” ở đây là giới từ nên theo sau là “-ing”. Đây là câu kết email hay dùng nhất."),
      compose("Viết email", "Bạn có hẹn họp với cô Carter lúc 9 giờ thứ Ba nhưng phải đi gặp khách hàng. Viết email xin đổi lịch và đề nghị hai thời gian khác.", 50,
        [point("Chào đúng tên", "carter"), point("Nói rõ viết về việc gì", "meeting", "tuesday", "appointment"), point("Lý do", "because", "client", "customer", "the reason", "main reason"), point("Đề nghị thời gian khác", "monday", "wednesday", "thursday", "friday"), point("Câu kết", "regards", "sincerely", "best wishes", "thank", "look forward", "looking forward")],
        "Dear Ms. Carter,\n\nI'm writing about our meeting on Tuesday at 9 a.m. Unfortunately, I have to visit a client that morning. Would it be possible to meet at another time? I am free on Wednesday after 2 p.m. or on Thursday morning.\n\nI'm sorry for the change. I look forward to hearing from you.\n\nBest regards,\nLan Pham",
        "“Unfortunately” báo tin không vui một cách nhẹ nhàng. Đưa hai lựa chọn giúp bên kia trả lời ngay trong một email."),
    ],
  },
  {
    id: "viet-b1-5", skill: "viet", level: "B1", topic: "mua-sam",
    title: "Tự viết: đánh giá một món đồ", hook: "I would ___ it to anyone who travels a lot.",
    tip: { text: "Bài đánh giá đáng tin có cả khen lẫn chê. Dùng “but”, “however”, “although” để nối hai phía.",
      examples: [["It's light, but the battery is weak.", "Nó nhẹ, nhưng pin yếu."], ["I would recommend it to students.", "Tôi khuyên học sinh nên mua."]] },
    items: [
      write("Từ nối", "Viết lại bằng “although”, giữ nguyên nghĩa.", "The bag is cheap, but it is strong.", ["Although the bag is cheap, it is strong.", "The bag is strong although it is cheap."], "“Although” và “but” không đứng chung một câu. Chọn một trong hai."),
      compose("Viết đánh giá", "Viết bài đánh giá một món đồ bạn đã mua: món gì, thích điểm nào, chưa thích điểm nào, có khuyên người khác mua không.", 60,
        [point("Món đồ và mua khi nào", "ago", "last week", "last month", "last year", "this year", "this month", "yesterday"), point("Điểm thích", "i like", "i really like", "i love", "love", "great", "excellent", "best thing", "perfect", "comfortable", "amazing", "useful", "best part"), point("Điểm chưa thích", "however", "problem", "unfortunately", "do not like", "did not like", "bad thing", "downside", "complaint", "disappointed", "too small", "too big", "too heavy"), point("Có khuyên mua không", "recommend", "worth", "buy it again", "should buy", "buy one", "buy this", "do not buy", "good choice")],
        "I bought this backpack three months ago for work. I love how light it is, and there is a special place for my laptop. It also keeps everything dry, even in heavy rain. However, the side pockets are too small for a water bottle, so I have to carry it in my hand. The price was fair, about thirty dollars. Overall, I would recommend it to students and anyone who goes to work by motorbike.",
        "Nêu chi tiết thật (giá, thời gian dùng, trời mưa) làm lời khen đáng tin hơn “very good, very nice”."),
    ],
  },
  {
    id: "viet-b1-6", skill: "viet", level: "B1", topic: "suc-khoe",
    title: "Tự viết: thói quen tốt cho sức khỏe", hook: "I ___ to drink coffee late at night, but I stopped.",
    tip: { text: "“Used to” kể thói quen cũ đã bỏ. Đối chiếu trước và nay là cách dễ nhất để viết một đoạn có ý.",
      examples: [["I used to sleep late.", "Trước đây tôi hay thức khuya."], ["Now I go to bed at eleven.", "Bây giờ tôi ngủ lúc mười một giờ."]] },
    items: [
      write("Used to", "Viết lại bằng “used to”.", "I ate fast food every day, but I don't now.", ["I used to eat fast food every day.", "I used to eat fast food every day, but I don't now."], "“Used to + động từ nguyên thể” nói việc trước đây hay làm, nay không còn."),
      compose("Viết đoạn", "Viết một đoạn về thói quen tốt cho sức khỏe mà bạn đã tập được hoặc muốn tập. Trước đây thế nào, bây giờ ra sao, vì sao nên làm.", 60,
        [point("Thói quen là gì", "walk", "run", "exercise", "sleep", "eat", "drink", "cook", "swim", "habit", "yoga", "bike", "gym", "water", "vegetable", "ride", "bed", "stretch"), point("Trước đây", "used to", "in the past", "last year", "ago", "when i was", "years ago", "before that"), point("Bây giờ hoặc kế hoạch", "now", "these days", "every day", "every morning", "every night", "every week", "want to", "plan to", "going to", "nowadays", "times a week", "since then"), point("Lý do hoặc kết quả", "because", "feel better", "helps me", "as a result", "makes me", "more energy", "good for")],
        "I used to drink three cups of coffee a day and go to bed after midnight. I was always tired, and I often had headaches. Last year I decided to make one small change: no coffee after lunch. The first week was hard, but then I started to fall asleep earlier. Now I go to bed at eleven, and I have time to walk for twenty minutes before work. I feel better, and I even save some money. Small changes are easier to keep than big ones.",
        "Đoạn mẫu đi theo thời gian: used to, last year, the first week, now. Khung này dùng được cho gần như mọi bài kể về thay đổi."),
    ],
  },
  {
    id: "viet-b2-4", skill: "viet", level: "B2", topic: "cong-viec",
    title: "Tự viết: email báo chậm tiến độ", hook: "I'm afraid the project will be ___ by a week.",
    tip: { text: "Báo tin xấu theo thứ tự: tin chính ngay câu đầu, nguyên nhân ngắn, việc đang làm để sửa, mốc mới. Đừng để người đọc phải tìm.",
      examples: [["I'm afraid we won't be able to finish by June 3.", "Tôi e là chúng tôi không xong kịp ngày 3 tháng 6."], ["To avoid further delays, we have…", "Để không chậm thêm, chúng tôi đã…"]] },
    items: [
      write("Văn phong lịch sự", "Viết lại bằng “I'm afraid”, giữ nguyên ý.", "We can't finish by Friday.", ["I'm afraid we can't finish by Friday.", "I'm afraid we won't be able to finish by Friday.", "I'm afraid that we can't finish by Friday.", "I'm afraid we cannot finish by Friday."], "“I'm afraid” ở đây không phải sợ, mà là cách báo tin không vui cho nhẹ."),
      compose("Viết email", "Trang web của khách sẽ trễ một tuần vì một đồng nghiệp nghỉ ốm. Viết email cho khách: báo tin, nêu nguyên nhân, nói bạn đang làm gì, đưa ngày mới, đề nghị gọi điện nếu cần.", 80,
        [point("Báo tin ngay đầu thư", "delay", "delayed", "week later", "week late", "later than", "postponed", "not be ready", "behind schedule", "not be finished"), point("Nguyên nhân", "because", "due to", "ill", "sick", "unwell", "illness", "off work"), point("Việc đang làm để bù lại", "have asked", "we are working", "i am working", "in the meantime", "extra", "additional", "to make sure", "to avoid", "is helping", "are helping", "working extra", "working overtime", "at the same time"), point("Ngày mới", "january", "february", "march", "april", "june", "july", "august", "september", "october", "november", "december", "new date", "on monday", "on tuesday", "on wednesday", "on thursday", "on friday", "by monday", "by tuesday", "by wednesday", "by thursday", "by friday"), point("Đề nghị trao đổi thêm", "call", "discuss", "questions", "happy to", "contact", "phone me", "let me know", "question", "talk about")],
        "Dear Mr. Lindgren,\n\nI'm afraid your new website will be ready one week later than planned. One of our two designers has been ill since Monday, and the product pages have taken longer than we expected.\n\nTo avoid further delays, I have asked a colleague from another team to join the project. The home page is already finished, and I have attached a link so that you can start checking it. We will deliver the complete site by Friday, June 10.\n\nI apologize for the inconvenience. If you would like to discuss this, I am happy to call you at any time tomorrow.\n\nKind regards,\nHoa Nguyen",
        "Tin chính nằm ngay câu đầu. Kèm một thứ đã xong (trang chủ) cho khách thấy công việc vẫn chạy."),
    ],
  },
  {
    id: "viet-b2-5", skill: "viet", level: "B2", topic: "cong-nghe",
    title: "Tự viết: nên cấm điện thoại trong lớp?", hook: "Supporters ___ that phones distract students.",
    tip: { text: "Bài nêu ý kiến ở B2 cần nhắc tới phía đối lập: “Some people argue that…”, rồi đáp lại “However, …”. Làm vậy lập luận của bạn vững hơn.",
      examples: [["Some people argue that…", "Một số người cho rằng…"], ["While this may be true, …", "Dù điều đó có thể đúng, …"]] },
    items: [
      order("Nhượng bộ", "Dù điều này có thể đúng, cấm hẳn không phải là câu trả lời.", ["While this may be true,", "a complete ban", "is not", "the answer"], "“While” ở đầu câu nghĩa là mặc dù, dùng để nhận một phần ý bên kia rồi mới phản bác."),
      compose("Viết bài nêu ý kiến", "Trường học có nên cấm điện thoại trong lớp không? Nêu ý kiến, hai lý do, một ví dụ, và nhắc tới ý của phía đối lập.", 120,
        [point("Ý kiến rõ ràng", "i believe", "i think", "in my opinion", "in my view", "i agree", "i disagree", "i am against", "i support", "i do not think", "in favor of"), point("Hai lý do", "second", "secondly", "another reason", "in addition", "moreover", "furthermore", "besides", "what is more", "the other reason"), point("Ví dụ", "for example", "for instance", "such as", "when i was", "one of my friends"), point("Ý của phía đối lập", "some people", "others", "argue", "critics", "supporters", "admittedly", "on the other hand", "opponents", "those who"), point("Câu kết", "conclusion", "overall", "in short", "to sum up", "for these reasons", "all in all", "to conclude", "that is why")],
        "Many schools have started to ban phones completely. I believe that phones should be put away during lessons, but a total ban goes too far.\n\nFirst, phones do distract students. Even a silent phone on the desk makes it harder to concentrate, because part of the mind is waiting for a message. Second, some students cannot stop on their own, so a clear rule actually helps them.\n\nSome people argue that students need phones in an emergency and for looking things up. While this may be true, neither reason requires a phone on the desk. For example, at my cousin's school, every student leaves the phone in a small box by the door. If a lesson needs one, the teacher simply opens the box.\n\nIn short, schools should teach students when to use a phone, not pretend that phones do not exist.",
        "Bài mẫu chọn một lập trường ở giữa và nói rõ ngay đoạn đầu. Ví dụ về chiếc hộp cho thấy giải pháp cụ thể."),
    ],
  },
];
