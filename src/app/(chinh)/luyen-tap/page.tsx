import Link from "@/components/di.tsx";
import { practiceSets } from "@content/nghe-noi/index.ts";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { scenes } from "@content/ngoai-doi.ts";
import { episodes } from "@content/podcast/index.ts";
import { stories } from "@content/truyen/index.ts";
import { SKILLS, TOPICS, type Skill } from "@content/types.ts";
import { VIDEOS } from "@content/video.ts";
import { Art, PageHead, type Wall } from "@/components/tranh.tsx";
import { FLUENCY, SKILL_NAME, WRITING } from "@/lib/labels.ts";
import { questions } from "@content/phan-xa.ts";
import { topics } from "@content/noi-ba-lan.ts";
import { diaryPrompts } from "@content/nhat-ky.ts";
import { stepLessons } from "@content/viet-tung-buoc.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons, getLessonStatus } from "@/lib/study.ts";
import type { Tranh } from "@/lib/tranh.ts";
import { getWordStats } from "@/lib/vocab.ts";
import { sets } from "@/lib/word-sets.ts";

export const metadata = { title: "Luyện tập" };

const SKILL_LOOK: Record<Skill, [art: Tranh, wall: Wall, what: string]> = {
  nghe: ["o-nghe", "xanh", "Hội thoại, bài nói, chép chính tả"], noi: ["o-noi", "hong", "Đọc theo, trả lời, đóng vai"], doc: ["o-doc", "vang", "Email, tin nhắn, bài báo ngắn"],
  viet: ["o-viet", "cam", "Viết câu, viết email, nêu ý kiến"], tu: ["o-tu", "troi", "Điền từ, sửa câu, xếp câu"],
};
const NICHE: Record<Wall, string> = { xanh: "bg-xanh/45", vang: "bg-vang/35", hong: "bg-hong/40", troi: "bg-troi/45", cam: "bg-cam/30" };

function Item({ href, art, wall, name, what, note }: { href: string; art: Tranh; wall: Wall; name: string; what: string; note: string }) {
  return (
    <li>
      <Link href={href} className="o-ke">
        <span className={`hoc ${NICHE[wall]}`}><Art name={art} className="nhac" /></span>
        <span className="flex flex-1 flex-col px-3.5 pb-4 pt-3 sm:px-5"><span className="font-to text-lg font-bold leading-tight sm:text-xl">{name}</span><span className="mt-1 hidden leading-snug sm:block">{what}</span><span className="mt-1 text-sm text-chu-phu sm:mt-auto sm:pt-1.5">{note}</span></span>
      </Link>
    </li>
  );
}

const Shelf = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-10 first:mt-4"><h2 className="text-2xl">{title}</h2><ul className="chia-the mt-4 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-4 sm:gap-x-6">{children}</ul></section>
);

export default async function Practice() {
  const { user } = await requireLearner();
  const [lessons, status, stats] = await Promise.all([getLessons(), getLessonStatus(user.id), getWordStats(user.id)]);
  const count = (skill: Skill) => {
    const own = lessons.filter((l) => !l.part && l.skill === skill);
    const done = own.filter((l) => status.get(l.id)?.done).length;
    return `${own.length} bài${done ? `, đã học ${done}` : ""}`;
  };
  return (
    <div className="khung">
      <PageHead title="Luyện tập" art="c-cap" wall="xanh">Muốn luyện gì thì lấy món đó trên kệ. Thứ tự nào cũng được.</PageHead>

      <Shelf title="Từ vựng">
        <Item href="/tu-vung" art="o-the-tu" wall="hong" name="Từ vựng theo chủ đề" what="Thẻ có hình, nghe đọc, câu ví dụ" note={`${sets.length} bộ từ`} />
        <Item href="/cum-tu" art="o-hop-the" wall="cam" name="Thẻ cụm và họ từ" what="150 cụm từ, trò make/do/take/have/get và 80 họ từ" note="Lưu thẳng vào lịch ôn" />
        <Item href="/tu-vung/cua-toi" art="o-hop-the" wall="vang" name="Từ của tôi và bộ tự tạo" what="Tự dán bộ từ, chơi trò, nghe nối tiếp" note={stats.total ? `${stats.total} từ, ${stats.due} từ đến hẹn ôn` : "Chưa có từ nào"} />
        <Item href="/tu-dien" art="o-tu-dien" wall="troi" name="Từ điển Anh–Việt" what="Tra nghĩa, phiên âm, dạng từ, ví dụ" note="Lưu thẳng để ôn" />
        <Item href="/tu-vung/vuon" art="cay-4" wall="xanh" name="Vườn từ vựng" what="Mỗi bộ từ là một chậu cây, học tới đâu lớn tới đó" note="Cây không bao giờ héo" />
      </Shelf>
      <Shelf title="Nghe, nói và đọc mở rộng">
        <Item href="/noi-troi-chay" art="o-noi" wall="hong" name={FLUENCY.title} what="Nghe rồi đáp ngay hoặc nói một đề ba lần" note={`${questions.length} câu, ${topics.length} đề`} />
        <Item href="/nghe-noi" art="o-nghe" wall="xanh" name="Chép chính tả và nói theo" what="Tô lỗi chính tả, chấm giọng ngay trên máy" note={`${practiceSets.length} bộ luyện, A1 tới C1`} />
        <Item href="/phat-am" art="o-loa" wall="cam" name="Phát âm, nối âm và ngữ điệu" what="44 âm IPA, nối âm, trọng âm từ và ngữ điệu câu" note="Giọng mẫu và bài luyện nghe" />
        <Item href="/giao-tiep" art="o-giao-tiep" wall="troi" name="Giao tiếp, cụm từ và thành ngữ" what="20 tình huống, cụm từ, thành ngữ B1–C1" note="300 câu kèm câu đáp lại" />
        <Item href="/truyen" art="o-truyen" wall="vang" name="Kệ truyện song ngữ" what="Đọc, nghe từng đoạn, chạm tra từ" note={`${stories.length} truyện, A1 tới C1`} />
        <Item href="/ngoai-doi" art="c-nghe" wall="troi" name="Nghe như ngoài đời" what="Sân bay, quán cà phê, điện thoại, cuộc họp; tự kéo tiếng ồn" note={`${scenes.length} bài ngắn, có giọng Anh và Mỹ`} />
        <Item href="/podcast" art="o-podcast" wall="hong" name="Podcast theo trình độ" what="Hội thoại tự nhiên kèm lời thoại đồng bộ" note={`${episodes.length} tập, A1 tới C1`} />
        <Item href="/video" art="o-video" wall="xanh" name="Video phụ đề Anh–Việt" what="Tự dừng mỗi câu, lặp câu, chạm tra từ" note={`${VIDEOS.length} video VOA công cộng`} />
        <Item href="/ke-sach" art="o-cap" wall="troi" name="Kệ sách của tôi" what="Truyện, podcast, video đang dở và đã lưu" note="Mở lại đúng chỗ" />
      </Shelf>
      <Shelf title="Kỹ năng và ngữ pháp">
        {SKILLS.map((s) => <Item key={s} href={`/tu-chon?kynang=${s}`} art={SKILL_LOOK[s][0]} wall={SKILL_LOOK[s][1]} name={SKILL_NAME[s]} what={SKILL_LOOK[s][2]} note={count(s)} />)}
        <Item href="/viet-tung-buoc" art="o-bac-thang" wall="xanh" name={WRITING.steps} what="Điền khung, nối câu, rồi ghép thành đoạn" note={`${stepLessons.length} bài, A2 tới B2`} />
        <Item href="/nhat-ky" art="o-nhat-ky" wall="troi" name={WRITING.diary} what="Mỗi lần một gợi ý, viết xong cất vào sổ riêng" note={`${diaryPrompts.length} gợi ý, sổ riêng của bạn`} />
        <Item href="/ngu-phap" art="o-ngu-phap" wall="vang" name="Ngữ pháp" what="Sơ đồ câu, quy tắc, bài tập có gợi ý" note={`${grammarLessons.length} chủ điểm, A1 tới C1`} />
        <Item href="/so-loi" art="o-kinh-lup" wall="xanh" name="Sổ lỗi" what="Câu sai gom theo loại, bấm là luyện đúng loại đó" note="Có bài ôn trộn ngữ pháp" />
        <Item href="/sua-loi" art="o-viet" wall="cam" name="Phòng sửa lỗi người Việt hay mắc" what="Bấm chỗ sai, sửa câu và viết lại câu tương tự" note="80 câu, 10 nhóm lỗi quen thuộc" />
        <Item href="/chu-de" art="o-chu-de" wall="hong" name="Học theo chủ đề" what="Gom đủ năm kỹ năng và từ vựng cùng chủ đề" note={`${TOPICS.length} chủ đề`} />
        <Item href="/lop" art="o-cap" wall="vang" name="Lớp của tôi" what="Vào lớp bằng mã, xem bài giáo viên giao" note="Rời lớp lúc nào cũng được" />
        <Item href="/tuan" art="o-dong-ho" wall="troi" name="Tổng kết tuần" what="Tuần này học gì, chỗ nào vững, nên học gì tiếp" note="Xem lại được các tuần trước" />
        <Item href="/ghi-chu" art="o-ghi-chu" wall="cam" name="Ghi chú của tôi" what="Lưu câu hay, lỗi hay sai và từ cần nhớ" note="Tìm lại nhanh" />
      </Shelf>
      <Shelf title="Kỳ thi">
        <Item href="/toeic" art="o-dong-ho" wall="troi" name="Thi thử TOEIC" what="Thi như thật, luyện có gợi ý và từng phần" note="Đủ bốn kỹ năng" />
        <Item href="/vstep" art="o-de-thi" wall="xanh" name="Thi thử VSTEP (B1–C1)" what="Đề đủ bốn kỹ năng, quy đổi bậc 3–5" note="80 câu, thang điểm 10" />
        <Item href="/ielts" art="o-cup" wall="hong" name="Thi thử IELTS Academic" what="Đề đủ bốn kỹ năng, có điền chữ và nối ý" note="91 câu, thang điểm 9" />
        <Item href="/giay-khen" art="o-trong" wall="vang" name="Giấy khen" what="Ghi lại số bài, số từ bạn đã học, tải về làm ảnh" note="Số liệu của chính bạn" />
      </Shelf>
    </div>
  );
}
