import { SKILLS } from "@content/types.ts";
import Link from "@/components/di.tsx";
import { Desk } from "@/components/goc/ban-hoc.tsx";
import { Session, type SessionStep } from "@/components/goc/buoi-hoc.tsx";
import { MyCapy } from "@/components/goc/capy-toi.tsx";
import { ClassWindow } from "@/components/goc/cua-so.tsx";
import { Tour } from "@/components/goc/lam-quen.tsx";
import { Dictionary, LookupButton } from "@/components/reader.tsx";
import { StartLesson, StartPlacement, StartStep, stepSentence, stepTitle } from "@/components/start.tsx";
import { Sentence, SkillLines } from "@/components/ui.tsx";
import { roadTo } from "@/lib/ban-do.ts";
import { targetAbility, type PlanStep } from "@/lib/engine.ts";
import { dayPart, GREETING, hourInVietnam } from "@/lib/gio.ts";
import { placeText, shortDay, SKILL_NAME } from "@/lib/labels.ts";
import { myHomework } from "@/lib/lop.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getEstimateCounts, getOpen, getPlan, lessonMinutes, PLACEMENT_ORDER, type OpenStudy } from "@/lib/study.ts";

export const metadata = { title: "Hôm nay" };

const BIG = "nut nut-phan nut-to shrink-0";

const openHref = (s: OpenStudy) => (s.kind === "exam" ? `/thi/${s.id}` : `/hoc/${s.id}`);
const openPlace = (s: OpenStudy) =>
  s.kind === "exam" ? `đã làm ${s.position} trên ${s.total} câu` : s.kind === "placement" ? `câu ${s.position + 1}` : placeText(s);

const openTitle = (s: OpenStudy) =>
  s.kind === "lesson" || s.kind === "drill" ? s.title! : s.kind === "exam" ? `Thi thử TOEIC: ${s.title!.toLowerCase()}` : s.kind === "review" ? "Ôn câu từng sai" : `Đo trình độ phần ${SKILL_NAME[s.skill!]}`;

const stepMinutes = (step: PlanStep, lessons: Map<string, number>) =>
  step.kind === "lesson" ? (lessons.get(step.lesson.id) ?? 5) : step.kind === "mix" ? 6 : step.kind === "exam" ? 35 : step.kind === "words" ? Math.max(2, Math.ceil(Math.min(15, step.count) / 5)) : Math.max(2, Math.ceil(Math.min(10, step.count) * 0.6));

export default async function Today() {
  const { user, profile } = await requireLearner();
  const [abilities, open, estimates, homework] = await Promise.all([getAbilities(user.id), getOpen(user.id), getEstimateCounts(user.id), myHomework(user.id)]);
  const given = homework.filter((h) => !h.done);
  const plan = await getPlan(user.id, profile, 8, { abilities, open, estimates });

  const unmeasured = PLACEMENT_ORDER.filter((s) => abilities[s] === undefined && !profile.skipped.includes(s));
  const current = open[0];
  const first = !current && unmeasured.length === 0 ? plan[0] : undefined;
  const rest = first ? plan.slice(1) : plan;
  const minutes = await lessonMinutes(rest.flatMap((s) => (s.kind === "lesson" ? s.lesson.id : [])));
  const target = targetAbility(profile.toeic, abilities);
  const road = roadTo(abilities, estimates, target), stage = road.stages[road.at];
  const part = dayPart(hourInVietnam());

  // Trên bảng luôn có đúng một câu dở, một lý do và một nút.
  const board = current
    ? {
        sentence: current.hook ?? (current.kind === "review" || current.kind === "drill" ? "You have seen this sentence ___." : current.kind === "exam" ? "My TOEIC score is about ___." : "My English level is ___."),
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

  const steps = rest.map((step): SessionStep => {
    const m = stepMinutes(step, minutes);
    return {
      key: step.kind === "lesson" ? step.lesson.id : step.kind, minutes: m,
      row: (
        <Row title={step.kind === "lesson" ? step.lesson.title : stepTitle(step)} tag={step.kind === "lesson" ? `${SKILL_NAME[step.lesson.skill]} ${step.lesson.level}, chừng ${m} phút` : `Chừng ${m} phút`} why={step.reason}>
          <StartStep step={step} className="nut nut-vien shrink-0" label={`Học: ${stepTitle(step)}`}>{step.kind === "lesson" ? "Học" : step.kind === "exam" ? "Thi" : "Ôn"}</StartStep>
        </Row>
      ),
    };
  });

  return (
    <>
      <section className="lop-hoc" data-buoi={part} aria-labelledby={board ? "cau-do" : "chao"}>
        <div className="khung grid items-end gap-x-10 pt-5 sm:pt-7 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <p id="chao" className="flex items-center gap-3 font-to text-xl font-bold sm:text-2xl"><ClassWindow part={part} className="w-16 shrink-0 lg:hidden" />{GREETING[part]}, {user.name.trim().split(/\s+/).at(-1)}.</p>
            {board && (
              <div className="tren-bang bang-go bang-hien mt-3 px-5 pb-6 pt-6 sm:px-10 sm:pb-9 sm:pt-9" id="bang-hom-nay">
                <h1 id="cau-do" className="font-sans font-normal"><Sentence text={board.sentence} className="text-[1.6rem] leading-snug sm:text-[2.6rem] sm:leading-tight" /></h1>
                <div className="mt-6 flex flex-col gap-4 sm:mt-9 sm:flex-row sm:items-center sm:gap-7">
                  {board.button}
                  <div>
                    <p className="text-lg font-semibold">{board.title}</p>
                    <p className="text-white/85">{board.why}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="relative hidden self-stretch lg:block">
            <ClassWindow part={part} className="w-full" />
            {part === "toi" && <Lamp />}
          </div>
        </div>
        <Desk />
        <MyCapy className="nhay-len pointer-events-none absolute bottom-[4.6rem] right-[max(2rem,calc(50vw-36rem))] hidden w-72 lg:block" />
      </section>

      <Dictionary>
        <div className="khung grid gap-8 pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="grid content-start gap-8">
          {given.length > 0 && (
            <section className="giay to-giay">
              <div className="flex flex-wrap items-center justify-between gap-x-4"><h2 className="text-2xl">Giáo viên giao</h2><Link href="/lop" className="noi inline-flex min-h-11 items-center">Mở lớp của tôi</Link></div>
              <ul className="danh-sach">
                {given.slice(0, 3).map((h) => (
                  <li key={h.id}><Row title={h.title} tag={`${SKILL_NAME[h.skill]} ${h.level}. ${h.room}`} why={[h.dueOn && `Nên xong trước ngày ${shortDay(h.dueOn)}, làm muộn vẫn được.`, h.note && `Lời dặn: ${h.note}`].filter(Boolean).join(" ") || "Làm lúc nào tiện cũng được."}>
                    {h.openId ? <Link href={`/hoc/${h.openId}`} className="nut nut-vien shrink-0" aria-label={`Làm tiếp: ${h.title}`}>Làm tiếp</Link> : <StartLesson id={h.lessonId} className="nut nut-vien shrink-0" label={`Làm bài: ${h.title}`}>Làm bài</StartLesson>}
                  </Row></li>
                ))}
              </ul>
              {given.length > 3 && <p className="border-t-2 border-ke pt-3 text-chu-phu">Còn {given.length - 3} bài nữa ở trang Lớp của tôi.</p>}
            </section>
          )}
          <section className="giay to-giay">
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <h2 className="text-2xl">Sau đó</h2>
              <LookupButton />
            </div>
            {open.length > 1 && (
              <ul className="danh-sach border-b-2 border-ke pb-1">
                {open.slice(1).map((s) => (
                  <li key={s.id}><Row title={openTitle(s)} why={s.kind === "exam" ? `Còn dở, ${openPlace(s)}.` : `Còn dở ở ${openPlace(s)}.`}>
                    <Link href={openHref(s)} className="nut nut-vien shrink-0" aria-label={`Làm tiếp: ${openTitle(s)}`}>Làm tiếp</Link>
                  </Row></li>
                ))}
              </ul>
            )}
            <Session steps={steps} />
            <p className="mt-2 border-t-2 border-ke pt-3"><Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Tự chọn bài khác</Link></p>
          </section>
          </div>
          <section className="giay to-giay self-start">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="text-2xl">Bạn đang ở đâu</h2>
              <Link href="/tien-bo" className="noi inline-flex min-h-11 items-center">Xem kỹ hơn</Link>
            </div>
            <SkillLines skills={SKILLS.map((skill) => ({ skill, value: abilities[skill], samples: estimates[skill] }))} target={target} />
            {stage && <p className="mt-3 border-t-2 border-ke pt-3">Chặng đang đi: <Link href="/ban-do" className="noi inline-flex min-h-11 items-center">{stage.name}, {stage.title.toLowerCase()}</Link></p>}
          </section>
        </div>
      </Dictionary>
      <Tour />
    </>
  );
}

/** Đèn thả bật lên khi trời tối. */
const Lamp = () => (
  <svg viewBox="0 0 120 220" className="absolute -top-24 left-[-3.2rem] w-28" aria-hidden>
    <path d="M60 0v84" stroke="var(--color-go-dam)" strokeWidth="4" /><path d="M20 118L-14 220h148L100 118z" fill="#ffe08a" opacity=".16" />
    <circle cx="60" cy="116" r="15" fill="#fff0b8" /><path d="M60 78c26 0 40 18 42 40H18c2-22 16-40 42-40z" fill="var(--color-cam)" /><path d="M60 78c26 0 40 18 42 40h-12c-4-22-14-34-30-40z" fill="#fff" opacity=".18" />
  </svg>
);

function Row({ title, tag, why, children }: { title: string; tag?: string; why: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{title}</p>
        {tag && <p className="text-sm font-semibold text-bang">{tag}</p>}
        <p className="text-chu-phu">{why}</p>
      </div>
      {children}
    </div>
  );
}
