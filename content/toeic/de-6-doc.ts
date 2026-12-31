import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-6";

export const de6Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "cong-viec", [
    p5("Giới từ", "The tools are kept ___ a metal box under the table.", ["in", "at", "of", "into"], "Đồ nằm trong hộp nên dùng “in a metal box”."),
    p5("Đại từ", "The workers check the machine before ___ turn it on.", ["they", "them", "their", "theirs"], "Trước động từ “turn” cần chủ ngữ: “they”."),
    p5("Thì của động từ", "The factory ___ two thousand cups every day.", ["makes", "is making", "made", "has made"], "“Every day” là việc lặp lại nên dùng hiện tại đơn: “makes”."),
    p5("Loại từ", "Please close the door ___ because guests are sleeping.", ["quietly", "quiet", "quieter", "quietness"], "Bổ nghĩa cho động từ “close” cần trạng từ: “quietly”."),
    p5("So sánh", "The new robot is ___ fast as three people.", ["as", "so", "more", "than"], "“As fast as” là nhanh bằng. Sau chỗ trống đã có “fast as”."),
    p5("Vốn từ", "The hotel ___ is next to the front desk.", ["entrance", "enter", "entering", "entertain"], "Cửa ra vào của khách sạn: “entrance”. “Enter” là động từ."),
    p5("Từ nối", "Wear gloves ___ you clean the oven.", ["when", "that", "what", "which"], "“When you clean the oven” là khi lau lò nướng."),
    p5("Động từ khuyết thiếu", "You ___ not touch the glass because it is very hot.", ["must", "have", "are", "were"], "“Must not” là không được. Kính đang nóng nên cấm chạm vào."),
    p5("Lượng từ", "There is ___ water on the floor near the machine.", ["some", "many", "a few", "several"], "“Water” không đếm được nên dùng “some”. Ba từ kia đi với danh từ đếm được số nhiều."),
    p5("Vốn từ", "The guest asked for an extra ___ because the bed was cold.", ["blanket", "basket", "ticket", "pocket"], "Giường lạnh thì xin thêm chăn: “blanket”."),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Câu bị động", "The broken screen ___ by the end of the day.", ["will be replaced", "will replace", "is replacing", "has replaced"], "Màn hình được thay, nghĩa bị động, và là chuyện sắp tới: “will be replaced”."),
    p5("Vốn từ", "The boxes are too heavy to ___ by hand.", ["lift", "raise up from", "rise", "grow"], "“Lift” là nhấc vật gì lên. “Rise” là tự dâng lên, không có tân ngữ."),
    p5("Loại từ", "The machine needs regular ___ to work well.", ["maintenance", "maintain", "maintained", "maintains"], "Sau tính từ “regular” cần danh từ: “maintenance” là việc bảo trì."),
    p5("Động từ nguyên thể", "Guests are asked ___ their keys at the desk.", ["to leave", "leaving", "leave", "left"], "“Be asked to do something” là được yêu cầu làm gì."),
    p5("Giới từ", "The app was downloaded 5,000 times ___ the first week.", ["during", "while", "until", "among"], "“During the first week” là trong tuần đầu. “While” đi với cả câu."),
    p5("Đại từ quan hệ", "The room ___ we stayed in had a view of the lake.", ["that", "where", "who", "whose"], "Cuối câu đã có “in” nên dùng “that”. Dùng “where” thì phải bỏ “in”."),
    p5("Từ nối", "The workers wear earplugs ___ the noise does not hurt them.", ["so that", "because of", "in spite of", "unlike"], "“So that” chỉ mục đích: để tiếng ồn không hại tai."),
    p5("Vốn từ", "The engineers found a ___ to the problem within an hour.", ["solution", "solving", "solvent", "soloist"], "“A solution to the problem” là cách giải quyết vấn đề."),
    p5("Câu điều kiện", "If the package were lighter, it ___ less to send.", ["would cost", "will cost", "costs", "cost"], "Điều không có thật ở hiện tại: “if… were” thì vế sau dùng “would cost”."),
    p5("Trạng từ", "We called twice, but the front desk has ___ not answered.", ["still", "yet", "already", "else"], "“Has still not answered” là tới giờ vẫn chưa trả lời. “Yet” phải đứng cuối câu: “has not answered yet”."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The company is known for the ___ of its products.", ["durability", "durable", "durably", "endure"], "Sau “the” cần danh từ: “durability” là độ bền."),
    p5("Vốn từ", "The software will ___ detect any errors and correct them.", ["automatically", "accidentally", "apologetically", "architecturally"], "Phần mềm tự động tìm và sửa lỗi: “automatically”. “Accidentally” là lỡ tay."),
    p5("Phân từ", "___ from recycled paper, the boxes can be used many times.", ["Made", "Making", "Make", "To make"], "Hộp được làm từ giấy tái chế, nghĩa bị động nên dùng “Made”."),
    p5("Giới từ", "All employees must comply ___ the new safety rules.", ["with", "to", "by", "for"], "“Comply with” là tuân theo."),
    p5("Thức giả định", "The inspector recommended that the old wires ___ at once.", ["be replaced", "are replaced", "were replaced", "replacing"], "Sau “recommend that” dùng động từ nguyên thể: “be replaced”."),
    p5("Vốn từ", "Due to a ___ of parts, production will stop for two days.", ["shortage", "shortcut", "shorthand", "shortness"], "“A shortage of parts” là thiếu phụ tùng. “Shortcut” là đường tắt."),
    p5("Đảo ngữ", "Not until the guests had left ___ the staff clean the hall.", ["did", "had", "were", "when"], "“Not until…” đứng đầu câu thì vế chính đảo trợ động từ lên trước: “did the staff clean”."),
    p5("Từ nối", "The warehouse can hold 9,000 boxes, ___ of the season.", ["regardless", "although", "however", "whereas"], "“Regardless of” là bất kể: mùa nào cũng chứa được."),
    p5("Thì của động từ", "The team ___ on the design for six months before it was approved.", ["had been working", "has been working", "is working", "works"], "Việc kéo dài tới một lúc trong quá khứ: “had been working”."),
    p5("Vốn từ", "The two machines are nearly ___; only the color is different.", ["identical", "identified", "identity", "idle"], "Chỉ khác màu, tức là gần như giống hệt: “identical”. “Idle” là để không."),
  ]),

  unit(S, "p6", 1, "A2", "du-lich", blanks({
    form: "thong-bao", title: "Welcome to the Birch Hotel",
    body: ["We are happy that you are here. Breakfast is served on the first floor from 6:30 to 10:00. If you have to leave [1], ask us for a breakfast box the evening before.",
      "The pool is on the roof. Please [2] a shower before you swim. Towels are next to the door. [3]",
      "Do you need anything else? [4] nine on the telephone in your room. Someone is always awake."],
  }, [
    ["Trạng từ", ["earlier", "early morning", "soonest", "fast"], "Đi trước giờ ăn sáng: “leave earlier”. “Fast” là nhanh, không phải sớm."],
    ["Vốn từ", ["take", "do", "have to", "bring"], "Tiếng Anh nói “take a shower” là tắm vòi sen."],
    ["Chọn câu", ["You do not need to bring the ones from your bathroom.", "The door is made of glass.", "Breakfast is not included.", "The roof was repaired in May."], "Vừa nói khăn để cạnh cửa hồ bơi, nên câu hợp nhất là không cần mang khăn trong phòng tắm. “The ones” thay cho “towels”."],
    ["Dạng động từ", ["Press", "Pressing", "To press", "Pressed"], "Câu chỉ dẫn bắt đầu bằng động từ nguyên thể: “Press nine”."],
  ])),
  unit(S, "p6", 2, "B1", "cong-viec", blanks({
    form: "email", title: "New shelves in Hall 2", meta: [["From", "Ivana Petrov"], ["To", "Warehouse team"]],
    body: ["Hello, team,", "The new shelves for Hall 2 will arrive on Thursday. Putting them up will take two days, [1] the hall will be closed until Saturday morning.",
      "Before Thursday, everything in Hall 2 has to be moved to Hall 5. Heavy boxes should go on the floor, never on top of [2] ones. [3]",
      "I know that this means extra work for everyone. Those who can stay longer on Wednesday will be paid for the additional hours, and there will be soup. Please tell me by tomorrow [4] you can help."],
  }, [
    ["Từ nối", ["so", "but", "or", "unless"], "Lắp mất hai ngày, vì vậy sảnh đóng cửa: “so”."],
    ["Vốn từ", ["lighter", "louder", "later", "lately"], "Thùng nặng không được đặt lên thùng nhẹ hơn: “lighter ones”."],
    ["Chọn câu", ["Please write the shelf number on every box, too.", "Hall 5 was built before Hall 2.", "The soup will be served cold.", "Saturday is the first day of the month."], "Đoạn này dặn cách chuyển thùng nên câu hợp nhất là thêm một điều dặn nữa: ghi số kệ lên thùng."],
    ["Từ nối", ["whether", "who", "what", "which"], "“Tell me whether you can help” là báo cho tôi biết có giúp được hay không."],
  ])),
  unit(S, "p6", 3, "B1", "cong-nghe", blanks({
    form: "bai-bao", title: "The clock that tells you to stop",
    body: ["Everybody knows how to start working. Stopping is [1]. Two sisters from Porto have now built a clock for people who work at home. At six in the evening, it plays a short song and turns off the desk lamp.",
      "“Our father worked at the kitchen table until midnight,” says Rita Alves, the [2] of the two. “We ate dinner around his papers.” [3]",
      "The sisters expected to sell a few hundred clocks. In the first month alone, they sold nine thousand. Their father has one, too. He [4] it on the kitchen table."],
  }, [
    ["So sánh", ["harder", "harden", "hardly", "hardness"], "So sánh bắt đầu với dừng lại: dừng lại khó hơn, “harder”."],
    ["So sánh", ["older", "old", "eldest than", "oldness"], "Giữa hai người dùng so sánh hơn: “the older of the two”."],
    ["Chọn câu", ["He is the reason why they built the clock.", "The kitchen was painted green.", "Dinner is usually served at eight.", "Porto lies on a river."], "Vừa kể chuyện người cha làm tới nửa đêm, nên câu hợp nhất nói ông chính là lý do có chiếc đồng hồ."],
    ["Thì của động từ", ["keeps", "is keep", "keeping", "to keep"], "Chuyện đang đúng ở hiện tại, chủ ngữ “he” nên dùng “keeps”."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Our visit to your factory", meta: [["From", "Yuki Mori, Northstar Hotels"], ["To", "Anders Lund, Lund Textiles"]],
    body: ["Dear Mr. Lund,", "Thank you for showing us around last Friday. We were impressed by the quality of your towels and, above all, by the pride that your workers [1] in them.",
      "We would like to order 6,000 towels for our three hotels. [2] They should be white, with a thin blue line at one end.",
      "There is only one point that we still need to discuss. Your price list says that goods are paid for in full before delivery. For an order of this size, we would prefer to pay half in advance and the [3] on arrival. Would that be [4] to you?",
      "Yuki Mori"],
  }, [
    ["Vốn từ", ["take", "make", "do", "bring"], "“Take pride in something” là tự hào về cái gì."],
    ["Chọn câu", ["We would need them by the end of September.", "Your factory is close to the station.", "Hotels need a lot of water.", "Last Friday was a rainy day."], "Trước và sau đều nói về đơn hàng, nên câu hợp nhất là thời hạn cần hàng. “Them” là số khăn vừa đặt."],
    ["Đại từ", ["rest", "few", "another", "else"], "“Half in advance and the rest on arrival” là trả trước một nửa, phần còn lại khi nhận hàng."],
    ["Loại từ", ["acceptable", "accept", "accepting", "acceptance"], "Sau “be” cần tính từ: “acceptable to you” là ông chấp nhận được không."],
  ])),

  unit(S, "p7", 1, "A2", "cong-viec", questions([
    ["Chi tiết", "What should workers do first if a machine makes a strange noise?", ["Turn it off", "Call the office", "Open it", "Write a report"], "Bước một: “Turn the machine off.”"],
    ["Chi tiết", "Who is allowed to open a machine?", ["Only the repair team", "Anyone wearing gloves", "The newest worker", "Nobody"], "“Never open a machine yourself. Only the repair team may do that.”"],
  ], { passage: { form: "thong-bao", title: "Strange noise?", body: ["1. Turn the machine off.", "2. Put the red card on it, so that nobody turns it on again.", "3. Call the repair team on 220.", "Never open a machine yourself. Only the repair team may do that. It is better to lose ten minutes than a finger."] } })),
  unit(S, "p7", 2, "A2", "du-lich", questions([
    ["Chi tiết", "What does Mr. Silva need?", ["A baby bed", "A larger room", "A late dinner", "A doctor"], "“Could we have a small bed for our baby?”"],
    ["Hàm ý", "At 7:46, what does the hotel worker most likely mean by “Give me five minutes”?", ["The item will be brought soon", "The guest should wait downstairs", "The desk is about to close", "The phone is not working"], "Khách xin giường em bé, nhân viên nói năm phút nữa, tức là sẽ mang lên ngay."],
  ], { passage: { form: "tin-nhan", body: ["Mr. Silva (7:44): Good evening, this is Bruno Silva in room 318. Could we have a small bed for our baby?", "Front desk (7:46): Of course. Give me five minutes. Would you like a night light as well?", "Mr. Silva (7:47): That would be lovely. She does not like the dark.", "Front desk (7:48): Then I'll bring the one that looks like a moon.", "Mr. Silva (7:58): She is already asleep. Thank you!"] } })),
  unit(S, "p7", 3, "A2", "cong-viec", questions([
    ["Chi tiết", "When will the truck for Lyon leave?", ["At 11:30", "At 8:00", "At 2:15", "At 4:45"], "Dòng Lyon trong bảng ghi 11:30."],
    ["Chi tiết", "What has changed today?", ["The truck to Milan will leave from another gate", "The truck to Ghent is full", "All trucks are late", "Gate 1 is open again"], "“Gate 1 is closed today. The truck to Milan will be at gate 6.”"],
  ], { passage: { form: "lich", title: "Trucks leaving on Wednesday", body: ["Gate 1 is closed today. The truck to Milan will be at gate 6. Drivers, please be here thirty minutes before you leave."], table: [["To", "Time", "Gate"], ["Ghent", "8:00 a.m.", "3"], ["Lyon", "11:30 a.m.", "4"], ["Milan", "2:15 p.m.", "1"], ["Basel", "4:45 p.m.", "3"]] } })),
  unit(S, "p7", 4, "B1", "cong-nghe", questions([
    ["Mục đích bài", "What is the purpose of the e-mail?", ["To report a problem with a product", "To order a second product", "To ask for a job", "To thank a store"], "Bà báo máy hút bụi tự chạy bị lỗi: cứ đi vào phòng tắm rồi đứng yên."],
    ["Chi tiết", "What does Ms. Berger like about the robot?", ["Her cat enjoys it", "It is quiet", "It was cheap", "It is easy to clean"], "“My cat rides on it like a queen.”"],
  ], { passage: { form: "email", title: "My robot has a favorite room", meta: [["From", "Hanna Berger"], ["To", "CleanBot Service"]], body: ["Hello,", "I bought one of your cleaning robots three weeks ago. It does the kitchen perfectly. Then it goes into the bathroom, stops behind the door, and stays there until the battery is empty. It has never seen the living room.", "I have turned it off and on, and I have read the instructions twice. What else can I do?", "I would hate to send it back. My cat rides on it like a queen.", "Hanna Berger"] } })),
  unit(S, "p7", 5, "B1", "du-lich", questions([
    ["Ý chính", "What is special about the hotel?", ["It used to be a factory", "It has only one room", "It is under water", "It is built from ice"], "“Until 1987, workers made umbrellas here”: khách sạn vốn là nhà máy."],
    ["Chi tiết", "What can guests borrow for free?", ["Umbrellas", "Bicycles", "Books", "Boats"], "“Take one of our umbrellas, free of charge.”"],
    ["Chi tiết", "What is true about the rooms?", ["They do not have televisions", "They are very small", "They all face the street", "They have old beds"], "“You won't find a television in your room.”"],
  ], { passage: { form: "trang-web", title: "Hotel Regenschirm", body: ["Until 1987, workers made umbrellas here. Today, the big sewing hall is a restaurant, and guests sleep where the cloth was once stored. We kept the high windows, the iron stairs, and the clock that is always four minutes fast.", "You won't find a television in your room. You will find a very good bed, a desk, and a radio from the old factory office. It still works.", "And if it rains, which it often does, take one of our umbrellas, free of charge. Mrs. Adler, who made the last one in 1987, repairs them every Tuesday in the lobby. Ask her about the red one."] } })),
  unit(S, "p7", 6, "B1", "cong-viec", questions([
    ["Mục đích bài", "Why was the notice written?", ["To explain a new way of working", "To announce a sale", "To describe a lost item", "To invite workers to a party"], "Thông báo cách đổi ca mới: nhân viên tự đổi với nhau qua tấm bảng."],
    ["Chi tiết", "What do workers have to do after they trade shifts?", ["Tell the office", "Ask for permission", "Work on Sunday", "Pay a fee"], "“Then send a short message to the office, so that we know who is here.”"],
    ["Chi tiết", "What is NOT allowed?", ["Working two shifts in a row", "Trading with a friend", "Trading more than once a month", "Using the board at night"], "“Nobody may work two shifts in a row, not even if they want to.”"],
  ], { passage: { form: "thong-bao", title: "Trading shifts just got easier", body: ["Your daughter has a school play on Thursday, and you have the late shift. Until now, you had to fill in a form and wait. From Monday on, there will be a big board next to the lockers instead.", "Write your shift on a yellow card and hang it up. If somebody takes it, the shift is theirs. Then send a short message to the office, so that we know who is here. That's all. You do not need permission, and you can trade as often as you like.", "There is only one rule. Nobody may work two shifts in a row, not even if they want to."] } })),
  unit(S, "p7", 7, "B1", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["A company that rents out its machines at night", "A new type of oven", "A town without electricity", "A school for engineers"], "Xưởng mộc cho người dân thuê máy vào buổi tối."],
    ["Chi tiết", "What must people do before they use the machines?", ["Take a safety course", "Buy their own wood", "Become a member", "Show a drawing"], "“Everybody has to take a three-hour safety course first.”"],
    ["Suy luận", "What does Mr. Bruun suggest about the evenings?", ["They have brought him new workers", "They cost him a lot of money", "They are too noisy", "They will end soon"], "Ba nhân viên mới của ông lần đầu tới đây là khách buổi tối."],
  ], { passage: { form: "bai-bao", title: "After five, it's yours", body: ["At five in the afternoon, the machines at Bruun's furniture factory used to go silent. Now that is when the fun begins. Four evenings a week, anyone can come in and use the saws and drills for twelve euros an hour.", "Everybody has to take a three-hour safety course first. After that, they build what they like: a table, a rabbit house, a boat. An experienced worker is always there to help.", "“People told me that I was crazy,” says owner Jens Bruun. “But a machine that stands still earns nothing. And do you see those three over there? They first came here as evening guests. Now I couldn't run the factory without them.”"] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "Why did Mr. Osei write the e-mail?", ["To refuse a request politely", "To accept an invitation", "To order more parts", "To apply for a position"], "Ông từ chối giao hàng sớm hơn hạn, có giải thích và đưa cách khác."],
    ["Chi tiết", "Why can the paint not be dried faster?", ["It would crack later", "The oven is too small", "It would smell bad", "The color would change"], "“If we dry it in one day, it looks perfect, and it cracks in the first winter.”"],
    ["Chi tiết", "What does Mr. Osei offer?", ["To send some doors early", "To lower the price", "To use a different color", "To visit the building"], "“I can send you the first forty doors on the 12th.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “We have tried it, and we were sorry afterward.”", ["[2]", "[1]", "[3]", "[4]"], "“It” là việc sấy trong một ngày. Câu này đứng ngay sau lời giải thích sơn sẽ nứt."],
  ], { passage: { form: "email", title: "Your 120 doors", meta: [["From", "Kofi Osei, Osei Doors"], ["To", "Laura Stein, Stein Construction"]], body: ["Dear Ms. Stein,", "You asked whether we could deliver your 120 doors on the 12th instead of the 26th. [1] I have spoken to my team, and I am afraid that the honest answer is no.", "The wood is ready. The problem is the paint. It needs four days between coats. If we dry it in one day, it looks perfect, and it cracks in the first winter. [2]", "I understand that people want to move into their apartments. So here is what I can do. The doors for the ground floor and the first floor are almost finished. I can send you the first forty doors on the 12th. [3] The others will follow on the 26th, as we agreed.", "I would rather disappoint you today than in January. [4]", "Kofi Osei"] } })),
  unit(S, "p7", 9, "B2", "cong-nghe", questions([
    ["Ý chính", "What is the article mainly about?", ["Why a company kept an old machine", "How to repair computers", "Who invented printing", "Where to buy used machines"], "Nhà in giữ lại chiếc máy in năm 1962 dù đã có máy mới."],
    ["Chi tiết", "What can the old machine do that the new ones cannot?", ["Print on very thick paper", "Print in color", "Work without noise", "Send messages"], "“It prints on paper as thick as a cookie.”"],
    ["Suy luận", "What is suggested about young designers?", ["They like the old machine's mistakes", "They prefer new machines", "They are afraid of the machine", "They work for free"], "Họ xin “the page where it went wrong”, vì mỗi tờ in ra mỗi khác."],
    ["Vốn từ trong bài", "The word “temper” in paragraph 1 is closest in meaning to", ["mood", "temperature", "speed", "price"], "“She has a temper” là cái máy có tính khí thất thường, gần nghĩa với “mood”. “Temperature” chỉ giống mặt chữ."],
  ], { passage: { form: "bai-bao", title: "The old lady in the corner", body: ["In the middle of a modern printing company in Antwerp stands a black machine from 1962. The workers call her Greta. She weighs three tons, she leaks oil, and she has a temper. On cold mornings, she refuses to start until somebody has warmed her with a hair dryer.", "The company bought its first digital printer in 1999, and everyone thought that Greta's days were over. “We called a man who buys old metal,” says owner Lotte Claes. “He offered us eighty euros. I couldn't do it.”", "She is glad now. It turned out that Greta can do something that no digital printer can. It prints on paper as thick as a cookie, and you can feel every letter with your finger. Wedding couples love it. So do young designers, who often ask for the page where it went wrong. “No two sheets are the same,” one of them explains. “My computer has never surprised me like that.”"] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "What is the problem?", ["A guest has the wrong suitcase", "A room is not clean", "A flight was canceled", "A worker is ill"], "Khách phòng 511 mở va li ra thấy đồ của người khác."],
    ["Chi tiết", "How do they find out whose suitcase it is?", ["By a name in a shirt", "By a phone number", "By a photograph", "By the color"], "“There's a name in one of the shirts. M. Kowalski.”"],
    ["Hàm ý", "At 9:21, what does Mr. Haas most likely mean when he writes, “That could be anyone”?", ["The description does not help", "He knows many people", "Anyone may take the bag", "The guest is not important"], "Va li đen có bánh xe thì ai chẳng có, nên tả như vậy không giúp tìm ra."],
    ["Chi tiết", "Where is Mr. Kowalski now?", ["In a taxi to the airport", "In room 511", "At breakfast", "On a plane"], "“I put him in a taxi to the airport ten minutes ago.”"],
  ], { passage: { form: "tin-nhan", body: ["Nina Falk (9:18): The guest in 511 has just opened her suitcase. It's full of men's shirts.", "Dieter Haas (9:19): Someone must have taken hers from the luggage room. What does hers look like?", "Nina Falk (9:20): Black, with wheels.", "Dieter Haas (9:21): That could be anyone. Is there anything inside with a name on it?", "Nina Falk (9:23): There's a name in one of the shirts. M. Kowalski.", "Pavel Dvorak (9:24): Kowalski! I put him in a taxi to the airport ten minutes ago. Red scarf, very friendly.", "Dieter Haas (9:25): Do you have the driver's number?", "Pavel Dvorak (9:26): Of course. It was my brother. I'm calling him now.", "Pavel Dvorak (9:29): They're turning around. Mr. Kowalski says he's sorry, and he still has time for his plane."] } })),

  unit(S, "p7", 11, "B1", "cong-nghe", questions([
    ["Chi tiết", "What do all of the courses have in common?", ["They take place in the evening", "They cost the same", "They are for children", "They last one day"], "“All courses begin at 6:30 p.m.”"],
    ["Nối hai bài", "Which course does Mr. Dietrich want to take?", ["Fix Your Phone", "First Steps with a Computer", "Pictures That Work", "Your Own Web Page"], "Ông muốn tự thay màn hình vỡ và pin điện thoại: đúng khóa sửa điện thoại."],
    ["Nối hai bài", "On which day will Mr. Dietrich come?", ["Wednesday", "Monday", "Tuesday", "Thursday"], "Bảng ghi khóa sửa điện thoại học thứ Tư."],
    ["Chi tiết", "Why does Mr. Dietrich have three broken phones?", ["His children dropped them", "He bought them at a market", "He found them in a drawer", "He repairs them for a living"], "“My three children drop everything.”"],
    ["Chi tiết", "What does Mr. Dietrich ask?", ["Whether he should bring tools", "Whether the course is full", "Whether he can pay later", "Whether his children can come"], "“Do I have to bring my own tools?”"],
  ], {
    passage: { form: "lich", title: "Evening courses at the Repair House", body: ["All courses begin at 6:30 p.m. and last for four weeks. There are only eight places in each one."], table: [["Course", "Day", "Price"], ["First Steps with a Computer", "Monday", "$40"], ["Your Own Web Page", "Tuesday", "$60"], ["Fix Your Phone", "Wednesday", "$55"], ["Pictures That Work", "Thursday", "$50"]] },
    more: [{ form: "email", title: "Three broken phones", meta: [["From", "Karl Dietrich"], ["To", "Repair House"]], body: ["Hello,", "My three children drop everything. At the moment, there are three phones on my kitchen table, two with a broken screen and one with a battery that lasts for an hour. The shop wants $300 for all of them.", "I am a cook, so I have steady hands, but I have never opened a phone. Is your course right for someone like me? Do I have to bring my own tools?", "Please keep a place for me. If it works, I will bake for the whole class.", "Karl Dietrich"] }],
  })),
  unit(S, "p7", 12, "B2", "du-lich", questions([
    ["Chi tiết", "According to the web page, what is true about the rooms?", ["Breakfast is included in all of them", "They all have a balcony", "They have the same price", "They are on one floor"], "“Breakfast is included in every room.”"],
    ["Nối hai bài", "Which room did Ms. Ahmadi stay in?", ["The Captain's Room", "The Attic", "The Garden Room", "The Double"], "Bà ngắm thuyền từ bồn tắm: chỉ phòng Captain's Room có bồn tắm nhìn ra cảng."],
    ["Chi tiết", "Why was Ms. Ahmadi in the town?", ["For work", "For a wedding", "For a holiday", "For a concert"], "“I had come to inspect the harbor cranes.”"],
    ["Nối hai bài", "What did the hotel do differently for Ms. Ahmadi?", ["It served breakfast early", "It gave her a discount", "It changed her room", "It drove her to work"], "Trang ghi bữa sáng từ 8 giờ. Bà viết bà chủ dọn sẵn cho bà lúc năm giờ rưỡi."],
    ["Vốn từ trong bài", "In the review, the word “modest” is closest in meaning to", ["simple", "shy", "modern", "rich"], "“From the street, the house looks modest” là nhìn ngoài thấy giản dị: “simple”. “Shy” là nghĩa dùng cho người."],
  ], {
    passage: { form: "trang-web", title: "The Harbor House", body: ["A small hotel with four rooms, run by the same family since 1931. Breakfast is included in every room and is served from 8 to 10 a.m."], table: [["Room", "What makes it special", "Price"], ["The Garden Room", "Its own door to the garden", "$95"], ["The Double", "Two large beds", "$90"], ["The Attic", "Stars above your bed", "$80"], ["The Captain's Room", "A bathtub with a view of the ships", "$130"]] },
    more: [{ form: "danh-gia", title: "Nobody had to wake me", meta: [["By", "Leila Ahmadi"], ["Rating", "5 out of 5"]], body: ["From the street, the house looks modest. You could easily walk past it. Do not.", "I had come to inspect the harbor cranes, which meant starting at six in the morning for four days. I had not said a word about breakfast. But when I came down at half past five on the first day, there was a light in the kitchen, and Mrs. Holt was making eggs. “My father worked on those cranes,” she said, and that was the end of the discussion.", "In the evening, I lay in warm water and watched the ships that I had been working under all day. I have stayed in hotels with five stars that understood less."] }],
  })),
  unit(S, "p7", 13, "B2", "cong-viec", questions([
    ["Chi tiết", "According to the instructions, what should be done every week?", ["Change the filter", "Check the oil", "Clean the inside", "Call the service"], "Bảng ghi thay lọc mỗi tuần: “Change the filter”, “Every week”."],
    ["Nối hai bài", "What had NOT been done correctly?", ["The filter had not been changed in time", "The oil was too old", "The machine was too cold", "The door had been left open"], "Hướng dẫn bắt thay lọc mỗi tuần, còn ông Reid viết lọc đã ba tháng chưa thay."],
    ["Vấn đề", "What happened to the machine on Monday?", ["It stopped in the middle of an order", "It caught fire", "It was sold", "It printed the wrong color"], "“It stopped on Monday, in the middle of an order for a school.”"],
    ["Nối ba bài", "Why does Ms. Vogel not charge for the visit?", ["The instructions had never been translated", "Mr. Reid is a friend", "The machine is new", "The repair took five minutes"], "Bà viết hướng dẫn gửi kèm chỉ có tiếng Đức, là lỗi của hãng, nên không tính tiền."],
    ["Chi tiết", "What does Ms. Vogel send with her e-mail?", ["Instructions in English", "A new filter", "A bill", "A photo of the machine"], "“You will find them in English below this message.”"],
  ], {
    passage: { form: "thong-bao", title: "Looking after your BX-4", body: ["Your machine will serve you for twenty years if you treat it well."], table: [["What to do", "How often"], ["Change the filter", "Every week"], ["Clean the inside", "Every month"], ["Check the oil", "Every six months"], ["Call the service", "Once a year"]] },
    more: [
      { form: "email", title: "Our BX-4", meta: [["From", "Colin Reid"], ["To", "Vogel Machines"], ["Date", "November 4"]], body: ["Hello,", "We bought a BX-4 from you in the summer, and we loved it. It stopped on Monday, in the middle of an order for a school. Your engineer came the same day, which was wonderful. He held up the filter, which was completely black, and asked when we had last changed it.", "The answer is never. It has been three months. Nobody here knew that there was a filter. The instructions that came with the machine are in German, and the only word that we understood was “Achtung.”", "How much do we owe you for the visit?", "Colin Reid"] },
      { form: "email", title: "Re: Our BX-4", meta: [["From", "Birgit Vogel"], ["To", "Colin Reid"], ["Date", "November 5"]], body: ["Dear Mr. Reid,", "You owe us nothing. We sent a machine to Scotland with instructions in German, and that was our mistake, not yours.", "You will find them in English below this message. Please hang them next to the machine. I have also asked our printer to put them on the inside of the door from now on, in six languages.", "By the way, “Achtung” means “be careful,” so you did understand the most important part.", "Birgit Vogel"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the first text?", ["To ask companies for offers", "To sell uniforms", "To hire a manager", "To report on a meeting"], "Khách sạn mời các hãng gửi báo giá may đồng phục."],
    ["Chi tiết", "What do the hotels want the uniforms to have?", ["Deep pockets", "Gold buttons", "Long sleeves", "A large logo"], "“Deep pockets. Our staff asked for this more than for anything else.”"],
    ["Nối hai bài", "Why does the offer from Tamm not meet the requirements?", ["The delivery is too late", "The price is too high", "There are no pockets", "The colors are wrong"], "Khách sạn cần hàng trước ngày 1 tháng 5. Bảng ghi Tamm giao ngày 20 tháng 5."],
    ["Nối ba bài", "Which company will most likely make the uniforms?", ["Lindqvist", "Tamm", "Orr and Co.", "Bellweather"], "Bà Ruiz chọn hãng mà nhân viên mặc thử một tuần thấy thích, dù không rẻ nhất: giá 68 đô, đúng dòng Lindqvist."],
    ["Chi tiết", "How did Ms. Ruiz make her decision?", ["She let the staff try the clothes", "She asked the guests", "She chose the lowest price", "She visited the factories"], "“I asked six people to wear each uniform for a week.”"],
  ], {
    passage: { form: "trang-web", title: "Wanted: 300 uniforms", body: ["Five Oaks Hotels is looking for a company to make 300 new uniforms. We need them before May 1. Please send your offer and one sample to Elena Ruiz.", "What matters to us: The cloth has to survive a hundred washes. It should come in dark green. Deep pockets. Our staff asked for this more than for anything else."] },
    more: [
      { form: "lich", title: "Offers received", body: ["All prices are for one uniform."], table: [["Company", "Price", "Delivery"], ["Orr and Co.", "$49", "April 2"], ["Bellweather", "$57", "April 25"], ["Tamm", "$52", "May 20"], ["Lindqvist", "$68", "April 14"]] },
      { form: "email", title: "Uniforms: my choice", meta: [["From", "Elena Ruiz"], ["To", "Board of Five Oaks Hotels"], ["Date", "February 3"]], body: ["Dear all,", "One company cannot deliver in time, so three were left. I asked six people to wear each uniform for a week. They cleaned rooms in them, carried bags, and spilled soup.", "The cheapest one lost its color in the second wash. The next one was fine, but nobody could lift their arms. The third costs $68, and it is the only one that people did not want to give back.", "I know that it is more than we had planned. But a uniform is worn two hundred days a year, and the people inside it are the first thing that our guests see. I would like to place the order this week.", "Elena Ruiz"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "cong-nghe", questions([
    ["Ý chính", "What does the article report?", ["A company tested deliveries by bicycle", "A company bought a railway", "A company closed its warehouse", "A company invented a truck"], "Bài báo kể công ty thử giao hàng trong phố bằng xe đạp chở hàng."],
    ["Chi tiết", "What was the result of the test?", ["Bicycles were faster in the center", "Bicycles broke too often", "Customers complained", "Trucks used less energy"], "“In the center, the bicycles were faster than the trucks.”"],
    ["Nối hai bài", "Who is Mr. Adeyemi?", ["One of the riders in the test", "The head of the company", "A newspaper writer", "A shop owner"], "Bài báo ghi có bốn người đạp xe. Trong thư ông viết mình là một trong bốn người đó."],
    ["Chi tiết", "What does Mr. Adeyemi want the company to change?", ["The brakes", "The color", "The hours", "The price"], "“The brakes are too weak.”"],
    ["Nối ba bài", "What will happen before the new bicycles are ordered?", ["Riders will test them on a steep street", "The trucks will be sold", "A film will be made", "The city will build a path"], "Ông Adeyemi nói phanh yếu trên phố Castle dốc. Bà Lam hứa thử từng mẫu ở đó trước khi mua."],
  ], {
    passage: { form: "bai-bao", title: "Pedals beat engines", body: ["For three months, the delivery company Quickstep let four of its people leave their trucks at home. They delivered packages in the city center by cargo bicycle instead.", "The result surprised even the company. In the center, the bicycles were faster than the trucks, by almost an hour a day. “They don't have to look for a parking space,” explained manager Grace Lam. Quickstep now plans to buy thirty bicycles."] },
    more: [
      { form: "email", title: "Before you buy thirty of them", meta: [["From", "Tunde Adeyemi"], ["To", "Grace Lam"], ["Date", "April 9"]], body: ["Hi Grace,", "I read the article. As one of the four, I can say that every word is true. I have lost six kilos, and I know every dog in the center by name.", "But please listen to me before you buy thirty of them. The brakes are too weak. On a flat street, you don't notice. On Castle Street, with a hundred kilos behind me, I have prayed twice. Everything else is wonderful.", "Tunde"] },
      { form: "email", title: "Re: Before you buy thirty of them", meta: [["From", "Grace Lam"], ["To", "Tunde Adeyemi"], ["Date", "April 9"]], body: ["Hi Tunde,", "Thank you for telling me. Nobody in the office has ever ridden one down Castle Street with a full load, and that says everything.", "I have three other models coming next week. We will not order anything until you four have taken each one down that hill, fully loaded, and told me what you think. In the rain, if possible.", "And please don't pray at work. Just call me, and we'll send a truck.", "Grace"] },
    ],
  })),
];
