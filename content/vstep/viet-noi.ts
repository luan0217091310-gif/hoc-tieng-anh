import { compose, point, speak, type Lesson } from "../types.ts";

const tip = { text: "", examples: [] as [string, string][] };

/**
 * Đề VSTEP số 1 — Kỹ năng Viết (2 bài, 60 phút) và Kỹ năng Nói (3 phần, 12 phút),
 * theo cấu trúc bậc 3–5 công bố tại Quyết định 729/QĐ-BGDĐT.
 */
export const vstepVietNoi: Lesson[] = [
  {
    id: "vstep1-vw1",
    skill: "viet",
    level: "B1",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Viết Bài 1 (Viết thư phản hồi bạn)",
    hook: "",
    tip,
    part: "vw1",
    set: "vstep-1",
    items: [
      compose(
        "Viết thư thân mật (VSTEP Task 1)",
        "Viết một email dài tối thiểu 120 từ trả lời bạn cùng lớp cũ (Elena). Trả lời đủ các câu hỏi trong thư của bạn ấy.",
        120,
        [
          point("Chào hỏi và bày tỏ niềm vui khi nhận thư", "dear elena", "hi elena", "hello elena", "glad", "happy", "great to hear"),
          point("Nói rõ việc học hoặc thói quen buổi tối gần đây", "evening", "study", "course", "class", "work"),
          point("Gợi ý thời gian và địa điểm hoặc hoạt động khi gặp nhau", "saturday", "sunday", "weekend", "coffee", "cafe", "museum", "park", "dinner"),
          point("Đưa lời khuyên chuẩn bị cho chuyến thăm thành phố của bạn", "weather", "jacket", "shoes", "bring", "recommend", "suggest"),
          point("Có lời kết thư tự nhiên", "best", "see you", "warm regards", "take care", "look forward"),
        ],
        "Hi Elena,\n\nIt was so great to hear from you! I am really happy that you are coming to visit my city next month.\n\nLately, my weekday evenings have been quite busy because I joined an English speaking club near my office. We meet twice a week to practice conversations, and it has helped me feel much more confident.\n\nI am completely free on the first Saturday of the month, so let us meet around ten in the morning at the small coffee shop next to the river park. After coffee, I can show you around the local food market and the history museum.\n\nFor your trip, I suggest bringing comfortable walking shoes and a light jacket because the evening breeze by the river can feel cool after rain. Let me know your flight time so I can help with directions from the airport.\n\nSee you very soon,\nMinh",
        "Bài thư cần văn phong thân mật tự nhiên, đủ tối thiểu 120 từ và trả lời trọn vẹn bốn ý trong thư Elena: cập nhật công việc/học tập gần đây, chốt lịch gặp và hoạt động, gợi ý đồ cần mang và lời kết thân thiện.",
        {
          passage: {
            form: "email",
            title: "Visiting your city next month!",
            meta: [
              ["Từ", "Elena Park"],
              ["Chủ đề", "Catching up soon"],
            ],
            body: [
              "Hi there,",
              "I hope everything is going well with you! I am planning to spend three days in your city next month for a short break, and I would love to catch up.",
              "What have you been busy with in the evenings lately? Also, when would be a good time for us to meet, and what local spot would you like to show me? Finally, is there anything special I should pack for the weather?",
              "Write back when you have a moment!",
              "Elena",
            ],
          },
        },
      ),
    ],
  },
  {
    id: "vstep1-vw2",
    skill: "viet",
    level: "B2",
    topic: "cong-nghe",
    title: "VSTEP Đề 1 · Viết Bài 2 (Bài luận nêu quan điểm)",
    hook: "",
    tip,
    part: "vw2",
    set: "vstep-1",
    items: [
      compose(
        "Viết bài luận phân tích và nêu quan điểm (VSTEP Task 2)",
        "Viết một bài luận dài tối thiểu 250 từ nêu quan điểm của bạn về đề bài tiếng Anh dưới đây, có lý do và ví dụ cụ thể.",
        250,
        [
          point("Mở bài giới thiệu vấn đề và nêu rõ lập trường", "opinion", "believe", "think", "agree", "disagree", "remote", "office", "hybrid"),
          point("Phân tích lợi ích của việc làm việc từ xa", "commute", "flexible", "time", "focus", "cost", "family", "balance"),
          point("Phân tích hạn chế hoặc vai trò của văn phòng trực tiếp", "team", "colleague", "communication", "isolation", "lonely", "mentor", "in person", "face to face"),
          point("Có ít nhất một ví dụ cụ thể", "for example", "for instance", "such as", "company", "staff", "employee"),
          point("Có đoạn kết tóm lại quan điểm", "in conclusion", "to sum up", "in short", "overall", "therefore"),
        ],
        "In recent years, working from home has shifted from a rare privilege to an everyday arrangement for millions of office staff. While some managers argue that employees perform better when everyone works together in a shared office, others believe remote work should become the standard. In my opinion, a balanced hybrid schedule is the most practical choice because it combines personal focus with strong team connection.\n\nOn the one hand, working from home offers clear advantages for both productivity and daily well-being. Removing a long daily commute saves workers one to two hours every day, which they can spend resting, exercising, or preparing healthy meals for their family. In addition, tasks that demand quiet concentration—such as writing reports or analyzing data—are often completed faster at home without constant hallway interruptions. For example, many software and design teams report higher output when staff have two or three quiet home days each week.\n\nOn the other hand, working exclusively from home can weaken teamwork over time. New employees often learn essential habits by watching experienced colleagues handle difficult calls or solve problems in person. Without regular face-to-face interaction, quick questions turn into long email threads, and younger workers may feel isolated from company culture. Meeting in the office a few days a week makes brainstorming easier and helps teammates build genuine trust.\n\nIn conclusion, neither full-time office attendance nor permanent remote work fits every task equally well. Allowing employees to split their week between home and the office protects personal balance while keeping collaboration lively and effective.",
        "Bài luận VSTEP Task 2 chiếm 2/3 điểm kỹ năng Viết, cần đạt tối thiểu 250 từ và chia đoạn rõ ràng: mở bài nêu lập trường, hai thân đoạn triển khai lý lẽ kèm ví dụ thực tế và kết bài chốt quan điểm.",
        {
          cue: "Many companies now allow employees to work from home instead of commuting to an office every day. Do the advantages of working from home outweigh the disadvantages? Give reasons and specific examples to support your opinion.",
        },
      ),
    ],
  },
  {
    id: "vstep1-vs1",
    skill: "noi",
    level: "B1",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Nói Phần 1 (Tương tác xã hội)",
    hook: "",
    tip,
    part: "vs1",
    set: "vstep-1",
    items: [
      speak(
        "Tương tác xã hội hai chủ đề quen thuộc (VSTEP Speaking Part 1)",
        "Trả lời lần lượt các câu hỏi về hai chủ đề: Thói quen buổi sáng và Đi lại hằng ngày. Cố gắng nói ít nhất hai câu cho mỗi ý.",
        "On weekdays, I usually wake up at six thirty so I have enough time for a quiet breakfast before work. Having a warm meal and a cup of tea helps me stay focused throughout the morning. On weekends, I sleep in a bit later and go for a walk in the nearby park. Regarding daily travel, I normally ride my motorbike to the office, which takes about twenty minutes unless there is heavy rain. If the public bus network becomes faster and more punctual, I would gladly switch to the bus because it is safer and lets me read during the commute.",
        [
          point("Nói về giờ thức dậy hoặc thói quen buổi sáng", "wake up", "morning", "breakfast", "coffee", "tea", "exercise", "walk"),
          point("Nêu sự khác nhau hoặc cảm nhận vào cuối tuần / ngày thường", "weekday", "weekend", "relax", "busy", "focus", "energy", "sleep"),
          point("Nói về phương tiện đi làm hoặc đi học hằng ngày", "bus", "motorbike", "bike", "bicycle", "train", "car", "walk", "commute"),
          point("Nêu lý do thích hoặc muốn đổi phương tiện trong tương lai", "because", "convenient", "traffic", "rain", "faster", "safer", "prefer"),
        ],
        "Ở Phần 1 Nói VSTEP, nên trả lời trọn cả hai chủ đề và luôn thêm lý do hoặc ví dụ ngắn thay vì trả lời cụt một câu.",
        {
          prep: 15,
          seconds: 180,
          passage: {
            form: "phieu",
            title: "Part 1: Social Interaction (3 minutes)",
            body: [
              "Topic 1 — Morning routines:",
              "1. What time do you usually wake up on weekdays?",
              "2. What do you normally eat or drink before starting your day?",
              "3. How are your weekend mornings different from weekday mornings?",
              "Topic 2 — Daily commuting:",
              "4. How do you usually travel to work or school?",
              "5. What do you like or dislike about your daily route?",
              "6. Would you like to use public transport more often in the future? Why or why not?",
            ],
          },
        },
      ),
    ],
  },
  {
    id: "vstep1-vs2",
    skill: "noi",
    level: "B2",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Nói Phần 2 (Thảo luận giải pháp)",
    hook: "",
    tip,
    part: "vs2",
    set: "vstep-1",
    items: [
      speak(
        "Thảo luận giải pháp chọn 1 trong 3 phương án (VSTEP Speaking Part 2)",
        "Đọc tình huống bên dưới, chuẩn bị 1 phút rồi chọn một phương án tốt nhất và giải thích vì sao không chọn hai phương án còn lại.",
        "If my team wants to celebrate finishing a major project on a Saturday afternoon, I would choose a relaxed picnic at a local park. First, an outdoor park gives everyone space to chat freely in small groups, enjoy fresh air, and play simple team games at a very reasonable cost. Second, we can easily prepare a mix of food that suits different diets. By contrast, a formal restaurant dinner can feel stiff after a stressful month, and people usually only talk to the two colleagues sitting right beside them. As for a bowling alley, it can be fun for an hour, yet the loud noise makes real conversation difficult, and some older staff might not feel comfortable playing. Therefore, a park picnic is the most welcoming and inclusive choice for the whole group.",
        [
          point("Chốt rõ một lựa chọn trong ba phương án", "picnic", "park", "restaurant", "dinner", "bowling"),
          point("Nêu lý do thuyết phục cho lựa chọn đã chọn", "because", "first", "cost", "budget", "relaxed", "chat", "everyone", "comfortable"),
          point("Giải thích vì sao không chọn hai phương án còn lại", "however", "by contrast", "restaurant", "bowling", "picnic", "expensive", "noisy", "weather", "stiff"),
        ],
        "Phần 2 Nói VSTEP đánh giá cao cấu trúc lập luận rõ ràng: chốt 1 phương án ngay đầu, nêu 2 lý do chọn, rồi phân tích điểm bất lợi của cả 2 phương án không chọn.",
        {
          prep: 60,
          seconds: 180,
          passage: {
            form: "phieu",
            title: "Part 2: Solution Discussion (1 minute prep · 3 minutes speaking)",
            body: [
              "Situation: Your department of twelve colleagues has just completed a big six-month project and wants to celebrate together this Saturday afternoon. Three options are suggested:",
              "• Option 1: A formal dinner at a downtown restaurant",
              "• Option 2: A relaxed picnic with games at a local park",
              "• Option 3: An afternoon at an indoor bowling alley",
              "Which option do you think is the best choice? Explain why you choose it and why you do not select the other two.",
            ],
          },
        },
      ),
    ],
  },
  {
    id: "vstep1-vs3",
    skill: "noi",
    level: "B2",
    topic: "suc-khoe",
    title: "VSTEP Đề 1 · Nói Phần 3 (Phát triển chủ đề)",
    hook: "",
    tip,
    part: "vs3",
    set: "vstep-1",
    items: [
      speak(
        "Phát triển chủ đề và trả lời câu hỏi mở rộng (VSTEP Speaking Part 3)",
        "Chuẩn bị 1 phút rồi trình bày bài nói về chủ đề bên dưới dựa trên các ý gợi ý (hoặc ý riêng) và trả lời ngắn các câu hỏi mở rộng.",
        "Regular physical exercise is one of the smartest investments people can make in their daily lives. First of all, staying active protects long-term physical health by strengthening the heart, improving sleep quality, and keeping energy levels steady during busy workdays. Second, exercise is a powerful tool for managing mental stress. For instance, taking a thirty-minute brisk walk after an exhausting afternoon at the desk clears my head far better than scrolling through social media. Third, joining a local running group or badminton club creates social connections that motivate us to stay consistent. Regarding the follow-up questions, busy workers can fit movement into their schedule by taking the stairs or cycling short distances instead of waiting for a free hour at a gym. Schools should also encourage lifelong habits through enjoyable team sports rather than strict exams.",
        [
          point("Giới thiệu chủ đề chính một cách rõ ràng", "exercise", "active", "health", "physical", "sport"),
          point("Triển khai ít nhất hai ý lợi ích (sức khỏe thể chất, tinh thần hoặc kết nối xã hội)", "heart", "sleep", "energy", "stress", "mental", "mood", "social", "friends", "club"),
          point("Đưa ví dụ cụ thể minh họa", "for example", "for instance", "walk", "run", "badminton", "gym", "cycling"),
          point("Trả lời thêm ít nhất một câu hỏi mở rộng", "busy", "schedule", "stairs", "school", "habit", "children", "work"),
        ],
        "Phần 3 Nói VSTEP là phần phân loại rõ trình độ B2 và C1: cần có câu mở bài, phát triển mạch lạc từng ý kèm ví dụ thực tế và dành khoảng 40 giây cuối trả lời câu hỏi mở rộng.",
        {
          prep: 60,
          seconds: 180,
          passage: {
            form: "phieu",
            title: "Part 3: Topic Development (1 minute prep · 3 minutes speaking)",
            body: [
              "Topic: Regular exercise brings many important benefits to modern life.",
              "Suggested ideas: Physical health · Stress relief · Social connection · (Your own idea)",
              "Follow-up questions:",
              "1. How can busy office workers stay active when they have little free time?",
              "2. Should schools focus more on daily physical activities for students? Why?",
              "3. Do fitness apps genuinely help people exercise regularly, or only for a short time?",
            ],
          },
        },
      ),
    ],
  },
];
