import { choice, order, read, say, write, type Item, type Level, type Passage, type PlacementItem, type Skill } from "./types.ts";

// Nghe, Đọc, Từ và ngữ pháp: 4 câu mỗi mức. Viết, Nói: 3 câu mỗi mức (tự làm ra câu nên khó đoán bừa).

const at = (skill: Skill, level: Level, items: Item[]): PlacementItem[] => items.map((item) => ({ ...item, skill, level }));
const p = (form: Passage["form"], ...body: string[]): { passage: Passage } => ({ passage: { form, body } });

export const placement: PlacementItem[] = [
  ...at("nghe", "A2", [
    choice("Nghe giờ và số", { ask: "What time does the office open?" }, ["8:30", "8:00", "9:30", "7:30"],
      "“Half past eight” là tám giờ rưỡi.", { audio: [["W", "The office opens at half past eight."]] }),
    choice("Nghe chi tiết", { ask: "How did the man get to work today?" }, ["By bus", "By car", "On foot", "By train"],
      "Thường ngày ông lái xe, nhưng “today I took the bus”.", { audio: [["M", "I usually drive to work, but today I took the bus because my car is at the garage."]] }),
    choice("Nghe chi tiết", { ask: "What does the man want?" }, ["Water", "Tea", "Coffee", "Nothing"],
      "Ông từ chối trà và nói “Just some water, please.”", { audio: [["W", "Would you like some more tea?"], ["M", "No, thanks. Just some water, please."]] }),
    choice("Nghe ý chính", { ask: "Where is the speaker?" }, ["At a hotel", "At a bank", "At a school", "At a train station"],
      "Phòng ở tầng ba và giờ ăn sáng là lời của lễ tân khách sạn.", { audio: [["BW", "Your room is on the third floor, and breakfast is from six to nine."]] }),
  ]),
  ...at("nghe", "B1", [
    choice("Nghe suy luận", { ask: "What will the man do after lunch?" }, ["Phone to book the tickets", "Go to a show with the woman", "Repair the website", "Cancel the tickets"],
      "Trang web lỗi nên ông sẽ gọi điện: “I'll call them after lunch.”", { audio: [["W", "Did you book the tickets?"], ["M", "I tried, but the website wasn't working. I'll call them after lunch."]] }),
    choice("Nghe giờ và số", { ask: "What is the latest time you can go in on a Tuesday?" }, ["4:30", "5:30", "4:00", "5:00"],
      "Khách cuối được vào lúc bốn giờ rưỡi; năm giờ rưỡi là lúc tòa nhà đóng cửa.", { audio: [["BM", "The museum is closed on Mondays. On other days, the last visitors are let in at four thirty, although the building stays open until five thirty."]] }),
    choice("Nghe chi tiết", { ask: "What did the woman think of the film?" }, ["It was too long", "It was badly acted", "It was too loud", "It was exciting"],
      "“It went on far too long”: phim dài quá. Diễn xuất thì cô khen.", { audio: [["M", "How was the film?"], ["BW", "The acting was good, but it went on far too long. I nearly fell asleep."]] }),
    choice("Nghe ý chính", { ask: "Why is Julia calling?" }, ["To change an appointment", "To give test results", "To ask for payment", "To offer someone a job"],
      "“We need to move your appointment”: dời lịch hẹn vì bác sĩ vắng.", { audio: [["W", "Hi, it's Julia from the clinic. Doctor Hall is away on Thursday, so we need to move your appointment. Could you call us back to choose another day?"]] }),
  ]),
  ...at("nghe", "B2", [
    choice("Nghe suy luận", { ask: "What does the man suggest?" }, ["The training came too late", "The software is too slow", "The launch was cancelled", "Nobody needs training"],
      "“We should have scheduled the training before the launch, not after”: đáng lẽ phải đào tạo trước.", { audio: [["BW", "I thought the new software was supposed to make things faster."], ["M", "It will, once everyone's got used to it. We should have scheduled the training before the launch, not after."]] }),
    choice("Nghe chi tiết", { ask: "What did the organisers do?" }, ["Added another session", "Moved to a larger room", "Refused late applicants", "Cancelled the workshop"],
      "“Rather than turn people away, we've decided to run a second session”: mở thêm buổi thay vì từ chối.", { audio: [["BM", "We've had an overwhelming response to the workshop, so rather than turn people away, we've decided to run a second session the following week."]] }),
    choice("Nghe suy luận", { ask: "What will the man probably do?" }, ["Accept the offer", "Ask for more money", "Look for another buyer", "Refuse the offer"],
      "Giá thấp hơn mong đợi, nhưng ông không tin có ai trả cao hơn, nên có lẽ sẽ nhận.", { audio: [["W", "You're not seriously going to accept their offer, are you?"], ["M", "Well, it's less than I'd hoped for, but I'd be surprised if anyone came up with a better one."]] }),
    choice("Nghe ý chính", { ask: "What is the speaker's main point?" }, ["March was better than it looks", "Two branches should be closed", "The repairs were too expensive", "The figures contain a mistake"],
      "Số liệu trông kém vì hai chi nhánh đóng cửa; so cùng điều kiện thì doanh số thật ra tăng.", { audio: [["BW", "The figures for March look disappointing at first glance, but bear in mind that two of our branches were closed for repairs. On a like-for-like basis, sales were actually up."]] }),
  ]),

  ...at("doc", "A2", [
    choice("Đọc ý chính", { ask: "What should people do?" }, ["Take the stairs", "Wait for the lift", "Ask at the café", "Leave the building"],
      "Thang máy hỏng (“out of order”) nên dùng cầu thang.", p("thong-bao", "LIFT OUT OF ORDER. Please use the stairs next to the café.")),
    choice("Đọc suy luận", { ask: "What will Mum probably buy?" }, ["Butter", "Eggs", "Milk", "Nothing"],
      "Nhà có trứng nhưng “there's no butter”, và mẹ đang ở chợ.", p("tin-nhan", "Hi Sam, I'm at the market. We have eggs, but there's no butter. Do you need anything else? Mum")),
    choice("Đọc chi tiết", { ask: "Tom returns one book three days late. How much does he pay?" }, ["60 cents", "20 cents", "3 dollars", "Nothing"],
      "Hai mươi xu mỗi ngày, trễ ba ngày là sáu mươi xu.", p("thong-bao", "Library books can be kept for two weeks. You pay 20 cents for each day a book is late.")),
    choice("Đọc suy luận", { ask: "Who is the room best for?" }, ["A student without pets", "A family with a dog", "A shop owner", "A student with a cat"],
      "“No pets. Perfect for students”: hợp với sinh viên không nuôi thú.", p("thong-bao", "Room for rent. Quiet street, five minutes from the university. No pets. Perfect for students.")),
  ]),
  ...at("doc", "B1", [
    choice("Đọc ý chính", { ask: "What does the message tell the reader?" }, ["They did not get the job", "They have an interview", "They must send more details", "They applied too late"],
      "“We have chosen another candidate”: họ đã chọn người khác.", p("email", "Thank you for your interest in the position. We received over two hundred applications and, although your experience is impressive, we have chosen another candidate. We will keep your details in case a similar job comes up.")),
    choice("Đọc chi tiết", { ask: "Why should walkers take the forest road?" }, ["The path is partly blocked", "The lake is dangerous", "The road is shorter", "The storm is still going on"],
      "Cây đổ phủ một phần lối đi, phải chờ dọn xong.", p("thong-bao", "The path around the lake is usually an easy walk. After last week's storm, however, part of it is covered by fallen trees, and walkers are advised to take the forest road until the path has been cleared.")),
    choice("Đọc ý chính", { ask: "What is the text mainly about?" }, ["How a business grew", "How to bake cakes", "Why shops are expensive", "Life in a small kitchen"],
      "Từ bếp nhà tới cửa hàng thứ ba: câu chuyện một việc kinh doanh lớn dần.", p("bai-bao", "Mai started the bakery in her kitchen, selling cakes to neighbours. Within a year she had so many orders that she rented a shop, and last month she opened her third.")),
    choice("Đọc suy luận", { ask: "Someone joins on 5 May. What do they pay for the first month?" }, ["$15", "Nothing", "$30", "$20"],
      "Miễn phí tháng đầu chỉ dành cho người đăng ký trước 30/4, nên người này trả đủ $15.", p("thong-bao", "Sign up before 30 April and your first month is free. After that date, everyone pays the normal fee of $15 a month from the start. You can cancel at any time.")),
  ]),
  ...at("doc", "B2", [
    choice("Đọc suy luận", { ask: "What is implied about the residents' objections?" }, ["They were partly unnecessary", "They stopped the road", "They were ignored by everyone", "They were made after the road opened"],
      "Bản đề xuất đã giải quyết đúng những lo ngại họ nêu, chỉ là họ chưa đọc.", p("bai-bao", "Few of the residents who objected to the new road had actually read the proposal, which had been available online for months. Many later admitted that it addressed the very concerns they had raised.")),
    choice("Đọc chi tiết", { ask: "Why didn't the researchers recommend the drug?" }, ["There was not enough evidence", "It had no effect", "It was too expensive", "Patients refused to take it"],
      "Thử nghiệm nhỏ và chỉ kéo dài sáu tuần, chưa đủ để kết luận.", p("bai-bao", "The drug reduced symptoms in the majority of patients. Nevertheless, the researchers stopped short of recommending it, pointing out that the trial was small and lasted only six weeks.")),
    choice("Đọc suy luận", { ask: "What happened after the gallery began charging?" }, ["More people came", "Fewer people came", "The gallery closed", "Prices were reduced"],
      "“Far from discouraging visitors” và “attendance has gone up”: khách đông hơn.", p("bai-bao", "Far from discouraging visitors, the new entrance charge seems to have made the gallery more attractive. Attendance has gone up by a tenth since tickets stopped being free.")),
    choice("Hiểu mục đích câu", { ask: "What is the writer doing?" }, ["Politely refusing", "Gladly accepting", "Asking for more pay", "Complaining about the committee"],
      "“My current commitments would prevent me from…” là cách từ chối lịch sự.", p("email", "While I am flattered by your invitation to chair the committee, my current commitments would prevent me from giving the role the attention it deserves.")),
  ]),

  ...at("tu", "A2", [
    choice("Chia động từ hiện tại đơn", { sentence: "My parents ___ in a small town." }, ["live", "lives", "living", "is live"], "“My parents” là số nhiều nên động từ không thêm -s."),
    choice("Từ chỉ lượng", { sentence: "There aren't ___ chairs in this room." }, ["enough", "much", "little", "a"], "“Chairs” đếm được, số nhiều; “much” và “little” chỉ đi với danh từ không đếm được."),
    choice("Quá khứ đơn", { sentence: "I was tired last night, so I ___ to bed early." }, ["went", "go", "gone", "going"], "“Last night” là quá khứ: go thành went."),
    choice("So sánh", { sentence: "This bag is ___ than that one." }, ["cheaper", "cheap", "cheapest", "more cheap"], "Có “than” thì dùng so sánh hơn; “cheap” ngắn nên thêm -er."),
  ]),
  ...at("tu", "B1", [
    choice("Câu điều kiện", { sentence: "If it rains, we ___ the picnic." }, ["will cancel", "would cancel", "cancelled", "cancelling"], "Vế “if” ở hiện tại đơn thì vế chính dùng “will”."),
    choice("Hiện tại hoàn thành", { sentence: "I have known her ___ ten years." }, ["for", "since", "during", "from"], "“Ten years” là độ dài nên dùng “for”."),
    choice("V-ing hay nguyên mẫu", { sentence: "He avoids ___ to people he doesn't know." }, ["talking", "talk", "to talk", "talked"], "Sau “avoid” luôn dùng V-ing."),
    choice("Câu bị động", { sentence: "The bridge ___ in 1950." }, ["was built", "built", "has built", "is building"], "Cây cầu được xây, và có mốc 1950, nên dùng bị động ở quá khứ đơn."),
  ]),
  ...at("tu", "B2", [
    choice("Quá khứ hoàn thành", { sentence: "By the time we arrived, the film ___." }, ["had started", "has started", "starts", "will start"], "Phim bắt đầu trước một mốc trong quá khứ nên dùng “had started”."),
    choice("Cấu trúc sau động từ", { sentence: "I'd rather you ___ anyone about this." }, ["didn't tell", "won't tell", "not telling", "to not tell"], "“I'd rather + người khác” đi với quá khứ đơn, dù nói về hiện tại."),
    choice("V-ing hay nguyên mẫu", { sentence: "She is used to ___ long hours." }, ["working", "work", "worked", "have worked"], "“Be used to” là quen với, theo sau là V-ing. Khác “used to work” (trước đây từng làm)."),
    choice("Từ dễ nhầm", { sentence: "The report was ___ by several errors, so it had to be rewritten." }, ["undermined", "underlined", "understood", "undertaken"], "“Undermine” là làm suy yếu. “Underline” là gạch chân, “undertake” là đảm nhận."),
  ]),

  ...at("viet", "A2", [
    order("Vị trí trạng từ", "Tôi thường ăn sáng ở nhà.", ["I", "usually", "have breakfast", "at home."], "“Usually” đứng trước động từ thường.", ["Usually I have breakfast at home."]),
    write("Phủ định", "Câu này có một lỗi. Viết lại cho đúng.", "He don't like fish.", ["He doesn't like fish."], "Với “he” dùng “doesn't”."),
    write("Giới từ", "Câu này có một lỗi. Viết lại cho đúng.", "I went to home at six.", ["I went home at six."], "“Go home” không có “to”."),
  ]),
  ...at("viet", "B1", [
    write("Giới từ", "Câu này có một lỗi. Viết lại cho đúng.", "I am interested to learning Japanese.", ["I am interested in learning Japanese.", "I am interested to learn Japanese."], "“Interested in” + V-ing."),
    write("Từ nối", "Nối hai câu bằng “although”.", "It was cold. We went swimming.", ["Although it was cold, we went swimming.", "We went swimming although it was cold."], "“Although” đứng trước ý trái ngược."),
    write("Câu bị động", "Viết lại ở câu bị động, bắt đầu bằng “The letters”.", "Someone posted the letters yesterday.", ["The letters were posted yesterday.", "The letters were posted by someone yesterday.", "The letters were posted yesterday by someone."], "“The letters” số nhiều: were posted."),
  ]),
  ...at("viet", "B2", [
    write("Câu giả định", "Viết lại, bắt đầu bằng “I wish”.", "I regret not calling you.", ["I wish I had called you.", "I wish that I had called you."], "Tiếc chuyện quá khứ: wish + quá khứ hoàn thành."),
    write("Động từ khuyết thiếu", "Viết lại, bắt đầu bằng “We should”.", "It was a mistake for us to sell the car.", ["We should not have sold the car.", "We should never have sold the car."], "“Should not have + V3”: đáng lẽ không nên làm."),
    write("Câu tường thuật", "Viết lại, bắt đầu bằng “She asked me”.", "“Where have you been?” she said.", ["She asked me where I had been."], "Tường thuật câu hỏi: lùi thì và trở lại trật tự câu kể."),
  ]),

  ...at("noi", "A2", [
    read("I like this jacket, but it is too big for me.", "Giữ âm /k/ trong “like” và /t/ trong “jacket”."),
    say("Đặt câu hỏi", "Hỏi nhà vệ sinh ở đâu.", ["Where is the toilet, please?", "Excuse me, where is the bathroom?"], [["where"], ["toilet", "bathroom", "restroom", "washroom"]], "“Where is…?” Người Mỹ nói “restroom”, người Anh nói “toilet”."),
    say("Kể chuyện đã xảy ra", "Nói rằng cuối tuần trước bạn đã đi thăm ông bà.", ["I visited my grandparents last weekend."], [["visited", "went to see", "saw", "went to"], ["grandparents", "grandmother", "grandma", "grandfather"], ["weekend"]], "Chuyện đã qua dùng quá khứ đơn: visited."),
  ]),
  ...at("noi", "B1", [
    read("I was going to call you, but I completely forgot about the meeting.", "“Was going to” nói ý định không thành."),
    say("Nói lịch sự", "Nhờ đồng nghiệp giúp sửa máy tính.", ["Could you help me fix my computer?"], [["could you", "can you", "would you", "will you"], ["help", "fix", "repair"], ["computer", "laptop"]], "“Could you help me + động từ”."),
    say("Nói về trải nghiệm", "Nói rằng bạn chưa bao giờ ra nước ngoài.", ["I have never been abroad."], [["never"], ["been", "gone", "travelled", "traveled", "visited"], ["abroad", "overseas", "foreign", "another country"]], "Trải nghiệm tới nay dùng “have never been”."),
  ]),
  ...at("noi", "B2", [
    read("Although the results were disappointing, we have learned a great deal from the experience.", "Ngắt sau “disappointing”."),
    say("Nói lời tiếc", "Nói rằng đáng lẽ bạn nên đặt vé sớm hơn.", ["I should have booked the tickets earlier."], [["should have", "ought to have"], ["booked", "bought", "reserved"], ["earlier", "sooner"]], "“Should have + V3”: đáng lẽ nên làm."),
    say("Nhượng bộ", "Nói rằng dù giá cao, sản phẩm này vẫn đáng mua.", ["Although it's expensive, this product is worth buying.", "Despite the high price, this product is worth buying."], [["although", "despite", "even though", "in spite of", "though", "but"], ["worth"]], "“Worth” đi với V-ing: worth buying."),
  ]),
];
