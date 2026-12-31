import { choice, order, read, say, write, type Item, type Passage, type PlacementItem, type Skill } from "../types.ts";

// Câu đo cho người mới bắt đầu. Số câu mỗi kỹ năng phải bằng các mức khác trong xep-trinh-do.ts.
const at = (skill: Skill, items: Item[]): PlacementItem[] => items.map((item) => ({ ...item, skill, level: "A1" }));
const p = (form: Passage["form"], ...body: string[]): { passage: Passage } => ({ passage: { form, body } });

export const placementA1: PlacementItem[] = [
  ...at("nghe", [
    choice("Nghe tên", { ask: "Người nói tên là gì?" }, ["Kate", "Anna", "Mary", "Jane"],
      "“My name is Kate” là tên tôi là Kate.", { audio: [["W", "Hello, my name is Kate."]] }),
    choice("Nghe số", { ask: "Có bao nhiêu người?" }, ["13", "30", "3", "33"],
      "“Thirteen” nhấn ở cuối và kéo dài, là 13. “Thirty” là 30.", { audio: [["M", "There are thirteen people here."]] }),
    choice("Nghe chi tiết", { ask: "Anh trai cô ấy làm nghề gì?" }, ["doctor", "driver", "teacher", "nurse"],
      "“My brother is a doctor”: anh trai là bác sĩ.", { audio: [["W", "My brother is a doctor. He works in the city."]] }),
    choice("Nghe giờ", { ask: "Cửa hàng mở lúc mấy giờ?" }, ["9:00", "5:00", "10:00", "7:00"],
      "“The shop opens at nine” là cửa hàng mở lúc chín giờ.", { audio: [["M", "The shop opens at nine."]] }),
  ]),
  ...at("doc", [
    choice("Tìm chi tiết", { ask: "Hoa đang ở đâu?" }, ["at the bank", "in the car", "at home", "at work"],
      "Hoa viết “I'm at the bank”. Trong xe là chỗ Nam ngồi chờ.", p("tin-nhan", "Hi Nam, I'm at the bank. Wait for me in the car.", "Hoa")),
    choice("Tìm chi tiết", { ask: "Hôm nào thư viện không mở cửa?" }, ["Monday", "Tuesday", "Sunday", "Saturday"],
      "“Closed” là đóng cửa, và biển ghi “on Monday”: thứ Hai.", p("thong-bao", "The library is closed on Monday.")),
    choice("Tìm chi tiết", { ask: "Linh thích gì?" }, ["cats", "dogs", "music", "books"],
      "“She likes cats” là em ấy thích mèo.", p("trang-web", "This is my sister, Linh. She is twelve. She likes cats.")),
    choice("Tìm chi tiết", { ask: "Trứng giá bao nhiêu?" }, ["$3", "$2", "$1", "$6"],
      "“Eggs $3” là trứng ba đô la.", p("quang-cao", "Milk $2. Bread $1. Eggs $3.")),
  ]),
  ...at("tu", [
    choice("Động từ to be", { sentence: "They ___ my friends." }, ["are", "is", "am", "be"], "“They” là nhiều người nên đi với “are”."),
    choice("Have và has", { sentence: "I ___ a red car." }, ["have", "has", "having", "to have"], "“I” đi với “have”."),
    choice("Giới từ thời gian", { sentence: "We go to school in the ___." }, ["morning", "Monday", "seven", "breakfast"], "Sau “in the” là một buổi trong ngày."),
    choice("Từ để hỏi", { sentence: "___ is your name?" }, ["What", "Where", "How", "When"], "Hỏi tên dùng “what”: “What is your name?”."),
  ]),
  ...at("viet", [
    order("Trật tự câu", "Cô ấy là giáo viên của tôi.", ["She", "is", "my", "teacher."], "Người, rồi “is”, rồi nghề."),
    write("Mạo từ a và an", "Điền một từ vào chỗ trống.", "This is ___ egg.", ["an"], "“Egg” bắt đầu bằng âm “e” nên dùng “an”."),
    write("Have và has", "Câu này có một lỗi. Viết lại cho đúng.", "He have a new phone.", ["He has a new phone."], "Với “he”, “have” đổi thành “has”."),
  ]),
  ...at("noi", [
    read("I like milk and bread.", "Đọc rõ /k/ cuối “like” và “milk”, /d/ cuối “bread”."),
    say("Câu lịch sự", "Có người vừa giúp bạn. Cảm ơn người đó.", ["Thank you.", "Thank you very much.", "Thanks."], [["thank you", "thanks"]], "“Thank you” bắt đầu bằng âm “th” không rung: lưỡi giữa hai hàm răng, thổi hơi."),
    say("Nói tuổi", "Nói rằng bạn hai mươi tuổi.", ["I'm twenty years old.", "I am twenty."], [["i am"], ["twenty"]], "Tuổi dùng “am”: “I'm twenty years old”."),
  ]),
];
