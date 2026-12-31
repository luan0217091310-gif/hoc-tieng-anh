/* Nhãn nhóm và quy tắc cho 3 phần phát âm nâng cao.
 * Tách khỏi content/phat-am-nang-cao.ts để thành phần phía trình duyệt chỉ nhập phần nhãn,
 * không bao giờ kéo câu chép chính tả, đáp án hay lời giải thích vào gói JS gửi xuống trình duyệt. */

export type LinkingGroupId = "noi-phu-nguyen" | "nuot-am" | "dong-hoa" | "rut-gon";

export const LINKING_GROUP_LABELS: Record<LinkingGroupId, string> = {
  "noi-phu-nguyen": "Nối phụ âm + nguyên âm",
  "nuot-am": "Nuốt âm cuối",
  "dong-hoa": "Đồng hóa và âm nối",
  "rut-gon": "Đọc lướt và rút gọn",
};

export const LINKING_GROUP_GUIDE: Record<LinkingGroupId, string> = {
  "noi-phu-nguyen": "Phụ âm cuối của từ trước trượt sang nối với nguyên âm đầu của từ sau, nghe như hai từ dính thành một nhịp.",
  "nuot-am": "Khi /t/ hoặc /d/ đứng cuối một từ và theo sau là một phụ âm khác, người bản xứ thường giữ hơi lại chứ không bật rõ ra.",
  "dong-hoa": "Hai âm chạm nhau biến đổi thành âm dễ đọc hơn (như /d/ + /j/ thành /dʒ/), hoặc thêm âm lướt /w/, /j/ giữa hai nguyên âm.",
  "rut-gon": "Các từ chức năng như to, of, you thường đọc ngắn và yếu đi khi nói ở tốc độ bình thường.",
};

export type StressRuleId =
  | "danh-tinh-2"
  | "dong-tu-2"
  | "duoi-tion-ic"
  | "duoi-ty-gy-al"
  | "duoi-ee-eer"
  | "ghep-tien-to";

export type StressRule = {
  id: StressRuleId;
  title: string;
  ruleVi: string;
  examples: string[];
  noteVi: string;
};

export const WORD_STRESS_RULES: StressRule[] = [
  {
    id: "danh-tinh-2",
    title: "Danh từ & tính từ 2 âm tiết",
    ruleVi: "Phần lớn danh từ và tính từ có 2 âm tiết nhấn mạnh vào âm tiết đầu tiên.",
    examples: ["MAR-ket", "OF-fice", "HAP-py"],
    noteVi: "Một số ngoại lệ hay gặp: hotel, machine, police nhấn âm 2.",
  },
  {
    id: "dong-tu-2",
    title: "Động từ 2 âm tiết",
    ruleVi: "Nhiều động từ 2 âm tiết (nhất là từ có tiền tố be-, de-, re-, ex-, pre-) nhấn vào âm tiết thứ hai.",
    examples: ["be-GIN", "de-CIDE", "ex-PLAIN"],
    noteVi: "Động từ kết bằng -en, -er, -ow không nhấn như open, answer, follow thường nhấn âm 1.",
  },
  {
    id: "duoi-tion-ic",
    title: "Đuôi -tion, -sion, -ic",
    ruleVi: "Hầu hết từ kết thúc bằng -tion, -sion hoặc -ic nhấn vào âm tiết đứng ngay trước đuôi đó.",
    examples: ["de-CI-sion", "in-for-MA-tion", "e-LEC-tric"],
    noteVi: "Đây là quy tắc rất ít ngoại lệ; vài ngoại lệ hay gặp: TEL-e-vi-sion, POL-i-tics, AR-a-bic.",
  },
  {
    id: "duoi-ty-gy-al",
    title: "Đuôi -ty, -phy, -gy, -al",
    ruleVi: "Phần lớn từ có đuôi -ty, -phy, -gy, -al nhấn vào âm tiết thứ 3 tính từ cuối lên.",
    examples: ["QUAL-i-ty", "pho-TOG-ra-phy", "tech-NOL-o-gy"],
    noteVi: "Thử đếm ngược 1–2–3 từ âm cuối cùng; chú ý vài ngoại lệ đuôi -al như ar-RI-val, pro-PO-sal (nhấn âm thứ 2 từ cuối).",
  },
  {
    id: "duoi-ee-eer",
    title: "Đuôi -ee, -eer, -ese, -oo",
    ruleVi: "Từ kết thúc bằng -ee, -eer, -ese, -oo thường nhấn chính vào đuôi ở cuối từ.",
    examples: ["vol-un-TEER", "Vi-et-na-MESE", "bam-BOO"],
    noteVi: "Riêng 'employee' trong giọng Mỹ hay nhấn âm 2 (em-PLOY-ee) nên bài này không đưa vào nhóm đuôi -ee.",
  },
  {
    id: "ghep-tien-to",
    title: "Từ ghép danh từ & tiền tố",
    ruleVi: "Danh từ ghép (hai từ gộp lại) thường nhấn phần đầu; còn tiền tố un-, im-, dis-, inter-, under- ít khi nhận trọng âm chính.",
    examples: ["AIR-port", "NOTE-book", "un-HAP-py", "un-der-STAND"],
    noteVi: "Khi thêm tiền tố phủ định hoặc tiền tố như un-, im-, under-, trọng âm chính vẫn nằm ở từ gốc.",
  },
];

export type Intonation = "len" | "xuong";
export type SentenceStressGroup = "len-giong" | "hoi-thong-tin" | "tuong-phan";

export const SENTENCE_GROUP_LABELS: Record<SentenceStressGroup, string> = {
  "len-giong": "Lên giọng: hỏi lại & xác nhận",
  "hoi-thong-tin": "Hỏi thông tin & câu kể",
  "tuong-phan": "Nhấn đối chiếu & cảm thán",
};
