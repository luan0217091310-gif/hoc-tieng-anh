import "server-only";
import type { Item, Part } from "@content/types.ts";
import { isFourSkill, isListening } from "./exam.ts";
import { normalize } from "./grade.ts";

const isReading = (part: Part) => part === "p7" || isFourSkill(part, "r");

export type ExamHint = {
  /** Điểm kiến thức hoặc dạng câu hỏi đang kiểm tra. */
  point: string;
  /** Gợi ý cách nghĩ và cách làm — tuyệt đối không chứa đáp án hay lời thoại. */
  hint: string;
  /** Các ý nên có (với câu Nói/Viết) hoặc bước kiểm tra nhanh. */
  tips: string[];
};

const POINT_HINTS: [RegExp, string][] = [
  [/từ loại|danh từ|tính từ|trạng từ|động từ/i, "Xác định vị trí chỗ trống đứng sau từ nào (mạo từ, giới từ, chủ ngữ, động từ) để chọn đúng loại từ."],
  [/thì|quá khứ|tương lai|hiện tại/i, "Tìm mốc thời gian trong câu hoặc câu liền trước để chọn đúng thì động từ."],
  [/bị động/i, "Xem chủ ngữ là người làm hành động hay vật chịu tác động để chọn dạng chủ động hoặc bị động."],
  [/giới từ/i, "Nhìn cụm từ đứng ngay trước và ngay sau chỗ trống (ngày, giờ, nơi chốn hay cụm cố định đi với động từ)."],
  [/liên từ|từ nối|nhượng bộ|nguyên nhân/i, "Xác định quan hệ hai vế (nguyên nhân – kết quả, trái ngược, bổ sung) và xem sau chỗ trống là mệnh đề hay cụm danh từ."],
  [/đại từ|sở hữu|phản thân/i, "Tìm danh từ mà đại từ thay thế ở phía trước xem là số ít hay số nhiều, chủ ngữ hay tân ngữ."],
  [/so sánh/i, "Để ý các dấu hiệu đi kèm như “than”, “the”, “as… as” để chọn so sánh hơn, nhất hay ngang bằng."],
  [/điều kiện/i, "Kiểm tra thì ở vế “if” và vế chính để khớp loại câu điều kiện."],
  [/câu hỏi|hỏi đáp/i, "Bắt hai chữ đầu của câu hỏi để biết cần nghe thông tin gì, loại ngay phương án lặp từ đánh lạc hướng."],
  [/ý chính|mục đích|chủ đề/i, "Tập trung vào hai câu đầu bài nghe/bài đọc và tiêu đề để nắm bức tranh chung, đừng bám vào một chi tiết nhỏ."],
  [/suy luận/i, "Ghép ý người nói/viết gợi mở với hoàn cảnh chung; tránh chọn đáp án suy diễn quá xa bài."],
  [/chi tiết/i, "Quét từ khóa trong câu hỏi (tên riêng, ngày, giờ, địa điểm) rồi đối chiếu đúng dòng có từ đó."],
  [/điền câu|mạch văn/i, "Đọc liền câu đứng ngay trước và ngay sau chỗ trống để xem đại từ và ý nối có khớp mạch không."],
  [/từ vựng|cụm từ|nghĩa/i, "Đọc cả câu để đoán sắc thái nghĩa cần điền, loại các lựa chọn không hợp ngữ cảnh công việc hoặc đời sống."],
];

function slotHint(sentence: string): string | null {
  const [before = "", after = ""] = sentence.split("___");
  const prev = before.trim().split(/\s+/).at(-1)?.toLowerCase().replace(/[^a-z']/g, "") ?? "";
  const next = after.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z']/g, "") ?? "";

  if (["will", "would", "can", "could", "should", "must", "may", "might"].includes(prev))
    return "Ngay trước chỗ trống là trợ động từ khuyết thiếu, nên động từ đi sau thường ở dạng nguyên mẫu.";
  if (["a", "an", "the", "this", "that", "these", "those", "my", "our", "your", "their", "his", "her", "its"].includes(prev))
    return "Sau mạo từ hoặc từ chỉ sở hữu thường là danh từ (hoặc tính từ đứng trước danh từ).";
  if (["is", "are", "was", "were", "be", "been"].includes(prev))
    return "Sau động từ “to be” thường là tính từ, V-ing (tiếp diễn) hoặc V3/ed (bị động) tùy nghĩa câu.";
  if (["to"].includes(prev))
    return "Xem chữ “to” ở đây đi với động từ nguyên mẫu hay là giới từ đứng trước danh từ / V-ing.";
  if (["by", "in", "on", "at", "for", "with", "from", "of", "about", "without", "after", "before", "during"].includes(prev))
    return "Sau giới từ thường là danh từ, cụm danh từ hoặc động từ thêm “-ing”.";
  if (["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"].includes(next))
    return "Phía sau là thứ trong tuần — kiểm tra giới từ thời gian đi kèm ngày cụ thể.";
  if (["than"].includes(next))
    return "Phía sau có chữ “than”, nên chỗ trống thường là dạng so sánh hơn.";
  return null;
}

function askHint(ask: string, part: Part): string | null {
  const q = ask.trim().toLowerCase();
  if (/\bnot\b/.test(q)) return "Chú ý chữ “NOT”: cần tìm phương án KHÔNG đúng hoặc KHÔNG được nhắc tới, bằng cách loại trừ ba ý có thật trong bài.";
  if (/^where\b/.test(q)) return "Câu hỏi nơi chốn (Where): lắng nghe hoặc quét các từ chỉ địa điểm, phòng ban, cửa hàng hay bối cảnh công việc.";
  if (/^who\b/.test(q)) return "Câu hỏi người (Who): để ý chức danh, vai trò của người nói hoặc tên người được nhắc ở đầu bài.";
  if (/^when\b|what time|how long/.test(q)) return "Câu hỏi thời gian: kiểm tra kỹ ngày, giờ và xem có thông tin nào bị đổi sau đó không.";
  if (/^why\b|purpose|reason/.test(q)) return "Câu hỏi mục đích / lý do: câu trả lời thường nằm ngay phần mở đầu hoặc sau các từ như “because”, “so that”, “since”.";
  if (/next\b|will .* do|ask .* to do|suggest/.test(q)) return "Câu hỏi việc tiếp theo / lời đề nghị: tập trung vào một hai câu cuối của đoạn hội thoại hoặc bài đọc.";
  if (/impli|infer|suggest|most likely|probably/.test(q)) return "Câu hỏi suy luận: không lặp nguyên văn một từ, hãy ghép hai manh mối gần nhau để rút ra ý hợp lý nhất.";
  if (isListening(part)) return "Đọc kỹ câu hỏi để giữ sẵn từ khóa trong đầu rồi bấm nghe lại đoạn liên quan.";
  if (isReading(part)) return "Dùng từ khóa trong câu hỏi (tên riêng, số liệu, tiêu đề mục) để tìm đúng đoạn văn trước khi so từng đáp án.";
  return null;
}

function part2PromptHint(promptText: string): string {
  const q = promptText.trim().toLowerCase();
  if (/^when\b|^what time\b/.test(q)) return "Câu hỏi về thời gian: tìm lời đáp có mốc ngày, giờ hoặc khoảng thời gian; loại ngay câu trả lời Yes/No.";
  if (/^where\b/.test(q)) return "Câu hỏi về nơi chốn: tìm lời đáp chỉ vị trí, tòa nhà, tầng hoặc hướng đi; loại câu Yes/No.";
  if (/^who\b/.test(q)) return "Câu hỏi về người: tìm lời đáp có tên người, chức danh hoặc phòng ban phụ trách.";
  if (/^why\b/.test(q)) return "Câu hỏi lý do: tìm lời đáp giải thích nguyên nhân hoặc mục đích (không nhất thiết bắt đầu bằng “because”).";
  if (/^how (much|many|long|often|far)\b/.test(q)) return "Câu hỏi số lượng / giá / thời lượng / tần suất: tập trung nghe con số, đơn vị tiền hoặc tần suất.";
  if (/^how\b/.test(q)) return "Câu hỏi cách thức hoặc tình trạng: để ý phương tiện, cách làm hoặc nhận xét ngắn.";
  if (/^(do|does|did|is|are|was|were|have|has|can|could|would|will|should)\b/.test(q))
    return "Câu hỏi Có/Không hoặc lời nhờ vả: ngoài “Yes/No”, để ý các câu trả lời gián tiếp lịch sự (nhận lời, từ chối kèm lý do, hoặc hỏi lại).";
  return "Đây là câu trần thuật hoặc gợi ý ngắn: chọn lời phản hồi tự nhiên nhất theo ngữ cảnh, tránh đáp án chỉ lặp từ giống âm.";
}

const SPEAK_HINTS: Partial<Record<Part, string>> = {
  is1: "Trả lời thẳng câu hỏi ngay câu đầu, rồi thêm một lý do hoặc một ví dụ của chính bạn.",
  is2: "Dùng một phút ghi hai ba chữ khóa cho mỗi gợi ý trên thẻ, rồi kể lần lượt; dành nhiều thời gian nhất cho phần giải thích vì sao.",
  is3: "Nói về mọi người nói chung: nêu ý chính, giải thích vì sao, cho ví dụ, rồi thêm một mặt khác.",
};

/** Danh sách chuỗi nhạy cảm (đáp án đúng, bài mẫu, lời thoại) tuyệt đối không được xuất hiện trong gợi ý. */
function forbiddenPhrases(item: Item): string[] {
  const list: string[] = [];
  if (item.kind === "choice" || item.kind === "hear") list.push(item.options[0]);
  if (item.kind === "write") list.push(...item.answers);
  if (item.kind === "hear" && item.prompt) list.push(item.prompt[1]);
  if (item.kind === "speak" || item.kind === "compose") list.push(item.model);
  if (item.kind === "read") list.push(item.text);
  return list.map((s) => normalize(s)).filter((s) => s.length >= 3);
}

function isSafe(text: string, blocked: string[]): boolean {
  const norm = ` ${normalize(text)} `;
  return blocked.every((b) => !norm.includes(` ${b} `));
}

/**
 * Tạo gợi ý theo yêu cầu cho một câu trong đề thi (chỉ gọi ở chế độ Luyện có gợi ý).
 * Luôn kiểm lọc để gợi ý không bao giờ lộ đáp án đúng, bài mẫu hay lời thoại.
 */
export function buildExamHint(item: Item, part: Part): ExamHint {
  const blocked = forbiddenPhrases(item);
  const tips: string[] = [];
  let hint = "";

  if (item.kind === "hear") {
    if (part === "p1") {
      hint = "Chia bức ảnh thành người, hành động chính và vị trí đồ vật. Nghe từng câu để loại câu tả sai động từ hoặc nhắc tới thứ không có trong ảnh.";
      tips.push("Nghe kỹ động từ chia -ing (hành động đang xảy ra) và giới từ chỉ vị trí (on, next to, behind).");
      tips.push("Bạn có thể bấm nghe lại để kiểm tra kỹ phương án còn phân vân.");
    } else {
      hint = item.prompt ? part2PromptHint(item.prompt[1]) : "Tập trung vào hai chữ đầu của câu hỏi và loại phương án chỉ lặp lại từ đồng âm.";
      tips.push("Nếu hai phương án có vẻ sai rõ, phương án còn lại thường là câu trả lời gián tiếp.");
      tips.push("Bấm nghe lại nếu lỡ hai chữ đầu của câu hỏi.");
    }
  } else if (item.kind === "choice") {
    const byPoint = POINT_HINTS.find(([re]) => re.test(item.point))?.[1];
    const bySlot = item.sentence ? slotHint(item.sentence) : null;
    const byAsk = item.ask ? askHint(item.ask, part) : null;
    // Danh sách dùng chung: gợi ý như nhau ở mọi câu và không nhắc tên lựa chọn nào, để không lộ câu nào đúng.
    const byBank = !item.bank || (item.bank.length <= 3 && !item.bank.includes("Not given")) ? null : item.bank.length <= 3
      ? "Tìm câu trong bài nói về đúng ý này rồi so từng chữ: bài nói giống hệt, nói ngược lại, hay không hề nói tới?"
      : "Đọc lại đoạn hoặc câu liên quan, tự tóm ý bằng tiếng Việt, rồi mới tìm mục có cùng ý trong danh sách.";
    hint = byBank ?? byAsk ?? bySlot ?? byPoint ?? "Đọc kỹ câu hỏi và loại trừ trước hai phương án rõ ràng sai ngữ pháp hoặc sai nghĩa.";
    if (byPoint && byPoint !== hint) tips.push(byPoint);
    if (bySlot && bySlot !== hint) tips.push(bySlot);
    if (part === "p5" || part === "p6") tips.push("Đọc lại cả câu sau khi chọn nhẩm phương án để kiểm tra độ tự nhiên.");
    if (isListening(part)) tips.push("Chú ý các chữ báo đổi ý như “actually”, “instead”, “however” trong đoạn nghe.");
    if (isReading(part)) tips.push("Đối chiếu bằng chứng trong bài đọc thay vì chọn theo trí nhớ.");
  } else if (item.kind === "write") {
    hint = slotHint(item.given) ?? "Nhìn chữ đứng ngay trước và ngay sau chỗ trống để đoán cần danh từ, động từ, con số hay tên riêng.";
    tips.push(isListening(part) ? "Nghe lại đúng đoạn nhắc tới chữ đứng cạnh chỗ trống, rồi gõ đúng chữ nghe được." : "Tìm câu cùng ý trong bài, rồi chép đúng chữ trong bài, không đổi dạng.");
    tips.push("Đếm lại số chữ đề cho phép và soát chính tả, nhất là chữ s ở cuối.");
  } else if (item.kind === "read") {
    hint = "Đọc nhẩm trước một lượt để xác định chỗ ngắt hơi theo dấu phẩy, dấu chấm và từ khóa cần nhấn giọng.";
    tips.push("Giữ nhịp vừa phải, đọc rõ âm cuối của danh từ số nhiều và động từ quá khứ.");
    tips.push("Lên giọng nhẹ ở các mục đầu trong chuỗi liệt kê và hạ giọng ở cuối câu.");
  } else if (item.kind === "speak") {
    hint = part === "s2"
      ? "Đi theo bốn bước: nơi chụp ảnh → người và hành động (is/are + V-ing) → chi tiết theo vị trí → cảm nhận ngắn."
      : part === "s4"
        ? "Đọc kỹ dòng tương ứng trong bảng lịch, ghép thành câu đủ chủ ngữ – động từ thay vì chỉ đọc từ khóa."
        : part === "s5"
          ? "Nêu rõ lập trường ngay câu đầu, sau đó trình bày hai lý do và ít nhất một ví dụ cụ thể."
          : part === "vs1"
            ? "Trả lời đủ cả hai chủ đề quen thuộc, mỗi câu hỏi mở rộng thêm một câu lý do hoặc ví dụ ngắn."
            : part === "vs2"
              ? "Chốt ngay 1 giải pháp trong 3 lựa chọn, nêu hai lý do chọn và chỉ ra hạn chế của hai phương án còn lại."
              : SPEAK_HINTS[part] ?? (part === "vs3"
                ? "Giới thiệu chủ đề, phát triển lần lượt 2–3 ý gợi ý kèm ví dụ cụ thể rồi trả lời ngắn các câu hỏi mở rộng."
                : "Trả lời thẳng vào từng vế của câu hỏi bằng câu ngắn, rõ ràng; thêm lý do ngắn nếu còn giờ.");
    for (const p of item.points) tips.push(`Nên có ý: ${p.text}.`);
  } else if (item.kind === "compose") {
    if (item.words?.length) {
      hint = "Viết đúng một câu hoàn chỉnh tả bức ảnh, dùng đủ hai chữ đề cho (được phép chia thì hoặc đổi số ít/nhiều).";
      tips.push(`Kiểm tra đủ hai chữ bắt buộc: ${item.words.join(", ")}.`);
      tips.push("Kiểm tra mạo từ (a/an/the), chia động từ theo chủ ngữ, viết hoa đầu câu và dấu chấm cuối câu.");
    } else {
      hint = part === "iw1"
        ? "Bốn bước: nói lại đề bằng chữ khác → câu tổng quan nêu điểm nổi bật nhất → đoạn so sánh nhóm số thứ nhất → đoạn so sánh nhóm còn lại. Không nêu ý kiến."
        : part === "w2" || part === "vw1"
        ? "Chia thư thành ba phần gọn: lời chào đúng mức lịch sự → thân thư trả lời đủ từng yêu cầu của đề → lời kết và ký tên."
        : "Chia bài làm bốn đoạn rõ ràng: mở bài nêu lập trường → hai thân đoạn (mỗi đoạn một lý do kèm ví dụ) → kết bài.";
      for (const p of item.points) tips.push(`Ý cần đủ: ${p.text}.`);
      if (item.min > 5) tips.push(`Nên viết từ ${item.min} chữ trở lên và dành chút thời gian rà lại lỗi cơ bản.`);
    }
  } else {
    hint = "Đọc kỹ yêu cầu câu hỏi và kiểm tra lại trước khi chuyển sang câu kế tiếp.";
  }

  // Lưới an toàn: nếu bất kỳ câu gợi ý nào vô tình trùng đáp án/bài mẫu thì thay bằng gợi ý trung tính.
  const safeHint = isSafe(hint, blocked) ? hint : "Đọc kỹ yêu cầu câu hỏi, tìm từ khóa chính và loại trừ dần các phương án chưa khớp.";
  const safeTips = tips.filter((t) => isSafe(t, blocked));
  const safePoint = isSafe(item.point, blocked) ? item.point : "Kỹ năng làm bài";

  return { point: safePoint, hint: safeHint, tips: safeTips };
}
