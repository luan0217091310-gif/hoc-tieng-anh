import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-12";

export const de12Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "cong-viec", [
    p5("Giới từ", "We signed the contract ___ Monday.", ["on", "in", "at", "of"], "Ngày trong tuần đi với “on”: “on Monday”."),
    p5("So sánh", "Our new office is ___ than the old one.", ["bigger", "big", "biggest", "as big"], "Có “than” là so sánh hơn: “bigger”."),
    p5("Thì của động từ", "The conference ___ at nine tomorrow morning.", ["starts", "started", "starting", "start"], "Lịch đã định sẵn dùng hiện tại đơn, chủ ngữ số ít: “starts”."),
    p5("Dạng động từ", "Please ___ your name on the last page.", ["write", "writes", "writing", "wrote"], "Sau “please” là câu ra lệnh, dùng nguyên thể: “write”."),
    p5("Đại từ", "She has ___ own company.", ["her", "she", "hers", "herself"], "“Her own company” là công ty của riêng cô ấy."),
    p5("Giới từ", "The speaker talked ___ an hour.", ["for", "since", "until", "at"], "“For an hour” là trong một tiếng."),
    p5("Vốn từ", "I have a ___ with my lawyer at ten o'clock.", ["meeting", "metal", "medal", "melon"], "Cuộc hẹn gặp là “meeting”. Các từ kia chỉ gần chữ."),
    p5("Lượng từ", "There were ___ people that we needed more chairs.", ["so many", "too many", "very many", "as many"], "“So many… that…” là nhiều đến mức."),
    p5("Dạng động từ", "Did you ___ the e-mail from the bank?", ["get", "got", "getting", "gets"], "Sau “did” là động từ nguyên thể: “get”."),
    p5("Vốn từ", "We can ___ a taxi to the conference center.", ["take", "bake", "wake", "shake"], "Đi tắc-xi là “take a taxi”."),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Câu bị động", "The documents ___ to you by mail last week.", ["were sent", "sent", "send", "are sending"], "Giấy tờ được gửi đi, tuần trước: “were sent”."),
    p5("Vốn từ", "If you have any questions, please do not ___ to call us.", ["hesitate", "imitate", "irritate", "meditate"], "“Do not hesitate to call” là cứ gọi, đừng ngại."),
    p5("Dạng động từ", "The company was ___ in 1998 by two students.", ["founded", "found", "find", "finding"], "“Found” là thành lập, thể bị động là “was founded”. “Found” còn là quá khứ của “find”."),
    p5("Giới từ", "Not everyone agrees ___ the new rules.", ["with", "of", "from", "into"], "“Agree with” là đồng ý với."),
    p5("Loại từ", "Please read the contract ___ before you sign it.", ["carefully", "careful", "care", "caring"], "Bổ nghĩa cho “read” cần trạng từ: “carefully”."),
    p5("Đại từ quan hệ", "The woman ___ opened the conference is a minister.", ["who", "whose", "whom", "what"], "Thay cho người và làm chủ ngữ của “opened”: “who”."),
    p5("Giới từ", "We have been looking for an investor ___ March.", ["since", "for", "until", "during"], "“Since March” là từ tháng Ba tới giờ, đi với “have been looking”."),
    p5("Dạng V-ing", "She suggested ___ the meeting to Thursday.", ["moving", "to move", "move", "moves"], "Sau “suggest” dùng V-ing: “moving”."),
    p5("Từ nối", "___ he is only twenty, he has already started two companies.", ["Although", "Because", "Unless", "Despite"], "Hai ý trái nhau và theo sau là cả câu: “Although”."),
    p5("Từ nối", "Neither the buyer ___ the seller was happy.", ["nor", "or", "and", "but"], "“Neither… nor…” là cả hai đều không."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Loại từ", "The contract is ___ renewed every year.", ["automatically", "automatic", "automate", "automation"], "Bổ nghĩa cho “renewed” cần trạng từ: “automatically”."),
    p5("Phân từ", "Both sides are ___ to give three months' notice.", ["obliged", "oblige", "obligation", "obligingly"], "“Be obliged to” là có nghĩa vụ phải."),
    p5("Phân từ", "___ in two languages, the agreement can be used in both countries.", ["Written", "Writing", "Wrote", "To write"], "Bản thỏa thuận được viết, nghĩa bị động: “Written in two languages”."),
    p5("Đảo ngữ", "Should there ___ any delay, the supplier must inform the buyer.", ["be", "is", "was", "been"], "“Should there be” là nếu có, đứng thay cho “if there should be”."),
    p5("Vốn từ", "The company applied for a ___ to protect its invention.", ["patent", "patient", "parent", "pattern"], "“Patent” là bằng sáng chế. Các từ kia chỉ gần chữ."),
    p5("Vốn từ", "The judge decided in ___ of the tenant.", ["favor", "flavor", "fever", "favorite"], "“In favor of” là nghiêng về, có lợi cho."),
    p5("Đảo ngữ", "No sooner ___ her speech than the lights went out.", ["had she begun", "she had begun", "she began", "has she begun"], "“No sooner” đứng đầu câu thì đảo: “had she begun… than…”"),
    p5("Giới từ", "The young company is highly dependent ___ a single customer.", ["on", "of", "from", "in"], "“Dependent on” là phụ thuộc vào."),
    p5("Loại từ", "The deal was worth ___ more than we had thought.", ["considerably", "considerable", "consider", "consideration"], "Bổ nghĩa cho “more” cần trạng từ: “considerably more” là nhiều hơn đáng kể."),
    p5("Từ nối", "The agreement is not valid, ___ neither side has signed it.", ["as", "although", "unless", "so that"], "Chưa ai ký là lý do bản thỏa thuận chưa có giá trị: “as” là vì."),
  ]),

  unit(S, "p6", 1, "A2", "cong-viec", blanks({
    form: "thong-bao", title: "Welcome to Room 3",
    body: ["There are headphones on every chair. Put them [1] and choose your language. English is number one, and Spanish is number two. [2]",
      "If you cannot hear [3], please raise your hand, and somebody will help you.",
      "Please leave the headphones on your chair [4] you go to lunch. Last year, forty of them went to lunch, too."],
  }, [
    ["Cụm động từ", ["on", "to", "of", "by"], "“Put on headphones” là đeo tai nghe vào."],
    ["Chọn câu", ["You will find the other numbers on the back.", "The coffee is on the first floor.", "Spanish is a beautiful language.", "The room has four windows."], "Đang nói số của từng thứ tiếng, nên câu tiếp chỉ chỗ xem các số còn lại."],
    ["Đại từ", ["anything", "nothing", "none", "no"], "Câu đã có “cannot” nên dùng “anything”, không phủ định hai lần."],
    ["Từ nối", ["when", "that", "what", "which"], "“When you go to lunch” là khi đi ăn trưa."],
  ])),
  unit(S, "p6", 2, "B1", "cong-viec", blanks({
    form: "email", title: "The name of your company", meta: [["From", "Harold Finch, Business Office"], ["To", "Ana Quiroga"]],
    body: ["Dear Ms. Quiroga,", "Thank you for [1] your company with our office. Unfortunately, we cannot accept the name “The Best Cookies in the World.” [2]",
      "A name has to be true. At the very least, nobody should be able to show that it is [3].",
      "Please send us a new name [4] the end of the month. There will be no extra charge.",
      "My colleagues and I have tried the cookies that you sent with your letter. We would have liked to say yes.", "Harold Finch"],
  }, [
    ["Dạng V-ing", ["registering", "register", "registered", "registration"], "Sau giới từ “for” dùng V-ing, và còn có tân ngữ “your company”."],
    ["Chọn câu", ["Our rules do not allow it.", "We have already printed it.", "Your shop opens at six.", "The office is closed on Fridays."], "“It” là cái tên vừa bị từ chối. Câu sau giải thích luật: tên phải đúng sự thật."],
    ["Loại từ", ["false", "falsely", "falseness", "falsify"], "Sau “is” cần tính từ: “false” là sai."],
    ["Giới từ", ["by", "since", "among", "during"], "“By the end of the month” là chậm nhất cuối tháng."],
  ])),
  unit(S, "p6", 3, "B1", "cong-viec", blanks({
    form: "bai-bao", title: "Back to the garage",
    body: ["Noor Aziz and Ben Tully [1] their first backpack in a garage. Five years later, they had eighty employees, three floors of offices, and a room for yoga. [2]",
      "“We had meetings about meetings,” says Aziz.",
      "Last spring, they sold the furniture and went back to the garage [3] it had all begun. There are nine of them now. Nobody writes reports anymore, because everybody can see [4] everybody else is doing. “We sell less,” says Tully, “but I know how to sew again.”"],
  }, [
    ["Thì của động từ", ["sewed", "sew", "have sewn", "sewing"], "Chuyện năm năm trước, đã xong: “sewed”."],
    ["Chọn câu", ["What they did not have was time to make backpacks.", "The yoga teacher came from India.", "Backpacks are useful on long trips.", "The garage belonged to an uncle."], "Có đủ thứ, chỉ thiếu thời gian làm việc chính. Câu sau kể toàn họp hành."],
    ["Đại từ quan hệ", ["where", "which", "who", "what"], "Thay cho nơi chốn: “the garage where it had all begun”."],
    ["Từ nối", ["what", "that", "who", "whose"], "“See what everybody else is doing” là thấy người khác đang làm gì."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Our cleaning contract", meta: [["From", "Signe Lund, Fjord Software"], ["To", "Ray Haldane, Haldane Cleaning"]],
    body: ["Dear Mr. Haldane,", "I am writing to let you know that we will not be [1] our contract with you when it ends on June 30. [2] Your team has cleaned our offices for nine years, and there has never been a single complaint.",
      "In July, however, we are moving to a building [3] cleaning is included in the rent.",
      "I have recommended you to the company that is moving in after us. They have already asked me for your number, [4] I was very happy to give them.",
      "Please tell Rosa that she can keep the plant. It only grows when she talks to it.", "Signe Lund"],
  }, [
    ["Dạng động từ", ["renewing", "renewed", "renewal", "renew"], "“Will not be renewing” là sẽ không ký tiếp, còn có tân ngữ “our contract”."],
    ["Chọn câu", ["This has nothing to do with the quality of your work.", "We have never been happy with your work.", "The contract was signed in blue ink.", "You still owe us some money."], "Câu sau khen chín năm không một lời phàn nàn, nên lý do không phải vì làm dở."],
    ["Đại từ quan hệ", ["where", "which", "when", "what"], "Thay cho nơi chốn, theo sau là cả câu: “where cleaning is included”."],
    ["Đại từ quan hệ", ["which", "that", "it", "what"], "Sau dấu phẩy thay cho “your number”: “which”, không dùng “that”."],
  ])),

  unit(S, "p7", 1, "A2", "cong-viec", questions([
    ["Chi tiết", "How much do the umbrellas cost?", ["Nothing", "Two dollars", "Ten dollars", "Twenty dollars"], "“They are free for all guests of the conference.”"],
    ["Chi tiết", "Where can people return an umbrella?", ["At any hotel with a blue basket", "Only at the conference center", "At the train station", "In a shop"], "“Every hotel with a blue basket will take it back.”"],
  ], { passage: { form: "thong-bao", title: "It always rains here", body: ["Please take an umbrella. They are free for all guests of the conference.", "When the sun comes out, you do not have to come back to us. Every hotel with a blue basket will take it back. Thank you, and stay dry!"] } })),
  unit(S, "p7", 2, "A2", "cong-viec", questions([
    ["Lý do", "Why are Ivo and Nell writing to each other?", ["They cannot find each other", "They have lost a contract", "They need a new lawyer", "They want to move to Park Street"], "Cả hai cùng nói đang đứng trước văn phòng luật sư mà không thấy nhau."],
    ["Hàm ý", "At 9:05, what does Ivo most likely mean when he writes, “He moved in March”?", ["Nell is at the old address", "The lawyer is on vacation", "The office is closed today", "Nell is too early"], "Luật sư dời văn phòng từ tháng Ba, mà Nell đang đứng ở chỗ cũ trên đường Park."],
  ], { passage: { form: "tin-nhan", body: ["Ivo (9:01): I'm in front of the lawyer's office. Where are you?", "Nell (9:02): In front of the lawyer's office.", "Ivo (9:03): I can't see you. Which street?", "Nell (9:04): Park Street.", "Ivo (9:05): He moved in March.", "Nell (9:06): Don't sign anything without me!"] } })),
  unit(S, "p7", 3, "A2", "cong-viec", questions([
    ["Chi tiết", "Where can people hear about contracts?", ["In Room 5", "In Room 2", "In Hall A", "In the garden"], "Bảng ghi “Contracts for Beginners” ở phòng 5."],
    ["Chi tiết", "When does the talk about mistakes begin?", ["At 2:00", "At 9:00", "At 10:00", "At 11:30"], "“What I Did Wrong” là bài nói về sai lầm, lúc 2:00."],
  ], { passage: { form: "lich", title: "Start-Up Day: program", body: ["Lunch is from 12:30 to 2:00 in the garden."], table: [["Time", "Talk", "Where"], ["9:00", "Welcome", "Hall A"], ["10:00", "Your First Customer", "Room 2"], ["11:30", "Contracts for Beginners", "Room 5"], ["2:00", "What I Did Wrong", "Hall A"]] } })),
  unit(S, "p7", 4, "B1", "cong-viec", questions([
    ["Mục đích bài", "Why did Ms. Petrova write the e-mail?", ["To report a mistake", "To ask for more work", "To send a bill", "To cancel a contract"], "Công ty trả tiền bà năm lần cho một việc, bà báo lại."],
    ["Chi tiết", "What does Ms. Petrova ask for?", ["An account number", "A new contract", "A phone call", "A copy of the manual"], "“Please send me the number of an account”: để bà trả lại tiền."],
  ], { passage: { form: "email", title: "Thank you, thank you, thank you", meta: [["From", "Olga Petrova, translator"], ["To", "Brandt Machines"]], body: ["Hello,", "In April, I translated the manual for your coffee machine. You paid me on May 2. Thank you. You also paid me on May 3, May 4, May 5, and May 6. It is a good manual, but it is not that good.", "Please send me the number of an account, and I will return the money. And could you please look for the person who presses the button every morning? My bank has started to call me “madam.”", "Olga Petrova"] } })),
  unit(S, "p7", 5, "B1", "cong-viec", questions([
    ["Ý chính", "What does Class 4B offer?", ["To listen to business ideas", "To design a website", "To sell products", "To clean offices"], "“You have ten minutes to explain your idea to twenty-three children.”"],
    ["Chi tiết", "What happens if the children are bored?", ["They start to draw", "They leave the room", "They fall asleep", "They ask for their money back"], "“If they start to draw, you have a problem.”"],
    ["Chi tiết", "What is the money used for?", ["A class trip", "New computers", "A business prize", "School lunches"], "“It costs $50, which goes into the box for our class trip.”"],
  ], { passage: { form: "trang-web", title: "Ask Class 4B", body: ["Are you starting a company? Does your mother say that your idea is wonderful? Come and see us.", "You have ten minutes to explain your idea to twenty-three children who are nine and ten years old. They will not be polite. If they start to draw, you have a problem. If they ask questions, write them down. Your bank will ask the same ones, but it will take longer.", "It costs $50, which goes into the box for our class trip. Please do not bring candy. We want them to be honest."] } })),
  unit(S, "p7", 6, "B1", "cong-viec", questions([
    ["Chi tiết", "How long may each speaker talk?", ["Eighteen minutes", "Eight minutes", "Thirty minutes", "An hour"], "“You have eighteen minutes.”"],
    ["Chi tiết", "What happens when a speaker's time is over?", ["The microphone goes off", "Music is played", "Somebody rings a bell", "The doors are opened"], "“When it turns red, your microphone will turn itself off.”"],
    ["Chi tiết", "What do speakers have to send by June 1?", ["One sentence about their talk", "A photo of themselves", "All of their slides", "A copy of their passport"], "“By June 1, please send us one sentence that says what your talk is about.”"],
  ], { passage: { form: "trang-web", title: "For our speakers", body: ["You have eighteen minutes. There is a small lamp in front of you. When it turns yellow, you have two minutes left. When it turns red, your microphone will turn itself off. This is not personal. It happened to a president once.", "By June 1, please send us one sentence that says what your talk is about. If you cannot do it in one sentence, please call us, and we will find it together.", "Half of our guests will be listening to an interpreter. Please speak slowly, and do not begin with a joke about the weather."] } })),
  unit(S, "p7", 7, "B1", "cong-viec", questions([
    ["Ý chính", "What does Ms. Moura do on Saturdays?", ["She answers legal questions at a market", "She sells cheese", "She teaches at a university", "She writes for a newspaper"], "Luật sư ngồi giữa quầy phô mai và quầy hoa, ai hỏi gì cũng trả lời."],
    ["Lý do", "Why did Ms. Moura start doing this?", ["People were afraid to come to her office", "Her office was too small", "She wanted to earn more money", "A friend at the market needed help"], "“People do not come to a lawyer until it is too late,” vì họ sợ căn phòng làm việc."],
    ["Chi tiết", "How do people pay Ms. Moura?", ["With things from the market", "By credit card", "With flowers only", "They pay at her office"], "“She has been paid in eggs, in onions, and once in a live chicken.”"],
  ], { passage: { form: "bai-bao", title: "The lawyer next to the cheese", body: ["On Saturdays, Ines Moura takes a folding table, two chairs, and a sign to the market in Vila Real. The sign says, “Lawyer. Five minutes.” She sits between the cheese and the flowers.", "“People do not come to a lawyer until it is too late,” she says. “They are afraid of the carpet and the big desk. Here, they come with a bag of potatoes, and they show me a letter that they have been carrying around for weeks.” Most of the time, she says, the letter is harmless.", "She does not take money at the market. She has been paid in eggs, in onions, and once in a live chicken. “I took the case,” says Moura. “The chicken lives with my sister.”"] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To suggest a written contract", "To end a business relationship", "To invite someone to a wedding", "To complain about the price of wool"], "“I would therefore like to write down what we have always done.”"],
    ["Chi tiết", "What did the two fathers do when they could not agree?", ["They went fishing", "They called a lawyer", "They shook hands", "They asked their children"], "“When they could not agree on something, they went fishing.”"],
    ["Lý do", "Why does Ms. Holm want to change something now?", ["Someone else will run the farm", "The price has gone up", "She no longer trusts Mr. Reiter", "Her father is ill"], "“Next year, however, my daughter will take over the farm.”"],
    ["Chèn câu", "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Once, it took a whole weekend.”", ["[2]", "[1]", "[3]", "[4]"], "“It” là chuyện đi câu để làm hòa. Thường mất một buổi chiều, có lần mất cả cuối tuần."],
  ], { passage: { form: "email", title: "What our fathers never wrote down", meta: [["From", "Edda Holm"], ["To", "Paul Reiter"]], body: ["Dear Paul,", "For forty years, your father bought wool from my father, and there was never a piece of paper. They shook hands in January, and that was the contract. [1] When they could not agree on something, they went fishing. It usually took one afternoon. [2]", "You and I have continued in the same way, and I have never been sorry about it. [3] Next year, however, my daughter will take over the farm. She has never met you, and she does not like fishing.", "I would therefore like to write down what we have always done: how much, how good, by when, and what happens after a bad winter. Two pages will be enough. [4] Please do not think that I have stopped trusting you. Come in January, as always. I will bring the paper, and you bring the fishing rods.", "Edda Holm"] } })),
  unit(S, "p7", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What is the article mainly about?", ["A company that was sold to its workers", "A piano that is very old", "A competition between two companies", "A woman who lost her job"], "Bà chủ bán hãng đàn cho năm mươi tám người thợ của mình."],
    ["Lý do", "Why did Ms. Amsel refuse the other offers?", ["The factory would have been closed", "The price was too low", "She did not want to retire", "The buyers did not like music"], "“All three of them wanted the name, and none of them wanted the factory.”"],
    ["Vốn từ trong bài", "The word “interest” in paragraph 2 is closest in meaning to", ["extra money", "curiosity", "attention", "a hobby"], "Trả tiền dần mà không tính lãi: “interest” ở đây là tiền lãi, “extra money”."],
    ["Suy luận", "What is suggested about the workers?", ["They now take more care of small things", "They earn less than before", "They would like to sell the company", "They work fewer hours"], "Đèn trong nhà kho được tắt mỗi tối, chuyện trước đây chưa từng có."],
  ], { passage: { form: "bai-bao", title: "Fifty-eight new owners", body: ["When Ruth Amsel turned sixty-three, she received three offers for her piano factory. Each of them would have made her rich. All three of them wanted the name, and none of them wanted the factory.", "“I would have had a beautiful garden,” she says, “and I would never have been able to walk through this town again.” Instead, she sold the company to the fifty-eight people who work there. They could not pay her at once, so they are paying her over twelve years, without interest.", "Has anything changed? “They argue more,” says Amsel, who still comes in on Fridays to play every piano that is finished. “And somebody turns off the lights in the storeroom at night. In thirty years, I could not make them do that.”"] } })),
  unit(S, "p7", 10, "B2", "cong-viec", questions([
    ["Vấn đề", "What is the problem?", ["The wrong flag has been put up", "A guest has not arrived", "A shop has closed", "The flags are too small"], "“Tom, that's Ireland. Hers begins with orange.”"],
    ["Chi tiết", "Who will arrive at nine o'clock?", ["An ambassador", "A shop owner", "The Irish guests", "A photographer"], "“The ambassador of Ivory Coast will be here at nine”."],
    ["Hàm ý", "At 8:41, what does Tom most likely mean when he writes, “Nadia, you're a genius”?", ["Her idea will solve the problem", "She has bought a new flag", "She speaks many languages", "She knows the ambassador"], "Hai lá cờ cùng ba màu nhưng ngược thứ tự, nên lật lại là đúng."],
    ["Suy luận", "What will someone most likely do after ten o'clock?", ["Buy another flag", "Pick up the ambassador", "Close the hall", "Call the Irish guests"], "Khách Ireland thứ Năm mới tới, mà tiệm mở lúc mười giờ: sẽ có người đi mua cờ cho họ."],
  ], { passage: { form: "tin-nhan", body: ["Lea Brandt (8:31): The ambassador of Ivory Coast will be here at nine, and I can't find her flag.", "Tom Reyes (8:33): It's at the front. I put it up myself. Green, white, and orange.", "Lea Brandt (8:34): Tom, that's Ireland. Hers begins with orange.", "Tom Reyes (8:35): Oh, no. And the flag shop doesn't open until ten.", "Nadia Karim (8:37): How far away from it are you?", "Tom Reyes (8:38): I'm standing right under it.", "Nadia Karim (8:39): Then take it down and turn it around.", "Tom Reyes (8:41): Nadia, you're a genius.", "Lea Brandt (8:42): And what about the guests from Ireland?", "Nadia Karim (8:43): They're coming on Thursday. And the shop opens at ten."] } })),

  unit(S, "p7", 11, "B1", "cong-viec", questions([
    ["Chi tiết", "What is included in every price?", ["Coffee", "A parking space", "A telephone", "Lunch"], "“Coffee, internet, and good advice are included in every price.”"],
    ["Nối hai bài", "How much will Mr. Mensah most likely pay each month?", ["$420", "$160", "$90", "$850"], "Ba người và cần phòng có cửa: phòng nhỏ cho tối đa bốn người, 420 đô."],
    ["Lý do", "Why does Mr. Mensah need a door?", ["His company makes a lot of noise", "He has many visitors", "He works at night", "He has expensive machines"], "“We test alarm clocks. All day.”"],
    ["Chi tiết", "What is special about the company's product?", ["It is made for people who sleep deeply", "It is very quiet", "It is made of wood", "It is meant for children"], "Đồng hồ báo thức cho “people who can sleep through anything”."],
    ["Chi tiết", "What does Mr. Mensah want to know?", ["If he can bring an animal", "If he can pay later", "If there is an elevator", "If he can paint the walls"], "“Is there a rule about dogs?”"],
  ], {
    passage: { form: "trang-web", title: "The Old Post Office: space for new companies", body: ["Coffee, internet, and good advice are included in every price. You can leave at the end of any month."], table: [["What you get", "For", "Price a month"], ["A seat at the long table", "one person", "$90"], ["Your own desk", "one person", "$160"], ["Small room with a door", "up to four people", "$420"], ["Large room with a door", "up to ten people", "$850"]] },
    more: [{ form: "email", title: "We need a door", meta: [["From", "Kofi Mensah"], ["To", "The Old Post Office"], ["Date", "April 12"]], body: ["Hello,", "There are three of us, and we would like to move in on May 1. At the moment, we are working in my parents' kitchen, and they have asked us, very politely, to leave.", "I should tell you why we need a room with a door. We test alarm clocks. All day. Our clock is for people who can sleep through anything, so it does not just ring. It also shouts your name, and in the end, it rolls under the bed.", "Is there a rule about dogs? Ours is called Monday. She is the only one of us who sleeps through the clock, so we need her.", "Kofi Mensah"] }],
  })),
  unit(S, "p7", 12, "B2", "cong-viec", questions([
    ["Chi tiết", "According to the web page, who does not have to pay?", ["Speakers", "Students", "People who come for one day", "People who sign up early"], "Bảng ghi diễn giả: “Free” ở cả hai cột."],
    ["Nối hai bài", "How much did Dr. Vass pay when she signed up?", ["$300", "$400", "$90", "$140"], "Bà đăng ký ngày 30 tháng Ba, còn trong hạn sớm, giá thường 300 đô."],
    ["Lý do", "Why is Mr. Okada writing to Dr. Vass?", ["A speaker cannot come", "Her payment did not arrive", "Her hotel is full", "She has won a prize"], "“Professor Lind has broken his leg”, nên thiếu một diễn giả."],
    ["Vốn từ trong bài", "In the e-mail, the word “deliver” in paragraph 2 is closest in meaning to", ["give", "carry", "send", "rescue"], "“Deliver a talk” là trình bày một bài nói: “give”. “Carry” là nghĩa giao hàng."],
    ["Nối hai bài", "What will happen if Dr. Vass says yes?", ["She will get her money back", "She will have to pay more", "She will come for one day only", "She will need a new passport"], "Diễn giả được miễn phí, nên ban tổ chức sẽ trả lại số tiền bà đã đóng."],
  ], {
    passage: { form: "trang-web", title: "World Water Conference, June 9 to 11", body: ["Sign up by March 31 to pay less."], table: [["Who", "Until March 31", "From April 1"], ["Regular guest", "$300", "$400"], ["Student", "$90", "$120"], ["One day only", "$140", "$180"], ["Speaker", "Free", "Free"]] },
    more: [{ form: "email", title: "An unusual request", meta: [["From", "Kenji Okada, World Water Conference"], ["To", "Irina Vass"], ["Date", "April 20"]], body: ["Dear Dr. Vass,", "Thank you for signing up as a regular guest on March 30. When you did, you wrote something in the box for special wishes. Most people write “no fish.” You wrote half a page about what is wrong with our program.", "You were right. And now Professor Lind has broken his leg. Would you like to deliver a talk on June 10 about the subject that we forgot? You would have eighteen minutes and eight hundred listeners.", "If you say yes, you will be a speaker, and we will return what you have paid. If you say no, we will put your half page on the screen and sit in front of it in silence.", "Kenji Okada"] }],
  })),
  unit(S, "p7", 13, "B2", "cong-viec", questions([
    ["Chi tiết", "According to the agreement, what is NOT allowed?", ["Keeping animals", "Painting the walls", "Working at night", "Having visitors"], "Khoản 4 ghi “No animals in the building.”"],
    ["Nối hai bài", "Which part of the agreement did the owner not follow?", ["Number 12", "Number 4", "Number 7", "Number 9"], "Khoản 12 ghi chủ nhà sửa lò sưởi trong ba ngày, mà lò đã hỏng sáu ngày."],
    ["Chi tiết", "What did Ms. Tran do because of the cold?", ["She got a cat", "She bought a heater", "She worked at home", "She called a lawyer"], "“So, on Monday, we got a cat.”"],
    ["Nối ba bài", "What does Mr. Abbott decide about number 4?", ["He makes an exception", "He wants to add a new rule", "He asks a judge", "He raises the rent"], "Khoản 4 cấm con vật, nhưng ông xem con mèo là nhân viên nên cho ở lại."],
    ["Chi tiết", "What will happen in January?", ["Ms. Tran will pay less", "The building will be sold", "The cat will move out", "The rent will go up"], "“You will pay $200 less in January.”"],
  ], {
    passage: { form: "phieu", title: "Rental agreement: 18 Canal Street, second floor", body: ["Signed on September 1 by George Abbott (owner) and Linh Tran (Paperbird Games)."], table: [["Number", "What we have agreed"], ["4", "No animals in the building."], ["7", "No loud music after 10 p.m."], ["9", "The walls may be painted in any color."], ["12", "If the heating breaks, the owner repairs it within three days."]] },
    more: [
      { form: "email", title: "Six degrees", meta: [["From", "Linh Tran"], ["To", "George Abbott"], ["Date", "December 11"]], body: ["Dear Mr. Abbott,", "The heating has been broken for six days. I have called you four times. It is six degrees in our office. We are making a computer game about penguins, and it has never been so easy to imagine how they feel.", "Nobody can type with gloves. So, on Monday, we got a cat. She is very warm, and she sits on whoever needs her most. We take turns.", "I know what number 4 says. I also know what number 12 says.", "Linh Tran"] },
      { form: "email", title: "Re: Six degrees", meta: [["From", "George Abbott"], ["To", "Linh Tran"], ["Date", "December 12"]], body: ["Dear Ms. Tran,", "I was in the hospital, and my phone was not. That is a reason, but it is not an excuse. Somebody will be there tomorrow at eight. You will pay $200 less in January.", "About the cat: My lawyer wrote number 4, and he has never been cold in his life. In my opinion, someone who does the work of a heater is not an animal. She is an employee. She can stay when the heating is back.", "What do you pay her?", "George Abbott"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "du-lich", questions([
    ["Chi tiết", "What is the cheapest way to get to the conference center?", ["The bus", "The boat", "The train", "The taxi"], "Bảng ghi xe buýt 4 đô, rẻ nhất."],
    ["Nối hai bài", "Why does Ms. Dube not want to take the boat?", ["She feels ill on boats", "It is too expensive", "It takes too long", "It leaves too early"], "“I get sick on anything that floats.”"],
    ["Nối hai bài", "Why can Ms. Dube not take the train?", ["It is not running that week", "It does not stop at the airport", "It is too slow", "The tickets are sold out"], "Bảng ghi tàu mất 25 phút, nhưng ông Moen báo tuần đó tàu không chạy vì sửa đường ray."],
    ["Nối ba bài", "How long will Ms. Dube's trip to the conference center most likely take?", ["35 minutes", "25 minutes", "70 minutes", "90 minutes"], "Cuối cùng bà phải đi thuyền, bảng ghi 35 phút."],
    ["Chi tiết", "What has been changed for Ms. Dube?", ["The time of her talk", "Her flight", "Her hotel", "The topic of her talk"], "“I have also moved your talk from nine to ten.”"],
  ], {
    passage: { form: "trang-web", title: "From the airport to the conference center", body: ["The conference center is on the other side of the bay."], table: [["How", "How long", "Price"], ["Train", "25 minutes", "$9"], ["Boat", "35 minutes", "$12"], ["Taxi", "70 minutes in the morning", "$60"], ["Bus", "90 minutes", "$4"]] },
    more: [
      { form: "email", title: "My arrival", meta: [["From", "Lindiwe Dube"], ["To", "Harald Moen, City of the Future"], ["Date", "October 2"]], body: ["Dear Mr. Moen,", "My plane lands on October 14 at 7:40 in the morning, and I am supposed to speak at nine. That will be close, but it should work if I take the train.", "I would rather not take the boat. I get sick on anything that floats. Once, I even got sick in a museum, in front of a painting of a ship.", "Could someone please send me the address of the hall in your language, in case I have to ask?", "Lindiwe Dube"] },
      { form: "email", title: "Re: My arrival", meta: [["From", "Harald Moen, City of the Future"], ["To", "Lindiwe Dube"], ["Date", "October 3"]], body: ["Dear Ms. Dube,", "I am very sorry. There are no trains in the week of October 14, because the tracks are being repaired. In a taxi, you would still be on the bridge at nine.", "I am afraid that it has to be the boat. But I have spoken to the captain. She says that you should sit at the back, look at the mountains, and eat dry bread. She will bring the bread. I will be next to you with ginger tea, and I will tell you such boring things about the city that you will forget the water.", "I have also moved your talk from nine to ten. The address is attached. So is a photo of the captain.", "Harald Moen"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "doi-song", questions([
    ["Mục đích bài", "What is the purpose of the web page?", ["To collect money for a movie theater", "To sell old furniture", "To announce a new film", "To find an actor"], "“We need $30,000 to open the Star again.”"],
    ["Nối hai bài", "How much did Ms. Marsh give?", ["$100", "$20", "$500", "$40"], "Bà được đặt tên lên một chiếc ghế: phần của người góp 100 đô."],
    ["Chi tiết", "What did Bernard do at the movies?", ["He slept", "He laughed loudly", "He ate popcorn", "He took notes"], "“In forty-one years, he never saw the end of a film.”: ông ngủ suốt."],
    ["Chi tiết", "Why does Ms. Marsh want a seat in the last row?", ["It is next to the heater", "It is the cheapest", "It is close to the exit", "It has the best view"], "“It has to be in the last row, next to the heater.”"],
    ["Suy luận", "What does Mr. Quist suggest about Bernard's seat?", ["People tend to fall asleep in it", "It is broken", "It is reserved for Ms. Marsh only", "It has been moved to the front"], "Ba người ngồi thử thì cả ba đều ngủ mất."],
  ], {
    passage: { form: "trang-web", title: "Forty seats, one dream", body: ["The Star was our town's only movie theater. It has been closed since 2009. We need $30,000 to open the Star again. Will you help us?"], table: [["You give", "You get"], ["$20", "Two tickets for the first evening"], ["$100", "A name of your choice on one of the seats"], ["$500", "One evening a year on which you choose the film"]] },
    more: [
      { form: "email", title: "A name for a seat", meta: [["From", "Hilda Marsh"], ["To", "Friends of the Star"], ["Date", "February 20"]], body: ["Dear friends,", "I have sent you the money for a seat today. Please write “Bernard” on it. That was my husband.", "We went to the Star every Friday. I went for the films, and he went for me. As soon as it got dark, he fell asleep. In forty-one years, he never saw the end of a film. On the way home, I told him what had happened, and he always said, “I knew it.”", "It has to be in the last row, next to the heater. That was his place.", "Hilda Marsh"] },
      { form: "email", title: "Re: A name for a seat", meta: [["From", "Oskar Quist, Friends of the Star"], ["To", "Hilda Marsh"], ["Date", "May 4"]], body: ["Dear Ms. Marsh,", "We have done it! The Star will open on May 30, and there is a small sign on seat 40, in the last row, next to the heater. It says “Bernard.”", "Three of us have tried it out during a film. I am sorry to say that none of us can tell you how it ends.", "Seat 39 is free on the first evening. It does not have a name yet, but I have put a piece of paper on it that says “Hilda.” Would you come, and tell us afterward what happened?", "Oskar Quist"] },
    ],
  })),
];
