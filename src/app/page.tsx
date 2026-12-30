import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { lessons } from "@content/index.ts";
import { SKILLS, type Level } from "@content/types.ts";
import { Compass } from "@/components/landing/compass.tsx";
import css from "@/components/landing/landing.module.css";
import { Capy, Shelf, type Course } from "@/components/landing/shelf.tsx";
import { Stage } from "@/components/landing/stage.tsx";
import { ThemeToggle } from "@/components/landing/theme.tsx";
import { TryIt } from "@/components/try-it.tsx";
import { currentUser } from "@/lib/auth.ts";
import { EXAM_SETS, familyOf } from "@/lib/exam.ts";
import { SKILL_NAME } from "@/lib/labels.ts";

export const metadata: Metadata = { title: { absolute: "CapyUp: học tiếng Anh theo nhịp của bạn" } };

/** Lộ trình trong sách lấy từ bài học có thật, nên thêm bài là số ở đây tự đổi. */
const course = (level: Level) => {
  const own = lessons.filter((l) => l.level === level && !l.part);
  return {
    size: `${own.length} bài, ${own.reduce((n, l) => n + l.items.length, 0)} câu`,
    steps: SKILLS.map((s) => { const list = own.filter((l) => l.skill === s); return { name: SKILL_NAME[s], note: `${list.length} bài, mở đầu bằng “${list[0].title}”` }; }),
  };
};
/** Chỉ đếm bài luyện từng phần, không đếm các phần nằm trong đề thi thử. */
const parts = lessons.filter((l) => l.part && (!l.set || l.set === "luyen"));
const COURSES: Course[] = [
  { id: "a2", name: "Tiếng Anh nền tảng", level: "A2", who: "Cho người mất gốc hoặc mới quay lại: câu ngắn, tình huống quen thuộc.", ...course("A2") },
  { id: "b1", name: "Giao tiếp hằng ngày", level: "B1", who: "Cho người đọc hiểu được nhưng còn ngại nói, ngại viết.", ...course("B1") },
  {
    id: "toeic", name: "Luyện thi TOEIC", level: "Mục tiêu 750+", who: "Cho người cần chứng chỉ để đi làm hoặc ra trường.", size: `${parts.length} bài luyện, ${EXAM_SETS.filter((set) => familyOf(set) === "toeic").length} đề thi thử`,
    steps: [
      { name: "Luyện từng phần", note: `${parts.length} bài, từ tả ảnh tới đọc hiểu` }, { name: "Đề rút gọn", note: "50 câu, thử sức khi ít thời gian" },
      { name: "Đề đầy đủ", note: "200 câu, đúng giờ như thi thật" }, { name: "Nói và Viết", note: "11 câu nói, 8 câu viết" },
    ],
    foot: "750+ là mục tiêu bạn tự đặt. Điểm thi thử luôn là một khoảng ước tính.",
  },
];

const BARS = [["Nghe", 62], ["Nói", 28], ["Đọc", 78], ["Viết", 45]] as const;
const DAYS = [1, 3, 7, 16, 35];

export default async function Welcome() {
  if (await currentUser()) redirect("/hom-nay");
  return (
    <div className={css.trang}>
      <header className={css.nav}>
        <Link href="/" className={css.logo}><Capy /><span>CapyUp</span></Link>
        <nav aria-label="Trong trang này"><a href="#cach-hoc">Cách học</a><a href="#khoa-hoc">Khóa học</a><a href="#danh-gia">Đánh giá kỹ năng</a></nav>
        <ThemeToggle className={css.nutNen} />
        <Link href="/dang-nhap" className={css.vao}>Đăng nhập</Link>
      </header>
      <main>
        <Stage
          hero={
            <div>
              <h1 className={css.tieuDe}>Học tiếng Anh <span>theo nhịp</span> <span>của bạn</span></h1>
              <p>Đo riêng từng kỹ năng, nhận bài đúng chỗ còn yếu, nghỉ lúc nào cũng được. Có luyện thi TOEIC.</p>
              <div className={css.hangNut}><a href="#khoa-hoc" className={css.nut3d}>Khám phá khóa học</a><Link href="/dang-ky" className={css.nutPhang}>Tạo tài khoản</Link></div>
            </div>
          }
          cards={[
            <div key="lo-trinh">
              <h2>Lộ trình cá nhân hóa</h2>
              <p>Đo riêng nghe, nói, đọc, viết. Yếu phần nào, phần đó được xếp bài nhiều hơn.</p>
              <dl className={css.cot}>{BARS.map(([name, v]) => <div key={name} data-yeu={v < 30 || undefined}><dt>{name}</dt><dd><span style={{ width: `${v}%` }} /></dd></div>)}</dl>
              <p className={css.ghi}>Ví dụ: Nói đang thấp nhất, nên bài kế tiếp là bài Nói.</p>
            </div>,
            <div key="cau-sai">
              <h2>Câu sai tự động quay lại</h2>
              <p>Sai hôm nay thì vài ngày sau gặp lại đúng câu đó, mỗi lần nhớ được là một lần giãn ra.</p>
              <ol className={css.ngay}>{DAYS.map((d) => <li key={d}><strong>{d}</strong><span>ngày</span></li>)}</ol>
              <p className={css.ghi}>Quên thì bắt đầu lại từ 1 ngày, không bị trừ điểm.</p>
            </div>,
            <div key="linh-hoat">
              <h2>Học linh hoạt 15 phút/ngày</h2>
              <p>Có 15 phút thì học 15 phút. Dừng giữa bài, hôm sau mở ra đúng câu đang dở.</p>
              <div className={css.dangDo}>{Array.from({ length: 8 }, (_, i) => <span key={i} data-xong={i < 3 || undefined} data-day={i === 3 || undefined}>{i === 3 ? "4" : ""}</span>)}</div>
              <p className={css.ghi}>Ví dụ: hôm qua dừng ở câu 4, hôm nay học tiếp từ câu 4.</p>
            </div>,
          ]}
        />

        <section id="khoa-hoc" className={css.phan}>
          <h2 className={css.tieuDeNho}>Tủ sách khóa học</h2>
          <p className={css.loiDan}>Chọn một cuốn, mở ra xem bên trong có gì.</p>
          <Shelf courses={COURSES} />
        </section>

        <section className={css.phan} aria-label="Học thử một câu">
          <div className={`${css.bangXanh} tren-bang`}><TryIt /></div>
        </section>

        <section id="danh-gia" className={css.phan}>
          <div className={css.laBan}>
            <Compass className={css.kim} />
            <div><h2>Chưa biết bắt đầu từ đâu? Đánh giá kỹ năng ngay</h2><p>Mỗi kỹ năng đo riêng bằng vài câu ngắn. Đo xong là có bài đầu tiên.</p></div>
            <Link href="/dang-ky" className={css.nut3d}>Đánh giá ngay</Link>
          </div>
        </section>
      </main>
      <footer className={css.chan}><p>CapyUp</p><p>TOEIC là nhãn hiệu của ETS. Trang này không do ETS làm hay xác nhận.</p></footer>
    </div>
  );
}
