import Link from "@/components/di.tsx";
import { StartPlacement } from "@/components/start.tsx";
import { Submit } from "@/components/submit.tsx";
import { SkillLines } from "@/components/ui.tsx";
import { postponePlacementAction } from "@/lib/actions.ts";
import { targetAbility, toeicEstimate } from "@/lib/engine.ts";
import { SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getOpen, PLACEMENT_ORDER } from "@/lib/study.ts";

export const metadata = { title: "Đo trình độ" };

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
      <div className="tren-bang bg-bang text-white">
        <div className="khung max-w-3xl! py-8 sm:py-12">
          <Link href="/hom-nay" className="inline-flex min-h-11 items-center underline underline-offset-4">Về trang Hôm nay</Link>
          <h1 className="mt-4 text-3xl">
            {next
              ? measured.length ? `Còn ${waiting.length} phần chưa đo` : "Đo từng kỹ năng của bạn"
              : left.length === 0 ? "Đo xong rồi, đây là chỗ bạn đang đứng"
                : measured.length ? `Đã đo ${measured.length} trên 5 phần` : "Bạn để sau cả năm phần"}
          </h1>
          {next ? (
            <>
              <p className="mt-3 max-w-xl text-white/85">Mỗi phần bắt đầu ở B1 và dừng sớm khi đã rõ trình độ. Nếu qua B2, bạn sẽ thử thêm C1. Mỗi phần có tối đa 12 câu. Không biết thì bấm “Chưa biết”, đoán bừa sẽ làm bài học bị quá sức.</p>
              <div className="mt-6">
                <StartPlacement skill={next} className="nut nut-phan">
                  {inProgress.has(next) ? `Làm tiếp phần ${SKILL_NAME[next]}` : `Bắt đầu phần ${SKILL_NAME[next]}`}
                </StartPlacement>
              </div>
            </>
          ) : (
            <>
              {left.length > 0 && <p className="mt-3 max-w-xl text-white/85">Phần chưa đo tạm nhận bài theo phần thấp nhất đã đo, làm vài bài là tự chỉnh lại. Đo thêm lúc nào cũng được.</p>}
              {estimate && <p className="mt-3 max-w-xl text-white/85">TOEIC Nghe và Đọc ước tính khoảng <strong className="text-xl text-white tabular-nums">{estimate.low}–{estimate.high}</strong>. Con số này sẽ sát hơn khi bạn học thêm.</p>}
              <Link href="/hom-nay" className="nut nut-phan mt-6">Xem bài đầu tiên của bạn</Link>
            </>
          )}
        </div>
      </div>

      <div className="khung max-w-3xl! space-y-8 py-8">
        {measured.length > 0 && <SkillLines skills={measured.map((skill) => ({ skill, value: abilities[skill] }))} target={target} />}
        <ul className="danh-sach">
          {left.map((skill) => {
            const doing = inProgress.get(skill);
            const later = profile.skipped.includes(skill);
            return (
              <li key={skill} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <div className="min-w-40 flex-1">
                  <p className="font-semibold">{SKILL_NAME[skill]}</p>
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
        </ul>
      </div>
    </main>
  );
}
