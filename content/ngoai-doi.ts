import type { Level, Line, Voice } from "./types.ts";

/**
 * Nghe như ngoài đời: bài ngắn ở chỗ ồn. Mỗi nơi bốn bài, xếp từ dễ tới khó.
 * Tiếng ghi sẵn luôn sạch; tiếng ồn do trình duyệt tự tạo và người học tự kéo.
 */
export type Place = "san-bay" | "quan-ca-phe" | "dien-thoai" | "cuoc-hop";
/** Chỗ hay nghe nhầm: cụm có nguyên văn trong lời thoại, nghe lầm ra gì, vì sao. */
export type Trap = [said: string, heard: string, why: string];
export type Scene = {
  slug: string; place: Place; level: Level; title: string;
  /** Bạn đang ở đâu, ai đang nói, nên nghe ngóng điều gì. */
  scene: string;
  who: Partial<Record<Voice, string>>;
  lines: Line[];
  /** Đáp án đúng viết trước, rồi hai lựa chọn sai và lời giải thích. */
  questions: [question: string, answer: string, second: string, third: string, why: string][];
  traps: Trap[];
};

export const scenes: Scene[] = [
  /* ---------- Sân bay ---------- */
  {
    slug: "doi-cua", place: "san-bay", level: "A2", title: "Đổi cửa ra máy bay",
    scene: "Bạn đang chờ bay đi Dublin thì loa gọi đúng chuyến của bạn. Nghe xem phải tới cửa nào, lúc mấy giờ.",
    who: { BW: "Loa sân bay" },
    lines: [
      ["BW", "Good morning. This is an announcement for passengers on flight two one three to Dublin."],
      ["BW", "Your gate has changed. Please go to gate fifteen. That is next to the bookshop."],
      ["BW", "Boarding starts at ten forty. Please have your passport and boarding pass ready."],
      ["BW", "Once again, flight two one three to Dublin is now leaving from gate fifteen."],
    ],
    questions: [
      ["Which gate should the passengers go to?", "Gate 15", "Gate 50", "Gate 213", "Loa nói “gate fifteen”, là cửa 15. Số 213 là số chuyến bay."],
      ["What is next to the gate?", "A bookshop", "A coffee shop", "A passport desk", "Cửa mới “next to the bookshop”, tức là cạnh hiệu sách."],
      ["What time does boarding start?", "10:40", "10:14", "2:13", "“Ten forty” là 10 giờ 40 phút."],
    ],
    traps: [
      ["gate fifteen", "gate fifty", "“Fifteen” nhấn ở cuối và kéo dài âm “-teen”. “Fifty” nhấn ở đầu, đuôi đọc ngắn. Nghe chữ nào dài hơn là ra."],
      ["ten forty", "ten fourteen", "“Forty” nhấn ở đầu, đuôi “-ty” gọn. “Fourteen” kéo dài ở cuối."],
      ["next to the", "neck to the", "Hai âm t đứng cạnh nhau thì chỉ đọc một lần, nên “next to” nghe như “nex-to”."],
    ],
  },
  {
    slug: "goi-khach", place: "san-bay", level: "A2", title: "Lời gọi cuối cùng",
    scene: "Loa gọi tên một hành khách sắp lỡ chuyến. Nghe xem người đó đi đâu và phải làm gì.",
    who: { M: "Loa sân bay" },
    lines: [
      ["M", "This is the final call for Mr. Daniel Reed. Mr. Reed, your flight to Toronto is ready to leave."],
      ["M", "Please come to gate thirty right away. The doors will close in four minutes."],
      ["M", "If you need help, speak to any member of staff in a blue jacket. Thank you."],
    ],
    questions: [
      ["Where is Mr. Reed flying to?", "Toronto", "Tokyo", "Torino", "Loa nói “your flight to Toronto”."],
      ["Which gate should he go to?", "Gate 30", "Gate 13", "Gate 4", "Loa nói “gate thirty”. Số bốn là số phút còn lại trước khi đóng cửa."],
      ["What should he do if he needs help?", "Speak to staff in a blue jacket", "Call the airline", "Wait by the doors", "Câu cuối bảo hỏi nhân viên mặc áo khoác xanh dương."],
    ],
    traps: [
      ["gate thirty", "gate thirteen", "Người Mỹ đọc “thirty” gần như “thơ-đi”, nhấn ở đầu. “Thirteen” kéo dài ở cuối."],
      ["right away", "write a way", "Hai chữ dính liền, t đọc nhẹ như đ: “rai-đơ-way”. Cả cụm nghĩa là “ngay lập tức”."],
      ["in four minutes", "in forty minutes", "“Four” chỉ có một tiếng rồi tới “minutes”. Nếu là 40 thì phải nghe thêm tiếng “-ty”."],
    ],
  },
  {
    slug: "hoan-chuyen", place: "san-bay", level: "B1", title: "Chuyến bay bị hoãn",
    scene: "Bạn sắp bay đi Chicago thì loa báo tin xấu. Nghe lý do, giờ bay mới và thứ bạn được nhận.",
    who: { W: "Loa sân bay" },
    lines: [
      ["W", "Attention, please. Flight six oh nine to Chicago will be delayed because of heavy snow at our destination."],
      ["W", "The new departure time is seven fifty this evening, not five fifteen as shown on your ticket."],
      ["W", "Meal vouchers are available at the service desk across from gate twelve. Please bring your boarding pass."],
      ["W", "We'll give you another update at six thirty. We're sorry for the wait, and thank you for your patience."],
    ],
    questions: [
      ["Why is the flight delayed?", "It is snowing heavily in Chicago", "The plane needs a repair", "The crew has not arrived", "Lý do là “heavy snow at our destination”. Điểm đến của chuyến này là Chicago."],
      ["When should the plane leave now?", "At 7:50", "At 5:15", "At 6:30", "Giờ mới là “seven fifty this evening”. 5 giờ 15 là giờ cũ, 6 giờ 30 là lúc loa báo tin tiếp."],
      ["What can passengers get at the service desk?", "Meal vouchers", "New boarding passes", "Hotel rooms", "Ở quầy có “meal vouchers”, là phiếu ăn. Thẻ lên máy bay là thứ phải mang theo."],
    ],
    traps: [
      ["six oh nine", "six or nine", "Trong số chuyến bay, số phòng, số điện thoại, số 0 thường đọc là “oh”. Đây là 609."],
      ["seven fifty", "seven fifteen", "Trong cùng một câu có cả “seven fifty” lẫn “five fifteen”. Nghe chữ nhấn: “FIF-ty”, “fif-TEEN”."],
      ["We'll give you", "We give you", "“’ll” chỉ còn một chút âm l rất nhẹ. Có “at six thirty” phía sau nên biết là việc sắp tới."],
    ],
  },
  {
    slug: "noi-chuyen", place: "san-bay", level: "B2", title: "Hành lý của khách nối chuyến",
    scene: "Bạn vừa bay từ Lisbon tới và còn một chuyến nữa. Hôm nay hành lý không đi theo như mọi khi.",
    who: { BM: "Loa sân bay" },
    lines: [
      ["BM", "Would passengers connecting from Lisbon please note that your bags will not be transferred automatically today, owing to a fault in the baggage system."],
      ["BM", "You will need to collect them from belt eight, clear customs, and drop them off again at the transfer counter on the upper level."],
      ["BM", "Anyone whose next flight leaves within ninety minutes should go straight to the counter first. A member of staff will fetch your bags for you."],
      ["BM", "Please allow extra time at security, where queues are longer than usual."],
    ],
    questions: [
      ["What has caused the change today?", "A fault in the baggage system", "Longer queues at security", "A late flight from Lisbon", "Loa nói “owing to a fault in the baggage system”. Hàng chờ dài chỉ là lời nhắc thêm ở cuối."],
      ["Where should most of these passengers go first?", "To belt eight", "To the transfer counter", "To security", "Phần đông phải lấy hành lý ở băng số 8 trước. Chỉ người sắp bay trong 90 phút mới tới thẳng quầy."],
      ["Whose bags will be collected by staff?", "Those of passengers whose next flight leaves soon", "Those of passengers who have cleared customs", "Those of passengers waiting at security", "Ai có chuyến sau trong vòng 90 phút thì nhân viên đi lấy hành lý giúp."],
    ],
    traps: [
      ["will not be transferred", "will now be transferred", "“Not” và “now” chỉ khác âm cuối, mà tiếng loa vang làm mất âm t. Nghe tiếp đoạn sau: phải tự đi lấy, vậy là “not”."],
      ["clear customs", "clear customers", "“Customs” là hải quan, chỉ hai tiếng. “Customers” là khách hàng, có ba tiếng."],
      ["within ninety minutes", "within nineteen minutes", "“Ninety” nhấn ở đầu, đuôi gọn. “Nineteen” kéo dài ở cuối."],
    ],
  },

  /* ---------- Quán cà phê ---------- */
  {
    slug: "mot-ly-tra", place: "quan-ca-phe", level: "A1", title: "Một ly trà",
    scene: "Người đứng trước bạn đang gọi đồ. Nghe xem người đó uống gì và trả bao nhiêu tiền.",
    who: { BW: "Người bán", M: "Khách" },
    lines: [
      ["BW", "Hello! What would you like?"],
      ["M", "A cup of tea, please."],
      ["BW", "With milk?"],
      ["M", "Yes, please. And a small cake."],
      ["BW", "That's four pounds thirty."],
      ["M", "Here you are."],
      ["BW", "Thank you. Please sit down. I can bring it to you."],
    ],
    questions: [
      ["What does the man want to drink?", "Tea", "Coffee", "Water", "Người khách nói “A cup of tea, please”."],
      ["How much does he pay?", "£4.30", "£4.13", "£3.40", "“Four pounds thirty” là 4 bảng 30 xu."],
      ["Who brings the tea to the table?", "The woman", "The man", "The man's friend", "Người bán nói “I can bring it to you”, và người bán là phụ nữ."],
    ],
    traps: [
      ["What would you like", "What do you like", "“Would you” đọc dính thành “wu-dju”. Câu này hỏi bạn muốn gọi gì, không hỏi sở thích."],
      ["A cup of tea", "A copy", "“Of” chỉ còn một tiếng “ờ” rất nhẹ, cả cụm nghe như “cuppa tea”."],
      ["four pounds thirty", "four pounds thirteen", "“Thirty” nhấn ở đầu và ngắn. “Thirteen” kéo dài ở cuối."],
    ],
  },
  {
    slug: "mang-di", place: "quan-ca-phe", level: "A2", title: "Cà phê mang đi",
    scene: "Một người khách Anh gọi cà phê ở quán của người Mỹ và không hiểu một câu hỏi. Nghe xem câu đó nghĩa là gì.",
    who: { W: "Người bán", BM: "Colin" },
    lines: [
      ["W", "Hi there. What can I get for you?"],
      ["BM", "Could I have a large coffee to take away, please?"],
      ["W", "Sure. Do you want room for milk?"],
      ["BM", "Sorry, do I want a what?"],
      ["W", "Room for milk. It means I don't fill the cup to the top."],
      ["BM", "Oh, I see. Yes, please. And can I get one of those cheese sandwiches?"],
      ["W", "Of course. Do you want it heated up?"],
      ["BM", "No, thanks. I'll eat it on the train."],
      ["W", "Okay. What's the name for the order?"],
      ["BM", "It's Colin."],
    ],
    questions: [
      ["Why does the woman leave some space in the cup?", "For milk", "For ice", "For sugar", "“Room for milk” là chừa chỗ trong ly để rót thêm sữa."],
      ["How does the man want his sandwich?", "Cold", "Hot", "Without cheese", "Người bán hỏi có muốn làm nóng không, khách đáp “No, thanks”."],
      ["Where will the man eat the sandwich?", "On the train", "In the café", "At the office", "Khách nói “I'll eat it on the train”."],
    ],
    traps: [
      ["room for milk", "a room for milk", "“Room” ở đây là chỗ trống, không phải căn phòng. Không có “a” đứng trước thì thường là nghĩa này."],
      ["heated up", "eat it up", "Người Mỹ đọc “heated” gần như “hi-địt”. Âm h nhẹ nên giữa chỗ ồn nghe ra “eat it”."],
      ["What can I get", "What can't I get", "“Can” không nhấn chỉ còn “cần” rất lướt. Nếu là “can't” thì chữ đó phải nghe rõ và mạnh."],
    ],
  },
  {
    slug: "nham-don", place: "quan-ca-phe", level: "B1", title: "Cầm nhầm ly của người khác",
    scene: "Một người khách quay lại quầy vì ly nước không đúng. Nghe xem nhầm ở đâu và quán đền thế nào.",
    who: { BW: "Khách", M: "Người bán" },
    lines: [
      ["BW", "Excuse me, I think there's been a mix-up. I ordered an iced latte, but this one's hot."],
      ["M", "Oh, sorry about that. Can I see your receipt?"],
      ["BW", "Here it is. Order eighty-six."],
      ["M", "Ah, this cup says sixty-eight. Somebody must have picked up yours by mistake."],
      ["BW", "Oh dear. I'm meeting a client in ten minutes."],
      ["M", "No problem. I'll make you a new one right now, and I'll throw in a cookie for the trouble."],
      ["BW", "That's very kind. Could you make it with oat milk, as well? I forgot to say."],
      ["M", "You got it."],
    ],
    questions: [
      ["What is wrong with the drink the woman has?", "It is hot", "It is too small", "It is too sweet", "Khách gọi “an iced latte”, tức là có đá, mà ly này lại nóng."],
      ["What is the woman's order number?", "86", "68", "10", "Trên hóa đơn của khách là 86. Ly cầm nhầm mới ghi 68."],
      ["What will the man give her for free?", "A cookie", "A second latte", "Some oat milk", "“I'll throw in a cookie” là tặng thêm một cái bánh quy. Sữa yến mạch là khách tự xin đổi."],
    ],
    traps: [
      ["Order eighty-six", "Order sixty-eight", "Hai số đảo nhau, lại nói sát nhau. Nghe tiếng đầu: “eigh-” hay “six-”."],
      ["must have picked up", "must pick up", "“Must have” đọc lướt thành “mus-tơv”. Có “have” là chuyện đã xảy ra rồi."],
      ["throw in a cookie", "throw a cookie", "“Throw in” là tặng kèm. Chữ “in” rất nhẹ, nối luôn vào “a”."],
    ],
  },
  {
    slug: "dat-banh", place: "quan-ca-phe", level: "B2", title: "Đổi bánh cho buổi tiệc",
    scene: "Một khách đã đặt bánh cho công ty, giờ tới xin đổi vài thứ. Nghe xem cuối cùng đặt bánh gì, cho ngày nào, bao nhiêu người.",
    who: { W: "Khách", BM: "Chủ quán" },
    lines: [
      ["W", "Hi. I spoke to someone on Monday about a cake for our office party, but I need to change a couple of things."],
      ["BM", "Right, let me find it. Twenty people, chocolate, for this Friday?"],
      ["W", "It was Friday, but it's been moved up to Thursday. Is that going to be a problem?"],
      ["BM", "Thursday's rather tight, but we can manage it, as long as you collect it after three."],
      ["W", "After three is fine. The other thing is, one of my coworkers can't have nuts."],
      ["BM", "Ah. Our chocolate cake has ground almonds in it. I could do you a lemon one instead. That's completely free of nuts."],
      ["W", "Lemon works. And could we go up to thirty people?"],
      ["BM", "Of course. That'll bring it to fifty-five pounds rather than forty."],
    ],
    questions: [
      ["When is the party now?", "On Thursday", "On Friday", "On Monday", "“It's been moved up to Thursday” là dời lên sớm hơn, sang thứ Năm."],
      ["Why do they choose a different cake?", "Someone cannot eat nuts", "The café has run out of chocolate", "Lemon cake costs less", "Có đồng nghiệp không ăn được các loại hạt, mà bánh sô-cô-la lại có hạnh nhân xay."],
      ["How many people is the new cake for?", "30", "20", "55", "Khách xin tăng lên “thirty people”. 20 là số cũ, 55 là giá tiền."],
    ],
    traps: [
      ["moved up to Thursday", "moved to a later day", "“Move up” là dời lên sớm hơn. Dời muộn đi là “push back”."],
      ["can't have nuts", "can have nuts", "Người Mỹ gần như nuốt âm t của “can't”. Nghe chữ nhấn: “can” khẳng định thì lướt, “can't” thì đọc rõ và mạnh."],
      ["ground almonds", "brown almonds", "“Ground” ở đây là xay nhỏ, từ động từ “grind”, không phải mặt đất."],
    ],
  },

  /* ---------- Điện thoại ---------- */
  {
    slug: "hen-nha-si", place: "dien-thoai", level: "A2", title: "Đổi lịch khám răng",
    scene: "Ben gọi tới phòng khám để đổi ngày, sóng lúc được lúc mất. Nghe xem lịch mới là khi nào.",
    who: { BW: "Phòng khám", M: "Ben" },
    lines: [
      ["BW", "Good morning, Park Street Dental. How can I help?"],
      ["M", "Hi. I have an appointment on Tuesday, but I can't come. Can I change it?"],
      ["BW", "Of course. What's your name, please?"],
      ["M", "It's Ben Hurst. H, U, R, S, T."],
      ["BW", "Thank you. How about Thursday at a quarter past nine?"],
      ["M", "Sorry, the line is bad. Did you say a quarter past five?"],
      ["BW", "No, nine. A quarter past nine, in the morning."],
      ["M", "That's fine. See you on Thursday."],
    ],
    questions: [
      ["Why does Ben call?", "To change his appointment", "To ask for the address", "To pay a bill", "Ben có hẹn thứ Ba mà không tới được nên hỏi “Can I change it?”."],
      ["What day is his new appointment?", "Thursday", "Tuesday", "Saturday", "Lịch cũ là thứ Ba, lịch mới là thứ Năm. Câu cuối Ben nhắc lại “See you on Thursday”."],
      ["What time is it?", "9:15", "5:15", "9:45", "“A quarter past nine” là 9 giờ 15. Ben nghe nhầm ra 5 giờ, phòng khám đã sửa lại."],
    ],
    traps: [
      ["quarter past nine", "quarter past five", "“Nine” và “five” có cùng âm giữa. Điện thoại cắt mất tiếng gió của f, nên người ta hay hỏi lại."],
      ["on Tuesday", "on Thursday", "Tiếng Anh của người Anh, “Tuesday” nghe như “chiu-z-đêi”. “Thursday” có âm th và đọc tròn môi hơn."],
      ["I can't come", "I can come", "Âm t cuối “can't” gần như mất. Có “but” đứng trước thì đoán được là không tới được."],
    ],
  },
  {
    slug: "giao-hang", place: "dien-thoai", level: "B1", title: "Người giao hàng không thấy nhà",
    scene: "Người giao hàng đang đứng ngoài đường và gọi cho khách. Nghe xem vì sao đi lạc và phải để hàng ở đâu.",
    who: { M: "Người giao hàng", BW: "Khách" },
    lines: [
      ["M", "Hello, this is your delivery driver. I'm outside, but I can't find number forty."],
      ["BW", "Oh, hi. Are you on Mill Road or Mill Lane? People often mix them up."],
      ["M", "Let me check. It says Mill Road."],
      ["BW", "That's the problem. I'm on Mill Lane. Go back to the traffic lights and take the second left."],
      ["M", "Second left after the lights. Got it. You're breaking up a little. Is it a house or an apartment?"],
      ["BW", "It's a flat above the bakery. The door's round the back."],
      ["M", "Okay. I'll be there in about five minutes."],
      ["BW", "Lovely. Could you leave it with the bakery if I don't answer? I'm just about to get in the shower."],
    ],
    questions: [
      ["Why can't the driver find the address?", "He is on the wrong street", "The house has no number", "The traffic lights are broken", "Người giao đang ở Mill Road, còn khách ở Mill Lane."],
      ["Where does the woman live?", "Above a bakery", "Behind a station", "Next to the traffic lights", "Khách nói “It's a flat above the bakery”. Cửa vào thì ở phía sau."],
      ["What should the driver do if she doesn't answer?", "Leave the package at the bakery", "Call again in five minutes", "Put it by the back door", "Khách nhờ “leave it with the bakery”, tức là gửi ở tiệm bánh."],
    ],
    traps: [
      ["You're breaking up", "You're making up", "Nói qua điện thoại, “breaking up” là tiếng bị đứt quãng, không phải chia tay."],
      ["a flat above", "a flat tire", "Người Anh gọi căn hộ là “flat”, người Mỹ gọi là “apartment”. Trong bài mỗi người dùng một chữ."],
      ["the second left", "the second light", "Âm f và t cuối “left” rất nhẹ qua điện thoại. Có “take” đứng trước là đang chỉ chỗ rẽ."],
    ],
  },
  {
    slug: "dat-phong", place: "dien-thoai", level: "B1", title: "Ở thêm một đêm",
    scene: "Một khách người Anh gọi cho khách sạn ở Mỹ để ở thêm. Nghe kỹ các ngày và cái tên được đánh vần.",
    who: { W: "Lễ tân", BM: "Khách" },
    lines: [
      ["W", "Front desk, how may I help you?"],
      ["BM", "Hello. I've got a booking for the thirteenth, under the name Whitfield. I'd like to add a night."],
      ["W", "Let me pull that up. Could you spell that for me?"],
      ["BM", "W, H, I, T, F, I, E, L, D."],
      ["W", "Sorry, was that S or F, after the T?"],
      ["BM", "F. F for Freddie."],
      ["W", "Thank you. So you arrive on the thirteenth, and you'd like to stay until the fifteenth instead of the fourteenth."],
      ["BM", "That's right. Is breakfast included?"],
      ["W", "Not with this rate, but I can add it for twelve dollars a day."],
      ["BM", "Go on, then. I'll have it on both days."],
    ],
    questions: [
      ["What does the man want to do?", "Stay one more night", "Change the name on a booking", "Cancel a booking", "Khách nói “I'd like to add a night”, tức là ở thêm một đêm."],
      ["When will he leave?", "On the fifteenth", "On the thirteenth", "On the fourteenth", "Đến ngày 13, giờ ở tới ngày 15 thay vì ngày 14."],
      ["How much will he pay for breakfast in total?", "$24", "$12", "$15", "12 đô một ngày, khách ăn cả hai ngày nên là 24 đô."],
    ],
    traps: [
      ["the thirteenth", "the thirtieth", "“Thirteenth” là ngày 13, kéo dài “-teenth”. “Thirtieth” là ngày 30, nhấn ở đầu và có ba tiếng."],
      ["F for Freddie", "S for Freddie", "Qua điện thoại F và S nghe y như nhau, nên người ta kèm một cái tên bắt đầu bằng chữ đó."],
      ["Go on, then", "Go on and tell me", "Người Anh nói “Go on, then” là đồng ý, kiểu “ừ, lấy đi”. Không phải bảo nói tiếp."],
    ],
  },
  {
    slug: "hoa-don", place: "dien-thoai", level: "B2", title: "Bị trừ tiền hai lần",
    scene: "Một khách gọi cho bộ phận thu tiền vì hóa đơn mạng tháng này sai. Nghe xem hai bên chọn cách giải quyết nào.",
    who: { M: "Marcus", BW: "Khách" },
    lines: [
      ["M", "Thanks for holding. This is Marcus in billing. What can I do for you?"],
      ["BW", "Hello, Marcus. I've been charged twice for my internet this month. It's a hundred and sixty pounds instead of eighty."],
      ["M", "I'm sorry to hear that. I can see two payments here, one on the second and one on the ninth."],
      ["BW", "Exactly. I switched to a new card on the eighth, so I suppose both of them went through."],
      ["M", "That's what it looks like. I can refund the second one. It usually takes three to five working days."],
      ["BW", "Can't you take it off next month's bill? That would be simpler for me."],
      ["M", "I can do that too. In that case you won't owe us anything in June."],
      ["BW", "Perfect. Could you put that in writing? I've had trouble with this before."],
      ["M", "Sure. You'll have an email within the hour."],
    ],
    questions: [
      ["What is the woman's problem?", "She has paid twice", "Her internet is slow", "Her card was stolen", "Khách nói “I've been charged twice”, bị trừ tiền hai lần."],
      ["How will the problem be solved?", "She will pay nothing next month", "The money will go back to her card", "She will get a new card", "Marcus định hoàn tiền, nhưng khách xin trừ vào hóa đơn tháng sau và Marcus đồng ý."],
      ["What does the woman ask for at the end?", "A written message", "A copy of her contract", "Another phone call", "“Put that in writing” là ghi lại thành văn bản. Marcus hứa gửi thư điện tử."],
    ],
    traps: [
      ["take it off", "take a toffee", "Ba chữ nối liền thành “tei-ki-toff”. Ở đây là trừ đi, không phải cởi ra."],
      ["won't owe us anything", "want us to do anything", "“Won't” đọc như “wâunt”, dễ lẫn với “want”. “Won't owe” là không phải trả."],
      ["a hundred and sixty", "a hundred and sixteen", "“Sixty” nhấn ở đầu và ngắn. Lại có “instead of eighty”: hai lần 80 đúng bằng 160."],
    ],
  },

  /* ---------- Cuộc họp ---------- */
  {
    slug: "chia-viec", place: "cuoc-hop", level: "B1", title: "Chia việc cho ngày mở cửa",
    scene: "Ba người chia việc cho ngày đón khách tham quan. Nghe xem ai làm việc gì và khách tới lúc nào.",
    who: { W: "Dana", BM: "Oliver", BW: "Grace" },
    lines: [
      ["W", "Okay, everybody's here. The open day is on Saturday, so let's split up the jobs. Oliver, can you do the signs?"],
      ["BM", "Sure. I'll print them tomorrow."],
      ["W", "Great. And the food, Grace?"],
      ["BW", "I've already ordered it. It'll be here at eleven on the day."],
      ["W", "Perfect. We also need somebody at the front door."],
      ["BM", "I'd do it, but I'll be setting up the chairs."],
      ["BW", "I'll take the door, then. What time do the visitors arrive?"],
      ["W", "At half past eleven. So please be there by eleven fifteen."],
    ],
    questions: [
      ["What has Grace already done?", "Ordered the food", "Printed the signs", "Set up the chairs", "Grace nói “I've already ordered it”, và “it” là đồ ăn. Biển báo thì mai Oliver mới in."],
      ["Why can't Oliver stand at the front door?", "He will be setting up the chairs", "He will be picking up the food", "He is away on Saturday", "Oliver muốn giúp nhưng lúc đó còn bận xếp ghế."],
      ["When will the visitors arrive?", "At 11:30", "At 11:15", "At 11:00", "“Half past eleven” là 11 giờ 30. 11 giờ đồ ăn tới, 11 giờ 15 Grace phải có mặt."],
    ],
    traps: [
      ["I'd do it, but", "I'll do it, but", "“I'd” là “I would”: muốn làm nhưng không được. Nghe thấy “but” ngay sau là biết sẽ từ chối."],
      ["I've already ordered it", "I already order it", "“’ve” và đuôi “-ed” đều rất nhẹ. Chữ “already” giúp bạn biết việc đã xong."],
      ["half past eleven", "a half to eleven", "“Half past eleven” là 11 giờ rưỡi, không phải 10 giờ rưỡi. Chữ “past” đọc lướt, mất luôn âm t."],
    ],
  },
  {
    slug: "doi-ngay", place: "cuoc-hop", level: "B1", title: "Dời ngày mở trang web",
    scene: "Cả nhóm xem trang web mới có kịp ngày không. Nghe xem trục trặc ở đâu và chốt ngày nào.",
    who: { BW: "Helen", M: "Jake", W: "Nina" },
    lines: [
      ["BW", "Right, next item. The new website was going to open on the tenth. Are we still on track, Jake?"],
      ["M", "Not really. The payment page keeps crashing on older phones. We need at least another week."],
      ["BW", "Nina, would a week cause trouble for the posters?"],
      ["W", "It would have, but they haven't gone to print yet. I can change the date this afternoon."],
      ["BW", "Good. Let's say the seventeenth, then."],
      ["M", "Could we make it the eighteenth? The seventeenth is a Sunday, and nobody will be in the office if something breaks."],
      ["BW", "Fair point. Monday the eighteenth it is."],
    ],
    questions: [
      ["What is the problem with the website?", "One page does not work on some phones", "The posters are too expensive", "The office has no internet", "Trang thanh toán “keeps crashing on older phones”, tức là cứ bị treo trên máy đời cũ."],
      ["Why is it easy to change the posters?", "They have not been printed yet", "They have no date on them", "They are only on the website", "Nina nói “they haven't gone to print yet”, chưa đem in nên còn sửa được."],
      ["When will the website open?", "On the eighteenth", "On the seventeenth", "On the tenth", "Ngày 10 là kế hoạch cũ, ngày 17 rơi vào Chủ nhật, nên chốt thứ Hai ngày 18."],
    ],
    traps: [
      ["It would have, but", "It would, but", "“Would have” đọc thành “wu-đơv”. Ý là đáng lẽ đã rắc rối, nhưng may là không."],
      ["still on track", "still on the truck", "“On track” là đúng kế hoạch. Không liên quan tới đường ray hay xe tải."],
      ["the seventeenth", "the seventh", "“Seventeenth” có ba tiếng, nhấn ở “-teenth”. Giữa chỗ ồn mất tiếng giữa thì nghe ra ngày 7."],
    ],
  },
  {
    slug: "ngan-sach", place: "cuoc-hop", level: "B2", title: "Tiền đi lại sắp hết",
    scene: "Mới tháng Năm mà tiền đi công tác đã vơi nhiều. Nghe từng người nghĩ gì và ai phải làm gì tiếp.",
    who: { M: "Victor", BW: "Fiona", BM: "Hugh" },
    lines: [
      ["M", "Let's look at the travel budget. We've used two thirds of it, and it's only May."],
      ["BW", "That's mostly the trade show, Victor. It won't happen again this year."],
      ["BM", "Even so, I'd rather not be caught short. What if we held every other client meeting online?"],
      ["M", "Every other one? So we'd still visit each client now and then?"],
      ["BM", "Exactly. We'd cut the cost nearly in half without losing touch with people."],
      ["BW", "I could live with that, but not for new clients. The first meeting ought to be face to face."],
      ["M", "That sounds reasonable. Fiona, can you put some figures together by Wednesday?"],
      ["BW", "Wednesday's out, I'm afraid. I can have them on your desk first thing Thursday."],
    ],
    questions: [
      ["What has used up most of the budget?", "A trade show", "Visits to new clients", "Online meetings", "Fiona nói phần lớn là do “the trade show”, tức là hội chợ."],
      ["What does Hugh suggest?", "Holding half of the client meetings online", "Stopping all client visits", "Moving the trade show", "“Every other client meeting” là cách một buổi thì họp qua mạng một buổi, nên giảm được gần nửa chi phí."],
      ["When will Fiona have the figures ready?", "Early on Thursday", "On Wednesday", "At the end of May", "Fiona bảo thứ Tư không được, và hẹn “first thing Thursday”, đầu giờ sáng thứ Năm."],
    ],
    traps: [
      ["every other client meeting", "all the other client meetings", "“Every other” là cứ hai cái thì một cái. Không phải mọi cái còn lại."],
      ["Wednesday's out", "Wednesday is when I'm out", "“Out” ở đây là không được, loại ra. Không phải ra ngoài."],
      ["I could live with that", "I could leave with that", "“Live” đọc ngắn, “leave” đọc dài. Cả câu nghĩa là tạm chấp nhận được."],
    ],
  },
  {
    slug: "mo-tiem", place: "cuoc-hop", level: "C1", title: "Mở thêm tiệm hay chờ",
    scene: "Bốn người bàn chuyện mở tiệm thứ hai, ai cũng có lý. Nghe xem họ dừng ở đâu giữa hai phương án.",
    who: { BM: "Edmund", W: "Rachel", M: "Luis", BW: "Joan" },
    lines: [
      ["BM", "I'd like to settle this today if we can. Do we open the second shop in autumn, or hold off until spring?"],
      ["W", "If it were up to me, we'd wait. We're barely keeping up with orders as it is."],
      ["M", "With respect, Rachel, that's precisely why we need the space. Half our stock is sitting in a corridor."],
      ["BW", "You're both right, which is rather the trouble. What worries me is staff. We couldn't hire two decent people last year, never mind ten."],
      ["M", "Suppose we took the building now, but only used it for storage until we'd found a team."],
      ["W", "That I wouldn't object to, provided the rent isn't outrageous."],
      ["BM", "It's lower than I'd feared, actually. Shall we go along with Luis's idea, and look at it again in January?"],
      ["BW", "Fine by me, as long as we write down that we've set no opening date."],
    ],
    questions: [
      ["Why does Rachel want to wait?", "The team is already struggling with its work", "The rent has gone up", "The building is not ready", "Rachel nói “We're barely keeping up with orders”: việc hiện tại đã suýt không kịp."],
      ["What do they agree to do first?", "Rent the building and store things in it", "Open the shop in autumn", "Hire ten new people", "Họ theo ý Luis: thuê nhà ngay nhưng chỉ để chứa hàng, tới khi tìm được người."],
      ["What does Joan want to have in writing?", "That no opening date has been set", "That the rent is low", "That she disagreed with the plan", "Joan đồng ý với điều kiện ghi lại “we've set no opening date”."],
    ],
    traps: [
      ["barely keeping up", "fairly keeping up", "“Barely” là suýt nữa thì không. Nghe ra “fairly” là hiểu ngược cả câu."],
      ["never mind ten", "never mind, then", "“Never mind ten” ở đây là “nói gì tới mười người”. Không phải lời an ủi “thôi kệ”."],
      ["wouldn't object to", "would object to", "Âm t cuối “wouldn't” gần như mất. Nghe chữ “provided” phía sau: có điều kiện kèm theo nên đây là đồng ý."],
    ],
  },
];
