import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-7";

export const de7Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "doi-song", [
    p5("Giới từ", "Turn left ___ the hospital, and you will see our office.", ["at", "on", "in", "of"], "Chỉ một điểm trên đường để rẽ thì dùng “at”: “turn left at the hospital”."),
    p5("Đại từ", "The doctor washed ___ hands before the operation.", ["her", "hers", "she", "herself"], "Trước danh từ “hands” cần từ chỉ sở hữu: “her hands”."),
    p5("Thì của động từ", "The builders ___ the roof last week.", ["finished", "finish", "will finish", "are finishing"], "“Last week” là chuyện đã xong nên dùng quá khứ: “finished”."),
    p5("Loại từ", "The rooms in the new clinic are bright and ___.", ["modern", "modernly", "modernize", "modernity"], "Nối với tính từ “bright” cũng phải là tính từ: “modern”."),
    p5("So sánh", "It was the ___ winter in forty years, so the builders stopped working.", ["coldest", "colder", "cold", "most cold"], "“In forty years” so với mọi mùa đông trong bốn mươi năm nên dùng so sánh nhất: “coldest”."),
    p5("Vốn từ", "Take this ___ to the pharmacy to get your medicine.", ["prescription", "reception", "description", "subscription"], "Tờ giấy bác sĩ ghi thuốc là “prescription”."),
    p5("Từ nối", "Please call us ___ you cannot come to your appointment.", ["if", "so", "but", "or"], "“If you cannot come” là nếu không đến được."),
    p5("Động từ khuyết thiếu", "Visitors ___ wear a helmet on the building site.", ["must", "are", "have", "does"], "Trước động từ nguyên thể “wear” cần “must”: bắt buộc phải đội."),
    p5("Lượng từ", "There are only ___ seats left for the talk.", ["a few", "a little", "much", "any"], "“Seats” đếm được, số nhiều, nên dùng “a few”."),
    p5("Vốn từ", "The elevator is broken, so please use the ___.", ["stairs", "stars", "stories", "stones"], "Thang máy hỏng thì đi cầu thang bộ: “stairs”."),
  ]),
  unit(S, "p5", 2, "B1", "doi-song", [
    p5("Câu bị động", "The house ___ in 1920 and has never been sold.", ["was built", "built", "is built", "has built"], "Nhà được xây, lại có mốc 1920, nên dùng bị động quá khứ: “was built”."),
    p5("Vốn từ", "The nurse asked me to ___ out a form.", ["fill", "feel", "fall", "file"], "“Fill out a form” là điền vào tờ đơn."),
    p5("Loại từ", "The surgeon gave a clear ___ of the operation.", ["explanation", "explain", "explained", "explanatory"], "Sau “a clear” cần danh từ: “explanation”."),
    p5("Dạng V-ing", "The family is thinking about ___ a bigger house.", ["buying", "buy", "to buy", "bought"], "Sau giới từ “about” dùng V-ing: “buying”."),
    p5("Giới từ", "Please sit down. The speaker will be here ___ ten minutes.", ["in", "since", "at", "of"], "“In ten minutes” là mười phút nữa."),
    p5("Đại từ quan hệ", "The architect ___ designed the library lives next door.", ["who", "whose", "whom", "which"], "Thay cho người và làm chủ ngữ của “designed” thì dùng “who”."),
    p5("Từ nối", "___ the rain, the workers finished the wall.", ["Despite", "Although", "Because", "However"], "Sau chỗ trống chỉ có danh từ “the rain” nên dùng “Despite”. “Although” phải đi với cả câu."),
    p5("Vốn từ", "You need to ___ an appointment before you can see Dr. Lee.", ["make", "do", "give", "say"], "Tiếng Anh nói “make an appointment” là đặt lịch hẹn."),
    p5("Câu điều kiện", "If the rent ___ any higher, we will have to move.", ["goes", "will go", "went", "going"], "Vế chính có “will” thì vế “if” dùng hiện tại đơn: “goes”."),
    p5("Loại từ", "The conference hotel is ___ full this week.", ["completely", "complete", "completion", "completing"], "Bổ nghĩa cho tính từ “full” cần trạng từ: “completely”."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The ___ of the old station will take three years.", ["restoration", "restore", "restored", "restorable"], "Giữa “the” và “of” cần danh từ: “restoration” là việc khôi phục."),
    p5("Vốn từ", "The buyers made an ___ on the house, but the owner refused it.", ["offer", "order", "error", "origin"], "“Make an offer on a house” là ra giá mua nhà."),
    p5("Phân từ", "___ near the station, the clinic is easy to reach.", ["Located", "Locating", "Location", "To locate"], "Phòng khám được đặt ở gần ga: dùng phân từ bị động “Located”."),
    p5("Giới từ", "Dr. Haddad specializes ___ heart disease.", ["in", "on", "at", "for"], "“Specialize in” là chuyên về."),
    p5("Câu ước", "The tenants wish they ___ the contract before they signed it.", ["had read", "have read", "are reading", "will read"], "Tiếc một việc trong quá khứ thì sau “wish” dùng “had read”."),
    p5("Vốn từ", "Please ___ your registration for the conference by March 3.", ["confirm", "conform", "confront", "comfort"], "“Confirm your registration” là xác nhận việc đăng ký."),
    p5("Đảo ngữ", "Under no circumstances ___ patients leave without signing this form.", ["should", "are", "being", "were"], "“Under no circumstances” đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ: “should patients leave”."),
    p5("Từ nối", "The building is safe; ___, the elevator needs some repairs.", ["however", "although", "despite", "whereas"], "Đứng sau dấu chấm phẩy và trước dấu phẩy, nối hai câu trái ý: “however”."),
    p5("Thì của động từ", "By the time the doctor arrived, the pain ___.", ["had stopped", "has stopped", "stops", "is stopping"], "Hết đau trước khi bác sĩ tới, việc xảy ra trước trong quá khứ: “had stopped”."),
    p5("Vốn từ", "The company signed a five-year ___ for the office space.", ["lease", "leash", "league", "lens"], "“A five-year lease” là hợp đồng thuê năm năm."),
  ]),

  unit(S, "p6", 1, "A2", "suc-khoe", blanks({
    form: "thong-bao", title: "Before you see the doctor",
    body: ["Please arrive ten minutes [1] your appointment. Bring your insurance card and a list of all the medicines that you take.",
      "If you have a cold, please wear a mask. [2] They are next to the front door, and they are free.",
      "The doctor may be a little [3]. Some patients need more time than others, and one day, that patient may be you. [4] you for waiting."],
  }, [
    ["Giới từ", ["before", "ago", "until", "during"], "Đến sớm mười phút: “ten minutes before your appointment”."],
    ["Chọn câu", ["We have some for our patients.", "The front door is made of glass.", "Colds are common in winter.", "Please do not park here."], "Câu sau nói “They are next to the front door, and they are free”, nên câu này phải nhắc tới mấy cái khẩu trang: “some”."],
    ["Loại từ", ["late", "lately", "lateness", "latest"], "Sau “be a little” cần tính từ: “late” là trễ. “Lately” là dạo này."],
    ["Dạng động từ", ["Thank", "Thanks", "Thanking", "To thank"], "Trước “you” dùng “Thank you”. “Thanks” thì không có “you” theo sau."],
  ])),
  unit(S, "p6", 2, "B1", "doi-song", blanks({
    form: "email", title: "New windows in May", meta: [["From", "Paula Stern, Stern Properties"], ["To", "Everyone at 40 Linden Street"]],
    body: ["Dear neighbors,", "The windows in our building are as old as the building itself, and you can [1] it every winter. In May, all of them will finally be replaced.",
      "The workers will need about three hours for each apartment. [2] You will find the day and time for yours on the list next to the mailboxes. If you cannot be at home, please leave your key [3] Mr. Dunn on the ground floor.",
      "Please move your plants and furniture away from the windows the evening before. The new ones are much thicker, so your rooms will be warmer and your heating bills [4].", "Paula Stern"],
  }, [
    ["Vốn từ", ["feel", "fill", "fell", "file"], "Cửa sổ cũ thì mùa đông thấy lạnh ngay: “you can feel it”."],
    ["Chọn câu", ["They will do two apartments every day.", "The building has a red door.", "The mailboxes were painted in April.", "Mr. Dunn has lived here for years."], "“They” là đội thợ vừa nhắc. Mỗi ngày làm hai căn, nên câu sau mới bảo xem ngày giờ của nhà mình."],
    ["Giới từ", ["with", "of", "into", "during"], "“Leave your key with somebody” là gửi chìa khóa cho ai giữ."],
    ["So sánh", ["lower", "lowly", "lowness", "more low"], "Song song với “warmer”: phòng ấm hơn, tiền sưởi thấp hơn, “lower”."],
  ])),
  unit(S, "p6", 3, "B1", "cong-viec", blanks({
    form: "bai-bao", title: "A conference for people who hate conferences",
    body: ["Next month, two hundred engineers will meet in Ghent for a very unusual conference. There are no speakers, no slides, and no program. “The best part of every conference is the coffee break,” says organizer Femke Maes. “[1] we decided to leave out the rest.”",
      "On the first morning, everyone writes a question on a card and pins it to a wall. [2] People with similar questions then go for a walk together or sit down around a table. If a conversation is [3], you are allowed to leave without saying why.",
      "It seems to work. This year, the tickets were sold out [4] four hours."],
  }, [
    ["Từ nối", ["So", "Although", "Unless", "Or"], "Giờ giải lao là phần hay nhất, vì vậy họ bỏ hết phần còn lại: “So”."],
    ["Chọn câu", ["By nine o'clock, the wall is full.", "Ghent has many old bridges.", "The slides are sent by e-mail.", "Engineers often work at night."], "Câu trước là ghim thẻ lên tường, câu sau là tìm người có câu hỏi giống mình, nên câu hợp nhất nói bức tường đã đầy thẻ."],
    ["Phân từ", ["boring", "bored", "bore", "boredom"], "Cuộc nói chuyện gây chán thì dùng “boring”. “Bored” tả người thấy chán."],
    ["Giới từ", ["within", "since", "until", "among"], "“Within four hours” là chỉ trong bốn tiếng."],
  ])),
  unit(S, "p6", 4, "B2", "doi-song", blanks({
    form: "email", title: "Your offer for 12 Mill Lane", meta: [["From", "Samuel Boateng"], ["To", "Emi Nakagawa"]],
    body: ["Dear Ms. Nakagawa,", "I am pleased to inform you that the owners have [1] your offer for the house at 12 Mill Lane. They loved your letter about the old oven, and they hope that you will bake in it.",
      "As we discussed, the sale depends on the result of the inspection. [2] Should he find any serious problems, you may ask for a lower price or withdraw your offer [3] any cost.",
      "If all goes well, we can sign the contract on October 20. Please let me know whether that date is [4] for you.", "Samuel Boateng"],
  }, [
    ["Vốn từ", ["accepted", "excepted", "accessed", "adapted"], "“Accept an offer” là đồng ý với giá người mua đưa ra."],
    ["Chọn câu", ["An engineer will look at the house on October 4.", "Mill Lane is a quiet street with old trees.", "The contract has already been signed.", "The owners moved there in 1988."], "Câu sau viết “Should he find any serious problems”: “he” phải là người đi kiểm tra căn nhà."],
    ["Giới từ", ["without", "except", "unless", "instead"], "“Without any cost” là không mất đồng nào."],
    ["Loại từ", ["convenient", "convenience", "conveniently", "convene"], "Sau “is” cần tính từ: “convenient” là tiện cho bà."],
  ])),

  unit(S, "p7", 1, "A2", "suc-khoe", questions([
    ["Chi tiết", "What should people do if they need medicine at night?", ["Ring a bell", "Call a doctor", "Go to another pharmacy", "Wait until the morning"], "“Ring the bell on the left.”"],
    ["Chi tiết", "When does the pharmacy close on Saturday?", ["At 1 p.m.", "At 7 p.m.", "At 9 a.m.", "At 8 a.m."], "“Saturday, 9 a.m. to 1 p.m.”: thứ Bảy đóng cửa lúc một giờ chiều."],
  ], { passage: { form: "thong-bao", title: "Green Cross Pharmacy", body: ["Monday to Friday, 8 a.m. to 7 p.m. Saturday, 9 a.m. to 1 p.m.", "Do you need medicine at night? Ring the bell on the left. Someone sleeps upstairs, so please be patient.", "And please ring only if you are really ill. Last night, somebody wanted chewing gum."] } })),
  unit(S, "p7", 2, "A2", "doi-song", questions([
    ["Vấn đề", "Why can the two people not find each other?", ["They are on different streets", "They are waiting at different times", "The building has no number", "It is too dark"], "Ông hỏi “Are you on Park Street or on Park Road?” Hai người đứng ở hai con đường khác nhau."],
    ["Hàm ý", "At 5:06, what does Ms. Moreau most likely mean when she writes, “Oh no”?", ["She has noticed her mistake", "She does not like the house", "She has lost her phone", "She wants to go home"], "Nghe hỏi tên đường, cô nhận ra mình đứng nhầm đường."],
  ], { passage: { form: "tin-nhan", body: ["Lea Moreau (5:02): Hi, I'm in front of number 14, but nobody is here. You said five o'clock, didn't you?", "Tom Becker (5:03): I'm in front of number 14, too. What can you see?", "Lea Moreau (5:04): A blue door and a flower shop.", "Tom Becker (5:05): There's no flower shop here. Are you on Park Street or on Park Road?", "Lea Moreau (5:06): Oh no.", "Tom Becker (5:07): Don't worry. It's a ten-minute walk. The apartment won't run away."] } })),
  unit(S, "p7", 3, "A2", "suc-khoe", questions([
    ["Chi tiết", "Which talk can visitors no longer join?", ["Food for Strong Bones", "Better Sleep", "Talking to Children", "Living with Pain"], "“The talk in the Green Room is already full.” Bảng ghi phòng Green là bài nói về thức ăn cho xương."],
    ["Chi tiết", "Where will the talk about pain take place?", ["In the Red Room", "In the Blue Room", "In the Green Room", "In the garden"], "Dòng “Living with Pain” trong bảng ghi phòng Red."],
  ], { passage: { form: "lich", title: "Health Saturday at the town hall", body: ["All talks are free, and so is the coffee. The talk in the Green Room is already full."], table: [["Time", "Talk", "Room"], ["9:00", "Better Sleep", "Blue"], ["10:30", "Food for Strong Bones", "Green"], ["1:00", "Talking to Children", "Blue"], ["2:30", "Living with Pain", "Red"]] } })),
  unit(S, "p7", 4, "B1", "doi-song", questions([
    ["Mục đích bài", "Why did Mr. Baranov write the e-mail?", ["To ask if he may paint a room", "To say that he is moving out", "To complain about the noise", "To ask for a lower rent"], "“Would you let me paint it yellow?”: xin phép sơn lại bếp."],
    ["Chi tiết", "What does Mr. Baranov promise?", ["To bring back the old color if he leaves", "To hire a professional painter", "To stay for two more years", "To buy a new lamp"], "“If I ever move out, I will paint it gray again.”"],
  ], { passage: { form: "email", title: "A yellow kitchen", meta: [["From", "Igor Baranov"], ["To", "Mrs. Whitlock"]], body: ["Dear Mrs. Whitlock,", "I have lived in your apartment for two years, and I am very happy here. There is only one thing. The kitchen is gray, and from November to March, so am I.", "Would you let me paint it yellow? I would buy the paint and do the work myself. My father was a painter, so I know how to hold a brush. If I ever move out, I will paint it gray again.", "I have attached a picture of the color. It is called Morning Butter.", "Igor Baranov"] } })),
  unit(S, "p7", 5, "B1", "doi-song", questions([
    ["Ý chính", "What does the company offer?", ["A walk through a house plan in full size", "Furniture at low prices", "A course for builders", "Help with moving boxes"], "Công ty vẽ bản thiết kế lên sàn đúng cỡ thật để khách đi thử."],
    ["Chi tiết", "What do customers have to send?", ["Their plans", "A family photo", "Their old key", "A list of furniture"], "“Send us your plans.”"],
    ["Chi tiết", "How long does a visit last?", ["Two hours", "A whole day", "Eighteen minutes", "Until May"], "“A visit lasts two hours and costs $180.”"],
  ], { passage: { form: "trang-web", title: "Walk through your house before it exists", body: ["Most people see their new house for the first time when it is too late to change it. With us, you can walk through it before the first stone is laid.", "Send us your plans. We draw them on the floor of our hall in full size, with white tape. Then we bring in beds, tables, and cupboards on wheels. You will open a door and notice that it hits the refrigerator. Better now than in May.", "A visit lasts two hours and costs $180. Bring the whole family, and above all, bring the person who cooks."] } })),
  unit(S, "p7", 6, "B1", "suc-khoe", questions([
    ["Người đọc", "For whom was the text most likely written?", ["A patient who is going home", "A nurse who is new", "A visitor who is waiting", "A person who wants to become a doctor"], "“You may go home today” và chuyện chăm cái đầu gối: dành cho người vừa mổ xong."],
    ["Chi tiết", "What should the reader do every hour?", ["Walk a little", "Put ice on the knee", "Take medicine", "Call the clinic"], "“Walk a little every hour, even if you do not feel like it.”"],
    ["Chi tiết", "When should the reader call the clinic?", ["If the pain gets worse", "If the knee turns blue", "If it is time to eat", "If somebody visits"], "“Call us at once if you have a fever or if the pain gets worse.” Đầu gối bầm xanh là bình thường."],
  ], { passage: { form: "phieu", title: "After your knee operation", body: ["You may go home today, but please do not drive. Somebody should stay with you tonight.", "Your knee will be thick and blue for about a week. That is normal. Put ice on it for fifteen minutes, four times a day. Walk a little every hour, even if you do not feel like it.", "Call us at once if you have a fever or if the pain gets worse. You will not be bothering us. Dr. Osman answers the phone until ten, and after that, the night nurse does."] } })),
  unit(S, "p7", 7, "B1", "suc-khoe", questions([
    ["Ý chính", "What did Mr. Aaberg realize in the hospital?", ["He had not thought about patients who lie down", "The doctors had too little time", "He wanted to change his job", "The building was too small"], "Nằm trên giường ông mới thấy đèn chói thẳng vào mắt và cửa sổ quá cao."],
    ["Chi tiết", "What do the people in his office have to do first?", ["Spend a day in a bed", "Work as a nurse", "Visit eleven hospitals", "Paint a ceiling"], "Không ai được thiết kế phòng bệnh “without lying in a bed for a full day first”."],
    ["Suy luận", "What is true about the newest rooms?", ["Patients can look outside from their beds", "They have no lamps", "They are cheaper to build", "They are on the ground floor"], "Cửa sổ “start at the height of a pillow”: nằm vẫn nhìn ra ngoài được."],
  ], { passage: { form: "bai-bao", title: "The architect who broke his leg", body: ["Architect Nils Aaberg had designed eleven hospitals. Then he broke his leg and had to spend nine days in one of them.", "“I lay there and looked at the ceiling,” he says. “I had drawn that ceiling, and I had never once thought about it. The lamp shone straight into my eyes. The window was lovely, but you could see out of it only if you were standing up.”", "Today, nobody in his office is allowed to design a hospital room without lying in a bed for a full day first. His newest rooms have soft light from the side and windows that start at the height of a pillow. “Breaking my leg was the best training I ever had,” he says."] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To prepare neighbors for building work", "To invite neighbors to a party", "To sell apartments", "To look for workers"], "Bà báo trước sẽ xây trường mẫu giáo và sáu tuần đầu sẽ ồn."],
    ["Chi tiết", "What does Ms. Ribeiro promise?", ["There will be no work on weekends", "The work will take six weeks", "The street will be closed", "The trucks will come at night"], "“We will not start before eight, and we will not work on weekends.”"],
    ["Chi tiết", "What can people who work at night get?", ["A free hotel room", "Extra money", "A new door", "A ride to work"], "Khách sạn Luna “will give them a quiet room free of charge”."],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Nurses and bakers need their rest, too.”", ["[3]", "[1]", "[2]", "[4]"], "Y tá và thợ bánh là người làm đêm. Câu này đứng ngay sau câu nhắc người làm đêm, ngủ ngày."],
  ], { passage: { form: "email", title: "It will be loud, and I am sorry", meta: [["From", "Marta Ribeiro, Ribeiro Construction"], ["To", "Residents of Fig Street"]], body: ["Dear neighbors,", "On Monday, we will begin to build a kindergarten at the end of your street. [1] It will take ten months, and for the first six weeks, it will be loud. I would rather tell you now than let you find out at eight in the morning.", "Here is what we promise. We will not start before eight, and we will not work on weekends. [2] Our trucks will use Harbor Road, so your children can still play in front of the house. If somebody in your family works at night and sleeps during the day, please let me know. [3] We have an agreement with the Hotel Luna, which will give them a quiet room free of charge.", "My number is 555-0142. It does not ring in an office. It rings in my pocket. [4]", "Marta Ribeiro"] } })),
  unit(S, "p7", 9, "B2", "suc-khoe", questions([
    ["Ý chính", "What is the article mainly about?", ["A simple way to make waiting easier", "A shortage of doctors", "A new café in a clinic", "A machine that calls patients"], "Phòng khám treo bảng ghi thật là bác sĩ trễ bao lâu, và người ta bớt bực."],
    ["Chi tiết", "What did the clinic try first?", ["Hiring another doctor", "Hanging up a board", "Serving coffee", "Moving to a bigger building"], "“They hired another doctor and opened earlier.”"],
    ["Suy luận", "What is suggested about the café?", ["It has more customers than before", "It belongs to Dr. Khan", "It opens later now", "It has its own board"], "Quán “has hired a second waiter”: khách đông hơn nên phải thêm người."],
    ["Vốn từ trong bài", "The word “dropped” in paragraph 3 is closest in meaning to", ["decreased", "broken", "delivered", "forgotten"], "Số lời than “had dropped by two-thirds” là đã giảm: “decreased”."],
  ], { passage: { form: "bai-bao", title: "The truth about waiting", body: ["Nobody likes to wait at the doctor's. But what people hate most, a clinic in Leeds has found, is not knowing how long it will take.", "For years, the staff had tried to make the wait shorter. They hired another doctor and opened earlier. The complaints did not stop. Then Amy Doyle, the youngest receptionist, had an idea. She hung up a board and wrote on it: “Dr. Khan is fifty minutes late. Go and have a coffee. We will call you.”", "Within a month, complaints had dropped by two-thirds, although people waited just as long as before. The café across the street has hired a second waiter. “We treated the wait as our secret,” says Dr. Khan. “Amy treated it as the patients' time.” People from other clinics have come to see the board. Most of them are disappointed at first. It is just a board."] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "What is the problem?", ["A delivery came too early", "A truck broke down", "A worker is ill", "The boots are the wrong size"], "“The concrete truck is already here. It was ordered for nine.”"],
    ["Hàm ý", "At 6:42, what does Ms. Lindgren most likely mean when she writes, “Me and a cat”?", ["She has nobody to help her", "She is taking care of an animal", "She is not at work yet", "She has found the driver"], "Ông Said hỏi ai đang ở công trường. Chỉ có cô và một con mèo, tức là chưa có ai phụ."],
    ["Chi tiết", "Why do they have to hurry?", ["The concrete will get hard", "It is going to rain", "The street will be closed", "The driver has another job"], "“It gets hard after ninety minutes.”"],
    ["Chi tiết", "What does the driver want?", ["Something to eat", "A pair of boots", "More money", "A signature"], "“He'll help us if somebody brings him breakfast.”"],
  ], { passage: { form: "tin-nhan", body: ["Sofia Lindgren (6:40): The concrete truck is already here. It was ordered for nine.", "Omar Said (6:41): Oh no. It gets hard after ninety minutes. Who else is on the site?", "Sofia Lindgren (6:42): Me and a cat.", "Omar Said (6:43): I can be there at seven with my brother.", "Peter Novak (6:44): I live around the corner. Give me ten minutes. Do we have enough boots?", "Sofia Lindgren (6:45): Four pairs. And I've talked to the driver. He'll help us if somebody brings him breakfast.", "Omar Said (6:46): What does he like?", "Sofia Lindgren (6:47): He says anything with eggs.", "Peter Novak (6:48): My husband is already cooking."] } })),

  unit(S, "p7", 11, "B1", "doi-song", questions([
    ["Chi tiết", "What is true about all of the apartments?", ["Heating is included in the rent", "They have an elevator", "They have a balcony", "They are free right now"], "“Heating is included in the rent.”"],
    ["Nối hai bài", "Which apartment has Ms. Holm most likely chosen?", ["The one on Canal Street", "The one on Mill Street", "The one on Bridge Street", "The one on Tower Street"], "Mẹ cô không leo cầu thang được, cha cô cần chỗ trồng rau: chỉ căn ở Canal Street nằm tầng trệt và có vườn."],
    ["Chi tiết", "What are Ms. Holm's parents doing?", ["Selling their farm", "Buying a car", "Looking for work", "Opening a shop"], "“They are both over eighty, and they are selling their farm.”"],
    ["Nối hai bài", "How much is the rent for the apartment?", ["$900", "$650", "$780", "$1,100"], "Căn ở Canal Street giá 900 đô, dưới mức 950 đô cha mẹ cô trả được."],
    ["Chi tiết", "What does Ms. Holm ask about?", ["A bus stop", "A garage", "A school", "The neighbors"], "“Is there a bus stop nearby? They have just stopped driving.”"],
  ], {
    passage: { form: "trang-web", title: "Riverside Homes: apartments for rent", body: ["All of these apartments will be free from September 1. Heating is included in the rent. Write to us if you would like to visit one."], table: [["Street", "What you get", "Rent"], ["Mill Street", "One room, sixth floor, elevator", "$650"], ["Canal Street", "Two rooms, ground floor, garden", "$900"], ["Bridge Street", "Two rooms, fourth floor, no elevator", "$780"], ["Tower Street", "Three rooms, second floor, balcony", "$1,100"]] },
    more: [{ form: "email", title: "An apartment for my parents", meta: [["From", "Agnes Holm"], ["To", "Riverside Homes"]], body: ["Hello,", "I am looking for an apartment for my parents. They are both over eighty, and they are selling their farm. My mother cannot climb stairs anymore, and my father has never lived a day without growing vegetables. They can pay up to $950.", "I think that I have found the right one on your list. Could we see it on Saturday? My father will bring his own spade, so please don't be surprised.", "Is there a bus stop nearby? They have just stopped driving.", "Agnes Holm"] }],
  })),
  unit(S, "p7", 12, "B2", "cong-viec", questions([
    ["Chi tiết", "According to the web page, what is NOT possible?", ["Getting your money back", "Paying before April 30", "Giving your ticket to a colleague", "Coming for only one day"], "“We cannot return your money.” Ba việc kia trang đều cho phép."],
    ["Nối hai bài", "Which ticket did Mr. Lambert most likely buy?", ["Full Plus", "Full", "One Day", "Student"], "Ông định dự cả ba ngày và mong nhất bữa tối trên thuyền. Chỉ vé Full Plus có bữa đó."],
    ["Nối hai bài", "What is true about Mr. Lambert's payment?", ["He paid ten percent less", "He paid too late", "He still owes money", "His company paid for him"], "Trả trước 30 tháng 4 thì bớt mười phần trăm. Ông trả ngày 12 tháng 4."],
    ["Chi tiết", "Why can Mr. Lambert not attend?", ["He will be in the hospital", "He gets seasick", "He has to design a school", "He missed his train"], "“I will be in the hospital on June 13.”"],
    ["Vốn từ trong bài", "In the e-mail, the word “settle” is closest in meaning to", ["pay", "sit", "calm", "agree"], "“There is nothing more to settle” là không còn khoản nào phải trả: “pay”."],
  ], {
    passage: { form: "trang-web", title: "Healthy Buildings: a conference in Rotterdam, June 14 to 16", body: ["Pay before April 30 and save ten percent. If you cannot come, you may give your ticket to a colleague, but we cannot return your money."], table: [["Ticket", "What is included", "Price"], ["One Day", "Talks on one day, lunch", "$120"], ["Full", "Talks on all three days, lunch", "$290"], ["Full Plus", "Talks on all three days, lunch, dinner on a boat", "$350"], ["Student", "Talks on all three days", "$80"]] },
    more: [{ form: "email", title: "Somebody else will come", meta: [["From", "Hugo Lambert"], ["To", "Conference office"], ["Date", "June 2"]], body: ["Dear organizers,", "I was going to attend all three days of your conference, and I had been looking forward to the evening on the boat most of all. Unfortunately, my doctor has other plans for me. I will be in the hospital on June 13, where I hope to learn whether that building is a healthy one.", "My colleague Dana Petrescu would like to come in my place. She designs schools, she has a thousand questions, and unlike me, she does not get seasick. Could you change the name on the ticket?", "I paid on April 12, so I assume that there is nothing more to settle.", "Hugo Lambert"] }],
  })),
  unit(S, "p7", 13, "B2", "doi-song", questions([
    ["Chi tiết", "According to the report, which part of the house is in good condition?", ["The roof", "The windows", "The electric wires", "The garden"], "Bảng ghi mái nhà: “Good. New in 2019.”"],
    ["Nối hai bài", "What work would cost about $9,000?", ["Replacing the electric wires", "Putting in new windows", "Repairing the roof", "Drying the cellar"], "Bản kiểm tra ghi dây điện nguy hiểm, phải thay trước khi dọn vào. Thợ điện báo giá việc đó khoảng 9.000 đô."],
    ["Chi tiết", "What does Mr. Weber ask?", ["Whether the owner would pay a part", "Whether he can move in earlier", "Whether the piano is for sale", "Whether another house is available"], "“Would the owner be willing to share the cost with us?”"],
    ["Chi tiết", "What does Mr. Falk offer to do?", ["Pay the whole cost", "Do the work himself", "Replace the windows", "Wait for another year"], "“He does not want to share the cost. He wants to pay all of it.”"],
    ["Chi tiết", "What does Mr. Falk want the buyers to do?", ["Keep a tree", "Write to his wife", "Repair the lights", "Pay more quickly"], "“His only request is that you keep the pear tree.”"],
  ], {
    passage: { form: "phieu", title: "Inspection report: 8 Orchard Road", meta: [["Inspector", "Ada Kowalczyk"], ["Date", "March 3"]], body: ["Every part of the house has been checked."], table: [["Part of the house", "Condition"], ["Roof", "Good. New in 2019."], ["Electric wires", "Dangerous. Replace them before anyone moves in."], ["Windows", "Old, but they close."], ["Cellar", "Dry."]] },
    more: [
      { form: "email", title: "We still want it", meta: [["From", "Jonas Weber"], ["To", "Priya Nair"], ["Date", "March 4"]], body: ["Dear Ms. Nair,", "We have read the report, and we still want the house. My wife has already decided where the piano goes.", "But one line in the report keeps us awake. An electrician told us that the work would cost about $9,000. We cannot pay that on top of the price. Would the owner be willing to share the cost with us? We can live with the windows.", "Jonas Weber"] },
      { form: "email", title: "Mr. Falk's answer", meta: [["From", "Priya Nair"], ["To", "Jonas Weber"], ["Date", "March 6"]], body: ["Dear Mr. Weber,", "I spoke to Mr. Falk last night. He was silent for a while. Then he told me that the lights had been acting strangely since his wife was alive, and that he had simply stopped noticing.", "He does not want to share the cost. He wants to pay all of it. His only request is that you keep the pear tree. They planted it on their wedding day.", "The electrician can start on March 15, so you could still move in on April 1.", "Priya Nair"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "doi-song", questions([
    ["Chi tiết", "How much rent will the chosen group pay?", ["One dollar a year", "One dollar a day", "Eight hundred dollars a month", "Nothing for ten months"], "“The town will rent it for one dollar a year to the group with the best idea.”"],
    ["Nối hai bài", "Why was the plan for a concert hall not possible?", ["It would take too long", "It would be too loud", "It would cost too much", "It would need parking"], "Phải xong trong vòng một năm, còn phòng hòa nhạc cần hai năm."],
    ["Nối hai bài", "What was wrong with the plan of Nord Hotels?", ["It would use the green space", "It would take two years", "It would remove the clock", "It was sent too late"], "Trang ghi không được xây gì ở khoảng xanh phía sau. Khách sạn lại muốn làm bãi đậu xe ở đó."],
    ["Nối ba bài", "Which group will get the building?", ["The farmers", "The sports club", "The music school", "The hotel company"], "Còn hai nhóm, một nhóm muốn tường leo núi. Nhóm thắng viết “but everybody eats”, tức là khu chợ của nông dân."],
    ["Chi tiết", "What does Ms. Campos ask the winners to do?", ["Keep some old parts of the hall", "Teach children to swim", "Open in the spring", "Invite the other groups"], "“Please keep the blue tiles, and the clock, if you can.”"],
  ], {
    passage: { form: "trang-web", title: "Who wants a swimming hall?", body: ["The old swimming hall on Kirk Street has been empty since 2011. The town will rent it for one dollar a year to the group with the best idea.", "The new hall has to be useful to people of all ages. All work must be finished within a year. Nothing may be built on the green space behind the hall."] },
    more: [
      { form: "lich", title: "The four ideas", body: ["The council will decide on June 5."], table: [["Idea", "Group", "Time needed"], ["Climbing walls", "Sports club", "8 months"], ["Indoor market", "Farmers of the valley", "10 months"], ["Concert hall", "Music school", "2 years"], ["Hotel with parking behind the hall", "Nord Hotels", "11 months"]] },
      { form: "email", title: "Our decision", meta: [["From", "Beatriz Campos, town council"], ["To", "All four groups"], ["Date", "June 6"]], body: ["Dear all,", "Thank you for your ideas. Two of them broke our rules, so two were left, and we argued about them until midnight.", "In the end, one sentence decided it. “A climbing wall is fun for twenty people at a time,” it said, “but everybody eats.”", "The keys are waiting for you at the town hall. Please keep the blue tiles, and the clock, if you can. I learned to swim under that clock.", "Beatriz Campos"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "suc-khoe", questions([
    ["Mục đích bài", "What is the purpose of the article?", ["To find volunteers", "To thank nurses", "To announce a new hospital", "To give advice to parents"], "Bệnh viện nhi “is looking for grandparents”: tìm người lớn tuổi tới chơi với bệnh nhi."],
    ["Nối hai bài", "What is true about Mr. Salo?", ["He meets the requirements", "He is too old to help", "He has a sick grandchild", "He has not seen a doctor yet"], "Bài báo đòi trên sáu mươi tuổi và có thư bác sĩ. Ông bảy mươi tư tuổi và “My doctor has written the letter.”"],
    ["Vấn đề", "What problem does Mr. Salo mention?", ["He cannot come to the training evening", "He lives too far away", "He is afraid of hospitals", "He has lost his cap"], "Ngày 8 tháng 10 ông đi dự sinh nhật chị ở Oulu, trùng buổi tập huấn."],
    ["Nối ba bài", "How does Ms. Laine solve the problem?", ["She will train him herself", "She will change the date for everyone", "She will send him a film", "She will ask his sister to come"], "“I will train you myself on the following Thursday, at four.”"],
    ["Suy luận", "Why does Ms. Laine ask Mr. Salo to bring his cap?", ["A young patient loves buses", "The rooms are cold", "All volunteers wear one", "She wants to clean it"], "Có cậu bé sáu tuổi chỉ nói về xe buýt. Cái mũ tài xế sẽ làm em vui."],
  ], {
    passage: { form: "bai-bao", title: "Grandparents wanted", body: ["The children's hospital in Turku is looking for grandparents. “Many of our small patients come from far away, and their parents cannot be here all day,” says head nurse Kaisa Laine.", "Volunteers read, play, or simply hold a hand for three hours a week. They must be over sixty, and they need a letter from their doctor that says they are healthy. There will be a training evening on October 8."] },
    more: [
      { form: "email", title: "A bus driver without grandchildren", meta: [["From", "Reino Salo"], ["To", "Kaisa Laine"], ["Date", "October 1"]], body: ["Dear Ms. Laine,", "I am seventy-four. I have no grandchildren, but I drove a school bus for thirty years, and nobody ever cried on it for long. My doctor has written the letter. He says that my heart is fine and my jokes are terrible.", "There is only one problem. On October 8, my sister in Oulu will turn ninety, and I can hardly ask her to do it on another day.", "Reino Salo"] },
      { form: "email", title: "Re: A bus driver without grandchildren", meta: [["From", "Kaisa Laine"], ["To", "Reino Salo"], ["Date", "October 2"]], body: ["Dear Mr. Salo,", "Please go to your sister's party. I will train you myself on the following Thursday, at four.", "There is a boy of six here who has talked about nothing but buses since Sunday. When I told him about you, he wanted to know the number of yours. Do you still have your driver's cap? If so, please bring it.", "Kaisa Laine"] },
    ],
  })),
];
