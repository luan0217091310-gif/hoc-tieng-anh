import type { Level, Topic } from "./types.ts";

/** Mỗi dòng: từ|nghĩa|câu ví dụ, từ cần nhớ đặt trong dấu sao|dịch câu. */
const RAW: Record<Exclude<Level, "A1" | "C1">, Record<Topic, string>> = {
  A2: {
    "cong-viec": `
colleague|đồng nghiệp|My *colleague* sits next to me.|Đồng nghiệp ngồi cạnh tôi.
break|giờ nghỉ|We have a *break* at ten.|Chúng tôi nghỉ lúc mười giờ.
meeting|cuộc họp|The *meeting* starts in five minutes.|Cuộc họp bắt đầu sau năm phút.
job|công việc|She has a new *job* in a hotel.|Cô ấy có việc mới ở khách sạn.
boss|sếp|My *boss* is very kind.|Sếp tôi rất tốt.
busy|bận|I'm *busy* this morning.|Sáng nay tôi bận.
finish|xong, kết thúc|I *finish* work at six.|Tôi tan làm lúc sáu giờ.
send|gửi|Please *send* me the file.|Gửi tệp cho tôi nhé.
late|trễ|Sorry, I'm *late* again.|Xin lỗi, tôi lại trễ.
uniform|đồng phục|We wear a blue *uniform*.|Chúng tôi mặc đồng phục xanh.`,
    "doi-song": `
neighbor|hàng xóm|Our *neighbor* has two dogs.|Hàng xóm nhà tôi có hai con chó.
rent|thuê|They *rent* a small house.|Họ thuê một căn nhà nhỏ.
upstairs|tầng trên|The bedroom is *upstairs*.|Phòng ngủ ở tầng trên.
invite|mời|Let's *invite* Hoa to dinner.|Mời Hoa ăn tối đi.
quiet|yên tĩnh|Our street is very *quiet*.|Phố nhà tôi rất yên tĩnh.
clean|dọn sạch|I *clean* the kitchen every night.|Tối nào tôi cũng dọn bếp.
wash|rửa, giặt|Can you *wash* the dishes?|Bạn rửa chén được không?
early|sớm|I get up *early* on Mondays.|Thứ Hai tôi dậy sớm.
together|cùng nhau|We cook *together* on Sundays.|Chủ nhật chúng tôi nấu ăn cùng nhau.
forget|quên|Don't *forget* your keys.|Đừng quên chìa khóa.`,
    "du-lich": `
ticket|vé|I bought a train *ticket*.|Tôi đã mua vé tàu.
luggage|hành lý|Your *luggage* is too heavy.|Hành lý của bạn nặng quá.
map|bản đồ|Can you show me on the *map*?|Bạn chỉ trên bản đồ được không?
flight|chuyến bay|Our *flight* leaves at noon.|Chuyến bay cất cánh lúc trưa.
turn|rẽ|*Turn* left at the bank.|Rẽ trái ở chỗ ngân hàng.
near|gần|Is there a beach *near* here?|Gần đây có bãi biển không?
passport|hộ chiếu|Keep your *passport* in a safe place.|Cất hộ chiếu ở chỗ an toàn.
stay|ở lại|We *stay* for three nights.|Chúng tôi ở ba đêm.
lost|bị lạc|I think we are *lost*.|Hình như mình lạc rồi.
trip|chuyến đi|Have a good *trip*!|Đi chơi vui nhé!`,
    "mua-sam": `
size|cỡ|Do you have this in a bigger *size*?|Có cỡ lớn hơn không?
price|giá|What's the *price* of this bag?|Cái túi này giá bao nhiêu?
cheap|rẻ|These shoes are *cheap* but good.|Đôi giày này rẻ mà tốt.
cash|tiền mặt|Can I pay in *cash*?|Tôi trả tiền mặt được không?
try on|mặc thử|Can I *try on* this jacket?|Tôi thử áo khoác này nhé?
bill|hóa đơn|Can we have the *bill*, please?|Cho chúng tôi tính tiền.
sale|đợt giảm giá|Everything is on *sale* today.|Hôm nay mọi thứ đều giảm giá.
spend|tiêu tiền|I *spend* too much on coffee.|Tôi tốn quá nhiều tiền cà phê.
need|cần|Do we *need* more milk?|Mình có cần mua thêm sữa không?
open|mở cửa|The market is *open* until noon.|Chợ mở tới trưa.`,
    "suc-khoe": `
headache|đau đầu|I have a *headache*.|Tôi bị đau đầu.
medicine|thuốc|Take this *medicine* after meals.|Uống thuốc này sau bữa ăn.
tired|mệt|You look *tired* today.|Hôm nay trông bạn mệt.
healthy|khỏe, tốt cho sức khỏe|Fruit is *healthy* food.|Trái cây là món tốt cho sức khỏe.
hurt|đau|My feet *hurt* after the walk.|Đi bộ xong chân tôi đau.
rest|nghỉ ngơi|You should *rest* this weekend.|Cuối tuần này bạn nên nghỉ.
cough|ho|He has a bad *cough*.|Anh ấy ho nặng.
appointment|lịch hẹn|I have an *appointment* with the doctor.|Tôi có hẹn với bác sĩ.
exercise|tập thể dục|I *exercise* before breakfast.|Tôi tập thể dục trước bữa sáng.
better|khỏe hơn, tốt hơn|I feel *better* now.|Giờ tôi thấy khỏe hơn.`,
    "cong-nghe": `
password|mật khẩu|I forgot my *password*.|Tôi quên mật khẩu.
screen|màn hình|My phone *screen* is broken.|Màn hình điện thoại tôi bị vỡ.
charge|sạc|I need to *charge* my phone.|Tôi cần sạc điện thoại.
turn off|tắt|Please *turn off* the lights.|Tắt đèn giúp nhé.
message|tin nhắn|She sent me a *message*.|Cô ấy nhắn tin cho tôi.
photo|tấm ảnh|Can you take a *photo* of us?|Chụp giúp chúng tôi một tấm nhé?
online|trên mạng|I buy books *online*.|Tôi mua sách trên mạng.
save|lưu|Don't forget to *save* your work.|Nhớ lưu bài lại.
work|hoạt động|The printer doesn't *work*.|Máy in không chạy.
battery|pin|The *battery* is almost empty.|Pin sắp hết.`,
  },
  B1: {
    "cong-viec": `
deadline|hạn chót|The *deadline* is next Friday.|Hạn chót là thứ Sáu tới.
apply for|nộp đơn xin|She wants to *apply for* the job.|Cô ấy muốn nộp đơn xin việc đó.
experience|kinh nghiệm|He has five years of *experience*.|Anh ấy có năm năm kinh nghiệm.
attend|tham dự|All managers must *attend* the meeting.|Mọi quản lý phải dự cuộc họp.
responsible for|chịu trách nhiệm về|She is *responsible for* sales.|Cô ấy phụ trách bán hàng.
postpone|hoãn|They had to *postpone* the event.|Họ phải hoãn sự kiện.
attach|đính kèm|I will *attach* the report.|Tôi sẽ đính kèm báo cáo.
available|rảnh, có sẵn|Are you *available* on Tuesday?|Thứ Ba bạn rảnh không?
improve|cải thiện|We need to *improve* our service.|Chúng ta cần cải thiện dịch vụ.
salary|tiền lương|The *salary* is paid monthly.|Lương trả hằng tháng.`,
    "doi-song": `
get along with|hòa hợp với|I *get along with* my roommate.|Tôi hợp với bạn cùng phòng.
used to|trước đây hay|We *used to* live by the sea.|Trước đây chúng tôi sống gần biển.
borrow|mượn|Can I *borrow* your umbrella?|Cho tôi mượn cái ô nhé?
landlord|chủ nhà|The *landlord* fixed the door.|Chủ nhà đã sửa cửa.
celebrate|ăn mừng|We *celebrate* Tet with family.|Chúng tôi đón Tết với gia đình.
noisy|ồn ào|The street is *noisy* at night.|Phố này ban đêm ồn.
look after|chăm sóc|Who will *look after* the cat?|Ai sẽ trông con mèo?
habit|thói quen|Reading in bed is a good *habit*.|Đọc sách trên giường là thói quen tốt.
relationship|mối quan hệ|They have a close *relationship*.|Họ rất thân nhau.
move|chuyển nhà|We will *move* next month.|Tháng tới chúng tôi chuyển nhà.`,
    "du-lich": `
departure|giờ khởi hành|Check the *departure* time again.|Xem lại giờ khởi hành đi.
delay|sự chậm trễ|There is a two-hour *delay*.|Chuyến đi trễ hai tiếng.
reservation|đặt chỗ|I made a *reservation* for two.|Tôi đã đặt chỗ cho hai người.
journey|hành trình|The *journey* took nine hours.|Chuyến đi mất chín tiếng.
abroad|ở nước ngoài|Have you ever lived *abroad*?|Bạn từng sống ở nước ngoài chưa?
local|của địa phương|You should try the *local* food.|Bạn nên thử món địa phương.
sightseeing|ngắm cảnh|We went *sightseeing* all day.|Chúng tôi đi ngắm cảnh cả ngày.
pick up|đón|I'll *pick* you *up* at the station.|Tôi sẽ đón bạn ở ga.
crowded|đông nghịt|The beach was too *crowded*.|Bãi biển đông quá.
recommend|gợi ý, khuyên|Can you *recommend* a good hotel?|Bạn gợi ý khách sạn nào tốt không?`,
    "mua-sam": `
receipt|biên lai|Keep the *receipt* for a year.|Giữ biên lai một năm nhé.
refund|tiền hoàn lại|I asked for a *refund*.|Tôi đòi hoàn tiền.
discount|giảm giá|Students get a ten percent *discount*.|Sinh viên được giảm mười phần trăm.
afford|đủ tiền mua|I can't *afford* a new car.|Tôi không đủ tiền mua xe mới.
bargain|món hời|This coat was a real *bargain*.|Cái áo khoác này đúng là món hời.
exchange|đổi|I'd like to *exchange* this shirt.|Tôi muốn đổi cái áo này.
deliver|giao hàng|They *deliver* within two days.|Họ giao trong hai ngày.
quality|chất lượng|The *quality* is better than I expected.|Chất lượng tốt hơn tôi nghĩ.
out of stock|hết hàng|The blue one is *out of stock*.|Màu xanh hết hàng rồi.
customer|khách hàng|The *customer* is waiting outside.|Khách đang chờ bên ngoài.`,
    "suc-khoe": `
recover|hồi phục|It took a week to *recover*.|Mất một tuần mới khỏe lại.
allergic to|dị ứng với|She is *allergic to* nuts.|Cô ấy dị ứng với các loại hạt.
prescription|đơn thuốc|You need a *prescription* for this.|Thuốc này cần có đơn.
symptom|triệu chứng|Fever is a common *symptom*.|Sốt là triệu chứng hay gặp.
avoid|tránh|Try to *avoid* sugar at night.|Cố tránh đồ ngọt buổi tối.
diet|chế độ ăn|A balanced *diet* is important.|Ăn uống cân bằng rất quan trọng.
sore throat|đau họng|I have a *sore throat*.|Tôi bị đau họng.
injury|chấn thương|He has a knee *injury*.|Anh ấy bị chấn thương đầu gối.
give up|từ bỏ|My father wants to *give up* smoking.|Cha tôi muốn bỏ thuốc lá.
stress|căng thẳng|Too much *stress* affects sleep.|Căng thẳng quá thì khó ngủ.`,
    "cong-nghe": `
update|cập nhật|You should *update* the app.|Bạn nên cập nhật ứng dụng.
device|thiết bị|This *device* counts your steps.|Thiết bị này đếm bước chân.
install|cài đặt|It takes a minute to *install*.|Cài mất một phút.
connect to|kết nối với|I can't *connect to* the Wi-Fi.|Tôi không vào được Wi-Fi.
search for|tìm kiếm|I *search for* recipes online.|Tôi tìm công thức nấu ăn trên mạng.
delete|xóa|I had to *delete* some photos.|Tôi phải xóa bớt ảnh.
account|tài khoản|You need an *account* to log in.|Cần có tài khoản mới đăng nhập được.
share|chia sẻ|Never *share* your password.|Đừng bao giờ chia sẻ mật khẩu.
wireless|không dây|I bought *wireless* headphones.|Tôi mua tai nghe không dây.
run out of|hết sạch|My phone will *run out of* battery.|Điện thoại tôi sắp hết pin.`,
  },
  B2: {
    "cong-viec": `
take on|nhận thêm việc|I can't *take on* another project.|Tôi không nhận thêm dự án được nữa.
negotiate|thương lượng|We managed to *negotiate* a better price.|Chúng tôi thương lượng được giá tốt hơn.
feedback|góp ý|Thank you for your honest *feedback*.|Cảm ơn góp ý thẳng thắn của bạn.
in charge of|phụ trách|She is *in charge of* the Hanoi office.|Cô ấy phụ trách văn phòng Hà Nội.
workload|khối lượng công việc|His *workload* has doubled this year.|Năm nay việc của anh ấy tăng gấp đôi.
come up with|nghĩ ra|They *came up with* a clever solution.|Họ nghĩ ra một cách rất hay.
efficient|hiệu quả|The new system is far more *efficient*.|Hệ thống mới hiệu quả hơn nhiều.
draft|bản nháp|Here is the first *draft* of the contract.|Đây là bản nháp đầu của hợp đồng.
resign|từ chức, xin nghỉ|He decided to *resign* after ten years.|Anh ấy quyết định nghỉ sau mười năm.
follow up on|theo tiếp, liên lạc lại|I'm writing to *follow up on* our call.|Tôi viết để nói tiếp về cuộc gọi hôm trước.`,
    "doi-song": `
take for granted|xem là đương nhiên|We often *take* clean water *for granted*.|Ta hay coi nước sạch là chuyện đương nhiên.
put up with|chịu đựng|I can't *put up with* the noise.|Tôi không chịu nổi tiếng ồn.
reluctant|miễn cưỡng, ngại|She was *reluctant* to ask for help.|Cô ấy ngại nhờ giúp.
upbringing|sự nuôi dạy|He had a strict *upbringing*.|Anh ấy được nuôi dạy nghiêm khắc.
compromise|sự nhượng bộ đôi bên|Every family needs *compromise*.|Gia đình nào cũng cần nhường nhau.
regret|hối tiếc|I *regret* not calling her sooner.|Tôi tiếc đã không gọi cho cô ấy sớm hơn.
independent|tự lập|Living alone made me more *independent*.|Sống một mình giúp tôi tự lập hơn.
let down|làm thất vọng|I promise I won't *let* you *down*.|Tôi hứa sẽ không làm bạn thất vọng.
generation|thế hệ|Each *generation* has its own music.|Mỗi thế hệ có âm nhạc riêng.
make up for|bù lại|He bought flowers to *make up for* it.|Anh ấy mua hoa để bù lại.`,
    "du-lich": `
off the beaten track|nơi ít người tới|We prefer places *off the beaten track*.|Chúng tôi thích nơi ít khách du lịch.
accommodation|chỗ ở|The price includes *accommodation*.|Giá đã gồm chỗ ở.
itinerary|lịch trình chuyến đi|Our *itinerary* is quite flexible.|Lịch trình của chúng tôi khá thoải mái.
breathtaking|đẹp tới nín thở|The view from the top is *breathtaking*.|Cảnh nhìn từ đỉnh đẹp tới nín thở.
destination|điểm đến|Da Lat is a popular *destination*.|Đà Lạt là điểm đến được ưa chuộng.
set off|lên đường|We *set off* before sunrise.|Chúng tôi lên đường trước bình minh.
remote|hẻo lánh|They live in a *remote* village.|Họ sống ở một ngôi làng hẻo lánh.
currency|tiền tệ|You can change *currency* at the airport.|Bạn đổi tiền ở sân bay được.
get around|đi lại|It's easy to *get around* by bus.|Đi lại bằng xe buýt rất tiện.
sustainable|bền vững|*Sustainable* tourism protects nature.|Du lịch bền vững giúp giữ thiên nhiên.`,
    "mua-sam": `
warranty|bảo hành|The laptop has a two-year *warranty*.|Máy tính được bảo hành hai năm.
impulse|sự bốc đồng|I bought it on *impulse*.|Tôi mua nó trong lúc bốc đồng.
worth|đáng giá|Is it really *worth* the money?|Nó có đáng tiền không?
subscription|gói trả định kỳ|I canceled my *subscription*.|Tôi đã hủy gói đăng ký.
reasonable|phải chăng, hợp lý|The food is good and *reasonable*.|Đồ ăn ngon mà giá phải chăng.
defective|bị lỗi|They replaced the *defective* part.|Họ đã thay bộ phận bị lỗi.
shop around|đi so giá nhiều nơi|It pays to *shop around*.|So giá vài nơi thì có lợi.
value for money|đáng đồng tiền|The set menu is great *value for money*.|Thực đơn combo rất đáng tiền.
retailer|nhà bán lẻ|Contact the *retailer* first.|Hãy liên hệ nơi bán trước.
rip-off|chỗ bán giá cắt cổ|Ten dollars for water is a *rip-off*.|Chai nước mười đô thì cắt cổ quá.`,
    "suc-khoe": `
well-being|sự khỏe mạnh, thoải mái|Sleep is vital to our *well-being*.|Giấc ngủ rất cần cho sức khỏe.
come down with|mắc (bệnh nhẹ)|I think I'm *coming down with* a cold.|Hình như tôi sắp cảm.
side effect|tác dụng phụ|Sleepiness is a common *side effect*.|Buồn ngủ là tác dụng phụ hay gặp.
prevent|ngăn ngừa|Washing hands helps *prevent* illness.|Rửa tay giúp ngừa bệnh.
chronic|mãn tính|He suffers from *chronic* back pain.|Anh ấy bị đau lưng mãn tính.
cut down on|giảm bớt|I'm trying to *cut down on* coffee.|Tôi đang cố uống ít cà phê lại.
exhausted|kiệt sức|I was *exhausted* after the night shift.|Tôi kiệt sức sau ca đêm.
treatment|sự điều trị|The *treatment* lasts six weeks.|Đợt điều trị kéo dài sáu tuần.
wear off|hết tác dụng|The medicine will *wear off* by noon.|Tới trưa thuốc sẽ hết tác dụng.
mental health|sức khỏe tinh thần|Exercise is good for *mental health*.|Tập thể dục tốt cho tinh thần.`,
    "cong-nghe": `
breakthrough|bước đột phá|This is a *breakthrough* in battery design.|Đây là bước đột phá trong thiết kế pin.
privacy|sự riêng tư|The app doesn't respect your *privacy*.|Ứng dụng này không tôn trọng sự riêng tư.
keep up with|theo kịp|It's hard to *keep up with* new technology.|Khó mà theo kịp công nghệ mới.
user-friendly|dễ dùng|The website is simple and *user-friendly*.|Trang web đơn giản, dễ dùng.
outdated|lỗi thời|Our software is badly *outdated*.|Phần mềm của chúng tôi quá lỗi thời.
artificial|nhân tạo|*Artificial* light can affect sleep.|Ánh sáng nhân tạo có thể ảnh hưởng giấc ngủ.
back up|sao lưu|*Back up* your files every week.|Mỗi tuần nhớ sao lưu tệp.
rely on|dựa vào|We *rely on* our phones too much.|Ta dựa vào điện thoại quá nhiều.
drawback|điểm trừ|The only *drawback* is the price.|Điểm trừ duy nhất là giá.
crash|bị treo, sập|My computer may *crash* at any time.|Máy tính tôi có thể treo bất cứ lúc nào.`,
  },
};

export type DeckWord = { word: string; meaning: string; example: string; translation: string };
export type Deck = { id: string; level: Level; topic: Topic; words: DeckWord[] };

export const decks: Deck[] = Object.entries(RAW).flatMap(([level, topics]) =>
  Object.entries(topics).map(([topic, text]) => ({
    id: `${topic}-${level.toLowerCase()}`, level: level as Level, topic: topic as Topic,
    words: text.trim().split("\n").map((line) => {
      const [word, meaning, example, translation] = line.split("|");
      return { word, meaning, example, translation };
    }),
  })));
