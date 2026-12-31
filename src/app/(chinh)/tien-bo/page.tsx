import Link from "@/components/di.tsx";
import { SKILLS } from "@content/types.ts";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import { StartPlacement } from "@/components/start.tsx";
import { Calendar90 } from "@/components/stats/calendar-90.tsx";
import { SkillLines } from "@/components/ui.tsx";
import { reached, targetAbility, toeicEstimate } from "@/lib/engine.ts";
import { scoreText } from "@/lib/exam.ts";
import { getExams } from "@/lib/exam-store.ts";
import { levelText, PART_NAME, SET_NAME, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { formatStudyTime, getStudyStats90 } from "@/lib/stats.ts";
import { getAbilities, getEstimateCounts, getFinished, getPartScores, getPastAbilities, getWeakPoints } from "@/lib/study.ts";
import { PageHead } from "@/components/tranh.tsx";

export const metadata = { title: "Tiến bộ" };
const grammarLevel = new Map(grammar.map(g => [lessonId(g.slug), g.level]));

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Progress() {
  const { user, profile } = await requireLearner();
  const [abilities, past, finished, weak, parts, exams, estimates, stats90] = await Promise.all([
    getAbilities(user.id), getPastAbilities(user.id), getFinished(user.id), getWeakPoints(user.id), getPartScores(user.id), getExams(user.id),
    getEstimateCounts(user.id), getStudyStats90(user.id),
  ]);
  const measured = SKILLS.filter((s) => abilities[s] !== undefined && !estimates[s]);
  const estimate = toeicEstimate(Object.fromEntries(measured.map((s) => [s, abilities[s]])));
  const target = targetAbility(profile.toeic, abilities);
  const unmeasured = SKILLS.filter((s) => !measured.includes(s));
  const hasStats90 = stats90.totalQuestions > 0 || stats90.totalLessons > 0;
  const accuracy90 = stats90.totalGraded > 0 ? Math.round((stats90.totalRight / stats90.totalGraded) * 100) : null;

  return (
    <div className="khung">
      <PageHead title="Tiến bộ" art="c-giao-vien" wall="xanh" actions={<><Link href="/tuan" className="nut nut-vien">Tổng kết tuần</Link><Link href="/ban-do" className="nut nut-vien">Đường tới mục tiêu</Link><Link href="/giay-khen" className="nut nut-vien">Làm giấy khen</Link></>}>Bạn đang ở đâu, phần nào đã vững, phần nào nên luyện thêm. Chỗ nào chưa đo thì ghi là chưa đo.</PageHead>
      <div className="mt-10 grid items-start gap-x-8 gap-y-10 lg:grid-cols-2">
      <section className="giay to-giay lg:col-span-2">
        <h2 className="text-2xl">Trình độ từng kỹ năng</h2>
        <div className="mt-3"><SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill], past: past[skill], samples: estimates[skill] }))} target={target} /></div>
        {unmeasured.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {unmeasured.map((s) => <StartPlacement key={s} skill={s} className="nut nut-vien">Đo phần {SKILL_NAME[s]}</StartPlacement>)}
          </div>
        )}
      </section>

      <section className="giay to-giay lg:col-span-2">
        <h2 className="text-2xl">Lịch học 90 ngày</h2>
        {hasStats90 ? (
          <p className="mt-1 text-chu-phu tabular-nums">
            90 ngày qua: {stats90.totalLessons} bài xong, {stats90.totalQuestions} câu đã làm
            {accuracy90 !== null ? `, đúng ${accuracy90}%` : ""}
            {`, khoảng ${formatStudyTime(stats90.totalSeconds)}`}.
          </p>
        ) : (
          <p className="mt-1 text-chu-phu">
            Chưa đủ dữ liệu trong 90 ngày qua. <Link href="/hom-nay" className="noi">Học bài đầu tiên</Link> để lịch bắt đầu ghi lại.
          </p>
        )}
        <div className="mt-4">
          <Calendar90 days={stats90.days} />
        </div>

        <h3 className="mt-6 text-base font-bold">Theo từng kỹ năng, 90 ngày qua</h3>
        <ul className="danh-sach mt-1">
          {stats90.bySkill.map((s) => {
            const has = s.lessons > 0 || s.questions > 0;
            const acc = s.graded > 0 ? Math.round((s.right / s.graded) * 100) : null;
            return (
              <li key={s.skill} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                <div className="min-w-0">
                  <span className="font-semibold">{SKILL_NAME[s.skill]}</span>
                  {has && (
                    <span className="ml-2 text-sm text-chu-phu tabular-nums">
                      {s.lessons} bài · {s.questions} câu
                    </span>
                  )}
                </div>
                <span className="text-sm text-chu-phu tabular-nums">
                  {has
                    ? `${acc !== null ? `đúng ${acc}%` : "chưa có câu chấm"} · ${formatStudyTime(s.seconds)}`
                    : "Chưa đủ dữ liệu"}
                </span>
              </li>
            );
          })}
        </ul>
        <details className="mt-2">
          <summary className="noi inline-flex min-h-11 items-center">Thời gian học tính thế nào?</summary>
          <p className="mt-1 text-sm text-chu-phu">
            Tính bằng khoảng thời gian giữa các câu trả lời trong cùng một lượt học (mỗi câu tối đa 5 phút để không cộng lúc bạn để máy mở), còn đề thi thử tính từ lúc mở tới lúc nộp. Phần ôn thẻ từ vựng được theo dõi riêng, không cộng ở bảng này.
          </p>
        </details>
      </section>

      <section className="giay to-giay">
        <h2 className="text-2xl">TOEIC Nghe và Đọc ước tính</h2>
        {estimate ? (
          <>
            <p className="mt-2 font-to text-5xl font-extrabold tabular-nums">{estimate.low}–{estimate.high} <span className="text-lg font-normal">điểm</span></p>
            <p className="mt-1 text-chu-phu">Nghe khoảng {estimate.listening}, Đọc khoảng {estimate.reading}.{profile.toeic && ` Mục tiêu của bạn: ${profile.toeic}.`}</p>
            <details className="mt-2">
              <summary className="noi inline-flex min-h-11 items-center">Con số này tính thế nào?</summary>
              <p className="mt-1">Lấy trình độ Nghe, Đọc, Từ và ngữ pháp trong trang này rồi đổi theo bảng của ETS, đơn vị ra đề TOEIC: A2 bắt đầu từ 225 điểm, B1 từ 550, B2 từ 785. Đây chưa phải kết quả thi thử, nên chỉ xem để biết mình đang ở khoảng nào.</p>
            </details>
          </>
        ) : <p className="mt-2">Cần đo xong Nghe, Đọc, Từ và ngữ pháp thì mới ước tính được.</p>}
      </section>

      {(exams.past.length > 0 || parts.length > 0) && (
        <section className="giay to-giay">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h2 className="text-2xl">Kết quả TOEIC</h2><Link href="/toeic" className="noi inline-flex min-h-11 items-center">Luyện TOEIC</Link></div>
          {exams.past.length > 0 && (
            <ul className="danh-sach mt-1">
              {exams.past.slice(0, 5).map((e) => (
                <li key={e.id}><Link href={`/thi/${e.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat"><span className="font-semibold tabular-nums">{scoreText(e.result)}</span><span className="text-chu-phu">{SET_NAME[e.set]}, ngày {date(e.at)}</span></Link></li>
              ))}
            </ul>
          )}
          {parts.length > 0 && (
            <>
              <h3 className="mt-6 font-semibold">Từng phần, 90 ngày qua</h3>
              <ul className="danh-sach mt-1">
                {parts.map((p) => <li key={p.part} className="flex flex-wrap justify-between gap-x-4 py-3"><span>{PART_NAME[p.part]}</span><span className="tabular-nums">đúng {p.right} trên {p.total} câu</span></li>)}
              </ul>
            </>
          )}
        </section>
      )}

      <section className="giay to-giay">
        <div className="flex flex-wrap items-center justify-between gap-x-4"><h2 className="text-2xl">Hay sai ở đâu</h2><Link href="/so-loi" className="noi inline-flex min-h-11 items-center">Mở sổ lỗi để luyện</Link></div>
        {weak.length ? (
          <ul className="danh-sach mt-1">
            {weak.map((w) => (
              <li key={w.skill + w.point} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                <span><strong>{w.point}</strong> <span className="text-chu-phu">{SKILL_NAME[w.skill]}</span></span>
                <span className="tabular-nums">sai {w.wrong} trên {w.total} câu</span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-2">Chưa có câu sai nào trong 60 ngày qua.</p>}
      </section>

      <section className="giay to-giay">
        <h2 className="text-2xl">Đã học {finished.length} bài</h2>
        {finished.length ? (
          <ul className="danh-sach mt-1">
            {finished.slice(0, 30).map((f) => (
              <li key={f.studyId}>
                <Link href={`/hoc/${f.studyId}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 hover:bg-bang-nhat">
                  <span><strong>{f.title}</strong> <span className="text-chu-phu">{SKILL_NAME[f.skill]} {grammarLevel.get(f.lessonId) ?? f.level}</span></span>
                  <span className="tabular-nums text-chu-phu">{f.graded ? `đúng ${Math.round(f.score * 100)}%` : "đã làm"}, ngày {date(f.at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="mt-2">Chưa có bài nào. <Link href="/hom-nay" className="noi">Học bài đầu tiên</Link></p>}
      </section>

      {unmeasured.length < SKILLS.length && (
        <section className="giay to-giay">
          <h2 className="text-2xl">Đo lại trình độ</h2>
          <p className="mt-1 text-chu-phu">Dùng khi thấy bài quá dễ hoặc quá khó. Kết quả mới thay kết quả cũ, các bài đã học vẫn giữ nguyên.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {measured.map((s) => (
              <StartPlacement key={s} skill={s} className="nut nut-vien">{SKILL_NAME[s]} ({levelText(reached(abilities[s]!))})</StartPlacement>
            ))}
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
