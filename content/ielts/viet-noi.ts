import { compose, point, speak, type Lesson } from "../types.ts";

const tip = { text: "", examples: [] as [string, string][] };
const base = { hook: "", tip, set: "ielts-1" } as const;

/** Đề IELTS Academic số 1: Viết 2 bài (60 phút) và Nói 3 phần. Số liệu ở bài viết 1 là số đặt ra để luyện tập. */
export const ieltsVietNoi: Lesson[] = [
  {
    ...base, id: "ielts1-iw1", skill: "viet", level: "B2", topic: "du-lich", title: "IELTS Đề 1 · Viết Bài 1", part: "iw1",
    items: [
      compose(
        "Tả và so sánh số liệu (IELTS Task 1)",
        "Bảng cho biết người dân một thành phố đi lại bằng gì trong ba năm. Tóm tắt thông tin bằng cách chọn và nêu những điểm chính, so sánh ở chỗ cần thiết. Viết ít nhất 150 từ.",
        150,
        [
          point("Câu mở bài nói lại bảng này về cái gì", "table", "compares", "compare", "shows", "show"),
          point("Câu tổng quan nêu điểm nổi bật nhất", "overall", "in general", "most striking"),
          point("Tả sự thay đổi của ô tô", "car"),
          point("Tả sự thay đổi của xe đạp hoặc tàu", "bicycle", "bike", "cycling", "train"),
          point("Dùng con số trong bảng", "percent", "percentage"),
          point("Có so sánh giữa các loại hoặc các năm", "while", "whereas", "compared", "than", "but"),
        ],
        "The table compares how people travelled around the city of Westbrook in 1995, 2010 and 2025, showing the share of all journeys made by five means of transport.\n\nOverall, the car remained the most common choice throughout the period, although its lead grew and then became smaller. The most striking change was in cycling, which more than doubled in the final fifteen years, while bus travel and walking both became less popular.\n\nIn 1995, cars and buses together made up more than two thirds of all journeys, at 38 and 31 percent. By 2010 the car had risen to 47 percent, whereas the bus had fallen to 22 percent. This pattern did not last. In 2025 the car stood at only 34 percent, lower than at the start, and the bus had hardly changed.\n\nThe other three moved in different directions. Cycling stayed close to 8 percent until 2010 but then jumped to 19 percent. Train travel grew steadily, from 5 to 12 percent, while the share of journeys made on foot slipped from 18 to 14 percent.",
        "Bài tả số liệu cần một câu nói lại đề, một câu tổng quan, rồi hai đoạn gom số theo nhóm. Đừng đọc lại từng ô trong bảng: chọn chỗ tăng, giảm, cao nhất, thấp nhất để so sánh, và không nêu ý kiến riêng.",
        {
          passage: {
            form: "phieu", title: "How people travelled in Westbrook",
            body: ["Percentage of all journeys, by means of transport. (These figures were invented for practice.)"],
            table: [["Transport", "1995", "2010", "2025"], ["Car", "38", "47", "34"], ["Bus", "31", "22", "21"], ["Walking", "18", "15", "14"], ["Bicycle", "8", "7", "19"], ["Train", "5", "9", "12"]],
          },
        },
      ),
    ],
  },
  {
    ...base, id: "ielts1-iw2", skill: "viet", level: "C1", topic: "cong-nghe", title: "IELTS Đề 1 · Viết Bài 2", part: "iw2",
    items: [
      compose(
        "Bàn hai mặt rồi nêu ý kiến (IELTS Task 2)",
        "Viết bài luận về đề dưới đây. Bàn cả hai ý kiến và nói rõ ý của bạn, có lý do và ví dụ. Viết ít nhất 250 từ.",
        250,
        [
          point("Mở bài giới thiệu vấn đề và nói rõ ý kiến của bạn", "in my view", "in my opinion", "i believe", "i think", "i agree", "i would argue"),
          point("Bàn mặt thứ nhất: chi tiền cho Internet", "internet", "online", "connection", "digital"),
          point("Bàn mặt thứ hai: giữ lại thư viện", "library", "building", "book"),
          point("Có từ nối giữa hai mặt", "on the other hand", "however", "by contrast", "although", "while"),
          point("Có ví dụ cụ thể", "for example", "for instance", "such as", "for a student", "the city of", "in my town", "in my city"),
          point("Có kết bài", "in conclusion", "to sum up", "to conclude"),
        ],
        "In many cities, libraries are losing readers, and some people argue that the money they receive should go towards free internet access instead. Others want the buildings to stay open. In my view, a city needs both, but the library is the best place to provide them.\n\nThere is a strong case for spending on the internet. Applying for a job, booking a doctor and helping a child with homework all happen online now, and families without a connection are quietly shut out. The cost of running one library for a year might connect hundreds of homes. In addition, a digital collection can hold far more titles than any building, and nobody has to travel to use it.\n\nOn the other hand, a library does more than lend books. It is one of the few indoor places where people can sit for hours without buying anything. For a student who shares a bedroom, a silent desk is worth more than a faster connection at home. Staff also help older visitors to fill in forms and to judge which websites they can trust. Free internet does not teach anyone how to use it.\n\nFor these reasons, I believe that the choice between the two is a false one. Instead of closing libraries, cities should turn them into places where anyone can get online, borrow a laptop and ask for advice. The library near my old school did exactly this. It removed a third of the shelves and added twenty computers and a coffee corner, and it is now busier than it was ten years ago.\n\nIn conclusion, free internet access is important, but it works best when it comes with a quiet room and a helpful person. Cutting libraries to pay for it would solve one problem and create another.",
        "Đề hỏi ba việc: mặt này, mặt kia và ý của bạn. Bài mẫu cho mỗi mặt một đoạn, rồi dành hẳn một đoạn nói ý riêng với một ví dụ, nên không bị lẫn ý của người khác với ý của mình.",
        { cue: "In many cities, public libraries are being closed because fewer people borrow books. Some say that the money would be better spent on free internet access for everyone. Others believe that libraries should be protected. Discuss both views and give your own opinion." },
      ),
    ],
  },
  {
    ...base, id: "ielts1-is1", skill: "noi", level: "B1", topic: "doi-song", title: "IELTS Đề 1 · Nói Phần 1", part: "is1",
    items: [
      speak("Trả lời câu hỏi về bản thân (IELTS Part 1)", "Trả lời câu hỏi ngắn của giám khảo.",
        "I'm a student at the moment. I'm in my second year at a university in Da Nang, and I'm studying civil engineering because I've always liked bridges.",
        [point("Nói thẳng bạn đi làm hay đi học", "student", "study", "work", "job"), point("Thêm một chi tiết hoặc lý do", "because", "university", "company", "office", "school", "year")],
        "Trả lời thẳng ngay câu đầu, rồi thêm nơi học hoặc nơi làm và một lý do ngắn.", { cue: "Do you work, or are you a student?", prep: 3, seconds: 30 }),
      speak("Kể thói quen (IELTS Part 1)", "Trả lời câu hỏi ngắn của giám khảo.",
        "I usually stop at the market near my house to buy some vegetables. If it isn't raining, I also walk along the river for ten minutes, because it helps me relax after a long day.",
        [point("Nói việc bạn thường làm trên đường về", "usually", "often", "stop", "walk", "buy", "listen", "drive", "ride"), point("Thêm lý do hoặc hoàn cảnh", "because", "if", "when", "so", "after")],
        "“Usually” hoặc “often” cho biết đây là thói quen. Thêm một câu bắt đầu bằng “If…” hoặc “because” là đủ dài.", { cue: "What do you usually do on your way home?", prep: 3, seconds: 30 }),
      speak("Nói về mức độ thường xuyên (IELTS Part 1)", "Trả lời câu hỏi ngắn của giám khảo.",
        "I cook three or four times a week, mostly simple things like soup or fried rice. On busy days I just eat at a small restaurant, but I feel healthier when I make my own food.",
        [point("Nói bao lâu một lần", "every day", "a week", "a month", "sometimes", "rarely", "often", "never", "always"), point("Kể món ăn hoặc lý do", "soup", "rice", "noodle", "egg", "vegetable", "because", "simple", "healthy", "busy")],
        "Câu hỏi “How often” cần một mức cụ thể, như “three or four times a week”, rồi mới kể thêm.", { cue: "How often do you cook for yourself?", prep: 3, seconds: 30 }),
      speak("Nói điều muốn thay đổi (IELTS Part 1)", "Trả lời câu hỏi ngắn của giám khảo.",
        "Yes, I'd like to see more trees. My street gets very hot in summer, and there's nowhere to sit outside, so a small park would make a big difference to the older people.",
        [point("Nói điều bạn muốn đổi", "like", "more", "less", "change", "better", "fewer"), point("Giải thích vì sao", "because", "so", "hot", "noisy", "traffic", "dangerous", "difference")],
        "“I'd like to see…” là cách nói gọn điều mình muốn đổi. Sau đó tả vấn đề hiện giờ để người nghe hiểu vì sao.", { cue: "Is there anything you would like to change about your neighbourhood?", prep: 3, seconds: 30 }),
    ],
  },
  {
    ...base, id: "ielts1-is2", skill: "noi", level: "B2", topic: "doi-song", title: "IELTS Đề 1 · Nói Phần 2", part: "is2",
    items: [
      speak("Nói hai phút theo thẻ đề (IELTS Part 2)", "Xem thẻ đề, chuẩn bị một phút rồi nói tới hai phút.",
        "I'd like to talk about how I learned to repair a bicycle. The person who taught me was my grandfather. He was a farmer, but he had fixed bicycles for the whole village since he was young, and his tools hung on the wall in perfect order.\n\nI was about eleven when I started. One afternoon my chain broke, and instead of fixing it for me, he put the tool in my hand and told me what to do. It took me nearly an hour, and my fingers were black by the end. After that I helped him every weekend. I think it was about a year before I could take a whole wheel off and put it back without asking for help.\n\nWhat I remember most is how patient he was. When I did something wrong, he never took over. He just waited, and then he asked me what I had noticed. At the time I found that annoying, but now I understand that he wanted me to think.\n\nThe skill is still useful to me today. I ride to work, so I save money, and I've repaired bicycles for several of my friends. More importantly, when something breaks now, I don't panic. I look at it carefully first, and I hear his voice asking me what I can see. He died four years ago, and every time I pick up those tools I feel close to him.",
        [
          point("Nói đó là kỹ năng gì", "learn to", "learn how", "skill", "taught me to", "taught me how"),
          point("Nói ai dạy bạn", "grandfather", "grandmother", "father", "mother", "uncle", "aunt", "neighbor", "teacher", "taught me"),
          point("Nói học mất bao lâu", "year", "month", "week", "hour", "day"),
          point("Giải thích vì sao nó còn có ích", "useful", "save", "still", "today", "now", "important", "help me"),
        ],
        "Bài mẫu đi đúng bốn gợi ý trên thẻ, và dành nhiều thời gian nhất cho người dạy và lý do. Một cảnh cụ thể (cái xích bị đứt) giúp nói dài mà không bí ý.",
        {
          prep: 60, seconds: 120,
          passage: { form: "phieu", title: "Describe a skill that you learned from an older person.", body: ["You should say:", "• what the skill was", "• who taught you", "• how long it took you to learn", "and explain why this skill is still useful to you."] },
        }),
    ],
  },
  {
    ...base, id: "ielts1-is3", skill: "noi", level: "C1", topic: "doi-song", title: "IELTS Đề 1 · Nói Phần 3", part: "is3",
    items: [
      speak("Bàn ý kiến chung (IELTS Part 3)", "Trả lời câu hỏi rộng hơn, nói về mọi người nói chung.",
        "I think older people are especially good at teaching practical things, such as cooking or growing food, because they learned by doing them every day. Schools tend to explain the theory, whereas a grandparent can simply say, “Watch my hands.” That said, schools are better at subjects that change quickly, like technology.",
        [point("Nêu loại kỹ năng cụ thể", "cook", "practical", "grow", "repair", "garden", "farm", "fix", "tradition"), point("Giải thích vì sao", "because", "experience", "every day", "so"), point("So sánh với trường học", "school", "whereas", "while", "but", "however")],
        "Trả lời bằng một nhóm kỹ năng, giải thích, rồi so với trường học. “That said” mở ra mặt kia một cách tự nhiên.", { cue: "Which skills do you think older people are better at teaching than schools?", prep: 5, seconds: 60 }),
      speak("Giải thích nguyên nhân (IELTS Part 3)", "Trả lời câu hỏi rộng hơn, nói về mọi người nói chung.",
        "The main reason is probably that we no longer need them. If a shirt is cheap, few people will sit down and mend it. Families have also become smaller and more spread out, so children don't spend whole afternoons with their grandparents. It's a pity, because once the last person who knows a skill has gone, it's very hard to bring it back.",
        [point("Nêu ít nhất một nguyên nhân", "reason", "because", "need", "cheap", "machine", "modern", "busy"), point("Nói tới gia đình hoặc thế hệ trẻ", "family", "child", "young", "grandparent", "parent", "generation"), point("Nêu hậu quả hoặc nhận xét", "pity", "lose", "hard", "disappear", "result", "gone")],
        "Hai nguyên nhân khác loại (tiền và gia đình) làm câu trả lời có chiều sâu hơn hai nguyên nhân giống nhau.", { cue: "Why do some practical skills disappear from one generation to the next?", prep: 5, seconds: 60 }),
      speak("Bàn về một nhận định (IELTS Part 3)", "Trả lời câu hỏi rộng hơn, nói về mọi người nói chung.",
        "Only up to a point. A video is wonderful for seeing how something is done, and you can stop it as often as you like. What it can't do is watch you. If you're holding the knife in a dangerous way, a teacher will notice immediately, but a video will just carry on. So I'd say that videos are a good beginning, not a replacement.",
        [point("Nêu rõ ý của bạn", "i think", "i'd say", "in my view", "i believe", "only up to", "yes", "no"), point("Nói điểm mạnh của video", "stop", "free", "see", "again", "easy", "cheap", "anywhere"), point("Nói điều người dạy làm được", "teacher", "notice", "correct", "watch you", "feedback", "ask")],
        "“Only up to a point” là cách đồng ý một phần. Sau đó nói mặt được, mặt chưa được, rồi chốt lại.", { cue: "Do you think videos can replace a teacher when someone is learning a practical skill?", prep: 5, seconds: 60 }),
      speak("Dự đoán tương lai (IELTS Part 3)", "Trả lời câu hỏi rộng hơn, nói về mọi người nói chung.",
        "It's difficult to be sure, but I imagine that people will learn in shorter pieces and much later in life. Jobs change so fast that a degree at twenty-two can't last for forty years. Computers will probably give each of us different exercises. Even so, I doubt that we'll want to learn alone, because most people need somebody to practise with and somebody to please.",
        [point("Dùng cách nói dự đoán", "will", "might", "probably", "i imagine", "likely", "perhaps", "may"), point("Nêu một thay đổi cụ thể", "computer", "online", "short", "job", "technology", "later", "robot", "machine"), point("Giải thích vì sao", "because", "so", "since", "reason")],
        "Dự đoán thì dùng “will probably”, “I imagine”, “I doubt that…”. Nói chắc nịch quá sẽ nghe không tự nhiên.", { cue: "How might the way people learn new skills change in the next twenty years?", prep: 5, seconds: 60 }),
    ],
  },
];
