import { notFound } from "next/navigation";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { LEVELS, SKILLS } from "@content/types.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { assignAction } from "@/lib/actions.ts";
import { requireAdmin } from "@/lib/admin.ts";
import { PART_NAME, SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { assignedLessons, listClasses } from "@/lib/lop.ts";
import { dayInVietnam, getLessons, isLevel, isSkill } from "@/lib/study.ts";

export const metadata = { title: "Giao bài" };

const GRAMMAR = "ngu-phap";

export default async function Assign({ params, searchParams }: PageProps<"/quan-ly/lop/[id]/giao">) {
  const me = await requireAdmin();
  const { id } = await params;
  const room = (await listClasses(me.id)).find((c) => c.id === id) ?? notFound();
  const query = await searchParams;
  const kind = query.kynang === GRAMMAR ? GRAMMAR : isSkill(query.kynang) ? query.kynang : "nghe";
  const level = isLevel(query.muc) ? query.muc : "A2";
  const [lessons, given] = await Promise.all([getLessons(), assignedLessons(me.id, id)]);
  const pool = kind === GRAMMAR ? grammarLessons : lessons.filter((l) => l.skill === kind);
  const shown = pool.filter((l) => l.level === level);
  const link = (change: Record<string, string>) => `/quan-ly/lop/${id}/giao?${new URLSearchParams({ kynang: kind, muc: level, ...change })}`;

  return (
    <div className="khung">
      <PageHead title="Giao bài" art="c-the" wall="xanh" back={{ href: `/quan-ly/lop/${id}`, name: room.name }}>Bài giao hiện ở trang Hôm nay của người học, dưới phần học tiếp của họ.</PageHead>
      <div className="mt-6 space-y-4">
        <Filter label="Kỹ năng" options={[...SKILLS.map((s): FilterChoice => [SKILL_NAME[s], link({ kynang: s }), s === kind]), ["Chủ điểm ngữ pháp", link({ kynang: GRAMMAR }), kind === GRAMMAR]]} />
        <Filter label="Trình độ" options={LEVELS.map((l): FilterChoice => [l, link({ muc: l }), l === level])} />
      </div>
      <form action={assignAction} className="mt-9">
        <input type="hidden" name="class" value={id} />
        <Paper title="Chọn bài" note="Hạn và lời dặn ở đây đi kèm bài bạn bấm Giao.">
          <div className="mt-4 grid gap-4 border-b-2 border-ke pb-6 sm:grid-cols-[14rem_minmax(0,1fr)]">
            <label className="block"><span className="mb-1 block font-semibold">Hạn gợi ý, có thể để trống</span><input name="due" type="date" min={dayInVietnam()} /></label>
            <label className="block"><span className="mb-1 block font-semibold">Lời dặn, có thể để trống</span><input name="note" maxLength={200} autoComplete="off" placeholder="Ví dụ: nghe hai lần rồi hãy trả lời" /></label>
          </div>
          {shown.length ? (
            <ul className="danh-sach">
              {shown.map((l) => (
                <li key={l.id} className="flex items-center gap-4 py-3.5">
                  <div className="min-w-0 flex-1"><p className="font-semibold leading-snug">{l.title}</p><p className="text-chu-phu">{l.part ? `Luyện ${PART_NAME[l.part]}` : kind === GRAMMAR ? "Bài luyện của chủ điểm này" : TOPIC_NAME[l.topic]}</p></div>
                  {given.has(l.id) ? <span className="flex shrink-0 items-center gap-1.5 font-semibold text-dung"><Icon name="check" />Đã giao</span>
                    : <button type="submit" name="lesson" value={l.id} className="nut nut-vien shrink-0" aria-label={`Giao bài: ${l.title}`}>Giao</button>}
                </li>
              ))}
            </ul>
          ) : <p className="mt-4 text-chu-phu">Mục này chưa có bài ở mức {level}. Chọn mức khác nhé.</p>}
        </Paper>
      </form>
    </div>
  );
}
