import Link from "@/components/di.tsx";
import { notFound, redirect } from "next/navigation";
import { Dictionary, Tap } from "@/components/reader.tsx";
import { ReviewView } from "@/components/player/review.tsx";
import { ModelAnswer } from "@/components/player/compose.tsx";
import { Celebrate } from "@/components/player/celebrate.tsx";
import { Player } from "@/components/player/player.tsx";
import { StartPlacement, StartStep, stepTitle } from "@/components/start.tsx";
import { Art } from "@/components/tranh.tsx";
import { SkillLines } from "@/components/ui.tsx";
import { targetAbility } from "@/lib/engine.ts";
import { levelText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getPlan, getStudy, getSummary, PLACEMENT_ORDER, type StudyView, type Summary } from "@/lib/study.ts";

export const metadata = { title: "Làm bài" };

export default async function StudyPage({ params }: PageProps<"/hoc/[id]">) {
  const { user, profile } = await requireLearner();
  const study = await getStudy(user.id, (await params).id);
  if (!study) notFound();
  if (study.kind === "exam") redirect(`/thi/${study.id}`);
  if (study.status === "open") return <Player key={study.id} initial={study} />;

  const [summary, abilities, plan] = await Promise.all([getSummary(user.id, study), getAbilities(user.id), getPlan(user.id, profile, 1)]);
  const target = targetAbility(profile.toeic, abilities);
  const next = plan[0];
  const nextSkill = PLACEMENT_ORDER.find((s) => abilities[s] === undefined && !profile.skipped.includes(s));
  const main = "nut nut-phan nut-to";

  return (
    <Dictionary>
    <main className="pb-20">
      <Celebrate id={study.id} />
      <div className="lop-hoc pb-2" data-buoi="trua">
        <div className="khung max-w-5xl! pt-6 sm:pt-10">
          <div className="tren-bang bang-go bang-hien px-6 pb-7 pt-7 sm:px-10 sm:pb-10 sm:pt-10 lg:pr-80">
          <h1 className="text-3xl sm:text-[2.75rem]">{headline(study, summary)}</h1>
          {study.kind !== "placement" && summary.total > 0 && summary.total <= 24 && <p className="mt-4 flex flex-wrap gap-2" aria-hidden>{Array.from({ length: summary.total }, (_, i) => <span key={i} className={`h-4 w-9 rounded-full ${i < summary.right ? "bg-phan" : "bg-white/20"}`} />)}</p>}
          <p className="mt-3 max-w-xl text-white/90 sm:text-lg">
            {study.kind === "placement"
              ? nextSkill ? `Phần kế tiếp là ${SKILL_NAME[nextSkill]}. Nghỉ ở đây cũng được, lần sau vào làm tiếp.` : "Đã đủ để xếp bài cho riêng bạn."
              : study.kind === "preview" ? "Đây là bài xem thử, không tính vào kết quả học của bạn." : next?.reason}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {study.kind === "placement" ? (
              nextSkill
                ? <StartPlacement skill={nextSkill} className={main}>Đo tiếp phần {SKILL_NAME[nextSkill]}</StartPlacement>
                : <Link href="/xep-trinh-do" className={main}>Xem kết quả cả năm phần</Link>
            ) : study.kind === "preview" ? <Link href="/quan-ly" className={main}>Về trang quản lý</Link>
              : next && <StartStep step={next} className={main}>Học tiếp: {next.kind === "lesson" ? next.lesson.title : stepTitle(next).toLowerCase()}</StartStep>}
            <Link href="/hom-nay" className="inline-flex min-h-11 items-center underline underline-offset-4">Dừng ở đây</Link>
          </div>
          </div>
          <Art name={summary.total > 0 && summary.right === 0 ? "c-ngu-phap" : "c-mung"} eager className="nhay-len pointer-events-none relative z-10 mx-auto -mb-1 -mt-3 h-44 w-auto lg:absolute lg:bottom-7 lg:right-[max(1rem,calc(50vw-33rem))] lg:mt-0 lg:h-72" />
        </div>
        <div className="ke-go absolute inset-x-0 bottom-0 rounded-none!" aria-hidden />
      </div>

      <div className="khung lan-luot max-w-4xl! space-y-7 pt-12">
        {study.skill && <section className="giay to-giay"><SkillLines skills={[{ skill: study.skill, value: abilities[study.skill] }]} target={target} /></section>}
        {summary.works.map((w) => (
          <section key={w.key} className="giay to-giay space-y-5">
            <h2 className="text-xl">{w.prompt}</h2>
            <p lang="en" className="hop whitespace-pre-line p-5 text-lg leading-relaxed"><Tap text={w.said} /></p>
            <ReviewView review={w.review} />
            {w.model && <ModelAnswer text={w.model} explain="So với bài của bạn: chỗ nào bài mẫu nói gọn hơn, chỗ nào bạn đã làm được rồi?" />}
          </section>
        ))}
        {summary.mistakes.length > 0 && study.kind !== "placement" && (
          <section className="giay to-giay">
            <h2 className="text-2xl">Câu cần xem lại</h2>
            <p className="text-chu-phu">Những câu này sẽ quay lại ở mục Ôn lại, bắt đầu từ ngày mai.</p>
            <ul className="danh-sach mt-2">
              {summary.mistakes.map((m) => (
                <li key={m.key} className="py-4">
                  <p className="text-chu-phu" lang={/[À-ỹ]/.test(m.prompt) ? undefined : "en"}>{m.prompt}</p>
                  <p className="text-lg font-semibold" lang="en"><Tap text={m.answer} /></p>
                  <p className="mt-1">{m.explain}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
    </Dictionary>
  );
}

function headline(study: StudyView, s: Summary) {
  if (study.kind === "placement") return `${SKILL_NAME[study.skill!]}: ${levelText(s.level)}`;
  if (s.total === 0) return s.works.length ? "Xong bài. Góp ý cho phần bạn làm ở bên dưới." : "Xong bài. Lần này không có câu nào được chấm.";
  if (s.right === 0) return "Bài này còn khó, từng câu sẽ quay lại";
  if (s.right === s.total) return `Đúng cả ${s.total} câu ngay lần đầu`;
  return `Đúng ${s.right} trên ${s.total} câu ngay lần đầu`;
}
