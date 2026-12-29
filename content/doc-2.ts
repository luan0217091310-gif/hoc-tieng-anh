import { choice, type Lesson } from "./types.ts";

export const doc2: Lesson[] = [
  {
    id: "doc-a2-4", skill: "doc", level: "A2", topic: "du-lich",
    title: "Nội quy nhà trọ", hook: "Please keep quiet ___ 10 p.m.",
    tip: { text: "Nội quy hay dùng “please”, “do not”, “must”. Đọc xong tự hỏi: được làm gì, không được làm gì, mấy giờ.",
      examples: [["Guests must leave by 11 a.m.", "Khách phải trả phòng trước 11 giờ sáng."], ["Do not cook in your room.", "Không nấu ăn trong phòng."]] },
    passage: { form: "thong-bao", title: "Blue Gate Hostel: house rules", body: ["Check-in is from 2 p.m. Check-out is before 11 a.m. You can leave your bags at the desk after that.", "Please keep quiet after 10 p.m. Many guests start their day early.", "You may use the kitchen until 9 p.m. Please wash your dishes. Do not cook in your room.", "The front door closes at midnight. Your room key also opens it."] },
    items: [
      choice("Đọc chi tiết", { ask: "What can guests do after check-out?" }, ["Leave their bags at the desk", "Stay in their room until 2 p.m.", "Cook lunch in their room", "Keep the key"], "“You can leave your bags at the desk after that”: gửi hành lý ở quầy."),
      choice("Đọc chi tiết", { ask: "When does the kitchen close?" }, ["At 9 p.m.", "At 10 p.m.", "At 11 a.m.", "At midnight"], "“You may use the kitchen until 9 p.m.” 10 giờ là giờ giữ yên lặng."),
      choice("Đọc suy luận", { ask: "A guest comes back at 1 a.m. What should they do?" }, ["Use the room key", "Call the front desk", "Wait until morning", "Ring the bell"], "Cửa đóng lúc nửa đêm nhưng “your room key also opens it”: chìa phòng mở được cửa chính."),
      choice("Đoán nghĩa từ", { ask: "“You may use the kitchen” means you …", sentence: "You may use the kitchen until 9 p.m." }, ["are allowed to use it", "have to use it", "will perhaps use it", "cannot use it"], "“May” ở đây là được phép, không phải có lẽ."),
    ],
  },
  {
    id: "doc-a2-5", skill: "doc", level: "A2", topic: "mua-sam",
    title: "Tờ rơi chợ đồ cũ", hook: "Everything must ___ by five o'clock.",
    tip: { text: "Với tờ rơi, quét trước các con số: ngày, giờ, giá. Sau đó mới đọc phần chữ để biết điều kiện đi kèm.",
      examples: [["Free entry for children", "Trẻ em vào cửa miễn phí"], ["Cash only", "Chỉ nhận tiền mặt"]] },
    passage: { form: "quang-cao", title: "Big yard sale this Sunday!", body: ["Ten families, one street, hundreds of things: books, toys, lamps, bicycles, and more.", "Sunday, 9 a.m. to 3 p.m., Maple Street. If it rains, we will do it the next Sunday.", "Most things cost less than $5. Cash only, please. Bring your own bags.", "After 2 p.m., everything is half price!"] },
    items: [
      choice("Đọc ý chính", { ask: "What is this about?" }, ["Selling used things", "Opening a new shop", "Moving to a new house", "A street concert"], "“Yard sale” là bán đồ cũ ngay trước nhà, có sách, đồ chơi, đèn, xe đạp."),
      choice("Đọc chi tiết", { ask: "What happens if it rains?" }, ["The sale will be a week later", "The sale will be inside", "Everything will be free", "The sale will end at 2 p.m."], "“We will do it the next Sunday”: dời sang Chủ nhật tuần sau."),
      choice("Đọc suy luận", { ask: "When is the cheapest time to buy a lamp?" }, ["At 2:30 p.m.", "At 9:00 a.m.", "At noon", "At 4:00 p.m."], "Sau 2 giờ chiều mọi thứ giảm nửa giá, và chợ đóng lúc 3 giờ. 4 giờ thì đã hết."),
      choice("Đọc chi tiết", { ask: "What should people bring?" }, ["Bags and cash", "A credit card", "Food and drinks", "Old clothes"], "“Cash only” và “bring your own bags”."),
    ],
  },
  {
    id: "doc-b1-4", skill: "doc", level: "B1", topic: "suc-khoe",
    title: "Đi bộ sau bữa tối", hook: "Even ten minutes can make a ___.",
    tip: { text: "Câu đầu mỗi đoạn thường là ý chính của đoạn đó. Đọc bốn câu đầu của bốn đoạn là đã nắm được bài.",
      examples: [["make a difference", "tạo ra khác biệt"], ["blood sugar", "đường huyết"]] },
    passage: { form: "bai-bao", title: "Ten minutes after dinner", body: [
      "In many countries, families go for a short walk after dinner. It turns out that this old habit is good for more than conversation.",
      "Researchers asked a group of adults to walk for thirty minutes a day. Half of them walked once, at any time. The others walked for ten minutes after each meal. The second group had lower blood sugar, especially in the evening.",
      "The reason is simple. After a meal, sugar goes into the blood. When you walk, your muscles use some of it right away.",
      "You do not need to walk fast. In fact, running straight after a big meal can give you stomach pain. A slow walk around the block is enough.",
    ] },
    items: [
      choice("Đọc ý chính", { ask: "What is the main idea of the article?" }, ["A short walk after meals is healthy", "Families should eat together", "Running is better than walking", "Dinner should be small"], "Cả bài nói lợi ích của việc đi bộ ngắn sau bữa ăn."),
      choice("Đọc chi tiết", { ask: "How did the second group walk?" }, ["Ten minutes after each meal", "Thirty minutes in the morning", "Once a day, at any time", "Only after dinner"], "Nhóm hai chia ba lần, mỗi lần mười phút sau mỗi bữa."),
      choice("Đọc chi tiết", { ask: "Why does walking help?" }, ["Muscles use sugar from the blood", "It makes people eat less", "It helps people sleep", "It warms the body"], "“Your muscles use some of it right away”: cơ dùng bớt đường trong máu."),
      choice("Đọc suy luận", { ask: "What would the writer probably advise after a big dinner?" }, ["Walk slowly near your home", "Run for ten minutes", "Lie down for an hour", "Drink something sweet"], "Chạy ngay có thể đau bụng, còn “a slow walk around the block is enough”."),
    ],
  },
  {
    id: "doc-b1-5", skill: "doc", level: "B1", topic: "cong-nghe",
    title: "Thư nhắc đổi mật khẩu", hook: "Never ___ your password with anyone.",
    tip: { text: "Email lừa đảo hay giục bạn làm gấp và đưa sẵn đường dẫn. Email thật thường bảo bạn tự mở trang. Bài này là email thật của phòng kỹ thuật.",
      examples: [["We will never ask for your password.", "Chúng tôi không bao giờ hỏi mật khẩu."], ["Report it to us.", "Hãy báo cho chúng tôi."]] },
    passage: { form: "email", title: "Fake e-mails this week", meta: [["From", "IT Support"], ["To", "All staff"]], body: [
      "Dear colleagues,",
      "On Monday, about thirty people in our company received an e-mail that seems to come from us. It says that your account will be closed today unless you click a link and enter your password. This e-mail is fake.",
      "If you received it, simply delete it. If you have already clicked the link, change your password immediately and call us at extension 300. You will not be in trouble; the sooner we know, the faster we can protect your files.",
      "Please remember that we will never ask for your password, not by e-mail and not by phone.",
      "IT Support",
    ] },
    items: [
      choice("Đọc mục đích", { ask: "Why was this e-mail sent?" }, ["To warn staff about a trick", "To ask staff for their passwords", "To close some accounts", "To introduce a new phone number"], "Email báo có thư giả mạo phòng kỹ thuật."),
      choice("Đọc chi tiết", { ask: "What should people do if they only received the fake e-mail?" }, ["Delete it", "Click the link", "Call extension 300", "Change their password"], "Chỉ nhận mà chưa bấm thì “simply delete it”. Gọi 300 và đổi mật khẩu là khi đã lỡ bấm."),
      choice("Đọc suy luận", { ask: "Why does the writer say, “You will not be in trouble”?" }, ["To encourage people to report quickly", "To show that the problem is small", "To thank people for their work", "To say that the files are lost"], "Trấn an để người lỡ bấm không ngại báo, vì báo càng sớm càng dễ cứu dữ liệu."),
      choice("Đoán nghĩa từ", { ask: "“Fake” is closest in meaning to …", sentence: "This e-mail is fake." }, ["not real", "very old", "too long", "not finished"], "“Fake” là giả, trái với “real”."),
    ],
  },
  {
    id: "doc-b2-4", skill: "doc", level: "B2", topic: "doi-song",
    title: "Vì sao ta nhớ mùi hương?", hook: "A smell can ___ you back to your childhood.",
    tip: { text: "Bài khoa học phổ thông hay mở bằng một câu chuyện rồi mới tới giải thích. Câu hỏi về ý chính nhắm vào phần giải thích, không nhắm vào câu chuyện.",
      examples: [["take you back to…", "đưa bạn trở về với…"], ["be linked to", "gắn với"]] },
    passage: { form: "bai-bao", title: "The shortest road to memory", body: [
      "You walk past a bakery, and for a second you are six years old again, standing in your grandmother's kitchen. No photograph has ever done that to you. Why is smell so powerful?",
      "The answer lies in the way the brain is organized. What we see and hear passes through a kind of sorting station before it reaches the areas that deal with feelings and memory. Smell takes a shortcut. It arrives there almost directly, before we have even found a word for it.",
      "That may also explain why smells are so hard to describe. Most languages have dozens of words for colors but only a handful for smells, so we borrow: we say that something smells “like oranges” or “like rain.”",
      "Some businesses have noticed. A hotel chain may use the same light scent in every lobby, hoping that guests will feel at home the next time they walk in. Whether this really brings people back is less certain, since few companies are willing to publish their results.",
    ] },
    items: [
      choice("Đọc ý chính", { ask: "What does the article mainly explain?" }, ["Why smells bring back strong memories", "How bakeries attract customers", "Why children remember more than adults", "How hotels choose their lobbies"], "Câu hỏi cuối đoạn một “Why is smell so powerful?” là điều cả bài trả lời."),
      choice("Đọc chi tiết", { ask: "How is smell different from sight, according to the article?" }, ["It reaches memory areas more directly", "It is processed more slowly", "It uses a larger part of the brain", "It becomes weaker with age"], "“Smell takes a shortcut”: đi thẳng tới vùng cảm xúc và trí nhớ."),
      choice("Đọc chi tiết", { ask: "Why does the writer mention the phrase “like oranges”?" }, ["To show that we lack words for smells", "To describe a popular perfume", "To compare two languages", "To explain what hotels use"], "Vì ít từ chỉ mùi nên ta phải mượn tên thứ khác để tả."),
      choice("Đọc suy luận", { ask: "What does the writer suggest about scent in hotels?" }, ["Its effect has not been clearly shown", "It is dangerous for guests", "It always increases profits", "It is too expensive"], "“Less certain, since few companies are willing to publish their results”: chưa có bằng chứng rõ."),
    ],
  },
  {
    id: "doc-b2-5", skill: "doc", level: "B2", topic: "mua-sam",
    title: "Điều khoản dùng thử miễn phí", hook: "You will be charged ___ you cancel in time.",
    tip: { text: "Đọc điều khoản thì tìm “unless” (trừ khi), “automatically” (tự động) và các mốc ngày. Ba thứ này quyết định bạn có mất tiền hay không.",
      examples: [["unless you cancel", "trừ khi bạn hủy"], ["be charged automatically", "bị trừ tiền tự động"]] },
    passage: { form: "trang-web", title: "Your free month of StoryBox", body: [
      "Listen to as many audiobooks as you like for thirty days. You will need to enter a card number to begin, but nothing will be charged during the trial.",
      "Unless you cancel at least two days before the trial ends, your membership will continue automatically at $12 a month. We will send you a reminder one week before that date.",
      "You may cancel at any time in your account settings. If you cancel after a payment has been made, you can keep listening until the end of that month, but the payment cannot be returned.",
      "One trial per household. Books marked with a star are not included in the trial and must be bought separately.",
    ], table: [["Plan", "Price", "Best for"], ["Monthly", "$12 a month", "Trying it out"], ["Yearly", "$96 a year", "Regular listeners"], ["Family", "$150 a year", "Up to five people"]] },
    items: [
      choice("Đọc chi tiết", { ask: "By when must a customer cancel to avoid paying?" }, ["Two days before the trial ends", "On the last day of the trial", "One week before the trial ends", "Within the first two days"], "“At least two days before the trial ends.” Một tuần là lúc họ gửi thư nhắc."),
      choice("Đọc suy luận", { ask: "Someone pays for May and cancels on May 10. What happens?" }, ["They can listen until the end of May", "They get half of the money back", "Their account closes at once", "They must pay for June"], "“You can keep listening until the end of that month, but the payment cannot be returned.”"),
      choice("Đọc suy luận", { ask: "How much does the yearly plan save compared with twelve monthly payments?" }, ["$48", "$96", "$12", "$54"], "Trả từng tháng là 12 × $12 = $144. Gói năm $96, rẻ hơn $48."),
      choice("Đọc chi tiết", { ask: "What is true about books with a star?" }, ["They cost extra", "They are for children", "They are the newest books", "They can be shared"], "“Not included in the trial and must be bought separately”: phải mua riêng."),
    ],
  },
];
