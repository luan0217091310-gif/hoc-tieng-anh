import { bo } from "./khuon.ts";

export const giaDinh = bo("gia-dinh", "Gia đình", "con-nguoi", 2392, `
family|dt|gia đình|2392|A1|There are five people in my *family*.|Nhà tôi có năm người.
mother|dt|mẹ|31148|A1|My *mother* works at a bank.|Mẹ tôi làm ở ngân hàng.
father|dt|bố|2497|A1|Her *father* drives a bus.|Bố cô ấy lái xe buýt.
parent|dt|cha hoặc mẹ|35059|A1|One *parent* must sign the form.|Một trong hai cha mẹ phải ký vào đơn.
sister|dt|chị, em gái|2422|A1|My *sister* is two years older than me.|Chị tôi hơn tôi hai tuổi.
brother|dt|anh, em trai|2423|A1|His *brother* plays soccer every Sunday.|Em trai anh ấy đá bóng mỗi Chủ nhật.
grandmother|dt|bà|23710|A1|My *grandmother* tells great stories.|Bà tôi kể chuyện rất hay.
grandfather|dt|ông|23718|A1|My *grandfather* walks in the park every morning.|Sáng nào ông tôi cũng đi bộ trong công viên.
son|dt|con trai|9887|A1|They have a *son* and two daughters.|Họ có một con trai và hai con gái.
daughter|dt|con gái|9885|A1|Her *daughter* starts school this year.|Con gái cô ấy năm nay bắt đầu đi học.
baby|dt|em bé|6060|A1|The *baby* is sleeping now.|Em bé đang ngủ.
child|dt|trẻ em|7176|A1|Every *child* gets a small gift.|Mỗi đứa trẻ được một món quà nhỏ.
husband|dt|chồng|11550|A1|Her *husband* cooks dinner on weekends.|Cuối tuần chồng cô ấy nấu bữa tối.
wife|dt|vợ|8110|A1|He met his *wife* at work.|Anh ấy gặp vợ ở chỗ làm.
aunt|dt|cô, dì, bác gái|30271|A1|My *aunt* lives near the beach.|Cô tôi sống gần biển.
uncle|dt|chú, bác, cậu|30255|A1|My *uncle* has a small farm.|Chú tôi có một nông trại nhỏ.
cousin|dt|anh chị em họ|30340|A1|I played with my *cousin* all day.|Tôi chơi với anh họ cả ngày.
birth|dt|sự ra đời|37980|A1|She called her parents after the *birth* of her son.|Cô ấy gọi cho bố mẹ sau khi sinh con trai.
birthday|dt|sinh nhật|3087|A1|When is your *birthday*?|Sinh nhật bạn là khi nào?
neighbor|dt|hàng xóm|37228|A1|Our *neighbor* feeds the cat when we are away.|Hàng xóm cho mèo ăn khi chúng tôi đi vắng.
friend|dt|bạn|8486|A1|My best *friend* lives on this street.|Bạn thân nhất của tôi sống trên phố này.
boyfriend|dt|bạn trai|38939|A1|Her *boyfriend* is from Da Nang.|Bạn trai cô ấy quê ở Đà Nẵng.
girlfriend|dt|bạn gái|38937|A1|His *girlfriend* studies at the same school.|Bạn gái cậu ấy học cùng trường.
couple|dt|cặp vợ chồng, cặp đôi|10344|A2|A young *couple* moved in next door.|Một cặp vợ chồng trẻ vừa chuyển đến nhà bên.
wedding|dt|đám cưới|8256|A2|We danced all night at their *wedding*.|Chúng tôi nhảy cả đêm ở đám cưới của họ.
marry|đt|kết hôn|6965|A2|He wants to *marry* her next year.|Anh ấy muốn cưới cô ấy vào năm sau.
hug|đt|ôm|6023|A2|She ran to *hug* her dad.|Cô bé chạy tới ôm bố.
teenager|dt|thiếu niên|10206|A2|I loved this band when I was a *teenager*.|Hồi thiếu niên tôi rất mê ban nhạc này.
adult|dt|người lớn|6886|A2|Tickets cost ten dollars for an *adult*.|Vé người lớn giá mười đô la.
orphan|dt|trẻ mồ côi|38366|A2|The *orphan* grew up with his aunt.|Đứa trẻ mồ côi lớn lên với người dì.
ancestor|dt|tổ tiên|6876|A2|This house belonged to our *ancestors*.|Ngôi nhà này từng thuộc về tổ tiên chúng tôi.
bride|dt|cô dâu|8640|A2|The *bride* wore a long white dress.|Cô dâu mặc váy trắng dài.
nephew|dt|cháu trai (con anh chị em)|30286|B1|She bought a toy car for her *nephew*.|Cô ấy mua một chiếc ô tô đồ chơi cho cháu trai.
niece|dt|cháu gái (con anh chị em)|30302|B1|My *niece* is learning to walk.|Cháu gái tôi đang tập đi.
twin|dt|người sinh đôi|7115|B1|He looks just like his *twin* brother.|Cậu ấy trông y hệt người anh sinh đôi.
marriage|dt|hôn nhân|34207|B1|They have had a long, happy *marriage*.|Họ có một cuộc hôn nhân dài và hạnh phúc.
pregnant|tt|đang mang thai|33900|B1|She is six months *pregnant*.|Cô ấy đang mang thai tháng thứ sáu.
relative|dt|họ hàng||B1|A *relative* of mine lives in Canada.|Một người họ hàng của tôi sống ở Canada.
kiss|đt|hôn|6062|B1|He *kissed* his daughter good night.|Anh ấy hôn chúc con gái ngủ ngon.
adopt|đt|nhận nuôi|21353|B1|They decided to *adopt* a little girl.|Họ quyết định nhận nuôi một bé gái.
groom|dt|chú rể|8641|B1|The *groom* looked nervous before the wedding.|Chú rể trông hồi hộp trước đám cưới.
divorce|dt|sự ly hôn|15012|B2|Their *divorce* was hard on the children.|Vụ ly hôn của họ khiến bọn trẻ khổ tâm.
widow|dt|người phụ nữ góa chồng|11637|B2|The *widow* still wears her wedding ring.|Người vợ góa vẫn đeo nhẫn cưới.
inherit|đt|thừa kế|11700|B2|She will *inherit* the house from her grandfather.|Cô ấy sẽ thừa kế ngôi nhà của ông.
`);

export const camXuc = bo("cam-xuc", "Cảm xúc và tính cách", "con-nguoi", 3250, `
happy|tt|vui|3250|A1|I am *happy* to see you.|Tôi vui vì gặp bạn.
sad|tt|buồn|2606|A1|He felt *sad* when his friend left.|Cậu ấy buồn khi bạn rời đi.
angry|tt|tức giận|2374|A1|Please don't be *angry* with me.|Đừng giận tôi nhé.
afraid|tt|sợ|2261|A1|My brother is *afraid* of dogs.|Em trai tôi sợ chó.
tired|tt|mệt|2314|A1|I was too *tired* to cook.|Tôi mệt quá không nấu ăn nổi.
excited|tt|hào hứng|39090|A1|She is *excited* about the trip.|Cô ấy háo hức về chuyến đi.
shy|tt|nhút nhát|8707|A1|He is too *shy* to talk to new people.|Cậu ấy nhút nhát không dám nói chuyện với người lạ.
lonely|tt|cô đơn|7253|A1|He felt *lonely* in the big city.|Anh ấy thấy cô đơn giữa thành phố lớn.
rude|tt|thô lỗ||A1|It is *rude* to talk with your mouth full.|Vừa nhai vừa nói là bất lịch sự.
lazy|tt|lười|10217|A1|I feel *lazy* on Sunday mornings.|Sáng Chủ nhật tôi hay lười.
clever|tt|thông minh||A1|That was a *clever* answer.|Đó là một câu trả lời thông minh.
love|đt|yêu|6600|A1|I *love* my little brother.|Tôi yêu em trai mình.
laugh|đt|cười|30393|A1|His jokes always make me *laugh*.|Chuyện cười của anh ấy luôn làm tôi cười.
bored|tt|chán|35531|A2|The kids are *bored* with that game.|Bọn trẻ chán trò đó rồi.
surprised|tt|ngạc nhiên|2574|A2|We were *surprised* by the news.|Chúng tôi ngạc nhiên vì tin đó.
nervous|tt|hồi hộp, lo|38929|A2|I always feel *nervous* before an exam.|Trước kỳ thi tôi luôn hồi hộp.
worried|tt|lo lắng|26985|A2|His mother was *worried* because he was late.|Mẹ lo vì cậu ấy về muộn.
kind|tt|tử tế|33994|A2|It was *kind* of you to help me.|Bạn thật tử tế khi giúp tôi.
polite|tt|lịch sự||A2|It is *polite* to say thank you.|Nói lời cảm ơn là phép lịch sự.
brave|tt|dũng cảm|36163|A2|The *brave* girl saved the little boy.|Cô gái dũng cảm đã cứu cậu bé.
confused|tt|bối rối|2352|A2|I got *confused* by the bus map.|Tôi rối trí vì bản đồ xe buýt.
disappointed|tt|thất vọng||A2|He was *disappointed* with his score.|Cậu ấy thất vọng về điểm số.
relaxed|tt|thư giãn|3299|A2|I feel *relaxed* after a hot shower.|Tắm nước nóng xong tôi thấy thư giãn.
hate|đt|ghét|38936|A2|I *hate* waiting in line.|Tôi ghét xếp hàng chờ.
cry|đt|khóc|3239|A2|The baby started to *cry*.|Em bé bắt đầu khóc.
fear|dt|nỗi sợ|10261|A2|She has a *fear* of heights.|Cô ấy sợ độ cao.
joy|dt|niềm vui||A2|The children jumped with *joy*.|Bọn trẻ nhảy lên vì vui sướng.
confident|tt|tự tin||A2|She feels *confident* speaking English.|Cô ấy tự tin khi nói tiếng Anh.
anxious|tt|lo âu|30484|A2|He was *anxious* about the test results.|Anh ấy lo âu chờ kết quả xét nghiệm.
grateful|tt|biết ơn|37233|A2|I am *grateful* for your advice.|Tôi biết ơn lời khuyên của bạn.
proud|tt|tự hào|31408|B1|We are *proud* of our team.|Chúng tôi tự hào về đội mình.
jealous|tt|ghen tị|30630|B1|She was *jealous* of her sister's new bike.|Cô bé ghen tị với chiếc xe đạp mới của chị.
calm|tt|bình tĩnh|37828|B1|Stay *calm* and call for help.|Hãy bình tĩnh và gọi người giúp.
honest|tt|trung thực||B1|To be *honest*, I don't like this color.|Nói thật, tôi không thích màu này.
generous|tt|rộng lượng|15361|B1|My uncle is *generous* with his time.|Chú tôi không tiếc thời gian giúp mọi người.
selfish|tt|ích kỷ|26038|B1|It is *selfish* to keep all the food.|Giữ hết đồ ăn cho mình là ích kỷ.
stubborn|tt|bướng bỉnh||B1|He is too *stubborn* to ask for help.|Anh ấy bướng bỉnh không chịu nhờ ai.
curious|tt|tò mò|27705|B1|Children are *curious* about everything.|Trẻ con tò mò về mọi thứ.
embarrassed|tt|xấu hổ, ngượng|6922|B1|She was *embarrassed* when she forgot his name.|Cô ấy ngượng vì quên tên anh ấy.
smile|đt|mỉm cười|13354|B1|*Smile* for the camera!|Cười lên để chụp ảnh nào!
anger|dt|cơn giận|35567|B1|His voice was full of *anger*.|Giọng anh ấy đầy tức giận.
stress|dt|sự căng thẳng||B1|Too much *stress* is bad for your health.|Căng thẳng quá nhiều có hại cho sức khỏe.
ambitious|tt|có tham vọng||B1|The *ambitious* student wants to be a surgeon.|Cậu sinh viên có chí lớn muốn làm bác sĩ phẫu thuật.
reliable|tt|đáng tin|36694|B1|We need a *reliable* driver.|Chúng tôi cần một tài xế đáng tin.
frustrated|tt|bực bội||B1|She got *frustrated* with the slow computer.|Cô ấy bực bội vì máy tính chậm.
friendly|tt|thân thiện|8484|B2|The staff here are very *friendly*.|Nhân viên ở đây rất thân thiện.
sensitive|tt|nhạy cảm||B2|He is *sensitive* about his age.|Anh ấy hay chạnh lòng về tuổi tác.
optimistic|tt|lạc quan||B2|She is *optimistic* about her new job.|Cô ấy lạc quan về công việc mới.
arrogant|tt|kiêu ngạo|39971|B2|Nobody likes his *arrogant* attitude.|Không ai ưa thái độ kiêu ngạo của anh ta.
`);

export const coThe = bo("co-the", "Cơ thể", "con-nguoi", 2928, `
head|dt|đầu|2673|A1|He hit his *head* on the door.|Cậu ấy đập đầu vào cửa.
face|dt|khuôn mặt|2684|A1|Wash your *face* before bed.|Rửa mặt trước khi đi ngủ nhé.
hair|dt|tóc|2851|A1|She has long black *hair*.|Cô ấy có mái tóc đen dài.
eye|dt|mắt|6573|A1|Close one *eye* and look here.|Nhắm một mắt lại rồi nhìn vào đây.
ear|dt|tai|2871|A1|He whispered something in my *ear*.|Anh ấy thì thầm gì đó vào tai tôi.
nose|dt|mũi|2887|A1|Your *nose* is red from the cold.|Mũi bạn đỏ lên vì lạnh.
mouth|dt|miệng|2663|A1|Open your *mouth*, please.|Mời bạn há miệng.
tooth|dt|răng|10267|A1|The dentist pulled out a *tooth*.|Nha sĩ đã nhổ một cái răng.
neck|dt|cổ|2727|A1|He wore a scarf around his *neck*.|Anh ấy quàng khăn quanh cổ.
shoulder|dt|vai|2977|A1|She put her bag on her *shoulder*.|Cô ấy đeo túi lên vai.
arm|dt|cánh tay|2669|A1|He broke his *arm* playing football.|Anh ấy gãy tay khi đá bóng.
hand|dt|bàn tay|2928|A1|Raise your *hand* if you know.|Ai biết thì giơ tay.
back|dt|lưng|2748|A1|My *back* hurts after work.|Sau giờ làm lưng tôi đau.
leg|dt|chân|8666|A1|The dog hurt its *leg*.|Con chó bị đau chân.
knee|dt|đầu gối|2810|A1|She fell and cut her *knee*.|Cô bé ngã trầy đầu gối.
bone|dt|xương|2972|A1|The dog buried its *bone*.|Con chó chôn khúc xương.
heart|dt|tim|2715|A1|My *heart* beats fast when I run.|Tim tôi đập nhanh khi chạy.
brain|dt|não|2696|A1|Sleep is good for the *brain*.|Ngủ tốt cho não.
lip|dt|môi|2953|A2|She bit her *lip* and said nothing.|Cô ấy cắn môi, không nói gì.
chest|dt|ngực|37164|A2|He felt a pain in his *chest*.|Ông ấy thấy đau ở ngực.
stomach|dt|bụng, dạ dày|3309|A2|Don't swim on a full *stomach*.|Đừng bơi khi bụng no.
toe|dt|ngón chân|26035|A2|I hit my *toe* on the chair.|Tôi vấp ngón chân vào ghế.
ankle|dt|mắt cá chân|3405|A2|He twisted his *ankle* on the stairs.|Anh ấy trẹo mắt cá chân ở cầu thang.
blood|dt|máu|2803|A2|There was *blood* on his shirt.|Trên áo anh ấy có máu.
cheek|dt|má|2919|A2|He kissed her on the *cheek*.|Anh ấy hôn lên má cô.
chin|dt|cằm|2991|A2|He has a small scar on his *chin*.|Anh ấy có vết sẹo nhỏ ở cằm.
tongue|dt|lưỡi|2944|B1|I burned my *tongue* on the soup.|Tôi bị bỏng lưỡi vì canh nóng.
elbow|dt|khuỷu tay|2707|B1|Take your *elbows* off the table.|Đừng chống khuỷu tay lên bàn.
finger|dt|ngón tay|3298|B1|She wears a ring on that *finger*.|Cô ấy đeo nhẫn ở ngón tay đó.
thumb|dt|ngón cái|7799|B1|The baby is sucking his *thumb*.|Em bé đang mút ngón tay cái.
nail|dt|móng tay|2783|B1|I broke a *nail* opening the box.|Tôi gãy móng tay khi mở hộp.
foot|dt|bàn chân|25327|B1|My left *foot* is bigger than my right.|Bàn chân trái của tôi to hơn chân phải.
heel|dt|gót chân|3399|B1|These shoes hurt my *heel*.|Đôi giày này làm đau gót chân tôi.
wrist|dt|cổ tay|2904|B1|She wears a watch on her left *wrist*.|Cô ấy đeo đồng hồ ở cổ tay trái.
skin|dt|da|2840|B1|Sunscreen protects your *skin*.|Kem chống nắng bảo vệ da.
lung|dt|phổi|8365|B1|Smoking damages the *lungs*.|Hút thuốc làm hại phổi.
liver|dt|gan|2980|B1|Alcohol is bad for your *liver*.|Rượu có hại cho gan.
muscle|dt|cơ bắp|2891|B1|I pulled a *muscle* at the gym.|Tôi bị căng cơ ở phòng tập.
skeleton|dt|bộ xương|5727|B1|An adult *skeleton* has 206 bones.|Bộ xương người lớn có 206 chiếc xương.
forehead|dt|trán|3326|B1|She put a cold towel on his *forehead*.|Cô ấy đắp khăn lạnh lên trán anh.
beard|dt|râu quai nón|2657|B1|My grandfather has a white *beard*.|Ông tôi có râu quai nón trắng.
kidney|dt|thận|8325|B2|He gave a *kidney* to his brother.|Anh ấy hiến một quả thận cho em trai.
eyebrow|dt|lông mày|3011|B2|She raised one *eyebrow* in surprise.|Cô ấy nhướng một bên lông mày vì ngạc nhiên.
eyelash|dt|lông mi|8319|B2|There is an *eyelash* on your cheek.|Có một sợi lông mi trên má bạn.
mustache|dt|ria mép|2661|B2|He shaved off his *mustache*.|Anh ấy cạo ria mép rồi.
throat|dt|cổ họng|3332|B2|I have a sore *throat*.|Tôi bị đau họng.
jaw|dt|hàm|37473|B2|The dentist looked at his *jaw*.|Nha sĩ xem hàm của anh ấy.
spine|dt|cột sống|16619|B2|Sit up straight to protect your *spine*.|Ngồi thẳng để bảo vệ cột sống.
`);

export const sucKhoe = bo("suc-khoe", "Sức khỏe", "con-nguoi", 2467, `
doctor|dt|bác sĩ|2467|A1|You should see a *doctor*.|Bạn nên đi khám bác sĩ.
nurse|dt|y tá|35239|A1|The *nurse* took my temperature.|Y tá đo nhiệt độ cho tôi.
hospital|dt|bệnh viện|3116|A1|She was in the *hospital* for a week.|Cô ấy nằm viện một tuần.
medicine|dt|thuốc|8163|A1|Take this *medicine* after meals.|Uống thuốc này sau bữa ăn.
sick|tt|ốm|3308|A1|He stayed home because he was *sick*.|Cậu ấy ở nhà vì ốm.
healthy|tt|khỏe mạnh|12293|A1|Vegetables keep you *healthy*.|Rau giúp bạn khỏe mạnh.
headache|dt|đau đầu|28651|A1|Loud music gives me a *headache*.|Nhạc to làm tôi đau đầu.
fever|dt|sốt|5470|A1|The child has a high *fever*.|Đứa bé sốt cao.
breathe|đt|thở|34409|A1|*Breathe* in slowly through your nose.|Hít vào từ từ bằng mũi.
dentist|dt|nha sĩ|2733|A2|I go to the *dentist* twice a year.|Tôi đi nha sĩ hai lần một năm.
pill|dt|viên thuốc|15000|A2|Swallow the *pill* with water.|Nuốt viên thuốc với nước.
patient|dt|bệnh nhân|27933|A2|A good teacher is *patient*.|Giáo viên giỏi thì kiên nhẫn.
toothache|dt|đau răng|10263|A2|She has a bad *toothache*.|Cô ấy bị đau răng nặng.
stomachache|dt|đau bụng|39664|A2|He ate too much and got a *stomachache*.|Cậu ấy ăn nhiều quá nên đau bụng.
diet|dt|chế độ ăn|11239|A2|A good *diet* includes fruit.|Chế độ ăn tốt có trái cây.
exercise|dt|việc tập thể dục|10156|A2|I do *exercise* for thirty minutes a day.|Tôi tập thể dục ba mươi phút mỗi ngày.
wheelchair|dt|xe lăn|6212|A2|There is a ramp for *wheelchairs*.|Có lối dốc cho xe lăn.
psychologist|dt|nhà tâm lý học|3377|A2|She talked to a *psychologist* about her stress.|Cô ấy nói chuyện với nhà tâm lý về sự căng thẳng.
dizzy|tt|chóng mặt|2464|A2|I feel *dizzy* when I stand up too fast.|Đứng dậy nhanh quá là tôi chóng mặt.
pharmacy|dt|hiệu thuốc|3313|B1|Is there a *pharmacy* near here?|Gần đây có hiệu thuốc nào không?
ambulance|dt|xe cứu thương|2251|B1|Call an *ambulance* right now!|Gọi xe cứu thương ngay!
pain|dt|cơn đau|2367|B1|Where do you feel the *pain*?|Bạn thấy đau ở đâu?
cough|đt|ho|3406|B1|Cover your mouth when you *cough*.|Che miệng khi ho.
flu|dt|bệnh cúm|5479|B1|Half the class has the *flu*.|Nửa lớp bị cúm.
allergy|dt|dị ứng|5372|B1|She has an *allergy* to nuts.|Cô ấy bị dị ứng với các loại hạt.
injury|dt|chấn thương|5484|B1|The player left the game with a knee *injury*.|Cầu thủ rời sân vì chấn thương đầu gối.
wound|dt|vết thương|5484|B1|Clean the *wound* with water first.|Rửa vết thương bằng nước trước.
bandage|dt|băng gạc|6243|B1|The nurse put a *bandage* on my arm.|Y tá băng tay cho tôi.
surgery|dt|ca phẫu thuật|38063|B1|He needs *surgery* on his eye.|Ông ấy cần phẫu thuật mắt.
operation|dt|ca mổ|27925|B1|The *operation* took three hours.|Ca mổ kéo dài ba tiếng.
virus|dt|vi rút|24459|B1|The *virus* spreads through the air.|Vi rút lây qua không khí.
infection|dt|sự nhiễm trùng||B1|The cut caused an *infection*.|Vết cắt gây nhiễm trùng.
disease|dt|bệnh|11252|B1|Doctors found a cure for the *disease*.|Bác sĩ đã tìm ra cách chữa căn bệnh này.
cancer|dt|ung thư||B1|Smoking can cause *cancer*.|Hút thuốc có thể gây ung thư.
surgeon|dt|bác sĩ phẫu thuật|3187|B1|The *surgeon* washed her hands carefully.|Bác sĩ phẫu thuật rửa tay kỹ.
symptom|dt|triệu chứng||B1|A cough is a common *symptom* of a cold.|Ho là triệu chứng thường gặp của cảm lạnh.
treatment|dt|sự điều trị||B1|The *treatment* lasts six weeks.|Đợt điều trị kéo dài sáu tuần.
recover|đt|hồi phục||B1|It took him a month to *recover*.|Anh ấy mất một tháng để hồi phục.
first aid|dt|sơ cứu||B1|Everyone should learn basic *first aid*.|Ai cũng nên học sơ cứu cơ bản.
sneeze|đt|hắt hơi|36149|B2|Dust makes me *sneeze*.|Bụi làm tôi hắt hơi.
vaccine|dt|vắc xin|30073|B2|This *vaccine* protects you from the flu.|Vắc xin này giúp bạn phòng cúm.
bacteria|dt|vi khuẩn|23787|B2|Washing your hands removes *bacteria*.|Rửa tay giúp loại bỏ vi khuẩn.
diabetes|dt|bệnh tiểu đường|28245|B2|People with *diabetes* must watch their sugar.|Người bị tiểu đường phải để ý lượng đường.
vitamin|dt|vitamin|36504|B2|Oranges are full of *vitamin* C.|Cam có nhiều vitamin C.
thermometer|dt|nhiệt kế|32051|B2|Put the *thermometer* under your arm.|Kẹp nhiệt kế vào nách.
crutch|dt|cái nạng|8361|B2|He walked with a *crutch* for a month.|Anh ấy chống nạng suốt một tháng.
stretcher|dt|cái cáng|5937|B2|They carried him out on a *stretcher*.|Họ khiêng anh ấy ra bằng cáng.
syringe|dt|ống tiêm|2960|B2|The nurse filled the *syringe*.|Y tá lấy thuốc vào ống tiêm.
injection|dt|mũi tiêm|5601|B2|The *injection* only hurts for a second.|Mũi tiêm chỉ đau một giây thôi.
obesity|dt|béo phì|10205|B2|*Obesity* is a growing problem in cities.|Béo phì là vấn đề ngày càng lớn ở thành phố.
epidemic|dt|dịch bệnh|30987|B2|Schools closed during the *epidemic*.|Trường học đóng cửa trong đợt dịch.
stethoscope|dt|ống nghe của bác sĩ|6000|C1|The doctor listened with a *stethoscope*.|Bác sĩ nghe bằng ống nghe.
insomnia|dt|chứng mất ngủ|31276|C1|Coffee at night makes my *insomnia* worse.|Uống cà phê buổi tối làm chứng mất ngủ của tôi nặng hơn.
`);
