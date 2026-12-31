import Link from "@/components/di.tsx";
import { SKILLS } from "@content/types.ts";
import { Dictionary, LookupButton } from "@/components/reader.tsx";
import { StartPlacement, StartStep, stepSentence, stepTitle } from "@/components/start.tsx";
import { Sentence, SkillLines } from "@/components/ui.tsx";
import { targetAbility } from "@/lib/engine.ts";
import { placeText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getEstimateCounts, getOpen, getPlan, PLACEMENT_ORDER, type OpenStudy } from "@/lib/study.ts";

export const metadata = { title: "Hôm nay" };

const BIG = "nut nut-phan min-h-14 shrink-0 px-10 text-lg";

const openHref = (s: OpenStudy) => (s.kind === "exam" ? `/thi/${s.id}` : `/hoc/${s.id}`);
const openPlace = (s: OpenStudy) =>
  s.kind === "exam" ? `đã làm ${s.position} trên ${s.total} câu` : s.kind === "placement" ? `câu ${s.position + 1}` : placeText(s);

const openTitle = (s: OpenStudy) =>
  s.kind === "lesson" ? s.title! : s.kind === "exam" ? `Thi thử TOEIC: ${s.title!.toLowerCase()}` : s.kind === "review" ? "Ôn câu từng sai" : `Đo trình độ phần ${SKILL_NAME[s.skill!]}`;

export default async function Today() {
  const { user, profile } = await requireLearner();
  const [abilities, open, estimates] = await Promise.all([getAbilities(user.id), getOpen(user.id), getEstimateCounts(user.id)]);
  const plan = await getPlan(user.id, profile, 5, { abilities, open, estimates });

  const unmeasured = PLACEMENT_ORDER.filter((s) => abilities[s] === undefined && !profile.skipped.includes(s));
  const current = open[0];
  const first = !current && unmeasured.length === 0 ? plan[0] : undefined;
  const rest = (first ? plan.slice(1) : plan).slice(0, 4);
  const target = targetAbility(profile.toeic, abilities);

  // Trên bảng luôn có đúng một câu dở, một lý do và một nút.
  const board = current
    ? {
        sentence: current.hook ?? (current.kind === "review" ? "You have seen this sentence ___." : current.kind === "exam" ? "My TOEIC score is about ___." : "My English level is ___."),
        title: openTitle(current),
        why: current.kind === "placement" ? "Bạn đang làm dở phần này. Đo xong mới xếp được bài vừa sức." : current.kind === "exam" ? `Bạn ${openPlace(current)}. Đồng hồ dừng từ lúc bạn rời đi.` : `Bạn đang dở ở ${openPlace(current)}. Vào là làm tiếp đúng câu đó.`,
        button: <Link href={openHref(current)} className={BIG}>Học tiếp</Link>,
      }
    : unmeasured.length
      ? {
          sentence: "My English level is ___.",
          title: `Đo trình độ phần ${SKILL_NAME[unmeasured[0]]}`,
          why: `Còn ${unmeasured.length} phần chưa đo. Đo xong thì bài học mới vừa sức với từng kỹ năng của bạn.`,
          button: <StartPlacement skill={unmeasured[0]} className={BIG}>Học tiếp</StartPlacement>,
        }
      : first
        ? { sentence: stepSentence(first), title: stepTitle(first), why: first.reason, button: <StartStep step={first} className={BIG}>Học tiếp</StartStep> }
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

      <Dictionary>
        <div className="khung grid gap-12 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 lg:pt-12">
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="text-xl">Sau đó</h2>
              <div className="flex flex-wrap items-center gap-x-4">
                <LookupButton />
                <Link href="/chu-de" className="noi inline-flex min-h-11 items-center">Theo chủ đề</Link>
                <Link href="/ghi-chu" className="noi inline-flex min-h-11 items-center">Ghi chú</Link>
                <Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Tự chọn bài khác</Link>
              </div>
            </div>
          <ul className="danh-sach">
            {open.slice(1).map((s) => (
              <Row key={s.id} title={openTitle(s)} why={s.kind === "exam" ? `Còn dở, ${openPlace(s)}.` : `Còn dở ở ${openPlace(s)}.`}>
                <Link href={openHref(s)} className="nut nut-vien" aria-label={`Làm tiếp: ${openTitle(s)}`}>Làm tiếp</Link>
              </Row>
            ))}
            {rest.map((step) => (
              <Row key={step.kind === "lesson" ? step.lesson.id : step.kind} title={step.kind === "lesson" ? step.lesson.title : stepTitle(step)}
                tag={step.kind === "lesson" ? `${SKILL_NAME[step.lesson.skill]} ${step.lesson.level}` : undefined} why={step.reason}>
                <StartStep step={step} className="nut nut-vien" label={`Học: ${stepTitle(step)}`}>{step.kind === "lesson" ? "Học" : step.kind === "exam" ? "Thi" : "Ôn"}</StartStep>
              </Row>
            ))}
          </ul>
        </section>
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="text-xl">Bạn đang ở đâu</h2>
            <Link href="/tien-bo" className="noi inline-flex min-h-11 items-center">Xem kỹ hơn</Link>
          </div>
          <SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill], samples: estimates[skill] }))} target={target} />
        </section>
      </div>
      </Dictionary>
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
