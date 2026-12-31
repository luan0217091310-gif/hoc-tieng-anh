import { choice, write, type Lesson } from "../types.ts";

const DIEN = "Điền một từ vào chỗ trống.";

export const docA1: Lesson[] = [
  {
    id: "doc-a1-1", skill: "doc", level: "A1", topic: "doi-song",
    title: "Tin nhắn của bạn mới",
    hook: "What ___ you?",
    tip: {
      text: "Chữ viết hoa ở giữa câu thường là tên người hoặc tên nơi. Tìm các chữ đó trước là đoán được bài nói về ai, ở đâu.",
      examples: [["I'm a nurse.", "Tôi là y tá."], ["I like films.", "Tôi thích phim."]],
    },
    passage: { form: "tin-nhan", body: ["Hi! I'm Mai. I'm from Da Nang.", "I am a student. I like music and football.", "What about you?"] },
    items: [
      choice("Tìm chi tiết", { ask: "Mai đến từ đâu?" }, ["Da Nang", "Hue", "Hanoi", "Canada"],
        "Mai viết “I'm from Da Nang”. “From” cho biết nơi người đó đến từ."),
      choice("Tìm chi tiết", { ask: "Mai làm gì?" }, ["She is a student.", "She is a teacher.", "She is a singer.", "She is a doctor."],
        "“I am a student” là tôi là học sinh, sinh viên."),
      choice("Tìm chi tiết", { ask: "Mai thích gì?" }, ["music and football", "books and films", "food and coffee", "cats and dogs"],
        "“I like music and football” là tôi thích âm nhạc và bóng đá."),
      choice("Hiểu ý câu", { ask: "Mai viết “What about you?” để làm gì?" }, ["to ask about you", "to say goodbye", "to say sorry", "to say thank you"],
        "“What about you?” là “Còn bạn thì sao?”. Mai muốn biết về người nhận tin."),
      write("Nói quê quán", DIEN, "I'm ___ Da Nang.", ["from"], "“From” đứng trước tên nơi để nói mình đến từ đâu."),
    ],
  },
  {
    id: "doc-a1-2", skill: "doc", level: "A1", topic: "cong-viec",
    title: "Thẻ nhân viên",
    hook: "Please write your ___ here.",
    tip: {
      text: "Trên thẻ và mẫu đơn, chữ bên trái là tên mục, chữ bên phải là thông tin. Biết vài tên mục là điền được: “Name” là tên, “Age” là tuổi, “Job” là nghề.",
      examples: [["What's your job?", "Bạn làm nghề gì?"], ["What's your age?", "Bạn bao nhiêu tuổi?"]],
    },
    passage: { form: "phieu", title: "Staff card", meta: [["Name", "Tran Thi Hoa"], ["Age", "25"], ["Job", "Nurse"], ["City", "Hue"], ["Phone", "091 452"]], body: ["Please wear this card at work."] },
    items: [
      choice("Tìm chi tiết", { ask: "Hoa bao nhiêu tuổi?" }, ["25", "52", "15", "20"], "Nhìn mục “Age”, tức là tuổi: 25."),
      choice("Tìm chi tiết", { ask: "Hoa làm nghề gì?" }, ["nurse", "teacher", "driver", "cook"], "Mục “Job” ghi “Nurse”: y tá."),
      choice("Tìm chi tiết", { ask: "Hoa sống ở thành phố nào?" }, ["Hue", "Hanoi", "Da Nang", "Canada"], "Mục “City” là thành phố, ghi “Hue”."),
      choice("Hiểu ý câu", { ask: "Hoa cần đeo thẻ này ở đâu?" }, ["at work", "at home", "on the bus", "in bed"],
        "“Please wear this card at work” là hãy đeo thẻ này khi đi làm."),
      write("Động từ to be", DIEN, "Hoa ___ a nurse.", ["is"], "“Hoa” là một người, gọi là “she”, nên đi với “is”."),
    ],
  },
  {
    id: "doc-a1-3", skill: "doc", level: "A1", topic: "doi-song",
    title: "Gia đình của Nam",
    hook: "There are four ___ in my family.",
    tip: {
      text: "Bài nói về nhiều người thì đọc từng câu và ghi nhớ: ai, làm gì, mấy tuổi. Chữ “and” nối hai người, đừng lẫn thông tin của người này sang người kia.",
      examples: [["My aunt is a driver.", "Cô tôi là tài xế."], ["He is two.", "Em ấy hai tuổi."]],
    },
    passage: {
      form: "trang-web", title: "My family",
      body: ["My name is Nam. There are five people in my family.", "My father is a driver. My mother is a cook.", "I have one brother and one sister. My brother is seven, and my sister is three."],
    },
    items: [
      choice("Tìm chi tiết", { ask: "Nhà Nam có mấy người?" }, ["5", "4", "3", "7"], "“There are five people in my family” là nhà tôi có năm người."),
      choice("Tìm chi tiết", { ask: "Mẹ của Nam làm nghề gì?" }, ["cook", "driver", "nurse", "teacher"], "“My mother is a cook”: mẹ nấu ăn. “Driver”, tài xế, là nghề của bố."),
      choice("Tìm chi tiết", { ask: "Ai bảy tuổi?" }, ["Nam's brother", "Nam's sister", "Nam", "Nam's mother"], "“My brother is seven”: em trai bảy tuổi. Em gái ba tuổi."),
      choice("Hiểu cả bài", { ask: "Câu nào đúng với bài?" }, ["Nam has one sister.", "Nam has two brothers.", "Nam is seven.", "Nam's father is a cook."],
        "Nam có một em trai và một em gái. Bảy là tuổi của em trai, còn nấu ăn là nghề của mẹ."),
      write("There is và there are", DIEN, "There ___ five people in my family.", ["are"], "“Five people” là số nhiều nên dùng “there are”."),
    ],
  },
  {
    id: "doc-a1-4", skill: "doc", level: "A1", topic: "doi-song",
    title: "Phòng của Linh",
    hook: "There is a ___ in my room.",
    tip: {
      text: "Bài tả căn phòng thường nói có gì trước, rồi mới nói vật đó nằm đâu. Gạch chân ba chữ “on, in, under” khi đọc.",
      examples: [["The lamp is on the table.", "Cái đèn ở trên bàn."], ["The box is under the table.", "Cái hộp ở dưới bàn."]],
    },
    passage: {
      form: "trang-web", title: "My room",
      body: ["This is my room. It is small but clean.", "There is a bed, a desk and a chair. My computer is on the desk.", "My cat sleeps under the bed."],
    },
    items: [
      choice("Tìm chi tiết", { ask: "Phòng của Linh thế nào?" }, ["small and clean", "big and old", "small and dirty", "big and clean"],
        "“It is small but clean” là nhỏ nhưng sạch."),
      choice("Tìm chi tiết", { ask: "Máy tính ở đâu?" }, ["on the desk", "on the bed", "under the desk", "on the chair"], "“My computer is on the desk”: máy tính ở trên bàn."),
      choice("Tìm chi tiết", { ask: "Con mèo ngủ ở đâu?" }, ["under the bed", "on the bed", "on the chair", "under the desk"], "“My cat sleeps under the bed”: mèo ngủ dưới gầm giường."),
      choice("Hiểu cả bài", { ask: "Bài không nhắc tới thứ nào?" }, ["a phone", "a bed", "a chair", "a computer"], "Phòng có giường, bàn, ghế và máy tính. Không có chỗ nào nói tới điện thoại."),
      write("Giới từ chỉ chỗ", DIEN, "My computer is ___ the desk.", ["on"], "Vật nằm trên một mặt phẳng thì dùng “on”."),
    ],
  },
  {
    id: "doc-a1-5", skill: "doc", level: "A1", topic: "mua-sam",
    title: "Thực đơn quán nhỏ",
    hook: "The ___ is very good here.",
    tip: {
      text: "Đọc thực đơn thì nhìn theo hàng ngang: tên món bên trái, giá bên phải. “Open” là mở cửa, hai giờ đi kèm là giờ mở và giờ đóng.",
      examples: [["Two eggs, please.", "Cho hai quả trứng."], ["We close at ten.", "Chúng tôi đóng cửa lúc mười giờ."]],
    },
    passage: {
      form: "trang-web", title: "Food and drinks", body: ["Open every day, 7:00 to 20:00."],
      table: [["Food and drinks", "Price"], ["Chicken and rice", "$3"], ["Noodle soup", "$2"], ["Bread and egg", "$1"], ["Orange juice", "$2"], ["Tea", "$1"]],
    },
    items: [
      choice("Đọc bảng", { ask: "Món nào giá ba đô la?" }, ["chicken and rice", "noodle soup", "tea", "bread and egg"], "Hàng “Chicken and rice” ghi giá $3: cơm gà."),
      choice("Đọc bảng", { ask: "Bạn gọi mì nước và nước cam. Hết bao nhiêu tiền?" }, ["$4", "$3", "$2", "$5"], "“Noodle soup” $2, “orange juice” $2. Cộng lại là $4."),
      choice("Tìm chi tiết", { ask: "Quán mở cửa lúc mấy giờ?" }, ["7:00", "8:00", "20:00", "17:00"], "“Open every day, 7:00 to 20:00” là mở từ bảy giờ sáng tới tám giờ tối."),
      choice("Đọc bảng", { ask: "Bạn chỉ có một đô la. Bạn mua được gì?" }, ["tea", "orange juice", "noodle soup", "chicken and rice"], "Trong bốn thứ này chỉ có trà giá $1."),
      write("Số nhiều", DIEN, "Noodle soup is two ___.", ["dollars"], "Hai đô la trở lên thì thêm “s”: “two dollars”."),
    ],
  },
  {
    id: "doc-a1-6", skill: "doc", level: "A1", topic: "doi-song",
    title: "Một ngày của Huy",
    hook: "In the ___, I read a book.",
    tip: {
      text: "Bài kể một ngày thường đi theo thứ tự giờ. Mỗi lần thấy “at” kèm một số là sang một việc mới.",
      examples: [["I have lunch at twelve.", "Tôi ăn trưa lúc mười hai giờ."], ["She goes home at five.", "Cô ấy về nhà lúc năm giờ."]],
    },
    passage: {
      form: "trang-web", title: "A day with Huy",
      body: ["Huy gets up at six. He has breakfast with his mother.", "He goes to school by bike at seven. School finishes at four.", "In the evening, he does his homework and watches TV. He goes to bed at ten."],
    },
    items: [
      choice("Tìm chi tiết", { ask: "Huy ăn sáng với ai?" }, ["his mother", "his father", "his friends", "nobody"], "“He has breakfast with his mother”: ăn sáng với mẹ."),
      choice("Tìm chi tiết", { ask: "Huy đi học bằng gì?" }, ["by bike", "by bus", "on foot", "by car"], "“He goes to school by bike”: đi học bằng xe đạp."),
      choice("Thứ tự việc", { ask: "Việc nào Huy làm vào buổi tối?" }, ["He does his homework.", "He has breakfast.", "He goes to school.", "He gets up."],
        "Câu cuối bắt đầu bằng “In the evening”: buổi tối Huy làm bài tập và xem TV."),
      choice("Tìm chi tiết", { ask: "Mười giờ tối Huy làm gì?" }, ["He goes to bed.", "He watches TV.", "He gets up.", "He goes to school."], "“He goes to bed at ten”: đi ngủ lúc mười giờ."),
      write("Phương tiện đi lại", DIEN, "He goes to school ___ bike.", ["by"], "Đi bằng xe gì thì dùng “by”."),
    ],
  },
  {
    id: "doc-a1-7", skill: "doc", level: "A1", topic: "mua-sam",
    title: "Tờ báo giảm giá",
    hook: "This hat is on ___ today.",
    tip: {
      text: "Tờ quảng cáo viết rất ngắn, bỏ bớt chữ. Hãy tìm ba thứ: món gì, giá bao nhiêu, tới hôm nào. “Not” đổi hẳn nghĩa, nên đừng đọc lướt qua.",
      examples: [["Bags are on sale.", "Túi đang giảm giá."], ["Only today!", "Chỉ hôm nay thôi!"]],
    },
    passage: { form: "quang-cao", title: "SALE this weekend", body: ["All T-shirts: $5. All hats: $3.", "Shoes are not on sale.", "Saturday and Sunday only. Open 9:00 to 18:00."] },
    items: [
      choice("Tìm chi tiết", { ask: "Mũ giá bao nhiêu?" }, ["$3", "$5", "$9", "$18"], "“All hats: $3” là mọi cái mũ đều ba đô la."),
      choice("Hiểu câu phủ định", { ask: "Món nào không giảm giá?" }, ["shoes", "hats", "T-shirts", "hats and T-shirts"], "“Shoes are not on sale” là giày không giảm giá."),
      choice("Tìm chi tiết", { ask: "Ngày cuối cùng còn giá này là hôm nào?" }, ["Sunday", "Monday", "Friday", "Wednesday"], "Chỉ giảm thứ Bảy và Chủ nhật, nên ngày cuối là “Sunday”."),
      choice("Hiểu ý câu", { ask: "Chữ “only” ở dòng cuối báo điều gì?" }, ["no other days", "every day", "all month", "only one hat"], "“Only” là chỉ. Ngoài hai ngày đó thì không có giá này."),
      write("Câu phủ định", DIEN, "Shoes are ___ on sale.", ["not"], "Thêm “not” sau “are” để nói không."),
    ],
  },
  {
    id: "doc-a1-8", skill: "doc", level: "A1", topic: "du-lich",
    title: "Đường tới nhà bạn",
    hook: "Get off the bus at the ___.",
    tip: {
      text: "Tin chỉ đường có các con số khác nhau: số nhà, số xe, số phút, giờ hẹn. Đọc chữ đứng cạnh số để biết đó là số gì.",
      examples: [["Take bus 3.", "Đi xe buýt số 3."], ["My house is behind the bank.", "Nhà tôi ở sau ngân hàng."]],
    },
    passage: {
      form: "tin-nhan",
      body: ["Hi Tom! My house is at 12 Green Street.", "Take bus 8 and get off at the park. Walk straight for five minutes.", "My house is opposite the school. It has a red door. See you at 6!"],
    },
    items: [
      choice("Tìm chi tiết", { ask: "Tom đi xe buýt số mấy?" }, ["8", "12", "5", "6"], "“Take bus 8” là đi xe số 8. Số 12 là số nhà, 5 là số phút đi bộ, 6 là giờ hẹn."),
      choice("Tìm chi tiết", { ask: "Tom xuống xe ở đâu?" }, ["at the park", "at the school", "at the station", "at the bank"], "“Get off at the park” là xuống xe ở công viên."),
      choice("Tìm chi tiết", { ask: "Cửa nhà màu gì?" }, ["red", "green", "blue", "white"], "“It has a red door”: cửa màu đỏ. “Green” chỉ là tên con đường."),
      choice("Giới từ chỉ chỗ", { ask: "Nhà nằm ở đâu?" }, ["opposite the school", "next to the park", "behind the school", "in the park"], "“Opposite” là đối diện, bên kia đường."),
      write("Từ trong bài", DIEN, "My house has a red ___.", ["door"], "“Door” là cửa ra vào."),
    ],
  },
];
