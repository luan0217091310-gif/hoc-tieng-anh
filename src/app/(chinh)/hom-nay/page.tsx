import Link from "next/link";
import { SKILLS } from "@content/types.ts";
import { StartLesson, StartPlacement, StartReview } from "@/components/start.tsx";
import { Sentence, SkillLines } from "@/components/ui.tsx";
import { targetAbility } from "@/lib/engine.ts";
import { placeText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getOpen, getPlan, PLACEMENT_ORDER, type OpenStudy } from "@/lib/study.ts";

export const metadata = { title: "Hôm nay" };

const BIG = "nut nut-phan min-h-14 px-10 text-lg";

const openTitle = (s: OpenStudy) =>
  s.kind === "lesson" ? s.title! : s.kind === "review" ? "Ôn câu từng sai" : `Đo trình độ phần ${SKILL_NAME[s.skill!]}`;

export default async function Today() {
  const { user, profile } = await requireLearner();
  const [abilities, open, plan] = await Promise.all([getAbilities(user.id), getOpen(user.id), getPlan(user.id, profile, 5)]);

  const unmeasured = PLACEMENT_ORDER.filter((s) => abilities[s] === undefined && !profile.skipped.includes(s));
  const current = open[0];
  const first = !current && unmeasured.length === 0 ? plan[0] : undefined;
  const rest = (first ? plan.slice(1) : plan).slice(0, 4);
  const target = targetAbility(profile.toeic, abilities);

  // Trên bảng luôn có đúng một câu dở, một lý do và một nút.
  const board = current
    ? {
        sentence: current.hook ?? (current.kind === "review" ? "You have seen this sentence ___." : "My English level is ___."),
        title: openTitle(current),
        why: current.kind === "placement" ? "Bạn đang làm dở phần này. Đo xong mới xếp được bài vừa sức." : `Bạn đang dở ở ${placeText(current)}. Vào là làm tiếp đúng câu đó.`,
        button: <Link href={`/hoc/${current.id}`} className={BIG}>Học tiếp</Link>,
      }
    : unmeasured.length
      ? {
          sentence: "My English level is ___.",
          title: `Đo trình độ phần ${SKILL_NAME[unmeasured[0]]}`,
          why: `Còn ${unmeasured.length} phần chưa đo. Đo xong thì bài học mới vừa sức với từng kỹ năng của bạn.`,
          button: <StartPlacement skill={unmeasured[0]} className={BIG}>Học tiếp</StartPlacement>,
        }
      : first?.kind === "review"
        ? { sentence: "You have seen this sentence ___.", title: `Ôn ${Math.min(10, first.count)} câu từng sai`, why: first.reason, button: <StartReview className={BIG}>Học tiếp</StartReview> }
        : first
          ? { sentence: first.lesson.hook, title: `${SKILL_NAME[first.lesson.skill]}: ${first.lesson.title}`, why: first.reason, button: <StartLesson id={first.lesson.id} className={BIG}>Học tiếp</StartLesson> }
          : null;

  return (
    <>
      {board && (
        <section className="tren-bang bg-bang text-white" aria-labelledby="cau-do">
          <div className="khung pb-10 pt-8 sm:pb-16 sm:pt-14">
            <h1 id="cau-do" className="max-w-4xl font-normal"><Sentence text={board.sentence} className="text-[1.75rem] leading-snug sm:text-5xl sm:leading-tight" /></h1>
            <div className="mt-8 flex flex-col gap-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-8">
              {board.button}
              <div className="max-w-xl">
                <p className="text-lg font-semibold">{board.title}</p>
                <p className="text-white/85">{board.why}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="khung grid gap-12 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 lg:pt-12">
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="text-xl">Sau đó</h2>
            <Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Tự chọn bài khác</Link>
          </div>
          <ul className="danh-sach">
            {open.slice(1).map((s) => (
              <Row key={s.id} title={openTitle(s)} why={`Còn dở ở ${s.kind === "placement" ? `câu ${s.position + 1}` : placeText(s)}.`}>
                <Link href={`/hoc/${s.id}`} className="nut nut-vien" aria-label={`Làm tiếp: ${openTitle(s)}`}>Làm tiếp</Link>
              </Row>
            ))}
            {rest.map((step) => step.kind === "review" ? (
              <Row key="on" title={`Ôn ${Math.min(10, step.count)} câu từng sai`} why={step.reason}><StartReview className="nut nut-vien">Ôn</StartReview></Row>
            ) : (
              <Row key={step.lesson.id} title={step.lesson.title} tag={`${SKILL_NAME[step.lesson.skill]} ${step.lesson.level}`} why={step.reason}>
                <StartLesson id={step.lesson.id} className="nut nut-vien" label={`Học: ${step.lesson.title}`}>Học</StartLesson>
              </Row>
            ))}
          </ul>
        </section>
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="text-xl">Bạn đang ở đâu</h2>
            <Link href="/tien-bo" className="noi inline-flex min-h-11 items-center">Xem kỹ hơn</Link>
          </div>
          <SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill] }))} target={target} />
        </section>
      </div>
    </>
  );
}

function Row({ title, tag, why, children }: { title: string; tag?: string; why: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{title}</p>
        {tag && <p className="text-sm text-bang">{tag}</p>}
        <p className="text-chu-phu">{why}</p>
      </div>
      {children}
    </li>
  );
}
