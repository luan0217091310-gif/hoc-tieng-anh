import { SITUATIONS } from "@content/giao-tiep.ts";
import { practiceSets } from "@content/nghe-noi/index.ts";
import { grammar } from "@content/ngu-phap/index.ts";
import { scenes } from "@content/ngoai-doi.ts";
import { episodes } from "@content/podcast/index.ts";
import { stories } from "@content/truyen/index.ts";
import { VIDEOS } from "@content/video.ts";
import { FLUENCY, PLACE_NAME, SKILL_NAME, WRITING } from "./labels.ts";
import type { LessonInfo } from "./engine.ts";
import type { Tranh } from "./tranh.ts";
import { sets } from "./word-sets.ts";

export type Hit = { kind: string; name: string; note: string; href: string; art?: Tranh; pic?: number };
type Row = Hit & { keys: string };

/** Bỏ dấu và chữ hoa, để gõ "tu vung" vẫn ra "Từ vựng". */
export const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
const row = (h: Hit, more = ""): Row => ({ ...h, keys: plain(`${h.name} ${h.note} ${more}`) });

const PAGES: Row[] = ([
  [FLUENCY.title, "Luyện phản xạ, nói một đề ba lần", "/noi-troi-chay", "o-noi", "noi ba lan fluency speaking"],
  [WRITING.steps, "Từ một câu tới cả đoạn văn", "/viet-tung-buoc", "o-bac-thang", "viet doan van cau chu de noi cau writing paragraph"], [WRITING.diary, "Mỗi lần một gợi ý, viết ba câu", "/nhat-ky", "o-nhat-ky", "so viet diary journal"],
  ["Từ vựng theo chủ đề", "Thẻ có hình, trò chơi", "/tu-vung", "o-the-tu", "tu moi hoc tu flashcard"], ["Thẻ cụm và họ từ", "150 cụm từ, trò make/do/take/have/get và 80 họ từ", "/cum-tu", "o-hop-the", "cum tu collocation ho tu word family make do take have get toeic part 5"], ["Vườn từ vựng", "Mỗi chủ đề là một cây", "/tu-vung/vuon", "cay-4", "cay"], ["Từ của tôi", "Từ đã lưu và bộ tự tạo", "/tu-vung/cua-toi", "o-hop-the", "bo tu"],
  ["Từ điển Anh–Việt", "Tra nghĩa, phiên âm, ví dụ", "/tu-dien", "o-tu-dien", "tra tu dictionary"], ["Chép chính tả và nói theo", "Nghe câu, chép lại, nhại giọng", "/nghe-noi", "o-nghe", "dictation shadowing"],
  ["Nghe như ngoài đời", "Sân bay, quán cà phê, điện thoại, cuộc họp", "/ngoai-doi", "o-nghe", "on ao tieng on noise nghe nhanh giong anh my san bay quan ca phe dien thoai hop airport cafe phone meeting"],
  ["Phát âm, nối âm và ngữ điệu", "44 âm IPA, nối âm, trọng âm, ngữ điệu", "/phat-am", "o-loa", "ipa pronunciation noi am nuot am trong am ngu dieu stress intonation linking"], ["Giao tiếp và thành ngữ", "Tình huống, cụm từ", "/giao-tiep", "o-giao-tiep", "speaking idiom"], ["Truyện song ngữ", "Đọc và nghe từng đoạn", "/truyen", "o-truyen", "doc truyen story"],
  ["Podcast", "Hội thoại theo trình độ", "/podcast", "o-podcast", "nghe"], ["Video", "Phụ đề Anh–Việt", "/video", "o-video", "phim voa"], ["Ngữ pháp", "Sơ đồ câu và bài tập", "/ngu-phap", "o-ngu-phap", "grammar thi thoi"], ["Phòng sửa lỗi người Việt hay mắc", "80 câu, 10 nhóm lỗi hay dịch từng chữ", "/sua-loi", "o-viet", "sua loi vietnamese mistakes error clinic"], ["Học theo chủ đề", "Gom đủ kỹ năng", "/chu-de", "o-chu-de", "topic"],
  ["Ghi chú", "Câu hay, lỗi hay sai", "/ghi-chu", "o-ghi-chu", "note so tay"], ["Kệ sách của tôi", "Truyện, podcast, video đã xong", "/ke-sach", "o-truyen", "da doc da nghe"], ["Tự chọn bài", "Lọc theo kỹ năng, trình độ", "/tu-chon", "o-viet", "bai hoc nghe noi doc viet"],
  ["Thi thử TOEIC", "Bốn kỹ năng, có gợi ý", "/toeic", "o-de-thi", "de thi"], ["Thi thử VSTEP", "Bậc 3 tới 5", "/vstep", "o-de-thi", "de thi b1 b2"], ["Thi thử IELTS Academic", "Thang điểm 9", "/ielts", "o-de-thi", "de thi"],
  ["Ôn lại", "Câu sai và từ đến hẹn", "/on-lai", "o-dong-ho", "review"], ["Sổ lỗi", "Câu sai gom theo loại, ôn trộn ngữ pháp", "/so-loi", "o-kinh-lup", "hay sai loi mistake on tron"], ["Tiến bộ", "Trình độ từng kỹ năng", "/tien-bo", "cay-3", "thong ke diem"], ["Tổng kết tuần", "Tuần này học gì, nên học gì tiếp", "/tuan", "o-dong-ho", "bay ngay tuan truoc thong ke"], ["Đường tới mục tiêu", "Từng chặng, mỗi chặng làm được gì", "/ban-do", "o-cup", "ban do lo trinh chang a1 a2 b1 b2 c1 muc tieu"], ["Đặt câu với từ đã nhớ", "Viết câu của mình, máy dò lỗi", "/tu-vung/cua-toi#cau-cua-ban", "o-viet", "viet cau"], ["Lớp của tôi", "Vào lớp bằng mã, bài giáo viên giao", "/lop", "o-cap", "lop hoc giao vien ma lop bai tap ve nha class teacher"], ["Tài khoản", "Mục tiêu, âm thanh, nền sáng tối", "/tai-khoan", "o-cap", "mat khau cai dat dang xuat"],
] as const).map(([name, note, href, art, more]) => row({ kind: "Mục", name, note, href, art }, more));

const FIXED: Row[] = [
  ...PAGES,
  ...sets.filter((s) => s.group !== "bai-hoc").map((s) => row({ kind: "Bộ từ", name: s.name, note: `${s.words.length} từ`, href: `/tu-vung/${s.id}`, pic: s.cover ?? s.words.find((w) => w.pic)?.pic })),
  ...grammar.map((g) => row({ kind: "Ngữ pháp", name: g.title, note: `${g.level}. ${g.use}`, href: `/ngu-phap/${g.slug}`, art: "o-ngu-phap" }, g.group)),
  ...stories.map((s) => row({ kind: "Truyện", name: s.en, note: `${s.level}. ${s.vi}`, href: `/truyen/${s.slug}`, art: "o-truyen" })),
  ...scenes.map((s) => row({ kind: "Nghe ngoài đời", name: s.title, note: `${s.level}. ${PLACE_NAME[s.place].name}`, href: `/ngoai-doi/${s.slug}`, art: "o-nghe" })),
  ...episodes.map((e) => row({ kind: "Podcast", name: e.title, note: `${e.level}. ${e.vi}`, href: `/podcast/${e.slug}`, art: "o-podcast" }, e.topic)),
  ...VIDEOS.map((v) => row({ kind: "Video", name: v.title, note: `${v.level}. ${v.summary}`, href: `/video/${v.slug}`, art: "o-video" })),
  ...practiceSets.map((p) => row({ kind: "Nghe nói", name: p.title, note: `${p.level}. Chép chính tả, ${p.lines.length} câu`, href: `/nghe-noi/${p.id}/chep`, art: "o-nghe" })),
  ...SITUATIONS.map((t) => row({ kind: "Tình huống", name: t.title, note: t.summary, href: `/giao-tiep?tinhhuong=${t.id}`, art: "o-giao-tiep" })),
];
/** Từ đơn: tìm theo tiếng Anh hoặc nghĩa tiếng Việt, đưa tới từ điển. */
const WORDS = [...new Map(sets.flatMap((s) => s.words).map((w) => [w.word.toLowerCase(), w])).values()].map((w) => ({ w, en: w.word.toLowerCase(), vi: plain(w.meaning) }));

/** Tên bắt đầu bằng chữ cần tìm đứng trước, rồi tới từ bắt đầu, rồi tới chỗ khác. */
const score = (name: string, keys: string, q: string) => (name.startsWith(q) ? 3 : ` ${name}`.includes(` ${q}`) ? 2 : q.split(" ").every((part) => keys.includes(part)) ? 1 : 0);

export function search(raw: string, lessons: LessonInfo[]): Hit[] {
  const q = plain(raw).slice(0, 60);
  if (!q) return PAGES.slice(0, 8);
  const own = lessons.map((l) => row({ kind: "Bài học", name: l.title, note: `${SKILL_NAME[l.skill]} ${l.level}`, href: `/tu-chon?kynang=${l.skill}&muc=${l.level}#${l.id}`, art: "o-viet" }));
  const found = [...FIXED, ...own].map((r) => ({ r, s: score(plain(r.name), r.keys, q) })).filter((x) => x.s).sort((a, b) => b.s - a.s);
  const words = WORDS.map((x) => ({ x, s: x.en === q ? 5 : x.en.startsWith(q) ? 3 : ` ${x.vi},`.includes(` ${q},`) ? 2.5 : ` ${x.vi}`.includes(` ${q}`) ? 1 : 0 })).filter((x) => x.s).sort((a, b) => b.s - a.s || a.x.en.length - b.x.en.length);
  const asHit = ({ x: { w } }: (typeof words)[number]): Hit => ({ kind: "Từ", name: w.word, note: w.meaning, href: `/tu-dien?tu=${encodeURIComponent(w.word)}`, pic: w.pic });
  const exact = words[0]?.s >= 2.5 ? words.slice(0, 4) : [];
  return [...exact.map(asHit), ...found.slice(0, 14).map(({ r: { keys: _, ...hit } }) => hit), ...words.slice(exact.length, exact.length + 6).map(asHit)].slice(0, 18);
}
