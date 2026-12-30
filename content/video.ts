export type VideoLevel = "A2" | "B1" | "B2";

export type VideoCue = {
  /** Giây bắt đầu khớp với video gốc. */
  start: number;
  /** Giây kết thúc khớp với video gốc. */
  end: number;
  en: string;
  vi: string;
};

export type VideoLesson = {
  slug: string;
  voaId: string;
  title: string;
  englishTitle: string;
  series: string;
  level: VideoLevel;
  durationSec: number;
  summary: string;
  source: string;
  sourceUrl: string;
  license: string;
  publishedAt: string;
  cues: VideoCue[];
};

const VOA_SOURCE = "VOA Learning English (Voice of America)";
const VOA_URL = "https://learningenglish.voanews.com";
const VOA_LICENSE = "Phạm vi công cộng (Public Domain — tác phẩm Chính phủ Hoa Kỳ, 17 U.S.C. § 105)";

export const VIDEOS: VideoLesson[] = [
  {
    slug: "huong-dan-chi-duong",
    voaId: "QI_aKxyAhmo",
    title: "Luyện phát âm câu hỏi đường thông dụng",
    englishTitle: "How to Pronounce: Using What You Have Learned, Part 1",
    series: "How to Pronounce",
    level: "A2",
    durationSec: 115,
    summary: "John Russell hướng dẫn luyện nói, ghi âm và tự so sánh trọng âm, nguyên âm, phụ âm qua các câu hỏi đường quen thuộc.",
    source: VOA_SOURCE,
    sourceUrl: VOA_URL,
    license: VOA_LICENSE,
    publishedAt: "2024-07-14",
    cues: [
      { start: 3.24, end: 3.97, en: "Hello.", vi: "Xin chào." },
      { start: 3.97, end: 5.54, en: "I'm John Russell.", vi: "Tôi là John Russell." },
      { start: 5.54, end: 11.61, en: "Let's continue our exploration of common words, phrases and questions in American English.", vi: "Hãy tiếp tục khám phá những từ, cụm từ và câu hỏi thông dụng trong tiếng Anh Mỹ." },
      { start: 12.38, end: 16.58, en: "In recent lessons, we have been exploring how to give directions.", vi: "Trong những bài gần đây, chúng ta đã tìm hiểu cách chỉ đường." },
      { start: 17.62, end: 20.62, en: "We have learned how to ask about different locations,", vi: "Chúng ta đã học cách hỏi về các địa điểm khác nhau," },
      { start: 21.02, end: 27.89, en: "how to tell people to turn, and how to tell people to continue in the same direction.", vi: "cách bảo người khác rẽ, và cách bảo họ đi tiếp cùng một hướng." },
      { start: 27.99, end: 34.37, en: "If you haven't watched those lessons, you might want to start with them first.", vi: "Nếu bạn chưa xem những bài đó, có lẽ bạn nên bắt đầu với chúng trước." },
      { start: 34.37, end: 37.6, en: "Today, we will practice using what we have learned.", vi: "Hôm nay, chúng ta sẽ luyện tập sử dụng những gì đã học." },
      { start: 38.3, end: 42.94, en: "You will need a cell phone or computer to record yourself speaking.", vi: "Bạn sẽ cần điện thoại hoặc máy tính để ghi âm giọng nói của mình." },
      { start: 43.61, end: 47.45, en: "That way you can compare your speaking to mine.", vi: "Nhờ vậy bạn có thể so sánh cách nói của mình với tôi." },
      { start: 48.72, end: 50.32, en: "Let's start.", vi: "Hãy bắt đầu nào." },
      { start: 50.55, end: 54.09, en: "I would like you to read the text that you see out loud.", vi: "Tôi muốn bạn đọc to đoạn chữ mà bạn nhìn thấy." },
      { start: 54.72, end: 57.56, en: "Record yourself, then listen to me.", vi: "Hãy tự ghi âm, rồi nghe tôi đọc." },
      { start: 57.72, end: 71.24, en: "Say the text.", vi: "Hãy đọc đoạn chữ này." },
      { start: 73.64, end: 74.54, en: "Excuse me.", vi: "Xin lỗi cho tôi hỏi." },
      { start: 74.54, end: 77.54, en: "Do you speak English?", vi: "Bạn có nói tiếng Anh không?" },
      { start: 78.68, end: 82.05, en: "Where is the train station?", vi: "Nhà ga tàu hỏa ở đâu vậy?" },
      { start: 82.55, end: 85.09, en: "Could you repeat that, please?", vi: "Bạn có thể nhắc lại câu đó giúp tôi không?" },
      { start: 85.09, end: 86.59, en: "Thank you.", vi: "Cảm ơn bạn." },
      { start: 87.49, end: 92.06, en: "When you compare your recording to my speaking, what differences do you notice?", vi: "Khi bạn so bản ghi âm của mình với giọng tôi, bạn nhận ra những điểm khác biệt nào?" },
      { start: 92.69, end: 94.93, en: "Do you stress words in the way that I do?", vi: "Bạn có nhấn trọng âm vào các từ giống cách tôi nhấn không?" },
      { start: 95.5, end: 101.37, en: "Do your vowel and consonant sounds match my vowel and consonant sounds?", vi: "Các âm nguyên âm và phụ âm của bạn có khớp với âm của tôi không?" },
      { start: 101.37, end: 105.21, en: "This activity can be difficult, but it is well worth it.", vi: "Hoạt động này có thể hơi khó, nhưng rất đáng làm." },
      { start: 105.71, end: 110.48, en: "It allows you to understand what you need to work on to improve your speaking.", vi: "Nó giúp bạn hiểu rõ mình cần luyện thêm chỗ nào để nói tốt hơn." },
      { start: 111.81, end: 113.15, en: "That's all for today.", vi: "Hôm nay đến đây là hết." },
      { start: 113.15, end: 114.25, en: "Keep up the good work.", vi: "Hãy giữ vững phong độ nhé." },
    ],
  },
  {
    slug: "poison-the-well",
    voaId: "TEfLTDq9Td8",
    title: "Thành ngữ trong 1 phút: To Poison the Well",
    englishTitle: "English in a Minute: To Poison the Well",
    series: "English in a Minute",
    level: "B1",
    durationSec: 60,
    summary: "Hiểu nghĩa và cách dùng thành ngữ “to poison the well” (nói xấu gây ác cảm từ trước) qua một đoạn hội thoại vui dài 1 phút.",
    source: VOA_SOURCE,
    sourceUrl: VOA_URL,
    license: VOA_LICENSE,
    publishedAt: "2023-09-04",
    cues: [
      { start: 0.0, end: 12.36, en: "Welcome to English in a Minute! Some people get their drinking water from a well, so adding", vi: "Chào mừng đến với English in a Minute! Một số người lấy nước uống từ giếng, nên việc bỏ" },
      { start: 12.36, end: 19.98, en: "poison to it would be a terrible thing to do. But what does the idiom 'to poison the well' mean?", vi: "thuốc độc vào giếng sẽ là chuyện rất tệ. Vậy thành ngữ 'to poison the well' nghĩa là gì?" },
      { start: 20.64, end: 28.44, en: "My old roommate opened a new restaurant, Pat's Perfect Pizza Palace. Oh my gosh, I'm having my", vi: "Bạn cùng phòng cũ của mình mới mở nhà hàng, Pat's Perfect Pizza Palace. Trời ơi, mình sắp tổ chức" },
      { start: 28.44, end: 35.76, en: "birthday party there! Bad idea. Pat was an awful roommate, so I'm sure his restaurant", vi: "tiệc sinh nhật ở đó đấy! Ý tồi đấy. Pat từng là người bạn cùng phòng rất tệ, nên chắc nhà hàng của anh ta" },
      { start: 35.76, end: 43.8, en: "will be awful too. Dan, don't poison the well! It's my birthday! If you poison the", vi: "cũng tệ y như vậy thôi. Dan, đừng nói xấu làm mất hứng chứ! Sinh nhật mình đấy! Nếu bạn 'poison the" },
      { start: 43.8, end: 49.92, en: "well, you try to negatively influence how someone feels about something or someone.", vi: "well', tức là bạn cố tác động tiêu cực đến cảm nhận của ai đó về một việc hay một người." },
      { start: 51.0, end: 58.12, en: "It often involves trying to damage someone's reputation. And that's English in a Minute!", vi: "Cách nói này thường gắn với việc cố làm xấu danh tiếng của ai đó. Và đó là English in a Minute!" },
    ],
  },
  {
    slug: "ngu-phap-tap-the-duc-1",
    voaId: "ZvlUcroUMPo",
    title: "Ngữ pháp khi nói về tập thể dục (Phần 1)",
    englishTitle: "Everyday Grammar TV: Grammar for Exercise, Part 1",
    series: "Everyday Grammar TV",
    level: "B1",
    durationSec: 121,
    summary: "Cách dùng cụm động từ (work out, warm up, pass out) và danh động từ thêm -ing (walking, jogging, lifting) khi trò chuyện về rèn luyện sức khỏe.",
    source: VOA_SOURCE,
    sourceUrl: VOA_URL,
    license: VOA_LICENSE,
    publishedAt: "2023-08-22",
    cues: [
      { start: 8.4, end: 15.9, en: "Hi John! Why are you all sweaty? I'm training for a half-marathon, Faith. I warm up by jogging and", vi: "Chào John! Sao anh đổ nhiều mồ hôi thế? Mình đang tập cho giải bán marathon, Faith ạ. Mình khởi động bằng cách chạy chậm rồi" },
      { start: 15.9, end: 21.72, en: "then I start running. How do you work out, Faith? Well, I hate running. For my", vi: "mới bắt đầu chạy nhanh. Còn Faith tập thể dục thế nào? Thật ra mình ghét chạy bộ lắm. Để" },
      { start: 21.72, end: 26.58, en: "warm-ups, I love walking on the treadmill, and then I switch to lifting weights.", vi: "khởi động, mình thích đi bộ trên máy chạy, rồi chuyển sang nâng tạ." },
      { start: 27.48, end: 35.52, en: "Hey, we are using a lot of interesting grammar to talk about our workouts! We used phrasal verbs like", vi: "Này, chúng ta đang dùng rất nhiều điểm ngữ pháp thú vị để nói về buổi tập đấy! Chúng ta đã dùng các cụm động từ như" },
      { start: 35.52, end: 42.54, en: "work out and warm up to describe our actions. We can make phrasal verbs by using a base verb", vi: "'work out' (tập luyện) và 'warm up' (khởi động) để tả hoạt động. Ta tạo cụm động từ bằng cách ghép động từ gốc" },
      { start: 42.54, end: 51.3, en: "plus a preposition to create a phrasal verb. We also use gerunds to talk about exercise. Gerunds", vi: "với một giới từ. Chúng ta cũng dùng danh động từ (V-ing) khi nói về tập thể dục. Danh động từ" },
      { start: 51.3, end: 60.48, en: "work like nouns in sentences, but are formed by placing the -ing ending on verbs: base verb plus -ing.", vi: "đóng vai trò như danh từ trong câu, nhưng được tạo bằng cách thêm đuôi -ing vào động từ gốc." },
      { start: 61.68, end: 70.08, en: "Walking, jogging, running, lifting are all common exercises. So John, would you like to try", vi: "Đi bộ, chạy chậm, chạy bộ, nâng tạ đều là những bài tập phổ biến. Vậy John, có khi nào anh muốn thử" },
      { start: 70.08, end: 77.94, en: "lifting sometime? Only if you try jogging. I would probably pass out, John, but thanks for the invite.", vi: "nâng tạ không? Chỉ khi bạn chịu thử chạy chậm thôi. Chắc mình ngất xỉu mất, John ạ, nhưng cảm ơn lời mời nhé." },
      { start: 79.14, end: 85.26, en: "Let's end with a quiz. In the last sentence I said, can you identify the phrasal verb?", vi: "Hãy kết thúc bằng một câu đố nhỏ. Trong câu cuối tôi vừa nói, bạn có nhận ra cụm động từ là gì không?" },
      { start: 94.98, end: 98.7, en: "I would probably pass out, John, but thanks for the invite.", vi: "Chắc mình ngất xỉu mất, John ạ, nhưng cảm ơn lời mời nhé." },
      { start: 103.86, end: 112.5, en: "That's right! Faith used the phrasal verb 'pass out'. And that's Everyday Grammar TV.", vi: "Đúng rồi! Faith đã dùng cụm động từ 'pass out' (ngất đi). Và đó là Everyday Grammar TV." },
    ],
  },
  {
    slug: "ngu-phap-tap-the-duc-2",
    voaId: "DnI-3MBt_sE",
    title: "Từ vựng tập gym và rèn thể lực (Phần 2)",
    englishTitle: "Everyday Grammar TV: Grammar for Exercise, Part 2",
    series: "Everyday Grammar TV",
    level: "B2",
    durationSec: 121,
    summary: "Học các từ và cụm từ tự nhiên khi nói về tập tạ: in shape, engage (muscles), set và rep qua hội thoại của Faith và John.",
    source: VOA_SOURCE,
    sourceUrl: VOA_URL,
    license: VOA_LICENSE,
    publishedAt: "2023-08-29",
    cues: [
      { start: 8.22, end: 16.62, en: "Hey John, do you know where the gun show is? Hmm, I don't know, where is it? It's over", vi: "Này John, anh có biết 'triển lãm súng' ở đâu không? Ừm, mình không biết, ở đâu thế? Ở đằng" },
      { start: 16.62, end: 24.66, en: "there. No wait, it's over here! Ah, those are a different kind of gun, Faith. Those are your muscles.", vi: "kia kìa. À khoan, ở ngay đây này! À, đó là kiểu 'súng' khác rồi Faith ơi. Đó là cơ bắp của bạn mà." },
      { start: 24.66, end: 32.28, en: "I see your progress! What have you been doing to keep in shape? I've been lifting weights. I like", vi: "Mình thấy bạn tiến bộ rõ đấy! Bạn đã tập gì để giữ dáng vậy? Mình tập nâng tạ. Mình thích" },
      { start: 32.28, end: 40.02, en: "to engage different muscle groups every day. I do three to four sets of eight to twelve reps of an exercise.", vi: "vận dụng nhiều nhóm cơ khác nhau mỗi ngày. Mình tập 3 đến 4 hiệp, mỗi hiệp 8 đến 12 lần cho một động tác." },
      { start: 40.86, end: 48.78, en: "I like to squat for my legs, do tricep dips and bicep curls for my arms, and overhead press for", vi: "Mình thích squat cho chân, tập tay sau và cuốn tạ tay trước cho cánh tay, rồi đẩy tạ qua đầu cho" },
      { start: 48.78, end: 55.32, en: "my shoulders. You used several new vocabulary words to describe your workout. You used the", vi: "phần vai. Bạn đã dùng khá nhiều từ vựng mới để mô tả buổi tập đấy. Bạn đã dùng cụm" },
      { start: 55.32, end: 61.86, en: "phrase 'in shape'. If someone is in shape, they are physically strong and fit. People who are", vi: "'in shape'. Nếu ai đó 'in shape', nghĩa là họ khỏe mạnh và cân đối. Những người" },
      { start: 61.86, end: 70.44, en: "in shape likely exercise regularly and eat well. I also used the verb 'engage'. Engage means to involve.", vi: "giữ được vóc dáng khỏe mạnh thường tập đều đặn và ăn uống tốt. Mình cũng dùng động từ 'engage', nghĩa là huy động hay tham gia vào." },
      { start: 70.44, end: 78.18, en: "When you engage your muscles, you are using them. Lastly, you used nouns like 'set' and 'rep'", vi: "Khi bạn 'engage your muscles', tức là bạn đang siết và vận dụng nhóm cơ đó. Cuối cùng, bạn dùng danh từ 'set' và 'rep'" },
      { start: 78.18, end: 85.98, en: "to describe and differentiate between groups of exercises. A rep is a shortened form of repetition.", vi: "để mô tả và phân biệt các nhóm động tác. 'Rep' là dạng viết ngắn của 'repetition' (số lần lặp)." },
      { start: 86.52, end: 94.02, en: "A rep is the number of times you do the movement of an exercise. A set is a group of reps.", vi: "Một 'rep' là số lần bạn thực hiện động tác của một bài tập. Một 'set' là một hiệp gồm nhiều 'rep'." },
      { start: 94.98, end: 102.84, en: "I do fewer reps if the exercise involves heavier weights, or more reps if the weight is lighter.", vi: "Mình tập ít lần lặp hơn nếu dùng tạ nặng, hoặc nhiều lần lặp hơn nếu tạ nhẹ hơn." },
      { start: 103.62, end: 110.46, en: "After each set, I normally rest for a minute or two. And that's Everyday Grammar TV.", vi: "Sau mỗi hiệp, mình thường nghỉ một hoặc hai phút. Và đó là Everyday Grammar TV." },
    ],
  },
];

export function findVideo(slug: string): VideoLesson | undefined {
  return VIDEOS.find((v) => v.slug === slug);
}

/** Tìm chỉ số câu phụ đề ứng với giây hiện tại `timeSec` (hoặc -1 nếu đang ngoài mọi câu). */
export function findCueAt(cues: VideoCue[], timeSec: number): number {
  for (let i = 0; i < cues.length; i++) {
    const isLast = i === cues.length - 1;
    if (timeSec >= cues[i].start && (isLast ? timeSec <= cues[i].end : timeSec < cues[i].end)) return i;
  }
  return -1;
}
