import type { Skill } from "@content/types.ts";

/**
 * Gom các điểm kiến thức lẻ tẻ (`point` của từng câu) thành loại lỗi để người học thấy mình vướng ở đâu.
 * Câu mới mang tên điểm lạ thì rơi vào loại chung của kỹ năng đó, không làm hỏng sổ lỗi.
 */
export type ErrorType = {
  id: string; name: string;
  /** Phần luyện: ngữ pháp và từ thì trộn được, nghe và đọc thì làm riêng vì phải nghe lại, đọc lại cả bài. */
  area: "ngu-phap" | "tu" | "nghe" | "doc" | "noi";
  /** Vì sao người Việt hay sai chỗ này. */
  why: string;
  /** Câu tự hỏi trước khi chọn. */
  check: string;
  /** Chủ điểm ngữ pháp nên đọc lại. */
  grammar?: string;
  /** Đúng tên điểm kiến thức, hoặc một phần tên khi là RegExp. */
  points: (string | RegExp)[];
};

const T = (id: string, area: ErrorType["area"], name: string, points: ErrorType["points"], why: string, check: string, grammar?: string): ErrorType => ({ id, area, name, points, why, check, grammar });

/** Xếp theo thứ tự nên học. Điểm khớp nhiều loại thì tính vào loại đứng trước. */
export const ERROR_TYPES: ErrorType[] = [
  T("be-have", "ngu-phap", "Động từ “be” và “have”", [/to be$/i, "Thiếu động từ “be”", "Have và has", "Nói tuổi", "Có và không có", "There is và there are"],
    "Tiếng Việt nói “Tôi mệt”, “Nhà có bốn người” mà không cần chữ “là”, nên dễ bỏ sót “am, is, are” hoặc dùng “have” thay cho “there is”.",
    "Câu này đã có động từ chưa? Người đứng đầu câu đi với “am”, “is” hay “are”?", "be"),
  T("hien-tai", "ngu-phap", "Thì hiện tại và đuôi “-s”", [/^Hiện tại đơn/, /hiện tại tiếp diễn/i, "Chia động từ hiện tại đơn", /^Hòa hợp chủ/],
    "Động từ tiếng Việt không đổi theo người, nên “she go” nghe vẫn xuôi tai. Tiếng Anh thì bắt buộc “she goes”.",
    "Chủ ngữ có thay được bằng “he, she, it” không? Việc này lặp lại hay đang xảy ra?", "hien-tai-don"),
  T("qua-khu", "ngu-phap", "Thì quá khứ", ["Quá khứ đơn", "Thì quá khứ đơn", "Quá khứ tiếp diễn", "Phủ định ở quá khứ", "Used to", "Kể chuyện đã xảy ra"],
    "Tiếng Việt chỉ thêm “hôm qua” là đủ hiểu. Tiếng Anh thì ngoài chữ đó, động từ cũng phải đổi.",
    "Việc này xong chưa, xong lúc nào? Đã có “did” thì động từ sau nó có trở về dạng gốc không?", "qua-khu"),
  T("hoan-thanh", "ngu-phap", "Các thì hoàn thành", [/hoàn thành$/],
    "Chữ “đã” trong tiếng Việt dịch được ra cả “did” lẫn “have done”, nên hay chọn lẫn hai thì.",
    "Câu có nói rõ lúc nào không? Có thì dùng quá khứ. Việc còn dính tới bây giờ thì dùng “have” cộng phân từ.", "hoan-thanh"),
  T("chon-thi", "ngu-phap", "Chọn đúng thì", ["Thì của động từ", "Dự định và dự đoán", "Tương lai tiếp diễn", "Mốc thời gian"],
    "Một câu tiếng Việt có thể ứng với nhiều thì, nên phải dựa vào chữ chỉ thời gian chứ không dịch theo cảm giác.",
    "Chữ chỉ thời gian trong câu là chữ nào? Hai việc thì việc nào xảy ra trước?", "du-dinh"),
  T("mao-tu", "ngu-phap", "“a, an, the” và số nhiều", [/mạo từ/i, /số nhiều/i, /^(Lượng từ|Từ chỉ lượng|Hỏi và tả số lượng|This, that, these)$/],
    "Tiếng Việt nói “ba quyển sách”, chữ “sách” không đổi và không có mạo từ, nên hay quên “s” và quên “a, the”.",
    "Vật này đếm được không, một hay nhiều? Người nghe đã biết là cái nào chưa?", "mao-tu"),
  T("gioi-tu", "ngu-phap", "Giới từ", [/^Giới từ/, "Phương tiện đi lại"],
    "Mỗi động từ, tính từ tiếng Anh đi với một giới từ riêng, dịch từ tiếng Việt sang thường sai.",
    "Đây là giờ (“at”), ngày (“on”) hay buổi, tháng (“in”)? Nếu không phải thời gian thì chữ đứng trước hay đi với giới từ nào?"),
  T("dai-tu", "ngu-phap", "Đại từ và sở hữu", [/^Đại từ(?! quan hệ)/, "Tính từ sở hữu"],
    "Tiếng Việt dùng “anh ấy” cho cả ba chỗ mà tiếng Anh tách thành “he, him, his”.",
    "Chữ này đứng trước động từ, sau động từ, hay đứng trước một danh từ?"),
  T("hoi-phu-dinh", "ngu-phap", "Đặt câu hỏi và câu phủ định", [/câu hỏi/i, /phủ định$/i, /^(Từ để hỏi|Trợ động từ|Hỏi để biết thêm|Hỏi giá|Hỏi thông tin|Hỏi tuổi|Hỏi cỡ|Hỏi giờ|Hỏi đường|Câu hỏi với do|Nói không thích)$/],
    "Tiếng Việt thêm “không” vào cuối câu là thành câu hỏi. Tiếng Anh phải đưa “do, does, did, is…” lên đầu.",
    "Câu đã có “be” hoặc “can” chưa? Chưa có thì cần “do, does” hay “did”?", "hoi"),
  T("khuyet-thieu", "ngu-phap", "“can, must, should” và lời suy đoán", [/khuyết thiếu/, /^(Bắt buộc, cấm và tùy chọn|Nói về khả năng|Lời khuyên|Should have|Suy đoán quá khứ|Suy đoán về quá khứ|Nói yêu cầu)$/],
    "Sau các chữ này động từ giữ nguyên, nhưng người học hay thêm “to” hoặc “-s” cho giống câu thường.",
    "Đây là khả năng, việc bắt buộc, lời khuyên hay lời đoán? Động từ phía sau đã ở dạng gốc chưa?", "quy-tac"),
  T("dieu-kien", "ngu-phap", "Câu điều kiện và câu ước", [/điều kiện/i, /giả định/i, "Câu ước", "Nói lời tiếc"],
    "Tiếng Việt chỉ có một chữ “nếu”. Tiếng Anh đổi thì để báo chuyện có thật, khó xảy ra, hay đã lỡ rồi.",
    "Chuyện này có thể xảy ra, trái với hiện tại, hay trái với quá khứ?", "dieu-kien-mot"),
  T("bi-dong", "ngu-phap", "Câu bị động", [/bị động/i],
    "Tiếng Việt hay bỏ chữ “được, bị”, nên khi viết tiếng Anh dễ quên “be” hoặc quên phân từ.",
    "Chủ ngữ tự làm việc đó hay được người khác làm cho? Câu đã đủ “be” cộng phân từ chưa?", "bi-dong"),
  T("quan-he", "ngu-phap", "Mệnh đề quan hệ và phân từ", [/quan hệ/, /phân từ/i],
    "Tiếng Việt nối bằng một chữ “mà”, còn tiếng Anh phải chọn “who, which, whose, where” theo thứ được nói tới.",
    "Chữ cần điền thay cho người, vật, nơi chốn, hay cho “của ai”? Sau nó còn thiếu chủ ngữ không?", "quan-he"),
  T("tuong-thuat", "ngu-phap", "Kể lại lời người khác", [/tường thuật/i, "Say và tell"],
    "Kể lại lời nói trong tiếng Anh phải lùi thì và đổi ngôi, tiếng Việt thì giữ nguyên.",
    "Lời gốc ở thì nào, lùi một bậc thành gì? “You, my, now” đổi thành gì?", "tuong-thuat"),
  T("dang-dong-tu", "ngu-phap", "“to do” hay “doing”", [/^(Danh động từ|V-ing sau giới từ|Động từ nguyên thể|Cấu trúc sau động từ|Stop|Get used to|Nói ý muốn)$/],
    "Tiếng Việt đặt hai động từ liền nhau (“muốn mua”), còn tiếng Anh cần “to” hoặc “-ing” ở giữa, tùy động từ đứng trước.",
    "Chữ đứng ngay trước là giới từ hay động từ? Động từ đó đi với “to” hay “-ing”?"),
  T("so-sanh", "ngu-phap", "So sánh, “too”, “enough”, “so”, “such”", [/^So sánh/, "Too và enough", "So và such"],
    "“Hơn” trong tiếng Việt đứng sau mọi tính từ như nhau, nên dễ viết “more big” hoặc thừa cả “more” lẫn “-er”.",
    "Tính từ này ngắn hay dài? Câu so hai thứ hay cả nhóm?", "so-sanh"),
  T("trat-tu", "ngu-phap", "Trật tự từ trong câu", [/^(Trật tự|Đảo ngữ|Vị trí trạng từ|Câu chẻ|Thừa “very”)/],
    "Tiếng Việt nói “bút đỏ”, tiếng Anh nói “red pen”. Câu hỏi và câu đảo ngữ cũng có thứ tự riêng.",
    "Đâu là chủ ngữ, đâu là động từ? Từ tả đã đứng trước danh từ chưa?", "dao-ngu"),
  T("tu-noi", "ngu-phap", "Từ nối câu", [/^(Từ nối|Cặp từ nối|Ghép “although… but”|Ghép “because… so”|Nhượng bộ|Nối hai ý trái dự đoán|Diễn đạt nguyên nhân|Nhấn ý đối lập|Nêu nguyên nhân)$/],
    "Tiếng Việt đi thành cặp “tuy… nhưng”, “vì… nên”. Tiếng Anh chỉ dùng một chữ trong mỗi cặp.",
    "Hai vế cùng chiều, trái chiều hay là nguyên nhân? Sau chỗ trống là cả câu hay chỉ một cụm danh từ?", "nhuong-bo"),
  T("loai-tu", "tu", "Dạng của từ", ["Loại từ", "Dạng của từ", "Trạng từ"],
    "“Thành công” trong tiếng Việt dùng được mọi chỗ. Tiếng Anh tách ra “success, successful, succeed, successfully”.",
    "Chỗ trống cần danh từ, động từ, tính từ hay trạng từ? Nhìn chữ đứng ngay trước và ngay sau."),
  T("von-tu", "tu", "Vốn từ và cụm từ", [/^(Vốn từ$|Cụm |Động từ ghép|Kết hợp từ|Từ dễ nhầm|Từ vựng|Từ về|Tính từ về|Câu chào|Câu đáp$|Số đếm|Ngày trong tuần|Nói (tên|quê quán|cảm giác|giờ|cỡ)$|Mặc thử|Chỉ đường|Gọi món)/],
    "Học từ lẻ thì nhớ nghĩa nhưng không biết nó hay đi với chữ nào.",
    "Chữ này hay đi cùng chữ nào? Bốn lựa chọn khác nhau ở nghĩa hay ở cách dùng?"),
  T("nghe-so", "nghe", "Nghe số, giờ và giá tiền", [/^Nghe (giờ|số$|giá|con số|số liệu)/, "Nghe tên đánh vần", "Nghe địa chỉ"],
    "“Thirteen” và “thirty” chỉ khác nhau ở chỗ nhấn. Người nói cũng hay nêu một số rồi đổi sang số khác.",
    "Số này nhấn ở đầu hay ở cuối? Sau đó người nói có đổi lại không?"),
  T("nghe-dap", "nghe", "Chọn câu đáp", [/^Part 2/, "Chọn câu đáp"],
    "Câu sai thường lặp lại một chữ vừa nghe để đánh lừa. Câu đúng nhiều khi trả lời vòng.",
    "Câu hỏi bắt đầu bằng chữ gì? Câu đáp có trả lời đúng chữ đó không?"),
  T("nghe-suy-luan", "nghe", "Nghe ra ý không nói thẳng", [/suy luận/i, "Hàm ý", /giọng điệu|hàm ý|thái độ/i, "Việc sắp làm"],
    "Người nói ít khi nói thẳng. Dịch từng chữ thì đúng nhưng vẫn lỡ mất ý thật.",
    "Người này nói câu đó để làm gì? Chuyện gì sẽ xảy ra tiếp?"),
  T("nghe-y-chinh", "nghe", "Nghe ý chính", [/^(Nghe ý chính|Ý chính|Chủ đề|Mục đích|Nơi |Người |Vai )/, /kết luận|trọng tâm|mục đích/i],
    "Mải nghe từng chữ nên hết bài mà không biết họ đang nói chuyện gì.",
    "Ai nói với ai, ở đâu, về việc gì? Trả lời được ba câu này là nắm được ý chính."),
  T("nghe-chi-tiet", "nghe", "Nghe chi tiết", [],
    "Nghe được chữ quen thì chọn ngay, trong khi chi tiết đúng thường đến sau chữ “but, actually, instead”.",
    "Câu hỏi hỏi về ai, cái gì? Chi tiết mình vừa nghe có bị sửa lại ở câu sau không?"),
  T("chep", "nghe", "Chép lại câu nghe được", ["Chép chính tả"],
    "Âm cuối và các chữ ngắn như “a, the, of” đọc rất lướt nên hay chép thiếu.",
    "Câu vừa chép đã đủ mạo từ, giới từ và đuôi “-s, -ed” chưa?"),
  T("doc-suy-luan", "doc", "Đọc ra ý không viết thẳng", [/suy luận|hàm ý|giọng điệu|thái độ|hiểu ý(?! chính)/i],
    "Đáp án không nằm nguyên văn trong bài, nên đi tìm chữ giống hệt sẽ chọn nhầm.",
    "Câu nào trong bài làm mình tin đáp án này? Không chỉ ra được thì có lẽ đang đoán."),
  T("doc-tu", "doc", "Đoán nghĩa của từ khi đọc", [/đoán nghĩa|vốn từ trong bài|từ vựng trong ngữ cảnh|đại từ thay thế|từ trong bài/i],
    "Gặp từ lạ thì dừng lại tra, hoặc chọn nghĩa quen nhất dù không hợp câu.",
    "Thay thử từng lựa chọn vào câu, câu nào vẫn giữ nguyên ý?"),
  T("doc-y-chinh", "doc", "Đọc ý chính", [/ý chính|mục đích|tiêu đề|hiểu cả bài|kết luận/i],
    "Chọn đáp án đúng với một câu trong bài, trong khi đề hỏi ý của cả bài.",
    "Nếu kể lại bài này trong một câu thì mình nói gì?"),
  T("doc-chi-tiet", "doc", "Đọc tìm chi tiết", [],
    "Thấy một chữ giống trong bài là chọn, không đọc hết câu chứa chữ đó.",
    "Câu chứa chi tiết này nói về đúng người, đúng lúc mà đề hỏi không?"),
  T("phat-am", "noi", "Phát âm", ["Phát âm", "Đọc to"],
    "Tiếng Việt không bật âm cuối, nên “like” dễ thành “lai”, “rice” thành “rai”.",
    "Âm cuối của từng chữ đã đọc ra chưa? Chữ nào trong câu cần nhấn?"),
  T("noi-cau", "noi", "Nói thành câu", [],
    "Nghĩ câu tiếng Việt rồi dịch từng chữ, nên thứ tự từ hay sai và hay thiếu động từ.",
    "Câu này nói về ai, làm gì? Nói câu ngắn nhất trước, rồi thêm sau."),
  T("viet-cau", "ngu-phap", "Viết câu đúng ý", [],
    "Dịch thẳng từ câu tiếng Việt nên câu thiếu động từ hoặc sai cách nói.",
    "Câu có chủ ngữ và động từ chưa? Có cách nói nào ngắn hơn không?"),
];

const BY_ID = new Map(ERROR_TYPES.map((t) => [t.id, t]));
export const errorType = (id: string) => BY_ID.get(id);
const AREA_OF: Record<Skill, ErrorType["area"][]> = { nghe: ["nghe"], doc: ["doc", "ngu-phap", "tu"], noi: ["noi", "ngu-phap", "tu"], viet: ["ngu-phap", "tu"], tu: ["ngu-phap", "tu"] };
const REST: Record<Skill, string> = { nghe: "nghe-chi-tiet", doc: "doc-chi-tiet", noi: "noi-cau", viet: "viet-cau", tu: "von-tu" };

const seen = new Map<string, ErrorType>();
/** Câu của Phòng sửa lỗi mang tên nhóm sau tiền tố này. */
const CLINIC = "Phòng sửa lỗi: ";

export function typeOf(skill: Skill, point: string): ErrorType {
  if (point.startsWith(CLINIC)) point = point.slice(CLINIC.length);
  const key = `${skill}|${point}`;
  const hit = seen.get(key);
  if (hit) return hit;
  // "Đọc hiểu điều kiện xảy ra" là hỏi về bài đọc, không phải câu điều kiện.
  const areas = point.startsWith("Đọc hiểu") ? (["doc"] as ErrorType["area"][]) : AREA_OF[skill];
  const found = ERROR_TYPES.find((t) => areas.includes(t.area) && t.points.some((p) => (typeof p === "string" ? p === point : p.test(point)))) ?? BY_ID.get(REST[skill])!;
  seen.set(key, found);
  return found;
}

/** Lượt luyện ghi "tron" cho ôn trộn, hoặc mã của loại lỗi. */
export const MIX = "tron";
export const focusTitle = (focus: string | null) => (focus === MIX ? "Ôn trộn ngữ pháp" : `Luyện: ${BY_ID.get(focus ?? "")?.name ?? "câu hay sai"}`);
