import Link from "next/link";
import { PARTS, type Part } from "@content/types.ts";
import { StartExam, StartLesson } from "@/components/start.tsx";
import { EXAMS, scoreText } from "@/lib/exam.ts";
import { getExams } from "@/lib/exam-store.ts";
import { PART_GUIDE, PART_NAME, placeText, SET_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons, getLessonStatus, getPartScores } from "@/lib/study.ts";

export const metadata = { title: "TOEIC" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Toeic() {
  const { user, profile } = await requireLearner();
  const [{ cards, past }, lessons, status, scores] = await Promise.all([getExams(user.id), getLessons(), getLessonStatus(user.id), getPartScores(user.id)]);
  const parts = PARTS.filter((p) => lessons.some((l) => l.part === p));
  const score = (p: Part) => scores.find((s) => s.part === p);
  const weak = scores.filter((s) => parts.includes(s.part) && s.total >= 4).sort((a, b) => a.right / a.total - b.right / b.total)[0];
  // Một nút chính: đề đang dở, chưa có thì đề rút gọn.
  const main = cards.find((c) => c.open)?.set ?? "de-ngan";

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-3xl">TOEIC</h1>
        <a className="noi inline-flex min-h-11 items-center" href="#luyen-tung-phan">Luyện từng phần</a>
      </div>
      <p className="mt-2 max-w-2xl">Chọn <strong>Thi như thật</strong> để đo khoảng điểm đúng giờ, hoặc <strong>Luyện có gợi ý</strong> để xem hướng dẫn trước từng phần và gợi ý từng câu (không tính điểm). {profile.toeic ? `Mục tiêu của bạn: ${profile.toeic} điểm.` : <>Bạn chưa đặt điểm mục tiêu, <Link href="/bat-dau" className="noi">đặt ở đây</Link>.</>}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <section>
          <h2 className="text-xl">Phòng thi thử</h2>
          <ul className="danh-sach mt-1">
            {cards.map(({ set, questions, open, openPractice }) => (
              <li key={set} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                <div className="min-w-0 flex-1 basis-60">
                  <p className="font-semibold">{SET_NAME[set]} <span className="font-normal text-chu-phu">{EXAMS[set].minutes}</span></p>
                  <p className="text-chu-phu">
                    {open
                      ? `Đang thi dở (${open.answered}/${questions} câu, đồng hồ đang dừng).`
                      : openPractice
                        ? `Đang luyện dở (${openPractice.answered}/${questions} câu, có gợi ý).`
                        : EXAMS[set].about}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {open ? (
                    <Link href={`/thi/${open.id}`} className={`nut ${set === main ? "nut-chinh" : "nut-vien"}`} aria-label={`Làm tiếp ${SET_NAME[set]}`}>Làm tiếp</Link>
                  ) : (
                    <StartExam set={set} mode="that" className={`nut ${set === main ? "nut-chinh" : "nut-vien"}`} label={`Thi ${SET_NAME[set]}`}>Thi</StartExam>
                  )}
                  {openPractice ? (
                    <Link href={`/thi/${openPractice.id}`} className="nut nut-vien" aria-label={`Luyện tiếp ${SET_NAME[set]}`}>Luyện tiếp</Link>
                  ) : (
                    <StartExam set={set} mode="luyen" className="nut nut-vien" label={`Luyện có gợi ý ${SET_NAME[set]}`}>Luyện có gợi ý</StartExam>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl">Các lần đã làm</h2>
          {past.length ? (
            <ul className="danh-sach mt-1">
              {past.slice(0, 10).map((p) => (
                <li key={p.id}><Link href={`/thi/${p.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat"><span className="font-semibold tabular-nums">{scoreText(p.result)}</span><span className="text-chu-phu">{SET_NAME[p.set]}{p.mode === "luyen" ? " (luyện)" : ""}, {date(p.at)}</span></Link></li>
              ))}
            </ul>
          ) : <p className="mt-2 text-chu-phu">Chưa có lần nào. Đề rút gọn là chỗ bắt đầu tốt.</p>}
        </section>
      </div>

      <section className="mt-14">
        <h2 id="luyen-tung-phan" tabIndex={-1} className="scroll-mt-6 text-xl">Luyện từng phần</h2>
        {weak && <p className="mt-1">{PART_NAME[weak.part]} đang yếu nhất: đúng {weak.right} trên {weak.total} câu gần đây.</p>}
        <div className="mt-4 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          {parts.map((p) => {
            const s = score(p);
            return (
              <section key={p} id={p} className="scroll-mt-6">
                <h3 className="text-lg">{PART_NAME[p]}</h3>
                <p className="text-chu-phu">{PART_GUIDE[p]}{s && s.total >= 4 && ` Bạn đúng ${Math.round((s.right / s.total) * 100)}% của ${s.total} câu đã làm.`}</p>
                <ul className="danh-sach mt-1">
                  {lessons.filter((l) => l.part === p).map((l) => {
                    const st = status.get(l.id);
                    return (
                      <li key={l.id} className="flex items-center gap-4 py-3">
                        <div className="min-w-0 flex-1"><p className="font-semibold leading-snug">{l.title}</p><p className="text-chu-phu">{l.level}. {st?.open ? `Đang dở ở ${placeText(st.open)}` : st?.best != null ? `Đã học, đúng ${Math.round(st.best * 100)}%` : "Chưa học"}</p></div>
                        <StartLesson id={l.id} className="nut nut-vien" label={`${st?.open ? "Làm tiếp" : "Học"}: ${l.title}`}>{st?.open ? "Làm tiếp" : st?.done ? "Học lại" : "Học"}</StartLesson>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
        <p className="mt-8 text-chu-phu">Muốn luyện Nói và Viết theo từng dạng thì làm <Link href="/tu-chon?kynang=noi" className="noi">bài Nói</Link>, <Link href="/tu-chon?kynang=viet" className="noi">bài Viết</Link>, rồi thi thử hai đề ở trên.</p>
      </section>
    </div>
  );
}
