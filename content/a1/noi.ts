import { read, say, type Lesson } from "../types.ts";

export const noiA1: Lesson[] = [
  {
    id: "noi-a1-1", skill: "noi", level: "A1", topic: "doi-song",
    title: "Nói câu đầu tiên",
    hook: "Hello, my name ___ Minh.",
    tip: {
      text: "Nghe mẫu một lần, nhẩm theo, rồi mới thu. Nói chậm cũng được, miễn là đủ âm cuối. Sai thì thu lại, không ai nghe thấy ngoài bạn.",
      examples: [["Hello!", "Xin chào!"], ["Nice to meet you.", "Rất vui được gặp bạn."]],
    },
    items: [
      read("Hello, my name is Minh.", "“Name is” đọc nối thành “nêi-miz”. Âm cuối của “is” là /z/, rung nhẹ."),
      read("I'm from Vietnam.", "“From” có âm /m/ ở cuối, khép môi lại. “Vietnam” nhấn ở cuối."),
      read("Nice to meet you, too.", "“Nice” kết thúc bằng /s/, đừng đọc thành “nai”."),
      say("Câu chào", "Chào buổi sáng một người bạn.", ["Good morning!"], [["good morning"]], "“Good morning” dùng từ sáng tới trưa. Âm /d/ của “good” đọc rất nhẹ."),
      say("Nói tên", "Nói tên của bạn.", ["My name is Lan.", "I'm Lan."], [["my name is", "i am"]], "Cả “My name is…” và “I'm…” đều đúng. “I'm” tự nhiên hơn khi nói."),
    ],
  },
  {
    id: "noi-a1-2", skill: "noi", level: "A1", topic: "doi-song",
    title: "Nói số và tuổi",
    hook: "I'm twenty ___ old.",
    tip: {
      text: "Số có đuôi “-teen” nhấn ở cuối và kéo dài. Số có đuôi “-ty” nhấn ở đầu và tắt nhanh. Nhấn sai thì người nghe hiểu nhầm số.",
      examples: [["fifteen", "15, nhấn ở cuối"], ["fifty", "50, nhấn ở đầu"]],
    },
    items: [
      read("I'm twenty years old.", "“Years old” đọc nối. Đừng bỏ /z/ cuối “years” và /d/ cuối “old”."),
      read("Thirteen, fourteen, fifteen.", "Cả ba số đều kéo dài phần “-teen”, và kết thúc bằng /n/."),
      read("There are seven days in a week.", "“Days in a” đọc nối thành một mạch. “Week” kết thúc bằng /k/."),
      say("Hỏi tuổi", "Hỏi tuổi một bạn nhỏ.", ["How old are you?"], [["how old"], ["are you"]], "“How old” là bao nhiêu tuổi. Âm /d/ của “old” nối sang “are”."),
      say("Nói tuổi", "Nói rằng con trai bạn năm tuổi.", ["My son is five years old.", "My son is five."], [["my son"], ["is five"]], "Tuổi dùng “is”: “My son is five”. “Five” kết thúc bằng /v/, răng trên chạm môi dưới."),
    ],
  },
  {
    id: "noi-a1-3", skill: "noi", level: "A1", topic: "doi-song",
    title: "Giới thiệu người thân",
    hook: "This ___ my mother.",
    tip: {
      text: "“Mother, father, brother” đều có âm “th” rung: đặt đầu lưỡi giữa hai hàm răng rồi thổi nhẹ. Đọc thành /d/ thì người nghe vẫn đoán được, nhưng tập đúng từ đầu thì sau này đỡ sửa.",
      examples: [["my mother", "mẹ tôi"], ["my brothers", "các anh em trai của tôi"]],
    },
    items: [
      read("This is my mother.", "“This is” đọc nối: “thi-siz”. “This” và “mother” đều có âm “th” rung."),
      read("I have one brother and two sisters.", "“Sisters” có /z/ ở cuối vì có hai người. “Have” kết thúc bằng /v/."),
      read("She is a nurse at a big hospital.", "“Nurse” kết thúc bằng /s/. “At a big” đọc liền nhau."),
      say("Giới thiệu", "Chỉ vào ảnh và giới thiệu bố của bạn.", ["This is my father.", "This is my dad."], [["this is"], ["my father", "my dad"]], "Giới thiệu người thì dùng “This is…”, không dùng “He is…” ở câu đầu."),
      say("Đặt câu hỏi", "Hỏi người kia có anh chị em không.", ["Do you have any brothers or sisters?", "Do you have brothers and sisters?"], [["do you have", "have you got"], ["brother", "brothers", "sister", "sisters", "siblings"]], "Hỏi “có … không” thì bắt đầu bằng “Do you have…?”, lên giọng ở cuối."),
    ],
  },
  {
    id: "noi-a1-4", skill: "noi", level: "A1", topic: "cong-viec",
    title: "Nói về đồ vật",
    hook: "The ___ are on the table.",
    tip: {
      text: "Người Việt hay nuốt “s” cuối. Với đồ vật, “s” cho biết có một hay nhiều, nên hãy đọc rõ: “key” là một, “keys” là nhiều.",
      examples: [["one key", "một chìa khóa"], ["two keys", "hai chìa khóa"]],
    },
    items: [
      read("That is my bag.", "“That” có âm /t/ ở cuối, nối sang “is”. “Bag” kết thúc bằng /ɡ/."),
      read("The keys are on the table.", "“Keys” có /z/ ở cuối, nối sang “are”."),
      read("This is a red umbrella.", "“Red umbrella” đọc nối: âm /d/ chuyển sang “um”."),
      say("Đặt câu hỏi", "Chỉ vào một vật ở gần và hỏi đó là cái gì.", ["What is this?", "What's this?"], [["what"], ["this"]], "“What's this?” là câu dùng nhiều nhất để học từ mới: thấy gì hỏi nấy."),
      say("Nói chỗ", "Nói rằng điện thoại của bạn ở trong túi.", ["My phone is in my bag.", "My phone is in the bag."], [["my phone"], ["in my bag", "in the bag", "in my pocket"]], "Vật, rồi “is”, rồi chỗ. “Phone” kết thúc bằng /n/."),
    ],
  },
  {
    id: "noi-a1-5", skill: "noi", level: "A1", topic: "mua-sam",
    title: "Nói món mình thích",
    hook: "Can I have some ___, please?",
    tip: {
      text: "“Like” kết thúc bằng /k/, “rice” kết thúc bằng /s/. Bỏ hai âm này thì “like” nghe như “lai”, “rice” nghe như “rai”.",
      examples: [["I like rice.", "Tôi thích cơm."], ["I don't like fish.", "Tôi không thích cá."]],
    },
    items: [
      read("I like rice and fish.", "Đủ ba âm cuối: /k/ trong “like”, /s/ trong “rice”, /ʃ/ trong “fish”."),
      read("I don't drink coffee at night.", "“Don't” nhấn mạnh hơn các chữ quanh nó, vì nó đổi nghĩa cả câu."),
      read("Can I have some water, please?", "“Can I” đọc nối thành “kơ-nai”. “Please” kết thúc bằng /z/."),
      say("Nói không thích", "Nói rằng bạn không thích sữa.", ["I don't like milk."], [["do not like"], ["milk"]], "“I don't like…”. Đừng nói “I no like”."),
      say("Nói cảm giác", "Bạn đói. Nói cho người kia biết.", ["I'm hungry.", "I'm very hungry."], [["i am"], ["hungry"]], "“Hungry” là đói, “thirsty” là khát. Cần “I'm” ở trước."),
    ],
  },
  {
    id: "noi-a1-6", skill: "noi", level: "A1", topic: "doi-song",
    title: "Nói giờ giấc",
    hook: "I get up ___ six o'clock.",
    tip: {
      text: "Nói cả cụm “get up”, “go to work”, “go to bed” liền một hơi, đừng dừng giữa từng chữ. Chỉ dừng trước phần giờ.",
      examples: [["I get up at seven.", "Tôi dậy lúc bảy giờ."], ["I go to bed late.", "Tôi đi ngủ muộn."]],
    },
    items: [
      read("I get up at six o'clock.", "“Get up at” đọc nối: “ge-tắp-pợt”. “Six” kết thúc bằng /ks/."),
      read("She goes to work by bus.", "“Goes” có /z/ ở cuối, “bus” có /s/. Hai âm này khác nhau ở chỗ rung họng."),
      read("We watch TV in the evening.", "“Watch” kết thúc bằng /tʃ/. “Evening” chỉ có hai âm tiết: “ív-ning”."),
      say("Hỏi giờ", "Hỏi người bên cạnh bây giờ là mấy giờ.", ["What time is it?", "What's the time?"], [["what"], ["time"]], "“What time is it?” đọc nối “time is it” thành một mạch."),
      say("Nói giờ", "Nói rằng bạn đi ngủ lúc mười giờ.", ["I go to bed at ten.", "I go to bed at ten o'clock."], [["go to bed", "go to sleep", "sleep"], ["at ten"]], "“Go to bed” là đi ngủ. Trước giờ có “at”."),
    ],
  },
  {
    id: "noi-a1-7", skill: "noi", level: "A1", topic: "mua-sam",
    title: "Hỏi giá khi đi chợ",
    hook: "I'll ___ two, please.",
    tip: {
      text: "Khi mua đồ, ba câu là đủ: hỏi giá, xin thử, và nói lấy mấy cái. Thêm “please” ở cuối là lịch sự ngay.",
      examples: [["How much is it?", "Cái này bao nhiêu?"], ["I'll take one, please.", "Cho tôi lấy một cái."]],
    },
    items: [
      read("How much is this shirt?", "“Much is this” đọc nối. “Shirt” kết thúc bằng /t/."),
      read("These shoes are too big.", "“Shoes” có /z/ ở cuối, nối sang “are”. “Too” kéo dài."),
      read("I'll take two, please.", "“I'll” rất ngắn. “Take” kết thúc bằng /k/, rồi mới tới “two”."),
      say("Hỏi giá", "Hỏi giá cái mũ này.", ["How much is this hat?", "How much is the hat?"], [["how much"], ["hat"]], "“How much is…?” rồi tới tên món đồ."),
      say("Mặc thử", "Xin người bán cho mặc thử.", ["Can I try it on?", "Can I try this on?"], [["can i", "could i", "may i"], ["try it on", "try this on", "try them on", "try on"]], "“Try it on” đọc nối: “trai-i-tòn”."),
    ],
  },
  {
    id: "noi-a1-8", skill: "noi", level: "A1", topic: "du-lich",
    title: "Hỏi và chỉ đường",
    hook: "Turn ___ at the bank.",
    tip: {
      text: "Muốn hỏi đường người lạ, mở đầu bằng “Excuse me” rồi mới hỏi. Nếu nghe không kịp thì nói “Sorry, can you say that again?”.",
      examples: [["Excuse me!", "Xin lỗi cho tôi hỏi!"], ["Can you say that again?", "Bạn nói lại được không?"]],
    },
    items: [
      read("Excuse me, where is the bus stop?", "“Excuse me” nhấn ở “cuse”. “Where is” đọc nối."),
      read("Turn right at the bank.", "“Right at” đọc nối. “Bank” kết thúc bằng /ŋk/."),
      read("It's next to the school.", "“Next to” chỉ nghe một âm /t/. “School” có /l/ ở cuối, đầu lưỡi chạm lợi trên."),
      say("Hỏi đường", "Hỏi nhà vệ sinh ở đâu.", ["Where is the restroom?", "Where is the toilet?"], [["where"], ["restroom", "toilet", "bathroom", "washroom"]], "Người Mỹ hay nói “restroom”, người Anh nói “toilet”. Cả hai đều hiểu được."),
      say("Chỉ đường", "Bảo người kia đi thẳng.", ["Go straight.", "Go straight ahead."], [["go straight", "straight ahead"]], "“Straight” đọc /streɪt/, có âm /t/ ở cuối."),
    ],
  },
];
