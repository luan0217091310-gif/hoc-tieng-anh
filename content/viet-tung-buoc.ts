import type { Level, Point } from "./types.ts";

/**
 * Viết từng bước: ba câu theo khung, nối hai câu, viết câu chủ đề, rồi ghép thành đoạn. Bước sau dùng lại câu của bước trước.
 * `tries` là vài cách điền để khỏi bí, bấm là chép xuống; ghép với khung nào cũng ra câu đúng. `model` chỉ gửi xuống sau khi nộp.
 */
export type Frame = { /** Câu có đúng một chỗ trống ___. */ text: string; ask: string; tries: [string, string, string] };
export type StepLesson = {
  id: string; level: Level; title: string; what: string;
  /** Câu 1 và câu 2 được nối ở bước 2, câu 3 để dành cho đoạn văn. */
  frames: [Frame, Frame, Frame];
  /** Dùng một trong các chữ này để nối. */
  link: { words: string[]; how: string };
  /** Câu báo trước cả đoạn. `about` là chữ cho biết câu đã nói đúng chuyện. */
  topic: { openers: string[]; about: Point };
  /** Việc làm thêm khi ghép đoạn. */
  add: string; min: number; model: string; note: string;
};

const F = (text: string, ask: string, ...tries: Frame["tries"]): Frame => ({ text, ask, tries });
const about = (text: string, ...any: string[]): Point => ({ text, any });

export const stepLessons: StepLesson[] = [
  /* ---------- A2 ---------- */
  {
    id: "vb-buoi-sang", level: "A2", title: "Buổi sáng của tôi", what: "Kể việc làm mỗi sáng",
    frames: [
      F("I usually get up at ___.", "Bạn thường dậy lúc mấy giờ?", "six o'clock", "half past six", "seven"),
      F("I need to ___ before eight.", "Trước tám giờ bạn phải làm gì?", "make breakfast", "take my son to school", "catch the bus"),
      F("After breakfast, I ___.", "Ăn sáng xong bạn làm gì?", "go to work by motorbike", "read the news", "water the plants"),
    ],
    link: { words: ["because"], how: "“Because” đứng giữa hai câu và nói lý do. Trước “because” không cần dấu phẩy, và không thêm “so” ở phía sau." },
    topic: { openers: ["My mornings are ___.", "I have a ___ morning."], about: about("Nhắc tới buổi sáng", "morning") },
    add: "Thêm một câu cuối: bạn thích lúc nào nhất trong buổi sáng?", min: 30,
    model: "My mornings are busy but happy. I usually get up at six o'clock because I need to make breakfast before eight. After breakfast, I go to work by motorbike. My favorite time is the ten quiet minutes with my coffee.",
    note: "Câu đầu nói cả buổi sáng thế nào, ba câu sau kể rõ ra. Việc lặp lại mỗi ngày thì dùng thì hiện tại.",
  },
  {
    id: "vb-nguoi-than", level: "A2", title: "Một người trong nhà", what: "Tả người thân và việc hay làm cùng nhau",
    frames: [
      F("My ___ works very hard.", "Bạn muốn viết về ai?", "mother", "older brother", "father"),
      F("We always have time to ___ together.", "Hai người hay làm gì cùng nhau?", "cook dinner", "talk", "watch a film"),
      F("On Sundays, we like to ___.", "Chủ nhật hai người làm gì?", "visit my grandparents", "go to the market", "play badminton"),
    ],
    link: { words: ["but"], how: "“But” nối hai ý trái nhau. Đặt dấu phẩy trước “but”." },
    topic: { openers: ["I am very close to my ___.", "My ___ is the person I love most."], about: about("Nhắc tới người bạn tả", "mother", "father", "mom", "dad", "brother", "sister", "grandmother", "grandfather", "wife", "husband", "son", "daughter", "aunt", "uncle", "cousin", "friend", "family", "person") },
    add: "Thêm một câu cuối: người này làm được điều gì mà bạn quý?", min: 30,
    model: "I am very close to my mother. She works very hard, but we always have time to cook dinner together. On Sundays, we like to visit my grandparents. She can make everyone laugh.",
    note: "Đã nói “my mother” ở câu đầu thì các câu sau dùng “she” cho gọn.",
  },
  {
    id: "vb-can-phong", level: "A2", title: "Căn phòng của tôi", what: "Tả một chỗ ở nhà",
    frames: [
      F("My room is ___.", "Phòng bạn thế nào?", "small but bright", "very quiet", "cool and clean"),
      F("I can ___ there every evening.", "Buổi tối bạn làm gì ở đó?", "study", "read", "listen to music"),
      F("There is a ___ next to the window.", "Cạnh cửa sổ có gì?", "green plant", "small desk", "big bookshelf"),
    ],
    link: { words: ["so"], how: "“So” nối nguyên nhân với kết quả. Đặt dấu phẩy trước “so”." },
    topic: { openers: ["My favorite place at home is ___.", "I love my ___ room."], about: about("Nhắc tới căn phòng", "room", "place", "bedroom", "home") },
    add: "Thêm một câu cuối: bạn muốn đổi gì trong phòng?", min: 30,
    model: "My favorite place at home is my room. It is small but bright, so I can study there every evening. There is a green plant next to the window. One day I want to paint the walls blue.",
    note: "“There is” dùng khi nói ở đâu có vật gì. Nhiều vật thì đổi thành “there are”.",
  },
  {
    id: "vb-mon-an", level: "A2", title: "Món tôi hay nấu", what: "Kể một món và vì sao hay nấu",
    frames: [
      F("I often cook ___ at home.", "Bạn hay nấu món gì?", "fried rice", "chicken soup", "vegetable noodles"),
      F("It only takes ___.", "Nấu mất bao lâu?", "twenty minutes", "half an hour", "a few minutes"),
      F("I always add ___.", "Bạn luôn cho thêm gì?", "some green onions", "a little garlic", "fresh herbs"),
    ],
    link: { words: ["because"], how: "Phần sau “because” là lý do: vì sao bạn hay nấu món đó." },
    topic: { openers: ["The dish I cook best is ___.", "My favorite dish is ___."], about: about("Nhắc tới món ăn", "dish", "food", "meal", "cook", "soup", "rice", "noodle", "eat") },
    add: "Thêm một câu cuối: ai thích ăn món này cùng bạn?", min: 30,
    model: "The dish I cook best is fried rice. I often cook it at home because it only takes twenty minutes. I always add some green onions. My children ask for it every weekend.",
    note: "“Often”, “always” đứng ngay trước động từ thường: “I often cook”, “I always add”.",
  },
  {
    id: "vb-cuoi-tuan", level: "A2", title: "Cuối tuần trước", what: "Kể chuyện đã qua",
    frames: [
      F("Last Saturday, the weather was ___.", "Thứ Bảy trước trời thế nào?", "sunny", "cool and dry", "really hot"),
      F("We went to ___.", "Bạn đi đâu?", "the beach", "the park", "a small café"),
      F("In the evening, we ___.", "Buổi tối làm gì? Nhớ dùng thì quá khứ.", "cooked dinner together", "watched a film", "visited my aunt"),
    ],
    link: { words: ["so"], how: "“So” nói kết quả: trời như vậy, nên bạn đi đâu. Đặt dấu phẩy trước “so”." },
    topic: { openers: ["I had a ___ weekend.", "Last weekend was ___."], about: about("Nhắc tới cuối tuần", "weekend", "saturday", "sunday") },
    add: "Thêm một câu cuối: lúc nào vui nhất?", min: 30,
    model: "I had a lovely weekend. Last Saturday, the weather was sunny, so we went to the beach. In the evening, we cooked dinner together. The best moment was the sunset over the sea.",
    note: "Chuyện đã xong thì mọi động từ đều ở quá khứ: was, went, cooked.",
  },
  {
    id: "vb-mua", level: "A2", title: "Mùa tôi thích nhất", what: "Nói về thời tiết và việc hợp mùa",
    frames: [
      F("I like ___ the most.", "Bạn thích mùa nào?", "autumn", "spring", "the dry season"),
      F("The weather is ___ then.", "Lúc đó trời thế nào?", "cool and dry", "warm and sunny", "fresh"),
      F("At that time of year, people often ___.", "Mùa đó mọi người hay làm gì?", "visit flower gardens", "go camping", "eat outside"),
    ],
    link: { words: ["because"], how: "Phần sau “because” trả lời câu hỏi vì sao bạn thích mùa đó." },
    topic: { openers: ["___ is the best time of the year in my city.", "My favorite season is ___."], about: about("Nhắc tới mùa", "season", "spring", "summer", "autumn", "fall", "winter", "time of the year") },
    add: "Thêm một câu cuối: mùa đó bạn thích làm gì?", min: 32,
    model: "Autumn is the best time of the year in my city. I like it the most because the weather is cool and dry then. At that time of year, people often visit flower gardens. I usually ride my bike around the lake.",
    note: "Tên mùa trong tiếng Anh không viết hoa, trừ khi đứng đầu câu.",
  },
  {
    id: "vb-cong-viec", level: "A2", title: "Công việc của tôi", what: "Nói việc khó và việc thích",
    frames: [
      F("My job is ___.", "Công việc của bạn thế nào?", "quite busy", "sometimes difficult", "new to me"),
      F("I enjoy ___.", "Bạn thích phần nào? Sau “enjoy” động từ có đuôi “-ing”.", "talking to customers", "working with my team", "learning new things"),
      F("Every day, I ___.", "Mỗi ngày bạn làm gì?", "check the orders", "answer a lot of emails", "help five or six customers"),
    ],
    link: { words: ["but"], how: "“But” đưa ra ý trái lại: việc bận, nhưng vẫn có điều bạn thích. Đặt dấu phẩy trước “but”." },
    topic: { openers: ["I work in ___.", "I work as a ___."], about: about("Nói bạn làm việc gì, ở đâu", "work", "job", "office", "shop", "school", "company", "study", "student") },
    add: "Thêm một câu cuối: bạn muốn học thêm điều gì?", min: 32,
    model: "I work in a small shoe shop. My job is quite busy, but I enjoy talking to customers. Every day, I check the orders before we open. Next year, I want to learn how to sell online.",
    note: "“Work in” đi với nơi làm, “work as” đi với nghề: “I work as a nurse”.",
  },
  {
    id: "vb-ke-hoach", level: "A2", title: "Kế hoạch sắp tới", what: "Nói dự định bằng “going to”",
    frames: [
      F("I'm free on ___.", "Bạn rảnh hôm nào?", "Sunday", "Saturday afternoon", "Friday evening"),
      F("I'm going to ___.", "Bạn định làm gì?", "visit an old friend", "go swimming", "try a new restaurant"),
      F("First, I need to ___.", "Trước đó cần chuẩn bị gì?", "buy a gift", "check the bus times", "finish my homework"),
    ],
    link: { words: ["so"], how: "Vì rảnh nên mới có kế hoạch: nối bằng “so”, có dấu phẩy đứng trước." },
    topic: { openers: ["I have a plan for ___.", "Next weekend will be ___."], about: about("Nhắc tới kế hoạch hoặc ngày đó", "plan", "weekend", "next", "tomorrow", "sunday", "saturday", "friday") },
    add: "Thêm một câu cuối: bạn mong điều gì nhất?", min: 28,
    model: "I have a plan for next weekend. I'm free on Sunday, so I'm going to visit an old friend. First, I need to buy a gift. I can't wait to see her new baby.",
    note: "“Going to” dùng cho việc đã định sẵn. Trước ngày trong tuần luôn là “on”.",
  },

  /* ---------- B1 ---------- */
  {
    id: "vb-hoc-tieng-anh", level: "B1", title: "Cách tôi học tiếng Anh", what: "Kể cách học và vì sao hợp với mình",
    frames: [
      F("I only have ___ to study every day.", "Mỗi ngày bạn học được bao lâu?", "twenty minutes", "half an hour", "a short lunch break"),
      F("My English has improved a lot since ___.", "Tiến bộ từ khi nào?", "last year", "I joined a speaking club", "I changed my study plan"),
      F("The most useful thing I do is ___.", "Việc nào có ích nhất?", "repeat short conversations aloud", "write three sentences before bed", "listen to the same podcast twice"),
    ],
    link: { words: ["although", "even though"], how: "“Although” đứng đầu câu, giữa hai vế có dấu phẩy. Tiếng Việt nói “tuy… nhưng”, tiếng Anh chỉ dùng một chữ: có “although” thì bỏ “but”." },
    topic: { openers: ["Learning English works best for me when ___.", "My way of learning English is ___."], about: about("Nhắc tới việc học tiếng Anh", "english", "learn", "study") },
    add: "Thêm một ví dụ cụ thể (bắt đầu bằng “For example,”) và một câu kết: lời khuyên cho người mới học.", min: 50,
    model: "Learning English works best for me when I do a little every day. Although I only have twenty minutes to study, my English has improved a lot since last year. The most useful thing I do is repeat short conversations aloud. For example, I practice ordering coffee while I wait for the bus. If you are just starting, choose one small habit and keep it.",
    note: "Có “since” thì dùng thì hiện tại hoàn thành: “has improved”. Ví dụ thật làm đoạn văn đáng tin hơn lời khen chung chung.",
  },
  {
    id: "vb-chuyen-di", level: "B1", title: "Một chuyến đi đáng nhớ", what: "Kể một chuyện có trước có sau",
    frames: [
      F("We arrived in ___.", "Bạn tới đâu?", "Da Lat", "Hue", "a small fishing village"),
      F("It was ___.", "Lúc đó trời hoặc chỗ đó thế nào?", "raining heavily", "already dark", "much colder than we expected"),
      F("Luckily, ___.", "May mắn là có chuyện gì?", "a local family invited us in", "we found a warm little café", "the bus driver helped us"),
    ],
    link: { words: ["when"], how: "“When” đứng đầu câu thì giữa hai vế có dấu phẩy: “When we arrived…, it was…”." },
    topic: { openers: ["The trip I remember most is ___.", "One trip taught me that ___."], about: about("Nhắc tới chuyến đi", "trip", "travel", "journey", "holiday", "visit") },
    add: "Thêm hai câu: sau đó chuyện gì xảy ra, và bạn rút ra điều gì.", min: 50,
    model: "The trip I remember most is our first visit to Da Lat. When we arrived in the town, it was raining heavily and we had no umbrellas. Luckily, a local family invited us in. They gave us hot tea, and we talked until the rain stopped. That evening taught me that a bad start can become the best part of a trip.",
    note: "“Was raining” là cảnh đang diễn ra, “arrived” là việc xen vào. Câu cuối trả lời: chuyện này có ý nghĩa gì.",
  },
  {
    id: "vb-thoi-quen", level: "B1", title: "Một thói quen đã đổi", what: "So trước đây với bây giờ",
    frames: [
      F("I used to ___.", "Trước đây bạn hay làm gì?", "go to bed after midnight", "skip breakfast", "check my phone every few minutes"),
      F("I decided to ___.", "Bạn quyết định làm gì?", "turn off my phone at ten", "prepare breakfast the night before", "leave my phone in another room"),
      F("Now I ___.", "Bây giờ thế nào?", "sleep much better", "have more energy in the morning", "finish my work earlier"),
    ],
    link: { words: ["so"], how: "Thói quen cũ gây chuyện, nên bạn quyết định đổi: nối bằng “so”, có dấu phẩy đứng trước." },
    topic: { openers: ["One small change has made ___.", "Breaking a bad habit is ___."], about: about("Nhắc tới sự thay đổi hoặc thói quen", "change", "habit", "routine", "stop", "break") },
    add: "Thêm hai câu trước câu cuối: lúc đầu khó ở đâu, và điều gì đã giúp bạn.", min: 50,
    model: "One small change has made my days much better. I used to go to bed after midnight, so I decided to turn off my phone at ten. The first week was hard because I missed chatting with my friends. My sister joined me, and we reminded each other every night. Now I sleep much better and have more energy in the morning.",
    note: "“Used to” cộng động từ gốc nói việc trước đây hay làm, nay không còn.",
  },
  {
    id: "vb-dien-thoai", level: "B1", title: "Điện thoại trong bữa ăn", what: "Nêu ý kiến, lý do và đáp lại ý khác",
    frames: [
      F("I don't think people should ___ during meals.", "Theo bạn, trong bữa ăn không nên làm gì?", "use their phones", "answer messages", "watch videos"),
      F("Dinner is the only time when ___.", "Vì sao bữa tối quan trọng?", "my whole family is together", "we can really talk", "nobody is working"),
      F("Some people say that ___.", "Người khác có thể nói gì?", "they need to answer urgent calls", "a short video helps children eat", "everyone does it nowadays"),
    ],
    link: { words: ["because", "since"], how: "Nối ý kiến với lý do bằng “because”. Muốn đổi chữ thì dùng “since” với cùng nghĩa." },
    topic: { openers: ["In my opinion, phones and family meals ___.", "Family meals should be ___."], about: about("Nhắc tới điện thoại hoặc bữa ăn", "phone", "meal", "dinner", "table", "eat") },
    add: "Thêm hai câu: bạn đáp lại ý kiến kia thế nào, và nhà bạn làm gì.", min: 60,
    model: "In my opinion, phones and family meals do not go together. I don't think people should use their phones during meals because dinner is the only time when my whole family is together. Some people say that they need to answer urgent calls. That is true, but an urgent call does not come every night. In my home, we leave our phones in a basket until we finish eating.",
    note: "Nhắc tới ý trái với mình rồi đáp lại thì bài có sức thuyết phục hơn chỉ nói một chiều.",
  },
  {
    id: "vb-thanh-pho", level: "B1", title: "Thành phố hay miền quê", what: "So hai nơi rồi chọn một",
    frames: [
      F("The city gives me ___.", "Thành phố cho bạn điều gì?", "better job opportunities", "good hospitals", "more things to do in the evening"),
      F("The countryside offers ___.", "Miền quê có gì?", "clean air", "a slower pace of life", "cheaper housing"),
      F("What matters most to me is ___.", "Điều gì quan trọng nhất với bạn?", "living near my parents", "having a stable job", "being close to nature"),
    ],
    link: { words: ["while", "whereas"], how: "“While” ở đây nghĩa là “còn”, đặt hai bên cạnh nhau để so. Có dấu phẩy trước “while”." },
    topic: { openers: ["Both the city and the countryside ___.", "Choosing between the city and the countryside is ___."], about: about("Nhắc tới hai nơi", "city", "countryside") },
    add: "Thêm hai câu: bạn chọn nơi nào, và một ví dụ từ đời sống của bạn.", min: 50,
    model: "Choosing between the city and the countryside is not easy for me. The city gives me better job opportunities, while the countryside offers clean air. What matters most to me is living near my parents. For this reason, I would choose the countryside if I could work online. Last summer I tried it for a month, and I finished the same work with far less stress.",
    note: "So sánh xong phải chọn. Câu “What matters most to me is…” báo cho người đọc biết bạn chọn theo tiêu chí nào.",
  },

  /* ---------- B2 ---------- */
  {
    id: "vb-lam-tu-xa", level: "B2", title: "Làm việc từ xa", what: "Cân hai mặt rồi đề nghị cách làm",
    frames: [
      F("Working from home saves ___.", "Làm ở nhà tiết kiệm được gì?", "at least an hour of travel every day", "companies a great deal of rent", "employees money on fuel and lunch"),
      F("It can leave people feeling ___.", "Mặt trái là gì?", "isolated from their team", "unable to switch off", "invisible to their managers"),
      F("The most sensible solution is ___.", "Cách nào hợp lý nhất?", "a mix of home and office days", "clear rules about working hours", "a regular face-to-face meeting"),
    ],
    link: { words: ["however", "nevertheless"], how: "“However” nối hai câu đầy đủ: trước nó là dấu chấm phẩy, sau nó là dấu phẩy: “…; however, …”. Chỉ đặt dấu phẩy ở cả hai bên là sai." },
    topic: { openers: ["Whether remote work succeeds depends on ___.", "Remote work is ___, provided that ___."], about: about("Nhắc tới làm việc từ xa", "remote", "working from home", "work from home", "remotely", "home") },
    add: "Thêm ba câu: một ví dụ, ý kiến của người không đồng ý, và câu trả lời của bạn.", min: 70,
    model: "Whether remote work succeeds depends on how well a team stays in touch. Working from home saves at least an hour of travel every day; however, it can leave people feeling isolated from their team. A designer I know stopped sharing early ideas simply because nobody was sitting nearby. Some managers conclude that everyone should return to the office. That goes too far, since long journeys bring back the old problem. The most sensible solution is a mix of home and office days.",
    note: "Mỗi câu làm một việc: nêu ý, cân hai mặt, ví dụ, ý trái lại, đáp lại, kết luận. Người đọc không phải đoán.",
  },
  {
    id: "vb-do-nhua", level: "B2", title: "Bớt đồ nhựa", what: "Chỉ ra nguyên nhân và một giải pháp",
    frames: [
      F("Shops will keep ___.", "Cửa hàng sẽ còn làm gì?", "giving out free plastic bags", "wrapping fruit in plastic", "selling drinks in plastic cups"),
      F("Customers start ___.", "Muốn đổi thì khách phải làm gì?", "bringing their own bags", "refusing them politely", "choosing shops that use paper"),
      F("A small fee would ___.", "Thu thêm một khoản nhỏ thì sao?", "make people think twice", "change habits faster than posters", "help pay for street cleaning"),
    ],
    link: { words: ["unless"], how: "“Unless” nghĩa là “trừ khi”, tức “if… not”. Phần sau “unless” không dùng “not” nữa, và để ở thì hiện tại." },
    topic: { openers: ["Reducing plastic waste begins with ___.", "Plastic waste will not disappear until ___."], about: about("Nhắc tới rác nhựa", "plastic", "waste", "rubbish") },
    add: "Thêm ba câu: một ví dụ có thật, ai có thể phản đối, và vì sao vẫn đáng làm.", min: 70,
    model: "Reducing plastic waste begins with everyday shopping. Shops will keep giving out free plastic bags unless customers start bringing their own bags. A small fee would make people think twice. The market near my house began charging a little for each bag, and within a month most shoppers carried a basket. Some sellers worry that they will lose customers. In practice, people complain for a week and then adapt, which is a small price for cleaner rivers.",
    note: "“Would” ở câu 3 nói chuyện chưa xảy ra, chỉ là giả sử. Ví dụ ở gần thì thuyết phục hơn số liệu nghe loáng thoáng.",
  },
  {
    id: "vb-may-hoc-ho", level: "B2", title: "Nhờ AI làm bài tập", what: "Phân biệt cách dùng tốt và cách dùng hại",
    frames: [
      F("Some students use AI tools to ___.", "Có người dùng AI để làm gì cho tốt?", "check their grammar", "explain a difficult idea", "practice for an interview"),
      F("Others ask them to ___.", "Có người dùng để làm gì không nên?", "write the whole essay", "do every exercise", "think for them"),
      F("Schools should ___.", "Nhà trường nên làm gì?", "teach students how to use them honestly", "ask students to explain their work aloud", "set tasks that need personal experience"),
    ],
    link: { words: ["whereas", "while"], how: "“Whereas” đặt hai nhóm trái nhau cạnh nhau, trang trọng hơn “while”. Có dấu phẩy đứng trước." },
    topic: { openers: ["AI tools can help students learn, provided that ___.", "The real question is not whether students use AI, but ___."], about: about("Nhắc tới AI và việc học", "ai", "tool", "student") },
    add: "Thêm ba câu: hậu quả của cách dùng sai, một ý kiến trái lại, và câu trả lời của bạn.", min: 70,
    model: "The real question is not whether students use AI, but how they use it. Some students use AI tools to check their grammar, whereas others ask them to write the whole essay. The second group hands in clean pages but cannot defend a single sentence. It is tempting to ban the tools altogether. A ban, however, would only move the problem from the classroom to the bedroom. Schools should ask students to explain their work aloud.",
    note: "Câu chủ đề dạng “not whether…, but how…” báo trước rằng bài sẽ phân biệt hai cách dùng, chứ không khen hay chê hết.",
  },
];

export const stepLesson = (id: string) => stepLessons.find((l) => l.id === id);
