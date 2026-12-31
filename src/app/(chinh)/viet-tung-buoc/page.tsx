import { LEVELS } from "@content/types.ts";
import { stepLessons } from "@content/viet-tung-buoc.ts";
import Link from "@/components/di.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { StepsPicture } from "@/components/viet/manh.tsx";
import { learning } from "@/lib/engine.ts";
import { STEP_NAME, WRITING } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities } from "@/lib/study.ts";
import { getStepStatus, nextLesson } from "@/lib/viet-buoc.ts";

export const metadata = { title: WRITING.steps };

export default async function StepWritingPage() {
  const { user } = await requireLearner();
  const [status, abilities] = await Promise.all([getStepStatus(user.id), getAbilities(user.id)]);
  const next = nextLesson(status, abilities.viet === undefined ? null : learning(abilities.viet));
  const open = next && status.get(next.lesson.id)?.step;
  return (
    <div className="khung max-w-5xl!">
      <PageHead title={WRITING.steps} art="c-viet" wall="xanh" back={{ href: "/luyen-tap", name: "Luyện tập" }}>Không phải nhìn trang trắng: bắt đầu từ một câu có sẵn khung, bước sau dùng lại câu bạn vừa viết.</PageHead>

      <Paper className="mt-6" title={next ? next.lesson.title : `Bạn đã viết đủ ${stepLessons.length} bài`} note={next ? `${next.lesson.level}. ${next.why}` : "Mở bài nào ra cũng sửa lại được."}
        action={next && <Link href={`/viet-tung-buoc/${next.lesson.id}`} className="nut nut-chinh mt-2 sm:mt-0">{open ? "Viết tiếp" : "Bắt đầu viết"}</Link>}>
        <StepsPicture names={STEP_NAME} />
      </Paper>

      <div className="mt-10 grid items-start gap-7 lg:grid-cols-2">
        {LEVELS.filter((l) => stepLessons.some((s) => s.level === l)).map((level) => (
          <section key={level} className="giay to-giay lg:first:row-span-2">
            <h2 className="text-2xl">Mức {level}</h2>
            <ul className="danh-sach mt-1">
              {stepLessons.filter((s) => s.level === level).map((s) => {
                const state = status.get(s.id);
                return (
                  <li key={s.id}>
                    <Link href={`/viet-tung-buoc/${s.id}`} className="group flex items-center gap-4 py-3.5">
                      <span className="min-w-0 flex-1">
                        <span className="block font-to text-lg font-bold group-hover:underline">{s.title}</span>
                        <span className="block text-chu-phu">{s.what}</span>
                        {state && <span className="mt-1 flex items-center gap-1 text-sm font-semibold">{state.step ? <><Icon name="pen" className="size-4" />Đang viết, bước {state.step} trên 4</> : <><Icon name="check" className="size-4 text-dung" />Đã viết xong</>}</span>}
                      </span>
                      <span className="text-cam-chu transition-transform group-hover:translate-x-1"><Icon name="next" /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
