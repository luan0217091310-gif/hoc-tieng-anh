import { choice, type Lesson } from "../types.ts";

const tip = { text: "", examples: [] as [string, string][] };

/**
 * Đề VSTEP số 1 — Kỹ năng Nghe (35 câu, 40 phút, theo Quyết định 729/QĐ-BGDĐT):
 * - Phần 1 (vl1): 8 thông báo/hướng dẫn ngắn độc lập (8 câu)
 * - Phần 2 (vl2): 3 hội thoại × 4 câu (12 câu)
 * - Phần 3 (vl3): 3 bài nói chuyện/bài giảng × 5 câu (15 câu)
 */
export const vstepNghe: Lesson[] = [
  {
    id: "vstep1-vl1",
    skill: "nghe",
    level: "B1",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Nghe Phần 1 (Thông báo ngắn)",
    hook: "",
    tip,
    part: "vl1",
    set: "vstep-1",
    items: [
      choice(
        "Nghe chi tiết giờ giấc",
        { ask: "What time will the central library close on Sunday?" },
        ["At 6:00 p.m.", "At 5:00 p.m.", "At 7:30 p.m.", "At 8:00 p.m."],
        "Thông báo nói bình thường thư viện mở tới 8 giờ tối, nhưng Chủ nhật này kiểm tra hệ thống đèn nên đóng cửa sớm lúc 6 giờ chiều.",
        {
          audio: [
            ["W", "Attention, library visitors. While our main reading room normally stays open until eight p.m., we will close early this Sunday at six p.m. so technicians can inspect the lighting system. Please return any borrowed laptops to the front desk before five thirty."],
          ],
        },
      ),
      choice(
        "Nghe địa điểm mới",
        { ask: "Where will the photography workshop be held?" },
        ["In Room 304 on the third floor", "In the main auditorium", "In the campus cafe", "In Room 202 on the second floor"],
        "Màn hình ở hội trường chính phải sửa gấp, nên buổi học chụp ảnh hôm nay chuyển lên phòng 304 ở tầng ba.",
        {
          audio: [
            ["M", "Good morning, everyone. Because the screen in the main auditorium needs urgent repair, today's photography workshop has been moved to Room 304 on the third floor. Refreshments will still be waiting outside the hallway at two o'clock."],
          ],
        },
      ),
      choice(
        "Nghe thông tin giao thông",
        { ask: "Why is the morning train to Greenfield delayed?" },
        ["Heavy rain flooded part of the track.", "A driver arrived late.", "The ticket machines stopped working.", "Construction blocked the main station entrance."],
        "Thông báo ga tàu nêu rõ mưa lớn đêm qua làm ngập một đoạn đường ray phía bắc ga nên chuyến tàu chậm khoảng 25 phút.",
        {
          audio: [
            ["BW", "Passengers waiting for the eight-fifteen express train to Greenfield, please note that this service is delayed by approximately twenty-five minutes. Heavy rain overnight caused flooding along a short section of track north of the station. We apologize for the inconvenience."],
          ],
        },
      ),
      choice(
        "Nghe hướng dẫn đăng ký",
        { ask: "What should callers press to change an appointment?" },
        ["Number 2", "Number 1", "Number 3", "Number 4"],
        "Tin nhắn tự động của phòng khám hướng dẫn bấm phím 1 để đặt lịch mới, bấm phím 2 để đổi hoặc hủy lịch đã hẹn.",
        {
          audio: [
            ["W", "Thank you for calling Riverside Dental Clinic. Our receptionists are currently assisting other patients. Press one to schedule a new visit, press two to change or cancel an existing appointment, or press three to hear our weekend opening hours."],
          ],
        },
      ),
      choice(
        "Nghe chi tiết khuyến mãi",
        { ask: "How can shoppers receive a twenty percent discount today?" },
        ["By bringing a reusable shopping bag", "By spending over one hundred dollars", "By joining the store newsletter", "By paying in cash only"],
        "Thông báo siêu thị cho biết hôm nay khách mang theo túi vải tái sử dụng sẽ được giảm 20% khi mua rau củ tươi.",
        {
          audio: [
            ["M", "Welcome to Green Valley Market. As part of our plastic-free weekend, shoppers who bring their own reusable bag will receive twenty percent off all fresh fruit and vegetables at checkout today. Simply show your bag to the cashier before scanning."],
          ],
        },
      ),
      choice(
        "Nghe mục đích lời nhắn",
        { ask: "Why did Hannah leave this voice message?" },
        ["To ask David to bring a printed contract", "To cancel tomorrow's lunch", "To report a lost laptop", "To confirm a hotel booking"],
        "Hannah gọi nhắn David nhớ mang theo hai bản in hợp đồng vì máy in ở văn phòng khách hàng không hoạt động.",
        {
          audio: [
            ["W", "Hi David, it's Hannah. Just a quick reminder before tomorrow's client visit. Their office printer is out of order, so could you bring two printed copies of the updated contract? Everything else in the folder is ready. Thanks!"],
          ],
        },
      ),
      choice(
        "Nghe thời tiết và lời khuyên",
        { ask: "What are park visitors advised to do this afternoon?" },
        ["Leave the open trails before four o'clock", "Rent bicycles near the lake", "Stay inside the gift shop overnight", "Park their cars on the grass"],
        "Ban quản lý công viên cảnh báo gió mạnh và giông vào chiều muộn, khuyên khách rời các lối đi trống trước 4 giờ chiều.",
        {
          audio: [
            ["BM", "This is a weather update from Oak Hill Park. Strong winds and sudden thunderstorms are expected later today. Visitors walking along the open hillside trails are advised to head back toward the visitor center before four o'clock."],
          ],
        },
      ),
      choice(
        "Nghe yêu cầu chuẩn bị",
        { ask: "What must students bring to collect their new ID cards?" },
        ["A photo ID such as a passport or license", "A printed class schedule", "Ten dollars in exact change", "A signed letter from a teacher"],
        "Phòng công tác sinh viên yêu cầu mang theo giấy tờ tùy thân có ảnh (hộ chiếu hoặc bằng lái xe) để nhận thẻ mới.",
        {
          audio: [
            ["W", "Reminder for all first-year students: your new campus cards are ready for pickup at the student office between nine and four this week. Remember to bring a photo ID, such as a passport or driver's license, so staff can verify your details."],
          ],
        },
      ),
    ],
  },
  {
    id: "vstep1-vl2-1",
    skill: "nghe",
    level: "B1",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Nghe Phần 2 (Hội thoại 1)",
    hook: "",
    tip,
    part: "vl2",
    set: "vstep-1",
    audio: [
      ["M", "Hi Linh, I heard you moved into your new apartment near the river last weekend. How are you settling in?"],
      ["W", "Pretty well overall, thanks! The living room gets wonderful morning sunlight, and the bus stop is just two minutes away."],
      ["M", "That sounds convenient. Was it hard to carry all your furniture up to the fourth floor?"],
      ["W", "Luckily the building has a large elevator, so the movers finished in under two hours. The only small headache was the internet—the technician could not come until Wednesday, so I worked from a coffee shop for two days."],
      ["M", "Oh, I remember dealing with that when I moved last year. Is the neighborhood quiet at night?"],
      ["W", "Mostly yes. There is a busy bakery downstairs that starts baking around five in the morning, but honestly I love waking up to the smell of fresh bread rather than traffic noise."],
      ["M", "I would not complain about that either! Are you planning to invite everyone over once you unpack?"],
      ["W", "Definitely. I still need to buy a dining table and a few chairs, so maybe next Saturday evening if you are free."],
    ],
    items: [
      choice(
        "Nghe chi tiết tích cực",
        { ask: "What does Linh like about her new apartment?" },
        ["It has bright morning light and a nearby bus stop.", "It is on the ground floor with a garden.", "It includes free coffee from a cafe.", "It is right next to her office."],
        "Linh khen phòng khách đón nắng sáng đẹp và bến xe buýt chỉ cách hai phút đi bộ.",
      ),
      choice(
        "Nghe khó khăn gặp phải",
        { ask: "Why did Linh work from a coffee shop for two days?" },
        ["Her home internet was not installed yet.", "The elevator in her building broke down.", "Her neighbors were renovating their kitchen.", "She forgot her office keys."],
        "Kỹ thuật viên mạng tới tận thứ Tư mới lắp được internet nên Linh phải ra quán cà phê làm việc hai ngày.",
      ),
      choice(
        "Nghe thái độ người nói",
        { ask: "How does Linh feel about the bakery downstairs?" },
        ["She enjoys the smell of fresh bread in the morning.", "She plans to complain about the early noise.", "She thinks the bread is too expensive.", "She rarely notices it is open."],
        "Linh nói cô thích thức dậy cùng mùi bánh mì mới nướng hơn là tiếng xe cộ.",
      ),
      choice(
        "Nghe kế hoạch tiếp theo",
        { ask: "What does Linh still need to buy before hosting friends?" },
        ["A dining table and chairs", "A larger refrigerator", "New curtains for the bedroom", "A desk lamp and bookshelf"],
        "Linh nói vẫn cần mua bàn ăn và vài chiếc ghế trước khi mời bạn sang chơi vào tối thứ Bảy tuần sau.",
      ),
    ],
  },
  {
    id: "vstep1-vl2-2",
    skill: "nghe",
    level: "B2",
    topic: "cong-viec",
    title: "VSTEP Đề 1 · Nghe Phần 2 (Hội thoại 2)",
    hook: "",
    tip,
    part: "vl2",
    set: "vstep-1",
    audio: [
      ["W", "Thanks for meeting with me, Tom. Have you had a chance to read the customer survey results from our mobile app update?"],
      ["M", "Yes, I went through them this morning. Most users liked the cleaner layout and faster checkout, which pushed our overall rating up from three point eight to four point four."],
      ["W", "That is great progress. What were the main complaints?"],
      ["M", "Two things came up repeatedly. First, older phones experienced slow loading on the search screen. Second, several people said they could not easily find the invoice history after paying."],
      ["W", "I see. How long would it take your team to simplify the search screen so it runs smoothly on older devices?"],
      ["M", "About five working days if we reduce the image sizes and remove an unnecessary animation. Moving the invoice button onto the home screen is even quicker—maybe one afternoon."],
      ["W", "Let us handle both before our autumn campaign starts in three weeks. Could you also share a short summary with the support staff so they know what to tell customers this week?"],
      ["M", "Sure, I will draft that note right after lunch and email it before three."],
    ],
    items: [
      choice(
        "Nghe số liệu cụ thể",
        { ask: "What happened to the app's overall rating after the update?" },
        ["It increased from 3.8 to 4.4.", "It dropped below 3.8.", "It stayed unchanged at 4.0.", "It reached a full 5.0."],
        "Tom cho biết giao diện gọn và thanh toán nhanh giúp điểm đánh giá tăng từ 3,8 lên 4,4.",
      ),
      choice(
        "Nghe vấn đề khách hàng nêu",
        { ask: "What difficulty did users report on older phones?" },
        ["The search screen loaded slowly.", "Payments were charged twice.", "The login password kept resetting.", "Text appeared too small to read."],
        "Người dùng điện thoại đời cũ phản ánh màn hình tìm kiếm tải chậm.",
      ),
      choice(
        "Nghe giải pháp kỹ thuật",
        { ask: "How does Tom plan to speed up the search screen?" },
        ["By shrinking image sizes and cutting an extra animation", "By replacing the whole app server", "By asking users to buy newer phones", "By removing the checkout button"],
        "Tom đề xuất giảm dung lượng ảnh và bỏ một hiệu ứng thừa để chạy mượt hơn trong khoảng 5 ngày làm việc.",
      ),
      choice(
        "Nghe bước tiếp theo",
        { ask: "What will Tom do right after lunch?" },
        ["Write a short update for the customer support staff", "Launch the autumn marketing campaign", "Interview twenty survey respondents", "Test the app in a retail store"],
        "Tom hứa ăn trưa xong sẽ soạn ghi chú ngắn gửi nhóm hỗ trợ khách hàng trước 3 giờ chiều.",
      ),
    ],
  },
  {
    id: "vstep1-vl2-3",
    skill: "nghe",
    level: "B2",
    topic: "suc-khoe",
    title: "VSTEP Đề 1 · Nghe Phần 2 (Hội thoại 3)",
    hook: "",
    tip,
    part: "vl2",
    set: "vstep-1",
    audio: [
      ["BM", "Hello, I saw your poster about the weekend community garden project. Are you still looking for volunteers?"],
      ["BW", "We certainly are! Welcome. We meet every Saturday morning behind the community center to grow herbs and vegetables for local food banks."],
      ["BM", "I would love to help, though I have zero gardening experience. Will that be a problem?"],
      ["BW", "Not at all. Half of our current members started the exact same way. Our coordinator pairs newcomers with experienced volunteers during the first two sessions so you learn watering, weeding, and basic planting step by step."],
      ["BM", "That is reassuring. Do I need to bring my own gloves or tools?"],
      ["BW", "We have plenty of shared tools in the shed, so you only need comfortable closed shoes, a hat, and a reusable water bottle. Gardening gloves are provided, though some people prefer their own."],
      ["BM", "And what happens if it rains heavily on Saturday morning?"],
      ["BW", "When there is heavy rain, we move indoors to sort seed packets and plan the next month's beds, or we postpone if there is a storm warning. Just join our message group so you get updates by seven a.m."],
    ],
    items: [
      choice(
        "Nghe mục đích hoạt động",
        { ask: "Where do the vegetables grown in the community garden go?" },
        ["To local food banks", "To a weekend farmers market", "To a nearby restaurant", "To volunteers' families only"],
        "Người phụ nữ nói nhóm trồng thảo mộc và rau củ để gửi tới các ngân hàng thực phẩm địa phương.",
      ),
      choice(
        "Nghe cách hỗ trợ người mới",
        { ask: "How does the project help volunteers who have never gardened before?" },
        ["By pairing them with experienced members for two sessions", "By requiring a paid weekend course first", "By sending them a long textbook beforehand", "By assigning them only indoor office tasks"],
        "Điều phối viên ghép người mới cùng tình nguyện viên có kinh nghiệm trong hai buổi đầu để hướng dẫn từng bước.",
      ),
      choice(
        "Nghe vật dụng cần mang",
        { ask: "What are volunteers asked to bring themselves?" },
        ["Closed shoes, a hat, and a water bottle", "A shovel and metal bucket", "Seeds and plant pots", "Raincoats and boots from the shed"],
        "Dụng cụ và găng tay đã có sẵn trong kho, tình nguyện viên chỉ cần mang giày kín mũi, mũ và bình nước cá nhân.",
      ),
      choice(
        "Nghe phương án dự phòng",
        { ask: "What usually happens if it rains heavily on Saturday?" },
        ["Volunteers work indoors sorting seeds unless there is a storm warning.", "The garden closes for the entire month.", "Everyone meets on Sunday afternoon instead.", "Members take tools home to repair them."],
        "Trời mưa to thì cả nhóm vào trong nhà phân loại gói hạt giống và lên lịch luống trồng, trừ khi có cảnh báo bão.",
      ),
    ],
  },
  {
    id: "vstep1-vl3-1",
    skill: "nghe",
    level: "B2",
    topic: "cong-nghe",
    title: "VSTEP Đề 1 · Nghe Phần 3 (Bài nói 1: Giấc ngủ và ánh sáng xanh)",
    hook: "",
    tip,
    part: "vl3",
    set: "vstep-1",
    audio: [
      ["W", "Good afternoon, everyone. Today I want to talk about why so many working adults struggle to fall asleep even when they feel exhausted, and how evening light plays a bigger role than most people realize."],
      ["W", "Inside our brains, an internal clock relies on light signals to decide when to release melatonin, the hormone that prepares the body for sleep. For thousands of years, sunlight during the day and dim warm light after sunset kept that rhythm steady."],
      ["W", "Modern screens changed that pattern dramatically. Phones, tablets, and bright overhead LED bulbs emit a high share of short-wavelength blue light. When we check messages or watch videos in bed, our eyes signal to the brain that it is still daytime, delaying melatonin release by up to ninety minutes."],
      ["W", "Interestingly, the brightness of the screen is only half the story. Researchers at a sleep clinic found that emotional engagement matters just as much. Reading a stressful work email or scrolling through intense news keeps the nervous system alert even when a warm color filter is turned on."],
      ["W", "So what actually helps? First, try stepping away from bright screens at least forty-five minutes before bed and switching to a low bedside lamp. Second, get ten to fifteen minutes of natural daylight soon after waking up, which anchors your clock for the following night. Small habits done consistently tend to work far better than expensive sleep gadgets."],
    ],
    items: [
      choice(
        "Nghe ý chính bài nói",
        { ask: "What is the main topic of the speaker's talk?" },
        ["How evening light and screen habits affect sleep", "How to design brighter LED lamps for offices", "Why adults need less sleep than teenagers", "Which sleep gadgets are most popular"],
        "Toàn bài nói tập trung giải thích vì sao ánh sáng buổi tối và thói quen dùng màn hình làm rối loạn giấc ngủ, kèm cách cải thiện.",
      ),
      choice(
        "Nghe cơ chế sinh học",
        { ask: "According to the speaker, what effect does blue light at night have on melatonin?" },
        ["It can delay melatonin release by up to ninety minutes.", "It doubles melatonin production immediately.", "It stops melatonin from working permanently.", "It only affects people over sixty."],
        "Diễn giả nêu ánh sáng xanh đánh lừa não rằng vẫn là ban ngày và làm chậm tiết melatonin tới 90 phút.",
      ),
      choice(
        "Nghe nghiên cứu bổ sung",
        { ask: "Why is turning on a warm color filter not always enough to ensure good sleep?" },
        ["Stressful emails or intense news still keep the brain alert.", "Color filters drain phone batteries too fast.", "Warm filters make small text impossible to read.", "Most filters turn off automatically after ten minutes."],
        "Nghiên cứu chỉ ra mức độ kích thích cảm xúc khi đọc email căng thẳng hay tin giật gân vẫn giữ hệ thần kinh tỉnh táo dù đã bật lọc ánh sáng vàng.",
      ),
      choice(
        "Nghe khuyến nghị buổi sáng",
        { ask: "Why does the speaker recommend getting natural daylight shortly after waking up?" },
        ["It helps anchor the body's internal clock for that night.", "It replaces the need for morning coffee.", "It protects the eyes from computer glare.", "It lowers room temperature naturally."],
        "Tiếp xúc ánh sáng tự nhiên 10–15 phút sau khi thức dậy giúp định vị đồng hồ sinh học cho đêm hôm sau.",
      ),
      choice(
        "Nghe quan điểm diễn giả",
        { ask: "What is the speaker's view on expensive sleep gadgets?" },
        ["Consistent simple habits are more effective than buying them.", "Everyone with insomnia should buy one immediately.", "They are required to measure melatonin accurately.", "They work best when paired with bright overhead lights."],
        "Câu kết khẳng định các thói quen nhỏ làm đều đặn hiệu quả hơn nhiều so với mua thiết bị hỗ trợ ngủ đắt tiền.",
      ),
    ],
  },
  {
    id: "vstep1-vl3-2",
    skill: "nghe",
    level: "B2",
    topic: "doi-song",
    title: "VSTEP Đề 1 · Nghe Phần 3 (Bài nói 2: Công viên bỏ túi trong đô thị)",
    hook: "",
    tip,
    part: "vl3",
    set: "vstep-1",
    audio: [
      ["M", "When city planners think about green space, they often imagine vast central parks covering dozens of hectares. Yet in densely packed cities where land is scarce and costly, building another giant park is rarely realistic. That is why urban designers have turned their attention to pocket parks."],
      ["M", "A pocket park is a tiny public garden, often no larger than two or three house lots, tucked between apartment blocks, unused corners, or narrow vacant alleys. Despite their modest size, studies show these spaces deliver impressive benefits for residents."],
      ["M", "First, they help cool surrounding streets during summer heat waves. Even a cluster of eight mature trees and shaded seating can lower local air temperatures by two to three degrees compared with bare concrete nearby. Second, because pocket parks sit right along everyday walking routes, older residents and parents with young children visit them far more often than distant major parks."],
      ["M", "However, pocket parks do not succeed automatically. If a tiny space is hidden behind high walls or lacks clear lighting, people avoid it after dark. Successful examples keep clear sightlines from the sidewalk, include durable benches, and involve nearby shops or neighbors in watering plants and reporting damage."],
      ["M", "In short, while a pocket park cannot host a football match, linking dozens of small green corners across a district creates a healthier, cooler, and friendlier city for everyone."],
    ],
    items: [
      choice(
        "Nghe nguyên nhân xu hướng",
        { ask: "Why are urban designers focusing more on pocket parks?" },
        ["Large plots of land in crowded cities are scarce and expensive.", "People no longer enjoy visiting central parks.", "Giant parks are banned in modern housing rules.", "Trees grow faster in narrow alleys than in open fields."],
        "Ở đô thị đông đúc, quỹ đất lớn khan hiếm và đắt đỏ nên khó xây thêm công viên khổng lồ, thúc đẩy mô hình công viên bỏ túi.",
      ),
      choice(
        "Nghe số liệu cụ thể",
        { ask: "How much can a small cluster of trees in a pocket park reduce local air temperatures?" },
        ["By two to three degrees", "By ten to twelve degrees", "By less than half a degree", "By exactly five degrees"],
        "Bài nói nêu một cụm khoảng 8 cây trưởng thành cùng ghế có bóng mát giúp giảm nhiệt độ không khí xung quanh 2 đến 3 độ.",
      ),
      choice(
        "Nghe lý do sử dụng thường xuyên",
        { ask: "Why do older residents and parents visit pocket parks more frequently than major parks?" },
        ["They are located right along everyday walking routes.", "They offer free childcare and medical checkups.", "They stay open twenty-four hours with security guards.", "They have large sports fields for children."],
        "Vì công viên bỏ túi nằm ngay trên đường đi bộ hằng ngày nên người lớn tuổi và phụ huynh dễ ghé thường xuyên hơn công viên lớn ở xa.",
      ),
      choice(
        "Nghe yếu tố rủi ro",
        { ask: "What design mistake makes residents avoid a pocket park after dark?" },
        ["Hiding it behind high walls with poor lighting", "Planting too many shade trees", "Placing benches near the sidewalk", "Allowing nearby shops to water the plants"],
        "Nếu khu vườn nhỏ bị tường cao che khuất hoặc thiếu đèn chiếu sáng, người dân sẽ ngại vào buổi tối.",
      ),
      choice(
        "Nghe kết luận bài nói",
        { ask: "What does the speaker conclude about pocket parks?" },
        ["Connecting many small parks improves the whole district.", "They should completely replace sports fields.", "They only benefit commercial shopping streets.", "They require no community involvement once built."],
        "Kết bài nhấn mạnh tuy không đá bóng được nhưng kết nối hàng chục góc xanh nhỏ sẽ làm cả quận mát mẻ và thân thiện hơn.",
      ),
    ],
  },
  {
    id: "vstep1-vl3-3",
    skill: "nghe",
    level: "B2",
    topic: "cong-viec",
    title: "VSTEP Đề 1 · Nghe Phần 3 (Bài nói 3: Làm việc nhóm lệch múi giờ)",
    hook: "",
    tip,
    part: "vl3",
    set: "vstep-1",
    audio: [
      ["BW", "Welcome to this seminar on leading distributed teams across multiple time zones. Over the past decade, remote tools have made it easy to hire talented specialists in Hanoi, London, and Toronto on the very same project. Still, many teams quickly discover that technology alone does not guarantee smooth collaboration."],
      ["BW", "The biggest hidden trap is trying to copy traditional office habits online. When managers schedule daily live meetings across an eight-hour time difference, someone is always logging in at six in the morning or ten at night. Over time, that imbalance leads to burnout and quiet resentment."],
      ["BW", "High-performing global teams take a different approach called asynchronous work. Instead of expecting instant replies, teammates write clear, self-contained updates with context, deadlines, and the exact decision needed. A well-written five-minute message often replaces a forty-minute video call."],
      ["BW", "Of course, live conversations still matter—especially when solving complex disagreements, giving sensitive feedback, or welcoming a new hire. In those cases, effective leaders rotate meeting hours fairly each month so the same region is never stuck with inconvenient late-night slots."],
      ["BW", "Finally, teams should agree on a written communication charter: which channel is for urgent outages, how quickly routine messages should be answered, and when people are expected to disconnect completely. Clarity, not constant availability, is what builds trust across borders."],
    ],
    items: [
      choice(
        "Nghe vấn đề trọng tâm",
        { ask: "What does the speaker identify as the biggest trap for global remote teams?" },
        ["Copying traditional office meeting habits across wide time gaps", "Using too few messaging apps", "Hiring specialists from different industries", "Writing long technical manuals"],
        "Diễn giả chỉ ra cái bẫy lớn nhất là bê nguyên thói quen họp trực tiếp hằng ngày sang nhóm lệch 8 múi giờ, làm một bên phải thức khuya dậy sớm.",
      ),
      choice(
        "Nghe định nghĩa khái niệm",
        { ask: "What characterizes asynchronous work in the speaker's description?" },
        ["Writing clear, complete updates instead of expecting instant replies", "Holding shorter video calls every two hours", "Requiring everyone to stay online during headquarters hours", "Recording every phone call for legal review"],
        "Làm việc không đồng bộ là viết cập nhật rõ ràng, đủ ngữ cảnh, hạn chót và quyết định cần chốt thay vì đòi trả lời ngay lập tức.",
      ),
      choice(
        "Nghe trường hợp ngoại lệ",
        { ask: "When does the speaker say live conversations are still important?" },
        ["During complex disagreements, sensitive feedback, or onboarding new staff", "Whenever sharing routine weekly statistics", "Every morning before checking emails", "Only when a company launches a brand-new logo"],
        "Trao đổi trực tiếp vẫn cần khi giải quyết bất đồng phức tạp, góp ý nhạy cảm hoặc đón thành viên mới.",
      ),
      choice(
        "Nghe giải pháp công bằng",
        { ask: "How do good leaders prevent one region from always taking late-night calls?" },
        ["By rotating meeting times fairly each month", "By letting only senior managers attend calls", "By canceling all calls between continents", "By paying double salary for night meetings"],
        "Người quản lý tốt xoay vòng khung giờ họp công bằng theo từng tháng để không khu vực nào phải chịu ca đêm mãi.",
      ),
      choice(
        "Nghe thông điệp kết luận",
        { ask: "According to the final remark, what really builds trust in cross-border teams?" },
        ["Clear communication rules rather than being online constantly", "Responding to every chat within two minutes", "Sharing personal travel photos every Friday", "Working identical nine-to-five schedules"],
        "Câu kết khẳng định chính sự rõ ràng trong quy ước giao tiếp — chứ không phải luôn trực tuyến — mới xây dựng lòng tin.",
      ),
    ],
  },
];
