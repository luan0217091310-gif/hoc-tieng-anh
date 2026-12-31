import { SKILLS, type Skill } from "@content/types.ts";
import Link from "@/components/di.tsx";
import { StartPlacement } from "@/components/start.tsx";
import { Art, PageHead } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { roadTo, type StageView } from "@/lib/ban-do.ts";
import { targetAbility, toeicAt } from "@/lib/engine.ts";
import { SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getEstimateCounts } from "@/lib/study.ts";

export const metadata = { title: "Đường tới mục tiêu" };

type Mood = "qua" | "dang" | "toi";

/** Việc làm được ở một chặng, mỗi kỹ năng một dòng. Dấu tích chỉ hiện khi kỹ năng đó đã đo và đã tới. */
function Can({ stage, link }: { stage: StageView; link?: boolean }) {
  return (
    <ul className="danh-sach mt-2">
      {SKILLS.map((s) => (
        <li key={s} className="flex gap-3 py-2.5">
          {stage.skills[s] === "toi" ? <Icon name="check" className="mt-0.5 size-5 text-dung" /> : <span className="m-0.5 mt-1 size-4 shrink-0 rounded-full border-2 border-vien" aria-hidden />}
          <p className="min-w-0 flex-1"><strong>{SKILL_NAME[s]}.</strong> {stage.can[s]}
            {stage.skills[s] === "toi" ? <span className="sr-only"> Đã tới.</span> : link && (stage.skills[s] === "chua-do" ? <span className="text-chu-phu"> Phần này chưa đo.</span> : <> <Link href={`/tu-chon?kynang=${s}&muc=${stage.level}`} className="noi" aria-label={`Bài ${SKILL_NAME[s]} mức ${stage.level}`}>Xem bài</Link></>)}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Đoạn đường từ cọc này tới cọc kế. Điện thoại: một khúc lượn; máy tính: vắt từ bên này sang bên kia. */
function Way({ side }: { side: "trai" | "phai" }) {
  const small = "M50 0 C 88 34, 12 66, 50 100", wide = side === "trai" ? "M24 0 C 24 52, 76 48, 76 100" : "M76 0 C 76 52, 24 48, 24 100";
  return (
    <svg className="loi" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {[["loi-hep", small], ["loi-rong", wide]].map(([c, d]) => <g key={c} className={c}><path d={d} className="dat" vectorEffect="non-scaling-stroke" /><path d={d} className="vach" vectorEffect="non-scaling-stroke" /></g>)}
    </svg>
  );
}

function Stop({ stage, mood, goal, side, children }: { stage: StageView; mood: Mood; goal?: string; side: "trai" | "phai"; children?: React.ReactNode }) {
  const points = toeicAt(stage.from);
  return (
    <li className="chang" data-luc={mood} data-ben={side} aria-current={mood === "dang" ? "step" : undefined}>
      <Way side={side} />
      <span className="coc" aria-hidden><span>{mood === "qua" ? <Icon name="check" className="size-7" /> : stage.name}</span></span>
      <section className={`giay to-giay ${mood === "dang" ? "sm:p-7!" : ""}`}>
        {goal && <p className="mb-1 flex items-center gap-2 font-semibold text-cam-chu"><Art name="o-cup" className="h-9 w-auto" />{goal}</p>}
        {mood === "dang" && <p className="font-semibold text-bang">Bạn đang ở chặng này</p>}
        <h2 className="text-xl sm:text-2xl"><span className="text-chu-phu">{stage.name}</span> {stage.title}</h2>
        {points && <p className="text-sm text-chu-phu tabular-nums">TOEIC ước tính: chừng {points} điểm</p>}
        {children ?? (
          <details className="mt-1"><summary className="noi inline-flex min-h-11 items-center">Làm được gì</summary><Can stage={stage} /></details>
        )}
      </section>
      {mood === "dang" && <Art name="c-cap" eager className="nguoi-di" />}
    </li>
  );
}

const list = (skills: Skill[]) => skills.map((s) => SKILL_NAME[s]).join(", ");

export default async function RoadMap() {
  const { user, profile } = await requireLearner();
  const [abilities, estimates] = await Promise.all([getAbilities(user.id), getEstimateCounts(user.id)]);
  const target = targetAbility(profile.toeic, abilities), { stages, at, goal, unmeasured } = roadTo(abilities, estimates, target);
  const goalText = profile.toeic ? `Mục tiêu của bạn: TOEIC ${profile.toeic}` : `Mốc đang nhắm: ${stages[goal].name}`;
  const nothing = unmeasured.length === SKILLS.length, end = Math.max(goal, Math.min(at, stages.length - 1)), left = goal - at;
  const now = stages[at], waiting = now ? SKILLS.filter((s) => now.skills[s] === "con") : [];
  const stop = (stage: StageView, i: number) => (
    <Stop key={stage.id} stage={stage} mood={i < at ? "qua" : i === at ? "dang" : "toi"} goal={i === goal ? goalText : undefined} side={i % 2 ? "phai" : "trai"}>
      {i !== at ? undefined : <>
        <p className="mt-2">{nothing ? "Chưa đo phần nào, nên tạm đặt bạn ở đầu đường." : waiting.length ? <>Còn {list(waiting)} là qua chặng.{unmeasured.length > 0 && <> {list(unmeasured)} chưa đo.</>}</> : null}</p>
        <Can stage={stage} link />
        <div className="mt-4 flex flex-wrap gap-3">
          {nothing ? <StartPlacement skill={unmeasured[0]} className="nut nut-chinh">Đo phần {SKILL_NAME[unmeasured[0]]}</StartPlacement> : <Link href="/hom-nay" className="nut nut-chinh">Học tiếp</Link>}
        </div>
      </>}
    </Stop>
  );

  return (
    <div className="khung">
      <PageHead title="Đường tới mục tiêu" art="c-dung" wall="xanh" back={{ href: "/tien-bo", name: "Tiến bộ" }}>
        {nothing ? "Mỗi chặng ghi rõ bạn sẽ làm được gì. Đo trình độ xong thì bản đồ mới biết bạn đang ở chặng nào." : left > 0 ? `Từ chỗ bạn đứng tới mục tiêu còn ${left + 1} chặng. Mỗi chặng ghi rõ bạn sẽ làm được gì.` : left === 0 ? "Bạn đang ở ngay chặng có mục tiêu. Mỗi chặng ghi rõ bạn sẽ làm được gì." : "Bạn đã qua chặng có mục tiêu. Đường vẫn còn, muốn đi tiếp thì đi."}
      </PageHead>
      {!now && unmeasured.length > 0 && (
        <section className="giay to-giay mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="min-w-0 flex-1 basis-72">Phần đã đo đều tới mức cao nhất trên bản đồ. <strong>Còn chưa đo: {list(unmeasured)}</strong>, nên bản đồ chưa biết các phần đó ở đâu.</p>
          <StartPlacement skill={unmeasured[0]} className="nut nut-chinh">Đo phần {SKILL_NAME[unmeasured[0]]}</StartPlacement>
        </section>
      )}
      <ol className="duong mt-8">{stages.slice(0, end + 1).map(stop)}</ol>
      {end + 1 < stages.length && (
        <details className="mx-auto mt-6 max-w-4xl">
          <summary className="noi inline-flex min-h-11 items-center">Xem {stages.length - end - 1} chặng sau mục tiêu</summary>
          <ol className="duong mt-6">{stages.slice(end + 1).map((s, i) => stop(s, end + 1 + i))}</ol>
        </details>
      )}
      <section className="giay to-giay mt-10">
        <h2 className="text-xl">Các chặng này lấy từ đâu</h2>
        <p className="mt-1 max-w-3xl">Mức A1 tới C1 theo khung CEFR, khung trình độ dùng chung ở châu Âu. Dấu cộng là nửa sau của một mức. Qua một chặng khi mọi kỹ năng đã đo đều tới mức đó. Lời mô tả là hướng chung, không phải kết quả thi. Điểm TOEIC ở A2, B1, B2, C1 theo bảng đổi của ETS, các chặng ở giữa là số nội suy.</p>
      </section>
    </div>
  );
}
