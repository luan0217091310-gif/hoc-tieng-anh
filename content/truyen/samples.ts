import type { Story } from "./types.ts";

export const samples: Story[] = [
  {
    slug: "qua", level: "A1", collection: "Aesop",
    origin: "The Crow and the Pitcher", en: "A Drink for the Crow", vi: "Ngụm nước của quạ",
    paras: [
      ["It is a hot day. A crow sits in a tree. She is very thirsty.","Trời nóng. Một con quạ đậu trên cây. Nó khát lắm."],
      ["She sees a jug by a wall. There is water in it, but the water is too low. Her beak cannot reach it.","Nó thấy một cái bình gần bức tường. Trong bình có nước nhưng mực nước quá thấp. Mỏ nó không chạm tới được."],
      ["A small stone lies on the ground. The crow picks it up and drops it into the jug. The water goes up a little.","Một viên đá nhỏ nằm dưới đất. Quạ nhặt lên và thả vào bình. Nước dâng lên một chút."],
      ["She gets more stones. One by one, they go into the jug. Now she can drink. What a good day!","Nó đi tìm thêm đá rồi thả từng viên vào bình. Giờ thì nó uống được rồi. Hôm nay thật là một ngày vui!"],
    ],
    vocab: [
      ["crow","con quạ"],
      ["jug","cái bình"],
      ["stone","viên đá"],
      ["thirsty","khát"],
    ],
    questions: [
      ["Where is the crow at first?","In a tree","On a wall","In a boat","Ngay đầu truyện, quạ đậu trên cây."],
      ["What does she need?","Water","Food","A nest","Quạ rất khát nên cần nước."],
      ["Why can't she drink at first?","The water is too low.","The jug is empty.","The water is hot.","Bình có nước nhưng mỏ quạ không với tới."],
      ["What does she put in the jug?","Stones","Leaves","Fruit","Quạ nhặt đá rồi thả vào bình."],
      ["What happens to the water?","It goes up.","It goes away.","It gets cold.","Mỗi viên đá chiếm chỗ trong bình, khiến nước dâng lên."],
    ],
  },
  {
    slug: "cay-khe", level: "B2", collection: "Dân gian Việt Nam",
    origin: "Cây khế", en: "The Weight of Gold", vi: "Sức nặng của vàng",
    paras: [
      ["When the brothers divided their inheritance, the elder took the fields and the house. His younger brother was left with a hut and a single starfruit tree. He carried water to its roots every evening, hoping to sell the fruit at market.","Khi hai anh em chia gia tài, người anh lấy ruộng và nhà. Người em chỉ còn túp lều và một cây khế. Chiều nào anh cũng gánh nước tưới gốc, mong có quả đem ra chợ bán."],
      ["Just as the fruit turned yellow, a great bird landed in the branches. By sunset it had eaten nearly half the crop. The young man asked what he was supposed to live on. To his astonishment, the bird offered gold in exchange and told him to sew a small bag.","Đúng lúc khế chín vàng, một con chim lớn đậu xuống cành. Đến chiều nó đã ăn gần nửa số quả. Người em hỏi mình biết sống bằng gì. Anh vô cùng ngạc nhiên khi chim hứa trả vàng và bảo anh may một cái túi nhỏ."],
      ["At dawn the bird flew him to an island where gold lay among the rocks. He filled his bag, tied it shut and left the rest. Back home, he bought a patch of land and shared his first harvest with his neighbours.","Tờ mờ sáng, chim chở anh tới hòn đảo có vàng nằm giữa những tảng đá. Anh cho vàng đầy túi, buộc lại và để phần còn lại ở đó. Về nhà, anh mua một mảnh đất rồi chia vụ mùa đầu với hàng xóm."],
      ["Hearing the story, the elder brother traded his house and fields for the tree. When the bird returned, he received the same instructions. He stitched an enormous sack instead, checking every seam twice. He even filled his pockets on the island.","Nghe chuyện, người anh đổi cả nhà lẫn ruộng lấy cây khế. Khi chim trở lại, anh cũng nhận lời dặn như em. Thế nhưng anh khâu một cái bao khổng lồ, kiểm tra từng đường may hai lượt. Lên đảo anh còn nhét vàng đầy túi áo."],
      ["Halfway home, the bird struggled to stay above the waves. It begged him to drop the sack. He held on tighter. A gust tipped the bird sideways, and the man and his gold fell into the sea.","Giữa đường về, chim chật vật bay trên sóng. Nó van anh thả bao xuống. Anh càng ôm chặt hơn. Một cơn gió làm chim nghiêng cánh, cả người lẫn vàng rơi xuống biển."],
    ],
    vocab: [
      ["starfruit","quả khế"],
      ["inheritance","gia tài"],
      ["stitched","đã khâu"],
      ["seam","đường may"],
      ["gust","cơn gió mạnh"],
    ],
    questions: [
      ["What did the younger brother initially plan to sell?","Fruit","Land","Gold","Anh tưới cây để có khế bán ở chợ."],
      ["Why did the bird offer gold?","To pay for the fruit","To buy the hut","To hire a guide","Chim đề nghị trả vàng để đổi lấy số khế đã ăn."],
      ["What did the younger brother do with his first harvest?","He shared it.","He buried it.","He gave it all to the bird.","Anh chia sản phẩm vụ đầu với hàng xóm."],
      ["Which detail first shows that the elder brother ignored the instructions about the bag?","He made a huge sack.","He checked the seams.","He arrived at dawn.","Chim dặn mang túi nhỏ, còn người anh may bao rất to."],
      ["What prevented the elder brother from lightening the load?","His refusal to let go","A broken seam","The lack of a bag","Dù chim van xin, anh vẫn ôm chặt vàng."],
    ],
  },
];
