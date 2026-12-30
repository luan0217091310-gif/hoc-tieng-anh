import { choice, match, write, type Lesson, type Passage } from "../types.ts";

const tip = { text: "", examples: [] as [string, string][] };
const base = { skill: "doc", hook: "", tip, set: "ielts-1" } as const;

/** Đề IELTS Academic số 1, phần Đọc: 13, 13 và 14 câu. Bài viết mới; bài 1 và phần tài xế taxi ở bài 3 dựa trên sự kiện có thật. */

const can: Passage = {
  form: "bai-bao",
  title: "The long life of the tin can",
  body: [
    "Open almost any kitchen cupboard in the world and you will find one: a metal can with a paper label, holding food that was cooked months or even years ago. The can is so ordinary that it is hard to see it as an invention at all. Yet it began as the answer to a military problem, and for its first few decades hardly anyone could afford what was inside.",
    "In 1795 the French government offered a prize of 12,000 francs to anyone who could find a better way of keeping food. Its armies were fighting far from home, and soldiers were defeated by hunger and illness more often than by the enemy. Salted meat and dried vegetables were heavy, dull and not very healthy. The prize was finally won in 1810 by Nicolas Appert, a maker of sweets who had spent about fourteen years on the problem. Appert put food in thick glass jars, closed them tightly with cork and wax, and heated them in boiling water for several hours. The method worked beautifully, although Appert could not say why. He believed that the secret was to remove the air. Only half a century later did Louis Pasteur show that the heat was killing the tiny living things that make food go bad.",
    "Glass, however, was a poor material for an army on the move. It was heavy, and it broke. In the same year that Appert received his money, a merchant named Peter Durand was given the rights in London to a similar process, using containers of iron covered with a thin layer of tin. Durand had no wish to make cans himself. He sold his rights to two engineers, Bryan Donkin and John Hall, and by 1813 their factory in south London was sending canned beef and soup to the British navy.",
    "These early cans were remarkable objects. The iron was so thick that an empty can often weighed more than the food it had held. Each one was cut, bent and closed by hand, so even a skilled worker could finish only a small number in a day. As a result, canned food was a luxury. It was bought by explorers, by the navy, and by wealthy families who liked to surprise their guests with green peas in winter.",
    "There was another difficulty: how to get in. The instructions on one can told the owner to cut round the top with a hammer and chisel. Soldiers used knives, stones and sometimes their guns. It seems strange today, but the first can opener did not appear until the 1850s, more than forty years after the first can. By then the metal had become thinner, so a simple hand tool was strong enough to cut it.",
    "As cans became cheaper, they also became less trusted. In 1852, inspectors at a naval store in the south of England opened about three hundred cans and found that only around forty were fit to eat. In order to save money, the supplier had used very large cans and had not heated them for long enough, so the middle never became hot. Newspapers printed the story in unpleasant detail, and many families refused to buy canned food for years afterwards.",
    "What finally put the can into ordinary kitchens was a mixture of war and machinery. During the American Civil War, which ended in 1865, factories in the United States had to produce far more cans than before, and soldiers went home with a taste for canned peaches and milk. Then, around 1900, came a new design whose ends were folded onto the body by machine. It could be turned out at great speed, and no lead was needed on the inside to keep it closed.",
    "Today the can has many rivals, among them the freezer, the plastic bag and fresh food flown in from another continent. It has one advantage, however, that none of them can match. Steel can be melted down and used again as often as we like without losing its quality, and in many European countries more than three quarters of steel packaging is collected for this purpose. The invention that began with a hungry army may turn out to be one of the greener objects in the cupboard.",
  ],
};
const TF = ["True", "False", "Not given"];
const LT = "Câu nói có đúng với bài không? True: bài nói đúng như vậy. False: bài nói ngược lại. Not given: bài không nói tới.";
const LG = "Hoàn thành ghi chú. Chỉ điền MỘT TỪ lấy nguyên trong bài (one word only).";
const NOTE = "Điền một chữ lấy trong bài.";

const meetings: Passage = {
  form: "bai-bao",
  title: "The trouble with meetings",
  body: [
    "A. Managers often describe meetings as the place where work gets decided. Employees tend to describe them as the place where work gets delayed. Both may be right. In a large office, people can easily spend a third of their week in meetings, either in a room or on a screen, and most will say that at least some of those hours are wasted. Yet when companies try to remove meetings altogether, problems soon appear. The more useful question is not whether to meet, but how.",
    "B. Size matters more than most organisers realise. Ruth Abara, who studies the behaviour of groups, filmed more than two hundred meetings in hospitals, banks and building firms. In groups of four or five, nearly everyone spoke. Once there were eight or more people in the room, three of them did most of the talking, and the others began to look at their phones. “Nobody decides to stay silent,” she says. “People simply assume that someone else will say it.” Her advice is blunt: invite those who must act on the decision, and send everyone else a short note afterwards.",
    "C. Length is another problem, and it is largely an accident of software. Most electronic calendars offer thirty or sixty minutes as the usual choice, so that is what people book. The discussion then grows to fill the time. One insurance company changed its calendars so that the usual meeting lasted twenty-five minutes. Nobody was told to hurry. Three months later the same decisions were being taken, staff had gained a few minutes in which to walk, think or fetch a coffee, and complaints about tiredness had fallen.",
    "D. The person who speaks first can shape everything that follows. In an experiment run by the psychologist Tomas Lindgren, groups were asked to choose between three plans for a new bus route. When the most senior person gave an opinion at the start, four groups out of five went on to choose that plan, even when it was clearly the weakest. When the same person spoke last, the groups chose the strongest plan far more often. Lindgren does not think that junior staff are afraid. “They are being polite,” he says, “and politeness is expensive.”",
    "E. Some firms have gone further and begun their meetings in silence. Everyone spends the first ten minutes reading the same two-page document and writing comments in the margin. Only then does the talking start. Visitors find it strange, but Mei-Lin Foster, who trains managers, argues that it is the fairest method she has seen. People who think slowly, who are new, or who are working in their second language get the same chance to prepare as the quickest talker in the room. The paper has a further advantage: a year later, it is possible to check what was actually agreed.",
    "F. None of this means that every meeting should be short, small and quiet. David Okoro, who spent twenty years running engineering projects, warns against treating conversation as a cost to be cut. After his own company cancelled its weekly team meeting, small mistakes began to travel further before anyone noticed them. “We saved an hour and lost a week,” he recalls. The meeting had looked like a waste because nothing was ever decided in it. What it did provide was trust: people who had chatted on Monday were more willing to admit on Thursday that something had gone wrong.",
    "G. What, then, makes a good meeting? The experts differ on the details, but on one point they agree. Before sending an invitation, the organiser should be able to finish a simple sentence: “By the end of this meeting, we will have…” If nothing comes to mind, an email will probably do. And if the sentence is easy to finish, it should be the first line that everybody reads.",
  ],
};
const HEADINGS = [
  "One test before you invite anyone", "Why the boss should wait", "Asking a better question", "The cost of travelling to meetings", "What a team loses without small talk",
  "A small change in a tool", "Reading comes before talking", "Teaching staff to speak in public", "How numbers keep people quiet",
];
const PEOPLE = ["Ruth Abara", "Tomas Lindgren", "Mei-Lin Foster", "David Okoro"];
const LH = "Chọn tiêu đề hợp với từng đoạn A–G. Có hai tiêu đề dư.";
const LP = "Ai có ý kiến này? Chọn tên người nói trong bài. (Họ là nhân vật đặt ra để luyện đọc.)";
const HEAD = "Nối tiêu đề với đoạn văn", WHO = "Nối ý kiến với người nói";

const lost: Passage = {
  form: "bai-bao",
  title: "In praise of getting lost",
  body: [
    "The small blue dot has changed the way we move. Ask for directions in a city today and you will probably be handed a phone rather than an explanation. Few people would want to give this up, and I am not one of them: I have followed the dot home through unfamiliar streets late at night and been grateful for it. But it is worth asking what we stopped doing when we started following it, because the answer is more interesting than simple longing for the past.",
    "Finding your way is not one skill but two. The first is following a route: turn left at the bank, then right at the school. The second depends on what psychologists call a mental map, a rough picture of how places lie in relation to each other, which allows us to invent a route we have never used. Satellite navigation does the first job so completely that we are rarely forced to do the second. Experiments suggest that this has a price. People who follow a phone through a new area afterwards draw poorer maps of it than those who were simply shown the way.",
    "Does this matter? One famous study suggests that the brain, at least, takes the question seriously. To drive one of London's black taxis, people must learn about 25,000 streets by heart, a task that usually takes three or four years. In 2000, a team led by Eleanor Maguire reported that a part of the brain linked with this kind of memory was different in these drivers. Its rear section was larger than in other people, and it was largest in those who had been driving longest. It is tempting to conclude that the rest of us, staring at our phones, are shrinking our brains. That is a step too far. The study looked at people who had practised an extraordinary amount. It tells us nothing about people who practise a little less than their parents did.",
    "A better argument, in my view, has nothing to do with the brain and everything to do with the city. A navigation app offers the fastest way from one point to another. It is not its job to mention that the street running beside it has a bakery, a view of the river or a hundred-year-old tree. When thousands of people accept the same advice, the busy streets become busier and the side streets are forgotten. A place that nobody walks through by accident slowly becomes a place that nobody knows. I suspect that many small shops have closed for this reason, though I admit that I cannot prove it.",
    "Those who design the apps have a reply, and it deserves to be heard. Older people, they point out, and those with poor sight or a poor sense of direction, now travel alone to places they would never have risked before. This is true, and it is the strongest point on their side. Freedom for some should not be taken away so that others can enjoy an adventure. Nor is getting lost always charming. It is easy to praise it if you have time, a safe neighbourhood and a warm coat.",
    "What I am suggesting is more modest: that we use the dot as we would use a calculator, gladly, but not for every sum. Look at the map before leaving rather than during the walk. Learn one new route each month. On the way home, when nothing depends on it, put the phone in a pocket and let a mistake happen. A school in my own town has begun to do this with its ten-year-olds, who are given a paper map, a partner and an hour. Their teacher tells me that they argue a great deal, take at least one wrong turning, and talk about it for weeks.",
    "That last detail is the one I keep returning to. Nobody tells stories about the journeys on which everything went to plan. To be lost, briefly and safely, is to look hard at where you are, because suddenly it matters. The dot is always at the centre of its own map. It might do us good, from time to time, not to be.",
  ],
};
const YN = ["Yes", "No", "Not given"];
const LY = "Câu này có khớp với ý kiến của người viết không? Yes: người viết nghĩ như vậy. No: người viết nghĩ ngược lại. Not given: không biết người viết nghĩ gì.";
const LM = "Chọn đáp án đúng trong bốn lựa chọn.";
const ENDS = [
  "showed the greatest difference in one part of the brain.", "prefer to stay on the main roads.", "is rarely worth telling anyone about.",
  "usually go the wrong way at least once.", "some streets are no longer noticed.", "refuse to look at a phone.",
];
const LE = "Chọn nửa sau hợp với từng câu. Có hai mục dư.";
const VIEW = "Hiểu ý người viết", END = "Ghép nửa sau của câu";

export const ieltsDoc: Lesson[] = [
  {
    ...base, id: "ielts1-ir1", level: "B2", topic: "doi-song", title: "IELTS Đề 1 · Đọc Bài 1", part: "ir1", passage: can,
    items: [
      match("Đối chiếu với bài đọc", "The French government offered the prize in order to help its soldiers.", TF[0], TF, "Đoạn 2: quân đội ở xa nhà, lính thua vì đói và bệnh nhiều hơn vì địch, nên chính phủ treo thưởng tìm cách giữ thức ăn.", { lead: LT }),
      match("Đối chiếu với bài đọc", "Appert understood why his method worked.", TF[1], TF, "Đoạn 2: “Appert could not say why”. Ông tưởng là nhờ hút hết không khí.", { lead: LT }),
      match("Đối chiếu với bài đọc", "Peter Durand ran a factory that produced cans.", TF[1], TF, "Đoạn 3: “Durand had no wish to make cans himself”, ông bán quyền cho hai kỹ sư.", { lead: LT }),
      match("Đối chiếu với bài đọc", "The British navy paid less for canned beef than for salted beef.", TF[2], TF, "Bài nói hải quân Anh mua thịt bò đóng hộp, nhưng không so giá với thịt muối.", { lead: LT }),
      match("Đối chiếu với bài đọc", "At first, most people could not afford canned food.", TF[0], TF, "Đoạn 1: “hardly anyone could afford what was inside”, đoạn 4 gọi đồ hộp là “a luxury”.", { lead: LT }),
      match("Đối chiếu với bài đọc", "The first can opener was designed by a soldier.", TF[2], TF, "Bài chỉ nói dụng cụ mở hộp ra đời vào những năm 1850, không nói ai nghĩ ra.", { lead: LT }),
      match("Đối chiếu với bài đọc", "Many of the cans opened in 1852 were bad because they had not been heated enough.", TF[0], TF, "Đoạn 6: hộp quá to, “had not heated them for long enough, so the middle never became hot”.", { lead: LT }),
      write("Tìm chi tiết trong bài", NOTE, "Appert kept food in containers made of ___", ["glass"], "Đoạn 2: “thick glass jars”.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "He closed them with cork and ___", ["wax"], "Đoạn 2: “closed them tightly with cork and wax”.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "The iron containers in London were covered with a layer of ___", ["tin"], "Đoạn 3: “iron covered with a thin layer of tin”.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "Early users opened a can with a hammer and ___", ["chisel"], "Đoạn 5: “cut round the top with a hammer and chisel”. Chisel là cái đục.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "After the American Civil War, soldiers still liked canned milk and ___", ["peaches"], "Đoạn 7: “a taste for canned peaches and milk”.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "Unlike its rivals, ___ can be used again and again without losing quality", ["steel"], "Đoạn 8: “Steel can be melted down and used again as often as we like without losing its quality”.", { lead: LG }),
    ],
  },
  {
    ...base, id: "ielts1-ir2", level: "B2", topic: "cong-viec", title: "IELTS Đề 1 · Đọc Bài 2", part: "ir2", passage: meetings,
    items: [
      match(HEAD, "Section A: ___", HEADINGS[2], HEADINGS, "Câu cuối đoạn A: điều nên hỏi không phải có họp hay không, mà là họp thế nào.", { lead: LH }),
      match(HEAD, "Section B: ___", HEADINGS[8], HEADINGS, "Đoạn B: từ tám người trở lên thì chỉ ba người nói, những người khác im lặng. “Numbers” ở đây là số người.", { lead: LH }),
      match(HEAD, "Section C: ___", HEADINGS[5], HEADINGS, "Đoạn C: chỉ đổi thời lượng sẵn trong lịch điện tử mà cuộc họp gọn lại.", { lead: LH }),
      match(HEAD, "Section D: ___", HEADINGS[1], HEADINGS, "Đoạn D: người chức cao nói trước thì cả nhóm theo, nói sau thì nhóm chọn đúng hơn.", { lead: LH }),
      match(HEAD, "Section E: ___", HEADINGS[6], HEADINGS, "Đoạn E: mười phút đầu im lặng đọc tài liệu, “Only then does the talking start”.", { lead: LH }),
      match(HEAD, "Section F: ___", HEADINGS[4], HEADINGS, "Đoạn F: bỏ buổi họp tuần thì mất lòng tin, vì người từng trò chuyện mới dám nhận lỗi.", { lead: LH }),
      match(HEAD, "Section G: ___", HEADINGS[0], HEADINGS, "Đoạn G: trước khi mời, thử nói hết câu “By the end of this meeting, we will have…”.", { lead: LH }),
      match(WHO, "A friendly talk can make people more honest about their mistakes later.", PEOPLE[3], PEOPLE, "Okoro, đoạn F: ai đã trò chuyện hôm thứ Hai thì thứ Năm dễ thừa nhận có chuyện sai.", { lead: LP }),
      match(WHO, "People keep quiet because they expect others to make the point.", PEOPLE[0], PEOPLE, "Abara, đoạn B: “People simply assume that someone else will say it.”", { lead: LP }),
      match(WHO, "One method helps staff who are not using their first language.", PEOPLE[2], PEOPLE, "Foster, đoạn E: người làm việc bằng ngôn ngữ thứ hai có cùng cơ hội chuẩn bị.", { lead: LP }),
      match(WHO, "Good manners can lead a group to a poor decision.", PEOPLE[1], PEOPLE, "Lindgren, đoạn D: “They are being polite,” rồi “politeness is expensive.” Good manners là phép lịch sự.", { lead: LP }),
      write("Tìm chi tiết trong bài", NOTE, "An insurance company changed the usual length of a meeting in its ___", ["calendars"], "Đoạn C: “One insurance company changed its calendars”. Số nhiều nên có s.", { lead: LG }),
      write("Tìm chi tiết trong bài", NOTE, "Before inviting people, an organiser should be able to complete a simple ___", ["sentence"], "Đoạn G: “the organiser should be able to finish a simple sentence”.", { lead: LG }),
    ],
  },
  {
    ...base, id: "ielts1-ir3", level: "C1", topic: "cong-nghe", title: "IELTS Đề 1 · Đọc Bài 3", part: "ir3", passage: lost,
    items: [
      match(VIEW, "It would be better if people stopped using navigation apps completely.", YN[1], YN, "Đoạn 1: người viết không muốn bỏ, còn thấy biết ơn. Đoạn 6: dùng “gladly, but not for every sum”.", { lead: LY }),
      match(VIEW, "Research on taxi drivers shows that phones are making our brains smaller.", YN[1], YN, "Đoạn 3: kết luận như vậy là “a step too far”.", { lead: LY }),
      match(VIEW, "Paper maps contain fewer mistakes than maps on a phone.", YN[2], YN, "Người viết nhắc tới bản đồ giấy nhưng không so loại nào đúng hơn.", { lead: LY }),
      match(VIEW, "Navigation apps have given some people more freedom.", YN[0], YN, "Đoạn 5: người già, người mắt kém nay tự đi được, và người viết nói “This is true”.", { lead: LY }),
      match(VIEW, "Being lost can be unpleasant for some people.", YN[0], YN, "Đoạn 5: “Nor is getting lost always charming”, chỉ dễ khen khi có thời gian, nơi an toàn và áo ấm.", { lead: LY }),
      choice("Hiểu mục đích", { ask: "What does the writer do in the first paragraph?" },
        ["accept that the technology is useful before questioning it", "complain that strangers no longer help each other", "describe a frightening walk through a city", "explain how a phone finds its position"],
        "Người viết nhận là mình cũng biết ơn chấm xanh, rồi mới hỏi “what we stopped doing when we started following it”.", { lead: LM }),
      choice("Tìm chi tiết trong bài", { ask: "According to the second paragraph, what does a mental map allow a person to do?" },
        ["work out a way they have not tried before", "remember the name of every street", "walk faster than other people", "follow instructions more exactly"],
        "Đoạn 2: “allows us to invent a route we have never used”.", { lead: LM }),
      choice("Hiểu lập luận", { ask: "What does the writer say about the study of taxi drivers?" },
        ["It does not tell us about ordinary phone users.", "It was carried out on too few drivers.", "It was later repeated in several other cities.", "Its results surprised the people who ran it."],
        "Đoạn 3: nghiên cứu về người luyện tập phi thường, “tells us nothing about people who practise a little less”.", { lead: LM }),
      choice("Hiểu suy đoán của người viết", { ask: "What does the writer suspect about small shops?" },
        ["Some closed because fewer people passed them by chance.", "They sell better goods than shops on busy streets.", "They pay to appear in navigation apps.", "They have moved closer to the main roads."],
        "Đoạn 4: đường nhỏ bị quên, không ai tình cờ đi ngang, và “many small shops have closed for this reason”.", { lead: LM }),
      choice("Tìm lời khuyên", { ask: "Which of these does the writer recommend?" },
        ["studying the map before setting out", "carrying a paper map at all times", "choosing the longest way home", "always walking with a partner"],
        "Đoạn 6: “Look at the map before leaving rather than during the walk.” Bản đồ giấy và bạn đi cùng là chuyện của các em học sinh.", { lead: LM }),
      match(END, "When thousands of people follow the same directions, ___", ENDS[4], ENDS, "Đoạn 4: “the side streets are forgotten”, đường nhỏ không còn ai để ý.", { lead: LE }),
      match(END, "Drivers who had worked for the longest time ___", ENDS[0], ENDS, "Đoạn 3: phần não đó “was largest in those who had been driving longest”.", { lead: LE }),
      match(END, "The schoolchildren in the writer's town ___", ENDS[3], ENDS, "Đoạn 6: các em “take at least one wrong turning”.", { lead: LE }),
      match(END, "A journey on which everything goes well ___", ENDS[2], ENDS, "Đoạn 7: “Nobody tells stories about the journeys on which everything went to plan.”", { lead: LE }),
    ],
  },
];
