import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-10";

export const de10Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "du-lich", [
    p5("Giới từ", "We arrived ___ the airport at six o'clock.", ["at", "to", "into", "for"], "“Arrive at” đi với một địa điểm như sân bay. Không nói “arrive to”."),
    p5("So sánh", "My sister runs ___ than me.", ["faster", "fast", "fastest", "as fast"], "Có “than” là so sánh hơn: “faster”."),
    p5("Thì của động từ", "The children ___ football when it started to rain.", ["were playing", "are playing", "play", "have played"], "Việc đang diễn ra thì việc khác xen vào trong quá khứ: “were playing”."),
    p5("Lượng từ", "There isn't ___ snow this year.", ["much", "many", "few", "several"], "“Snow” không đếm được, đi với “much” trong câu phủ định."),
    p5("Giới từ", "Turn left ___ the traffic light.", ["at", "between", "during", "since"], "“At the traffic light” là ngay chỗ đèn giao thông."),
    p5("Vốn từ", "Please fasten your seat ___.", ["belt", "bell", "ball", "bill"], "Dây an toàn là “seat belt”. Các từ kia chỉ gần chữ."),
    p5("Động từ khuyết thiếu", "He ___ swim when he was four.", ["could", "can", "able to", "may"], "Khả năng trong quá khứ dùng “could”."),
    p5("Từ nối", "The bus was late, ___ we walked home.", ["so", "because", "if", "or"], "Xe trễ là lý do, đi bộ là kết quả: “so”."),
    p5("Đại từ quan hệ", "This is the stadium ___ we met.", ["where", "which", "who", "what"], "Thay cho nơi chốn: “where we met”."),
    p5("Lượng từ", "There is a bus ___ ten minutes.", ["every", "all", "some", "many"], "“Every ten minutes” là cứ mười phút một chuyến."),
  ]),
  unit(S, "p5", 2, "B1", "du-lich", [
    p5("Câu bị động", "All passengers ___ to show their passports here.", ["are required", "require", "requiring", "requirement"], "“Be required to do something” là bị yêu cầu phải làm gì."),
    p5("Câu điều kiện", "If it ___ tomorrow, the race will be held in the hall.", ["rains", "will rain", "rained", "raining"], "Sau “if” nói về tương lai có thể xảy ra, dùng hiện tại: “rains”."),
    p5("Loại từ", "The team has improved ___ since the new coach arrived.", ["greatly", "great", "greatness", "greater"], "Bổ nghĩa cho “has improved” cần trạng từ: “greatly”."),
    p5("Câu bị động", "Our flight was ___ because of fog.", ["delayed", "delaying", "delay", "delays"], "Chuyến bay bị hoãn lại: “was delayed”."),
    p5("Giới từ", "She is interested ___ joining the rowing club.", ["in", "on", "at", "for"], "“Interested in” là quan tâm tới, muốn làm."),
    p5("Đại từ quan hệ", "The player ___ broke his arm is back on the team.", ["who", "whom", "whose", "what"], "Thay cho người và làm chủ ngữ của “broke”: “who”."),
    p5("Dạng V-ing", "We look forward to ___ you on board.", ["welcoming", "welcome", "welcomed", "be welcoming"], "“To” trong “look forward to” là giới từ, theo sau là V-ing."),
    p5("Từ nối", "___ the heavy traffic, we arrived on time.", ["Despite", "Although", "Because", "However"], "“Despite” đi với cụm danh từ “the heavy traffic”. “Although” phải có cả câu theo sau."),
    p5("Vốn từ", "The ___ from Paris to Rome takes two hours.", ["flight", "fight", "light", "flat"], "Chuyến bay là “flight”. Các từ kia chỉ gần âm."),
    p5("Dạng động từ", "You had better ___ early if you want a seat.", ["arrive", "to arrive", "arriving", "arrived"], "Sau “had better” là động từ nguyên thể không “to”."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The ___ of the new bridge will take two years.", ["completion", "complete", "completely", "completed"], "Giữa “the” và “of” cần danh từ: “completion” là việc hoàn thành."),
    p5("Vốn từ", "The new tunnel is expected to ___ congestion in the city center.", ["relieve", "believe", "retrieve", "achieve"], "“Relieve congestion” là làm bớt kẹt xe."),
    p5("Đảo ngữ", "Not only ___ the race, but she also broke the record.", ["did she win", "she won", "she did win", "won she"], "“Not only” đứng đầu câu thì đảo trợ động từ: “did she win”."),
    p5("Phân từ", "___ by the noise, the neighbors wrote to the airport.", ["Annoyed", "Annoying", "Annoy", "To annoy"], "Hàng xóm bị làm phiền, nghĩa bị động: “Annoyed by the noise”."),
    p5("Thì của động từ", "By the time we reached the gate, the plane ___.", ["had already left", "has already left", "already leaves", "is already leaving"], "Máy bay đi trước lúc họ tới cổng, cả hai đều ở quá khứ: “had already left”."),
    p5("Vốn từ", "The stadium has a seating ___ of forty thousand.", ["capacity", "capability", "captivity", "captaincy"], "“Seating capacity” là sức chứa, số chỗ ngồi."),
    p5("Giới từ", "The airline is responsible ___ lost luggage.", ["for", "of", "to", "with"], "“Responsible for” là chịu trách nhiệm về."),
    p5("Thể giả định", "It is essential that every passenger ___ a life jacket.", ["wear", "wearing", "to wear", "worn"], "Sau “It is essential that” dùng nguyên thể: “wear”."),
    p5("Cụm động từ", "The match was called ___ because of the storm.", ["off", "over", "up", "at"], "“Call off” là hủy."),
    p5("Từ nối", "The club will pay for your training, ___ you stay for two seasons.", ["as long as", "as far as", "as well as", "as much as"], "“As long as” là miễn là: câu lạc bộ trả tiền với điều kiện bạn ở lại hai mùa."),
  ]),

  unit(S, "p6", 1, "A2", "doi-song", blanks({
    form: "thong-bao", title: "Our Sunday game",
    body: ["Everyone can play [1] our Sunday game in Miller Park. You do not need to be good. You only [2] to be there at ten o'clock.",
      "[3] If it snows, we play, too, and the ball is orange.",
      "Please bring some water and something [4] for the others. Last week, we had eleven cakes and only one ball."],
  }, [
    ["Giới từ", ["in", "of", "from", "by"], "“Play in a game” là tham gia một trận."],
    ["Động từ khuyết thiếu", ["have", "must", "should", "can"], "Sau chỗ trống có “to be” nên chỉ dùng được “have”: “have to be there”."],
    ["Chọn câu", ["We do not stop when it rains.", "The park has two gates.", "The game is not free.", "Tennis is a nice sport."], "Câu sau có “too”: mưa cũng chơi, tuyết cũng chơi luôn."],
    ["Dạng động từ", ["to eat", "eat", "eating", "ate"], "“Something to eat” là món gì đó để ăn."],
  ])),
  unit(S, "p6", 2, "B1", "du-lich", blanks({
    form: "email", title: "Your red suitcase", meta: [["From", "Northway Air, Lost Luggage"], ["To", "Nina Falk"]],
    body: ["Dear Ms. Falk,", "We have good news. Your suitcase has been [1] in Reykjavik. It had a longer vacation than you did.",
      "[2] It should arrive at your local airport tomorrow morning, and a driver will bring it to your door [3] noon and three o'clock.",
      "Please check that nothing is missing. If anything has been damaged, let us [4] within seven days.", "Northway Air"],
  }, [
    ["Câu bị động", ["found", "find", "finding", "founded"], "“Has been found” là đã được tìm thấy. “Founded” là được thành lập."],
    ["Chọn câu", ["We have put it on tonight's flight.", "We are still looking for it.", "Iceland has a lot of hot water.", "Your ticket has been canceled."], "Va li đã lên chuyến bay tối nay nên sáng mai tới. Câu “still looking” trái với tin vui ở trên."],
    ["Giới từ", ["between", "among", "until", "during"], "“Between noon and three o'clock” là trong khoảng từ trưa tới ba giờ."],
    ["Dạng động từ", ["know", "to know", "knowing", "known"], "Sau “let us” là nguyên thể không “to”: “let us know”."],
  ])),
  unit(S, "p6", 3, "B1", "suc-khoe", blanks({
    form: "bai-bao", title: "The last man home",
    body: ["For the ninth year in a row, Gerd Olsen was the last person to finish the city marathon. The clock had been turned off, and the winners were [1] at home. But when Olsen came around the corner, four hundred people were waiting [2] him. [3]",
      "“The first year, there was only my wife,” says Olsen, who is seventy-four. “Then the street cleaners stopped to clap. The next year, they brought [4] families.” He has never thought about running faster. “They would all have to come earlier,” he says."],
  }, [
    ["Trạng từ", ["already", "yet", "ever", "much"], "“Already at home” là đã về tới nhà rồi."],
    ["Giới từ", ["for", "to", "at", "of"], "“Wait for somebody” là chờ ai."],
    ["Chọn câu", ["Some of them had brought soup.", "He had lost his way.", "The race had been canceled.", "Nobody was there."], "“Some of them” là một số trong bốn trăm người đang chờ."],
    ["Đại từ", ["their", "them", "they", "theirs"], "Đứng trước danh từ “families” cần “their”."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "thong-bao", title: "The number 5 tram takes a rest",
    body: ["As [1] in March, the number 5 tram will be out of service for ten weeks from June 1. The tracks on Castle Hill were laid in 1911 and have to be replaced.",
      "During this time, [2] buses will run along the same route every six minutes. [3] We therefore advise you to leave home a little earlier than usual.",
      "We know how [4] many of you are to the old yellow cars. All twelve of them will be back in August, with the same bells and the same hard seats."],
  }, [
    ["Phân từ", ["announced", "announcing", "announcement", "announces"], "“As announced in March” là như đã thông báo hồi tháng Ba."],
    ["Loại từ", ["special", "specially", "specialize", "especially"], "Trước danh từ “buses” cần tính từ: “special buses” là xe tăng cường."],
    ["Chọn câu", ["They are, however, slower than the tram on the steep part.", "The castle was built by a rich duke.", "Tickets for the museum are half price.", "The drivers of the tram are on vacation."], "Xe buýt leo dốc chậm hơn, vì vậy (“therefore”) nên ra khỏi nhà sớm hơn."],
    ["Vốn từ", ["attached", "attractive", "attentive", "attempted"], "“Attached to” là gắn bó, quyến luyến."],
  ])),

  unit(S, "p7", 1, "A2", "doi-song", questions([
    ["Lý do", "Why is the bus stop closed?", ["Birds are living there", "The road is being repaired", "There are no more buses", "The roof is broken"], "“A bird has built its nest on the roof, and there are four eggs in it.”"],
    ["Chi tiết", "Where should people wait for the bus?", ["In front of the bank", "Under the trees", "At the train station", "Behind the school"], "“Please use the stop in front of the bank.”"],
  ], { passage: { form: "thong-bao", title: "This bus stop is closed until June", body: ["A bird has built its nest on the roof, and there are four eggs in it. Its mother does not like buses.", "Please use the stop in front of the bank. It is only two minutes away. Thank you for being quiet when you walk by."] } })),
  unit(S, "p7", 2, "A2", "suc-khoe", questions([
    ["Suy luận", "What will Ben and Kim most likely do?", ["Watch a game", "Buy a scarf", "Cook dinner", "Catch a train"], "Họ hẹn ở cổng sân vận động: “I'm at the stadium. Gate 4.”"],
    ["Hàm ý", "At 6:46, what does Kim most likely mean when she writes, “Got you”?", ["She can see Ben", "She has bought the tickets", "She is angry with Ben", "She wants a banana"], "Ben giơ quả chuối lên để Kim nhận ra giữa đám đông. “Got you” là thấy rồi."],
  ], { passage: { form: "tin-nhan", body: ["Ben (6:41): I'm at the stadium. Gate 4. Where are you?", "Kim (6:42): I'm at gate 4, too. I can't see you.", "Ben (6:43): I'm wearing a red scarf.", "Kim (6:44): Ben, twenty thousand people are wearing a red scarf.", "Ben (6:45): OK. I'm holding up a banana.", "Kim (6:46): Got you!"] } })),
  unit(S, "p7", 3, "A2", "du-lich", questions([
    ["Chi tiết", "Which flight will leave later than planned?", ["The flight to Lima", "The flight to Oslo", "The flight to Cairo", "The flight to Seoul"], "Dòng Lima ghi “New time: 11:00” thay cho 9:40."],
    ["Chi tiết", "Where should passengers to Seoul go?", ["To gate A1", "To gate A4", "To gate B2", "To gate C7"], "Bảng ghi chuyến đi Seoul ở cổng A1."],
  ], { passage: { form: "lich", title: "Departures", body: ["Please be at your gate thirty minutes before your flight leaves."], table: [["To", "Time", "Gate", "Note"], ["Oslo", "9:10", "A4", "Please get on now"], ["Cairo", "9:25", "B2", "Last call"], ["Lima", "9:40", "C7", "New time: 11:00"], ["Seoul", "10:05", "A1", "On time"]] } })),
  unit(S, "p7", 4, "B1", "du-lich", questions([
    ["Mục đích bài", "Why did Ms. Brandt write the e-mail?", ["To thank some employees", "To complain about a flight", "To ask for a refund", "To report a lost ticket"], "“Please say thank you to the crew of flight 77.”"],
    ["Chi tiết", "What did the crew send to the boy?", ["Some photos", "A new toy", "A plane ticket", "A letter from the captain"], "“Every evening, we got a photo.”"],
  ], { passage: { form: "email", title: "An elephant on flight 77", meta: [["From", "Tilda Brandt"], ["To", "Northway Air"]], body: ["Hello,", "On May 3, my son left his elephant on your plane. It is made of cloth, it is called Bruno, and it is very important. I called you without much hope.", "Every evening, we got a photo. Bruno in the captain's seat. Bruno with a cup of coffee. Bruno in the snow in Oslo. On Friday, a man in a uniform rang our bell and handed him over.", "Please say thank you to the crew of flight 77. My son now wants to know if he can leave his brother on a plane, too.", "Tilda Brandt"] } })),
  unit(S, "p7", 5, "B1", "doi-song", questions([
    ["Ý chính", "What is the Walking Bus?", ["A group of children who walk to school together", "A bus for people who like hiking", "A tour of the old town", "A game for the school yard"], "“The children walk to school in a line, with one adult in front and one at the back.”"],
    ["Chi tiết", "What do parents have to do?", ["Bring their child to a stop on time", "Buy a ticket", "Call the school every morning", "Walk with the group every day"], "“Just make sure that your child is at the stop on time.”"],
    ["Chi tiết", "When does the Walking Bus NOT run?", ["When there is a storm", "When it rains", "When it is cold", "On Mondays"], "“It runs in the rain and in the cold, but not in a storm.”"],
  ], { passage: { form: "trang-web", title: "The bus with forty legs", body: ["Our bus has no engine, no doors, and no driver. The children walk to school in a line, with one adult in front and one at the back. It has a timetable and five stops, just like a real bus.", "It costs nothing. Just make sure that your child is at the stop on time, because the Walking Bus does not wait. It runs in the rain and in the cold, but not in a storm.", "We are looking for two more adults for Thursdays. You will be home again by 8:15, and you will know every joke that a seven-year-old can tell."] } })),
  unit(S, "p7", 6, "B1", "du-lich", questions([
    ["Ý chính", "What is being advertised?", ["Time in a machine that feels like a plane", "Cheap flights to New York", "A job as a pilot", "A film about airplanes"], "“Our cockpit is real, but it never leaves the ground.”"],
    ["Chi tiết", "Who will sit next to the customers?", ["Someone who used to be a pilot", "A film star", "A flight attendant", "Another customer"], "“Next to you sits a retired captain.”"],
    ["Chi tiết", "What is true about bringing a friend?", ["It does not cost extra", "It is not allowed", "It costs ninety dollars", "It is only possible on weekends"], "“A friend may sit behind you for free.”"],
  ], { passage: { form: "quang-cao", title: "Land a jumbo jet before lunch", body: ["Have you ever wanted to fly a really big plane? Our cockpit is real, but it never leaves the ground. You choose the airport and the weather. We recommend New York in sunshine. Beginners who choose Hong Kong in a storm usually need a cup of tea afterward.", "Next to you sits a retired captain. He or she will tell you which of the four hundred buttons you need. There are six.", "One hour costs $90. A friend may sit behind you for free. Please ask your friend not to scream before the landing."] } })),
  unit(S, "p7", 7, "B1", "suc-khoe", questions([
    ["Lý do", "Why did Mr. Reus start to knit?", ["A doctor suggested it", "His wife asked him to", "He needed a hat", "He wanted to earn money"], "“Knit something,” bác sĩ nói với anh sau khi anh gãy hai ngón tay."],
    ["Chi tiết", "Where does the team knit?", ["On the bus", "In the locker room", "At the hospital", "During the games"], "“Today, half of the team knits on the bus.”"],
    ["Chi tiết", "What happens to the money?", ["It pays for children's shoes", "It goes to the hospital", "The players share it", "It pays for a new bus"], "“With the money, the club buys football shoes for children”."],
  ], { passage: { form: "bai-bao", title: "The goalkeeper and the wool", body: ["Two years ago, goalkeeper Anton Reus broke two fingers. “Knit something,” said his doctor. “It is good for your hands.” Reus, who is almost two meters tall, bought some blue wool and hid it in his sports bag.", "He was not careful enough. On the way to a game in the north, the captain found it. “I thought that he would laugh,” says Reus. “He asked me to teach him.”", "Today, half of the team knits on the bus. Their scarves are not very straight, but the fans love them, and there is a waiting list. With the money, the club buys football shoes for children whose parents cannot afford them. And Reus? “I drop fewer balls,” he says."] } })),
  unit(S, "p7", 8, "B2", "doi-song", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To ask the city to change something", "To apply for a job", "To thank the passengers", "To complain about a passenger"], "Bà xin thành phố dời trạm về chỗ cũ hoặc đặt ở nơi đường bằng phẳng."],
    ["Lý do", "Why was the bus stop moved?", ["To make it easier for cars to turn", "To make room for the market", "To save time", "To protect old people"], "Trạm được dời “so that cars can turn more easily”."],
    ["Chi tiết", "Why is the bus often late now?", ["The driver waits for a passenger", "There is more traffic", "The hill is too steep for the bus", "The driver looks at her watch"], "“I wait for him, because I could not sleep if I didn't.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “For some of my passengers, it is a mountain.”", ["[2]", "[1]", "[3]", "[4]"], "“It” là sáu mươi mét. Trên bản đồ chỉ bằng bề ngang ngón tay, nhưng với vài hành khách thì là cả ngọn núi."],
  ], { passage: { form: "email", title: "Sixty meters", meta: [["From", "Leila Haddad, driver, line 40"], ["To", "Traffic Department"]], body: ["Dear Sir or Madam,", "I have driven line 40 for sixteen years. [1] Last month, you moved the stop at the market sixty meters up the hill, so that cars can turn more easily. On your map, sixty meters is as wide as a finger. [2]", "Mr. Abel is ninety. He carries his potatoes himself, and he does not want any help. He used to be at the stop when I opened the door. [3] Now he waves at me from the bottom of the hill. I wait for him, because I could not sleep if I didn't. The bus is then four minutes late, and eighty people look at their watches.", "Could you move the stop back? If that is impossible, there is a flat place on the other side of the crossing. [4] I would be happy to show you. Come at nine o'clock on a Tuesday, and bring a bag of potatoes.", "Leila Haddad"] } })),
  unit(S, "p7", 9, "B2", "suc-khoe", questions([
    ["Ý chính", "What is the article mainly about?", ["How a league made parents quieter", "How to become a referee", "Why children should eat less sugar", "Why a league needs more players"], "Bố mẹ la hét quá nhiều, giải đấu phát kẹo cho họ ngậm."],
    ["Chi tiết", "What do parents get at the entrance?", ["Something sweet", "A whistle", "A list of rules", "A ticket"], "“At the entrance, every adult gets a large piece of candy on a stick.”"],
    ["Suy luận", "What is suggested about the players?", ["They now talk to each other more", "They score fewer goals", "They would like some candy", "They miss their parents"], "Cô bé mười tuổi kể: “Now I can hear Amira when she wants the ball.”"],
    ["Vốn từ trong bài", "The word “pitch” in paragraph 1 is closest in meaning to", ["field", "throw", "tone", "tent"], "Bố mẹ đứng dọc sân bóng nên “pitch” là “field”. Từ này còn nghĩa là ném hoặc độ cao của giọng, nhưng không phải ở đây."],
  ], { passage: { form: "bai-bao", title: "Sweet silence", body: ["On Sunday mornings, forty adults used to stand along the pitch and shout. “Run!” “Pass!” “Not there!” The players were nine years old. The referee, Signe Dahl, was sixteen, and she went home in tears twice.", "The league tried signs. It tried letters. Then somebody's grandmother had an idea. At the entrance, every adult gets a large piece of candy on a stick. It lasts for about forty minutes, which is exactly as long as a game. Whoever takes it out in order to shout has to help clean the locker rooms.", "It has only happened twice. “Now I can hear Amira when she wants the ball,” says a ten-year-old player. “Before, I only heard my dad.” The dentists in town have offered to pay for candy without sugar. And Signe Dahl? She has asked for more games."] } })),
  unit(S, "p7", 10, "B2", "suc-khoe", questions([
    ["Vấn đề", "What is the problem?", ["A vehicle is not working", "A boat has been damaged", "A race has been canceled", "A driver is ill"], "“The van won't start.”"],
    ["Chi tiết", "What is already at the lake?", ["The boat", "The team", "The bus", "The coach"], "“The boat's already there.”"],
    ["Suy luận", "What is suggested about Petra's uncle?", ["He shows visitors the city", "He used to be a rower", "He repairs vans", "He lives next to the lake"], "Ông lái chiếc xe buýt mui trần “for tourists” và đòi được thuyết minh trên đường."],
    ["Hàm ý", "At 8:12, what does Omar most likely mean when he writes, “As long as he drives while he's talking”?", ["He accepts the offer", "He does not trust the driver", "He would rather walk", "He wants the tour to be longer"], "Omar chịu nghe thuyết minh, miễn là xe vẫn chạy để kịp giờ."],
  ], { passage: { form: "tin-nhan", body: ["Omar Said (8:02): The van won't start. We have to be at the lake by 9:30.", "Elif Kaya (8:03): All eight of you? And the boat?", "Omar Said (8:04): The boat's already there. It's just us, the oars, and a lot of bananas.", "Petra Holub (8:06): My uncle drives the red bus with the open roof.", "Elif Kaya (8:07): The one for tourists?", "Petra Holub (8:10): I've just called him. He'll do it, but only if he can do the tour.", "Elif Kaya (8:11): So you'll hear all about every church between here and the lake.", "Omar Said (8:12): As long as he drives while he's talking.", "Petra Holub (8:13): He'll be there in ten minutes. Bring hats."] } })),

  unit(S, "p7", 11, "B1", "du-lich", questions([
    ["Chi tiết", "According to the web page, what has to be in a box?", ["Bicycles", "Skis", "Surfboards", "Golf bags"], "Bảng ghi ở dòng xe đạp: “In a box”."],
    ["Nối hai bài", "How much will Mr. Weber most likely pay?", ["$80", "$40", "$160", "$60"], "Hai chiếc xe đạp, mỗi chiếc 40 đô một chiều. Họ không mang xe về nên chỉ trả một chiều: 80 đô."],
    ["Nối hai bài", "By when should the airline know about the bicycles?", ["May 7", "May 9", "May 2", "May 21"], "Phải báo trước hai ngày, mà chuyến bay là ngày 9 tháng 5."],
    ["Chi tiết", "What will happen to the bicycles in the end?", ["They will be given away", "They will be sold", "They will be sent home by ship", "They will be repaired"], "“Our nephews in Lisbon are getting them as a present.”"],
    ["Chi tiết", "What is Mr. Weber's question about?", ["A tool", "A map", "A seat", "A hotel"], "“May I take a bicycle pump into the cabin?”: hỏi về cái bơm xe."],
  ], {
    passage: { form: "trang-web", title: "Flying with sports equipment", body: ["Prices are for one flight. Please tell us at least two days before you fly."], table: [["Equipment", "Price", "How to pack it"], ["Bicycle", "$40", "In a box"], ["Skis", "$25", "In a bag"], ["Surfboard", "$60", "In a bag"], ["Golf bag", "$30", "With a cover"]] },
    more: [{ form: "email", title: "Two bicycles and a pump", meta: [["From", "Jonas Weber"], ["To", "Northway Air"], ["Date", "May 2"]], body: ["Hello,", "My wife and I are flying to Porto on May 9, and we would like to take our bicycles. We are going to ride along the coast to Lisbon. It is our twentieth wedding anniversary, and that is how we met: She rode into me.", "We are flying back on May 21 without the bicycles. Our nephews in Lisbon are getting them as a present. They do not know it yet.", "I have one question. May I take a bicycle pump into the cabin? It was a gift from my father, and I do not want to lose it.", "Jonas Weber"] }],
  })),
  unit(S, "p7", 12, "B2", "suc-khoe", questions([
    ["Chi tiết", "According to the web page, which run starts first?", ["The half marathon", "The children's run", "The 5-kilometer run", "The 10-kilometer run"], "Bảng ghi half marathon lúc 8:00, sớm nhất."],
    ["Nối hai bài", "Which run did Mr. Bell sign up for?", ["The 10-kilometer run", "The half marathon", "The 5-kilometer run", "The children's run"], "Thư nói “the run at eleven o'clock”, bảng ghi 11:00 là 10 km."],
    ["Nối hai bài", "How much will Mr. Bell and his mother pay together?", ["$15", "$30", "$25", "$10"], "Cuộc chạy 10 km giá 15 đô, còn mẹ ông không phải trả tiền."],
    ["Chi tiết", "What will the firefighters do?", ["Carry Mr. Bell's mother", "Give out water", "Run with Mr. Bell", "Close the road"], "“Four firefighters have offered to carry her over it.”"],
    ["Vốn từ trong bài", "In the e-mail, the word “stretch” in paragraph 3 is closest in meaning to", ["section", "exercise", "effort", "size"], "“A stretch of two hundred meters” là một đoạn đường: “section”. “Exercise” là nghĩa khi nói về giãn cơ."],
  ], {
    passage: { form: "lich", title: "Around the Lake: June 14", body: ["Sign up by June 1. The price includes a T-shirt and a bowl of soup."], table: [["Run", "Start", "Price"], ["Half marathon", "8:00", "$25"], ["Children's run (1 km)", "9:00", "Free"], ["5 kilometers", "9:45", "$10"], ["10 kilometers", "11:00", "$15"]] },
    more: [{ form: "email", title: "Number 412 and number 413", meta: [["From", "Rosalind Pike, Around the Lake"], ["To", "Arthur Bell"]], body: ["Dear Mr. Bell,", "Thank you for signing up for the run at eleven o'clock. You asked if you could push your mother around the lake in her wheelchair. Yes, please!", "Our rules say that everyone who crosses the finish line needs a number. Yours is 412, and hers is 413. She does not have to pay, because she is not going to run. At eighty-eight, she will be the oldest person in the history of our event.", "There is just one problem. Behind the boathouse, there is a stretch of two hundred meters with loose stones. Four firefighters have offered to carry her over it. They would like to know if she prefers slow or fast.", "Rosalind Pike"] }],
  })),
  unit(S, "p7", 13, "B2", "du-lich", questions([
    ["Chi tiết", "What do passengers get if their flight is two hours late?", ["A meal", "A hotel room", "$150", "Nothing"], "Bảng ghi trễ từ một tới ba tiếng thì được một bữa ăn."],
    ["Chi tiết", "Why was Ms. Blum's flight late?", ["An animal was in the engine", "There was a storm", "The captain was ill", "A passenger was missing"], "“There was an owl in the left engine”: có con cú trong động cơ."],
    ["Nối hai bài", "Why does Ms. Blum ask, “Is an owl weather?”", ["The airline does not pay for delays caused by weather", "She does not know what an owl is", "She is afraid of flying in storms", "She would like to see the owl"], "Trang web ghi “We do not pay when the weather is the reason.” Cô muốn biết chuyện con cú có bị tính như thời tiết không."],
    ["Nối ba bài", "How much money will Ms. Blum receive?", ["$150", "$75", "$300", "$45"], "Trễ hơn bốn tiếng thì bảng ghi 150 đô, và hãng trả lời “an owl is not weather”."],
    ["Chi tiết", "What does the airline say about the owl?", ["It was not hurt", "It lives at the airport", "It caused another delay", "It came from Dublin"], "“The owl is fine.”"],
  ], {
    passage: { form: "trang-web", title: "When your flight is late", body: ["Please write to us within thirty days. We do not pay when the weather is the reason."], table: [["How late?", "What you get"], ["One to three hours", "A meal"], ["More than three hours", "$150"], ["Canceled", "A new flight and a hotel room"]] },
    more: [
      { form: "email", title: "Flight 218 from Geneva", meta: [["From", "Cora Blum"], ["To", "Northway Air"], ["Date", "March 2"]], body: ["Hello,", "On Saturday, flight 218 from Geneva to Dublin was more than four hours late. The captain told us the truth, which I liked. There was an owl in the left engine, and it did not want to leave.", "I was on my way to my sister's birthday. When I arrived, the cake was gone, and so were the guests.", "I have read your web page three times, and I still have one question. Is an owl weather?", "Cora Blum"] },
      { form: "email", title: "Re: Flight 218 from Geneva", meta: [["From", "Northway Air"], ["To", "Cora Blum"], ["Date", "March 5"]], body: ["Dear Ms. Blum,", "We have discussed your question at length. One colleague said that the owl had come in with the wind. The other nine of us believe that an owl is not weather. You will have your money by Friday.", "We cannot bring back the cake, but we have asked a bakery in Dublin to deliver another one to your sister on Sunday. It has wings.", "The owl is fine. It was taken to a forest near the airport, and it did not say thank you.", "Northway Air"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "doi-song", questions([
    ["Chi tiết", "Who can suggest a name?", ["Everyone who lives in the town", "Only children", "Only members of the council", "People who worked on the bridge"], "“Everybody who lives in Port Ansel can send us an idea, and that includes children.”"],
    ["Nối hai bài", "What is the problem with Mr. Iversen's idea?", ["The person is still alive", "The name is too long", "He wrote too late", "Someone else had the same idea"], "Quy định ghi không đặt tên người còn sống, mà bà Rosa vẫn khỏe."],
    ["Chi tiết", "What did Rosa Lindt do for forty years?", ["She took people across the river", "She built boats", "She worked for the council", "She taught children to swim"], "“For forty years, she rowed us across”."],
    ["Suy luận", "Who had the idea for the final name?", ["Rosa Lindt", "Mr. Iversen", "Ms. Tanaka", "A schoolchild"], "Bà Rosa nói: “Then call it after my boat.” Tên cầu là tên chiếc thuyền của bà."],
    ["Chi tiết", "What will Ms. Lindt do on June 21?", ["She will cross the bridge first", "She will give a long speech", "She will sell her boat", "She will row under the bridge"], "“She will be the first person to walk across it.”"],
  ], {
    passage: { form: "thong-bao", title: "Our new bridge needs a name", body: ["Everybody who lives in Port Ansel can send us an idea, and that includes children. The name should have no more than three words. Please do not suggest the names of people who are still alive.", "Write to us by May 1. The bridge will open on June 21."] },
    more: [
      { form: "email", title: "Rosa's Bridge", meta: [["From", "Magnus Iversen"], ["To", "Town Council"], ["Date", "April 12"]], body: ["Dear council,", "Before there was a bridge, there was Rosa Lindt. For forty years, she rowed us across, in every kind of weather. She took my father to work and my mother to the hospital, and I was almost born in her boat. She never asked anyone for money who did not have any.", "I have not seen her for a long time. I think that it would be right to call it Rosa's Bridge.", "Magnus Iversen"] },
      { form: "email", title: "Re: Rosa's Bridge", meta: [["From", "Emi Tanaka, Town Council"], ["To", "Magnus Iversen"], ["Date", "May 9"]], body: ["Dear Mr. Iversen,", "Sixty-one people suggested the same woman, but there was a problem with the rules. I am happy to tell you what it was. I visited Ms. Lindt last week. She is ninety-six, and she beat me at cards.", "I explained the rule to her. “Then call it after my boat,” she said. The boat was called Patience, and so the bridge will be, too.", "Ms. Lindt will be with us on June 21. She will be the first person to walk across it. She says that it will feel like cheating.", "Emi Tanaka"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "suc-khoe", questions([
    ["Chi tiết", "What is true about the team?", ["It has not won for a long time", "It is looking for new players", "It plays on Saturdays", "It has a famous coach"], "“We have not won a game for two years.”"],
    ["Nối hai bài", "Which requirement does Mr. Sand NOT mention?", ["Having time on Sundays", "Having time on Tuesdays", "Being patient", "Being able to laugh"], "Ông nói rảnh tối thứ Ba và thứ Năm, kiên nhẫn và biết cười, nhưng không nhắc tới Chủ nhật."],
    ["Chi tiết", "What is Mr. Sand's job?", ["He leads a choir", "He is a football player", "He is a doctor", "He writes for a newspaper"], "“I have led a choir for twenty-two years.”"],
    ["Suy luận", "Why does Ms. Okoro like Mr. Sand's letter?", ["He does not promise too much", "He knows a lot about football", "He is a famous singer", "He lives near the field"], "“You are the only one who did not promise us a cup.”"],
    ["Nối ba bài", "When will Mr. Sand most likely meet the team?", ["At a training session", "At a concert", "After a game", "At a job interview in an office"], "Cô hẹn thứ Năm lúc bảy giờ, mà quảng cáo ghi thứ Năm là buổi tập."],
  ], {
    passage: { form: "quang-cao", title: "Coach wanted", body: ["We are the women's football team of Lower Marsh. We have not won a game for two years. Our last coach has moved to the mountains and does not answer the phone.", "We train on Tuesday and Thursday evenings, and we play on Sundays. You should be patient, and you should be able to laugh. It is not necessary to be famous.", "Write to Joy Okoro."] },
    more: [
      { form: "email", title: "I know nothing about football", meta: [["From", "Viktor Sand"], ["To", "Joy Okoro"]], body: ["Dear Ms. Okoro,", "I should be honest with you. I know nothing about football. I have led a choir for twenty-two years.", "However, I watched your last game. Eleven people were playing eleven different songs. I know how to make forty people breathe at the same moment, and how to make the loud ones listen to the quiet ones. I believe that this is your problem.", "I am free on Tuesday and Thursday evenings. I am patient, because I work with tenors. And I laughed twice while I was writing this.", "Viktor Sand"] },
      { form: "email", title: "Re: I know nothing about football", meta: [["From", "Joy Okoro"], ["To", "Viktor Sand"]], body: ["Dear Mr. Sand,", "Nine people have written to us. You are the only one who did not promise us a cup.", "I read your letter aloud in the locker room. When I got to the eleven different songs, it was silent for a while. Then our goalkeeper said, “He's right.”", "Could you come on Thursday at seven? Bring shoes that can get dirty. And could you also find out if you are free on Sundays? You forgot to say, and that is when we usually lose.", "Joy Okoro"] },
    ],
  })),
];
