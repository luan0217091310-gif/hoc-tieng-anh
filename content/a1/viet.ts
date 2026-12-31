import { compose, order, point, write, type Lesson } from "../types.ts";

const DIEN = "Điền một từ vào chỗ trống.";
const SUA = "Câu này có một lỗi. Viết lại cho đúng.";

export const vietA1: Lesson[] = [
  {
    id: "viet-a1-1", skill: "viet", level: "A1", topic: "doi-song",
    title: "Viết về mình",
    hook: "___ name is Hoa.",
    tip: {
      text: "Câu tiếng Anh nào cũng cần một động từ. Nói tên, nghề, quê thì động từ đó là “am, is, are”. Đầu câu và tên riêng viết hoa.",
      examples: [["I am Hoa.", "Tôi là Hoa."], ["She is from Hue.", "Cô ấy đến từ Huế."]],
    },
    items: [
      order("Trật tự câu", "Tên tôi là Hoa.", ["My", "name", "is", "Hoa."], "“My name” đi liền nhau, rồi tới “is”, cuối cùng là tên."),
      write("Động từ to be", DIEN, "I ___ a student.", ["am"], "“I” đi với “am”. Viết “I a student” là thiếu động từ."),
      write("Động từ to be", SUA, "I from Vietnam.", ["I am from Vietnam.", "I come from Vietnam."], "Câu còn thiếu động từ. Thêm “am” trước “from”."),
      order("Câu chào", "Rất vui được gặp bạn.", ["Nice", "to meet", "you."], "Câu này luôn theo thứ tự đó, học thuộc cả cụm."),
      compose("Tự giới thiệu", "Viết hai hoặc ba câu về bạn: tên, nơi bạn đến từ, bạn đang học hay làm gì.", 8,
        [point("tên của bạn", "my name", "i am"), point("nơi bạn đến từ", "from", "live in"), point("việc học hoặc nghề", "student", "teacher", "work", "study", "job", "nurse", "driver")],
        "My name is Hoa. I am from Hue. I am a student.", "Ba câu ngắn, câu nào cũng có “am” hoặc “is”. Viết được ba câu này là bạn đã giới thiệu được mình."),
    ],
  },
  {
    id: "viet-a1-2", skill: "viet", level: "A1", topic: "doi-song",
    title: "Viết về tuổi",
    hook: "I ___ eighteen years old.",
    tip: {
      text: "Tuổi đi với “am, is, are”, không đi với “have”. Thứ tự: người, “am/is/are”, số, “years old”.",
      examples: [["I am thirty years old.", "Tôi ba mươi tuổi."], ["They are six.", "Các em ấy sáu tuổi."]],
    },
    items: [
      write("Nói tuổi", SUA, "I have twenty years old.", ["I am twenty years old."], "Tuổi dùng động từ to be: “I am twenty years old”."),
      order("Nói tuổi", "Con gái tôi chín tuổi.", ["My daughter", "is", "nine", "years old."], "“My daughter” là một người nên đi với “is”."),
      write("Động từ to be", SUA, "My son are five.", ["My son is five.", "My son is five years old."], "“My son” là một người nên dùng “is”."),
      write("Hỏi tuổi", DIEN, "How ___ are you? I'm thirty.", ["old"], "“How old” là câu hỏi tuổi."),
      order("Hỏi thông tin", "Số điện thoại của bạn là gì?", ["What", "is", "your", "phone number?"], "Câu hỏi bắt đầu bằng từ để hỏi “what”, rồi tới “is”."),
    ],
  },
  {
    id: "viet-a1-3", skill: "viet", level: "A1", topic: "doi-song",
    title: "Viết về gia đình",
    hook: "I have one ___ and two sisters.",
    tip: {
      text: "“I, you, we, they” đi với “have”. “He, she, it” và tên một người đi với “has”. Từ hai người trở lên thì danh từ thêm “s”.",
      examples: [["My aunt has a shop.", "Cô tôi có một cửa hàng."], ["We have three sons.", "Chúng tôi có ba con trai."]],
    },
    items: [
      write("Have và has", SUA, "My sister have a dog.", ["My sister has a dog."], "“My sister” tương đương “she”, nên dùng “has”."),
      order("Have và has", "Tôi có hai anh trai.", ["I", "have", "two brothers."], "Người đứng đầu, rồi “have”, rồi thứ mình có."),
      write("Đại từ", DIEN, "My father is a doctor. ___ is fifty years old.", ["He"], "Bố là nam nên gọi là “he”. Đầu câu viết hoa: “He”."),
      write("Số nhiều", SUA, "I have two sister.", ["I have two sisters."], "Có “two” thì “sister” phải thêm “s”."),
      compose("Kể về gia đình", "Viết ba câu về gia đình bạn: nhà có mấy người, một người làm nghề gì, người đó bao nhiêu tuổi hoặc thích gì.", 12,
        [point("số người trong nhà", "there are # people", "# people", "family of #", "we are #"), point("một người và nghề của người đó", "teacher", "doctor", "nurse", "driver", "cook", "farmer", "student", "works"), point("tuổi hoặc sở thích", "years old", "likes", "is #")],
        "There are four people in my family. My mother is a cook. She likes music.", "“There are … people in my family” là cách nói nhà có mấy người."),
    ],
  },
  {
    id: "viet-a1-4", skill: "viet", level: "A1", topic: "cong-viec",
    title: "Viết về đồ vật",
    hook: "There is a ___ on the desk.",
    tip: {
      text: "Trong tiếng Anh, từ chỉ màu và từ tả đứng trước tên đồ vật: “a red pen”. Tiếng Việt thì ngược lại: “bút đỏ”.",
      examples: [["a new phone", "một chiếc điện thoại mới"], ["an old chair", "một chiếc ghế cũ"]],
    },
    items: [
      write("Mạo từ a và an", SUA, "This is a orange.", ["This is an orange."], "“Orange” bắt đầu bằng âm “o” nên dùng “an”."),
      order("Giới từ chỉ chỗ", "Điện thoại của tôi ở trong túi.", ["My phone", "is", "in", "my bag."], "Vật, rồi “is”, rồi chỗ. “In” là ở trong."),
      write("Trật tự tính từ", SUA, "I have a bag blue.", ["I have a blue bag."], "Màu đứng trước tên đồ vật: “a blue bag”."),
      order("There is và there are", "Có một con mèo dưới gầm giường.", ["There is", "a cat", "under", "the bed."], "“There is” mở đầu câu nói có một thứ gì ở đâu.", ["Under the bed there is a cat."]),
      write("This, that, these", SUA, "This are my books.", ["These are my books.", "This is my book."], "“Books” là số nhiều nên dùng “these are”."),
    ],
  },
  {
    id: "viet-a1-5", skill: "viet", level: "A1", topic: "mua-sam",
    title: "Viết về món mình thích",
    hook: "I ___ like fish.",
    tip: {
      text: "Nói “không” trong tiếng Anh cần “don't” hoặc “doesn't”, không đặt “no” trước động từ. Hỏi thì đưa “Do” hoặc “Does” lên đầu.",
      examples: [["I don't eat eggs.", "Tôi không ăn trứng."], ["Does he like rice?", "Anh ấy có thích cơm không?"]],
    },
    items: [
      write("Chia động từ hiện tại đơn", SUA, "She like tea.", ["She likes tea."], "Với “she”, động từ thêm “s”: “likes”."),
      write("Câu phủ định", SUA, "I no like milk.", ["I don't like milk.", "I do not like milk."], "Dịch từng chữ “tôi không thích” ra “I no like” là sai. Phải là “I don't like”."),
      order("Câu hỏi với do", "Bạn có thích cà phê không?", ["Do", "you", "like", "coffee?"], "“Do” đứng đầu câu hỏi. Chữ “có … không” của tiếng Việt nằm cả trong chữ “do”."),
      write("Gọi món", DIEN, "Can I ___ a glass of water, please?", ["have", "get"], "“Can I have…, please?” là câu gọi món lịch sự."),
      order("Câu phủ định", "Cô ấy không ăn thịt.", ["She", "doesn't", "eat", "meat."], "Đã có “doesn't” thì “eat” giữ nguyên, không thêm “s”."),
    ],
  },
  {
    id: "viet-a1-6", skill: "viet", level: "A1", topic: "doi-song",
    title: "Viết về một ngày",
    hook: "I go to bed ___ eleven o'clock.",
    tip: {
      text: "Việc ngày nào cũng làm thì dùng động từ thường: “I get up, I work, I sleep”. Giờ giấc thường đứng cuối câu.",
      examples: [["I have lunch at twelve.", "Tôi ăn trưa lúc mười hai giờ."], ["He works on Sunday.", "Anh ấy làm việc vào Chủ nhật."]],
    },
    items: [
      write("Chia động từ hiện tại đơn", SUA, "He go to work at eight.", ["He goes to work at eight."], "Với “he”, “go” thành “goes”."),
      order("Giới từ thời gian", "Tôi thức dậy lúc sáu giờ.", ["I", "get up", "at", "six o'clock."], "“Get up” là thức dậy. Trước giờ dùng “at”.", ["At six o'clock I get up."]),
      write("Giới từ thời gian", DIEN, "I don't work ___ Sunday.", ["on"], "Trước thứ trong tuần dùng “on”."),
      order("Giới từ thời gian", "Chúng tôi học tiếng Anh vào buổi tối.", ["We", "study English", "in", "the evening."], "Buổi trong ngày dùng “in the”.", ["In the evening we study English."]),
      compose("Kể một ngày", "Viết ba câu về một ngày của bạn: mấy giờ dậy, đi học hoặc đi làm bằng gì, buổi tối làm gì.", 12,
        [point("giờ thức dậy", "get up", "wake up"), point("đi học hoặc đi làm", "go to work", "go to school", "by bus", "by bike", "by car", "on foot", "walk"), point("việc buổi tối", "evening", "night", "go to bed")],
        "I get up at six o'clock. I go to work by bus. In the evening, I watch TV.", "Ba câu theo thứ tự trong ngày. Để ý “at” với giờ và “in the” với buổi."),
    ],
  },
  {
    id: "viet-a1-7", skill: "viet", level: "A1", topic: "mua-sam",
    title: "Viết khi mua đồ",
    hook: "How much ___ these shoes?",
    tip: {
      text: "Trong câu hỏi, “is” và “are” đứng trước tên món đồ. Câu trả lời thì đổi lại, đứng sau.",
      examples: [["How much is the hat?", "Cái mũ giá bao nhiêu?"], ["The hat is five dollars.", "Cái mũ năm đô la."]],
    },
    items: [
      write("Hỏi giá", SUA, "How much this shirt?", ["How much is this shirt?", "How much does this shirt cost?"], "Tiếng Việt nói “Áo này bao nhiêu?”, nhưng tiếng Anh cần thêm “is”."),
      order("Nói ý muốn", "Tôi muốn mua một cái mũ.", ["I", "want", "to buy", "a hat."], "Hai động từ đi liền nhau thì sau “want” cần “to”."),
      write("Hỏi giá", DIEN, "How ___ is this bag? It's ten dollars.", ["much"], "Câu đáp là giá tiền nên câu hỏi là “How much”."),
      write("Động từ to be", SUA, "These shoes is expensive.", ["These shoes are expensive."], "“These shoes” là số nhiều nên dùng “are”."),
      order("Hỏi cỡ", "Bạn có cỡ nhỏ hơn không?", ["Do", "you have", "a smaller", "size?"], "“A smaller size” là cỡ nhỏ hơn. Từ tả đứng trước “size”."),
    ],
  },
  {
    id: "viet-a1-8", skill: "viet", level: "A1", topic: "du-lich",
    title: "Viết lời chỉ đường",
    hook: "The hotel is ___ the station and the park.",
    tip: {
      text: "Câu hỏi chỗ có thứ tự: “Where”, rồi “is”, rồi tên nơi. Câu chỉ đường bắt đầu luôn bằng động từ, không cần “you”.",
      examples: [["Where is the hotel?", "Khách sạn ở đâu?"], ["Turn left here.", "Rẽ trái ở đây."]],
    },
    items: [
      order("Hỏi đường", "Nhà ga ở đâu?", ["Where", "is", "the station?"], "Từ để hỏi đứng đầu, rồi “is”, rồi tên nơi."),
      write("There is và there are", SUA, "There are a bank near here.", ["There is a bank near here."], "“A bank” chỉ có một nên dùng “there is”."),
      write("Chỉ đường", DIEN, "The bank is on the left. Don't turn ___.", ["right"], "Ngân hàng ở bên trái, nên đừng rẽ phải. “Right” là phải."),
      write("Hỏi đường", SUA, "Where the bus stop is?", ["Where is the bus stop?"], "Trong câu hỏi, “is” đứng ngay sau “where”."),
      order("Giới từ chỉ chỗ", "Khách sạn ở giữa ngân hàng và công viên.", ["The hotel", "is", "between", "the bank", "and", "the park."], "“Between … and …” là ở giữa hai nơi.", ["The hotel is between the park and the bank."]),
    ],
  },
];
