import { point, read, speak, turn, type Lesson, type Talk } from "./types.ts";

const talk = (t: Omit<Talk, "kind" | "point">): Talk => ({ kind: "talk", point: "Đóng vai", ...t });

/** Tả tranh và đóng vai. Có khóa AI thì đóng vai tự do, không có thì đi theo lời thoại soạn sẵn. */
export const noi2: Lesson[] = [
  {
    id: "noi-a2-4", skill: "noi", level: "A2", topic: "mua-sam",
    title: "Tả quán cà phê", hook: "There ___ two people behind the counter.",
    tip: { text: "Tả ảnh theo ba bước: có ai và cái gì (There is, There are), họ đang làm gì (is, are + -ing), bạn thấy thế nào (I think…).",
      examples: [["There are two people behind the counter.", "Có hai người sau quầy."], ["They are making coffee.", "Họ đang pha cà phê."]] },
    items: [
      read("There are two people behind the counter.", "“There are” đi với số nhiều. Đọc nối “there are” thành “the-ra”."),
      read("They are making coffee for the customers.", "“Making” chỉ có hai âm tiết; đừng quên âm /z/ ở cuối “customers”."),
      speak("Tả ảnh", "Tả bức ảnh này trong hai hoặc ba câu.", "This is a coffee shop. There are two people behind the counter, a woman and a man. They are working. There is a big menu on the wall.",
        [point("Nói đây là nơi nào", "coffee shop", "shop", "cafe"), point("Nói có ai", "people", "woman", "women", "man", "men", "workers", "staff", "person", "girl", "boy", "customer", "barista"), point("Nói họ đang làm gì", "working", "making", "standing", "looking", "selling", "talk", "wear", "prepare", "serve", "smile", "hold", "wait")],
        "Ba câu ngắn mà đúng thì tốt hơn một câu dài. Dùng “There is” cho một thứ, “There are” cho nhiều thứ.", { image: "quan-ca-phe" }),
    ],
  },
  {
    id: "noi-b1-4", skill: "noi", level: "B1", topic: "du-lich",
    title: "Tả chợ nổi cho bạn nước ngoài", hook: "People are ___ food from their boats.",
    tip: { text: "Chia ảnh thành vùng rồi tả từng vùng: in the front, in the middle, in the background. Người nghe sẽ hình dung được mà không cần nhìn.",
      examples: [["In the front, some people are sitting and eating.", "Phía trước có vài người ngồi ăn."], ["It looks like a floating market.", "Trông như một khu chợ nổi."]] },
    items: [
      read("In the front, some people are sitting next to the water.", "“In the front” là phía trước trong bức ảnh. Nhấn vào “front”, “sitting”, “water”."),
      read("It looks like a very busy floating market.", "“Looks like” đọc liền, âm /s/ rồi /l/. “Floating” nghĩa là nổi trên nước."),
      speak("Tả ảnh", "Tả bức ảnh này cho một người bạn chưa từng thấy chợ nổi.", "This is a floating market, probably in Southeast Asia. In the middle, a woman is cooking on her boat, and there are many bowls of food around her. Behind her, another boat is full of green plants. In the front, some customers are sitting next to the water and eating. It looks crowded, but I think it's a lot of fun.",
        [point("Nói đây là nơi nào", "market", "floating", "river"), point("Tả người và hành động", "cooking", "selling", "eating", "sitting", "buying", "row", "paddle", "talk", "carry", "wear"), point("Dùng từ chỉ vị trí", "in front", "in the front", "middle", "behind", "background", "next to", "on the left", "on the right", "near", "beside", "in the back", "on top"), point("Nêu cảm nhận", "think", "looks", "seems", "crowded", "busy", "interesting", "fun", "beautiful", "lovely", "exciting", "peaceful", "noisy", "colorful")],
        "Từ chỉ vị trí giúp bài tả có thứ tự. Kết bằng cảm nhận của bạn thì bài nói tự nhiên hơn.", { image: "cho-noi" }),
    ],
  },
  {
    id: "noi-b2-4", skill: "noi", level: "B2", topic: "cong-viec",
    title: "Tả một công việc nguy hiểm", hook: "He must be used to working at great ___.",
    tip: { text: "Ở B2, đừng chỉ kể thứ nhìn thấy. Suy đoán bằng “must be”, “might be”, “it seems that”, rồi nói bạn nghĩ gì về điều đó.",
      examples: [["He must be used to heights.", "Hẳn là anh ấy quen với độ cao."], ["It might be a repair job on a bridge.", "Có thể là việc sửa cầu."]] },
    items: [
      read("He must be used to working at great heights.", "“Used to” ở đây là quen với, đọc /ˈjuːst tə/. “Heights” đọc /haɪts/, chữ “gh” câm."),
      speak("Tả ảnh", "Tả bức ảnh, đoán xem người này đang làm gì, rồi nói bạn có muốn làm việc đó không.", "In this picture, a worker is standing high above the water, maybe on a bridge. He is wearing a hard hat and a bright vest, and he is holding on to a cable. Far below him there is a sailing boat, which shows how high he is. He might be checking or repairing the bridge. It must be a stressful job, and personally, I couldn't do it because I'm afraid of heights. Still, the view is probably the best office view in the city.",
        [point("Tả người và nơi chốn", "worker", "bridge", "helmet", "hat", "engineer", "construction", "building site"), point("Suy đoán", "might", "must", "maybe", "probably", "seems", "perhaps", "could be", "i guess", "looks like"), point("Ý kiến của bạn", "personally", "i would", "i wouldn't", "i couldn't", "i think", "i'm afraid", "in my opinion", "i want", "i do not want", "i would like", "i do not think"), point("Lý do", "because", "the reason", "main reason")],
        "Đủ ba lớp: nhìn thấy gì, đoán gì, nghĩ gì. “Personally” là cách mở đầu ý kiến riêng rất tự nhiên.", { image: "tren-cao", seconds: 45 }),
    ],
  },
  {
    id: "noi-a2-5", skill: "noi", level: "A2", topic: "du-lich",
    title: "Đóng vai: nhận phòng khách sạn", hook: "I have a ___ for two nights.",
    tip: { text: "Khi nhận phòng, bạn chỉ cần ba câu: tôi có đặt phòng, tên tôi là…, và hỏi giờ ăn sáng. Nói chậm và rõ là đủ.",
      examples: [["I have a reservation.", "Tôi có đặt phòng."], ["What time is breakfast?", "Bữa sáng lúc mấy giờ?"]] },
    items: [
      read("I have a reservation for two nights.", "“Reservation” nhấn ở âm “va”. “For two nights” là cho hai đêm."),
      talk({
        scene: "The learner arrives at a small hotel in London. The receptionist checks them in.",
        you: "Khách vừa tới khách sạn, đã đặt phòng hai đêm", partner: "Lễ tân khách sạn", voice: "BW",
        goals: ["Nói mình đã đặt phòng", "Cho biết tên", "Hỏi giờ ăn sáng", "Hỏi mật khẩu Wi-Fi"],
        turns: [
          turn("Good evening, and welcome to the Park Hotel. How can I help you?", "Chào lại và nói bạn có đặt phòng hai đêm.", ["reservation", "booking", "booked", "reserved", "room"], "Good evening. I have a reservation for two nights."),
          turn("Lovely. What name is it under, please?", "Cho biết tên của bạn.", ["name", "my", "under", "it's", "it is", "i'm", "i am"], "It's under the name Minh Tran."),
          turn("Thank you. Here is your key. You're in room 214, on the second floor. Is there anything else you'd like to know?", "Hỏi bữa sáng lúc mấy giờ.", ["breakfast"], "Yes. What time is breakfast?"),
          turn("Breakfast is from seven to ten, in the room next to the garden. Anything else?", "Hỏi mật khẩu Wi-Fi.", ["wifi", "wi fi", "internet", "password"], "What is the Wi-Fi password, please?"),
        ],
        bye: "It's on the back of your key card. Enjoy your stay!",
        explain: "“I have a reservation” nghe tự nhiên hơn “I booked a room”. Khi hỏi, thêm “please” ở cuối là đủ lịch sự.",
      }),
    ],
  },
  {
    id: "noi-a2-6", skill: "noi", level: "A2", topic: "suc-khoe",
    title: "Đóng vai: mua thuốc cảm", hook: "I have had a ___ since yesterday.",
    tip: { text: "Tả bệnh bằng “I have a…” (I have a headache). Nói từ bao giờ thì thêm “since” với mốc thời gian.",
      examples: [["I have a sore throat.", "Tôi bị đau họng."], ["since yesterday", "từ hôm qua"]] },
    items: [
      read("I have a cough and a sore throat.", "“Cough” đọc /kɒf/, chữ “gh” đọc thành /f/. “Throat” bắt đầu bằng âm /θ/, đặt lưỡi giữa hai hàm răng."),
      talk({
        scene: "The learner has a cold and is at a pharmacy. The pharmacist asks about the problem and recommends medicine.",
        you: "Người bị cảm, muốn mua thuốc", partner: "Dược sĩ", voice: "M",
        goals: ["Nói mình bị gì", "Nói bị từ khi nào", "Trả lời về dị ứng", "Hỏi uống thuốc mấy lần một ngày"],
        turns: [
          turn("Hello. You don't look very well. What's the problem?", "Nói bạn bị ho và đau họng.", ["cough", "throat", "cold", "headache", "fever", "sick"], "I have a cough and a sore throat."),
          turn("I'm sorry to hear that. How long have you had it?", "Nói bạn bị từ hôm qua.", ["since", "yesterday", "days", "day", "week", "ago"], "Since yesterday."),
          turn("All right. Are you allergic to any medicine?", "Nói bạn không bị dị ứng thuốc nào.", ["no", "not", "don't", "allergic", "yes"], "No, I'm not allergic to anything."),
          turn("Good. Then I recommend this syrup. It's eight dollars.", "Hỏi phải uống mấy lần một ngày.", ["how often", "how many", "times", "when", "take"], "How often should I take it?"),
        ],
        bye: "Three times a day, after meals. Drink a lot of water, and get some rest!",
        explain: "Uống thuốc trong tiếng Anh là “take medicine”, không dùng “drink”. Hỏi liều dùng bằng “How often should I take it?”",
      }),
    ],
  },
  {
    id: "noi-b1-5", skill: "noi", level: "B1", topic: "cong-viec",
    title: "Đóng vai: phỏng vấn xin việc", hook: "I'm good at ___ under pressure.",
    tip: { text: "Mỗi câu trả lời phỏng vấn nên có một ý và một ví dụ thật. Nói “For example, last year I…” sẽ thuyết phục hơn ba tính từ khen mình.",
      examples: [["I'm good at solving problems. For example, …", "Tôi giỏi giải quyết vấn đề. Ví dụ, …"], ["I'm looking for a job where I can learn more.", "Tôi tìm công việc giúp mình học thêm."]] },
    items: [
      read("I'm good at working with people from different countries.", "Sau “good at” dùng “-ing”. “Countries” nhấn âm đầu, /ˈkʌntriz/."),
      talk({
        scene: "A job interview for a position in customer service at an international company. The interviewer is friendly but asks for concrete examples.",
        you: "Người đi xin việc ở bộ phận chăm sóc khách hàng", partner: "Người phỏng vấn", voice: "W",
        goals: ["Giới thiệu ngắn về mình", "Nêu một điểm mạnh kèm ví dụ", "Nói vì sao muốn làm ở đây", "Hỏi lại một câu"],
        turns: [
          turn("Thanks for coming in today. Could you start by telling me a little about yourself?", "Giới thiệu ngắn: bạn là ai, đang làm gì, có kinh nghiệm gì.", ["i am", "i'm", "my name", "i work", "i worked", "i have", "i studied", "graduated"], "My name is Minh. I studied tourism, and I have worked in a hotel for two years."),
          turn("Interesting. What would you say is your biggest strength?", "Nêu một điểm mạnh và thêm ví dụ.", ["good at", "strength", "can", "patient", "example", "able"], "I'm good at staying calm. For example, last month I helped twenty guests when our computer system stopped working."),
          turn("That sounds stressful! And why do you want to work for us?", "Nói lý do bạn muốn làm ở công ty này.", ["because", "want", "learn", "company", "would like", "interested", "opportunity"], "Because I want to use my English every day, and your company works with customers all over the world."),
          turn("Good answer. Do you have any questions for me?", "Hỏi lại một câu về công việc.", ["what", "how", "when", "who", "do you", "does the", "is there", "are there", "can i", "could i", "could you", "will i", "would i"], "Yes. What does a normal day look like in this job?"),
        ],
        bye: "Great question. It's busy in the morning and quieter after lunch. We'll call you by Friday. Thank you, and have a nice day!",
        explain: "Luôn chuẩn bị một câu hỏi lại. Nói “I have no questions” dễ khiến người phỏng vấn nghĩ bạn không quan tâm.",
      }),
    ],
  },
  {
    id: "noi-b1-6", skill: "noi", level: "B1", topic: "cong-nghe",
    title: "Đóng vai: trả lại tai nghe hỏng", hook: "The left side ___ working after two days.",
    tip: { text: "Khiếu nại cho hiệu quả: kể sự việc, nói điều mình muốn, giữ giọng lịch sự. “I'd like a refund, please” mạnh hơn “This is terrible!”",
      examples: [["It stopped working after two days.", "Nó hỏng sau hai ngày."], ["I'd like a refund, please.", "Tôi muốn được hoàn tiền."]] },
    items: [
      read("The left side stopped working after two days.", "“Stopped working” đọc nối: “stopt-working”. Sau “stop” dùng “-ing” khi nói một việc ngừng lại."),
      talk({
        scene: "The learner returns a pair of headphones that broke after two days. The shop assistant first offers a repair; the learner can insist politely on a refund or a new pair.",
        you: "Khách mua tai nghe bị hỏng", partner: "Nhân viên cửa hàng", voice: "BM",
        goals: ["Nói vấn đề", "Nói mua khi nào", "Từ chối sửa một cách lịch sự", "Đề nghị hoàn tiền hoặc đổi cái mới"],
        turns: [
          turn("Hi there. What can I do for you?", "Nói tai nghe bạn mua bị hỏng.", ["headphones", "broken", "stopped", "doesn't work", "not working", "problem"], "Hi. I bought these headphones here, but the left side stopped working."),
          turn("Oh dear. When did you buy them?", "Nói bạn mua hôm thứ Hai và có hóa đơn.", ["monday", "days", "last", "ago", "receipt", "yesterday", "week"], "I bought them last Monday, and I have the receipt."),
          turn("OK. We could send them away for repair. It takes about three weeks.", "Từ chối lịch sự: ba tuần thì lâu quá.", ["too long", "long time", "rather not", "would rather", "prefer", "can't wait", "need them", "need it"], "Thank you, but three weeks is too long. I need them for work."),
          turn("I understand. So what would you like me to do?", "Đề nghị hoàn tiền hoặc đổi cái mới.", ["refund", "money", "new", "another", "exchange", "replace"], "I'd like a refund or a new pair, please."),
        ],
        bye: "That's fair. I'll get you a new pair right away. Sorry for the trouble!",
        explain: "Mẫu “Thank you, but…” giúp từ chối mà vẫn nhẹ nhàng. “I'd rather have a new pair” cũng rất tự nhiên.",
      }),
    ],
  },
  {
    id: "noi-b2-5", skill: "noi", level: "B2", topic: "cong-viec",
    title: "Đóng vai: xin sếp tăng lương", hook: "I'd like to ___ my salary, if this is a good time.",
    tip: { text: "Nói về đóng góp trước, con số sau. Khi sếp nói khó, đừng im: hỏi “What would it take to…?” để có mốc cụ thể.",
      examples: [["Over the past year, I've taken on two new clients.", "Trong năm qua tôi đã nhận thêm hai khách hàng."], ["What would it take to get there?", "Cần những gì để đạt được điều đó?"]] },
    items: [
      read("Over the past year, I've taken on more responsibility.", "“Taken on” là nhận thêm. “Responsibility” có sáu âm tiết, nhấn ở “bi”."),
      talk({
        scene: "The learner asks their manager for a raise. The manager likes them but says the budget is tight. A good result is a concrete plan with a date.",
        you: "Nhân viên muốn được tăng lương", partner: "Quản lý của bạn", voice: "BW",
        goals: ["Nói lý do muốn gặp", "Nêu đóng góp cụ thể", "Đưa ra con số", "Xin một mốc thời gian khi bị từ chối"],
        turns: [
          turn("Come in, have a seat. You said you wanted to talk about something?", "Nói bạn muốn trao đổi về lương.", ["salary", "pay", "raise", "discuss", "talk about"], "Yes, thank you for your time. I'd like to discuss my salary."),
          turn("I see. What makes you feel that now is the right time?", "Nêu hai đóng góp cụ thể trong năm qua.", ["year", "i have", "i've", "project", "clients", "sales", "team", "responsibility"], "Over the past year, I've taken on two major clients and trained three new colleagues."),
          turn("That's true, and we do appreciate it. What did you have in mind?", "Đưa ra một con số và lý do ngắn.", ["percent", "ten", "eight", "five", "increase", "fifteen"], "I was thinking of an increase of ten percent, which is in line with similar positions."),
          turn("I'd love to say yes, but the budget for this year is already closed.", "Đừng bỏ cuộc: hỏi khi nào có thể xem lại, cần đạt điều gì.", ["when", "next", "could we", "what would", "review", "again", "months", "january"], "I understand. Could we agree on a date to review it, and on what I need to achieve by then?"),
        ],
        bye: "That's a very reasonable idea. Let's meet again on the first of March, and I'll put your goals in writing.",
        explain: "“In line with” là tương xứng với. Khi bị từ chối, xin một mốc hẹn và điều kiện cụ thể vẫn là một kết quả tốt.",
      }),
    ],
  },
  {
    id: "noi-b2-6", skill: "noi", level: "B2", topic: "doi-song",
    title: "Đóng vai: nói chuyện với hàng xóm ồn", hook: "I hope you don't ___ my bringing this up.",
    tip: { text: "Chuyện khó nói thì mở nhẹ: “I hope you don't mind my bringing this up.” Tả điều xảy ra thay vì chê người: “The music was quite loud last night” chứ không phải “You're noisy”.",
      examples: [["Would it be possible to…?", "Liệu có thể… được không?"], ["I'd really appreciate it.", "Tôi rất cảm kích."]] },
    items: [
      read("I hope you don't mind my bringing this up.", "“Bring something up” là nhắc tới chuyện gì. “My bringing” trang trọng hơn “me bringing”, cả hai đều dùng được."),
      talk({
        scene: "The learner talks to a neighbor who plays loud music late at night. The neighbor is a little defensive at first but becomes friendly if the learner is polite.",
        you: "Người ở căn hộ bên cạnh, mất ngủ vì nhạc", partner: "Anh hàng xóm hay mở nhạc khuya", voice: "M",
        goals: ["Mở lời nhẹ nhàng", "Nói vấn đề mà không trách", "Đề nghị một giờ cụ thể", "Cảm ơn và giữ hòa khí"],
        turns: [
          turn("Oh, hi! You're from next door, right? What's up?", "Mở lời nhẹ nhàng, xin phép nói một chuyện.", ["mind", "sorry", "bother", "wanted", "talk", "hope", "neighbor"], "Hi! Yes, I live next door. I hope you don't mind my bringing this up."),
          turn("Uh-oh. Did I do something wrong?", "Nói nhạc hơi to vào ban đêm và bạn phải dậy sớm.", ["music", "loud", "night", "sleep", "early", "noise"], "Not at all, but the music was quite loud last night, and I have to get up at five."),
          turn("Really? I had no idea. I work late, so that's the only time I have to relax.", "Tỏ ra hiểu, rồi đề nghị một giờ cụ thể.", ["understand", "after", "eleven", "ten", "headphones", "possible", "could you", "would"], "I completely understand. Would it be possible to use headphones after eleven?"),
          turn("Sure, I can do that. Sorry about that, honestly.", "Cảm ơn và giữ hòa khí.", ["thank", "thanks", "appreciate", "worries", "coffee", "problem"], "No worries at all. I'd really appreciate it. Come over for coffee sometime!"),
        ],
        bye: "I'd like that. Have a good one!",
        explain: "“Would it be possible to…?” là cách đề nghị lịch sự nhất trong bốn lượt nói. Nói cảm xúc của mình trước, đề nghị sau.",
      }),
    ],
  },
];
