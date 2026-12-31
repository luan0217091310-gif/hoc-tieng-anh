import type { Line, Voice } from "./types.ts";

/* ==========================================================================
 * 1. NỐI ÂM, NUỐT ÂM VÀ ĐỌC LƯỚT (30 cụm, chia 4 nhóm)
 * ========================================================================== */

export type LinkingGroupId = "noi-phu-nguyen" | "nuot-am" | "dong-hoa" | "rut-gon";

export const LINKING_GROUP_LABELS: Record<LinkingGroupId, string> = {
  "noi-phu-nguyen": "Nối phụ âm + nguyên âm",
  "nuot-am": "Nuốt âm cuối",
  "dong-hoa": "Đồng hóa và âm nối",
  "rut-gon": "Đọc lướt và rút gọn",
};

export const LINKING_GROUP_GUIDE: Record<LinkingGroupId, string> = {
  "noi-phu-nguyen": "Phụ âm cuối của từ trước trượt sang nối với nguyên âm đầu của từ sau, nghe như hai từ dính thành một nhịp.",
  "nuot-am": "Khi /t/ hoặc /d/ đứng cuối một từ và theo sau là một phụ âm khác, người bản xứ thường giữ hơi lại chứ không bật rõ ra.",
  "dong-hoa": "Hai âm chạm nhau biến đổi thành âm dễ đọc hơn (như /d/ + /j/ thành /dʒ/), hoặc thêm âm lướt /w/, /j/ giữa hai nguyên âm.",
  "rut-gon": "Các từ chức năng như to, of, you thường đọc ngắn và yếu đi khi nói ở tốc độ bình thường.",
};

export type LinkingItem = {
  id: string;
  group: LinkingGroupId;
  phrase: string;
  /** Các từ tách rời để Kokoro đọc từng tiếng rõ ràng cho bản chậm. */
  slowWords: string[];
  /** Đánh dấu chỗ nối (‿) hoặc âm bị nuốt/biến đổi trong cụm. */
  marked: string;
  ipaSlow: string;
  ipaNatural: string;
  meaningVi: string;
  tipVi: string;
  /** Câu đầy đủ chứa cụm này để luyện nghe và chép lại (không gửi xuống trình duyệt trước khi nộp). */
  dictation: string;
  dictationMarked: string;
  dictationVi: string;
  contextVi: string;
  voice?: Voice;
};

export const LINKING_ITEMS: LinkingItem[] = [
  // ---------- Nhóm 1: Nối phụ âm + nguyên âm (9 cụm) ----------
  {
    id: "noi-pick-it-up",
    group: "noi-phu-nguyen",
    phrase: "pick it up",
    slowWords: ["pick", "it", "up"],
    marked: "pick‿it‿up",
    ipaSlow: "/pɪk/ /ɪt/ /ʌp/",
    ipaNatural: "/ˈpɪkɪtʌp/",
    meaningVi: "nhặt nó lên",
    tipVi: "Âm /k/ nối sang 'it' thành 'ki', còn /t/ giữa hai nguyên âm đọc nhẹ thành âm vỗ lưỡi rồi nối sang 'up'.",
    dictation: "Could you pick it up from the floor?",
    dictationMarked: "Could‿you pick‿it‿up from the floor?",
    dictationVi: "Bạn nhặt nó từ dưới sàn lên giúp mình được không?",
    contextVi: "Câu nhờ nhặt đồ giúp",
  },
  {
    id: "noi-check-it-out",
    group: "noi-phu-nguyen",
    phrase: "check it out",
    slowWords: ["check", "it", "out"],
    marked: "check‿it‿out",
    ipaSlow: "/tʃek/ /ɪt/ /aʊt/",
    ipaNatural: "/ˈtʃekɪtaʊt/",
    meaningVi: "xem thử đi, kiểm tra đi",
    tipVi: "Đừng ngắt thành ba tiếng rời. Kéo /k/ sang 'it' và nối /t/ sang 'out' trên một hơi liền.",
    dictation: "Let us check it out after lunch.",
    dictationMarked: "Let‿us check‿it‿out after lunch.",
    dictationVi: "Để chúng ta xem thử sau bữa trưa nhé.",
    contextVi: "Rủ đồng nghiệp xem thử một món mới",
  },
  {
    id: "noi-turn-it-off",
    group: "noi-phu-nguyen",
    phrase: "turn it off",
    slowWords: ["turn", "it", "off"],
    marked: "turn‿it‿off",
    ipaSlow: "/tɜːrn/ /ɪt/ /ɔːf/",
    ipaNatural: "/ˈtɜːrnɪtɔːf/",
    meaningVi: "tắt nó đi",
    tipVi: "Âm /n/ của 'turn' dính vào 'it' nghe như 'nɪt', rồi /t/ trượt sang 'off'.",
    dictation: "Please turn it off before you leave.",
    dictationMarked: "Please turn‿it‿off before you leave.",
    dictationVi: "Nhớ tắt nó đi trước khi bạn rời khỏi đây nhé.",
    contextVi: "Nhắc tắt thiết bị trước khi về",
  },
  {
    id: "noi-look-at-it",
    group: "noi-phu-nguyen",
    phrase: "look at it",
    slowWords: ["look", "at", "it"],
    marked: "look‿at‿it",
    ipaSlow: "/lʊk/ /æt/ /ɪt/",
    ipaNatural: "/ˈlʊkətɪt/",
    meaningVi: "nhìn vào nó",
    tipVi: "Từ 'at' đọc lướt thành /ət/, còn /k/ của 'look' nối sang /ə/ tạo thành một chuỗi rất gọn.",
    dictation: "Take a minute to look at it carefully.",
    dictationMarked: "Take‿a minute to look‿at‿it carefully.",
    dictationVi: "Hãy dành một phút nhìn vào nó thật kỹ.",
    contextVi: "Khuyên ai đó xem kỹ tài liệu",
  },
  {
    id: "noi-not-at-all",
    group: "noi-phu-nguyen",
    phrase: "not at all",
    slowWords: ["not", "at", "all"],
    marked: "not‿at‿all",
    ipaSlow: "/nɑːt/ /æt/ /ɔːl/",
    ipaNatural: "/ˌnɑːtəˈtɔːl/",
    meaningVi: "không có gì đâu, hoàn toàn không",
    tipVi: "Ba từ nối liền một mạch; âm /t/ đầu nối sang 'at' nhẹ, âm /t/ sau nối sang 'all' nghe gần như 'na-tơ-tôl'.",
    dictation: "Thank you so much. Not at all.",
    dictationMarked: "Thank you so much. Not‿at‿all.",
    dictationVi: "Cảm ơn bạn rất nhiều. Không có gì đâu.",
    contextVi: "Đáp lại lời cảm ơn một cách lịch sự",
  },
  {
    id: "noi-come-in",
    group: "noi-phu-nguyen",
    phrase: "come in",
    slowWords: ["come", "in"],
    marked: "come‿in",
    ipaSlow: "/kʌm/ /ɪn/",
    ipaNatural: "/kʌˈmɪn/",
    meaningVi: "mời vào",
    tipVi: "Âm /m/ cuối 'come' trượt thẳng sang 'in', nghe liền như 'căm-min'.",
    dictation: "Please come in and have a seat.",
    dictationMarked: "Please come‿in and have‿a seat.",
    dictationVi: "Mời bạn vào trong và ngồi xuống nhé.",
    contextVi: "Mời khách bước vào phòng",
  },
  {
    id: "noi-wake-up",
    group: "noi-phu-nguyen",
    phrase: "wake up",
    slowWords: ["wake", "up"],
    marked: "wake‿up",
    ipaSlow: "/weɪk/ /ʌp/",
    ipaNatural: "/weɪˈkʌp/",
    meaningVi: "thức dậy",
    tipVi: "Âm /k/ của 'wake' nối luôn vào nguyên âm /ʌ/ của 'up', đọc liền như một từ hai âm tiết.",
    dictation: "I usually wake up around six.",
    dictationMarked: "I usually wake‿up‿around six.",
    dictationVi: "Mình thường thức dậy vào khoảng sáu giờ.",
    contextVi: "Kể về thói quen buổi sáng",
  },
  {
    id: "noi-find-out",
    group: "noi-phu-nguyen",
    phrase: "find out",
    slowWords: ["find", "out"],
    marked: "find‿out",
    ipaSlow: "/faɪnd/ /aʊt/",
    ipaNatural: "/faɪnˈdaʊt/",
    meaningVi: "tìm ra, phát hiện ra",
    tipVi: "Âm /d/ cuối 'find' bật nhẹ sang 'out' nghe như 'fain-đao(t)'.",
    dictation: "We need to find out who called.",
    dictationMarked: "We need to find‿out who called.",
    dictationVi: "Chúng ta cần tìm xem ai đã gọi điện.",
    contextVi: "Trao đổi ở văn phòng về cuộc gọi nhỡ",
  },
  {
    id: "noi-an-apple",
    group: "noi-phu-nguyen",
    phrase: "an apple",
    slowWords: ["an", "apple"],
    marked: "an‿apple",
    ipaSlow: "/æn/ /ˈæpəl/",
    ipaNatural: "/əˈnæpəl/",
    meaningVi: "một quả táo",
    tipVi: "Mạo từ 'an' đọc nhẹ thành /ən/, rồi /n/ nối thẳng sang 'apple' nghe như 'ơ-náp-pồ'.",
    dictation: "She eats an apple every morning.",
    dictationMarked: "She eats‿an‿apple every morning.",
    dictationVi: "Cô ấy ăn một quả táo vào mỗi buổi sáng.",
    contextVi: "Nói về bữa sáng hằng ngày",
  },

  // ---------- Nhóm 2: Nuốt âm cuối (8 cụm) ----------
  {
    id: "nuot-next-day",
    group: "nuot-am",
    phrase: "next day",
    slowWords: ["next", "day"],
    marked: "nex(t) day",
    ipaSlow: "/nekst/ /deɪ/",
    ipaNatural: "/neks deɪ/",
    meaningVi: "ngày hôm sau",
    tipVi: "Âm /t/ nằm kẹt giữa /s/ và /d/ nên bị lược đi để chuyển sang 'day' cho mượt.",
    dictation: "The package arrived the next day.",
    dictationMarked: "The package arrived the nex(t) day.",
    dictationVi: "Gói hàng đã tới vào ngày hôm sau.",
    contextVi: "Kể về đơn hàng giao nhanh",
  },
  {
    id: "nuot-last-time",
    group: "nuot-am",
    phrase: "last time",
    slowWords: ["last", "time"],
    marked: "las(t) time",
    ipaSlow: "/læst/ /taɪm/",
    ipaNatural: "/læs taɪm/",
    meaningVi: "lần trước",
    tipVi: "Hai âm /t/ đứng sát nhau ('last' và 'time') gộp thành một lần bật /t/ ở đầu từ 'time'.",
    dictation: "I met her the last time I visited Tokyo.",
    dictationMarked: "I met her the las(t) time I visited Tokyo.",
    dictationVi: "Mình gặp cô ấy lần trước khi ghé thăm Tokyo.",
    contextVi: "Nhắc lại lần gặp cũ",
  },
  {
    id: "nuot-best-friend",
    group: "nuot-am",
    phrase: "best friend",
    slowWords: ["best", "friend"],
    marked: "bes(t) friend",
    ipaSlow: "/best/ /frend/",
    ipaNatural: "/bes frend/",
    meaningVi: "bạn thân nhất",
    tipVi: "Âm /t/ nằm giữa /s/ và /f/ thường được bỏ qua khi nói trôi chảy, chỉ giữ /s/ rồi sang 'friend'.",
    dictation: "She is my best friend from college.",
    dictationMarked: "She is my bes(t) friend from college.",
    dictationVi: "Cô ấy là bạn thân nhất của mình từ thời đại học.",
    contextVi: "Giới thiệu người bạn thân",
  },
  {
    id: "nuot-must-be",
    group: "nuot-am",
    phrase: "must be",
    slowWords: ["must", "be"],
    marked: "mus(t) be",
    ipaSlow: "/mʌst/ /biː/",
    ipaNatural: "/mʌs biː/",
    meaningVi: "chắc hẳn là",
    tipVi: "Âm /t/ trước /b/ không bật hơi mạnh mà lướt luôn sang 'be', nghe gần như 'mớt-bi'.",
    dictation: "You must be tired after that long trip.",
    dictationMarked: "You mus(t) be tired after that long trip.",
    dictationVi: "Bạn chắc hẳn rất mệt sau chuyến đi dài đó.",
    contextVi: "Hỏi thăm người vừa đi xa về",
  },
  {
    id: "nuot-good-morning",
    group: "nuot-am",
    phrase: "good morning",
    slowWords: ["good", "morning"],
    marked: "goo(d) morning",
    ipaSlow: "/ɡʊd/ /ˈmɔːrnɪŋ/",
    ipaNatural: "/ɡʊ ˈmɔːrnɪŋ/",
    meaningVi: "chào buổi sáng",
    tipVi: "Đầu lưỡi chỉ chạm nhẹ vị trí /d/ rồi khép môi luôn cho /m/, nên không nghe tiếng bật /d/ rõ ràng.",
    dictation: "Good morning, how can I help you?",
    dictationMarked: "Goo(d) morning, how can I help you?",
    dictationVi: "Chào buổi sáng, tôi có thể giúp gì cho bạn?",
    contextVi: "Lời chào đầu ngày ở quầy lễ tân",
  },
  {
    id: "nuot-old-man",
    group: "nuot-am",
    phrase: "old man",
    slowWords: ["old", "man"],
    marked: "ol(d) man",
    ipaSlow: "/oʊld/ /mæn/",
    ipaNatural: "/oʊl mæn/",
    meaningVi: "ông lão",
    tipVi: "Âm /d/ kẹt giữa /l/ và /m/ thường được nuốt nhẹ để hai từ nối với nhau tự nhiên.",
    dictation: "An old man sat near the window.",
    dictationMarked: "An‿ol(d) man sat near the window.",
    dictationVi: "Một ông cụ ngồi gần cửa sổ.",
    contextVi: "Tả cảnh trong quán cà phê",
  },
  {
    id: "nuot-just-now",
    group: "nuot-am",
    phrase: "just now",
    slowWords: ["just", "now"],
    marked: "jus(t) now",
    ipaSlow: "/dʒʌst/ /naʊ/",
    ipaNatural: "/dʒʌs naʊ/",
    meaningVi: "vừa mới lúc nãy",
    tipVi: "Giống 'next day', âm /t/ giữa /s/ và /n/ được bỏ bớt để khỏi vấp lưỡi.",
    dictation: "The last bus left just now.",
    dictationMarked: "The las(t) bus left jus(t) now.",
    dictationVi: "Chuyến xe buýt cuối vừa mới chạy lúc nãy.",
    contextVi: "Thông báo ở trạm xe buýt",
  },
  {
    id: "nuot-cold-weather",
    group: "nuot-am",
    phrase: "cold weather",
    slowWords: ["cold", "weather"],
    marked: "col(d) weather",
    ipaSlow: "/koʊld/ /ˈweðər/",
    ipaNatural: "/koʊl ˈweðər/",
    meaningVi: "thời tiết lạnh",
    tipVi: "Âm /d/ sau /l/ gặp /w/ được giữ kín lại, nghe trơn hơn hẳn so với bật 'cô-đờ we-đơ'.",
    dictation: "I like hot tea in cold weather.",
    dictationMarked: "I like hot tea in col(d) weather.",
    dictationVi: "Mình thích uống trà nóng vào trời lạnh.",
    contextVi: "Nói về sở thích đồ uống theo mùa",
  },

  // ---------- Nhóm 3: Đồng hóa & âm nối trượt (6 cụm) ----------
  {
    id: "dong-did-you",
    group: "dong-hoa",
    phrase: "did you see",
    slowWords: ["did", "you", "see"],
    marked: "did‿you see → /ˈdɪdʒu siː/",
    ipaSlow: "/dɪd/ /juː/ /siː/",
    ipaNatural: "/ˈdɪdʒu siː/",
    meaningVi: "bạn có thấy … không?",
    tipVi: "Âm /d/ gặp /j/ của 'you' biến thành âm /dʒ/ (giống chữ j trong 'job'), nghe như 'đi-giu xi'.",
    dictation: "Did you finish the weekly report?",
    dictationMarked: "Did‿you finish the weekly report?",
    dictationVi: "Bạn đã làm xong báo cáo tuần chưa?",
    contextVi: "Đồng nghiệp hỏi tiến độ báo cáo",
  },
  {
    id: "dong-would-you",
    group: "dong-hoa",
    phrase: "would you like",
    slowWords: ["would", "you", "like"],
    marked: "would‿you like → /ˈwʊdʒu laɪk/",
    ipaSlow: "/wʊd/ /juː/ /laɪk/",
    ipaNatural: "/ˈwʊdʒu laɪk/",
    meaningVi: "bạn có muốn … không?",
    tipVi: "Tương tự 'did you', /d/ + /j/ gộp thành /dʒ/ nên câu mời nghe rất mềm: 'wu-giu lai(k)'.",
    dictation: "Would you like some cold water?",
    dictationMarked: "Would‿you like some col(d) water?",
    dictationVi: "Bạn có muốn uống một chút nước mát không?",
    contextVi: "Mời khách uống nước",
  },
  {
    id: "dong-could-you",
    group: "dong-hoa",
    phrase: "could you help",
    slowWords: ["could", "you", "help"],
    marked: "could‿you help → /ˈkʊdʒu help/",
    ipaSlow: "/kʊd/ /juː/ /help/",
    ipaNatural: "/ˈkʊdʒu help/",
    meaningVi: "bạn có thể giúp … không?",
    tipVi: "Âm /d/ cuối 'could' nhập với /j/ thành /dʒ/, thường dùng mở đầu câu nhờ vả lịch sự.",
    dictation: "Could you send me the file today?",
    dictationMarked: "Could‿you send me the file today?",
    dictationVi: "Hôm nay bạn gửi cho mình tệp đó được không?",
    contextVi: "Nhờ đồng nghiệp gửi tài liệu",
  },
  {
    id: "dong-meet-you",
    group: "dong-hoa",
    phrase: "nice to meet you",
    slowWords: ["nice", "to", "meet", "you"],
    marked: "meet‿you → /miːtʃu/",
    ipaSlow: "/naɪs/ /tuː/ /miːt/ /juː/",
    ipaNatural: "/naɪs tə ˈmiːtʃu/",
    meaningVi: "rất vui được gặp bạn",
    tipVi: "Âm /t/ gặp /j/ của 'you' hóa thành /tʃ/ (âm ch), nên 'meet you' nghe thành 'mi-chu'.",
    dictation: "It is very nice to meet you.",
    dictationMarked: "It‿is very nice to meet‿you.",
    dictationVi: "Rất vui được gặp bạn.",
    contextVi: "Câu chào khi mới làm quen",
  },
  {
    id: "dong-go-away",
    group: "dong-hoa",
    phrase: "go away",
    slowWords: ["go", "away"],
    marked: "go‿(w)‿away",
    ipaSlow: "/ɡoʊ/ /əˈweɪ/",
    ipaNatural: "/ɡoʊwəˈweɪ/",
    meaningVi: "đi chỗ khác, tan biến đi",
    tipVi: "Từ 'go' kết thúc bằng môi tròn /oʊ/ gặp nguyên âm /ə/ sẽ tự sinh âm lướt /w/ nhẹ ở giữa.",
    dictation: "The dark clouds will go away soon.",
    dictationMarked: "The dark clouds will go‿(w)‿away soon.",
    dictationVi: "Mây đen sẽ sớm tan đi thôi.",
    contextVi: "Nhận xét về thời tiết sắp tạnh mưa",
  },
  {
    id: "dong-see-it",
    group: "dong-hoa",
    phrase: "see it",
    slowWords: ["see", "it"],
    marked: "see‿(y)‿it",
    ipaSlow: "/siː/ /ɪt/",
    ipaNatural: "/siːjɪt/",
    meaningVi: "nhìn thấy nó",
    tipVi: "Từ 'see' kết thúc bằng nguyên âm dẹt /iː/ gặp /ɪ/ sẽ có âm lướt /j/ nhẹ nối liền hai tiếng.",
    dictation: "Did you see it on the table?",
    dictationMarked: "Did‿you see‿(y)‿it‿on the table?",
    dictationVi: "Bạn có thấy nó ở trên bàn không?",
    contextVi: "Hỏi tìm món đồ để quên trên bàn",
  },

  // ---------- Nhóm 4: Đọc lướt & rút gọn tự nhiên (7 cụm) ----------
  {
    id: "rut-want-to",
    group: "rut-gon",
    phrase: "want to go",
    slowWords: ["want", "to", "go"],
    marked: "want‿to go → /ˈwɑːntə ɡoʊ/",
    ipaSlow: "/wɑːnt/ /tuː/ /ɡoʊ/",
    ipaNatural: "/ˈwɑːntə ɡoʊ/",
    meaningVi: "muốn đi",
    tipVi: "Khi đứng trong cụm có động từ theo sau, 'to' rút gọn thành /tə/ và dính ngay sau 'want'; khi nói thân mật nhanh hơn còn nghe như 'wanna go'.",
    dictation: "I want to leave early today.",
    dictationMarked: "I want‿to leave early today.",
    dictationVi: "Hôm nay mình muốn về sớm.",
    contextVi: "Nói với đồng nghiệp kế hoạch cuối ngày",
  },
  {
    id: "rut-going-to",
    group: "rut-gon",
    phrase: "going to start",
    slowWords: ["going", "to", "start"],
    marked: "going‿to start → /ˈɡoʊɪŋtə stɑːrt/",
    ipaSlow: "/ˈɡoʊɪŋ/ /tuː/ /stɑːrt/",
    ipaNatural: "/ˈɡoʊɪŋtə stɑːrt/",
    meaningVi: "sắp bắt đầu",
    tipVi: "Từ 'to' luôn đọc yếu thành /tə/ và nối liền với 'going'; trong hội thoại nhanh còn rút gọn thành 'gonna start'.",
    dictation: "We are going to start at nine.",
    dictationMarked: "We are going‿to start‿at nine.",
    dictationVi: "Chúng ta sẽ bắt đầu lúc chín giờ.",
    contextVi: "Thông báo giờ bắt đầu buổi họp",
  },
  {
    id: "rut-have-to",
    group: "rut-gon",
    phrase: "have to leave",
    slowWords: ["have", "to", "leave"],
    marked: "have‿to leave → /ˈhæftə liːv/",
    ipaSlow: "/hæv/ /tuː/ /liːv/",
    ipaNatural: "/ˈhæftə liːv/",
    meaningVi: "phải rời đi",
    tipVi: "Âm /v/ hữu thanh đứng trước /t/ vô thanh đổi thành /f/, và 'to' thành /tə/: nghe như 'háp-tơ liiv'.",
    dictation: "I have to finish this before five.",
    dictationMarked: "I have‿to finish this before five.",
    dictationVi: "Mình phải làm xong việc này trước năm giờ.",
    contextVi: "Nhắc về hạn chót công việc trong ngày",
  },
  {
    id: "rut-a-cup-of",
    group: "rut-gon",
    phrase: "a cup of tea",
    slowWords: ["a", "cup", "of", "tea"],
    marked: "a cup‿of tea → /ə ˈkʌpəv tiː/",
    ipaSlow: "/eɪ/ /kʌp/ /ʌv/ /tiː/",
    ipaNatural: "/ə ˈkʌpəv tiː/",
    meaningVi: "một tách trà",
    tipVi: "Cả 'a' lẫn 'of' đều đọc rất nhẹ thành /ə/ và /əv/; âm /p/ của 'cup' nối sang 'of' thành một cụm liền.",
    dictation: "She made a cup of green tea.",
    dictationMarked: "She made a cup‿of green tea.",
    dictationVi: "Cô ấy pha một tách trà xanh.",
    contextVi: "Kể việc nghỉ giải lao buổi chiều",
  },
  {
    id: "rut-kind-of",
    group: "rut-gon",
    phrase: "kind of nice",
    slowWords: ["kind", "of", "nice"],
    marked: "kind‿of nice → /ˈkaɪndəv naɪs/",
    ipaSlow: "/kaɪnd/ /ʌv/ /naɪs/",
    ipaNatural: "/ˈkaɪndəv naɪs/",
    meaningVi: "khá dễ chịu, khá hay",
    tipVi: "Âm /d/ nối thẳng vào /əv/ yếu; khi nói nhanh thường lướt rất nhẹ trước tính từ phía sau.",
    dictation: "This movie is kind of funny.",
    dictationMarked: "This movie is kind‿of funny.",
    dictationVi: "Bộ phim này cũng khá vui đấy.",
    contextVi: "Nhận xét ngắn sau khi xem phim",
  },
  {
    id: "rut-a-lot-of",
    group: "rut-gon",
    phrase: "a lot of work",
    slowWords: ["a", "lot", "of", "work"],
    marked: "a lot‿of work → /ə ˈlɑːtəv wɜːrk/",
    ipaSlow: "/eɪ/ /lɑːt/ /ʌv/ /wɜːrk/",
    ipaNatural: "/ə ˈlɑːtəv wɜːrk/",
    meaningVi: "rất nhiều việc",
    tipVi: "Âm /t/ giữa hai nguyên âm đọc nhẹ thành âm vỗ lưỡi và dính sang 'of' yếu: 'ơ la-đơv wơk'.",
    dictation: "We have a lot of work today.",
    dictationMarked: "We have‿a lot‿of work today.",
    dictationVi: "Hôm nay chúng ta có rất nhiều việc.",
    contextVi: "Chia sẻ lịch làm việc bận rộn",
  },
  {
    id: "rut-out-of",
    group: "rut-gon",
    phrase: "out of time",
    slowWords: ["out", "of", "time"],
    marked: "out‿of time → /ˈaʊtəv taɪm/",
    ipaSlow: "/aʊt/ /ʌv/ /taɪm/",
    ipaNatural: "/ˈaʊtəv taɪm/",
    meaningVi: "hết giờ rồi",
    tipVi: "Âm /t/ của 'out' vỗ nhẹ rồi nối sang 'of' yếu (/əv/), nghe mượt như 'ao-đơv taim'.",
    dictation: "We are almost out of time.",
    dictationMarked: "We are almost out‿of time.",
    dictationVi: "Chúng ta sắp hết giờ rồi.",
    contextVi: "Nhắc cả nhóm sắp hết thời gian họp",
  },
];

/* ==========================================================================
 * 2. TRỌNG ÂM TỪ (6 quy tắc ngắn, 60 từ đã đối chiếu CMU Pronouncing Dictionary)
 * ========================================================================== */

export type StressRuleId =
  | "danh-tinh-2"
  | "dong-tu-2"
  | "duoi-tion-ic"
  | "duoi-ty-gy-al"
  | "duoi-ee-eer"
  | "ghep-tien-to";

export type StressRule = {
  id: StressRuleId;
  title: string;
  ruleVi: string;
  examples: string[];
  noteVi: string;
};

export const WORD_STRESS_RULES: StressRule[] = [
  {
    id: "danh-tinh-2",
    title: "Danh từ & tính từ 2 âm tiết",
    ruleVi: "Phần lớn danh từ và tính từ có 2 âm tiết nhấn mạnh vào âm tiết đầu tiên.",
    examples: ["MAR-ket", "OF-fice", "HAP-py"],
    noteVi: "Một số ngoại lệ hay gặp: hotel, machine, police nhấn âm 2.",
  },
  {
    id: "dong-tu-2",
    title: "Động từ 2 âm tiết",
    ruleVi: "Nhiều động từ 2 âm tiết (nhất là từ có tiền tố be-, de-, re-, ex-, pre-) nhấn vào âm tiết thứ hai.",
    examples: ["be-GIN", "de-CIDE", "ex-PLAIN"],
    noteVi: "Động từ kết bằng -en, -er, -ow không nhấn như open, answer, follow thường nhấn âm 1.",
  },
  {
    id: "duoi-tion-ic",
    title: "Đuôi -tion, -sion, -ic",
    ruleVi: "Từ kết thúc bằng -tion, -sion hoặc -ic luôn nhấn vào âm tiết đứng ngay trước đuôi đó.",
    examples: ["de-CI-sion", "in-for-MA-tion", "e-LEC-tric"],
    noteVi: "Đây là một trong những quy tắc chắc chắn nhất, ít ngoại lệ nhất trong tiếng Anh.",
  },
  {
    id: "duoi-ty-gy-al",
    title: "Đuôi -ty, -phy, -gy, -al",
    ruleVi: "Từ có đuôi -ty, -phy, -gy, -al thường nhấn vào âm tiết thứ 3 tính từ cuối lên.",
    examples: ["QUAL-i-ty", "pho-TOG-ra-phy", "tech-NOL-o-gy"],
    noteVi: "Đếm ngược 1–2–3 từ âm cuối cùng là tìm ra ngay âm tiết được nhấn.",
  },
  {
    id: "duoi-ee-eer",
    title: "Đuôi -ee, -eer, -ese, -oo",
    ruleVi: "Từ kết thúc bằng -ee, -eer, -ese, -oo thường nhấn chính vào đuôi ở cuối từ.",
    examples: ["vol-un-TEER", "Vi-et-na-MESE", "bam-BOO"],
    noteVi: "Riêng 'employee' trong giọng Mỹ hay nhấn âm 2 (em-PLOY-ee) nên bài này không đưa vào nhóm đuôi -ee.",
  },
  {
    id: "ghep-tien-to",
    title: "Từ ghép danh từ & tiền tố",
    ruleVi: "Danh từ ghép (hai từ gộp lại) thường nhấn phần đầu; còn tiền tố un-, im-, dis-, inter- ít khi nhận trọng âm chính.",
    examples: ["AIR-port", "NOTE-book", "un-HAP-py"],
    noteVi: "Khi thêm tiền tố phủ định như un- hay im-, trọng âm chính vẫn nằm ở từ gốc.",
  },
];

export type WordStressItem = {
  id: string;
  word: string;
  syllables: string[];
  /** Vị trí 0-based của âm tiết nhận trọng âm chính, đối chiếu trực tiếp với CMUdict. */
  stressIndex: number;
  ipa: string;
  meaningVi: string;
  ruleId: StressRuleId;
  explainVi: string;
  voice?: Voice;
};

export const WORD_STRESS_ITEMS: WordStressItem[] = [
  // ---------- Quy tắc 1: Danh từ & tính từ 2 âm tiết (10 từ) ----------
  { id: "ws-market", word: "market", syllables: ["mar", "ket"], stressIndex: 0, ipa: "/ˈmɑːrkət/", meaningVi: "chợ, thị trường", ruleId: "danh-tinh-2", explainVi: "Danh từ 2 âm tiết, nhấn mạnh âm đầu MAR-ket, âm sau đọc lướt nhẹ." },
  { id: "ws-office", word: "office", syllables: ["of", "fice"], stressIndex: 0, ipa: "/ˈɔːfɪs/", meaningVi: "văn phòng", ruleId: "danh-tinh-2", explainVi: "Danh từ 2 âm tiết, nhấn âm 1 OF-fice." },
  { id: "ws-paper", word: "paper", syllables: ["pa", "per"], stressIndex: 0, ipa: "/ˈpeɪpər/", meaningVi: "giấy, bài báo", ruleId: "danh-tinh-2", explainVi: "Danh từ 2 âm tiết, nhấn âm đầu PA-per với nguyên âm đôi /eɪ/ rõ." },
  { id: "ws-doctor", word: "doctor", syllables: ["doc", "tor"], stressIndex: 0, ipa: "/ˈdɑːktər/", meaningVi: "bác sĩ", ruleId: "danh-tinh-2", explainVi: "Danh từ chỉ nghề 2 âm tiết, nhấn âm 1 DOC-tor, đuôi -tor đọc nhẹ /tər/." },
  { id: "ws-garden", word: "garden", syllables: ["gar", "den"], stressIndex: 0, ipa: "/ˈɡɑːrdən/", meaningVi: "khu vườn", ruleId: "danh-tinh-2", explainVi: "Danh từ 2 âm tiết, nhấn âm 1 GAR-den." },
  { id: "ws-problem", word: "problem", syllables: ["prob", "lem"], stressIndex: 0, ipa: "/ˈprɑːbləm/", meaningVi: "vấn đề", ruleId: "danh-tinh-2", explainVi: "Danh từ 2 âm tiết, nhấn mạnh âm đầu PROB-lem, âm sau /ləm/ ngắn." },
  { id: "ws-happy", word: "happy", syllables: ["hap", "py"], stressIndex: 0, ipa: "/ˈhæpi/", meaningVi: "vui vẻ", ruleId: "danh-tinh-2", explainVi: "Tính từ 2 âm tiết, nhấn âm 1 HAP-py." },
  { id: "ws-modern", word: "modern", syllables: ["mod", "ern"], stressIndex: 0, ipa: "/ˈmɑːdərn/", meaningVi: "hiện đại", ruleId: "danh-tinh-2", explainVi: "Tính từ 2 âm tiết, nhấn âm 1 MOD-ern." },
  { id: "ws-simple", word: "simple", syllables: ["sim", "ple"], stressIndex: 0, ipa: "/ˈsɪmpəl/", meaningVi: "đơn giản", ruleId: "danh-tinh-2", explainVi: "Tính từ 2 âm tiết, nhấn âm đầu SIM-ple." },
  { id: "ws-quiet", word: "quiet", syllables: ["qui", "et"], stressIndex: 0, ipa: "/ˈkwaɪət/", meaningVi: "yên tĩnh", ruleId: "danh-tinh-2", explainVi: "Tính từ 2 âm tiết, nhấn âm 1 QUI-et." },

  // ---------- Quy tắc 2: Động từ 2 âm tiết (10 từ) ----------
  { id: "ws-begin", word: "begin", syllables: ["be", "gin"], stressIndex: 1, ipa: "/bɪˈɡɪn/", meaningVi: "bắt đầu", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết có tiền tố be-, nhấn âm 2 be-GIN." },
  { id: "ws-decide", word: "decide", syllables: ["de", "cide"], stressIndex: 1, ipa: "/dɪˈsaɪd/", meaningVi: "quyết định", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, nhấn âm 2 de-CIDE." },
  { id: "ws-explain", word: "explain", syllables: ["ex", "plain"], stressIndex: 1, ipa: "/ɪkˈspleɪn/", meaningVi: "giải thích", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, nhấn âm 2 ex-PLAIN." },
  { id: "ws-forget", word: "forget", syllables: ["for", "get"], stressIndex: 1, ipa: "/fərˈɡet/", meaningVi: "quên", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, âm đầu đọc lướt /fər/, nhấn mạnh âm 2 for-GET." },
  { id: "ws-improve", word: "improve", syllables: ["im", "prove"], stressIndex: 1, ipa: "/ɪmˈpruːv/", meaningVi: "cải thiện", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, nhấn mạnh âm 2 im-PROVE." },
  { id: "ws-invite", word: "invite", syllables: ["in", "vite"], stressIndex: 1, ipa: "/ɪnˈvaɪt/", meaningVi: "mời", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, nhấn âm 2 in-VITE." },
  { id: "ws-prepare", word: "prepare", syllables: ["pre", "pare"], stressIndex: 1, ipa: "/prɪˈper/", meaningVi: "chuẩn bị", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết có tiền tố pre-, nhấn âm 2 pre-PARE." },
  { id: "ws-receive", word: "receive", syllables: ["re", "ceive"], stressIndex: 1, ipa: "/rɪˈsiːv/", meaningVi: "nhận được", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết có tiền tố re-, nhấn âm 2 re-CEIVE." },
  { id: "ws-relax", word: "relax", syllables: ["re", "lax"], stressIndex: 1, ipa: "/rɪˈlæks/", meaningVi: "thư giãn", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, nhấn âm 2 re-LAX." },
  { id: "ws-suggest", word: "suggest", syllables: ["sug", "gest"], stressIndex: 1, ipa: "/səˈdʒest/", meaningVi: "gợi ý, đề xuất", ruleId: "dong-tu-2", explainVi: "Động từ 2 âm tiết, âm đầu đọc nhẹ /sə/, nhấn âm 2 sug-GEST." },

  // ---------- Quy tắc 3: Đuôi -tion, -sion, -ic (10 từ) ----------
  { id: "ws-station", word: "station", syllables: ["sta", "tion"], stressIndex: 0, ipa: "/ˈsteɪʃən/", meaningVi: "nhà ga, trạm", ruleId: "duoi-tion-ic", explainVi: "Đuôi -tion kéo trọng âm về âm tiết ngay trước nó: STA-tion." },
  { id: "ws-decision", word: "decision", syllables: ["de", "ci", "sion"], stressIndex: 1, ipa: "/dɪˈsɪʒən/", meaningVi: "quyết định", ruleId: "duoi-tion-ic", explainVi: "Đuôi -sion nhấn ngay trước nó: de-CI-sion (âm 2)." },
  { id: "ws-attention", word: "attention", syllables: ["at", "ten", "tion"], stressIndex: 1, ipa: "/əˈtenʃən/", meaningVi: "sự chú ý", ruleId: "duoi-tion-ic", explainVi: "Đuôi -tion nhấn âm ngay trước nó: at-TEN-tion (âm 2)." },
  { id: "ws-education", word: "education", syllables: ["ed", "u", "ca", "tion"], stressIndex: 2, ipa: "/ˌedʒəˈkeɪʃən/", meaningVi: "giáo dục", ruleId: "duoi-tion-ic", explainVi: "Đuôi -tion nhấn ngay trước nó: ed-u-CA-tion (âm 3)." },
  { id: "ws-information", word: "information", syllables: ["in", "for", "ma", "tion"], stressIndex: 2, ipa: "/ˌɪnfərˈmeɪʃən/", meaningVi: "thông tin", ruleId: "duoi-tion-ic", explainVi: "Đuôi -tion nhấn âm 3: in-for-MA-tion." },
  { id: "ws-economic", word: "economic", syllables: ["ec", "o", "nom", "ic"], stressIndex: 2, ipa: "/ˌekəˈnɑːmɪk/", meaningVi: "thuộc về kinh tế", ruleId: "duoi-tion-ic", explainVi: "Đuôi -ic kéo trọng âm về âm đứng sát trước nó: ec-o-NOM-ic (âm 3)." },
  { id: "ws-electric", word: "electric", syllables: ["e", "lec", "tric"], stressIndex: 1, ipa: "/ɪˈlektrɪk/", meaningVi: "chạy bằng điện", ruleId: "duoi-tion-ic", explainVi: "Đuôi -ic nhấn âm đứng ngay trước nó: e-LEC-tric (âm 2)." },
  { id: "ws-specific", word: "specific", syllables: ["spe", "cif", "ic"], stressIndex: 1, ipa: "/spəˈsɪfɪk/", meaningVi: "cụ thể", ruleId: "duoi-tion-ic", explainVi: "Đuôi -ic nhấn âm 2: spe-CIF-ic." },
  { id: "ws-fantastic", word: "fantastic", syllables: ["fan", "tas", "tic"], stressIndex: 1, ipa: "/fænˈtæstɪk/", meaningVi: "tuyệt vời", ruleId: "duoi-tion-ic", explainVi: "Đuôi -ic nhấn ngay trước nó: fan-TAS-tic (âm 2)." },
  { id: "ws-automatic", word: "automatic", syllables: ["au", "to", "mat", "ic"], stressIndex: 2, ipa: "/ˌɔːtəˈmætɪk/", meaningVi: "tự động", ruleId: "duoi-tion-ic", explainVi: "Đuôi -ic nhấn âm 3: au-to-MAT-ic." },

  // ---------- Quy tắc 4: Đuôi -ty, -phy, -gy, -al (10 từ) ----------
  { id: "ws-quality", word: "quality", syllables: ["qual", "i", "ty"], stressIndex: 0, ipa: "/ˈkwɑːləti/", meaningVi: "chất lượng", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -ty đếm ngược 3 âm từ cuối: QUAL-i-ty (âm 1)." },
  { id: "ws-ability", word: "ability", syllables: ["a", "bil", "i", "ty"], stressIndex: 1, ipa: "/əˈbɪləti/", meaningVi: "khả năng", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -ty đếm ngược 3 âm từ cuối: a-BIL-i-ty (âm 2)." },
  { id: "ws-community", word: "community", syllables: ["com", "mu", "ni", "ty"], stressIndex: 1, ipa: "/kəˈmjuːnəti/", meaningVi: "cộng đồng", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -ty đếm ngược 3 âm: com-MU-ni-ty (âm 2)." },
  { id: "ws-photography", word: "photography", syllables: ["pho", "tog", "ra", "phy"], stressIndex: 1, ipa: "/fəˈtɑːɡrəfi/", meaningVi: "nhiếp ảnh", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -phy nhấn âm thứ 3 từ cuối lên: pho-TOG-ra-phy (âm 2), khác với PHO-to-graph." },
  { id: "ws-biology", word: "biology", syllables: ["bi", "ol", "o", "gy"], stressIndex: 1, ipa: "/baɪˈɑːlədʒi/", meaningVi: "sinh học", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -gy nhấn âm thứ 3 từ cuối lên: bi-OL-o-gy (âm 2)." },
  { id: "ws-technology", word: "technology", syllables: ["tech", "nol", "o", "gy"], stressIndex: 1, ipa: "/tekˈnɑːlədʒi/", meaningVi: "công nghệ", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -gy nhấn âm thứ 3 từ cuối lên: tech-NOL-o-gy (âm 2)." },
  { id: "ws-hospital", word: "hospital", syllables: ["hos", "pi", "tal"], stressIndex: 0, ipa: "/ˈhɑːspɪtəl/", meaningVi: "bệnh viện", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -al đếm ngược 3 âm: HOS-pi-tal (âm 1)." },
  { id: "ws-medical", word: "medical", syllables: ["med", "i", "cal"], stressIndex: 0, ipa: "/ˈmedɪkəl/", meaningVi: "thuộc y tế", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -al đếm ngược 3 âm: MED-i-cal (âm 1)." },
  { id: "ws-critical", word: "critical", syllables: ["crit", "i", "cal"], stressIndex: 0, ipa: "/ˈkrɪtɪkəl/", meaningVi: "then chốt, phê bình", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -al đếm ngược 3 âm: CRIT-i-cal (âm 1)." },
  { id: "ws-university", word: "university", syllables: ["u", "ni", "ver", "si", "ty"], stressIndex: 2, ipa: "/ˌjuːnəˈvɜːrsəti/", meaningVi: "trường đại học", ruleId: "duoi-ty-gy-al", explainVi: "Đuôi -ty đếm ngược 3 âm từ cuối: u-ni-VER-si-ty (âm 3)." },

  // ---------- Quy tắc 5: Đuôi -ee, -eer, -ese, -oo (10 từ) ----------
  { id: "ws-referee", word: "referee", syllables: ["ref", "er", "ee"], stressIndex: 2, ipa: "/ˌrefəˈriː/", meaningVi: "trọng tài", ruleId: "duoi-ee-eer", explainVi: "Đuôi -ee nhận trọng âm chính ở cuối: ref-er-EE (âm 3)." },
  { id: "ws-degree", word: "degree", syllables: ["de", "gree"], stressIndex: 1, ipa: "/dɪˈɡriː/", meaningVi: "bằng cấp, độ", ruleId: "duoi-ee-eer", explainVi: "Đuôi -ee nhận trọng âm chính: de-GREE (âm 2)." },
  { id: "ws-volunteer", word: "volunteer", syllables: ["vol", "un", "teer"], stressIndex: 2, ipa: "/ˌvɑːlənˈtɪr/", meaningVi: "tình nguyện viên", ruleId: "duoi-ee-eer", explainVi: "Đuôi -eer nhận trọng âm chính: vol-un-TEER (âm 3)." },
  { id: "ws-career", word: "career", syllables: ["ca", "reer"], stressIndex: 1, ipa: "/kəˈrɪr/", meaningVi: "sự nghiệp", ruleId: "duoi-ee-eer", explainVi: "Đuôi -eer nhấn vào âm cuối: ca-REER (âm 2)." },
  { id: "ws-japanese", word: "Japanese", syllables: ["Jap", "a", "nese"], stressIndex: 2, ipa: "/ˌdʒæpəˈniːz/", meaningVi: "tiếng Nhật, người Nhật", ruleId: "duoi-ee-eer", explainVi: "Đuôi -ese luôn nhấn vào chính nó: Jap-a-NESE (âm 3)." },
  { id: "ws-vietnamese", word: "Vietnamese", syllables: ["Vi", "et", "na", "mese"], stressIndex: 3, ipa: "/ˌviːetnəˈmiːz/", meaningVi: "tiếng Việt, người Việt", ruleId: "duoi-ee-eer", explainVi: "Đuôi -ese nhấn chính ở âm cuối: Vi-et-na-MESE (âm 4)." },
  { id: "ws-bamboo", word: "bamboo", syllables: ["bam", "boo"], stressIndex: 1, ipa: "/bæmˈbuː/", meaningVi: "cây tre", ruleId: "duoi-ee-eer", explainVi: "Đuôi -oo nhấn chính ở cuối: bam-BOO (âm 2)." },
  { id: "ws-shampoo", word: "shampoo", syllables: ["sham", "poo"], stressIndex: 1, ipa: "/ʃæmˈpuː/", meaningVi: "dầu gội đầu", ruleId: "duoi-ee-eer", explainVi: "Đuôi -oo nhấn vào âm cuối: sham-POO (âm 2)." },
  { id: "ws-pioneer", word: "pioneer", syllables: ["pi", "o", "neer"], stressIndex: 2, ipa: "/ˌpaɪəˈnɪr/", meaningVi: "người tiên phong", ruleId: "duoi-ee-eer", explainVi: "Đuôi -eer nhấn ở cuối từ: pi-o-NEER (âm 3)." },
  { id: "ws-guarantee", word: "guarantee", syllables: ["guar", "an", "tee"], stressIndex: 2, ipa: "/ˌɡerənˈtiː/", meaningVi: "bảo hành, cam đoan", ruleId: "duoi-ee-eer", explainVi: "Đuôi -ee nhận trọng âm chính: guar-an-TEE (âm 3)." },

  // ---------- Quy tắc 6: Từ ghép danh từ & tiền tố (10 từ) ----------
  { id: "ws-airport", word: "airport", syllables: ["air", "port"], stressIndex: 0, ipa: "/ˈerˌpɔːrt/", meaningVi: "sân bay", ruleId: "ghep-tien-to", explainVi: "Danh từ ghép air + port nhấn mạnh phần đầu AIR-port." },
  { id: "ws-bedroom", word: "bedroom", syllables: ["bed", "room"], stressIndex: 0, ipa: "/ˈbedˌruːm/", meaningVi: "phòng ngủ", ruleId: "ghep-tien-to", explainVi: "Danh từ ghép bed + room nhấn phần đầu BED-room." },
  { id: "ws-notebook", word: "notebook", syllables: ["note", "book"], stressIndex: 0, ipa: "/ˈnoʊtˌbʊk/", meaningVi: "quyển vở, sổ tay", ruleId: "ghep-tien-to", explainVi: "Danh từ ghép note + book nhấn phần đầu NOTE-book." },
  { id: "ws-sunlight", word: "sunlight", syllables: ["sun", "light"], stressIndex: 0, ipa: "/ˈsʌnˌlaɪt/", meaningVi: "ánh nắng mặt trời", ruleId: "ghep-tien-to", explainVi: "Danh từ ghép sun + light nhấn phần đầu SUN-light." },
  { id: "ws-weekend", word: "weekend", syllables: ["week", "end"], stressIndex: 0, ipa: "/ˈwiːkˌend/", meaningVi: "cuối tuần", ruleId: "ghep-tien-to", explainVi: "Danh từ ghép week + end trong giọng Mỹ nhấn âm đầu WEEK-end." },
  { id: "ws-understand", word: "understand", syllables: ["un", "der", "stand"], stressIndex: 2, ipa: "/ˌʌndərˈstænd/", meaningVi: "hiểu", ruleId: "ghep-tien-to", explainVi: "Tiền tố under- không nhận trọng âm chính; nhấn vào gốc từ: un-der-STAND (âm 3)." },
  { id: "ws-disappear", word: "disappear", syllables: ["dis", "ap", "pear"], stressIndex: 2, ipa: "/ˌdɪsəˈpɪr/", meaningVi: "biến mất", ruleId: "ghep-tien-to", explainVi: "Tiền tố dis- không kéo trọng âm; nhấn giữ nguyên ở ap-PEAR (âm 3)." },
  { id: "ws-unhappy", word: "unhappy", syllables: ["un", "hap", "py"], stressIndex: 1, ipa: "/ʌnˈhæpi/", meaningVi: "không vui", ruleId: "ghep-tien-to", explainVi: "Tiền tố un- không nhận trọng âm chính; nhấn vào gốc HAP-py (âm 2)." },
  { id: "ws-impossible", word: "impossible", syllables: ["im", "pos", "si", "ble"], stressIndex: 1, ipa: "/ɪmˈpɑːsəbəl/", meaningVi: "bất khả thi", ruleId: "ghep-tien-to", explainVi: "Tiền tố im- không nhận trọng âm chính; nhấn vào gốc POS-si-ble (âm 2)." },
  { id: "ws-international", word: "international", syllables: ["in", "ter", "na", "tion", "al"], stressIndex: 2, ipa: "/ˌɪntərˈnæʃənəl/", meaningVi: "quốc tế", ruleId: "ghep-tien-to", explainVi: "Tiền tố inter- chỉ nhấn phụ; trọng âm chính nằm ở NA-tion-al (âm 3)." },
];

/* ==========================================================================
 * 3. TRỌNG ÂM CÂU VÀ NGỮ ĐIỆU (24 câu, chia 4 nhóm)
 *    Đáp án đúng của whyOptions LUÔN viết ở vị trí đầu tiên (index 0).
 * ========================================================================== */

export type Intonation = "len" | "xuong";
export type SentenceStressGroup = "hoi-co-khong" | "hoi-thong-tin" | "tuong-phan" | "xac-nhan";

export const SENTENCE_GROUP_LABELS: Record<SentenceStressGroup, string> = {
  "hoi-co-khong": "Hỏi Có / Không",
  "hoi-thong-tin": "Hỏi thông tin & câu kể",
  "tuong-phan": "Nhấn đối chiếu ý",
  "xac-nhan": "Xác nhận, liệt kê & cảm thán",
};

export type SentenceStressItem = {
  id: string;
  group: SentenceStressGroup;
  sentence: string;
  tokens: string[];
  /** Vị trí 0-based của 1 (hoặc 2) từ mang trọng tâm được nhấn mạnh nhất. */
  focusIndices: number[];
  intonation: Intonation;
  /** Ba lựa chọn lý do; ĐÁP ÁN ĐÚNG LUÔN Ở VỊ TRÍ ĐẦU TIÊN (index 0). */
  whyOptions: [string, string, string];
  contextVi: string;
  vi: string;
  explainVi: string;
  voice?: Voice;
};

export const SENTENCE_STRESS_ITEMS: SentenceStressItem[] = [
  // ---------- Nhóm 1: Câu hỏi Có/Không → Giọng đi lên (6 câu) ----------
  {
    id: "ss-ready",
    group: "hoi-co-khong",
    sentence: "Are you ready?",
    tokens: ["Are", "you", "ready?"],
    focusIndices: [2],
    intonation: "len",
    whyOptions: [
      "Câu hỏi Có/Không nên giọng đi lên ở từ chính cuối câu.",
      "Câu hỏi bắt đầu bằng từ để hỏi (Wh-) nên giọng đi xuống.",
      "Câu mệnh lệnh ngắn nên giọng hạ dứt khoát ở cuối.",
    ],
    contextVi: "Hỏi bạn mình đã sẵn sàng xuất phát chưa",
    vi: "Bạn đã sẵn sàng chưa?",
    explainVi: "'Are you' đọc nhanh và nhẹ; trọng âm rơi vào 'ready' rồi nâng giọng lên vì đây là câu hỏi Có/Không.",
  },
  {
    id: "ss-call-him",
    group: "hoi-co-khong",
    sentence: "Did you call him?",
    tokens: ["Did", "you", "call", "him?"],
    focusIndices: [2],
    intonation: "len",
    whyOptions: [
      "Câu hỏi Có/Không cần người nghe xác nhận, giọng nâng lên ở cuối.",
      "Câu trần thuật kể lại sự việc đã xảy ra nên giọng hạ xuống.",
      "Câu đang liệt kê món cuối cùng nên giọng hạ xuống.",
    ],
    contextVi: "Hỏi đồng nghiệp đã gọi điện cho khách chưa",
    vi: "Bạn đã gọi cho anh ấy chưa?",
    explainVi: "Đại từ 'him' đọc nhẹ, hành động chính 'call' được nhấn mạnh nhất và câu đi lên vì hỏi Có/Không.",
  },
  {
    id: "ss-office-open",
    group: "hoi-co-khong",
    sentence: "Is the office open?",
    tokens: ["Is", "the", "office", "open?"],
    focusIndices: [3],
    intonation: "len",
    whyOptions: [
      "Câu hỏi Có/Không nên cuối câu vút nhẹ lên.",
      "Câu cảm thán thể hiện sự dứt khoát nên hạ giọng.",
      "Câu hỏi thông tin cần câu trả lời chi tiết nên hạ giọng.",
    ],
    contextVi: "Hỏi bác bảo vệ xem văn phòng đã mở cửa chưa",
    vi: "Văn phòng đã mở cửa chưa?",
    explainVi: "Từ mang thông tin cần hỏi là 'open', được nhấn rõ và đi lên ở cuối câu hỏi Có/Không.",
  },
  {
    id: "ss-help-me",
    group: "hoi-co-khong",
    sentence: "Can you help me?",
    tokens: ["Can", "you", "help", "me?"],
    focusIndices: [2],
    intonation: "len",
    whyOptions: [
      "Câu nhờ vả dạng hỏi Có/Không nên nâng giọng lên cho lịch sự.",
      "Câu hỏi thời gian (When/What time) nên hạ giọng.",
      "Câu trả lời khẳng định chắc chắn nên hạ giọng.",
    ],
    contextVi: "Nhờ người đứng cạnh đỡ giúp thùng đồ",
    vi: "Bạn giúp mình một tay được không?",
    explainVi: "'Can you' và 'me' là từ chức năng nên đọc nhẹ; động từ chính 'help' nổi bật nhất và cuối câu lên giọng.",
  },
  {
    id: "ss-finished",
    group: "hoi-co-khong",
    sentence: "Have you finished?",
    tokens: ["Have", "you", "finished?"],
    focusIndices: [2],
    intonation: "len",
    whyOptions: [
      "Câu hỏi Có/Không về tiến độ nên giọng đi lên ở cuối.",
      "Câu trần thuật báo tin xong việc nên giọng đi xuống.",
      "Câu yêu cầu đóng cửa nên giọng đi xuống.",
    ],
    contextVi: "Hỏi bạn cùng bàn đã làm xong bài chưa",
    vi: "Bạn làm xong chưa?",
    explainVi: "'Have you' lướt nhanh, từ mang nghĩa chính 'finished' được nhấn và nâng giọng ở cuối.",
  },
  {
    id: "ss-like-coffee",
    group: "hoi-co-khong",
    sentence: "Do you like coffee?",
    tokens: ["Do", "you", "like", "coffee?"],
    focusIndices: [3],
    intonation: "len",
    whyOptions: [
      "Câu hỏi Có/Không nên giọng đi lên ở từ khóa cuối câu.",
      "Câu hỏi có chữ 'or' để chọn một trong hai nên hạ giọng.",
      "Câu khẳng định thói quen hằng ngày nên hạ giọng.",
    ],
    contextVi: "Hỏi sở thích đồ uống của người mới quen",
    vi: "Bạn có thích cà phê không?",
    explainVi: "Danh từ chính ở cuối câu là 'coffee' nhận trọng âm câu và đi lên vì đây là câu hỏi Có/Không.",
  },

  // ---------- Nhóm 2: Câu hỏi Wh- & câu trần thuật → Giọng đi xuống (6 câu) ----------
  {
    id: "ss-where-live",
    group: "hoi-thong-tin",
    sentence: "Where do you live?",
    tokens: ["Where", "do", "you", "live?"],
    focusIndices: [3],
    intonation: "xuong",
    whyOptions: [
      "Câu hỏi lấy thông tin (Wh-) thường hạ giọng ở cuối câu.",
      "Câu hỏi Có/Không nên phải nâng giọng lên ở cuối.",
      "Câu hỏi lại vì nghe chưa rõ nên vút giọng lên cao.",
    ],
    contextVi: "Hỏi chỗ ở của một người bạn mới",
    vi: "Bạn sống ở đâu?",
    explainVi: "Nhiều người Việt hay nâng giọng ở mọi câu hỏi, nhưng câu hỏi Wh- tự nhiên lại hạ giọng xuống ở 'live'.",
  },
  {
    id: "ss-what-time",
    group: "hoi-thong-tin",
    sentence: "What time does it start?",
    tokens: ["What", "time", "does", "it", "start?"],
    focusIndices: [4],
    intonation: "xuong",
    whyOptions: [
      "Câu hỏi lấy thông tin (What time) nên cuối câu đi xuống.",
      "Câu hỏi Có/Không nên cuối câu đi lên.",
      "Câu tỏ vẻ ngạc nhiên nên giọng nâng cao ở cuối.",
    ],
    contextVi: "Hỏi giờ bắt đầu buổi chiếu phim",
    vi: "Mấy giờ thì bắt đầu?",
    explainVi: "'does it' đọc lướt rất nhẹ; trọng tâm rơi vào động từ cuối 'start' và hạ giọng xuống.",
  },
  {
    id: "ss-when-meeting",
    group: "hoi-thong-tin",
    sentence: "When is the meeting?",
    tokens: ["When", "is", "the", "meeting?"],
    focusIndices: [3],
    intonation: "xuong",
    whyOptions: [
      "Câu hỏi Wh- xin thông tin cụ thể nên hạ giọng ở cuối.",
      "Câu nhờ nhắc lại thông tin nên lên giọng ở cuối.",
      "Câu hỏi Có/Không nên lên giọng ở cuối.",
    ],
    contextVi: "Hỏi lịch họp trong ngày",
    vi: "Khi nào cuộc họp diễn ra?",
    explainVi: "'is the' đọc nhẹ, từ khóa 'meeting' được nhấn và hạ giọng từ âm đầu 'MEE-' xuống '-ting'.",
  },
  {
    id: "ss-works-bank",
    group: "hoi-thong-tin",
    sentence: "She works at a bank.",
    tokens: ["She", "works", "at", "a", "bank."],
    focusIndices: [4],
    intonation: "xuong",
    whyOptions: [
      "Câu trần thuật báo thông tin hoàn chỉnh nên giọng đi xuống.",
      "Câu còn đang bỏ lửng chưa nói hết nên giọng đi lên.",
      "Câu hỏi Có/Không nên giọng đi lên.",
    ],
    contextVi: "Giới thiệu nơi làm việc của chị gái",
    vi: "Cô ấy làm việc ở một ngân hàng.",
    explainVi: "Các từ chức năng 'at a' đọc rất nhỏ; thông tin mới ở cuối câu là 'bank' được nhấn rồi hạ giọng dứt câu.",
  },
  {
    id: "ss-train-eight",
    group: "hoi-thong-tin",
    sentence: "The train leaves at eight.",
    tokens: ["The", "train", "leaves", "at", "eight."],
    focusIndices: [4],
    intonation: "xuong",
    whyOptions: [
      "Câu kể nêu giờ tàu chạy dứt khoát nên hạ giọng ở cuối.",
      "Câu hỏi xác nhận lại giờ vì bất ngờ nên lên giọng.",
      "Câu hỏi Có/Không nên lên giọng ở cuối.",
    ],
    contextVi: "Báo giờ khởi hành cho bạn đi cùng",
    vi: "Tàu chạy lúc tám giờ.",
    explainVi: "Con số 'eight' là thông tin quan trọng nhất ở cuối câu trần thuật, nhấn rõ rồi hạ giọng.",
  },
  {
    id: "ss-close-door",
    group: "hoi-thong-tin",
    sentence: "Please close the door.",
    tokens: ["Please", "close", "the", "door."],
    focusIndices: [3],
    intonation: "xuong",
    whyOptions: [
      "Câu yêu cầu / chỉ dẫn trực tiếp thường hạ giọng ở cuối.",
      "Câu hỏi Có/Không nên giọng đi lên cao.",
      "Câu hỏi lại để kiểm tra thông tin nên giọng đi lên.",
    ],
    contextVi: "Nhắc người vào sau khép cửa phòng điều hòa",
    vi: "Làm ơn đóng cửa lại giúp nhé.",
    explainVi: "Câu đề nghị ngắn kết thúc chắc chắn bằng cách nhấn vào 'door' và hạ giọng xuống.",
  },

  // ---------- Nhóm 3: Nhấn đối chiếu / sửa thông tin (6 câu) ----------
  {
    id: "ss-blue-not-red",
    group: "tuong-phan",
    sentence: "I want the blue shirt, not the red one.",
    tokens: ["I", "want", "the", "blue", "shirt,", "not", "the", "red", "one."],
    focusIndices: [3, 7],
    intonation: "xuong",
    whyOptions: [
      "Nhấn mạnh hai từ đối lập nhau rồi hạ giọng để chốt lựa chọn.",
      "Câu hỏi Có/Không nên nâng giọng cao ở từ cuối cùng.",
      "Câu liệt kê chưa hết nên cuối câu phải lên giọng.",
    ],
    contextVi: "Đính chính màu áo với nhân viên bán hàng",
    vi: "Tôi muốn chiếc áo màu xanh, không phải màu đỏ.",
    explainVi: "Danh từ 'shirt' và 'one' bị hạ nhẹ; trọng âm dồn vào cặp đối chiếu 'blue' và 'red', cuối câu hạ giọng.",
  },
  {
    id: "ss-friday-not-thursday",
    group: "tuong-phan",
    sentence: "We are meeting on Friday, not Thursday.",
    tokens: ["We", "are", "meeting", "on", "Friday,", "not", "Thursday."],
    focusIndices: [4, 6],
    intonation: "xuong",
    whyOptions: [
      "Hai mốc thời gian đối chiếu nhau nhận nhấn mạnh, câu chốt xuống giọng.",
      "Câu hỏi Wh- về địa điểm nên chỉ nhấn từ đầu câu.",
      "Câu hỏi Có/Không nên nâng giọng lên ở cuối.",
    ],
    contextVi: "Nhắc lại ngày hẹn vì đồng nghiệp nhớ nhầm",
    vi: "Chúng ta họp vào thứ Sáu, không phải thứ Năm.",
    explainVi: "Người nói nhấn rõ 'Friday' và 'Thursday' để phân biệt ngày đúng và ngày nhầm, kết câu hạ giọng chắc chắn.",
  },
  {
    id: "ss-two-not-three",
    group: "tuong-phan",
    sentence: "She bought two tickets, not three.",
    tokens: ["She", "bought", "two", "tickets,", "not", "three."],
    focusIndices: [2, 5],
    intonation: "xuong",
    whyOptions: [
      "Nhấn vào hai con số đối lập để sửa thông tin, rồi hạ giọng kết câu.",
      "Câu hỏi lựa chọn chưa xong nên giọng vút lên ở cuối.",
      "Câu hỏi Có/Không nên nâng giọng ở từ cuối.",
    ],
    contextVi: "Sửa lại số vé đã đặt cho cả nhóm",
    vi: "Cô ấy mua hai vé, không phải ba vé.",
    explainVi: "Cặp số 'two' và 'three' mang thông tin đối chiếu nên được nhấn nổi bật; kết câu trần thuật đi xuống.",
  },
  {
    id: "ss-london-not-paris",
    group: "tuong-phan",
    sentence: "He works in London, not Paris.",
    tokens: ["He", "works", "in", "London,", "not", "Paris."],
    focusIndices: [3, 5],
    intonation: "xuong",
    whyOptions: [
      "Nhấn hai địa danh đối chiếu và hạ giọng ở cuối câu khẳng định.",
      "Câu hỏi Có/Không về nơi làm việc nên giọng đi lên.",
      "Câu nhờ nhắc lại thông tin nên giọng đi lên.",
    ],
    contextVi: "Đính chính thành phố nơi bạn mình đang công tác",
    vi: "Anh ấy làm việc ở Luân Đôn, không phải Pa-ri.",
    explainVi: "Trọng tâm nằm ở cặp địa điểm 'London' và 'Paris'; vì là câu đính chính dứt khoát nên cuối câu hạ giọng.",
  },
  {
    id: "ss-my-not-yours",
    group: "tuong-phan",
    sentence: "It is my bag, not yours.",
    tokens: ["It", "is", "my", "bag,", "not", "yours."],
    focusIndices: [2, 5],
    intonation: "xuong",
    whyOptions: [
      "Bình thường 'my' đọc nhẹ, nhưng khi đối chiếu chủ sở hữu thì nhấn mạnh và kết câu đi xuống.",
      "Câu hỏi Có/Không nên giọng đi lên ở cuối.",
      "Câu cảm thán ngạc nhiên nên giọng đi lên.",
    ],
    contextVi: "Nhắc bạn cầm nhầm túi xách giống hệt nhau",
    vi: "Đó là túi của mình, không phải của bạn.",
    explainVi: "Đại từ sở hữu 'my' và 'yours' bình thường không nhấn, nhưng ở đây mang nghĩa đối lập nên được nhấn mạnh nhất.",
  },
  {
    id: "ss-before-not-after",
    group: "tuong-phan",
    sentence: "Call me before lunch, not after.",
    tokens: ["Call", "me", "before", "lunch,", "not", "after."],
    focusIndices: [2, 5],
    intonation: "xuong",
    whyOptions: [
      "Nhấn cặp giới từ trái nghĩa 'before' và 'after' rồi hạ giọng dứt câu.",
      "Câu hỏi Có/Không nên cuối câu vút lên.",
      "Câu chưa nói hết ý nên giọng treo lên cao.",
    ],
    contextVi: "Dặn đồng nghiệp gọi trước giờ nghỉ trưa",
    vi: "Gọi cho mình trước bữa trưa, đừng gọi sau nhé.",
    explainVi: "'lunch' là thông tin nền; cặp thời điểm trái ngược 'before' và 'after' nhận trọng tâm, cuối câu đi xuống.",
  },

  // ---------- Nhóm 4: Xác nhận, liệt kê & cảm thán (6 câu) ----------
  {
    id: "ss-sure-about-that",
    group: "xac-nhan",
    sentence: "Are you sure about that?",
    tokens: ["Are", "you", "sure", "about", "that?"],
    focusIndices: [2],
    intonation: "len",
    whyOptions: [
      "Câu hỏi xác nhận lại thông tin khiến mình ngạc nhiên nên giọng nâng lên.",
      "Câu kể bình thường không có thắc mắc nên hạ giọng.",
      "Câu mệnh lệnh ngắn nên hạ giọng dứt khoát.",
    ],
    contextVi: "Hỏi xác nhận khi nghe một tin bất ngờ",
    vi: "Bạn có chắc về chuyện đó không?",
    explainVi: "Tính từ chính 'sure' được nhấn rõ và giọng vút nhẹ lên cuối câu để xác nhận lại điều vừa nghe.",
  },
  {
    id: "ss-repeat-that",
    group: "xac-nhan",
    sentence: "Excuse me, could you repeat that?",
    tokens: ["Excuse", "me,", "could", "you", "repeat", "that?"],
    focusIndices: [4],
    intonation: "len",
    whyOptions: [
      "Câu nhờ lặp lại lịch sự dạng hỏi Có/Không nên giọng đi lên.",
      "Câu trả lời kết thúc vấn đề nên giọng hạ mạnh xuống.",
      "Câu hỏi Wh- về lý do nên giọng đi xuống.",
    ],
    contextVi: "Chưa nghe rõ câu vừa rồi và nhờ nói lại",
    vi: "Xin lỗi, bạn có thể nhắc lại câu đó được không?",
    explainVi: "Động từ chính 'repeat' được nhấn rõ, sau đó giọng nâng lên nhẹ ở cuối để giữ sắc thái lịch sự.",
  },
  {
    id: "ss-list-apples",
    group: "xac-nhan",
    sentence: "I bought apples, bananas, and pears.",
    tokens: ["I", "bought", "apples,", "bananas,", "and", "pears."],
    focusIndices: [5],
    intonation: "xuong",
    whyOptions: [
      "Trong câu liệt kê, các món trước hơi lên nhẹ còn món cuối cùng hạ giọng để báo hết danh sách.",
      "Câu hỏi Có/Không nên phải nâng giọng vút lên ở cuối.",
      "Câu còn đang bỏ lửng chưa kể hết nên kéo cao giọng ở từ cuối.",
    ],
    contextVi: "Kể đủ ba loại trái cây vừa mua ở chợ",
    vi: "Mình đã mua táo, chuối và lê.",
    explainVi: "Giọng hơi lên ở 'apples' và 'bananas' rồi hạ rõ xuống ở món cuối 'pears' để người nghe biết danh sách đã hết.",
  },
  {
    id: "ss-great-idea",
    group: "xac-nhan",
    sentence: "What a great idea!",
    tokens: ["What", "a", "great", "idea!"],
    focusIndices: [2],
    intonation: "xuong",
    whyOptions: [
      "Câu cảm thán khen ngợi nhấn tính từ 'great' rồi hạ giọng xuống ở cuối.",
      "Câu hỏi Có/Không chưa rõ ý nên giọng đi lên ở cuối.",
      "Câu hỏi lại vì chưa nghe rõ nên giọng đi lên.",
    ],
    contextVi: "Tán thành nồng nhiệt ý kiến của đồng nghiệp",
    vi: "Thật là một ý tưởng tuyệt vời!",
    explainVi: "Từ 'great' mang sắc thái khen ngợi nên được nhấn nổi bật, rồi giọng hạ xuống dứt khoát ở 'idea'.",
  },
  {
    id: "ss-that-amazing",
    group: "xac-nhan",
    sentence: "That was amazing!",
    tokens: ["That", "was", "amazing!"],
    focusIndices: [2],
    intonation: "xuong",
    whyOptions: [
      "Câu cảm thán khen ngợi nhấn mạnh tính từ chính rồi hạ giọng rõ rệt.",
      "Câu hỏi xác nhận thông tin chưa chắc chắn nên lên giọng.",
      "Câu hỏi Có/Không nên giọng vút lên ở cuối.",
    ],
    contextVi: "Khen ngợi sau khi xem xong buổi biểu diễn",
    vi: "Thật tuyệt vời!",
    explainVi: "Âm nhấn '-MA-' trong 'amazing' lên cao rõ rệt rồi hạ giọng dứt khoát xuống để thể hiện cảm xúc mạnh.",
  },
  {
    id: "ss-say-again",
    group: "xac-nhan",
    sentence: "Could you say that again?",
    tokens: ["Could", "you", "say", "that", "again?"],
    focusIndices: [4],
    intonation: "len",
    whyOptions: [
      "Câu nhờ nhắc lại lịch sự nên giọng nâng lên nhẹ ở cuối câu.",
      "Câu kể lịch trình đã biết trước nên hạ giọng ở cuối.",
      "Câu cảm thán chốt ý nên hạ giọng ở cuối.",
    ],
    contextVi: "Nhờ người nói nhắc lại vì chỗ đó hơi ồn",
    vi: "Bạn có thể nói lại câu đó được không?",
    explainVi: "Nhấn ở 'again' và nâng giọng đi lên giúp lời đề nghị nhắc lại nghe mềm mại và lịch sự.",
  },
];

/** Toàn bộ đoạn âm thanh cần Kokoro ghi sẵn cho 3 phần phát âm nâng cao. */
export function advancedPronunciationClips(): Line[][] {
  const seen = new Map<string, Line[]>();
  const add = (lines: Line[]) => {
    const key = JSON.stringify(lines);
    if (!seen.has(key)) seen.set(key, lines);
  };

  for (const item of LINKING_ITEMS) {
    const v: Voice = item.voice ?? "W";
    add(item.slowWords.map((w): Line => [v, w]));
    add([[v, item.phrase]]);
    add([[v, item.dictation]]);
  }
  for (const item of WORD_STRESS_ITEMS) {
    const v: Voice = item.voice ?? "W";
    add([[v, item.word]]);
  }
  for (const item of SENTENCE_STRESS_ITEMS) {
    const v: Voice = item.voice ?? "W";
    add([[v, item.sentence]]);
  }
  return [...seen.values()];
}
