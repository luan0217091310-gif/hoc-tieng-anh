import Link from "next/link";
import { SKILLS } from "@content/types.ts";
import { StartPlacement } from "@/components/start.tsx";
import { SkillLines } from "@/components/ui.tsx";
import { reached, targetAbility, toeicEstimate } from "@/lib/engine.ts";
import { levelText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getFinished, getWeakPoints } from "@/lib/study.ts";

export const metadata = { title: "Tiến bộ" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Progress() {
  const { user, profile } = await requireLearner();
  const [abilities, finished, weak] = await Promise.all([getAbilities(user.id), getFinished(user.id), getWeakPoints(user.id)]);
  const estimate = toeicEstimate(abilities);
  const target = targetAbility(profile.toeic, abilities);
  const unmeasured = SKILLS.filter((s) => abilities[s] === undefined);

  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">Tiến bộ</h1>
      <section className="mt-6">
        <h2 className="text-xl">Trình độ từng kỹ năng</h2>
        <div className="mt-3"><SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill] }))} target={target} /></div>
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
                  <span><strong>{f.title}</strong> <span className="text-chu-phu">{SKILL_NAME[f.skill]} {f.level}</span></span>
                  <span className="tabular-nums text-chu-phu">đúng {Math.round(f.score * 100)}%, ngày {date(f.at)}</span>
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
            {SKILLS.filter((s) => abilities[s] !== undefined).map((s) => (
              <StartPlacement key={s} skill={s} className="nut nut-vien">{SKILL_NAME[s]} ({levelText(reached(abilities[s]!))})</StartPlacement>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
