import type { Lesson } from "../types.ts";
import { p1, p2, questions, unit } from "./khuon.ts";

const S = "de-4";

export const de4Nghe: Lesson[] = [
  unit(S, "p1", 1, "A2", "du-lich", [
    p1("va-li-cu", "M", ["Some suitcases have been piled up.", "Some suitcases are being opened.", "A bag is being carried up some stairs.", "Clothes are hanging in a closet."],
      "Nhiều va li xếp chồng, đều đóng kín: “have been piled up”. Không có ai trong ảnh nên không có việc gì đang được làm."),
    p1("xe-vang", "BW", ["A van is parked on the street.", "A van is being painted yellow.", "Passengers are getting off a bus.", "A driver is changing a wheel."],
      "Chiếc xe màu vàng đỗ bên đường, cửa hông mở: “is parked on the street”. “Being painted” là đang được sơn, trong ảnh không ai sơn."),
    p1("thang-cuon-ga", "BM", ["There is nobody on the escalator.", "Travelers are running up the stairs.", "A ceiling is being cleaned.", "Some luggage has been left on the floor."],
      "Thang cuốn dài vắng tanh: “nobody on the escalator”. Không thấy người, cũng không thấy hành lý."),
    p1("tren-tau", "W", ["Some passengers are standing by the windows.", "Some passengers are sleeping in their seats.", "A conductor is checking tickets.", "A train is entering a tunnel."],
      "Vài người đứng cạnh cửa kính, chỉ thấy bóng: “standing by the windows”. Không ai ngồi hay ngủ."),
    p1("cau-go", "M", ["A wooden walkway leads to the water.", "Some boats are tied to a dock.", "People are fishing from a bridge.", "A fence is being put up."],
      "Lối đi lát gỗ chạy thẳng ra biển: “leads to the water”. Lan can đã có sẵn, không ai đang dựng."),
    p1("nguoi-leo-nui", "BW", ["A hiker is standing outdoors.", "A hiker is putting up a tent.", "Some hikers are crossing a river.", "A man is taking off his backpack."],
      "Một người đeo ba lô đứng ngoài trời, trước mặt là núi: “standing outdoors”. Ba lô vẫn trên lưng, không có lều hay sông."),
  ]),

  unit(S, "p2", 1, "A2", "cong-viec", [
    p2("câu hỏi When", ["BM", "When does your new job start?"], "W", ["On the first of March.", "It's a good start.", "At a shipping company."],
      "“When” hỏi ngày: mồng một tháng Ba. “At a shipping company” trả lời cho “Where”."),
    p2("câu hỏi Where", ["W", "Where should I sign for the package?"], "M", ["Right here on the screen.", "From my sister in Peru.", "It's a large sign."],
      "Hỏi ký chỗ nào: ngay trên màn hình này. Trong “a large sign”, “sign” là tấm biển."),
    p2("câu hỏi Who", ["M", "Who's in charge of hiring?"], "BW", ["That would be Ms. Pereira.", "Two new drivers.", "It's free of charge."],
      "“In charge of” là phụ trách. “Free of charge” nghĩa là miễn phí, bẫy vì cùng chữ “charge”."),
    p2("câu hỏi How many", ["BW", "How many people applied for the position?"], "M", ["More than sixty.", "By the end of April.", "He's in a good position."],
      "“How many people” hỏi số người nộp đơn: hơn sáu mươi. “By the end of April” trả lời cho “When”."),
    p2("câu hỏi có không", ["M", "Do you have your passport with you?"], "W", ["It's in my jacket pocket.", "The port is very busy.", "I passed the exam."],
      "Trả lời gián tiếp: hộ chiếu trong túi áo, tức là có mang. “Port” và “passed” chỉ gần âm."),
    p2("câu hỏi What", ["W", "What's inside this box?"], "BM", ["Some spare parts for the truck.", "On the left side.", "Let's go outside."],
      "Hỏi bên trong có gì: phụ tùng xe tải. “Outside” chỉ ngược nghĩa với “inside”."),
    p2("câu hỏi Why", ["BM", "Why was the bus so late?"], "BW", ["There was an accident on the highway.", "Later this evening.", "Because I like to walk."],
      "Hỏi lý do xe trễ: có tai nạn trên đường cao tốc. “Because I like to walk” có “because” nhưng lạc đề."),
    p2("lời đề nghị", ["W", "Would you like a window seat or an aisle seat?"], "M", ["A window seat, please.", "Yes, I would.", "Thirty-two seats in total."],
      "Câu hỏi chọn một trong hai nên không đáp “Yes” được. Người nam chọn ghế cạnh cửa sổ."),
    p2("câu hỏi How", ["BW", "How do you get to work?"], "BM", ["I share a ride with a neighbor.", "I got it for my birthday.", "It works very well."],
      "Hỏi đi làm bằng cách nào: đi chung xe với hàng xóm. “It works” là máy chạy tốt, nghĩa khác."),
  ]),
  unit(S, "p2", 2, "B1", "cong-viec", [
    p2("câu kể", ["W", "I haven't heard back about my interview yet."], "BM", ["They usually take a week or two.", "I can hear you clearly.", "The view is nice from the back."],
      "Người nữ sốt ruột vì chưa có tin, người nam trấn an: thường mất một hai tuần. “View” gần âm với “interview”."),
    p2("câu hỏi đuôi", ["BM", "The warehouse is open on Saturdays, isn't it?"], "W", ["Only in December.", "I wear it on weekends.", "It opened a new account."],
      "Hỏi xác nhận kho có mở thứ Bảy không: chỉ tháng Mười Hai. “Wear” gần âm với “warehouse”."),
    p2("câu hỏi phủ định", ["M", "Shouldn't we call the customer before we drive there?"], "BW", ["I've already left her a message.", "The custom started long ago.", "It's a four-hour drive."],
      "Cô đã nhắn cho khách rồi, tức là đã báo trước. “Custom” (phong tục) gần âm với “customer”."),
    p2("câu hỏi lựa chọn", ["BW", "Are you traveling alone or with a group?"], "M", ["My brother's coming along.", "It's a long road.", "Yes, I love traveling."],
      "Hỏi đi một mình hay theo nhóm: có anh trai đi cùng. “A long” nghe giống “alone”."),
    p2("lời gợi ý", ["M", "How about offering her the job today?"], "W", ["Let's talk to her former boss first.", "She did a great job.", "It's about ten dollars."],
      "“How about…?” là gợi ý. Người nữ muốn hỏi sếp cũ của ứng viên trước đã, tức là chưa vội."),
    p2("trả lời gián tiếp", ["BM", "How soon can we expect the furniture?"], "BW", ["The driver said he'd call this morning.", "Four chairs and a table.", "It's very comfortable."],
      "Chưa biết giờ chính xác, tài xế sẽ gọi sáng nay. Hai câu kia nói về món đồ."),
    p2("lời đề nghị", ["W", "Could you cover my shift on Friday?"], "BM", ["I'm afraid I'll be out of town.", "It's under the cover.", "He's a shift manager."],
      "Nhờ làm thay ca thứ Sáu, người nam từ chối vì đi xa. “Cover” còn nghĩa là tấm phủ."),
    p2("câu hỏi Which", ["BW", "Which gate does our flight leave from?"], "M", ["It hasn't been announced yet.", "He left an hour ago.", "The garden gate is open."],
      "Chưa có thông báo cửa nào. “Garden gate” là cổng vườn, dùng nghĩa khác của “gate”."),
    p2("câu hỏi có không", ["M", "Has anyone shown the new guard around the building?"], "W", ["Priya's doing that now.", "It's a round building.", "The show was fantastic."],
      "“Show somebody around” là dẫn đi xem một vòng. Priya đang làm việc đó. “A round” là hình tròn."),
  ]),
  unit(S, "p2", 3, "B2", "cong-viec", [
    p2("câu kể", ["BW", "This package was supposed to go to Building C."], "M", ["I'll walk it over there.", "It's a tall building.", "I suppose so."],
      "Gói hàng giao nhầm tòa nhà, người nam nhận mang qua đó. “I suppose so” chỉ lặp chữ “supposed”."),
    p2("trả lời gián tiếp", ["W", "Did the candidate from Dublin accept our offer?"], "BM", ["She asked for a few more days.", "It's a special offer.", "Except on Mondays."],
      "Cô ấy xin thêm vài ngày, tức là chưa trả lời. “Except” gần âm với “accept”."),
    p2("câu hỏi How", ["M", "How come the trucks are still in the yard?"], "BW", ["The roads are covered with ice.", "They came from Texas.", "Three yards of cloth."],
      "“How come” nghĩa là tại sao. Đường đóng băng nên xe chưa đi được. Trong “three yards of cloth”, “yard” là đơn vị đo."),
    p2("câu hỏi đuôi", ["BW", "You didn't pay for the extra baggage yourself, did you?"], "BM", ["I kept the receipt, so it's fine.", "It weighs twenty kilos.", "I made it myself."],
      "Ông có trả nhưng giữ hóa đơn để công ty hoàn lại, nên không sao. Hai câu kia không trả lời chuyện tiền."),
    p2("lời mời", ["BM", "Would you be willing to train the new receptionist?"], "W", ["As long as someone answers my phone.", "The train was full.", "Yes, I received it."],
      "Cô nhận lời với điều kiện có người trực điện thoại thay. Trong “the train was full”, “train” là tàu hỏa."),
    p2("câu hỏi có không", ["M", "Is it too late to change my hotel?"], "BW", ["You have until midnight.", "I don't have any change.", "At eight in the morning."],
      "Còn đổi được tới nửa đêm, tức là chưa muộn. Trong “I don't have any change”, “change” là tiền lẻ."),
    p2("câu kể", ["W", "I can't believe how quickly the new team learned everything."], "M", ["They had a patient teacher.", "It's quicker by subway.", "He never learned to drive."],
      "Người nam đáp lại lời khen: vì họ có người dạy kiên nhẫn. “Learned to drive” chỉ lặp chữ “learned”."),
  ]),

  unit(S, "p3", 1, "A2", "du-lich", questions([
    ["Nơi nói chuyện", "Where most likely are the speakers?", ["At an airport", "At a post office", "At a clothing store", "At a bus station"], "“Put your bag on the scale”, “your flight”: quầy làm thủ tục ở sân bay."],
    ["Vấn đề", "What is the problem with the man's bag?", ["It is too heavy", "It is open", "It is too old", "It has no name on it"], "“It's three kilos over the limit”: quá ba ký."],
    ["Việc sắp làm", "What will the man do?", ["Put on a coat", "Buy another bag", "Leave some shoes behind", "Pay a fee"], "“I'll wear my winter coat, then”: lấy áo khoác ra mặc cho nhẹ va li."],
  ], { audio: [
    ["W", "Good morning. Please put your bag on the scale. Hmm, it's three kilos over the limit."], ["M", "Oh. How much do I have to pay?"],
    ["W", "It's sixty dollars. Or you can take something out and carry it with you."], ["M", "I'll wear my winter coat, then. It weighs a lot. I'll be hot, but I'll save sixty dollars."],
  ] })),
  unit(S, "p3", 2, "A2", "doi-song", questions([
    ["Vai người nói", "Who most likely is the man?", ["A delivery person", "A neighbor's son", "A repairman", "A postcard seller"], "Ông mang gói hàng tới tận cửa và xin chữ ký: người giao hàng."],
    ["Chi tiết", "Who is the package for?", ["The woman's neighbor", "The woman's husband", "The woman", "The man's boss"], "“It's for Mr. Ito in apartment six”: gói của hàng xóm."],
    ["Chi tiết", "What will the woman do?", ["Keep the package", "Open the package", "Call the post office", "Go to apartment six"], "“I'll give it to him tonight”: nhận giữ giùm rồi tối đưa."],
  ], { audio: [
    ["BM", "Hello. Sorry to bother you. I have a package, but nobody is answering the door. It's for Mr. Ito in apartment six."], ["BW", "He works until seven. Would you like me to take it?"],
    ["BM", "That would be great. Could you just write your name here?"], ["BW", "Sure. I'll give it to him tonight. We always have tea on Wednesdays."],
  ] })),
  unit(S, "p3", 3, "B1", "cong-viec", questions([
    ["Mục đích gọi", "Why is the woman calling?", ["To invite the man to an interview", "To sell the man a car", "To ask about an order", "To change a delivery address"], "“We'd like to meet you”: mời tới phỏng vấn."],
    ["Chi tiết", "What did the woman like about the man's application?", ["His answer to a question", "His photograph", "His university", "His experience abroad"], "Bà nhớ câu trả lời của ông về một ngày làm việc tồi tệ: “your answer about your worst day at work”."],
    ["Chi tiết", "What should the man bring?", ["His driver's license", "A letter from his boss", "A pair of boots", "A laptop"], "“Please bring your driver's license.”"],
  ], { audio: [
    ["W", "Hello, is this Daniel Kruger? I'm calling from Swift Lane Deliveries. We read your application, and we'd like to meet you."], ["M", "Really? That's wonderful news."],
    ["W", "I must say, your answer about your worst day at work made the whole office laugh."], ["M", "Oh, the story about the wedding cake. It wasn't funny that day."],
    ["W", "Can you come on Monday at ten? And please bring your driver's license."], ["M", "I'll be there."],
  ] })),
  unit(S, "p3", 4, "B1", "cong-viec", questions([
    ["Ý chính", "What are the speakers talking about?", ["A new worker's first week", "A lost document", "A vacation plan", "A company dinner"], "Người nam hỏi thăm tuần đầu đi làm của người nữ."],
    ["Vấn đề", "What does the woman find difficult?", ["Remembering names", "Using the computer", "Getting up early", "Finding a parking space"], "“I've met about forty people, and I can only remember three names.”"],
    ["Chi tiết", "What does the man offer to give the woman?", ["A page with photos of the staff", "A longer lunch break", "A new telephone", "A map of the building"], "“There's a page with everyone's photo. I'll send it to you.”"],
  ], { audio: [
    ["BM", "So, Hannah, how was your first week with us?"], ["W", "Good, I think. The work is interesting, and everyone is kind. But I've met about forty people, and I can only remember three names."],
    ["BM", "Is mine one of them?"], ["W", "Of course. You're Mr., um, Collins?"],
    ["BM", "Close. It's Cooper. Don't worry, it happens to everybody. There's a page with everyone's photo. I'll send it to you."], ["W", "Thank you, Mr. Cooper. I'll study it this weekend."],
  ] })),
  unit(S, "p3", 5, "B1", "mua-sam", questions([
    ["Vấn đề", "What is the man's problem?", ["He received the wrong item", "He never got his order", "He was charged twice", "He lost his receipt"], "“I ordered a green lamp, and I got a box of dog food”: nhận nhầm hàng."],
    ["Chi tiết", "What does the woman say probably happened?", ["Two labels were switched", "The driver was new", "The lamp was sold out", "The address was wrong"], "“Two labels must have been switched”: dán lộn hai nhãn."],
    ["Hàm ý", "Why does the man say, “I have a cat”?", ["To explain that he cannot use the item", "To ask for a different color", "To say why he is late", "To describe his apartment"], "Bà bảo ông cứ giữ thức ăn chó. Ông nuôi mèo nên có giữ cũng không dùng được."],
  ], { audio: [
    ["M", "Hi, I'm calling about my order. I ordered a green lamp, and I got a box of dog food."], ["BW", "Oh no, I'm so sorry. Two labels must have been switched in our warehouse. Somewhere, a dog is looking at your lamp."],
    ["M", "Ha! Well, what should I do with the box?"], ["BW", "You don't need to send it back. You can keep it."],
    ["M", "That's kind, but I have a cat."], ["BW", "Then perhaps a neighbor would like it. Your lamp will go out today, with our apologies."],
  ] })),
  unit(S, "p3", 6, "B1", "du-lich", questions([
    ["Chi tiết", "What are the speakers waiting for?", ["A ferry", "A taxi", "A train", "A guide"], "“The boat should have been here at nine”, “the next ferry”: chờ phà."],
    ["Chi tiết", "Why is there a delay?", ["The sea is rough", "The captain is ill", "A ticket machine is broken", "There are too many passengers"], "“The waves are too high”: sóng lớn."],
    ["Việc sắp làm", "What will the speakers probably do next?", ["Have breakfast", "Go back to the hotel", "Rent a car", "Take some photos"], "Người nữ rủ ghé quán trên đồi ăn trứng, người nam đáp “Lead the way”."],
  ], { audio: [
    ["BW", "It's nine twenty. The boat should have been here at nine."], ["BM", "I asked the man at the ticket window. The waves are too high, so the next ferry won't leave before eleven."],
    ["BW", "Eleven? I'm hungry already. We left the hotel before the kitchen opened."], ["BM", "Same here."],
    ["BW", "I saw a little café up on the hill. The sign says that they do eggs all day."], ["BM", "Lead the way."],
  ] })),
  unit(S, "p3", 7, "B1", "cong-viec", questions([
    ["Nơi làm việc", "What kind of company do the speakers work for?", ["A moving company", "A paint company", "A travel agency", "A piano school"], "Họ chuyển nhà cho khách, khiêng đàn xuống cầu thang: công ty chuyển nhà."],
    ["Vấn đề", "What makes the job difficult?", ["The stairs are narrow", "The customer is not home", "The truck is too small", "It is raining"], "“The stairs are so narrow”: cầu thang hẹp."],
    ["Chi tiết", "What does the woman suggest?", ["Using the balcony", "Coming back tomorrow", "Taking the piano apart", "Asking for more money"], "“The balcony door is wide… We could bring the crane.”"],
  ], { audio: [
    ["M", "I've just looked at the apartment. We've got a problem. There's a piano, and the stairs are so narrow that I could hardly turn around."], ["W", "Which floor is it?"],
    ["M", "The third. No elevator, of course."], ["W", "Is there a balcony? The balcony door is wide in most of those old buildings. We could bring the crane."],
    ["M", "Yes, there is, right above the street. That's a much better idea than hurting our backs."], ["W", "Then I'll call the city. We need permission to block the road for an hour."],
  ] })),
  unit(S, "p3", 8, "B1", "suc-khoe", questions([
    ["Ý chính", "What does the woman want to do?", ["Work fewer hours", "Change departments", "Move to another city", "Take a course"], "“I'd like to work four days a week”: xin làm bớt giờ."],
    ["Chi tiết", "Why does the woman make the request?", ["Her father needs care", "She is studying", "She has a new baby", "She feels tired"], "“My father broke his hip, and I need to look after him.”"],
    ["Chi tiết", "What does the man ask the woman to do?", ["Write down her tasks", "Wait until next year", "Find a new worker", "Bring a doctor's note"], "“Could you make a list of what you do on Wednesdays?”"],
  ], { audio: [
    ["W", "Mr. Tanaka, thank you for making time. I'd like to work four days a week for a while, if that's possible."], ["BM", "I see. Is everything all right?"],
    ["W", "My father broke his hip, and I need to look after him. My sister can do most days, but not Wednesdays."], ["BM", "I'm sorry to hear that. Of course we'll find a way. Could you make a list of what you do on Wednesdays? Then I can share it among the team."],
    ["W", "I'll have it on your desk this afternoon. Thank you so much."],
  ] })),
  unit(S, "p3", 9, "B2", "cong-viec", questions([
    ["Ý chính", "What are the speakers deciding?", ["Who to hire", "Where to advertise", "How much to pay", "When to meet"], "Ba người bàn chọn ứng viên nào trong hai người: cô Bell hay ông Ruiz."],
    ["Chi tiết", "What does the second woman say about Mr. Ruiz?", ["He asked good questions", "He arrived late", "He wants more money", "He has little experience"], "“Mr. Ruiz was the only one who asked us good questions.”"],
    ["Chi tiết", "What will the speakers do next?", ["Invite both people for a day of work", "Call a former employer", "Write a new advertisement", "Offer the job to Ms. Bell"], "“Let's invite them both to work with us for one day, and pay them for it.”"],
  ], { audio: [
    ["M", "So, it's between Ms. Bell and Mr. Ruiz. On paper, Ms. Bell is stronger. She has twelve years of experience."], ["W", "I agree. And she can start immediately."],
    ["BW", "True, but Mr. Ruiz was the only one who asked us good questions. He wanted to know why the last person left."], ["M", "That surprised me, too. In a good way."],
    ["W", "An interview only shows how people talk. Let's invite them both to work with us for one day, and pay them for it."], ["BW", "I like that. Then our team can have a say as well."],
  ] })),
  unit(S, "p3", 10, "B2", "cong-nghe", questions([
    ["Ý chính", "What is the conversation about?", ["Planning delivery routes", "Buying new trucks", "Repairing a computer", "Hiring drivers"], "Phần mềm mới xếp đường đi cho xe giao hàng."],
    ["Vấn đề", "What is wrong with the new program?", ["It does not know about the school", "It is slower than the old one", "It uses too much fuel", "It cannot be used on phones"], "“It sends everyone past the school at eight”: phần mềm không biết giờ đó đường trước trường kẹt cứng."],
    ["Chi tiết", "What does the woman propose?", ["Asking the drivers for their advice", "Returning to paper maps", "Starting work earlier", "Closing one office"], "“Why don't we sit down with the drivers for an hour and let them correct it?”"],
  ], { audio: [
    ["BW", "How's the new route program? It was supposed to save us two hours a day."], ["M", "On paper, it does. But the drivers hate it. It sends everyone past the school at eight in the morning."],
    ["BW", "And the street is full of parents' cars at that time."], ["M", "Exactly. Old Bernard has been driving here for thirty years. He ignored the screen, and he was the first one back."],
    ["BW", "Then Bernard knows something that the computer doesn't. Why don't we sit down with the drivers for an hour and let them correct it?"], ["M", "They'd love that. I'll bring the coffee."],
  ] })),
  unit(S, "p3", 11, "B2", "du-lich", questions([
    ["Vai người nói", "Who most likely is the woman?", ["A travel agent", "A photographer", "A pilot", "A language teacher"], "Bà gợi ý chuyến đi, nói giá vé và chỗ ở: nhân viên công ty du lịch."],
    ["Chi tiết", "What does the man NOT want on his trip?", ["Crowds", "Cold weather", "Long walks", "Spicy food"], "“I don't want to stand in line with a thousand other people”: ông ngại chỗ đông."],
    ["Chi tiết", "Why does the woman recommend October?", ["The summer visitors have left", "The hotels are newer", "There is a music festival", "The days are longer"], "“In October, the visitors are gone, but the sea is still warm.”"],
  ], { audio: [
    ["M", "My wife and I have been married for twenty-five years, and I'd like to surprise her with a trip. But I don't want to stand in line with a thousand other people."], ["W", "Congratulations! How do you feel about islands?"],
    ["M", "We love them. But aren't they full of tourists?"], ["W", "In August, yes. In October, the visitors are gone, but the sea is still warm. I know a small hotel on Vis with six rooms, and the owner cooks."],
    ["M", "That sounds perfect. The only problem is keeping it a secret. She reads all my e-mail."], ["W", "Then I'll send everything to your office."],
  ] })),
  unit(S, "p3", 12, "B2", "cong-viec", questions([
    ["Vấn đề", "What problem does the woman describe?", ["Good workers are leaving", "Costs are too high", "Customers are unhappy", "A machine is broken"], "“We've lost five good people since January”: người giỏi nghỉ việc."],
    ["Chi tiết", "What reason do most people give for leaving?", ["They do not know their schedule early enough", "They live too far away", "They want higher pay", "They dislike the uniform"], "“They only find out on Friday when they're working the next week.”"],
    ["Chi tiết", "What will the man do?", ["Plan the schedule a month ahead", "Raise everyone's pay", "Speak to a newspaper", "Work on Fridays himself"], "“Starting next month, I'll post it four weeks ahead.”"],
  ], { audio: [
    ["W", "Do you have a moment? We've lost five good people since January. I spoke to each of them on their last day."], ["BM", "Let me guess. The pay?"],
    ["W", "Only one mentioned that. The others said the same thing. They only find out on Friday when they're working the next week. They can't plan anything, not even a visit to the dentist."], ["BM", "But I write the schedule that way because I wait for the orders."],
    ["W", "How much does it really change, though?"], ["BM", "Honestly? Hardly at all. All right. Starting next month, I'll post it four weeks ahead."],
  ] })),
  unit(S, "p3", 13, "B2", "mua-sam", questions([
    ["Nơi nói chuyện", "What kind of store does the man most likely work in?", ["A luggage store", "A bookstore", "A toy store", "A jewelry store"], "Hai người nói về va li, bánh xe và khóa: cửa hàng va li."],
    ["Chi tiết", "What does the woman do for a living?", ["She sells medical equipment", "She works on a ship", "She repairs roads", "She designs bags"], "“I sell medical equipment, so I'm on the road two hundred days a year.”"],
    ["Hàm ý", "What does the man imply when he says, “My own is eleven years old”?", ["The product lasts a long time", "He needs a new suitcase", "The store has been open for years", "He does not travel often"], "Bà hỏi hàng đắt hơn có bền không. Cái của ông dùng mười một năm vẫn tốt, tức là rất bền."],
  ], { audio: [
    ["BW", "Hi. I need a suitcase that won't fall apart. I sell medical equipment, so I'm on the road two hundred days a year."], ["M", "Then forget the cheap ones over there. The wheels are always the first thing to go."],
    ["BW", "I know. I've dragged three of them through airports like a dead animal."], ["M", "This one has metal wheels, and you can change them yourself with a coin."],
    ["BW", "It's twice the price, though. Will it really last?"], ["M", "My own is eleven years old."],
    ["BW", "All right, you've convinced me. Do you have it in red? Then I'll always find it."],
  ] })),

  unit(S, "p4", 1, "A2", "du-lich", questions([
    ["Nơi thông báo", "Where is the announcement being made?", ["At a train station", "On a ship", "At a school", "In a museum"], "“The 10:15 train”, “platform four”: nhà ga."],
    ["Chi tiết", "What has changed?", ["The platform", "The price", "The date", "The destination"], "“It will leave from platform four, not platform two.”"],
    ["Chi tiết", "What can passengers with small children do?", ["Get on first", "Travel for free", "Wait in a special room", "Buy a snack"], "“Passengers with small children may get on first.”"],
  ], { audio: [["W", "Attention, please. This is an announcement for passengers on the 10:15 train to Brighton. Today, it will leave from platform four, not platform two. I repeat, platform four. The elevator is next to the flower shop. Passengers with small children may get on first. The train has eight cars, and there is plenty of space at the front. We wish you a pleasant journey."]] })),
  unit(S, "p4", 2, "A2", "doi-song", questions([
    ["Mục đích gọi", "Why is the speaker calling?", ["To arrange a delivery", "To sell a sofa", "To ask for directions", "To say thank you"], "Người giao ghế sofa gọi để hẹn giờ."],
    ["Chi tiết", "When will the speaker arrive?", ["Between two and four", "At noon", "Before eight", "After six"], "“We'll be at your house between two and four.”"],
    ["Chi tiết", "What does the speaker ask Mrs. Olsen to do?", ["Keep the dog in another room", "Move her car", "Measure the door", "Pay in cash"], "“Please keep your dog in another room.”"],
  ], { audio: [["BM", "Hello, Mrs. Olsen. This is Greg from Home and Hall. We have your new sofa on the truck, and we'll be at your house between two and four this afternoon. There will be two of us, and we'll take the old sofa away, too. One small thing. Last time, your dog was very happy to see us. Please keep your dog in another room while we carry the sofa in. See you this afternoon."]] })),
  unit(S, "p4", 3, "B1", "cong-viec", questions([
    ["Người nghe", "Who is the talk for?", ["New employees", "Job candidates", "Retired workers", "Truck owners"], "“Welcome to your first day at Marlin Foods”: nhân viên mới."],
    ["Chi tiết", "What will the listeners do this morning?", ["Visit every department", "Take a test", "Drive a truck", "Meet the president"], "“This morning, you'll visit every department.”"],
    ["Chi tiết", "Who should the listeners ask if they have a question?", ["The person wearing a yellow badge", "The guard at the gate", "The speaker's assistant", "Their classmates"], "“Look for someone with a yellow badge.”"],
  ], { audio: [["BW", "Good morning, and welcome to your first day at Marlin Foods. My name is Ruth, and I've been here for nineteen years, so yes, people do stay. This morning, you'll visit every department, from the kitchens to the trucks. After lunch, you'll get your uniform and your locker. You'll hear a lot of new things today, and you'll forget most of them. That's normal. If you have a question this week, look for someone with a yellow badge. It means that they've promised never to say, “You should know that by now.”"]] })),
  unit(S, "p4", 4, "B1", "du-lich", questions([
    ["Người nói", "Who most likely is the speaker?", ["A mountain guide", "A bus driver", "A weather reporter", "A store clerk"], "Người nói dẫn đoàn leo núi, dặn giờ quay về và đi sát nhau."],
    ["Chi tiết", "Why must the group turn around at one o'clock?", ["A storm is expected", "The path closes", "Lunch is served at two", "The bus is waiting"], "“There's a storm coming in the afternoon.”"],
    ["Chi tiết", "What does the speaker give each listener?", ["A whistle", "A map", "A sandwich", "A raincoat"], "“Each of you gets a whistle.”"],
  ], { audio: [["M", "Good morning, everyone. Before we start walking, listen for one minute. It's four hours to the lake, but we'll turn around at one o'clock, wherever we are. There's a storm coming in the afternoon, and I want us all to be drinking hot chocolate when it arrives. Each of you gets a whistle. If you can't see the person in front of you, stop and blow it three times. Don't try to find us. We'll find you. All right, are your water bottles full? Let's go."]] })),
  unit(S, "p4", 5, "B1", "cong-viec", questions([
    ["Ý chính", "What is being advertised?", ["Jobs for drivers", "Driving lessons", "Used trucks", "A new road map"], "“We're looking for forty drivers”: tuyển tài xế."],
    ["Chi tiết", "What does the company promise?", ["Drivers will be home every night", "Drivers will get a free car", "Drivers will see the world", "Drivers will earn double on weekends"], "“You'll sleep in your own bed every night.”"],
    ["Chi tiết", "What do people without a license have to do?", ["Come to an information evening", "Wait until next year", "Pay for a course", "Send a video"], "“No license yet? Come to our information evening on May 6.”"],
  ], { audio: [["BM", "Do you like to drive, but miss your family? At Blue Heron Transport, we're looking for forty drivers, and we have good news. All our routes are short, so you'll sleep in your own bed every night. You'll get a modern truck, a fixed schedule, and five weeks of vacation. No license yet? Come to our information evening on May 6, and find out how we'll help you to get one while you're already earning money. Blue Heron Transport. Drive far enough, but not too far."]] })),
  unit(S, "p4", 6, "B1", "doi-song", questions([
    ["Chủ đề", "What is the news report about?", ["A letter that arrived very late", "A new post office", "A lost child", "A stamp exhibition"], "Lá thư gửi năm 1971 tới giờ mới tới nơi."],
    ["Chi tiết", "Where was the letter found?", ["Behind a machine", "Under a bridge", "In a library book", "In an old car"], "“It had fallen behind a machine.”"],
    ["Chi tiết", "What did the letter contain?", ["An invitation to a party", "Some money", "A photograph", "A job offer"], "“Inside was an invitation to a birthday party.”"],
  ], { audio: [["W", "And finally tonight, a delivery that took a little longer than expected. Workers at the old post office in Harwick were moving a sorting machine last week when they found a letter from 1971. It had fallen behind a machine and stayed there for more than fifty years. The letter carrier, Joe Finch, decided to deliver it himself. The address was still correct. Inside was an invitation to a birthday party. Margaret Shaw, now seventy-eight, laughed and said, “I always wondered why Susan was angry with me.” The two women are having dinner this weekend."]] })),
  unit(S, "p4", 7, "B2", "cong-viec", questions([
    ["Ý chính", "What is the speaker mainly discussing?", ["How to write a job advertisement", "How to give a speech", "How to save money", "How to plan a party"], "Người nói phân tích một tin tuyển dụng dở và cách viết lại."],
    ["Chi tiết", "What does the speaker say is wrong with the example?", ["It does not describe the work", "It is too short", "It has spelling mistakes", "It is out of date"], "“It says nothing about what the person will do all day.”"],
    ["Việc sắp làm", "What will the listeners do next?", ["Write in pairs", "Watch a film", "Take a break", "Ask questions"], "“Now, find a partner… you have ten minutes”: viết theo cặp."],
  ], { audio: [["BW", "Let's look at this advertisement on the screen. “Dynamic company seeks motivated person for exciting position.” What's the job? You can't tell, can you? It could be a dentist or a clown. It says nothing about what the person will do all day, where, or for how much. And then companies wonder why the wrong people apply. A good advertisement answers three questions in the first two lines. What will I do? Who will I do it with? What will I earn? Now, find a partner, choose a job that you know well, and write those two lines together. You have ten minutes."]] })),
  unit(S, "p4", 8, "B2", "cong-viec", questions([
    ["Mục đích", "What is the purpose of the message?", ["To explain a problem with an order", "To invite a client to lunch", "To introduce a new product", "To request a payment"], "Lô ly bị kẹt ở cảng vì đình công, người nói báo tin và đưa hai cách giải quyết."],
    ["Chi tiết", "Why has the shipment been delayed?", ["Port workers are on strike", "A ship was damaged", "The papers were lost", "The factory had a fire"], "“The workers at the port are on strike.”"],
    ["Chi tiết", "What does the speaker ask Mr. Haddad to do?", ["Choose between two solutions", "Go to the port", "Return the goods", "Sign a new contract"], "“Let me know which you'd prefer”: chọn một trong hai cách."],
  ], { audio: [["M", "Hello, Mr. Haddad, this is Elias from Coastline Imports. I'm calling about the glasses for your hotel. The ship reached the port on Sunday, but the workers at the port are on strike, and nobody can say how long it will last. I know that your opening is on the twentieth, so I've looked for other ways. I can send you eight hundred glasses from our store in Lyon. They're a slightly different shape. Or a friend's company can lend you theirs until yours arrive. Let me know which you'd prefer, and I'll arrange it today."]] })),
  unit(S, "p4", 9, "B2", "du-lich", questions([
    ["Nơi nói chuyện", "Where most likely is the speaker?", ["In a museum", "In a factory", "In a theater", "In a hospital"], "Người nói dẫn khách xem va li của những người di cư đặt trong tủ kính: bảo tàng."],
    ["Chi tiết", "What is special about the suitcase?", ["It was never opened", "It is made of gold", "It belonged to a king", "It was found in the sea"], "“Nobody ever came back for it, and nobody has ever opened it.”"],
    ["Chi tiết", "What does the museum ask visitors to do?", ["Write what they think is inside", "Take photographs", "Bring old suitcases", "Give money"], "“Write down what you think is in it.”"],
  ], { audio: [["BW", "This way, please, and mind the step. For almost a century, people who were leaving for America spent their last night in this building. Many of them left things behind. This brown suitcase is my favorite. It was handed in on the fourth of June, 1923, under the name of Anna Berg. Nobody ever came back for it, and nobody has ever opened it. We could, of course. But we decided that a question is sometimes better than an answer. On the table, you'll find some cards. Write down what you think is in it, and we'll hang your card on the wall."]] })),
  unit(S, "p4", 10, "B2", "cong-viec", questions([
    ["Người nghe", "Who most likely are the listeners?", ["Managers", "Customers", "Reporters", "Students"], "“The people in your teams”: nói với các quản lý."],
    ["Chi tiết", "What does the speaker want to stop?", ["The yearly performance review", "The weekly newsletter", "The Friday lunch", "The night shift"], "“This year, there will be no yearly review.”"],
    ["Hàm ý", "What does the speaker mean when he says, “Imagine a coach who did that”?", ["Waiting a year to give advice makes no sense", "Everyone should play a sport", "The company needs a new trainer", "Reviews should be longer"], "Huấn luyện viên mà đợi hết mùa mới góp ý thì vô lý. Người nói dùng hình ảnh đó để chê cách đánh giá mỗi năm một lần."],
  ], { audio: [["BM", "Let me start with the good news. This year, there will be no yearly review. No forms, no numbers from one to five. Let me explain why. In March, someone makes a mistake. In December, we finally tell them about it. Imagine a coach who did that. From now on, I'd like each of you to sit down with the people in your teams once a month, for fifteen minutes. Ask them two things. What went well? What do you need from me? Write nothing down unless they ask you to. I know that it sounds like more work. In the two departments that tried it, it took less time than the forms did."]] })),
];
