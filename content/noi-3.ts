import { point, read, say, speak, turn, type Lesson, type Talk } from "./types.ts";

const talk = (t: Omit<Talk, "kind" | "point">): Talk => ({ kind: "talk", point: "Đóng vai", ...t });

/** Nói về công nghệ và sức khỏe, mỗi mức một bài cho từng chủ đề. */
export const noi3: Lesson[] = [
  {
    id: "noi-a2-7", skill: "noi", level: "A2", topic: "cong-nghe",
    title: "Nhờ người khác chỉ cách dùng", hook: "Can you ___ me how to use this app?",
    tip: { text: "“Can you show me how to…?” là câu nhờ chỉ cách làm dùng được ở mọi nơi. Sau “how to” là động từ nguyên thể.",
      examples: [["Can you show me how to save this?", "Bạn chỉ tôi cách lưu cái này được không?"], ["Where do I press?", "Tôi bấm vào đâu?"]] },
    items: [
      read("Can you show me how to use this app?", "Câu hỏi có hoặc không thì lên giọng ở cuối. “Show me” đọc liền nhau."),
      read("My phone is very slow today.", "“Phone” bắt đầu bằng âm /f/. “Slow” giữ âm /oʊ/ dài, tròn môi ở cuối."),
      say("Nhờ chỉ cách làm", "Nhờ một người bạn chỉ cách gửi ảnh. Dùng “show me how to”.", ["Can you show me how to send a photo?", "Could you show me how to send a photo?"], [["show me how to"], ["send"], ["photo", "photos", "picture", "pictures"]],
        "“Show me how to send” chứ không phải “show me how send”. Đừng quên “to”."),
      speak("Nói về đồ vật quen thuộc", "Nói về điện thoại của bạn: bạn dùng nó để làm gì, bạn thích điều gì ở nó và vì sao.",
        "I have a small black phone. I use it every day to call my family and to listen to music. I like the camera because it takes good photos at night. The battery is not very good, so I always carry a charger.",
        [point("Nói bạn dùng để làm gì", "to call", "to listen", "to watch", "to play", "to read", "to chat", "to text", "to take photos", "to take pictures", "to work", "to study", "to learn", "for work", "for music", "for games"), point("Nói bạn thích điều gì", "i like", "i love", "my favorite", "i enjoy"), point("Nêu lý do", "because", "the reason", "that is why")],
        "“I use it to…” cộng động từ là cách nói công dụng gọn nhất. Thêm một điểm chưa hài lòng thì bài nghe thật hơn."),
    ],
  },
  {
    id: "noi-a2-8", skill: "noi", level: "A2", topic: "suc-khoe",
    title: "Đóng vai: đi khám vì đau lưng", hook: "I have a ___ in my back.",
    tip: { text: "Tả chỗ đau có hai cách: “My back hurts” hoặc “I have a pain in my back”. Nói thêm đau từ khi nào và đau lúc làm gì.",
      examples: [["My knee hurts when I run.", "Đầu gối tôi đau khi chạy."], ["It started on Monday.", "Nó bắt đầu từ thứ Hai."]] },
    items: [
      read("My back hurts when I sit for a long time.", "“Hurts” đọc /hɜːrts/, có cụm /ts/ ở cuối. Ngắt nhẹ sau “hurts”."),
      say("Nói chỗ đau", "Nói bạn bị đau ở vai. Dùng “hurts”.", ["My shoulder hurts."], [["shoulder", "shoulders"], ["hurts", "hurt", "is hurting"]],
        "Bộ phận đau làm chủ ngữ: “My shoulder hurts.” Hai vai thì “My shoulders hurt.”"),
      talk({
        scene: "The learner visits a doctor because of back pain. The doctor asks simple questions and gives simple advice.",
        you: "Người bị đau lưng, đi khám", partner: "Bác sĩ", voice: "BW",
        goals: ["Nói mình bị gì", "Nói bắt đầu từ khi nào", "Kể công việc hằng ngày", "Hỏi có tập thể thao được không"],
        turns: [
          turn("Good morning. Please have a seat. What's the matter?", "Nói bạn bị đau lưng.", ["back", "hurts", "pain"], "My back hurts."),
          turn("I see. When did it start?", "Nói nó bắt đầu từ tuần trước.", ["last week", "week", "ago", "yesterday", "monday", "days", "since"], "It started last week."),
          turn("What do you do every day? Do you sit a lot?", "Nói bạn ngồi trước máy tính tám tiếng.", ["sit", "computer", "hours", "desk", "office", "work"], "Yes, I sit in front of a computer for eight hours."),
          turn("I think that's the problem. Stand up and walk for a few minutes every hour.", "Hỏi bạn có đi bơi được không.", ["swim", "swimming", "exercise", "run", "sports", "can i", "gym"], "Can I go swimming?"),
        ],
        bye: "Yes, swimming is very good for your back. Come and see me again in two weeks.",
        explain: "Hỏi xin phép bằng “Can I…?”. Môn thể thao có đuôi “-ing” đi với “go”: “go swimming”, “go running”.",
      }),
    ],
  },
  {
    id: "noi-b1-7", skill: "noi", level: "B1", topic: "cong-nghe",
    title: "Giới thiệu một ứng dụng hay", hook: "It's an app that ___ you learn songs.",
    tip: { text: "Giới thiệu một thứ theo bốn bước: nó là gì, dùng để làm gì, ví dụ của mình, ai nên dùng. “Let” và “help” đi với động từ nguyên thể.",
      examples: [["It lets you save recipes.", "Nó cho bạn lưu công thức."], ["It helps me remember names.", "Nó giúp tôi nhớ tên."]] },
    items: [
      read("It's an app that helps you plan your meals for the week.", "“App that helps” có hai âm /p/ và /ð/ sát nhau, đọc chậm lại một chút. Nhấn “plan” và “meals”."),
      say("Nói công dụng", "Nói ứng dụng này giúp bạn học từ mới. Dùng “helps me”.", ["This app helps me learn new words.", "It helps me learn new words.", "This app helps me to learn new words."], [["helps me"], ["learn", "remember", "study"], ["words", "vocabulary"]],
        "“Help” đi với “learn” hoặc “to learn” đều đúng. “Helps me learning” thì sai."),
      speak("Giới thiệu", "Giới thiệu một ứng dụng hoặc trang web bạn hay dùng cho một người bạn. Nói nó làm được gì, kể một lần bạn dùng nó, và ai nên thử.",
        "I'd like to tell you about a map app that I use almost every day. It shows you the fastest way to go somewhere, and it also tells you when the next bus is coming. For example, last week it was raining hard, and the app told me that my bus was ten minutes late, so I stayed inside and had a coffee. I think anyone who takes the bus should try it.",
        [point("Nói nó là gì", "app", "website", "game", "program"), point("Nói nó làm được gì", "it shows", "it helps", "it lets", "it tells", "you can", "it gives", "it allows", "i can"), point("Kể một ví dụ", "for example", "for instance", "last week", "last month", "yesterday", "once", "one day", "last year"), point("Nói ai nên thử", "should try", "should use", "recommend", "good for", "perfect for", "great for", "useful for")],
        "Ví dụ có thời gian và tình huống cụ thể thuyết phục hơn “it is very good and useful”.", { seconds: 45 }),
    ],
  },
  {
    id: "noi-b1-8", skill: "noi", level: "B1", topic: "suc-khoe",
    title: "Đóng vai: khuyên bạn bớt căng thẳng", hook: "Why don't you ___ a few days off?",
    tip: { text: "Khuyên bạn bè thì dùng câu nhẹ: “Why don't you…?”, “Have you thought about…?”, “If I were you, I'd…”. Nói bạn hiểu họ trước đã.",
      examples: [["Have you thought about talking to her?", "Bạn đã nghĩ tới việc nói chuyện với cô ấy chưa?"], ["If I were you, I'd go to bed earlier.", "Nếu là bạn, tôi sẽ đi ngủ sớm hơn."]] },
    items: [
      read("If I were you, I'd take a few days off.", "“If I were you” dùng “were” cho mọi ngôi. “I'd” đọc nhẹ, gần như nối vào “take”."),
      say("Khuyên nhẹ nhàng", "Khuyên bạn mình đi dạo sau giờ làm. Bắt đầu bằng “Why don't you”.", ["Why don't you go for a walk after work?", "Why don't you take a walk after work?"], [["why do not you", "why don't you"], ["walk"], ["after work", "after"]],
        "Sau “Why don't you” dùng động từ nguyên thể: “go”, “take”. Đây là lời khuyên chứ không phải câu hỏi lý do."),
      talk({
        scene: "The learner's friend is stressed because of work and sleeps badly. The learner listens and gives kind, practical advice.",
        you: "Người bạn biết lắng nghe", partner: "Người bạn đang mệt vì công việc", voice: "M",
        goals: ["Hỏi thăm", "Tỏ ra hiểu bạn", "Đưa một lời khuyên", "Đề nghị làm gì đó cùng nhau"],
        turns: [
          turn("Hey. Sorry I'm late. I hardly slept last night.", "Hỏi bạn có chuyện gì.", ["what", "wrong", "happened", "matter", "ok", "okay", "all right", "why"], "Oh no. What happened?"),
          turn("It's work. My boss sends me messages at eleven at night, and I feel I have to answer.", "Nói bạn hiểu, nghe mệt thật.", ["understand", "sounds", "hard", "sorry", "must be", "difficult", "tired", "stressful", "terrible"], "That sounds really stressful. I'm sorry to hear that."),
          turn("Thanks. I don't know what to do about it.", "Khuyên bạn tắt điện thoại sau chín giờ, hoặc nói chuyện với sếp.", ["why don't you", "you should", "if i were you", "have you", "maybe you", "you could", "how about", "try"], "If I were you, I'd turn off my phone after nine and talk to your boss about it."),
          turn("You're right. I should talk to her. I just need to clear my head first.", "Rủ bạn cuối tuần đi bộ hoặc đi đâu đó.", ["let's", "we could", "would you like", "do you want", "how about", "why don't we", "shall we", "weekend", "together"], "Why don't we go for a walk by the river this weekend?"),
        ],
        bye: "I'd love that. Thanks for listening. I feel better already.",
        explain: "Thứ tự hỏi thăm, tỏ ra hiểu, rồi mới khuyên giúp lời khuyên dễ nghe. “That sounds…” là cách đồng cảm ngắn và tự nhiên.",
      }),
    ],
  },
  {
    id: "noi-b2-7", skill: "noi", level: "B2", topic: "cong-nghe",
    title: "Hai mặt của làm việc với AI", hook: "It saves time, but it can't ___ judgment.",
    tip: { text: "Bài nói hai mặt cần một câu nối rõ ràng: “On the one hand… On the other hand…” hoặc “That said,…”. Kết bằng điều kiện: khi nào thì nên, khi nào thì không.",
      examples: [["That said, I always check the result.", "Dù vậy, tôi luôn kiểm lại kết quả."], ["as long as you know the subject", "miễn là bạn hiểu chủ đề đó"]] },
    items: [
      read("It saves a lot of time. That said, I always check the result myself.", "Ngắt hẳn sau “That said”. Nhấn “always” và “myself” để người nghe thấy ý đối lập."),
      say("Nêu điều kiện", "Nói rằng công cụ này hữu ích miễn là bạn kiểm tra câu trả lời. Dùng “as long as”.", ["This tool is useful as long as you check the answers.", "It's useful as long as you check the answers."], [["useful", "helpful"], ["as long as"], ["check"]],
        "“As long as” là miễn là, đi với cả mệnh đề “you check the answers”."),
      speak("Trình bày hai mặt", "Một đồng nghiệp hỏi bạn có nên dùng AI để viết email công việc không. Nêu một lợi ích, một rủi ro, rồi nói khi nào nên và khi nào không.",
        "I think it depends on the message. On the one hand, a tool like that saves time, especially for simple replies or when you're writing in a second language. On the other hand, it can sound cold, and it may include details that aren't true, so somebody has to read every line. Personally, I'd use it for a first draft of everyday messages. I wouldn't use it to apologize to a client, because people can tell when you haven't written it yourself.",
        [point("Nêu một lợi ích", "saves time", "save time", "faster", "quicker", "easier", "helpful", "useful", "helps"), point("Nêu một rủi ro", "risk", "problem", "mistakes", "not true", "are not true", "wrong", "cold", "private", "privacy", "impersonal", "danger", "incorrect"), point("Nối hai ý trái nhau", "on the other hand", "however", "that said", "although", "but it", "but you"), point("Kết bằng điều kiện", "depends", "as long as", "i would use", "i would not", "only if", "unless", "when you", "for simple")],
        "Câu kết “I'd use it for…, I wouldn't use it to…” cho người nghe một ranh giới rõ, hữu ích hơn “it has advantages and disadvantages”.", { seconds: 60 }),
    ],
  },
  {
    id: "noi-b2-8", skill: "noi", level: "B2", topic: "suc-khoe",
    title: "Đóng vai: báo ốm mà vẫn lo xong việc", hook: "I'm afraid I'm not ___ to come in today.",
    tip: { text: "Báo ốm chuyên nghiệp gồm ba ý: không đi làm được, việc nào đang gấp và ai lo, bao giờ liên lạc lại. Không cần kể chi tiết bệnh.",
      examples: [["I've come down with something.", "Tôi bị ốm rồi."], ["I've asked Lan to cover for me.", "Tôi đã nhờ Lan làm thay."]] },
    items: [
      read("I'm afraid I've come down with something, so I won't be able to come in.", "“Come down with something” là bị ốm nhẹ, thường là cảm. “Won't be able to” đọc lướt, nhấn “able”."),
      talk({
        scene: "The learner calls their manager to say they are sick. The manager is kind but worried about a client meeting this afternoon.",
        you: "Nhân viên bị ốm, chiều nay có hẹn với khách", partner: "Quản lý", voice: "BM",
        goals: ["Báo không đi làm được", "Nói về buổi gặp khách", "Đề nghị cách giải quyết", "Hẹn lúc liên lạc lại"],
        turns: [
          turn("Morning! You're calling early. Is everything all right?", "Báo bạn bị ốm và hôm nay không đi làm được.", ["sick", "ill", "not well", "fever", "come in", "come down", "under the weather", "not feeling"], "I'm afraid not. I've come down with a fever, so I won't be able to come in today."),
          turn("Oh, I'm sorry to hear that. But isn't the client coming at two?", "Xác nhận, và nói đồng nghiệp Lan có thể thay bạn.", ["yes", "lan", "cover", "take over", "instead", "colleague", "replace"], "Yes, but Lan has worked on this project with me, and she's agreed to cover for me."),
          turn("Good thinking. Does she have everything she needs?", "Nói bạn sẽ gửi bản trình bày và ghi chú trong một giờ nữa.", ["send", "notes", "slides", "presentation", "file", "files", "document", "hour"], "I'll send her the slides and my notes within the hour."),
          turn("Perfect. Then please get some rest.", "Cảm ơn và nói chiều nay bạn sẽ nhắn lại.", ["thank", "thanks", "let you know", "message", "call you", "update", "text you", "tomorrow", "this afternoon"], "Thank you. I'll let you know this afternoon how I'm feeling."),
        ],
        bye: "No rush at all. Get well soon!",
        explain: "“I'm afraid…” báo tin không vui một cách lịch sự. “Cover for somebody” là làm thay ai trong lúc họ vắng.",
      }),
    ],
  },
  {
    id: "c1-noi-quyen-rieng-tu", skill: "noi", level: "C1", topic: "cong-nghe",
    title: "Chất vấn mà không công kích", hook: "What ___ would there be if the data leaked?",
    tip: { text: "Muốn phản đối một đề xuất, hỏi về trường hợp xấu nhất trước khi nêu ý mình. Câu hỏi buộc người kia tự nhìn thấy lỗ hổng.", examples: [["What safeguards do you have in mind?", "Anh định có biện pháp bảo vệ nào?"]] },
    items: [
      read("Convenient as it may be, I'd want to know who else can see those recordings.", "“Convenient as it may be” là dù tiện tới đâu. Lên nhẹ ở cuối vế đầu, nhấn “who else”.", "Nhấn ý đối lập", "BW"),
      say("Hỏi về biện pháp bảo vệ", "Hỏi đồng nghiệp họ định có biện pháp bảo vệ nào. Dùng safeguards và in mind.", ["What safeguards do you have in mind?"], [["what"], ["safeguards"], ["in mind"]], "Have something in mind là đang nghĩ tới điều gì. Safeguards nghe trung tính hơn protection."),
      speak("Phản hồi một đề xuất", "Công ty muốn ghi âm mọi cuộc gọi để đào tạo nhân viên mới. Nói bằng tiếng Anh: công nhận mục đích, nêu một lo ngại về quyền riêng tư và đề nghị một giới hạn cụ thể.",
        "I can see the point of this. New colleagues would learn far more from real conversations than from a manual. What worries me is privacy, because customers often mention their health or their finances without being asked. Could we limit it to calls where the customer has agreed, and delete the recordings after thirty days? That way we would keep most of the benefit and very little of the risk.",
        [point("Công nhận mục đích", "see the point", "understand", "learn", "benefit", "useful", "makes sense"), point("Nêu lo ngại", "privacy", "worries me", "concern", "concerned", "risk", "personal"), point("Đề nghị giới hạn", "limit", "only record", "only calls", "delete", "has agreed", "have agreed", "consent", "permission")],
        "Giới hạn cụ thể như “thirty days” cho người nghe thứ để đồng ý ngay, thay vì chỉ một lời phản đối.", { seconds: 60 }),
    ],
  },
  {
    id: "c1-noi-tin-kho", skill: "noi", level: "C1", topic: "suc-khoe",
    title: "Trấn an mà không hứa suông", hook: "I won't pretend it will be easy, but you won't face it ___.",
    tip: { text: "An ủi người đang lo thì gọi tên nỗi lo, nói điều mình biết chắc, thừa nhận điều chưa biết. Tránh “Don't worry” vì nó đóng cuộc trò chuyện lại.", examples: [["I can only imagine how unsettling that is.", "Tôi chỉ có thể hình dung điều đó bất an tới mức nào."]] },
    items: [
      read("I can only imagine how unsettling it must be to wait for the results.", "Giọng chậm và trầm hơn bình thường. Nhấn “only”, “unsettling”, rồi để cuối câu xuống nhẹ.", "Giọng đồng cảm", "W"),
      say("Thừa nhận điều chưa biết", "Nói bạn không thể hứa kết quả nhưng sẽ đi cùng người đó. Dùng promise và come with you.", ["I can't promise what the results will be, but I'll come with you."], [["promise"], ["come with you", "go with you", "be there with you"]], "Hứa điều mình làm được (đi cùng) thay vì điều mình không quyết được (kết quả)."),
      speak("Trấn an một người bạn", "Bạn của bạn phải làm thêm xét nghiệm và đang rất lo. Nói bằng tiếng Anh: gọi tên nỗi lo, nhắc một điều đã biết chắc và đề nghị giúp một việc cụ thể.",
        "It sounds as though the waiting is the hardest part, and I'm not surprised you couldn't sleep. What we do know is that the doctor asked for a second test simply because the first one wasn't clear. That's not the same as bad news. I'm free on Thursday, so let me drive you there. We could write down your questions beforehand, so that nothing gets forgotten.",
        [point("Gọi tên nỗi lo", "waiting", "worried", "frightened", "anxious", "scared", "not surprised", "hardest part", "imagine"), point("Nhắc điều biết chắc", "we do know", "what we know", "the doctor", "so far"), point("Đề nghị giúp cụ thể", "let me", "drive you", "come with you", "go with you", "write down", "i will bring", "i could")],
        "“What we do know is…” giữ cuộc nói chuyện ở điều đã rõ. Lời đề nghị có ngày và việc cụ thể dễ nhận hơn “Let me know if you need anything”.", { seconds: 60 }),
    ],
  },
];
