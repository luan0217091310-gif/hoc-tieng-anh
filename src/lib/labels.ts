import type { TrapId } from "@content/chung-cu/types.ts";
import { CLINIC_GROUP_LABELS, type ClinicGroupId } from "@content/sua-loi-nhom.ts";
import {
  COLLOCATION_TOPIC_LABELS,
  WORD_FORM_LABELS,
  type CollocationTopic,
  type WordFormPos,
} from "@content/the-cum-nhom.ts";
import type { Place } from "@content/ngoai-doi.ts";
import type { WordGroup, WordKind } from "@content/tu-vung/khuon.ts";
import type { Level, Part, Passage, Skill, TestSet, Topic } from "@content/types.ts";

export const SKILL_NAME: Record<Skill, string> = { nghe: "Nghe", noi: "Nói", doc: "Đọc", viet: "Viết", tu: "Từ và ngữ pháp" };
export const FLUENCY = { title: "Nói trôi chảy", quick: "Phản xạ", repeat: "Nói ba lần" } as const;
export const WRITING = { steps: "Viết từng bước", diary: "Nhật ký ba câu" } as const;
/** Bốn bước của một bài viết từng bước. */
export const STEP_NAME = ["Ba câu theo khung", "Nối hai câu", "Câu chủ đề", "Ghép thành đoạn"] as const;

export const TOPIC_NAME: Record<Topic, string> = {
  "cong-viec": "Công việc", "doi-song": "Đời sống", "du-lich": "Du lịch",
  "mua-sam": "Mua sắm", "suc-khoe": "Sức khỏe", "cong-nghe": "Công nghệ",
};

export const GOALS = {
  toeic: { name: "thi TOEIC", hint: "Nghe, đọc và ngữ pháp được xếp nhiều hơn" },
  "cong-viec": { name: "dùng trong công việc", hint: "Viết email và nói chuyện công việc nhiều hơn" },
  "giao-tiep": { name: "giao tiếp hằng ngày", hint: "Nói và nghe được xếp nhiều hơn" },
  "du-lich": { name: "đi du lịch", hint: "Nói và nghe được xếp nhiều hơn" },
} as const;
export type Goal = keyof typeof GOALS;

export const TOEIC_TARGETS = [450, 550, 650, 750, 850] as const;

export const FORM_NAME: Record<Passage["form"], string> = {
  email: "Email", "thong-bao": "Thông báo", "tin-nhan": "Tin nhắn", "bai-bao": "Bài báo ngắn", "danh-gia": "Bài đánh giá",
  "quang-cao": "Quảng cáo", lich: "Lịch", "hoa-don": "Hóa đơn", "trang-web": "Trang web", phieu: "Phiếu",
};

export const PART_NAME: Record<Part, string> = {
  p1: "Part 1: tả ảnh", p2: "Part 2: hỏi đáp", p3: "Part 3: hội thoại", p4: "Part 4: bài nói ngắn",
  p5: "Part 5: điền câu", p6: "Part 6: điền đoạn", p7: "Part 7: đọc hiểu",
  s1: "Câu 1–2: đọc to", s2: "Câu 3–4: tả ảnh", s3: "Câu 5–7: trả lời câu hỏi", s4: "Câu 8–10: trả lời theo thông tin", s5: "Câu 11: nêu ý kiến",
  w1: "Câu 1–5: viết câu theo ảnh", w2: "Câu 6–7: trả lời email", w3: "Câu 8: bài nêu ý kiến",
  vl1: "Nghe Phần 1: thông báo ngắn", vl2: "Nghe Phần 2: hội thoại", vl3: "Nghe Phần 3: bài nói chuyện",
  vr1: "Đọc Bài 1 (B1)", vr2: "Đọc Bài 2 (B1–B2)", vr3: "Đọc Bài 3 (B2)", vr4: "Đọc Bài 4 (B2–C1)",
  vw1: "Viết Bài 1: viết thư / email", vw2: "Viết Bài 2: bài luận",
  vs1: "Nói Phần 1: tương tác xã hội", vs2: "Nói Phần 2: thảo luận giải pháp", vs3: "Nói Phần 3: phát triển chủ đề",
  il1: "Nghe Phần 1: trao đổi hằng ngày", il2: "Nghe Phần 2: lời giới thiệu", il3: "Nghe Phần 3: bàn chuyện học", il4: "Nghe Phần 4: bài giảng",
  ir1: "Đọc Bài 1", ir2: "Đọc Bài 2", ir3: "Đọc Bài 3",
  iw1: "Viết Bài 1: tả số liệu", iw2: "Viết Bài 2: bài luận",
  is1: "Nói Phần 1: hỏi về bạn", is2: "Nói Phần 2: thẻ đề", is3: "Nói Phần 3: bàn sâu hơn",
};
export const PART_GUIDE: Record<Part, string> = {
  p1: "Nghe bốn câu, chọn câu tả đúng bức ảnh.", p2: "Nghe một câu nói và ba lời đáp, chọn lời đáp hợp nhất.",
  p3: "Đọc trước ba câu hỏi, nghe hội thoại rồi trả lời.", p4: "Đọc trước ba câu hỏi, nghe bài nói rồi trả lời.",
  p5: "Chọn từ điền vào chỗ trống.", p6: "Chọn từ hoặc câu điền vào từng chỗ trống trong bài.", p7: "Đọc bài rồi trả lời câu hỏi.",
  s1: "Chuẩn bị rồi đọc to đoạn văn.", s2: "Nhìn ảnh rồi tả bằng tiếng Anh.", s3: "Trả lời câu hỏi phỏng vấn.",
  s4: "Xem thông tin rồi trả lời người gọi điện.", s5: "Nêu ý kiến, có lý do và ví dụ.",
  w1: "Viết một câu tả ảnh, dùng cả hai chữ đã cho.", w2: "Đọc email rồi viết thư trả lời.", w3: "Viết bài nêu ý kiến, có lý do và ví dụ.",
  vl1: "Nghe từng thông báo hoặc chỉ dẫn ngắn một lần rồi chọn đáp án đúng.",
  vl2: "Đọc trước bốn câu hỏi, nghe hội thoại rồi trả lời.",
  vl3: "Đọc trước năm câu hỏi, nghe bài nói hoặc bài giảng rồi trả lời.",
  vr1: "Đọc bài văn thứ nhất rồi trả lời mười câu hỏi.",
  vr2: "Đọc bài văn thứ hai rồi trả lời mười câu hỏi.",
  vr3: "Đọc bài văn thứ ba rồi trả lời mười câu hỏi.",
  vr4: "Đọc bài văn học thuật rồi trả lời mười câu hỏi.",
  vw1: "Viết thư hoặc email dài tối thiểu 120 từ theo đúng yêu cầu đề (chiếm 1/3 điểm Viết).",
  vw2: "Viết bài luận dài tối thiểu 250 từ nêu quan điểm có lý do và ví dụ (chiếm 2/3 điểm Viết).",
  vs1: "Trả lời tự nhiên các câu hỏi về hai chủ đề quen thuộc hằng ngày.",
  vs2: "Chọn một giải pháp tốt nhất trong ba gợi ý, giải thích lý do chọn và lý do không chọn hai phương án còn lại.",
  vs3: "Phát triển chủ đề theo dàn ý gợi ý rồi trả lời các câu hỏi mở rộng.",
  il1: "Đọc trước phiếu, nghe hai người trao đổi rồi điền chữ còn thiếu.",
  il2: "Đọc trước câu hỏi, nghe lời giới thiệu rồi chọn đáp án.",
  il3: "Đọc trước câu hỏi, nghe nhóm sinh viên bàn bài rồi chọn đáp án.",
  il4: "Đọc trước bản ghi, nghe bài giảng rồi điền chữ còn thiếu.",
  ir1: "Đọc bài rồi trả lời mười ba câu hỏi.", ir2: "Đọc bài rồi trả lời mười ba câu hỏi.", ir3: "Đọc bài rồi trả lời mười bốn câu hỏi.",
  iw1: "Tả và so sánh số liệu trong bảng, ít nhất 150 từ, không nêu ý kiến.",
  iw2: "Viết bài luận ít nhất 250 từ, trả lời đủ mọi ý đề hỏi.",
  is1: "Trả lời câu hỏi ngắn về bản thân, mỗi câu hai ba ý.", is2: "Chuẩn bị một phút theo thẻ đề rồi nói tới hai phút.", is3: "Trả lời câu hỏi rộng hơn, có lý do và ví dụ.",
};
export const SET_NAME: Record<Exclude<TestSet, "luyen">, string> = {
  "de-ngan": "Đề rút gọn", "de-1": "Đề đầy đủ số 1", "de-2": "Đề đầy đủ số 2", "de-3": "Đề đầy đủ số 3", "de-4": "Đề đầy đủ số 4", "de-5": "Đề đầy đủ số 5", "de-6": "Đề đầy đủ số 6", "de-7": "Đề đầy đủ số 7", "de-8": "Đề đầy đủ số 8", "de-9": "Đề đầy đủ số 9", "de-10": "Đề đầy đủ số 10", "de-11": "Đề đầy đủ số 11", "de-12": "Đề đầy đủ số 12", "noi-1": "Đề Nói số 1", "noi-2": "Đề Nói số 2", "viet-1": "Đề Viết số 1", "viet-2": "Đề Viết số 2",
  "vstep-1": "Đề VSTEP số 1 (B1–C1)", "ielts-1": "Đề IELTS Academic số 1",
};
export const REVIEWER = { ai: "AI đọc bài và góp ý", "quy-tac": "Máy dò theo quy tắc, không phải AI" } as const;

export type Reached = Level | null;
export const levelText = (level: Reached) => level ?? "Mới bắt đầu";

/** Đang ở câu nào. Câu sai hỏi lại cuối bài được đếm riêng, để số câu của bài không tăng lên khi làm sai. */
export const placeText = ({ position, fresh, total }: { position: number; fresh: number; total: number }) =>
  position < fresh ? `câu ${position + 1} trên ${fresh}` : `phần làm lại, câu ${position - fresh + 1} trên ${total - fresh}`;

/* ---------- Từ vựng ---------- */

export const GROUP_NAME: Record<WordGroup, string> = {
  "con-nguoi": "Con người", "doi-song": "Đời sống", "an-uong": "Ăn uống", "thien-nhien": "Thiên nhiên", "di-lai": "Đi lại", "cong-viec": "Công việc",
  "hoc-tap": "Học tập", "giai-tri": "Giải trí", "khoa-hoc": "Khoa học", "xa-hoi": "Xã hội", "ngon-ngu": "Mô tả và hành động", toeic: "Từ vựng TOEIC", "hoc-thuat": "Từ học thuật", "bai-hoc": "Từ đi cùng bài học",
};
export const KIND_NAME: Record<WordKind, string> = { dt: "danh từ", "đt": "động từ", tt: "tính từ", trt: "trạng từ" };
export const COLLOCATION_TOPIC_NAME: Record<CollocationTopic, string> = COLLOCATION_TOPIC_LABELS;
export const WORD_FORM_NAME: Record<WordFormPos, string> = WORD_FORM_LABELS;

/** Các trò chơi với từ. `tron` trộn mọi kiểu, dùng khi học một phần mới. */
export const PLAYS = {
  tron: { name: "Luyện trộn", hint: "Mỗi từ một kiểu hỏi khác nhau" },
  hinh: { name: "Nhìn hình chọn từ", hint: "Bốn từ, một từ đúng với hình" },
  nghe: { name: "Nghe rồi chọn hình", hint: "Nghe từ, chọn hình khớp" },
  ghep: { name: "Ghép cặp", hint: "Nối từ với hình của nó" },
  dien: { name: "Điền vào câu", hint: "Chọn từ hợp với chỗ trống" },
  go: { name: "Nhìn hình viết từ", hint: "Tự viết từ, có gợi ý chữ đầu" },
  chep: { name: "Nghe viết lại", hint: "Nghe từ rồi viết đúng chính tả" },
} as const;
export type Play = keyof typeof PLAYS;

export const STATE_NAME = { "dang-hoc": "Đang học", "dang-on": "Đang ôn", "da-thuoc": "Đã thuộc" } as const;

/** 75 giây thành "1:15". */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Bẫy hay gặp trong lựa chọn sai của đề thi, kèm cách tránh. */
export const TRAP_NAME: Record<TrapId, { name: string; tip: string }> = {
  "gan-am": { name: "Từ nghe gần giống", tip: "Đừng chọn chỉ vì nghe được một chữ quen. Đối chiếu nghĩa cả câu." },
  "lap-tu": { name: "Lặp từ nhưng sai ý", tip: "Lựa chọn dùng lại đúng chữ trong bài hay là bẫy. Đáp án đúng thường nói bằng chữ khác." },
  "dung-nua": { name: "Đúng một nửa", tip: "Đọc hết lựa chọn. Một chi tiết sai là cả câu sai." },
  "sai-nguoi": { name: "Của người khác, vật khác", tip: "Gạch chân câu hỏi đang hỏi ai hay cái gì trước khi nghe, đọc." },
  "sai-gio": { name: "Sai thời điểm", tip: "Bài hay nhắc vài mốc giờ. Ghi mỗi mốc kèm việc của nó." },
  "lac-cau-hoi": { name: "Trả lời câu hỏi khác", tip: "Giữ chắc từ để hỏi đầu câu: Where, When, Who, Why." },
  "nguoc-bai": { name: "Nói ngược với bài", tip: "Để ý not, no longer, but, instead: chúng đổi hẳn ý câu." },
  "khong-noi": { name: "Bài không nói tới", tip: "Nghe hợp lý chưa đủ. Phải chỉ ra được câu nào trong bài nói vậy." },
  "nghia-khac": { name: "Nghĩa khác của từ đó", tip: "Thay thử từng lựa chọn vào câu trong bài, xem câu còn đúng nghĩa không." },
};
export const CLINIC_GROUP_NAME: Record<ClinicGroupId, string> = CLINIC_GROUP_LABELS;

/** Bốn thứ riêng tư, người học tự bật từng thứ cho giáo viên xem. */
export const SHARE_NAME = {
  noi: { name: "Bài nói", hint: "Phần chữ máy nghe được từ các câu nói trong bài học. Trang không giữ giọng của bạn." },
  viet: { name: "Bài viết", hint: "Câu trả lời tự viết trong bài học. Nhật ký thì không bao giờ cho xem." },
  "ghi-chu": { name: "Ghi chú", hint: "Mọi ghi chú bạn đã lưu, kể cả trước khi vào lớp." },
  tu: { name: "Sổ từ", hint: "Các từ bạn đã lưu để ôn, kể cả trước khi vào lớp." },
} as const;
export type Share = keyof typeof SHARE_NAME;
/** Những gì giáo viên luôn thấy khi người học còn ở trong lớp. */
export const CLASS_SEES = ["Tên của bạn và những bài bạn đã làm xong từ lúc vào lớp", "Tỉ lệ trả lời đúng của bạn", "Loại câu bạn hay sai, và những câu cả lớp cùng sai"] as const;

/** "2027-01-05" thành "5/1". */
export const shortDay = (day: string) => { const [, m, d] = day.split("-").map(Number); return `${d}/${m}`; };

/** Bốn nơi của mục Nghe như ngoài đời. */
export const PLACE_NAME: Record<Place, { name: string; noise: string }> = {
  "san-bay": { name: "Sân bay", noise: "Sảnh rộng, tiếng loa vang, tiếng người và va-li." },
  "quan-ca-phe": { name: "Quán cà phê", noise: "Khách nói chuyện, tiếng ly tách, tiếng máy pha." },
  "dien-thoai": { name: "Điện thoại", noise: "Giọng bị bóp nhỏ, tiếng rè, có lúc hụt sóng." },
  "cuoc-hop": { name: "Cuộc họp", noise: "Tiếng máy lạnh, tiếng gõ phím, người nói nhỏ bên cạnh." },
};
