import type { Lesson } from "../types.ts";
import { blanks, p5, questions, unit } from "./khuon.ts";

const S = "de-2";

export const de2Doc: Lesson[] = [
  unit(S, "p5", 1, "A2", "cong-viec", [
    p5("Đại từ sở hữu", "Mr. Cole left ___ keys in the meeting room.", ["his", "him", "he", "himself"], "Trước danh từ “keys” cần tính từ sở hữu: “his keys”. “Him” là tân ngữ, không đứng trước danh từ."),
    p5("Giới từ", "The office will be closed ___ Monday because of the holiday.", ["on", "in", "at", "of"], "Trước thứ trong tuần dùng “on”: “on Monday”."),
    p5("Thì của động từ", "The delivery truck usually ___ before eight in the morning.", ["arrives", "arrive", "arriving", "to arrive"], "“Usually” nói thói quen nên dùng hiện tại đơn; “truck” số ít nên thêm “s”."),
    p5("Loại từ", "Please read the instructions ___ before you use the machine.", ["carefully", "careful", "care", "caring"], "Bổ nghĩa cho động từ “read” phải là trạng từ: “carefully”."),
    p5("Từ nối", "The hotel is small, ___ the rooms are very comfortable.", ["but", "or", "if", "so that"], "Hai ý trái nhau: nhỏ nhưng thoải mái, nên dùng “but”."),
    p5("Hòa hợp chủ ngữ", "The list of new products ___ on the last page.", ["is", "are", "were", "have"], "Chủ ngữ là “the list”, số ít, nên dùng “is”. “Products” đứng gần nhưng không phải chủ ngữ."),
    p5("Vốn từ", "You can ___ a table by calling the restaurant.", ["reserve", "borrow", "arrive", "invite"], "“Reserve a table” là đặt bàn. “Borrow” là mượn, “invite” đi với người."),
    p5("So sánh", "This is the ___ building in the city.", ["tallest", "taller", "tall", "most tall"], "Có “the” và “in the city” nên dùng so sánh nhất. “Tall” là tính từ ngắn nên thêm “-est”."),
    p5("Động từ khuyết thiếu", "All staff must ___ a name tag at the event.", ["wear", "wears", "wearing", "to wear"], "Sau “must” dùng động từ nguyên thể không “to”: “must wear”."),
    p5("Lượng từ", "We do not have ___ paper left for the printer.", ["much", "many", "few", "several"], "“Paper” (giấy) không đếm được nên đi với “much”. Ba chữ kia đi với danh từ đếm được số nhiều."),
  ]),
  unit(S, "p5", 2, "B1", "cong-viec", [
    p5("Loại từ", "The success of the project depends on the ___ of every team member.", ["cooperation", "cooperate", "cooperative", "cooperatively"], "Giữa “the” và “of” cần danh từ: “the cooperation of”."),
    p5("Câu bị động", "The annual report will be ___ to all shareholders next week.", ["sent", "send", "sending", "sends"], "Sau “will be” ở nghĩa bị động cần quá khứ phân từ: “will be sent”."),
    p5("Vốn từ", "The restaurant is ___ for its fresh seafood.", ["known", "seen", "called", "heard"], "“Be known for” là nổi tiếng vì điều gì. Các chữ kia không đi với “for” theo nghĩa này."),
    p5("Từ nối", "Ms. Lund will answer your questions ___ she returns from her trip.", ["when", "during", "while", "despite"], "Một việc xảy ra ngay khi việc kia xong nên dùng “when”. “While” đi với việc đang kéo dài, không hợp với “returns”."),
    p5("Đại từ quan hệ", "The company ___ makes these chairs is based in Denmark.", ["that", "who", "where", "whose"], "Thay cho “the company” (vật, tổ chức) và làm chủ ngữ của “makes” nên dùng “that”."),
    p5("Giới từ", "The conference room can hold ___ to sixty people.", ["up", "over", "about", "near"], "“Up to sixty people” là tối đa sáu mươi người. Các chữ kia không đi với “to” ở đây."),
    p5("Động từ nguyên thể", "The manager decided ___ the store an hour earlier.", ["to open", "opening", "open", "opened"], "Sau “decide” dùng “to” và động từ: “decided to open”."),
    p5("Vốn từ", "Please ___ the attached form and return it by Friday.", ["complete", "compete", "conclude", "close"], "“Complete a form” là điền đầy đủ mẫu đơn. “Compete” là thi đấu, chỉ giống mặt chữ."),
    p5("Thì của động từ", "By the time the guests arrived, the staff ___ the hall.", ["had decorated", "has decorated", "decorates", "will decorate"], "Việc trang trí xong trước một mốc quá khứ (“arrived”) nên dùng quá khứ hoàn thành."),
    p5("Đại từ phản thân", "Mr. Osman repaired the copier by ___.", ["himself", "his", "he", "him"], "“By himself” là tự mình làm, không ai giúp."),
  ]),
  unit(S, "p5", 3, "B2", "cong-viec", [
    p5("Vốn từ", "The new software allows us to ___ orders twice as quickly.", ["process", "progress", "proceed", "promote"], "“Process an order” là xử lý đơn hàng. “Proceed” và “progress” không có tân ngữ đi liền sau."),
    p5("Câu điều kiện", "If you ___ any questions about your bill, please contact our office.", ["have", "had had", "will have", "would have"], "Điều kiện có thể xảy ra, vế chính là lời yêu cầu, nên vế “if” dùng hiện tại đơn."),
    p5("Đảo ngữ", "Not only ___ the prices, but it also improved its service.", ["did the airline lower", "the airline lowered", "the airline did lower", "lowered the airline"], "“Not only” đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ: “did the airline lower”."),
    p5("Phân từ", "The documents ___ on your desk need your signature today.", ["lying", "lay", "lain", "lies"], "Rút gọn từ “that are lying on your desk”: tài liệu đang nằm trên bàn, nghĩa chủ động, nên dùng “lying”."),
    p5("Từ nối", "The outdoor market will take place as planned ___ it rains heavily.", ["unless", "because of", "as if", "whether"], "“Unless” là trừ khi: chợ vẫn họp, trừ khi mưa to. “Because of” phải đi với danh từ."),
    p5("Vốn từ", "Sales have risen ___ since the advertising campaign began.", ["steadily", "tightly", "fluently", "politely"], "“Rise steadily” là tăng đều. “Tightly” là chặt, “fluently” chỉ dùng cho nói ngôn ngữ."),
    p5("Loại từ", "Ms. Petit's ___ to detail makes her an excellent editor.", ["attention", "attentive", "attend", "attentively"], "Sau sở hữu cách “Ms. Petit's” cần danh từ: “attention to detail” là sự tỉ mỉ."),
    p5("Giới từ", "The museum is open to everyone ___ of age.", ["regardless", "in spite", "because", "instead"], "“Regardless of age” là không phân biệt tuổi tác."),
    p5("Đại từ", "Of the two proposals, the first is cheaper, but ___ is easier to carry out.", ["the other", "another", "others", "each other"], "Chỉ có hai bản, đã nói một, bản còn lại là “the other”. “Another” là một cái khác trong nhiều cái."),
    p5("Vốn từ", "The contract will ___ at the end of the year unless both sides sign a new one.", ["expire", "retire", "resign", "exhale"], "Hợp đồng hết hạn là “expire”. “Retire”, “resign” dùng cho người."),
  ]),

  unit(S, "p6", 1, "A2", "suc-khoe", blanks({
    form: "email", title: "Free health check", meta: [["From", "Human Resources"], ["To", "All employees"]],
    body: ["Next month, a team of nurses will visit our office. They [1] every employee a free health check.",
      "The check takes about fifteen minutes. A nurse will measure your weight and your blood pressure and ask a few questions [2] your habits. [3] Your manager will not see them.",
      "To choose a time, please write your name on the list next to the [4]. Morning times fill up quickly, so do not wait too long."],
  }, [
    ["Thì của động từ", ["will offer", "offered", "were offering", "have offered"], "Việc diễn ra tháng sau nên dùng “will offer”."],
    ["Giới từ", ["about", "between", "into", "until"], "“Questions about something” là câu hỏi về điều gì."],
    ["Chọn câu", ["Your results are private.", "The nurses are from another city.", "Coffee will be served.", "The office will be closed that day."], "Câu sau nói “quản lý sẽ không xem chúng” (them), nên câu trước phải nhắc tới kết quả được giữ kín."],
    ["Vốn từ", ["entrance", "entry fee", "entering", "enter"], "Danh sách treo cạnh một chỗ trong văn phòng: “the entrance” là lối vào."],
  ])),
  unit(S, "p6", 2, "B1", "cong-nghe", blanks({
    form: "thong-bao", title: "Our app is changing",
    body: ["On June 3, a new version of the Metro Bank app will be available. You will be able to see all your accounts on one screen and send money [1] just two taps.",
      "The old version will stop working on June 30. [2], we recommend that you update your phone as soon as possible.",
      "[3] You will use the same name and password as before. If you see a message that asks for your card number, do not answer it. We [4] ask for this information in a message."],
  }, [
    ["Giới từ", ["with", "from", "among", "against"], "“With just two taps”: chỉ bằng hai lần chạm."],
    ["Từ nối", ["Therefore", "However", "Otherwise", "For example"], "Bản cũ sắp ngừng, vì vậy nên cập nhật sớm: “Therefore”."],
    ["Chọn câu", ["You do not need to create a new account.", "Our bank opened in 1987.", "The app is not for sale.", "Please visit us in person."], "Câu sau nói dùng tên và mật khẩu như cũ, tức là không phải tạo tài khoản mới."],
    ["Trạng từ", ["never", "yet", "ever", "already"], "Ngân hàng dặn đừng trả lời tin hỏi số thẻ, vì họ không bao giờ hỏi như vậy: “never”."],
  ])),
  unit(S, "p6", 3, "B1", "du-lich", blanks({
    form: "bai-bao", title: "Old railway becomes a bicycle path",
    body: ["The last train between Marlow and Kent Bay ran in 1978. This Saturday, the line will be busy again, but this time with bicycles. The 32-kilometer path [1] the old railway through forests, over two bridges, and along the coast.",
      "“We wanted a route that families could enjoy safely,” said project manager Ian Brody. “There are no cars and [2] any hills.”",
      "Three of the old stations have been turned into cafés. [3] Visitors [4] bring their own can rent one at either end of the path."],
  }, [
    ["Vốn từ", ["follows", "chases", "copies", "obeys"], "Con đường chạy theo tuyến xe lửa cũ: “follows the old railway”. “Chase” là đuổi theo."],
    ["Trạng từ", ["hardly", "hard", "harder", "hardest"], "“Hardly any hills” là hầu như không có dốc nào. “Hard” nghĩa là chăm hoặc cứng."],
    ["Chọn câu", ["Another has become a bicycle shop.", "Tickets can be bought on the train.", "The coast is famous for its fish.", "Trains were slower in those days."], "Câu sau nói khách có thể “rent one”, tức là thuê xe đạp, nên câu trước phải nhắc tới tiệm xe đạp."],
    ["Đại từ quan hệ", ["who do not", "do not", "which do not", "whose do not"], "Cần đại từ quan hệ thay cho người làm chủ ngữ: “visitors who do not bring their own”."],
  ])),
  unit(S, "p6", 4, "B2", "cong-viec", blanks({
    form: "email", title: "Change to your order", meta: [["From", "Sales team, Harlan Paper"], ["To", "Yusuf Demir"]],
    body: ["Dear Mr. Demir,", "Thank you for your order of 200 boxes of envelopes. Unfortunately, demand has been [1] higher than we expected, and we have only 120 boxes in stock.",
      "We can ship those today and send the rest as soon as they [2], which should be around March 12. You will not pay for the second delivery. [3]",
      "If you would rather wait and receive the whole order at once, just let us know. We are sorry for the [4] and hope to keep working with you."],
  }, [
    ["Trạng từ", ["considerably", "considerable", "consideration", "considering"], "Bổ nghĩa cho so sánh hơn “higher” phải là trạng từ: cao hơn đáng kể."],
    ["Thì của động từ", ["become available", "became available", "will become available", "becoming available"], "Sau “as soon as” nói về tương lai vẫn dùng hiện tại đơn."],
    ["Chọn câu", ["In addition, we will take ten percent off the total.", "Envelopes were invented long ago.", "Our office is closed on weekends.", "You ordered too many boxes."], "Đang kể những gì công ty bù cho khách (miễn phí giao lần hai), nên câu hợp nhất là giảm thêm mười phần trăm."],
    ["Vốn từ", ["inconvenience", "ignorance", "independence", "invention"], "“We are sorry for the inconvenience”: xin lỗi vì sự bất tiện, câu quen trong thư công việc."],
  ])),

  unit(S, "p7", 1, "A2", "mua-sam", questions([
    ["Mục đích bài", "Why was the notice written?", ["To tell customers about a move", "To advertise a new product", "To offer a job", "To announce a holiday"], "Tiệm sách chuyển sang địa chỉ mới: “we are moving”."],
    ["Chi tiết", "What will customers receive on March 1?", ["A cup of tea", "A free book", "A map", "A shopping bag"], "“Come and see us on March 1 for a free cup of tea.”"],
  ], { passage: { form: "thong-bao", title: "We are moving!", body: ["After eighteen years on Pine Street, Corner Books is moving to a larger store at 27 Market Square. Our last day here is February 24.", "Come and see us on March 1 for a free cup of tea and a first look at our new children's room.", "Our telephone number and opening hours will stay the same."] } })),
  unit(S, "p7", 2, "A2", "du-lich", questions([
    ["Suy luận", "Where is Tom most likely?", ["At a train station", "At his office", "In a taxi", "At a hotel"], "“I'm on platform 3, but there's no train”: Tom đang ở ga."],
    ["Hàm ý", "At 8:07, what does Lea most likely mean when she writes, “Go ahead”?", ["Tom should start without her", "Tom should walk to the front", "Tom should buy two tickets", "Tom should wait for her"], "Tom hỏi có nên lên chuyến 8:10 trước không. “Go ahead” là cứ đi trước đi."],
  ], { passage: { form: "tin-nhan", body: ["Tom (8:03): I'm on platform 3, but there's no train. Is it the right one?", "Lea (8:04): They changed it to platform 5. I just saw it on the app.", "Tom (8:05): Got it. Where are you?", "Lea (8:06): Still on the bus. I won't be there before 8:15.", "Tom (8:06): The next train is at 8:10. Should I take it?", "Lea (8:07): Go ahead. I'll meet you at the museum."] } })),
  unit(S, "p7", 3, "A2", "suc-khoe", questions([
    ["Chi tiết", "How often should the medicine be taken?", ["Twice a day", "Once a day", "Three times a day", "Every hour"], "“Take one tablet in the morning and one in the evening”: ngày hai lần."],
    ["Chi tiết", "What should people do before they take the medicine?", ["Eat something", "Drink coffee", "Sleep for an hour", "Call the store"], "“Always take it after food”: ăn trước rồi mới uống."],
  ], { passage: { form: "phieu", title: "Relivan 200: how to use", body: ["For adults and children over twelve. Take one tablet in the morning and one in the evening with a glass of water. Always take it after food.", "Do not use this medicine for more than five days. If you do not feel better, see a doctor.", "Keep the box in a cool, dry place, away from children."] } })),
  unit(S, "p7", 4, "B1", "doi-song", questions([
    ["Mục đích bài", "What is the main purpose of the e-mail?", ["To ask for a neighbor's help", "To invite a neighbor to dinner", "To complain about noise", "To sell a bicycle"], "Bà Reed nhờ hàng xóm nhận gói hàng giúp trong lúc đi vắng."],
    ["Chi tiết", "When will Ms. Reed return home?", ["On Sunday", "On Thursday", "On Friday", "On Saturday"], "“I'm away until Sunday.” Thứ Sáu là ngày gói hàng tới."],
  ], { passage: { form: "email", title: "A small favor", meta: [["From", "Joan Reed"], ["To", "Victor Lam"]], body: ["Hi Victor,", "I'm visiting my sister, and I'm away until Sunday. I've just learned that a package will come to my apartment on Friday. It isn't heavy, but it's a birthday present, so I don't want it to sit outside the door.", "Would you mind keeping it at your place until I'm back? I told the driver to ring your bell. I'll bring you some of my sister's apple cake.", "Joan"] } })),
  unit(S, "p7", 5, "B1", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the form?", ["To request time off", "To order supplies", "To apply for a job", "To report an accident"], "Mẫu đơn ghi ngày nghỉ và lý do: đơn xin nghỉ phép."],
    ["Chi tiết", "How many working days will Ms. Ito be away?", ["Four", "Two", "Five", "Seven"], "Trong đơn ghi “Working days: 4”."],
    ["Suy luận", "Who will most likely answer Ms. Ito's e-mail while she is away?", ["Ben Sharma", "Carla Voss", "Her sister", "A new employee"], "Dòng “Work covered by” ghi Ben Sharma. Carla Voss là người duyệt đơn."],
  ], { passage: { form: "phieu", title: "Request for leave", meta: [["Name", "Naomi Ito, Customer Support"], ["Dates", "Monday, July 6, to Thursday, July 9"], ["Working days", "4"], ["Reason", "Sister's wedding in Kyoto"], ["Work covered by", "Ben Sharma"], ["Approved by", "Carla Voss"]], body: ["Please hand in this form at least two weeks before your first day off. If more than two people from one team ask for the same dates, the first request will be approved."] } })),
  unit(S, "p7", 6, "B1", "mua-sam", questions([
    ["Ý chính", "What is being reviewed?", ["A pair of boots", "A walking tour", "A tent", "A raincoat"], "Người viết đi bộ đường núi và nói về đế, dây, độ kín nước: đôi giày ống."],
    ["Chi tiết", "What does the reviewer say about the size?", ["People should order a larger one", "It was exactly right", "It was much too big", "Only small sizes are sold"], "“I normally wear 42, but I needed 43. Order one size up.”"],
    ["Suy luận", "What is suggested about the reviewer?", ["He used the product before writing", "He works for the company", "He returned the product", "He received it as a gift"], "Ông viết sau “three weeks and about 150 kilometers”: đã dùng thật rồi mới viết."],
  ], { passage: { form: "danh-gia", title: "Dry feet at last", meta: [["By", "Kofi Mensah"], ["Rating", "4 out of 5"]], body: ["I have now worn the North Trail boots for three weeks and about 150 kilometers, mostly on wet mountain paths. My feet have been dry every single day, even after I stepped into a stream.", "Two things you should know. First, they are small. I normally wear 42, but I needed 43. Order one size up. Second, they are stiff at the beginning. Wear them around the house for a few evenings before a long walk.", "I took away one star because the laces are too short. New ones cost me three dollars."] } })),
  unit(S, "p7", 7, "B1", "cong-viec", questions([
    ["Ý chính", "What is the article about?", ["A bakery that hires retired people", "A school for young bakers", "A cookbook for families", "A new kind of oven"], "Bài kể về tiệm bánh chỉ tuyển người trên sáu mươi lăm tuổi."],
    ["Chi tiết", "Why did Ms. Sorensen start the business?", ["Her mother was bored at home", "She could not find a job", "Her town had no bakery", "She won a baking contest"], "“My mother had stopped working and had nothing to do.”"],
    ["Chi tiết", "What do the employees decide for themselves?", ["How many hours they work", "What the prices are", "Which music is played", "Who the manager is"], "“They tell me how many hours they want.”"],
  ], { passage: { form: "bai-bao", title: "Recipes with experience", body: ["At Second Rise in Aalborg, the youngest baker is sixty-six. Everyone who works there had retired from another job: a bus driver, two teachers, a nurse, and a ship's engineer.", "Owner Hanne Sorensen opened the bakery three years ago. “My mother had stopped working and had nothing to do,” she says. “She baked so much bread that we couldn't eat it all. So I rented a shop.”", "The work begins at five, but nobody works more than four hours a day. “They tell me how many hours they want, and I make the plan around that,” says Ms. Sorensen. “In three years, nobody has ever been late.”"] } })),
  unit(S, "p7", 8, "B2", "cong-viec", questions([
    ["Mục đích bài", "What is the purpose of the letter?", ["To announce a rent increase", "To welcome a new tenant", "To describe repairs to a roof", "To end a contract"], "Thư báo từ ngày 1 tháng 4 tiền thuê tăng từ 2.400 lên 2.520 đô."],
    ["Chi tiết", "What reason is given for the change?", ["Higher costs for heating and cleaning", "A new law in the city", "The purchase of the building", "A lack of parking spaces"], "“The cost of heating and cleaning the building has gone up by almost a fifth.”"],
    ["Chi tiết", "How can the reader avoid a second increase?", ["By signing for two years", "By paying in cash", "By moving to a smaller office", "By painting the walls"], "“If you sign a two-year agreement, we promise not to change the rent again during that time.”"],
    ["Vốn từ trong bài", "The word “reach” in paragraph 3 is closest in meaning to", ["contact", "arrive at", "stretch", "achieve"], "“You can reach me at…” là liên lạc với tôi qua số đó: “contact”."],
  ], { passage: { form: "email", title: "Your office on Baker Street", meta: [["From", "Lorna Finch, Finch Properties"], ["To", "Delgado Design"], ["Date", "January 15"]], body: ["Dear Ms. Delgado,", "It has been a pleasure to have your company in our building for the past five years. As you know, we have not changed the rent since 2022. In that time, the cost of heating and cleaning the building has gone up by almost a fifth. For this reason, the monthly rent for your office will rise from $2,400 to $2,520 on April 1.", "We value long relationships. If you sign a two-year agreement, we promise not to change the rent again during that time. We will also repaint your office at no cost.", "Please give me your answer by the end of February. You can reach me at 555-0119 on any weekday.", "Lorna Finch"] } })),
  unit(S, "p7", 9, "B2", "suc-khoe", questions([
    ["Ý chính", "What is the article mainly about?", ["The effect of short walks at work", "The dangers of running", "A new kind of office chair", "The cost of health insurance"], "Bài nói về một nghiên cứu cho nhân viên đi bộ năm phút mỗi giờ."],
    ["Chi tiết", "What surprised the researchers?", ["People got more work done", "People ate more food", "People slept badly", "People stopped walking after a week"], "“What the team did not expect was that they also finished more work.”"],
    ["Chọn chỗ cho câu", "In which position does this sentence best belong? “The other half did not change anything.”", ["After the first sentence of paragraph 2", "At the beginning of paragraph 1", "At the end of paragraph 3", "At the beginning of paragraph 3"], "Câu đầu đoạn 2 nói một nửa số người đi bộ mỗi giờ, nên “the other half” phải đứng ngay sau đó."],
    ["Suy luận", "What does Dr. Okoye most likely think about company gyms?", ["They help only some employees", "They should be open at night", "They are too small", "They are the best solution"], "Bà nói phòng tập “is used by people who already exercise”: chỉ giúp những người vốn đã tập."],
  ], { passage: { form: "bai-bao", title: "Five minutes every hour", body: ["Most of us know that sitting all day is bad for us. Fewer of us know what to do about it, since work does not disappear when we stand up. A study from the University of Lagos suggests that the answer may be simpler than we think.", "For three months, half of the 240 office workers in the study walked for five minutes every hour. At the end, those who walked reported less back pain and better moods. What the team did not expect was that they also finished more work, although they spent forty minutes a day away from their desks.", "“Companies like to build gyms,” says Dr. Ada Okoye, who led the study. “But a gym is used by people who already exercise. A walk to the end of the hall costs nothing, and everybody can do it.” Her own team now holds its short meetings on foot."] } })),
  unit(S, "p7", 10, "B2", "cong-nghe", questions([
    ["Suy luận", "What kind of work do the writers most likely do?", ["They manage a website", "They repair telephones", "They teach at a school", "They run a post office"], "Khách báo “the home page won't load”, họ bàn cách sửa và đưa “the old version” lên lại: lo trang web."],
    ["Chi tiết", "What caused the problem?", ["An image file was too large", "The Internet was down", "A password was changed", "A bill was not paid"], "“Someone added a photo to the home page last night, and the file is enormous.”"],
    ["Hàm ý", "At 9:14, what does Ms. Haas mean when she writes, “Not on a sale day”?", ["The problem must be solved quickly", "She does not work on sale days", "The store is closed today", "She wants to change the price"], "Ông Webb nói sửa tới trưa mới xong. Hôm nay có đợt giảm giá nên không thể để lâu vậy."],
    ["Chi tiết", "What will Mr. Webb do first?", ["Put back the old version", "Call the photographer", "Send an e-mail to customers", "Order a new computer"], "Bà Haas bảo đưa bản hôm qua lên lại trước, ông đáp “Doing it now”."],
  ], { passage: { form: "tin-nhan", body: ["Petra Haas (9:08): Customers are writing that the home page won't load on their phones.", "Dylan Webb (9:11): I see it. Someone added a photo to the home page last night, and the file is enormous. It takes thirty seconds to open.", "Petra Haas (9:12): Can you fix it?", "Dylan Webb (9:13): Yes, but I need the photographer to send a smaller one. He usually answers by noon.", "Petra Haas (9:14): Not on a sale day. Could we go back to yesterday's version for now?", "Dylan Webb (9:15): Good idea. The old version has last week's prices in one corner, though.", "Petra Haas (9:15): I can correct those myself. Please put it back first.", "Dylan Webb (9:16): Doing it now."] } })),

  unit(S, "p7", 11, "B1", "doi-song", questions([
    ["Chi tiết", "Which class is taught on weekends?", ["Drawing for Beginners", "Spanish 1", "Home Repairs", "Digital Photos"], "Bảng ghi Drawing for Beginners học thứ Bảy."],
    ["Mục đích bài", "Why did Mr. Boyle write the e-mail?", ["To change to a different class", "To ask for his money back", "To offer to teach a class", "To complain about a teacher"], "“Could I move to another class?”: xin đổi lớp."],
    ["Nối hai bài", "Which class did Mr. Boyle sign up for first?", ["Spanish 1", "Home Repairs", "Digital Photos", "Drawing for Beginners"], "Ông nói lớp của mình học tối thứ Ba. Trong bảng, tối thứ Ba là Spanish 1."],
    ["Nối hai bài", "How much more will Mr. Boyle have to pay?", ["$15", "$75", "$90", "$30"], "Spanish 1 giá $75, Home Repairs giá $90: trả thêm $15."],
    ["Chi tiết", "What has changed in Mr. Boyle's life?", ["His working hours", "His address", "His phone number", "His family name"], "“My boss has changed my hours, and I now work on Tuesday evenings.”"],
  ], {
    passage: { form: "lich", title: "Riverside Community Center: spring classes", body: ["All classes last eight weeks. You may move to another class before the second week if there is space. If the new class costs more, you pay only the difference."], table: [["Class", "Day and time", "Price"], ["Spanish 1", "Tuesday, 7 p.m.", "$75"], ["Home Repairs", "Wednesday, 7 p.m.", "$90"], ["Digital Photos", "Thursday, 6 p.m.", "$80"], ["Drawing for Beginners", "Saturday, 10 a.m.", "$60"]] },
    more: [{ form: "email", title: "Moving to another class", meta: [["From", "Sean Boyle"], ["To", "Riverside Community Center"]], body: ["Hello,", "I enjoyed the first lesson last week, but my boss has changed my hours, and I now work on Tuesday evenings. Could I move to another class? I'm free on Wednesdays, and the bathroom door in my house has been broken since Christmas, so Home Repairs would be perfect.", "I can pay by card. Please tell me if there is still a place.", "Sean Boyle"] }],
  })),
  unit(S, "p7", 12, "B2", "du-lich", questions([
    ["Chi tiết", "What is included in the price of every room?", ["Breakfast", "Dinner", "Airport transportation", "A boat trip"], "“Breakfast is included with every room.”"],
    ["Chi tiết", "What did Ms. Laurent like most about her stay?", ["The staff", "The view", "The food", "The bed"], "“The best thing about this hotel is the people who work there.”"],
    ["Nối hai bài", "Which room did Ms. Laurent most likely stay in?", ["The Garden Room", "The Sea Room", "The Tower Room", "The Family Room"], "Bà nghe tiếng chim từ khu vườn và phòng có sân nhỏ riêng: đúng tả “Garden Room”."],
    ["Nối hai bài", "What statement on the website does Ms. Laurent disagree with?", ["The hotel is five minutes from the beach", "Breakfast is served until eleven", "The hotel is small", "Dogs are welcome"], "Trang ghi cách bãi biển năm phút đi bộ, còn bà đi mất gần hai mươi phút."],
    ["Vốn từ trong bài", "In the review, the word “spot” is closest in meaning to", ["place", "mark", "notice", "problem"], "“A lovely spot” là một chỗ đẹp: “place”. “Mark” là vết bẩn, nghĩa khác của “spot”."],
  ], {
    passage: { form: "trang-web", title: "Hotel Mirabel", body: ["A small hotel with a big heart, five minutes on foot from the beach. Breakfast is included with every room and served until eleven. Dogs are welcome."], table: [["Room", "What you get", "Price per night"], ["Garden Room", "Ground floor, small private terrace", "$95"], ["Sea Room", "Second floor, balcony with a sea view", "$130"], ["Tower Room", "Top floor, windows on three sides", "$150"], ["Family Room", "Two bedrooms, small kitchen", "$170"]] },
    more: [{ form: "danh-gia", title: "I will be back", meta: [["By", "Claire Laurent"], ["Stayed", "Three nights in May"]], body: ["The best thing about this hotel is the people who work there. When my suitcase did not arrive, the woman at the desk lent me her own jacket.", "I had breakfast outside my room every morning and listened to the birds in the garden. It is a lovely spot, and very quiet. The bed was a little soft for me, but my husband slept like a child.", "One thing on the website is not true. Perhaps a runner could reach the beach in five minutes. We needed almost twenty."] }],
  })),
  unit(S, "p7", 13, "B2", "cong-viec", questions([
    ["Chi tiết", "What is a requirement for the position?", ["Experience with a team", "A driver's license", "A degree in art", "Knowledge of Italian"], "“You have led a team of at least three people.” Tiếng Ý chỉ là điểm cộng: “a plus”."],
    ["Nối hai bài", "Why might Ms. Kaya be a strong candidate?", ["She speaks Italian", "She lives near the office", "She has worked at Bellini before", "She can start immediately"], "Quảng cáo ghi biết tiếng Ý là điểm cộng, còn cô viết “I speak Italian at home”."],
    ["Chi tiết", "What does Ms. Kaya say about her present job?", ["Her company is moving away", "Her salary is too low", "Her manager is leaving", "Her work is boring"], "“My company is moving to another city in the summer.”"],
    ["Nối ba bài", "What will Ms. Kaya have to do that was not in the advertisement?", ["Prepare a menu", "Work at night", "Travel to Rome", "Take a language test"], "Quảng cáo chỉ nói gửi thư và lý lịch. Email trả lời nhờ cô soạn thêm một thực đơn cho tiệc năm mươi người."],
    ["Chi tiết", "When will the interview take place?", ["On May 14", "On May 2", "On May 10", "On June 1"], "“We would like to meet you on May 14.” Ngày 10 là hạn gửi thực đơn."],
  ], {
    passage: { form: "quang-cao", title: "Event manager, Bellini Catering", body: ["We cook for weddings, conferences, and film crews. Our event manager plans each event with the client and leads the team on the day.", "You have led a team of at least three people, and you stay calm when plans change. Knowledge of Italian is a plus, since many of our suppliers are in Italy.", "Send a letter and your résumé to Marco Bellini by May 2. The job starts on June 1."] },
    more: [
      { form: "email", title: "Event manager", meta: [["From", "Defne Kaya"], ["To", "Marco Bellini"], ["Date", "April 27"]], body: ["Dear Mr. Bellini,", "For the past four years, I have planned events for a hotel, where I lead a team of six. Last winter, a storm cut the electricity two hours before a wedding for ninety guests. We served dinner by candlelight, and the couple still sends me a card every month.", "My company is moving to another city in the summer, and my family would like to stay here. My mother is from Bologna, so I speak Italian at home.", "My résumé is attached.", "Defne Kaya"] },
      { form: "email", title: "Re: Event manager", meta: [["From", "Marco Bellini"], ["To", "Defne Kaya"], ["Date", "May 4"]], body: ["Dear Ms. Kaya,", "I enjoyed your letter, especially the part about the candles. We would like to meet you on May 14 at eleven.", "Before then, could you prepare a menu for a company lunch for fifty people, eight of whom do not eat meat? Please send it to me by May 10. There is no right answer; I am simply curious about how you think.", "Marco Bellini"] },
    ],
  })),
  unit(S, "p7", 14, "B2", "mua-sam", questions([
    ["Chi tiết", "According to the web page, what must customers do to rent a tool?", ["Show identification", "Become a member", "Pay for a week", "Watch a video"], "“Bring a photo ID.”"],
    ["Nối hai bài", "How much did Mr. Tran pay per day for the tool he rented?", ["$24", "$12", "$35", "$18"], "Ông thuê máy chà sàn để làm sàn gỗ. Bảng ghi “Floor sander: $24”."],
    ["Chi tiết", "Why did Mr. Tran return the tool late?", ["The store closed early", "He forgot the date", "His car broke down", "The work was not finished"], "Ông tới lúc 5:40 thì cửa hàng đã đóng, dù biển ở cửa ghi mở tới 6 giờ."],
    ["Nối ba bài", "What will Mr. Tran most likely receive?", ["The money for the extra day", "A new sander", "A free membership", "A discount on paint"], "Ông xin lại tiền ngày thứ ba, và cửa hàng viết “you will get that amount back”."],
    ["Chi tiết", "What does the store say it will change?", ["The sign on its door", "The price of its tools", "The name of the store", "The size of its parking lot"], "“We are putting a new sign on the door” ghi giờ đóng cửa sớm vào thứ Sáu."],
  ], {
    passage: { form: "trang-web", title: "Hill Street Tool Rental", body: ["Why buy a tool that you will use once? Rent it from us. Bring a photo ID. Tools returned after closing time are charged for an extra day."], table: [["Tool", "Price per day"], ["Electric drill", "$12"], ["Tall ladder", "$18"], ["Floor sander", "$24"], ["Garden digger", "$35"]] },
    more: [
      { form: "email", title: "Extra charge", meta: [["From", "Minh Tran"], ["To", "Hill Street Tool Rental"]], body: ["Hello,", "I rented a tool from you on Wednesday to make the wooden floor in my living room smooth again. It worked beautifully, and I planned to return it on Friday.", "The sign on your door says that you are open until six. I arrived at 5:40 on Friday, and the door was locked. I came back on Saturday morning and was charged for a third day. I do not think this is fair, and I would like that money back.", "Minh Tran"] },
      { form: "email", title: "Re: Extra charge", meta: [["From", "Gloria Pike"], ["To", "Minh Tran"]], body: ["Dear Mr. Tran,", "You are right, and I apologize. Since March, we have closed at five on Fridays, but nobody changed the sign. You will get that amount back on your card within three days.", "We are putting a new sign on the door this afternoon, so nobody else has to make the same trip twice. I am glad that your floor turned out well.", "Gloria Pike, Manager"] },
    ],
  })),
  unit(S, "p7", 15, "B2", "cong-nghe", questions([
    ["Mục đích bài", "What is the purpose of the first text?", ["To describe a contest", "To advertise a camera", "To report on a study", "To introduce an artist"], "“Send us your best photo”: thể lệ cuộc thi ảnh thành phố về đêm."],
    ["Chi tiết", "What is NOT allowed in the contest?", ["Adding objects with a computer", "Using a telephone to take photos", "Sending black-and-white photos", "Entering for the first time"], "“You may not add or remove objects with a computer.” Ảnh chụp bằng điện thoại thì được."],
    ["Nối hai bài", "What can be concluded about Ms. Osei's photo?", ["It was taken in the past twelve months", "It was taken with a telephone", "It shows a person sleeping", "It was changed with a computer"], "Thể lệ đòi ảnh chụp trong mười hai tháng qua. Ảnh của cô đoạt giải nên phải đúng điều kiện này."],
    ["Nối ba bài", "How much money did Ms. Osei win?", ["$500", "$1,000", "$250", "$100"], "Bài báo ghi cô được giải nhì. Thể lệ ghi giải nhì là $500."],
    ["Chi tiết", "What does Ms. Osei plan to do with the prize?", ["Buy a better lens", "Travel to Japan", "Pay for a course", "Give it to a friend"], "“I'm going to buy a lens that works better in the dark.”"],
  ], {
    passage: { form: "thong-bao", title: "The city after dark: photo contest", body: ["Send us your best photo of our city at night by October 31. The photo must be less than twelve months old. You may use any camera, including the one in your phone. You may make a photo lighter or darker, but you may not add or remove objects with a computer.", "First prize: $1,000. Second prize: $500. Third prize: $250. The winning photos will hang in the City Library all winter."] },
    more: [
      { form: "email", title: "My photo", meta: [["From", "Abena Osei"], ["To", "City Photo Contest"], ["Date", "October 29"]], body: ["Hello,", "I am a night nurse, and I walk home at four in the morning. My photo shows the fish market on Dock Road just as the lights come on. The man in the yellow coat has worked there for thirty years, and he has given me permission to use his picture.", "I took nearly two hundred photos before I got this one.", "Abena Osei"] },
      { form: "bai-bao", title: "Night nurse's photo delights visitors", body: ["More than four hundred people sent photos to this year's contest. First prize went to student Leon Fuchs for a picture of an empty tram. Second prize went to Abena Osei for a warm portrait of the fish market before sunrise.", "“I'm going to buy a lens that works better in the dark,” said Ms. Osei, who has never taken a photography course. The photos can be seen at the City Library until the end of February."] },
    ],
  })),
];
