import { advancedPronunciationClips } from "./phat-am-nang-cao.ts";
import type { Line, Voice } from "./types.ts";

export type PhonemeGroup = "nguyen-am-don" | "nguyen-am-doi" | "phu-am";

export type MouthPos = "truoc" | "giua" | "sau";
export type MouthHeight = "cao" | "vua" | "thap";

/** Thông số giải phẫu để vẽ mặt cắt khẩu miệng riêng cho từng âm. */
export type MouthShape = {
  jaw: "khep" | "vua" | "ha";
  lips: "cang" | "tu-nhien" | "tron" | "cham-moi";
  tonguePos: MouthPos;
  tongueHeight: MouthHeight;
  tip: "tu-nhien" | "giua-rang" | "loi-rang" | "ngac-cung" | "ngac-mem" | "uon-luoi";
  glideTo?: [pos: MouthPos, height: MouthHeight];
  air: "mieng" | "mui" | "bat-hoi" | "xat";
  voiced: boolean;
};

export type PhonemeExample = {
  word: string;
  ipa: string;
  vi: string;
  voice?: Voice;
};

export type Phoneme = {
  id: string;
  symbol: string;
  group: PhonemeGroup;
  nameVi: string;
  voiced: boolean;
  /** Cặp với âm nào nếu là phụ âm cùng vị trí (ví dụ /p/ và /b/). */
  pairWith?: string;
  tongue: string;
  tipVi: string;
  mouth: MouthShape;
  examples: [PhonemeExample, PhonemeExample, PhonemeExample, PhonemeExample];
};

export type PairItem = {
  wordA: string;
  ipaA: string;
  viA: string;
  wordB: string;
  ipaB: string;
  viB: string;
  note: string;
};

export type ConfusionGroup = {
  id: string;
  title: string;
  phonemePair: string;
  whyVi: string;
  items: PairItem[];
};

export const GROUP_LABELS: Record<PhonemeGroup, string> = {
  "nguyen-am-don": "Nguyên âm đơn",
  "nguyen-am-doi": "Nguyên âm đôi",
  "phu-am": "Phụ âm",
};

export const PHONEMES: Phoneme[] = [
  // ================= 12 NGUYÊN ÂM ĐƠN =================
  {
    id: "i-dai",
    symbol: "/iː/",
    group: "nguyen-am-don",
    nameVi: "i dài",
    voiced: true,
    pairWith: "i-ngan",
    tongue: "Nâng phần đầu lưỡi lên sát vòm miệng trước, khóe miệng kéo nhẹ sang hai bên như đang mỉm cười. Giữ âm ngân dài và căng.",
    tipVi: "Người Việt hay đọc quá ngắn như chữ 'i' thường, làm 'sheep' nghe giống 'ship'. Hãy kéo dài hơi thêm nửa nhịp.",
    mouth: { jaw: "khep", lips: "cang", tonguePos: "truoc", tongueHeight: "cao", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "sheep", ipa: "/ʃiːp/", vi: "con cừu" },
      { word: "seat", ipa: "/siːt/", vi: "chỗ ngồi" },
      { word: "green", ipa: "/ɡriːn/", vi: "màu xanh lá" },
      { word: "key", ipa: "/kiː/", vi: "chìa khóa" },
    ],
  },
  {
    id: "i-ngan",
    symbol: "/ɪ/",
    group: "nguyen-am-don",
    nameVi: "i ngắn",
    voiced: true,
    pairWith: "i-dai",
    tongue: "Thả lỏng môi và lưỡi, đầu lưỡi thấp hơn /iː/ một chút và lùi nhẹ về giữa. Phát âm gọn, dứt khoát, hơi pha giữa 'i' và 'ê'.",
    tipVi: "Đừng căng môi khi đọc từ như 'ship' hay 'sit'. Miệng mở hờ tự nhiên và bật thật nhanh.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "ship", ipa: "/ʃɪp/", vi: "con tàu" },
      { word: "sit", ipa: "/sɪt/", vi: "ngồi" },
      { word: "big", ipa: "/bɪɡ/", vi: "to lớn" },
      { word: "milk", ipa: "/mɪlk/", vi: "sữa" },
    ],
  },
  {
    id: "u-ngan",
    symbol: "/ʊ/",
    group: "nguyen-am-don",
    nameVi: "u ngắn",
    voiced: true,
    pairWith: "u-dai",
    tongue: "Thả lỏng môi, chỉ hơi khum tròn nhẹ chứ không chu ra phía trước. Phần sau lưỡi nâng vừa phải và đọc ngắn gọn.",
    tipVi: "Nhiều người đọc 'book' hay 'good' thành 'búc', 'gút' quá căng. Hãy thả lỏng môi, âm nghe hơi lai giữa 'u' và 'ư'.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "sau", tongueHeight: "vua", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "book", ipa: "/bʊk/", vi: "quyển sách" },
      { word: "good", ipa: "/ɡʊd/", vi: "tốt" },
      { word: "foot", ipa: "/fʊt/", vi: "bàn chân" },
      { word: "put", ipa: "/pʊt/", vi: "đặt, để" },
    ],
  },
  {
    id: "u-dai",
    symbol: "/uː/",
    group: "nguyen-am-don",
    nameVi: "u dài",
    voiced: true,
    pairWith: "u-ngan",
    tongue: "Chu môi tròn nhỏ hẳn về phía trước, nâng cao cuống lưỡi về phía ngạc mềm và giữ luồng hơi ngân dài.",
    tipVi: "Cần chu môi rõ và giữ hơi lâu hơn 'u' tiếng Việt để phân biệt 'pool' với 'pull', 'fool' với 'full'.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "sau", tongueHeight: "cao", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "food", ipa: "/fuːd/", vi: "thức ăn" },
      { word: "moon", ipa: "/muːn/", vi: "mặt trăng" },
      { word: "blue", ipa: "/bluː/", vi: "màu xanh dương" },
      { word: "spoon", ipa: "/spuːn/", vi: "cái thìa" },
    ],
  },
  {
    id: "e-ngan",
    symbol: "/e/",
    group: "nguyen-am-don",
    nameVi: "e ngắn",
    voiced: true,
    pairWith: "a-bet",
    tongue: "Mở hàm vừa phải, môi tự nhiên không kéo căng. Mặt lưỡi trước nằm ở độ cao trung bình, phát âm gọn như 'e' tiếng Việt nhưng ngắn hơn.",
    tipVi: "Giữ hàm không hạ quá thấp để phân biệt 'bed' (/e/) với 'bad' (/æ/).",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "bed", ipa: "/bed/", vi: "cái giường" },
      { word: "pen", ipa: "/pen/", vi: "cái bút" },
      { word: "red", ipa: "/red/", vi: "màu đỏ" },
      { word: "head", ipa: "/hed/", vi: "cái đầu" },
    ],
  },
  {
    id: "schwa",
    symbol: "/ə/",
    group: "nguyen-am-don",
    nameVi: "ơ ngắn nhẹ",
    voiced: true,
    pairWith: "o-dai",
    tongue: "Thả lỏng hoàn toàn môi, hàm và lưỡi ở vị trí nghỉ chính giữa khoang miệng. Bật nhẹ một tiếng 'ơ' rất ngắn và không nhấn.",
    tipVi: "Đây là âm xuất hiện nhiều nhất trong tiếng Anh ở các âm tiết không nhấn. Đọc quá rõ hay kéo dài sẽ làm câu bị cứng.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "about", ipa: "/əˈbaʊt/", vi: "về, khoảng" },
      { word: "sofa", ipa: "/ˈsoʊfə/", vi: "ghế sô-pha" },
      { word: "banana", ipa: "/bəˈnænə/", vi: "quả chuối" },
      { word: "teacher", ipa: "/ˈtiːtʃər/", vi: "giáo viên" },
    ],
  },
  {
    id: "o-dai",
    symbol: "/ɜː/",
    group: "nguyen-am-don",
    nameVi: "ơ dài",
    voiced: true,
    pairWith: "schwa",
    tongue: "Lưỡi đặt ở giữa khoang miệng và hơi nâng nhẹ; trong giọng Mỹ đầu lưỡi cong nhẹ lên (không chạm vòm miệng). Ngân dài và rõ.",
    tipVi: "Đừng đọc 'work' thành 'uốc' hay 'bird' thành 'bớt'. Hãy giữ âm 'ơ' dài và sâu trong khoang miệng.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "giua", tongueHeight: "vua", tip: "uon-luoi", air: "mieng", voiced: true },
    examples: [
      { word: "bird", ipa: "/bɜːrd/", vi: "con chim" },
      { word: "work", ipa: "/wɜːrk/", vi: "làm việc" },
      { word: "nurse", ipa: "/nɜːrs/", vi: "y tá" },
      { word: "shirt", ipa: "/ʃɜːrt/", vi: "áo sơ mi" },
    ],
  },
  {
    id: "o-dai-tron",
    symbol: "/ɔː/",
    group: "nguyen-am-don",
    nameVi: "o dài tròn môi",
    voiced: true,
    pairWith: "o-ngan",
    tongue: "Môi khum tròn vừa, đẩy nhẹ ra trước; cuống lưỡi nâng về phía sau và hạ hàm vừa phải để tạo âm 'o' sâu và dài.",
    tipVi: "Phân biệt 'walk' /wɔːk/ với 'work' /wɜːrk/: 'walk' tròn môi rõ tiếng 'o' dài.",
    mouth: { jaw: "vua", lips: "tron", tonguePos: "sau", tongueHeight: "vua", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "door", ipa: "/dɔːr/", vi: "cánh cửa" },
      { word: "call", ipa: "/kɔːl/", vi: "gọi điện" },
      { word: "talk", ipa: "/tɔːk/", vi: "nói chuyện" },
      { word: "four", ipa: "/fɔːr/", vi: "số bốn" },
    ],
  },
  {
    id: "a-bet",
    symbol: "/æ/",
    group: "nguyen-am-don",
    nameVi: "a bẹt (a–e)",
    voiced: true,
    pairWith: "e-ngan",
    tongue: "Hạ hàm dưới xuống thấp và kéo nhẹ hai khóe miệng sang ngang. Thân lưỡi hạ thấp, đầu lưỡi chạm nhẹ chân răng dưới.",
    tipVi: "Người Việt hay đọc 'bad' thành 'bét' giống 'bed'. Hãy mở hàm rộng hơn hẳn âm /e/ để nghe rõ sắc 'a' pha 'e'.",
    mouth: { jaw: "ha", lips: "cang", tonguePos: "truoc", tongueHeight: "thap", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "cat", ipa: "/kæt/", vi: "con mèo" },
      { word: "bad", ipa: "/bæd/", vi: "xấu, tệ" },
      { word: "map", ipa: "/mæp/", vi: "bản đồ" },
      { word: "hat", ipa: "/hæt/", vi: "cái mũ" },
    ],
  },
  {
    id: "a-ngan",
    symbol: "/ʌ/",
    group: "nguyen-am-don",
    nameVi: "ă ngắn",
    voiced: true,
    tongue: "Hàm mở vừa, môi hoàn toàn thả lỏng. Phần giữa lưỡi hơi hạ xuống; bật âm gọn, ngắn như chữ 'ă' hoặc 'â' nhẹ.",
    tipVi: "Đọc dứt khoát và không kéo dài. Từ 'cup', 'bus', 'sun' không đọc thành 'cáp' hay 'bớt'.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "giua", tongueHeight: "thap", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "cup", ipa: "/kʌp/", vi: "cái cốc" },
      { word: "bus", ipa: "/bʌs/", vi: "xe buýt" },
      { word: "sun", ipa: "/sʌn/", vi: "mặt trời" },
      { word: "love", ipa: "/lʌv/", vi: "yêu thích" },
    ],
  },
  {
    id: "a-dai",
    symbol: "/ɑː/",
    group: "nguyen-am-don",
    nameVi: "a dài mở rộng",
    voiced: true,
    tongue: "Mở hàm rộng, hạ thấp phần sau lưỡi xuống đáy miệng, môi mở tự nhiên không tròn. Ngân tiếng 'a' sâu từ cuống họng.",
    tipVi: "Miệng mở theo chiều dọc nhiều hơn chiều ngang, đừng bè miệng như khi cười.",
    mouth: { jaw: "ha", lips: "tu-nhien", tonguePos: "sau", tongueHeight: "thap", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "car", ipa: "/kɑːr/", vi: "xe ô tô" },
      { word: "park", ipa: "/pɑːrk/", vi: "công viên" },
      { word: "start", ipa: "/stɑːrt/", vi: "bắt đầu" },
      { word: "father", ipa: "/ˈfɑːðər/", vi: "bố, cha" },
    ],
  },
  {
    id: "o-ngan",
    symbol: "/ɒ/",
    group: "nguyen-am-don",
    nameVi: "o ngắn (giọng Anh)",
    voiced: true,
    pairWith: "o-dai-tron",
    tongue: "Hạ hàm sâu hơn /ɔː/, môi chỉ hơi khum tròn nhẹ và thả lỏng. Đọc ngắn, gọn từ phần cuống lưỡi lùi sau.",
    tipVi: "Trong giọng Anh âm này tròn môi nghe gần 'o' ngắn; ở giọng Mỹ thường mở rộng giống /ɑː/ (như 'hot', 'stop').",
    mouth: { jaw: "ha", lips: "tron", tonguePos: "sau", tongueHeight: "thap", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "hot", ipa: "/hɒt/", vi: "nóng", voice: "BW" },
      { word: "stop", ipa: "/stɒp/", vi: "dừng lại", voice: "BW" },
      { word: "clock", ipa: "/klɒk/", vi: "đồng hồ", voice: "BW" },
      { word: "box", ipa: "/bɒks/", vi: "cái hộp", voice: "BW" },
    ],
  },

  // ================= 8 NGUYÊN ÂM ĐÔI =================
  {
    id: "ia",
    symbol: "/ɪə/",
    group: "nguyen-am-doi",
    nameVi: "i–ơ",
    voiced: true,
    tongue: "Bắt đầu ở vị trí /ɪ/ (lưỡi nâng nhẹ phía trước), rồi hạ nhanh và lùi về vị trí thả lỏng /ə/ ở giữa miệng.",
    tipVi: "Đọc liền mạch trong một hơi, âm /ɪ/ rõ hơn rồi lướt nhẹ sang /ə/. Giọng Mỹ thường nối thêm âm /r/ nhẹ cuối.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["giua", "vua"], air: "mieng", voiced: true },
    examples: [
      { word: "here", ipa: "/hɪə/", vi: "ở đây", voice: "BW" },
      { word: "ear", ipa: "/ɪə/", vi: "cái tai", voice: "BW" },
      { word: "near", ipa: "/nɪə/", vi: "gần", voice: "BW" },
      { word: "clear", ipa: "/klɪə/", vi: "rõ ràng", voice: "BW" },
    ],
  },
  {
    id: "ei",
    symbol: "/eɪ/",
    group: "nguyen-am-doi",
    nameVi: "ê–i",
    voiced: true,
    tongue: "Bắt đầu bằng âm /e/ mở vừa rồi kéo khóe miệng và nâng lưỡi lướt nhanh lên vị trí /ɪ/.",
    tipVi: "Nhiều người Việt đọc 'name', 'day' thành một âm 'êm', 'đây' cứng. Cần lướt nhẹ lên 'i' ở cuối hơi.",
    mouth: { jaw: "vua", lips: "cang", tonguePos: "truoc", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["truoc", "cao"], air: "mieng", voiced: true },
    examples: [
      { word: "day", ipa: "/deɪ/", vi: "ngày" },
      { word: "name", ipa: "/neɪm/", vi: "tên" },
      { word: "rain", ipa: "/reɪn/", vi: "cơn mưa" },
      { word: "cake", ipa: "/keɪk/", vi: "bánh ngọt" },
    ],
  },
  {
    id: "ua",
    symbol: "/ʊə/",
    group: "nguyen-am-doi",
    nameVi: "u–ơ",
    voiced: true,
    tongue: "Bắt đầu ở vị trí /ʊ/ (môi khum nhẹ, sau lưỡi hơi nâng), rồi thả lỏng môi và hạ lưỡi lướt về /ə/ ở giữa.",
    tipVi: "Đừng đọc thành 'ua' nặng; phần đầu giữ ngắn gọn rồi thả lỏng tự nhiên về 'ơ'.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "sau", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["giua", "vua"], air: "mieng", voiced: true },
    examples: [
      { word: "tour", ipa: "/tʊə/", vi: "chuyến đi", voice: "BW" },
      { word: "pure", ipa: "/pjʊə/", vi: "tinh khiết", voice: "BW" },
      { word: "sure", ipa: "/ʃʊə/", vi: "chắc chắn", voice: "BW" },
      { word: "cure", ipa: "/kjʊə/", vi: "chữa trị", voice: "BW" },
    ],
  },
  {
    id: "oi",
    symbol: "/ɔɪ/",
    group: "nguyen-am-doi",
    nameVi: "o–i",
    voiced: true,
    tongue: "Khởi đầu tròn môi với âm /ɔː/ ở phía sau, sau đó mở rộng khóe miệng và đẩy lưỡi lướt lên vị trí /ɪ/ phía trước.",
    tipVi: "Giữ âm đầu tròn môi rõ trước khi lướt sang 'i', nhất là trước phụ âm cuối như trong 'voice' hay 'coin'.",
    mouth: { jaw: "vua", lips: "tron", tonguePos: "sau", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["truoc", "cao"], air: "mieng", voiced: true },
    examples: [
      { word: "boy", ipa: "/bɔɪ/", vi: "cậu bé" },
      { word: "toy", ipa: "/tɔɪ/", vi: "đồ chơi" },
      { word: "voice", ipa: "/vɔɪs/", vi: "giọng nói" },
      { word: "coin", ipa: "/kɔɪn/", vi: "đồng xu" },
    ],
  },
  {
    id: "ou",
    symbol: "/əʊ/",
    group: "nguyen-am-doi",
    nameVi: "ơ–u (Mỹ: /oʊ/)",
    voiced: true,
    tongue: "Bắt đầu thả lỏng ở giữa (hoặc tròn môi nhẹ như 'ô' trong giọng Mỹ), rồi khum tròn môi nhỏ dần và nâng lưỡi sau về /ʊ/.",
    tipVi: "Đọc từ 'go', 'home', 'slow' nhớ khép tròn môi ở cuối tiếng thay vì dừng lại ở một chữ 'ô' phẳng.",
    mouth: { jaw: "vua", lips: "tron", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["sau", "cao"], air: "mieng", voiced: true },
    examples: [
      { word: "go", ipa: "/ɡəʊ/", vi: "đi", voice: "BW" },
      { word: "home", ipa: "/həʊm/", vi: "nhà", voice: "BW" },
      { word: "boat", ipa: "/bəʊt/", vi: "con thuyền", voice: "BW" },
      { word: "slow", ipa: "/sləʊ/", vi: "chậm", voice: "BW" },
    ],
  },
  {
    id: "ea",
    symbol: "/eə/",
    group: "nguyen-am-doi",
    nameVi: "e–ơ",
    voiced: true,
    tongue: "Khởi đầu mở vừa ở /e/ phía trước rồi thả lỏng lưỡi lùi nhẹ vào vị trí /ə/ ở chính giữa.",
    tipVi: "Phân biệt với /ɪə/: 'hair' mở miệng hơn 'here', nghe giống 'e' lướt nhẹ sang 'ơ'.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "tu-nhien", glideTo: ["giua", "vua"], air: "mieng", voiced: true },
    examples: [
      { word: "hair", ipa: "/heə/", vi: "tóc", voice: "BW" },
      { word: "chair", ipa: "/tʃeə/", vi: "cái ghế", voice: "BW" },
      { word: "wear", ipa: "/weə/", vi: "mặc, đội", voice: "BW" },
      { word: "care", ipa: "/keə/", vi: "quan tâm", voice: "BW" },
    ],
  },
  {
    id: "ai",
    symbol: "/aɪ/",
    group: "nguyen-am-doi",
    nameVi: "a–i",
    voiced: true,
    tongue: "Hạ hàm mở rộng với âm /a/ trước, rồi nâng hàm và đẩy đầu lưỡi lên vị trí /ɪ/.",
    tipVi: "Khẩu hình mở rộng hơn tiếng Việt rồi mới khép lên 'i', nhờ vậy những từ như 'time', 'night' vang và rõ hơn.",
    mouth: { jaw: "ha", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "thap", tip: "tu-nhien", glideTo: ["truoc", "cao"], air: "mieng", voiced: true },
    examples: [
      { word: "my", ipa: "/maɪ/", vi: "của tôi" },
      { word: "time", ipa: "/taɪm/", vi: "thời gian" },
      { word: "bike", ipa: "/baɪk/", vi: "xe đạp" },
      { word: "night", ipa: "/naɪt/", vi: "ban đêm" },
    ],
  },
  {
    id: "au",
    symbol: "/aʊ/",
    group: "nguyen-am-doi",
    nameVi: "a–u",
    voiced: true,
    tongue: "Hạ hàm mở rộng ở âm /a/, sau đó thu tròn môi lại và nâng phần sau lưỡi về phía /ʊ/.",
    tipVi: "Nhớ khum tròn môi ở nửa sau để 'house', 'now', 'loud' không bị bẹt.",
    mouth: { jaw: "ha", lips: "tron", tonguePos: "truoc", tongueHeight: "thap", tip: "tu-nhien", glideTo: ["sau", "cao"], air: "mieng", voiced: true },
    examples: [
      { word: "now", ipa: "/naʊ/", vi: "bây giờ" },
      { word: "house", ipa: "/haʊs/", vi: "ngôi nhà" },
      { word: "loud", ipa: "/laʊd/", vi: "to tiếng" },
      { word: "brown", ipa: "/braʊn/", vi: "màu nâu" },
    ],
  },

  // ================= 24 PHỤ ÂM =================
  {
    id: "p",
    symbol: "/p/",
    group: "phu-am",
    nameVi: "p bật hơi",
    voiced: false,
    pairWith: "b",
    tongue: "Mím chặt hai môi để nén hơi trong khoang miệng, sau đó bật mạnh hai môi ra cùng luồng hơi. Cổ họng không rung.",
    tipVi: "Khác chữ 'p' tiếng Việt: phải bật ra một luồng gió rõ (đặt tờ giấy trước miệng sẽ thấy giấy rung). Đừng nuốt âm /p/ ở cuối từ như 'cup', 'map'.",
    mouth: { jaw: "khep", lips: "cham-moi", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "bat-hoi", voiced: false },
    examples: [
      { word: "pen", ipa: "/pen/", vi: "bút mực" },
      { word: "cup", ipa: "/kʌp/", vi: "cái cốc" },
      { word: "map", ipa: "/mæp/", vi: "bản đồ" },
      { word: "happy", ipa: "/ˈhæpi/", vi: "vui vẻ" },
    ],
  },
  {
    id: "b",
    symbol: "/b/",
    group: "phu-am",
    nameVi: "b có rung",
    voiced: true,
    pairWith: "p",
    tongue: "Mím hai môi giống /p/ nhưng bật nhẹ hơn và làm rung dây thanh quản ngay khi mở môi.",
    tipVi: "Đặt tay lên cổ họng để cảm nhận độ rung rõ, nhất là khi /b/ đứng cuối từ như 'job', 'club'.",
    mouth: { jaw: "khep", lips: "cham-moi", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "bat-hoi", voiced: true },
    examples: [
      { word: "bed", ipa: "/bed/", vi: "cái giường" },
      { word: "job", ipa: "/dʒɑːb/", vi: "công việc" },
      { word: "baby", ipa: "/ˈbeɪbi/", vi: "em bé" },
      { word: "club", ipa: "/klʌb/", vi: "câu lạc bộ" },
    ],
  },
  {
    id: "t",
    symbol: "/t/",
    group: "phu-am",
    nameVi: "t bật hơi",
    voiced: false,
    pairWith: "d",
    tongue: "Đặt đầu lưỡi chạm phần lợi gồ lên ngay sau răng cửa trên, nén hơi rồi hạ lưỡi bật gió ra nhanh. Cổ họng không rung.",
    tipVi: "Khác 't' tiếng Việt (chạm vào răng): đầu lưỡi đặt lùi lên phần lợi trên và bật gió mạnh hơn. Luôn bật nhẹ /t/ cuối câu như 'cat', 'seat'.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "bat-hoi", voiced: false },
    examples: [
      { word: "tea", ipa: "/tiː/", vi: "trà" },
      { word: "cat", ipa: "/kæt/", vi: "con mèo" },
      { word: "stop", ipa: "/stɑːp/", vi: "dừng lại" },
      { word: "letter", ipa: "/ˈletər/", vi: "bức thư" },
    ],
  },
  {
    id: "d",
    symbol: "/d/",
    group: "phu-am",
    nameVi: "d có rung",
    voiced: true,
    pairWith: "t",
    tongue: "Đặt đầu lưỡi lên phần lợi sau răng cửa trên giống /t/, nhưng bật êm hơn và làm rung dây thanh quản.",
    tipVi: "Không bỏ âm cuối /d/ trong 'red', 'bad', 'card'. Âm trước /d/ thường ngân dài hơn âm trước /t/ một chút.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "bat-hoi", voiced: true },
    examples: [
      { word: "day", ipa: "/deɪ/", vi: "ngày" },
      { word: "red", ipa: "/red/", vi: "màu đỏ" },
      { word: "door", ipa: "/dɔːr/", vi: "cánh cửa" },
      { word: "card", ipa: "/kɑːrd/", vi: "tấm thẻ" },
    ],
  },
  {
    id: "tsh",
    symbol: "/tʃ/",
    group: "phu-am",
    nameVi: "ch bật hơi",
    voiced: false,
    pairWith: "dzh",
    tongue: "Môi hơi chu nhẹ về trước. Thân lưỡi ép lên vùng lợi và ngạc cứng, rồi bật luồng hơi xát mạnh ra ngoài. Không rung cổ họng.",
    tipVi: "Đọc mạnh và chu môi hơn chữ 'ch' tiếng Việt. Giữ rõ hơi xát ở cuối từ như 'watch', 'teach'.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "truoc", tongueHeight: "cao", tip: "ngac-cung", air: "bat-hoi", voiced: false },
    examples: [
      { word: "chair", ipa: "/tʃer/", vi: "cái ghế" },
      { word: "watch", ipa: "/wɑːtʃ/", vi: "đồng hồ đeo tay" },
      { word: "cheese", ipa: "/tʃiːz/", vi: "phô mai" },
      { word: "teach", ipa: "/tiːtʃ/", vi: "dạy học" },
    ],
  },
  {
    id: "dzh",
    symbol: "/dʒ/",
    group: "phu-am",
    nameVi: "d–gi có rung",
    voiced: true,
    pairWith: "tsh",
    tongue: "Đặt lưỡi và chu môi giống /tʃ/, nhưng bật ra cùng tiếng rung mạnh từ cổ họng.",
    tipVi: "Không đọc 'job' hay 'jump' thành 'dóp', 'dăm' phẳng lì. Hãy chu môi nhẹ và rung dây thanh.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "truoc", tongueHeight: "cao", tip: "ngac-cung", air: "bat-hoi", voiced: true },
    examples: [
      { word: "job", ipa: "/dʒɑːb/", vi: "công việc" },
      { word: "page", ipa: "/peɪdʒ/", vi: "trang sách" },
      { word: "orange", ipa: "/ˈɔːrɪndʒ/", vi: "quả cam" },
      { word: "jump", ipa: "/dʒʌmp/", vi: "nhảy" },
    ],
  },
  {
    id: "k",
    symbol: "/k/",
    group: "phu-am",
    nameVi: "k bật hơi",
    voiced: false,
    pairWith: "g",
    tongue: "Nâng phần cuống lưỡi chạm lên ngạc mềm phía sau để chặn hơi, rồi hạ xuống bật luồng gió mạnh. Cổ họng không rung.",
    tipVi: "Nhớ bật nhẹ âm /k/ ở cuối từ như 'book', 'clock', 'back' để không bị mất chữ.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "sau", tongueHeight: "cao", tip: "ngac-mem", air: "bat-hoi", voiced: false },
    examples: [
      { word: "key", ipa: "/kiː/", vi: "chìa khóa" },
      { word: "book", ipa: "/bʊk/", vi: "quyển sách" },
      { word: "clock", ipa: "/klɑːk/", vi: "đồng hồ" },
      { word: "back", ipa: "/bæk/", vi: "lưng, quay lại" },
    ],
  },
  {
    id: "g",
    symbol: "/ɡ/",
    group: "phu-am",
    nameVi: "g có rung",
    voiced: true,
    pairWith: "k",
    tongue: "Chặn cuống lưỡi lên ngạc mềm giống /k/, nhưng bật êm hơn kèm độ rung rõ ở thanh quản.",
    tipVi: "Khác với chữ 'g' nhẹ tiếng Việt đôi khi đọc hơi xát: âm /ɡ/ tiếng Anh là âm chặn, phải bật nhẹ từ cuống lưỡi.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "sau", tongueHeight: "cao", tip: "ngac-mem", air: "bat-hoi", voiced: true },
    examples: [
      { word: "go", ipa: "/ɡoʊ/", vi: "đi" },
      { word: "big", ipa: "/bɪɡ/", vi: "to lớn" },
      { word: "bag", ipa: "/bæɡ/", vi: "cái túi" },
      { word: "green", ipa: "/ɡriːn/", vi: "màu xanh lá" },
    ],
  },
  {
    id: "f",
    symbol: "/f/",
    group: "phu-am",
    nameVi: "f không rung",
    voiced: false,
    pairWith: "v",
    tongue: "Đặt nhẹ cạnh răng cửa trên lên phần trong của môi dưới, thổi luồng hơi đều đi qua khe hẹp. Cổ họng không rung.",
    tipVi: "Đừng đọc 'coffee' thành 'cốp-phi' kiểu chữ 'p'. Răng trên chỉ chạm nhẹ môi dưới để hơi xì liên tục.",
    mouth: { jaw: "khep", lips: "cham-moi", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "xat", voiced: false },
    examples: [
      { word: "fish", ipa: "/fɪʃ/", vi: "con cá" },
      { word: "coffee", ipa: "/ˈkɔːfi/", vi: "cà phê" },
      { word: "leaf", ipa: "/liːf/", vi: "chiếc lá" },
      { word: "phone", ipa: "/foʊn/", vi: "điện thoại" },
    ],
  },
  {
    id: "v",
    symbol: "/v/",
    group: "phu-am",
    nameVi: "v có rung",
    voiced: true,
    pairWith: "f",
    tongue: "Răng cửa trên chạm nhẹ môi dưới giống /f/, nhưng vừa thổi hơi vừa làm rung dây thanh quản rõ.",
    tipVi: "Một số vùng ở Việt Nam hay đọc 'v' thành 'd' hoặc 'gi'. Hãy đặt răng trên chạm môi dưới, nhất là ở cuối từ như 'love', 'five'.",
    mouth: { jaw: "khep", lips: "cham-moi", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "xat", voiced: true },
    examples: [
      { word: "van", ipa: "/væn/", vi: "xe tải nhỏ" },
      { word: "love", ipa: "/lʌv/", vi: "yêu thích" },
      { word: "voice", ipa: "/vɔɪs/", vi: "giọng nói" },
      { word: "five", ipa: "/faɪv/", vi: "số năm" },
    ],
  },
  {
    id: "theta",
    symbol: "/θ/",
    group: "phu-am",
    nameVi: "th không rung",
    voiced: false,
    pairWith: "eth",
    tongue: "Đưa nhẹ đầu lưỡi ra đặt giữa hai hàm răng (chạm nhẹ mép răng trên), thổi luồng hơi xì nhẹ qua khe. Cổ họng không rung.",
    tipVi: "Đây là lỗi hay gặp nhất: người Việt hay đọc 'thin', 'thank' thành 'tin', 'tăng'. Hãy cho đầu lưỡi lộ nhẹ ra giữa hai răng và thổi hơi, không bật cục.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "giua-rang", air: "xat", voiced: false },
    examples: [
      { word: "thin", ipa: "/θɪn/", vi: "gầy, mỏng" },
      { word: "think", ipa: "/θɪŋk/", vi: "suy nghĩ" },
      { word: "bath", ipa: "/bæθ/", vi: "tắm bồn" },
      { word: "tooth", ipa: "/tuːθ/", vi: "cái răng" },
    ],
  },
  {
    id: "eth",
    symbol: "/ð/",
    group: "phu-am",
    nameVi: "th có rung",
    voiced: true,
    pairWith: "theta",
    tongue: "Đặt đầu lưỡi giữa hai hàm răng giống /θ/, nhưng vừa đẩy hơi vừa làm rung dây thanh quản liên tục.",
    tipVi: "Đừng đọc 'this', 'that', 'mother' thành 'đít', 'đát', 'ma-đờ'. Đưa đầu lưỡi chạm nhẹ răng trên và rung cổ họng.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "vua", tip: "giua-rang", air: "xat", voiced: true },
    examples: [
      { word: "this", ipa: "/ðɪs/", vi: "cái này" },
      { word: "that", ipa: "/ðæt/", vi: "cái kia" },
      { word: "mother", ipa: "/ˈmʌðər/", vi: "mẹ" },
      { word: "weather", ipa: "/ˈweðər/", vi: "thời tiết" },
    ],
  },
  {
    id: "s",
    symbol: "/s/",
    group: "phu-am",
    nameVi: "s xì không rung",
    voiced: false,
    pairWith: "z",
    tongue: "Nâng đầu lưỡi gần chạm lợi sau răng cửa trên, để một khe hở thật hẹp chính giữa lưỡi và thổi hơi xì nhẹ. Không rung cổ họng.",
    tipVi: "Giữ rõ âm xì /s/ khi đứng cuối từ ('bus', 'nice') và cuối danh từ số nhiều hay động từ ngôi thứ ba.",
    mouth: { jaw: "khep", lips: "cang", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "xat", voiced: false },
    examples: [
      { word: "sun", ipa: "/sʌn/", vi: "mặt trời" },
      { word: "bus", ipa: "/bʌs/", vi: "xe buýt" },
      { word: "glass", ipa: "/ɡlæs/", vi: "ly thủy tinh" },
      { word: "nice", ipa: "/naɪs/", vi: "dễ thương, đẹp" },
    ],
  },
  {
    id: "z",
    symbol: "/z/",
    group: "phu-am",
    nameVi: "z rung như ong",
    voiced: true,
    pairWith: "s",
    tongue: "Đặt đầu lưỡi sát lợi trên giống hệt /s/, nhưng thổi hơi kèm tiếng rung mạnh ở cổ họng nghe như tiếng ong vo ve.",
    tipVi: "Nhiều từ viết bằng 's' lại đọc là /z/ như 'music', 'eyes', 'plays'. Chạm tay vào cổ họng để chắc chắn có rung.",
    mouth: { jaw: "khep", lips: "cang", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "xat", voiced: true },
    examples: [
      { word: "zoo", ipa: "/zuː/", vi: "sở thú" },
      { word: "buzz", ipa: "/bʌz/", vi: "tiếng vo ve" },
      { word: "music", ipa: "/ˈmjuːzɪk/", vi: "âm nhạc" },
      { word: "zero", ipa: "/ˈzɪroʊ/", vi: "số không" },
    ],
  },
  {
    id: "sh",
    symbol: "/ʃ/",
    group: "phu-am",
    nameVi: "sh chu môi không rung",
    voiced: false,
    pairWith: "zh",
    tongue: "Chu nhẹ hai môi về phía trước như khi ra dấu im lặng ('suỵt'). Nâng phần thân lưỡi gần ngạc cứng và thổi luồng hơi rộng, êm.",
    tipVi: "Phân biệt với /s/: âm /ʃ/ môi phải chu nhẹ và lưỡi lùi vào trong, tiếng nghe trầm và dày hơn ('ship' vs 'sip').",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "truoc", tongueHeight: "cao", tip: "ngac-cung", air: "xat", voiced: false },
    examples: [
      { word: "ship", ipa: "/ʃɪp/", vi: "con tàu" },
      { word: "shoe", ipa: "/ʃuː/", vi: "chiếc giày" },
      { word: "wash", ipa: "/wɑːʃ/", vi: "rửa" },
      { word: "fish", ipa: "/fɪʃ/", vi: "con cá" },
    ],
  },
  {
    id: "zh",
    symbol: "/ʒ/",
    group: "phu-am",
    nameVi: "zh chu môi có rung",
    voiced: true,
    pairWith: "sh",
    tongue: "Vị trí môi và lưỡi giống hệt /ʃ/ (chu nhẹ môi, thân lưỡi sát ngạc cứng), nhưng làm rung dây thanh quản rõ.",
    tipVi: "Âm này ít đứng đầu từ, thường gặp giữa từ như 'vision', 'measure', 'usual'. Không đọc thành 'dờ' phẳng.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "truoc", tongueHeight: "cao", tip: "ngac-cung", air: "xat", voiced: true },
    examples: [
      { word: "vision", ipa: "/ˈvɪʒən/", vi: "tầm nhìn" },
      { word: "measure", ipa: "/ˈmeʒər/", vi: "đo lường" },
      { word: "usual", ipa: "/ˈjuːʒuəl/", vi: "thông thường" },
      { word: "beige", ipa: "/beɪʒ/", vi: "màu be" },
    ],
  },
  {
    id: "m",
    symbol: "/m/",
    group: "phu-am",
    nameVi: "m khép môi",
    voiced: true,
    tongue: "Khép kín hai môi hoàn toàn để chặn luồng hơi ở miệng, đồng thời mở vòm mềm cho hơi đi qua mũi và rung cổ họng.",
    tipVi: "Khi /m/ đứng cuối từ như 'time', 'home', nhớ khép hai môi lại trọn vẹn để kết thúc âm.",
    mouth: { jaw: "khep", lips: "cham-moi", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "mui", voiced: true },
    examples: [
      { word: "man", ipa: "/mæn/", vi: "người đàn ông" },
      { word: "map", ipa: "/mæp/", vi: "bản đồ" },
      { word: "time", ipa: "/taɪm/", vi: "thời gian" },
      { word: "home", ipa: "/hoʊm/", vi: "nhà" },
    ],
  },
  {
    id: "n",
    symbol: "/n/",
    group: "phu-am",
    nameVi: "n âm mũi",
    voiced: true,
    tongue: "Ép kín đầu lưỡi lên phần lợi sau răng cửa trên, thả vòm mềm để luồng hơi thoát qua mũi kèm tiếng rung cổ họng.",
    tipVi: "Khác với /ŋ/: đầu lưỡi phải chạm lên lợi trên. Đừng nhầm với /l/ ở đầu từ như 'no', 'nine'.",
    mouth: { jaw: "khep", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "mui", voiced: true },
    examples: [
      { word: "no", ipa: "/noʊ/", vi: "không" },
      { word: "pen", ipa: "/pen/", vi: "cái bút" },
      { word: "sun", ipa: "/sʌn/", vi: "mặt trời" },
      { word: "nine", ipa: "/naɪn/", vi: "số chín" },
    ],
  },
  {
    id: "ng",
    symbol: "/ŋ/",
    group: "phu-am",
    nameVi: "ng cuống lưỡi",
    voiced: true,
    tongue: "Nâng phần cuống lưỡi chạm lên ngạc mềm phía sau (giống vị trí /k, ɡ/), giữ đầu lưỡi hạ thấp và đẩy hơi rung qua mũi.",
    tipVi: "Thường viết là 'ng' hoặc 'n' trước 'k' ('bank', 'think'). Đọc 'sing' không thêm tiếng 'cờ' bật ở cuối, còn 'finger' mới đọc liền /ŋɡ/.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "sau", tongueHeight: "cao", tip: "ngac-mem", air: "mui", voiced: true },
    examples: [
      { word: "sing", ipa: "/sɪŋ/", vi: "hát" },
      { word: "ring", ipa: "/rɪŋ/", vi: "nhẫn, reo" },
      { word: "long", ipa: "/lɔːŋ/", vi: "dài" },
      { word: "bank", ipa: "/bæŋk/", vi: "ngân hàng" },
    ],
  },
  {
    id: "h",
    symbol: "/h/",
    group: "phu-am",
    nameVi: "h hà hơi",
    voiced: false,
    tongue: "Mở tự nhiên khoang miệng theo nguyên âm đi sau, đẩy nhẹ một luồng hơi ấm từ cổ họng ra ngoài mà không rung dây thanh.",
    tipVi: "Chỉ hà hơi nhẹ nhàng, không khạc mạnh từ cổ họng.",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "giua", tongueHeight: "vua", tip: "tu-nhien", air: "xat", voiced: false },
    examples: [
      { word: "hat", ipa: "/hæt/", vi: "cái mũ" },
      { word: "home", ipa: "/hoʊm/", vi: "nhà" },
      { word: "help", ipa: "/help/", vi: "giúp đỡ" },
      { word: "behind", ipa: "/bɪˈhaɪnd/", vi: "phía sau" },
    ],
  },
  {
    id: "l",
    symbol: "/l/",
    group: "phu-am",
    nameVi: "l chạm lợi",
    voiced: true,
    tongue: "Đặt đầu lưỡi chạm chắc vào phần lợi sau răng cửa trên, để luồng hơi có rung thoát ra hai bên cạnh lưỡi.",
    tipVi: "Khi /l/ đứng cuối từ như 'ball', 'feel', vẫn phải nâng đầu lưỡi lên chạm lợi trên, tránh đọc thành 'u' hay 'ô' ('bôn').",
    mouth: { jaw: "vua", lips: "tu-nhien", tonguePos: "truoc", tongueHeight: "cao", tip: "loi-rang", air: "mieng", voiced: true },
    examples: [
      { word: "leg", ipa: "/leɡ/", vi: "cái chân" },
      { word: "light", ipa: "/laɪt/", vi: "ánh sáng" },
      { word: "ball", ipa: "/bɔːl/", vi: "quả bóng" },
      { word: "feel", ipa: "/fiːl/", vi: "cảm thấy" },
    ],
  },
  {
    id: "r",
    symbol: "/r/",
    group: "phu-am",
    nameVi: "r uốn lưỡi",
    voiced: true,
    tongue: "Môi hơi chu nhẹ về trước, cuộn nhẹ đầu lưỡi lên hướng về phía ngạc cứng nhưng tuyệt đối KHÔNG chạm vào vòm miệng.",
    tipVi: "Khác chữ 'r' tiếng Việt: đầu lưỡi không rung đập vào lợi. Giữ lưỡi lơ lửng và hơi thu môi tròn nhẹ.",
    mouth: { jaw: "vua", lips: "tron", tonguePos: "giua", tongueHeight: "vua", tip: "uon-luoi", air: "mieng", voiced: true },
    examples: [
      { word: "red", ipa: "/red/", vi: "màu đỏ" },
      { word: "rain", ipa: "/reɪn/", vi: "cơn mưa" },
      { word: "right", ipa: "/raɪt/", vi: "đúng, bên phải" },
      { word: "river", ipa: "/ˈrɪvər/", vi: "dòng sông" },
    ],
  },
  {
    id: "w",
    symbol: "/w/",
    group: "phu-am",
    nameVi: "w tròn môi",
    voiced: true,
    tongue: "Chu tròn hai môi thật nhỏ như sắp đọc /uː/, nâng phần sau lưỡi rồi mở nhanh sang nguyên âm theo sau.",
    tipVi: "Khác với /v/: không chạm răng trên vào môi dưới. Hai môi chu tròn hẳn khi bắt đầu 'we', 'water'.",
    mouth: { jaw: "khep", lips: "tron", tonguePos: "sau", tongueHeight: "cao", tip: "tu-nhien", air: "mieng", voiced: true },
    examples: [
      { word: "we", ipa: "/wiː/", vi: "chúng ta" },
      { word: "water", ipa: "/ˈwɔːtər/", vi: "nước" },
      { word: "window", ipa: "/ˈwɪndoʊ/", vi: "cửa sổ" },
      { word: "swim", ipa: "/swɪm/", vi: "bơi" },
    ],
  },
  {
    id: "j",
    symbol: "/j/",
    group: "phu-am",
    nameVi: "y bán nguyên âm",
    voiced: true,
    tongue: "Nâng phần thân lưỡi gần sát ngạc cứng (như vị trí /iː/) rồi lướt nhanh xuống nguyên âm phía sau, dây thanh quản rung nhẹ.",
    tipVi: "Trong IPA, ký hiệu /j/ đọc giống chữ 'dờ' hoặc 'i-ơ' lướt trong 'yes', 'you' — không phải âm 'gi' của chữ J tiếng Anh.",
    mouth: { jaw: "khep", lips: "cang", tonguePos: "truoc", tongueHeight: "cao", tip: "ngac-cung", air: "mieng", voiced: true },
    examples: [
      { word: "yes", ipa: "/jes/", vi: "vâng, có" },
      { word: "yellow", ipa: "/ˈjeloʊ/", vi: "màu vàng" },
      { word: "you", ipa: "/juː/", vi: "bạn" },
      { word: "year", ipa: "/jɪr/", vi: "năm" },
    ],
  },
];

// ================= CÁC CẶP ÂM NGƯỜI VIỆT HAY LẪN =================

export const CONFUSION_GROUPS: ConfusionGroup[] = [
  {
    id: "i-ngan-i-dai",
    title: "ship / sheep (i ngắn và i dài)",
    phonemePair: "/ɪ/ – /iː/",
    whyVi: "Tiếng Việt chỉ có một âm 'i', nên người học dễ đọc cả hai âm ngắn như nhau hoặc kéo dài giống nhau. Hãy nghe độ căng và độ dài của nguyên âm.",
    items: [
      { wordA: "ship", ipaA: "/ʃɪp/", viA: "con tàu", wordB: "sheep", ipaB: "/ʃiːp/", viB: "con cừu", note: "'ship' thả lỏng miệng, đọc gọn /ɪ/; 'sheep' căng khóe miệng, ngân dài /iː/." },
      { wordA: "sit", ipaA: "/sɪt/", viA: "ngồi", wordB: "seat", ipaB: "/siːt/", viB: "chỗ ngồi", note: "'sit' ngắt nhanh; 'seat' kéo dài âm 'i' trước khi bật /t/." },
      { wordA: "live", ipaA: "/lɪv/", viA: "sống", wordB: "leave", ipaB: "/liːv/", viB: "rời đi", note: "'live' ngắn và nhẹ; 'leave' căng lưỡi và ngân rõ." },
      { wordA: "fit", ipaA: "/fɪt/", viA: "vừa vặn", wordB: "feet", ipaB: "/fiːt/", viB: "đôi bàn chân", note: "'fit' đọc dứt khoát; 'feet' kéo dài hơi hơn." },
      { wordA: "bin", ipaA: "/bɪn/", viA: "thùng rác", wordB: "bean", ipaB: "/biːn/", viB: "hạt đậu", note: "'bin' ngắn /ɪ/; 'bean' dài và căng /iː/." },
      { wordA: "fill", ipaA: "/fɪl/", viA: "làm đầy", wordB: "feel", ipaB: "/fiːl/", viB: "cảm thấy", note: "'fill' ngắt gọn; 'feel' ngân dài trước khi uốn lưỡi lên /l/." },
    ],
  },
  {
    id: "a-bet-e",
    title: "bad / bed (a bẹt và e ngắn)",
    phonemePair: "/æ/ – /e/",
    whyVi: "Âm /æ/ không có trong tiếng Việt nên nhiều người đọc thành 'e', làm 'bad' giống hệt 'bed'. Âm /æ/ mở hàm thấp và rộng hơn hẳn.",
    items: [
      { wordA: "bad", ipaA: "/bæd/", viA: "xấu, tệ", wordB: "bed", ipaB: "/bed/", viB: "cái giường", note: "'bad' hạ hàm sâu hơn và hơi có sắc 'a'; 'bed' mở miệng vừa phải." },
      { wordA: "man", ipaA: "/mæn/", viA: "người đàn ông", wordB: "men", ipaB: "/men/", viB: "những người đàn ông", note: "'man' mở hàm rộng và ngân hơn; 'men' gọn /e/." },
      { wordA: "sad", ipaA: "/sæd/", viA: "buồn", wordB: "said", ipaB: "/sed/", viB: "đã nói", note: "'sad' là /æ/ mở hàm thấp; 'said' đọc là /sed/, không phải 'sây-đ'." },
      { wordA: "pan", ipaA: "/pæn/", viA: "cái chảo", wordB: "pen", ipaB: "/pen/", viB: "cái bút", note: "'pan' mở miệng rộng /æ/; 'pen' khép vừa /e/." },
      { wordA: "bat", ipaA: "/bæt/", viA: "con dơi, gậy bóng", wordB: "bet", ipaB: "/bet/", viB: "đặt cược", note: "'bat' thiên về 'a' bẹt; 'bet' gọn âm 'e'." },
      { wordA: "sat", ipaA: "/sæt/", viA: "đã ngồi", wordB: "set", ipaB: "/set/", viB: "đặt, bộ", note: "'sat' hạ hàm rõ; 'set' đọc ngắn gọn." },
    ],
  },
  {
    id: "th-t",
    title: "thin / tin (th không rung và t)",
    phonemePair: "/θ/ – /t/",
    whyVi: "Người Việt hay thay /θ/ bằng âm 't' cho tiện miệng. Khi nghe kỹ, /θ/ là tiếng gió xì êm từ đầu lưỡi giữa hai răng, còn /t/ bật thành tiếng cục gọn.",
    items: [
      { wordA: "thin", ipaA: "/θɪn/", viA: "gầy, mỏng", wordB: "tin", ipaB: "/tɪn/", viB: "hộp thiếc", note: "'thin' bắt đầu bằng luồng gió xì êm /θ/; 'tin' bật dứt khoát /t/." },
      { wordA: "thank", ipaA: "/θæŋk/", viA: "cảm ơn", wordB: "tank", ipaB: "/tæŋk/", viB: "bể chứa, xe tăng", note: "'thank' xì gió ở đầu lưỡi giữa răng; 'tank' bật cứng từ lợi." },
      { wordA: "three", ipaA: "/θriː/", viA: "số ba", wordB: "tree", ipaB: "/triː/", viB: "cái cây", note: "'three' có hơi xì mềm trước /r/; 'tree' bật mạnh /t/." },
      { wordA: "thick", ipaA: "/θɪk/", viA: "dày", wordB: "tick", ipaB: "/tɪk/", viB: "dấu tích, tiếng tích tắc", note: "'thick' mở đầu êm bằng hơi xát; 'tick' bật gọn." },
      { wordA: "bath", ipaA: "/bæθ/", viA: "tắm bồn", wordB: "bat", ipaB: "/bæt/", viB: "con dơi", note: "Nghe âm cuối: 'bath' kết thúc bằng hơi xì kéo nhẹ; 'bat' ngắt bằng /t/." },
      { wordA: "math", ipaA: "/mæθ/", viA: "môn toán", wordB: "mat", ipaB: "/mæt/", viB: "tấm thảm", note: "'math' xì nhẹ ở cuối; 'mat' chặn hơi bằng đầu lưỡi." },
    ],
  },
  {
    id: "am-cuoi-s-z",
    title: "Âm cuối /s/ và /z/",
    phonemePair: "/s/ – /z/",
    whyVi: "Cả /s/ và /z/ đều đặt lưỡi giống nhau, nhưng /z/ làm rung cổ họng và khiến nguyên âm đứng trước nghe dài hơn hẳn.",
    items: [
      { wordA: "ice", ipaA: "/aɪs/", viA: "nước đá", wordB: "eyes", ipaB: "/aɪz/", viB: "đôi mắt", note: "'ice' xì /s/ không rung, nguyên âm gọn; 'eyes' kéo dài /aɪ/ và rung /z/." },
      { wordA: "bus", ipaA: "/bʌs/", viA: "xe buýt", wordB: "buzz", ipaB: "/bʌz/", viB: "tiếng vo ve", note: "'bus' kết thúc bằng hơi xì trong; 'buzz' rung trầm như tiếng ong." },
      { wordA: "price", ipaA: "/praɪs/", viA: "giá cả", wordB: "prize", ipaB: "/praɪz/", viB: "giải thưởng", note: "'price' ngắt gọn hơn với /s/; 'prize' ngân dài hơn và rung cuối /z/." },
      { wordA: "rice", ipaA: "/raɪs/", viA: "gạo, cơm", wordB: "rise", ipaB: "/raɪz/", viB: "tăng lên, mọc", note: "'rice' cuối không rung; 'rise' rung rõ âm /z/." },
      { wordA: "loose", ipaA: "/luːs/", viA: "lỏng, rộng", wordB: "lose", ipaB: "/luːz/", viB: "làm mất, thua", note: "Cả hai đều có /uː/, nhưng 'loose' kết bằng /s/ còn 'lose' kết bằng /z/." },
      { wordA: "niece", ipaA: "/niːs/", viA: "cháu gái", wordB: "knees", ipaB: "/niːz/", viB: "đầu gối", note: "'niece' xì nhẹ /s/; 'knees' rung rõ /z/." },
    ],
  },
  {
    id: "am-cuoi-t-d",
    title: "Âm cuối /t/ và /d/",
    phonemePair: "/t/ – /d/",
    whyVi: "Tiếng Việt không bật hơi ở âm cuối nên ta dễ nghe nhầm hoặc bỏ luôn /t/ và /d/. Hãy nghe độ dài nguyên âm trước nó: trước /d/ luôn dài hơn trước /t/.",
    items: [
      { wordA: "seat", ipaA: "/siːt/", viA: "chỗ ngồi", wordB: "seed", ipaB: "/siːd/", viB: "hạt giống", note: "'seat' ngắt gọn ở /t/; 'seed' ngân nguyên âm dài hơn và rung nhẹ /d/." },
      { wordA: "hat", ipaA: "/hæt/", viA: "cái mũ", wordB: "had", ipaB: "/hæd/", viB: "đã có", note: "'hat' bật hơi nhẹ /t/; 'had' nghe trầm và kéo âm /æ/ dài hơn." },
      { wordA: "write", ipaA: "/raɪt/", viA: "viết", wordB: "ride", ipaB: "/raɪd/", viB: "lái xe, cưỡi", note: "Nguyên âm /aɪ/ trong 'ride' dài hơn hẳn so với 'write'." },
      { wordA: "coat", ipaA: "/koʊt/", viA: "áo khoác", wordB: "code", ipaB: "/koʊd/", viB: "mã số", note: "'coat' ngắt sắc bằng /t/; 'code' ngân tròn hơn trước /d/." },
      { wordA: "neat", ipaA: "/niːt/", viA: "gọn gàng", wordB: "need", ipaB: "/niːd/", viB: "cần", note: "'neat' kết bằng /t/ không rung; 'need' kéo dài /iː/ và kết bằng /d/." },
      { wordA: "bet", ipaA: "/bet/", viA: "đặt cược", wordB: "bed", ipaB: "/bed/", viB: "cái giường", note: "'bet' dứt khoát hơn; 'bed' ngân ấm với /d/." },
    ],
  },
  {
    id: "am-cuoi-bi-nuot",
    title: "Âm cuối s / z / t / d hay bị bỏ sót",
    phonemePair: "có / không âm cuối",
    whyVi: "Trong tiếng Anh, chỉ thiếu một âm cuối /s, z, t, d/ là đổi từ số ít sang số nhiều hoặc đổi thì hiện tại sang quá khứ.",
    items: [
      { wordA: "cap", ipaA: "/kæp/", viA: "mũ lưỡi trai", wordB: "caps", ipaB: "/kæps/", viB: "những chiếc mũ", note: "'caps' có thêm tiếng xì /s/ rõ ở sau /p/." },
      { wordA: "play", ipaA: "/pleɪ/", viA: "chơi", wordB: "plays", ipaB: "/pleɪz/", viB: "chơi (ngôi thứ ba)", note: "'plays' kết thúc bằng âm rung /z/ chứ không dừng ở nguyên âm." },
      { wordA: "work", ipaA: "/wɜːrk/", viA: "làm việc", wordB: "worked", ipaB: "/wɜːrkt/", viB: "đã làm việc", note: "'worked' bật thêm âm /t/ gọn ngay sau /k/ (không đọc là uốc-kịt)." },
      { wordA: "call", ipaA: "/kɔːl/", viA: "gọi", wordB: "called", ipaB: "/kɔːld/", viB: "đã gọi", note: "'called' thêm âm /d/ nhẹ ở cuối sau /l/." },
      { wordA: "walk", ipaA: "/wɔːk/", viA: "đi bộ", wordB: "walks", ipaB: "/wɔːks/", viB: "đi bộ (ngôi thứ ba)", note: "'walks' nghe rõ tiếng xì /s/ nối sau âm /k/." },
      { wordA: "plan", ipaA: "/plæn/", viA: "kế hoạch", wordB: "planned", ipaB: "/plænd/", viB: "đã lên kế hoạch", note: "'planned' kết bằng /d/ ngay sau /n/, giữ một âm tiết." },
    ],
  },
  {
    id: "sh-s",
    title: "she / see (sh cong môi và s)",
    phonemePair: "/ʃ/ – /s/",
    whyVi: "Nhiều bạn đọc mọi chữ 'sh' thành 's' nhẹ nên 'she' và 'see' nghe giống nhau. Âm /ʃ/ cần chu nhẹ môi và đẩy hơi dày hơn.",
    items: [
      { wordA: "she", ipaA: "/ʃiː/", viA: "cô ấy", wordB: "see", ipaB: "/siː/", viB: "nhìn thấy", note: "'she' chu môi nhẹ, âm gió dày; 'see' xì mảnh ngay sau răng." },
      { wordA: "ship", ipaA: "/ʃɪp/", viA: "con tàu", wordB: "sip", ipaB: "/sɪp/", viB: "nhấp từng ngụm", note: "'ship' bắt đầu bằng /ʃ/ dày; 'sip' bắt đầu bằng /s/ mảnh." },
      { wordA: "shoe", ipaA: "/ʃuː/", viA: "chiếc giày", wordB: "sue", ipaB: "/suː/", viB: "kiện", note: "'shoe' âm đầu trầm và dày hơn 'sue'." },
      { wordA: "show", ipaA: "/ʃoʊ/", viA: "trình diễn, chỉ", wordB: "so", ipaB: "/soʊ/", viB: "vì vậy", note: "'show' có tiếng gió /ʃ/ rõ trước /oʊ/." },
      { wordA: "short", ipaA: "/ʃɔːrt/", viA: "ngắn, thấp", wordB: "sort", ipaB: "/sɔːrt/", viB: "loại, phân loại", note: "'short' chu môi từ đầu; 'sort' xì sắc /s/." },
      { wordA: "shock", ipaA: "/ʃɑːk/", viA: "cú sốc", wordB: "sock", ipaB: "/sɑːk/", viB: "chiếc tất", note: "'shock' nghe êm và rộng hơi hơn 'sock'." },
    ],
  },
];

/** Danh sách đoạn âm thanh cần ghi sẵn bằng Kokoro cho trang Phát âm. */
export function pronunciationClips(): Line[][] {
  const seen = new Map<string, Line[]>();
  const add = (word: string, voice: Voice = "W") => {
    const key = `${voice}|${word}`;
    if (!seen.has(key)) seen.set(key, [[voice, word]]);
  };
  for (const p of PHONEMES) {
    for (const ex of p.examples) add(ex.word, ex.voice ?? "W");
  }
  for (const g of CONFUSION_GROUPS) {
    for (const item of g.items) {
      add(item.wordA, "W");
      add(item.wordB, "W");
    }
  }
  for (const lines of advancedPronunciationClips()) {
    const key = JSON.stringify(lines);
    if (!seen.has(key)) seen.set(key, lines);
  }
  return [...seen.values()];
}
