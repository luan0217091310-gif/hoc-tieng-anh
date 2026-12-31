import Link from "@/components/di.tsx";
import { StartPlacement } from "@/components/start.tsx";
import { Submit } from "@/components/submit.tsx";
import { Art, Paper } from "@/components/tranh.tsx";
import { Icon, SkillLines } from "@/components/ui.tsx";
import { postponePlacementAction, startFromZeroAction } from "@/lib/actions.ts";
import { targetAbility, toeicEstimate } from "@/lib/engine.ts";
import { SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getOpen, PLACEMENT_ORDER } from "@/lib/study.ts";

export const metadata = { title: "Đo trình độ" };

const PART_ART = { tu: "o-the-tu", doc: "o-doc", nghe: "o-nghe", viet: "o-viet", noi: "o-noi" } as const;
const ABOUT = {
  tu: "Điền từ vào câu", doc: "Đọc tin ngắn rồi trả lời", nghe: "Nghe đoạn ngắn, cần loa hoặc tai nghe",
  viet: "Sửa câu và viết lại câu", noi: "Nói vào micro, cần chỗ yên tĩnh",
} as const;

export default async function Page() {
  const { user, profile } = await requireLearner();
  const [abilities, open] = await Promise.all([getAbilities(user.id), getOpen(user.id)]);
  const inProgress = new Map(open.filter((s) => s.kind === "placement").map((s) => [s.skill, s]));
  const measured = PLACEMENT_ORDER.filter((s) => abilities[s] !== undefined);
  const left = PLACEMENT_ORDER.filter((s) => abilities[s] === undefined);
  const waiting = left.filter((s) => !profile.skipped.includes(s));
  const next = waiting[0];
  const estimate = toeicEstimate(abilities);
  const target = targetAbility(profile.toeic, abilities);

  return (
    <main>
      <div className="lop-hoc mt-0! pb-2 pt-4!" data-buoi="trua">
        <div className="khung max-w-5xl!">
          <Link href="/hom-nay" className="noi inline-flex min-h-11 items-center gap-1.5"><Icon name="back" />Về trang Hôm nay</Link>
          <div className="tren-bang bang-go bang-hien mt-2! px-6 py-7 sm:px-10 sm:py-10 lg:pr-80">
          <h1 className="text-3xl sm:text-[2.6rem]">
            {next
              ? measured.length ? `Còn ${waiting.length} phần chưa đo` : "Đo từng kỹ năng của bạn"
              : left.length === 0 ? "Đo xong rồi, đây là chỗ bạn đang đứng"
                : measured.length ? `Đã đo ${measured.length} trên 5 phần` : "Bạn để sau cả năm phần"}
          </h1>
          {next ? (
            <>
              <p className="mt-3 max-w-xl text-white/90 sm:text-lg">Mỗi phần bắt đầu ở B1, làm không được thì câu dễ dần xuống tới A1, và dừng sớm khi đã rõ trình độ. Nếu qua B2, bạn sẽ thử thêm C1. Mỗi phần có tối đa 12 câu. Không biết thì bấm “Chưa biết”, đoán bừa sẽ làm bài học bị quá sức.</p>
              <div className="mt-6">
                <StartPlacement skill={next} className="nut nut-phan nut-to">
                  {inProgress.has(next) ? `Làm tiếp phần ${SKILL_NAME[next]}` : `Bắt đầu phần ${SKILL_NAME[next]}`}
                </StartPlacement>
              </div>
              {measured.length === 0 && (
                <form action={startFromZeroAction} className="mt-5 max-w-xl border-t border-white/20 pt-4">
                  <p className="text-white/90">Chưa học bao giờ, hoặc quên gần hết? Khỏi đo cũng được.</p>
                  <Submit className="nut nut-vien mt-2" waiting="Đang xếp bài…">Tôi mới bắt đầu, học từ A1</Submit>
                </form>
              )}
            </>
          ) : (
            <>
              {left.length > 0 && <p className="mt-3 max-w-xl text-white/90 sm:text-lg">Phần chưa đo tạm nhận bài theo phần thấp nhất đã đo, làm vài bài là tự chỉnh lại. Đo thêm lúc nào cũng được.</p>}
              {estimate && <p className="mt-3 max-w-xl text-white/90 sm:text-lg">TOEIC Nghe và Đọc ước tính khoảng <strong className="text-xl text-white tabular-nums">{estimate.low}–{estimate.high}</strong>. Con số này sẽ sát hơn khi bạn học thêm.</p>}
              <Link href="/hom-nay" className="nut nut-phan nut-to mt-6">Xem bài đầu tiên của bạn</Link>
            </>
          )}
          </div>
          <Art name={next ? "c-tim" : "c-dung"} eager className="nhay-len pointer-events-none relative z-10 mx-auto -mb-1 -mt-3 h-40 w-auto lg:absolute lg:bottom-3 lg:right-[max(1rem,calc(50vw-33rem))] lg:mt-0 lg:h-72" />
        </div>
        <div className="ke-go absolute inset-x-0 bottom-0 rounded-none!" aria-hidden />
      </div>

      <div className="khung max-w-4xl! space-y-12 pb-20 pt-14">
        {measured.length > 0 && <Paper title="Đã đo" art="o-dong-ho"><div className="mt-3"><SkillLines skills={measured.map((skill) => ({ skill, value: abilities[skill] }))} target={target} /></div></Paper>}
        {left.length > 0 && <Paper title={measured.length ? "Còn lại" : "Năm phần"} art="o-de-thi"><ul className="danh-sach mt-2">
          {left.map((skill) => {
            const doing = inProgress.get(skill);
            const later = profile.skipped.includes(skill);
            return (
              <li key={skill} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <Art name={PART_ART[skill]} className="h-14 w-14 shrink-0" />
                <div className="min-w-40 flex-1">
                  <p className="text-lg font-semibold">{SKILL_NAME[skill]}</p>
                  <p className="text-chu-phu">
                    {doing ? `Đang dở ở câu ${doing.position + 1}` : later ? `Để sau. ${ABOUT[skill]}.` : `${ABOUT[skill]}.`}
                  </p>
                </div>
                {skill !== next && <StartPlacement skill={skill} className="nut nut-vien" label={`Đo phần ${SKILL_NAME[skill]}`}>Đo</StartPlacement>}
                {!later && (
                  <form action={postponePlacementAction}>
                    <input type="hidden" name="skill" value={skill} />
                    <Submit className="noi min-h-11 px-2" waiting="Đang lưu…" aria-label={`Để sau phần ${SKILL_NAME[skill]}`}>Để sau</Submit>
                  </form>
                )}
              </li>
            );
          })}
        </ul></Paper>}
      </div>
    </main>
  );
}
