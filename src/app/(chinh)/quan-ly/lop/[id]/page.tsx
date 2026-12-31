import { notFound } from "next/navigation";
import Link from "@/components/di.tsx";
import { Confirm } from "@/components/lop/xac-nhan.tsx";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { langOf } from "@/components/ui.tsx";
import { closeClassAction, unassignAction } from "@/lib/actions.ts";
import { requireAdmin } from "@/lib/admin.ts";
import { shortDay, SKILL_NAME } from "@/lib/labels.ts";
import { getClass, type AssignmentView, type Member } from "@/lib/lop.ts";

export const metadata = { title: "Lớp học" };

export default async function ClassRoom({ params }: PageProps<"/quan-ly/lop/[id]">) {
  const me = await requireAdmin();
  const { id } = await params;
  const room = (await getClass(me.id, id)) ?? notFound();
  const { members, assignments, hard, reteach } = room;
  const here = `/quan-ly/lop/${id}`;

  return (
    <div className="khung">
      <PageHead title={room.name} art="c-giao-vien" wall="xanh" back={{ href: "/quan-ly/lop", name: "Các lớp" }} actions={<Link href={`${here}/giao`} className="nut nut-chinh">Giao bài</Link>}>
        Mã vào lớp: <strong className="select-all whitespace-nowrap font-to text-2xl tracking-[0.18em] sm:text-3xl">{room.code}</strong>
        <span className="mt-1 block text-base">Người học mở Luyện tập, chọn Lớp của tôi rồi gõ mã này.</span>
      </PageHead>

      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {members.length ? (
          <Paper title={`${members.length} người học`} note="Chỉ tính bài làm từ lúc vào lớp.">
            <ul className="danh-sach mt-2">{members.map((m) => <li key={m.id}><MemberRow member={m} href={`${here}/${m.id}`} /></li>)}</ul>
          </Paper>
        ) : <Empty art="c-nghi" title="Chưa có ai vào lớp">Đưa mã <strong>{room.code}</strong> cho người học. Họ xem trước giáo viên thấy được gì rồi mới bấm vào lớp.</Empty>}

        <Paper title="Nên dạy lại" art="o-ngu-phap">
          {reteach.length ? (
            <ul className="danh-sach mt-2">
              {reteach.map(({ type, wrong, total, learners }) => (
                <li key={type.id} className="py-3.5">
                  <p className="text-lg font-semibold leading-snug">{type.name}</p>
                  <p className="tabular-nums">{learners} người cùng vướng, sai {wrong} trên {total} câu.</p>
                  <p className="mt-1 text-chu-phu">{type.why}</p>
                  {type.grammar && <Link href={`/ngu-phap/${type.grammar}`} className="noi inline-flex min-h-11 items-center">Mở bài ngữ pháp này</Link>}
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-chu-phu">Chưa đủ dữ liệu. Khi một loại câu có ít nhất năm lượt làm và sai từ bốn phần mười trở lên, nó hiện ở đây.</p>}
        </Paper>

        <Paper title="Bài đã giao" action={<Link href={`${here}/giao`} className="noi inline-flex min-h-11 items-center">Giao thêm</Link>}>
          {assignments.length ? <ul className="danh-sach mt-1">{assignments.map((a) => <li key={a.id}><Assigned item={a} room={id} /></li>)}</ul> : <p className="mt-2 text-chu-phu">Chưa giao bài nào.</p>}
        </Paper>

        <Paper title="Câu cả lớp hay sai" art="o-kinh-lup">
          {hard.length ? (
            <ul className="danh-sach mt-2">
              {hard.map((h) => (
                <li key={h.id}>
                  <details className="group py-1">
                    <summary className="cursor-pointer py-2.5"><span lang={langOf(h.prompt)} className="font-semibold">{h.prompt.replaceAll("___", "……")}</span><span className="block text-chu-phu tabular-nums">{h.wrong} trên {h.tried} người sai{h.lesson && `. ${h.lesson}`}</span></summary>
                    <p className="pb-1">Đáp án: <strong lang={langOf(h.answer)}>{h.answer}</strong></p><p className="pb-3 text-chu-phu">{h.explain}</p>
                  </details>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-chu-phu">Chưa có câu nào {members.length >= 3 ? "từ hai người trở lên cùng sai" : "bị sai"}.</p>}
        </Paper>
      </div>

      <div className="mt-12 border-t-2 border-ke pt-5">
        <Confirm action={closeClassAction} fields={{ class: id }} open="Đóng lớp này" yes="Đóng lớp" waiting="Đang đóng…" ask={`Đóng lớp ${room.name}: ${members.length} người học ra khỏi lớp, ${assignments.length} bài đã giao bị gỡ. Bài người học đã làm vẫn là của họ. Không mở lại được.`} />
      </div>
    </div>
  );
}

const MemberRow = ({ member: m, href }: { member: Member; href: string }) => (
  <Link href={href} className="block py-3.5 hover:bg-bang-nhat">
    <span className="flex flex-wrap items-baseline justify-between gap-x-4"><strong className="text-lg">{m.name}</strong>
      <span className="tabular-nums">{m.lessons ? `${m.lessons} bài xong` : "chưa làm bài nào"}{m.graded > 0 && `, đúng ${Math.round((m.right / m.graded) * 100)}%`}</span></span>
    {m.weak.length > 0 && <span className="block text-chu-phu">Hay sai: {m.weak.join("; ").toLowerCase()}</span>}
  </Link>
);

function Assigned({ item: a, room }: { item: AssignmentView; room: string }) {
  const total = a.done.length + a.waiting.length;
  return (
    <div className="py-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4"><strong className="text-lg">{a.title}</strong><span className="tabular-nums">{total ? `${a.done.length} trên ${total} người đã làm` : "chưa có người học"}</span></div>
      <p className="text-chu-phu">{SKILL_NAME[a.skill]} {a.level}{a.dueOn && `, hạn gợi ý ${shortDay(a.dueOn)}`}{a.note && `. Lời dặn: ${a.note}`}</p>
      {a.done.length > 0 && <p>Đã làm: {a.done.join(", ")}.</p>}
      {a.done.length > 0 && a.waiting.length > 0 && <p className="text-chu-phu">Chưa làm: {a.waiting.join(", ")}.</p>}
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Link href={`/in/${encodeURIComponent(a.lessonId)}`} className="nut nut-vien" aria-label={`In phiếu: ${a.title}`}>In phiếu</Link>
        <Confirm action={unassignAction} fields={{ class: room, assignment: a.id }} open="Thu bài về" label={`Thu bài về: ${a.title}`} yes="Thu về" waiting="Đang thu…" ask="Bài biến khỏi danh sách được giao của cả lớp. Ai làm rồi vẫn giữ kết quả." />
      </div>
    </div>
  );
}
