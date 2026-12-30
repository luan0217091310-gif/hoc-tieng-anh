import { match, write, type Choice, type Lesson, type Line } from "../types.ts";

const tip = { text: "", examples: [] as [string, string][] };
const base = { skill: "nghe", hook: "", tip, set: "ielts-1" } as const;

/** Trắc nghiệm ba lựa chọn như đề thật, giữ đúng thứ tự A, B, C đã viết. */
const three = (point: string, ask: string, list: [string, string, string], right: 0 | 1 | 2, explain: string, extra: { audio: Line[]; lead: string }): Choice => ({
  kind: "choice", point, ask, options: [list[right], ...list.filter((_, i) => i !== right)], bank: list, explain, ...extra,
});

/**
 * Đề IELTS Academic số 1, phần Nghe: 4 phần, mỗi phần 10 câu, chia hai nửa để có lúc đọc trước câu hỏi như thi thật.
 * Tự viết mới; nơi chốn và nhân vật đều đặt ra để luyện tập.
 */
const garden: Line[] = [
  ["BW", "Good morning, Riverbank Community Garden, Helen speaking."],
  ["BM", "Oh, hello. I saw a poster in the library about renting a garden plot, and I'd like to find out a bit more."],
  ["BW", "Of course. Can I take your name first?"],
  ["BM", "It's Daniel Marsh. That's M, A, R, S, H."],
  ["BW", "Lovely. And do you live nearby?"],
  ["BM", "Yes, at twenty-seven Orchard Lane. That's Orchard, like the place where apples grow."],
  ["BW", "Oh, that's just round the corner. Now, we have two sizes of plot. The large ones are all taken until next spring, I'm afraid, but there are three small ones free."],
  ["BM", "Small is fine. There are only two of us. How big is small?"],
  ["BW", "Five metres by four, so that's twenty square metres."],
  ["BM", "That sounds plenty. And what does it cost?"],
  ["BW", "Well, it was thirty-five pounds a year, but the price has just gone up. It's now forty-two pounds."],
  ["BM", "Right. And does that include water?"],
  ["BW", "It does, yes. There's a tap beside every path. What it doesn't include is tools, so you'd need to bring your own. Oh, and we ask for a deposit of fifteen pounds for the gate key. You get that back when you leave."],
];
const gardenStart: Line[] = [
  ["BM", "So when could I start?"],
  ["BW", "Well, the new season begins in March, but the plots are empty now, so you can start as soon as you've been to an introduction morning. The next one is on Saturday, the ninth of February."],
  ["BM", "The ninth. Yes, I can manage that. What time?"],
  ["BW", "It used to begin at nine, but people found that too early, so it's half past ten now. It lasts about an hour. Wear something warm, because we finish with some digging."],
  ["BM", "And is there anything I'm not allowed to grow?"],
  ["BW", "You can grow any vegetables or flowers you like. The one thing we don't allow is trees, because they keep the sun off the plot next door."],
  ["BM", "That makes sense. Do you have any other activities? My wife would love to meet some people."],
  ["BW", "Oh yes. We have a shared lunch on the first Sunday of every month, and in September there's a competition for the heaviest pumpkin. Last year's winner weighed sixty-one kilos!"],
  ["BM", "Goodness. We'll have to try that. So, how do I sign up?"],
  ["BW", "There's a form on our website, but it isn't working this week. The best thing is to pick up a paper one from the café next to the main gate."],
  ["BM", "Perfect. Thanks very much for your help."],
];
const L1 = "Điền không quá HAI TỪ và/hoặc MỘT SỐ (no more than two words and/or a number). Phiếu hỏi thuê ô vườn chung.";
const L1b = "Điền không quá HAI TỪ và/hoặc MỘT SỐ. Buổi hướng dẫn và nội quy vườn.";
const FILL = "Điền chữ còn thiếu vào phiếu.";

const centre: Line[] = [
  ["W", "Good evening, everyone, and welcome to Penfold Wildlife Centre. My name's Grace Holloway, and I look after our volunteers. Thank you for coming out on such a wet night."],
  ["W", "Let me start with a little history. People often think the centre was opened by the city council, and the council does help us with the rent these days. But in fact it all began in 1988, when a retired vet called Martin Penfold started treating injured birds in his own garage. Local schools raised the money for the first proper building a few years later."],
  ["W", "These days we take in around two thousand animals a year. You might expect most of them to have been hit by cars, and we do see plenty of those. A few have been kept as pets. But the largest group, nearly half, are young animals that people pick up because they think the mother has gone. In most cases she's simply waiting nearby. So please, if you find a baby hare in a field, leave it where it is."],
  ["W", "Now, what will you be doing? In your first month you won't be touching any animals. I know that's disappointing. You'll be in the kitchen, getting their meals ready, and that really is the best way to learn what each animal needs. After that, some of you will move on to cleaning, and some to answering the phone."],
  ["W", "We ask everybody to give us one shift of four hours a week. We used to accept people who could only come once a month, but the animals get used to regular faces, so we've stopped doing that. What we don't mind is which day you choose."],
  ["W", "And finally, clothing. We'll give you a green jacket, so there's no need to buy one. Do bring your own boots, though, strong ones, because the paths get very muddy. We've got plenty of gloves in all sizes."],
];
const areas: Line[] = [
  ["W", "Let me tell you a little about the different areas before we walk round. We'll start with the bird house, straight ahead of you. If it looks very smart, that's because the old one lost its roof in a storm two years ago, and this one only opened last summer."],
  ["W", "To the left is the hedgehog room. Hedgehogs sleep all day and wake up at night, so anything bright upsets them. Please use only the small red lamps in there, and never the main switch."],
  ["W", "Behind that is the clinic, where our two vets work. You're welcome to look through the window, and school groups often do. But please don't go in to help, even if someone seems to need another pair of hands. You need a special certificate to be in there."],
  ["W", "Past the car park you'll find the duck pond. For much of the year it's rather quiet, to be honest, and one person can manage it alone. From March to May, though, we can have sixty ducklings at once, and we'll be asking all of you for extra hours."],
  ["W", "And the last one is the shop, by the main entrance. It's open to the public every day, Mondays included. The room behind it is where we keep the cash, so there's a number pad on the door. Your team leader will give you the four numbers."],
];
const L2 = "Chọn đáp án đúng, A, B hoặc C. Lời chào người mới ở trung tâm cứu động vật.";
const L2b = "Người nói cho biết điều gì về từng nơi? Chọn một mục trong danh sách cho mỗi câu. Có hai mục dư.";
const AREA = [
  "It is closed one day a week.", "It has been rebuilt recently.", "It must be kept fairly dark.", "Nobody can see into it.",
  "It is busiest in spring.", "A code is needed to get in.", "Only qualified people may work there.",
];

const plan: Line[] = [
  ["BM", "Hi, Nadia. Have you got time to go over the project before we see Dr. Reyes on Thursday?"],
  ["W", "Sure, Owen. I've just been reading through our notes from the trial."],
  ["BM", "And? I was worried that we hadn't spent long enough in the square."],
  ["W", "No, two hours was fine. The real trouble was that we each wrote things down in a different way. You counted people, and I described what they were doing, so we can't put the two sets of notes together."],
  ["BM", "Oh. Yes, I see what you mean. So before we go back, we need one form that both of us fill in. I can design that."],
  ["W", "Great. Now, the place. We said Station Square."],
  ["BM", "I know, but I've been thinking. Everyone there is rushing for a train. Nobody sits down for more than five minutes. What about the one outside the museum?"],
  ["W", "It's pretty, but it's full of tourists. We want to know how local people behave."],
  ["BM", "Fair point. Mill Square, then? There are offices and flats all around it, and people actually stop there for lunch."],
  ["W", "Mill Square. Yes, that's much better for us."],
  ["BM", "And when? I thought weekends. I've given up my Saturday job, so I'm free."],
  ["W", "It would certainly be busy, and that's a good thing. But there's a market there on Saturdays and Sundays, and they move all the benches to make room for it."],
  ["BM", "Oh, that would spoil everything. Weekdays, then, at lunchtime."],
  ["W", "What about Dr. Reyes's suggestion, that we should interview people as well?"],
  ["BM", "I wasn't keen at first. I thought people would just be annoyed. But then I read that you can watch someone for an hour and still get the reason completely wrong. We can see where people sit, but not why."],
  ["W", "Exactly. So we do need to ask. I'm happy to do that part."],
  ["BM", "And I'd rather take the photographs, if that's all right."],
  ["W", "Do we really need photos? We'd have to get permission from everyone in them."],
  ["BM", "Hmm, true. I could draw a plan of the square instead, and mark where people sit."],
  ["W", "That's a lovely idea, and nobody has to sign anything."],
];
const sources: Line[] = [
  ["W", "Let's sort out our reading list as well. Dr. Reyes wants a comment on each of the five sources."],
  ["BM", "OK. Harper's book first. It's the one everybody mentions."],
  ["W", "I struggled with it. I read the second chapter three times, and I'm still not sure what she's saying."],
  ["BM", "Same here. The ideas are good, but the sentences go on for ever."],
  ["W", "Then there's the city council report. It has lots of figures about Mill Square."],
  ["BM", "It does, but look at the year. They put in new benches and closed the road after it came out, so the square it describes doesn't exist any more."],
  ["W", "Oh. So we can only use it as history. What about the Lisbon study?"],
  ["BM", "I was impressed by that one. They divided the square into small numbered boxes, and every five minutes they noted who was in each box. We could do exactly the same."],
  ["W", "Let's. It would fit on your form perfectly. And the article by Moreau, the one about park benches?"],
  ["BM", "It's clear and well written. The trouble is, he only watched people over seventy."],
  ["W", "And most of ours are office workers in their twenties and thirties. We'd have to be careful. The last one is Chen's paper, from last year."],
  ["BM", "That one surprised me. She found that strangers never share a bench if there's an empty one nearby."],
  ["W", "But in our trial they did, quite often. We ought to explain why ours came out differently."],
];
const L3 = "Chọn đáp án đúng, A, B hoặc C. Hai sinh viên bàn bài khảo sát một quảng trường.";
const L3b = "Hai sinh viên nói gì về từng tài liệu? Chọn một mục cho mỗi câu. Có hai mục dư.";
const SOURCE = [
  "It offers a method they can copy.", "It is hard to understand.", "It contains too few figures.", "It is no longer up to date.",
  "It can be read only in the library.", "It looks at people of a different age.", "It does not match what they found.",
];

const dust: Line[] = [
  ["M", "Good afternoon. Today I'd like to talk about something that most of us try to get rid of: dust. In particular, the dust that the wind carries from the Sahara, in North Africa, right across the Atlantic Ocean."],
  ["M", "Let's begin with where it comes from. You might imagine that it blows off the great hills of sand that we see in photographs. In fact, grains of sand are too heavy to travel far. The finest dust comes from dry places that were once under water. The best known of these is an area in Chad. Several thousand years ago it was the floor of an enormous lake. When the water disappeared, it left behind a pale powder, made from the shells of tiny water plants."],
  ["M", "This area also has unusual weather. It lies between two groups of mountains, and they squeeze the wind into a narrow stream, rather like a thumb over the end of a garden hose. So the wind speeds up exactly where the powder is lying."],
  ["M", "Once the dust is in the air, it can rise several kilometres, and the journey to South America takes about a week. How do we know? For a long time, scientists depended on samples collected by ships. Then came satellites. From 2006, one of them used a laser to measure how high the dust was travelling and how thick the cloud was."],
];
const effects: Line[] = [
  ["M", "So why does it matter? Let me turn to the effects, and I'll start with the good ones. The soil of the Amazon forest is surprisingly poor. Plants need minerals, and these are constantly washed away by the rain. The dust brings some of them back. One study estimated that what arrives each year is roughly equal to what is lost."],
  ["M", "The dust feeds the ocean too. It contains iron, and in many parts of the sea, tiny plants can't grow without it. Those plants are food for almost everything else."],
  ["M", "And there may be a third benefit. The air that carries the dust is very dry, and that seems to make it harder for big storms to build up over the Atlantic. In summers with a great deal of dust, there are often fewer hurricanes."],
  ["M", "Now for the problems. When the dust reaches the islands of the Caribbean, hospitals there see more people with breathing difficulties, particularly children. Dust also settles on solar panels, and in a dry country that can sharply cut the electricity they produce, unless somebody cleans them."],
  ["M", "And the future? Here the experts don't agree. Some computer models suggest that a warmer world will be a dustier one. Others predict the opposite, because parts of the Sahara may get more rain, and then grass would grow and hold the soil in place. What we can say is that a forest in Brazil depends, in part, on a desert in Africa, and you'd never guess that from looking at a map."],
];
const L4 = "Chỉ điền MỘT TỪ (one word only). Bản ghi bài giảng: bụi bay từ sa mạc Sahara.";
const L4b = "Chỉ điền MỘT TỪ. Bản ghi bài giảng: bụi có lợi và có hại thế nào.";
const NOTE = "Điền một chữ còn thiếu vào bản ghi.";

export const ieltsNghe: Lesson[] = [
  {
    ...base, id: "ielts1-il1", level: "B1", topic: "doi-song", title: "IELTS Đề 1 · Nghe Phần 1", part: "il1",
    items: [
      write("Nghe tên đánh vần", FILL, "Name: Daniel ___", ["Marsh"], "Người gọi đánh vần họ của mình: “M, A, R, S, H”. Tên riêng luôn được đánh vần, nên viết theo từng chữ cái.", { audio: garden, lead: L1 }),
      write("Nghe địa chỉ", FILL, "Address: 27 ___ Lane", ["Orchard"], "“Twenty-seven Orchard Lane”, rồi nói thêm “like the place where apples grow”: orchard là vườn cây ăn quả.", { audio: garden, lead: L1 }),
      write("Nghe con số", FILL, "Size of a small plot: ___ square metres", ["20"], "“Five metres by four, so that's twenty square metres.” Năm và bốn chỉ là hai cạnh.", { audio: garden, lead: L1 }),
      write("Nghe con số được sửa lại", FILL, "Cost for one year: £___", ["42"], "35 bảng là giá cũ. Người nói thêm “the price has just gone up. It's now forty-two pounds”.", { audio: garden, lead: L1 }),
      write("Nghe đồ vật", FILL, "A deposit of £15 is needed for the ___", ["gate key", "key"], "“A deposit of fifteen pounds for the gate key”: tiền đặt cọc cho chìa khóa cổng, trả chìa thì được nhận lại.", { audio: garden, lead: L1 }),
      write("Nghe ngày tháng", FILL, "Next introduction morning: Saturday 9 ___", ["February"], "Tháng Ba là lúc mùa mới bắt đầu. Buổi hướng dẫn là “Saturday, the ninth of February”.", { audio: gardenStart, lead: L1b }),
      write("Nghe giờ được sửa lại", FILL, "The morning starts at ___", ["10:30", "half past ten", "10:30 a.m."], "Trước đây là chín giờ, nay đổi: “it's half past ten now”.", { audio: gardenStart, lead: L1b }),
      write("Nghe điều bị cấm", FILL, "Members are not allowed to plant ___", ["trees"], "“The one thing we don't allow is trees”, vì cây che nắng ô vườn bên cạnh. Nhớ chữ s vì là số nhiều.", { audio: gardenStart, lead: L1b }),
      write("Nghe đồ vật", FILL, "September: competition for the heaviest ___", ["pumpkin"], "“A competition for the heaviest pumpkin”: thi xem quả bí ngô nào nặng nhất.", { audio: gardenStart, lead: L1b }),
      write("Nghe nơi chốn", FILL, "Collect a form from the ___ next to the main gate", ["café"], "Mẫu trên trang web đang hỏng, nên ra quán cà phê cạnh cổng chính lấy tờ giấy: “a paper one from the café”.", { audio: gardenStart, lead: L1b }),
    ],
  },
  {
    ...base, id: "ielts1-il2", level: "B1", topic: "doi-song", title: "IELTS Đề 1 · Nghe Phần 2", part: "il2",
    items: [
      three("Nghe ai làm việc gì", "Who started the centre?", ["an animal doctor who had stopped working", "the city council", "a group of local schools"], 0,
        "“A retired vet called Martin Penfold”: bác sĩ thú y đã nghỉ hưu. Thành phố chỉ giúp tiền thuê, các trường góp tiền xây nhà sau này.", { audio: centre, lead: L2 }),
      three("Nghe nguyên nhân", "Most animals are brought to the centre because", ["they have been hurt by traffic.", "their owners no longer want them.", "people wrongly believe they are alone."], 2,
        "Gần một nửa là con non bị nhặt về “because they think the mother has gone”, trong khi mẹ nó vẫn ở gần đó.", { audio: centre, lead: L2 }),
      three("Nghe chi tiết", "What will volunteers do in their first month?", ["answer the phone", "prepare food", "clean the cages"], 1,
        "“You'll be in the kitchen, getting their meals ready.” Dọn dẹp và nghe điện thoại là việc của những tháng sau.", { audio: centre, lead: L2 }),
      three("Nghe yêu cầu", "What does the centre ask of its volunteers?", ["to work at weekends", "to stay for a whole day", "to come every week"], 2,
        "“One shift of four hours a week.” Trung tâm không quan tâm bạn chọn ngày nào, và mỗi ca chỉ bốn tiếng.", { audio: centre, lead: L2 }),
      three("Nghe chi tiết", "Volunteers must bring their own", ["boots.", "gloves.", "jacket."], 0,
        "“Do bring your own boots.” Áo khoác được phát, găng tay có sẵn đủ cỡ.", { audio: centre, lead: L2 }),
      match("Nối nơi chốn với thông tin", "The bird house: ___", AREA[1], AREA, "Mái nhà cũ bị bão cuốn, nhà mới “only opened last summer”, tức là vừa được xây lại.", { audio: areas, lead: L2b }),
      match("Nối nơi chốn với thông tin", "The hedgehog room: ___", AREA[2], AREA, "Nhím ngủ ban ngày, ánh sáng mạnh làm chúng khó chịu, nên chỉ dùng đèn đỏ nhỏ: phòng phải khá tối.", { audio: areas, lead: L2b }),
      match("Nối nơi chốn với thông tin", "The clinic: ___", AREA[6], AREA, "“You need a special certificate to be in there”: chỉ người có chuyên môn. Vẫn nhìn được qua cửa sổ.", { audio: areas, lead: L2b }),
      match("Nối nơi chốn với thông tin", "The duck pond: ___", AREA[4], AREA, "“From March to May” có tới sáu mươi vịt con cùng lúc. Tháng Ba tới tháng Năm là mùa xuân.", { audio: areas, lead: L2b }),
      match("Nối nơi chốn với thông tin", "The room behind the shop: ___", AREA[5], AREA, "Cửa có bàn phím số, trưởng nhóm sẽ cho “the four numbers”: cần mã mới vào được.", { audio: areas, lead: L2b }),
    ],
  },
  {
    ...base, id: "ielts1-il3", level: "B2", topic: "cong-viec", title: "IELTS Đề 1 · Nghe Phần 3", part: "il3",
    items: [
      three("Nghe vấn đề chính", "What was the main problem with the students' trial?", ["It was too short.", "They recorded different things.", "There were too few people."], 1,
        "Owen lo là quá ngắn, nhưng Nadia nói hai tiếng là đủ. Vấn đề là “we each wrote things down in a different way”.", { audio: plan, lead: L3 }),
      three("Nghe lý do", "Why do they choose Mill Square?", ["Local people spend time there.", "Visitors like to take pictures there.", "It is close to the station."], 0,
        "Quanh đó có văn phòng và nhà ở, mọi người dừng lại ăn trưa. Khách du lịch thì ở quảng trường bảo tàng.", { audio: plan, lead: L3 }),
      three("Nghe lý do", "They decide not to go at weekends because", ["Owen has to work.", "the square is too crowded.", "the benches are moved."], 2,
        "Đông người lại là điều tốt. Lý do là chợ cuối tuần: “they move all the benches to make room for it”.", { audio: plan, lead: L3 }),
      three("Nghe ý kiến đã đổi", "What does Owen now think about interviews?", ["They will annoy people.", "They will explain what the students see.", "They will take too much time."], 1,
        "Lúc đầu Owen sợ làm phiền người ta, sau đó đổi ý: nhìn thì biết ngồi ở đâu, “but not why”.", { audio: plan, lead: L3 }),
      three("Nghe điều cuối cùng đã chọn", "What will Owen produce?", ["a drawing of the square", "a set of photographs", "a list of the benches"], 0,
        "Chụp ảnh thì phải xin phép từng người, nên Owen đổi: “I could draw a plan of the square instead”.", { audio: plan, lead: L3 }),
      match("Nối tài liệu với nhận xét", "Harper's book: ___", SOURCE[1], SOURCE, "Nadia đọc chương hai ba lần vẫn không chắc hiểu, Owen thấy câu quá dài: khó hiểu.", { audio: sources, lead: L3b }),
      match("Nối tài liệu với nhận xét", "The city council report: ___", SOURCE[3], SOURCE, "Sau khi báo cáo ra, quảng trường đã đổi: “the square it describes doesn't exist any more”. Báo cáo có rất nhiều số liệu, nên không phải thiếu số.", { audio: sources, lead: L3b }),
      match("Nối tài liệu với nhận xét", "The Lisbon study: ___", SOURCE[0], SOURCE, "Chia quảng trường thành ô có số rồi ghi lại mỗi năm phút: “We could do exactly the same”.", { audio: sources, lead: L3b }),
      match("Nối tài liệu với nhận xét", "Moreau's article: ___", SOURCE[5], SOURCE, "Moreau chỉ quan sát người trên bảy mươi, còn nhóm này gặp chủ yếu người hai mươi, ba mươi tuổi.", { audio: sources, lead: L3b }),
      match("Nối tài liệu với nhận xét", "Chen's paper: ___", SOURCE[6], SOURCE, "Chen thấy người lạ không ngồi chung ghế, còn buổi làm thử lại thấy ngược lại: “ours came out differently”.", { audio: sources, lead: L3b }),
    ],
  },
  {
    ...base, id: "ielts1-il4", level: "C1", topic: "cong-nghe", title: "IELTS Đề 1 · Nghe Phần 4", part: "il4",
    items: [
      write("Nghe bài giảng: nơi chốn", NOTE, "Much of the finest dust comes from the floor of an ancient ___", ["lake"], "“It was the floor of an enormous lake.” Cát quá nặng nên không bay xa được.", { audio: dust, lead: L4 }),
      write("Nghe bài giảng: chất liệu", NOTE, "The powder is made from the ___ of tiny water plants", ["shells"], "“Made from the shells of tiny water plants”. Số nhiều nên có s.", { audio: dust, lead: L4 }),
      write("Nghe bài giảng: nguyên nhân", NOTE, "The wind speeds up because it is squeezed between ___", ["mountains"], "Nơi này nằm “between two groups of mountains”, gió bị ép lại như nước qua đầu vòi.", { audio: dust, lead: L4 }),
      write("Nghe bài giảng: thời gian", NOTE, "Dust needs about a ___ to reach South America", ["week"], "“The journey to South America takes about a week.”", { audio: dust, lead: L4 }),
      write("Nghe bài giảng: dụng cụ", NOTE, "From 2006, a satellite measured the cloud with a ___", ["laser"], "“One of them used a laser to measure how high the dust was travelling.”", { audio: dust, lead: L4 }),
      write("Nghe bài giảng: nguyên nhân", NOTE, "Amazon soil is poor because minerals are washed away by ___", ["rain", "the rain"], "“These are constantly washed away by the rain.” Bụi mang một phần khoáng chất trở lại.", { audio: effects, lead: L4b }),
      write("Nghe bài giảng: chất liệu", NOTE, "In the ocean, the ___ in the dust helps tiny plants to grow", ["iron"], "“It contains iron, and in many parts of the sea, tiny plants can't grow without it.”", { audio: effects, lead: L4b }),
      write("Nghe bài giảng: kết quả", NOTE, "Summers with a lot of dust often have fewer ___", ["hurricanes"], "“There are often fewer hurricanes.” Không khí mang bụi rất khô nên bão khó hình thành.", { audio: effects, lead: L4b }),
      write("Nghe bài giảng: vấn đề", NOTE, "Dust on solar panels reduces the amount of ___ they produce", ["electricity"], "“That can sharply cut the electricity they produce, unless somebody cleans them.”", { audio: effects, lead: L4b }),
      write("Nghe bài giảng: dự đoán", NOTE, "Some models predict less dust because ___ would hold the soil in place", ["grass"], "Mưa nhiều hơn thì “grass would grow and hold the soil in place”: rễ cỏ giữ đất lại.", { audio: effects, lead: L4b }),
    ],
  },
];
