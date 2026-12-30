import Link from "next/link";
import { SKILLS } from "@content/types.ts";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import { StartPlacement } from "@/components/start.tsx";
import { SkillLines } from "@/components/ui.tsx";
import { reached, targetAbility, toeicEstimate } from "@/lib/engine.ts";
import { scoreText } from "@/lib/exam.ts";
import { getExams } from "@/lib/exam-store.ts";
import { levelText, PART_NAME, SET_NAME, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getEstimateCounts, getFinished, getPartScores, getPastAbilities, getWeakPoints } from "@/lib/study.ts";

export const metadata = { title: "Tiến bộ" };
const grammarLevel = new Map(grammar.map(g => [lessonId(g.slug), g.level]));

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Progress() {
  const { user, profile } = await requireLearner();
  const [abilities, past, finished, weak, parts, exams, estimates] = await Promise.all([
    getAbilities(user.id), getPastAbilities(user.id), getFinished(user.id), getWeakPoints(user.id), getPartScores(user.id), getExams(user.id),
    getEstimateCounts(user.id),
  ]);
  const measured = SKILLS.filter((s) => abilities[s] !== undefined && !estimates[s]);
  const estimate = toeicEstimate(Object.fromEntries(measured.map((s) => [s, abilities[s]])));
  const target = targetAbility(profile.toeic, abilities);
  const unmeasured = SKILLS.filter((s) => !measured.includes(s));

  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">Tiến bộ</h1>
      <section className="mt-6">
        <h2 className="text-xl">Trình độ từng kỹ năng</h2>
        <div className="mt-3"><SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill], past: past[skill], samples: estimates[skill] }))} target={target} /></div>
        {unmeasured.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {unmeasured.map((s) => <StartPlacement key={s} skill={s} className="nut nut-vien">Đo phần {SKILL_NAME[s]}</StartPlacement>)}
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl">TOEIC Nghe và Đọc ước tính</h2>
        {estimate ? (
          <>
            <p className="mt-2 text-4xl font-bold tabular-nums">{estimate.low}–{estimate.high} <span className="text-lg font-normal">điểm</span></p>
            <p className="mt-1 text-chu-phu">Nghe khoảng {estimate.listening}, Đọc khoảng {estimate.reading}.{profile.toeic && ` Mục tiêu của bạn: ${profile.toeic}.`}</p>
            <details className="mt-2">
              <summary className="noi inline-flex min-h-11 items-center">Con số này tính thế nào?</summary>
              <p className="mt-1">Lấy trình độ Nghe, Đọc, Từ và ngữ pháp trong trang này rồi đổi theo bảng của ETS, đơn vị ra đề TOEIC: A2 bắt đầu từ 225 điểm, B1 từ 550, B2 từ 785. Đây chưa phải kết quả thi thử, nên chỉ xem để biết mình đang ở khoảng nào.</p>
            </details>
          </>
        ) : <p className="mt-2">Cần đo xong Nghe, Đọc, Từ và ngữ pháp thì mới ước tính được.</p>}
      </section>

      {(exams.past.length > 0 || parts.length > 0) && (
        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h2 className="text-xl">Kết quả TOEIC</h2><Link href="/toeic" className="noi inline-flex min-h-11 items-center">Luyện TOEIC</Link></div>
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

      <section className="mt-12">
        <h2 className="text-xl">Hay sai ở đâu</h2>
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

      <section className="mt-12">
        <h2 className="text-xl">Đã học {finished.length} bài</h2>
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
        <section className="mt-12">
          <h2 className="text-xl">Đo lại trình độ</h2>
          <p className="mt-1 text-chu-phu">Dùng khi thấy bài quá dễ hoặc quá khó. Kết quả mới thay kết quả cũ, các bài đã học vẫn giữ nguyên.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {measured.map((s) => (
              <StartPlacement key={s} skill={s} className="nut nut-vien">{SKILL_NAME[s]} ({levelText(reached(abilities[s]!))})</StartPlacement>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
