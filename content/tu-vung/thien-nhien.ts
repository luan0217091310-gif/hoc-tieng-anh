import { bo } from "./khuon.ts";

export const vatNuoi = bo("vat-nuoi", "Động vật trong nhà và nông trại", "thien-nhien", 3337, `
dog|dt|con chó|7202|A1|My *dog* follows me everywhere.|Con chó của tôi theo tôi khắp nơi.
cat|dt|con mèo|9879|A1|The *cat* is asleep on my bed.|Con mèo đang ngủ trên giường tôi.
bird|dt|con chim|2490|A1|A *bird* is singing outside.|Có con chim đang hót ngoài kia.
rabbit|dt|con thỏ|2351|A1|The *rabbit* ate all our carrots.|Con thỏ ăn hết cà rốt của chúng tôi.
mouse|dt|con chuột|2546|A1|A *mouse* ran across the floor.|Một con chuột chạy ngang sàn nhà.
horse|dt|con ngựa|2294|A1|He learned to ride a *horse* last summer.|Hè năm ngoái anh ấy học cưỡi ngựa.
cow|dt|con bò|2609|A1|The *cows* are eating grass.|Đàn bò đang ăn cỏ.
pig|dt|con lợn|24972|A1|The farmer has twenty *pigs*.|Bác nông dân có hai mươi con lợn.
sheep|dt|con cừu|2489|A1|We counted the *sheep* on the hill.|Chúng tôi đếm cừu trên đồi.
turkey|dt|gà tây|2509|A1|They cook a *turkey* every November.|Tháng Mười một nào họ cũng nấu gà tây.
bee|dt|con ong|2239|A1|A *bee* landed on the flower.|Con ong đậu lên bông hoa.
pet|dt|thú cưng|25654|A1|Do you have a *pet*?|Bạn có nuôi thú cưng không?
farm|dt|nông trại|3337|A1|We visited a *farm* last weekend.|Cuối tuần trước chúng tôi đi thăm nông trại.
farmer|dt|nông dân|3338|A1|The *farmer* gets up before sunrise.|Người nông dân dậy trước khi mặt trời mọc.
hamster|dt|chuột hamster|3346|A2|His *hamster* runs in the wheel all night.|Con hamster của cậu ấy chạy vòng quay cả đêm.
hen|dt|gà mái|2403|A2|The *hen* laid an egg this morning.|Sáng nay con gà mái đẻ trứng.
rooster|dt|gà trống|2404|A2|The *rooster* wakes us at five.|Con gà trống đánh thức chúng tôi lúc năm giờ.
duck|dt|con vịt|28479|A2|A *duck* is swimming in the pond.|Một con vịt đang bơi trong ao.
feather|dt|lông vũ|5545|A2|She found a blue *feather* in the garden.|Cô bé nhặt được chiếc lông vũ xanh trong vườn.
parrot|dt|con vẹt|2934|B1|The *parrot* can say hello.|Con vẹt biết nói xin chào.
goldfish|dt|cá vàng|6882|B1|She has two *goldfish* in a small tank.|Cô bé có hai con cá vàng trong bể nhỏ.
bull|dt|bò đực|2595|B1|Stay away from the *bull*.|Tránh xa con bò đực ra.
lamb|dt|cừu non|34078|B1|The *lamb* is only two days old.|Con cừu non mới hai ngày tuổi.
chick|dt|gà con|34076|B1|The *chick* is small and yellow.|Con gà con bé xíu, vàng óng.
puppy|dt|chó con||B1|The *puppy* chewed my shoes.|Con chó con gặm giày của tôi.
kitten|dt|mèo con|34082|B1|The *kitten* is afraid of the big dog.|Mèo con sợ con chó to.
stable|dt|chuồng ngựa|26840|B1|He cleaned the *stable* and fed the horses.|Anh ấy dọn chuồng và cho ngựa ăn.
cage|dt|cái lồng|5494|B1|The bird flew out of its *cage*.|Con chim bay ra khỏi lồng.
wing|dt|cái cánh|5368|B1|The bird has a broken *wing*.|Con chim bị gãy cánh.
fur|dt|bộ lông thú|7205|B1|This rabbit has soft white *fur*.|Con thỏ này có bộ lông trắng mềm.
horn|dt|cái sừng|5978|B1|The goat has two long *horns*.|Con dê có hai cái sừng dài.
veterinarian|dt|bác sĩ thú y|11392|B1|We took the cat to the *veterinarian*.|Chúng tôi đưa mèo đến bác sĩ thú y.
tractor|dt|máy kéo|2600|B1|The *tractor* is too big for this road.|Máy kéo quá to so với con đường này.
pony|dt|ngựa lùn|8324|B1|The little girl rode a *pony*.|Cô bé cưỡi ngựa lùn.
goat|dt|con dê|25887|B2|The *goat* climbed onto the wall.|Con dê leo lên tường.
donkey|dt|con lừa|2291|B2|The *donkey* carried our bags.|Con lừa chở hành lý cho chúng tôi.
barn|dt|nhà kho nông trại|27810|B2|The hay is in the *barn*.|Cỏ khô ở trong nhà kho.
nest|dt|cái tổ|7173|B2|There are three eggs in the *nest*.|Trong tổ có ba quả trứng.
tail|dt|cái đuôi|5967|B2|The dog is wagging its *tail*.|Con chó đang vẫy đuôi.
paw|dt|bàn chân thú||B2|The cat is licking its *paw*.|Con mèo đang liếm chân.
beak|dt|cái mỏ|5538|B2|The parrot picked up the nut with its *beak*.|Con vẹt gắp hạt bằng mỏ.
leash|dt|dây dắt chó||B2|Keep your dog on a *leash* in the park.|Vào công viên phải dắt chó bằng dây.
bark|đt|sủa|7139|B2|Dogs *bark* at strangers.|Chó sủa người lạ.
buffalo|dt|con trâu||B2|The *buffalo* rested in the mud.|Con trâu nằm nghỉ trong bùn.
goose|dt|con ngỗng|2878|C1|The *goose* chased the children.|Con ngỗng đuổi bọn trẻ.
aquarium|dt|bể cá|5360|C1|He cleans the *aquarium* every month.|Tháng nào anh ấy cũng lau bể cá.
pigeon|dt|chim bồ câu|25293|C1|An old man was feeding the *pigeons*.|Một ông cụ đang cho chim bồ câu ăn.
`);

export const thuHoang = bo("thu-hoang", "Động vật hoang dã", "thien-nhien", 25187, `
lion|dt|sư tử|25187|A1|The *lion* sleeps most of the day.|Sư tử ngủ gần như cả ngày.
tiger|dt|con hổ|2590|A1|There are very few wild *tigers* left.|Hổ hoang dã còn rất ít.
monkey|dt|con khỉ|2477|A1|A *monkey* stole her glasses.|Một con khỉ lấy trộm kính của cô ấy.
bear|dt|con gấu|2868|A1|The *bear* was looking for food.|Con gấu đang tìm thức ăn.
bat|dt|con dơi|2903|A1|A *bat* sleeps upside down.|Con dơi ngủ treo ngược.
snake|dt|con rắn|2568|A1|There's a *snake* in the grass!|Có rắn trong bụi cỏ!
frog|dt|con ếch|28473|A1|The *frog* jumped into the pond.|Con ếch nhảy xuống ao.
butterfly|dt|con bướm|2465|A1|A *butterfly* landed on my hand.|Một con bướm đậu lên tay tôi.
fly|dt|con ruồi|2478|A1|There's a *fly* in my soup.|Có con ruồi trong bát canh của tôi.
elephant|dt|con voi|2372|A2|An *elephant* never forgets.|Con voi không bao giờ quên.
panda|dt|gấu trúc|2869|A2|A *panda* eats bamboo all day.|Gấu trúc ăn tre cả ngày.
koala|dt|gấu koala|2954|A2|A *koala* sleeps twenty hours a day.|Gấu koala ngủ hai mươi tiếng một ngày.
squirrel|dt|con sóc|2257|A2|The *squirrel* hid a nut under the tree.|Con sóc giấu hạt dưới gốc cây.
lizard|dt|thằn lằn|2949|A2|A small *lizard* is on the wall.|Có con thằn lằn nhỏ trên tường.
shark|dt|cá mập|2589|A2|A *shark* can smell blood from far away.|Cá mập ngửi thấy mùi máu từ xa.
dinosaur|dt|khủng long|2738|A2|My son knows the name of every *dinosaur*.|Con trai tôi biết tên mọi loài khủng long.
gorilla|dt|khỉ đột|2410|B1|The *gorilla* looked straight at us.|Con khỉ đột nhìn thẳng vào chúng tôi.
giraffe|dt|hươu cao cổ|2437|B1|The *giraffe* ate leaves from the top of the tree.|Hươu cao cổ ăn lá trên ngọn cây.
camel|dt|lạc đà|8522|B1|A *camel* can live for days without water.|Lạc đà sống được nhiều ngày không cần nước.
turtle|dt|con rùa|10241|B1|The *turtle* crossed the road very slowly.|Con rùa qua đường rất chậm.
whale|dt|cá voi|2268|B1|We saw a *whale* from the boat.|Từ trên thuyền chúng tôi thấy một con cá voi.
dolphin|dt|cá heo|2732|B1|The *dolphins* swam next to our boat.|Đàn cá heo bơi cạnh thuyền chúng tôi.
octopus|dt|bạch tuộc|3379|B1|An *octopus* has eight arms.|Bạch tuộc có tám xúc tu.
ant|dt|con kiến|2425|B1|There are *ants* in the sugar.|Trong đường có kiến.
spider|dt|con nhện|2254|B1|She screamed when she saw the *spider*.|Cô ấy hét lên khi thấy con nhện.
mosquito|dt|con muỗi|2479|B1|A *mosquito* kept me awake all night.|Con muỗi làm tôi mất ngủ cả đêm.
ladybug|dt|con bọ rùa|2924|B1|The *ladybug* is red with black spots.|Con bọ rùa màu đỏ có chấm đen.
lobster|dt|tôm hùm|2947|B1|They ordered *lobster* for her birthday.|Họ gọi tôm hùm mừng sinh nhật cô ấy.
starfish|dt|sao biển|3310|B1|We found a *starfish* on the beach.|Chúng tôi thấy con sao biển trên bãi cát.
beaver|dt|con hải ly|7055|B1|The *beaver* built a dam across the stream.|Con hải ly đắp đập ngang suối.
cockroach|dt|con gián|4617|B1|There's a *cockroach* under the sink!|Có con gián dưới bồn rửa!
wolf|dt|chó sói|5892|B2|We heard a *wolf* at night.|Ban đêm chúng tôi nghe tiếng sói.
fox|dt|con cáo|2623|B2|A *fox* got into the hen house.|Con cáo lọt vào chuồng gà.
deer|dt|con hươu|3263|B2|A *deer* ran across the road.|Một con hươu chạy ngang đường.
zebra|dt|ngựa vằn|2324|B2|Every *zebra* has different stripes.|Mỗi con ngựa vằn có vằn khác nhau.
hippopotamus|dt|hà mã|2424|B2|A *hippopotamus* stays in the water all day.|Hà mã ở dưới nước cả ngày.
rhinoceros|dt|tê giác|2550|B2|The *rhinoceros* has very thick skin.|Tê giác có da rất dày.
kangaroo|dt|chuột túi|2313|B2|The *kangaroo* carries its baby in a pouch.|Chuột túi mang con trong túi.
crocodile|dt|cá sấu|2343|B2|Don't swim here; there are *crocodiles*.|Đừng bơi ở đây, có cá sấu.
jellyfish|dt|con sứa|2920|B2|A *jellyfish* stung him on the leg.|Con sứa chích vào chân anh ấy.
seal|dt|hải cẩu|2397|B2|The *seal* is lying on the rocks.|Con hải cẩu đang nằm trên đá.
penguin|dt|chim cánh cụt|3243|B2|A *penguin* can swim but can't fly.|Chim cánh cụt biết bơi nhưng không biết bay.
owl|dt|con cú|2671|B2|The *owl* hunts at night.|Con cú săn mồi ban đêm.
eagle|dt|đại bàng|2638|B2|An *eagle* has excellent eyesight.|Đại bàng có thị lực rất tốt.
ostrich|dt|đà điểu|2650|B2|An *ostrich* runs faster than a horse.|Đà điểu chạy nhanh hơn ngựa.
swan|dt|thiên nga|2337|B2|Two white *swans* live on this lake.|Hai con thiên nga trắng sống ở hồ này.
flamingo|dt|chim hồng hạc|3316|B2|The *flamingo* stood on one leg.|Chim hồng hạc đứng một chân.
worm|dt|con giun|28485|B2|The bird pulled a *worm* from the ground.|Con chim kéo con giun lên khỏi đất.
scorpion|dt|bọ cạp|8564|B2|Check your shoes for *scorpions*.|Kiểm tra xem trong giày có bọ cạp không.
leopard|dt|con báo|2942|B2|The *leopard* carried its food up a tree.|Con báo tha mồi lên cây.
caterpillar|dt|sâu bướm|16727|B2|The *caterpillar* will become a butterfly.|Con sâu bướm sẽ hóa thành bướm.
dragonfly|dt|chuồn chuồn|9066|B2|A *dragonfly* is flying low over the water.|Một con chuồn chuồn bay thấp trên mặt nước.
hedgehog|dt|con nhím|26829|C1|The *hedgehog* rolled into a ball.|Con nhím cuộn tròn lại.
snail|dt|ốc sên|2685|C1|A *snail* carries its house on its back.|Ốc sên cõng nhà trên lưng.
peacock|dt|con công|13348|C1|The *peacock* opened its beautiful tail.|Con công xòe chiếc đuôi tuyệt đẹp.
`);

export const cayCo = bo("cay-co", "Cây cối và phong cảnh", "thien-nhien", 2666, `
tree|dt|cái cây|3057|A1|There is a big *tree* in front of my house.|Trước nhà tôi có một cái cây to.
flower|dt|bông hoa|3102|A1|She put a *flower* in her hair.|Cô ấy cài một bông hoa lên tóc.
leaf|dt|chiếc lá|5077|A1|A yellow *leaf* fell on the table.|Một chiếc lá vàng rơi xuống bàn.
grass|dt|cỏ|3113|A1|The cows are eating *grass*.|Mấy con bò đang ăn cỏ.
rose|dt|hoa hồng|3151|A1|He gave his wife a red *rose*.|Anh ấy tặng vợ một bông hoa hồng đỏ.
mountain|dt|ngọn núi|2909|A1|We climbed the *mountain* in three hours.|Chúng tôi leo ngọn núi trong ba tiếng.
hill|dt|quả đồi|38728|A1|Their house is on top of a *hill*.|Nhà họ nằm trên đỉnh một quả đồi.
river|dt|con sông|2811|A1|The *river* runs through the city.|Con sông chảy qua thành phố.
sea|dt|biển|2925|A1|The *sea* is very calm this morning.|Sáng nay biển rất lặng.
beach|dt|bãi biển|2826|A1|The children are playing on the *beach*.|Bọn trẻ đang chơi trên bãi biển.
island|dt|hòn đảo|24127|A1|You can only reach the *island* by boat.|Chỉ đi thuyền mới tới được hòn đảo.
stone|dt|hòn đá|6594|A1|He threw a *stone* into the lake.|Anh ấy ném một hòn đá xuống hồ.
field|dt|cánh đồng|2683|A1|The farmer is working in the *field*.|Bác nông dân đang làm việc ngoài cánh đồng.
pick|đt|hái|7227|A1|We *pick* apples every October.|Tháng Mười nào chúng tôi cũng hái táo.
branch|dt|cành cây|7224|A2|A bird is sitting on the *branch*.|Một con chim đang đậu trên cành cây.
root|dt|rễ cây|3148|A2|The *root* of this tree goes very deep.|Rễ của cây này ăn rất sâu.
seed|dt|hạt giống|8689|A2|Plant the *seed* and water it every day.|Gieo hạt giống rồi tưới nước mỗi ngày.
sunflower|dt|hoa hướng dương|11274|A2|The *sunflower* turns to face the sun.|Hoa hướng dương quay về phía mặt trời.
cactus|dt|cây xương rồng|3070|A2|A *cactus* needs very little water.|Cây xương rồng cần rất ít nước.
bush|dt|bụi cây|30241|A2|The cat is hiding behind the *bush*.|Con mèo đang nấp sau bụi cây.
forest|dt|khu rừng|2666|A2|Many animals live in this *forest*.|Nhiều loài vật sống trong khu rừng này.
valley|dt|thung lũng|6238|A2|A small village lies in the *valley*.|Một ngôi làng nhỏ nằm trong thung lũng.
lake|dt|cái hồ|6022|A2|We went fishing on the *lake*.|Chúng tôi đi câu cá trên hồ.
desert|dt|sa mạc|2734|A2|It almost never rains in the *desert*.|Ở sa mạc hầu như không bao giờ mưa.
rock|dt|tảng đá|28585|A2|We sat on a big *rock* and rested.|Chúng tôi ngồi nghỉ trên một tảng đá lớn.
wave|dt|con sóng|4706|A2|A huge *wave* hit the boat.|Một con sóng lớn ập vào thuyền.
coast|dt|bờ biển||A2|They drove along the *coast* for two days.|Họ lái xe dọc bờ biển suốt hai ngày.
harvest|dt|vụ thu hoạch||A2|The rice *harvest* was good this year.|Vụ thu hoạch lúa năm nay được mùa.
daisy|dt|hoa cúc|3127|B1|She picked a white *daisy* from the garden.|Cô ấy hái một bông hoa cúc trắng trong vườn.
palm tree|dt|cây cọ|3138|B1|We sat under a *palm tree* near the water.|Chúng tôi ngồi dưới gốc cây cọ gần mép nước.
jungle|dt|rừng rậm|3385|B1|Tigers live deep in the *jungle*.|Hổ sống sâu trong rừng rậm.
ocean|dt|đại dương||B1|The *ocean* covers most of our planet.|Đại dương bao phủ phần lớn hành tinh.
waterfall|dt|thác nước|5951|B1|You can hear the *waterfall* from here.|Từ đây bạn nghe được tiếng thác nước.
cave|dt|hang động|2729|B1|It was cold and dark inside the *cave*.|Trong hang động vừa lạnh vừa tối.
volcano|dt|núi lửa|6247|B1|Smoke was coming out of the *volcano*.|Khói bốc lên từ núi lửa.
sand|dt|cát|4565|B1|There is *sand* in my shoes.|Có cát trong giày tôi.
cliff|dt|vách đá|8007|B1|Don't stand so close to the *cliff*.|Đừng đứng gần vách đá thế.
stream|dt|con suối|23757|B1|The water in the *stream* is very clear.|Nước con suối rất trong.
pond|dt|cái ao|39264|B1|There are goldfish in the *pond*.|Trong cái ao có cá vàng.
plant|đt|trồng|2828|B1|We *plant* vegetables in the spring.|Chúng tôi trồng rau vào mùa xuân.
bamboo|dt|cây tre|21413|B1|Pandas eat *bamboo* all day.|Gấu trúc ăn tre cả ngày.
moss|dt|rêu|28843|B1|The old wall is covered with *moss*.|Bức tường cũ phủ đầy rêu.
tulip|dt|hoa tuy líp|3163|B2|A red *tulip* opened this morning.|Một bông tuy líp đỏ nở sáng nay.
pine|dt|cây thông|3216|B2|The *pine* stays green all winter.|Cây thông xanh suốt mùa đông.
glacier|dt|sông băng||B2|The *glacier* gets smaller every year.|Sông băng nhỏ lại mỗi năm.
wheat|dt|lúa mì|7285|B2|Bread is made from *wheat*.|Bánh mì làm từ lúa mì.
soil|dt|đất trồng|3160|B2|Tomatoes grow well in this *soil*.|Cà chua mọc tốt trên loại đất này.
petal|dt|cánh hoa|34063|C1|A pink *petal* fell from the flower.|Một cánh hoa màu hồng rơi xuống.
thorn|dt|cái gai||C1|A *thorn* cut my finger.|Một cái gai làm xước ngón tay tôi.
`);

export const thoiTiet = bo("thoi-tiet", "Thời tiết và bầu trời", "thien-nhien", 2986, `
sun|dt|mặt trời|2798|A1|The *sun* rises in the east.|Mặt trời mọc ở hướng đông.
moon|dt|mặt trăng|2933|A1|The *moon* is very bright tonight.|Tối nay mặt trăng rất sáng.
star|dt|ngôi sao|2752|A1|I can see only one *star* in the sky.|Tôi chỉ thấy một ngôi sao trên trời.
sky|dt|bầu trời|38270|A1|There isn't a cloud in the *sky*.|Trên bầu trời không có gợn mây nào.
cloud|dt|đám mây|2883|A1|That *cloud* looks like a rabbit.|Đám mây kia trông như con thỏ.
rain|dt|mưa|3123|A1|The *rain* stopped after lunch.|Sau bữa trưa thì mưa tạnh.
snow|dt|tuyết|3135|A1|The roads are covered with *snow*.|Đường phủ đầy tuyết.
wind|dt|gió|23731|A1|The *wind* blew my hat away.|Gió thổi bay mũ của tôi.
hot|tt|nóng|2300|A1|It's too *hot* to walk outside.|Trời nóng quá, không đi bộ ngoài đường nổi.
cold|tt|lạnh|4652|A1|Put on a coat, it's *cold* today.|Mặc áo khoác vào, hôm nay lạnh đấy.
warm|tt|ấm|8521|A1|It's *warm* and dry in here.|Trong này ấm và khô ráo.
cool|tt|mát|27735|A1|The evenings are *cool* in October.|Buổi tối tháng Mười trời mát.
sunny|tt|nắng|2796|A1|It's a *sunny* day, let's go out.|Hôm nay trời nắng, ra ngoài đi.
cloudy|tt|nhiều mây|2882|A1|It was *cloudy* all morning.|Cả buổi sáng trời nhiều mây.
rainy|tt|có mưa|2936|A1|I like staying home on *rainy* days.|Tôi thích ở nhà vào những ngày có mưa.
dry|tt|khô|4741|A1|The clothes are *dry* now.|Quần áo khô rồi.
spring|dt|mùa xuân|5553|A1|Flowers open in the *spring*.|Hoa nở vào mùa xuân.
summer|dt|mùa hè|5604|A1|We go to the beach every *summer*.|Mùa hè nào chúng tôi cũng đi biển.
winter|dt|mùa đông|5493|A1|It gets dark early in *winter*.|Mùa đông trời tối sớm.
storm|dt|cơn bão|2814|A2|The *storm* broke many trees.|Cơn bão làm gãy nhiều cây.
fog|dt|sương mù|35049|A2|I can't see the road in this *fog*.|Sương mù thế này tôi không thấy đường.
flood|dt|lũ lụt|4669|A2|The *flood* damaged fifty houses.|Trận lũ lụt làm hư năm mươi ngôi nhà.
earthquake|dt|động đất|4755|A2|The *earthquake* lasted ten seconds.|Trận động đất kéo dài mười giây.
windy|tt|có gió|2779|A2|It's very *windy* near the sea.|Gần biển trời rất nhiều gió.
wet|tt|ướt|4697|A2|My shoes are *wet* from the rain.|Giày tôi ướt vì mưa.
autumn|dt|mùa thu|5531|A2|The leaves turn yellow in *autumn*.|Lá chuyển vàng vào mùa thu.
temperature|dt|nhiệt độ|34898|A2|The *temperature* will drop tonight.|Tối nay nhiệt độ sẽ giảm.
snowman|dt|người tuyết|3131|A2|The kids made a *snowman* in the yard.|Bọn trẻ đắp người tuyết ngoài sân.
shadow|dt|cái bóng|6649|A2|The tree makes a long *shadow* on the grass.|Cái cây đổ bóng dài trên cỏ.
thunder|dt|tiếng sấm|3225|B1|The dog is afraid of *thunder*.|Con chó sợ tiếng sấm.
lightning|dt|tia chớp|34545|B1|The *lightning* lit up the whole street.|Tia chớp làm sáng cả con phố.
hurricane|dt|bão lớn|8606|B1|People left the coast before the *hurricane*.|Mọi người rời bờ biển trước khi bão lớn tới.
tornado|dt|lốc xoáy|5598|B1|The *tornado* lifted a car off the ground.|Lốc xoáy nhấc bổng một chiếc ô tô.
season|dt|mùa|5464|B1|Which *season* do you like best?|Bạn thích mùa nào nhất?
sunrise|dt|bình minh|11477|B1|We got up early to watch the *sunrise*.|Chúng tôi dậy sớm ngắm bình minh.
sunset|dt|hoàng hôn|3176|B1|The *sunset* turned the sky orange.|Hoàng hôn nhuộm cam cả bầu trời.
frost|dt|sương giá|25153|B1|There was *frost* on the car window.|Có sương giá trên kính xe.
humid|tt|ẩm ướt||B1|Summers here are hot and *humid*.|Mùa hè ở đây nóng và ẩm ướt.
forecast|dt|dự báo|24721|B1|The *forecast* says it will rain tomorrow.|Dự báo nói mai trời mưa.
climate|dt|khí hậu||B1|This country has a mild *climate*.|Nước này có khí hậu ôn hòa.
rainbow|dt|cầu vồng|2986|B2|A *rainbow* appeared after the rain.|Sau cơn mưa hiện ra một cầu vồng.
hail|dt|mưa đá|3110|B2|The *hail* broke our car window.|Mưa đá làm vỡ kính xe chúng tôi.
drought|dt|hạn hán|5580|B2|The *drought* killed most of the crops.|Hạn hán làm chết phần lớn hoa màu.
avalanche|dt|lở tuyết|29686|B2|The *avalanche* closed the mountain road.|Vụ lở tuyết làm đường núi phải đóng.
`);
