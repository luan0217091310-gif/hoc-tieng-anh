import { notFound } from "next/navigation";
import { Confirm } from "@/components/lop/xac-nhan.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";
import { langOf } from "@/components/ui.tsx";
import { removeMemberAction } from "@/lib/actions.ts";
import { requireAdmin } from "@/lib/admin.ts";
import { SHARE_NAME, SKILL_NAME, type Share } from "@/lib/labels.ts";
import { getMember, SHARES, type Said } from "@/lib/lop.ts";

export const metadata = { title: "Người học trong lớp" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Learner({ params }: PageProps<"/quan-ly/lop/[id]/[nguoi]">) {
  const me = await requireAdmin();
  const { id, nguoi } = await params;
  const m = (await getMember(me.id, id, nguoi)) ?? notFound();
  const { spoken, written, notes, words } = m.shared;
  const closed = SHARES.filter((s) => !m.share.includes(s)).map((s) => SHARE_NAME[s].name.toLowerCase());

  return (
    <div className="khung">
      <PageHead title={m.name} art="c-cap" wall="xanh" back={{ href: `/quan-ly/lop/${id}`, name: m.room.name }}>
        Vào lớp ngày {date(m.joinedAt)}. {closed.length > 0 && `Người học chưa mở: ${closed.join(", ")}.`}
      </PageHead>
      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-2">
        <Paper title={m.lessons.length ? `Đã làm ${m.lessons.length} bài` : "Chưa làm bài nào"}>
          {m.lessons.length > 0 && (
            <ul className="danh-sach mt-2">{m.lessons.map((l, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3"><span><strong>{l.title}</strong> <span className="text-chu-phu">{SKILL_NAME[l.skill]} {l.level}</span></span><span className="text-chu-phu tabular-nums">{l.score === null ? "đã làm" : `đúng ${Math.round(l.score * 100)}%`}, ngày {date(l.at)}</span></li>
            ))}</ul>
          )}
        </Paper>
        <Paper title="Hay sai ở đâu" art="o-kinh-lup">
          {m.weak.length ? (
            <ul className="danh-sach mt-2">{m.weak.slice(0, 6).map((w) => <li key={w.type.id} className="py-3"><p className="flex flex-wrap justify-between gap-x-4"><strong>{w.type.name}</strong><span className="tabular-nums">sai {w.wrong} trên {w.total} câu</span></p><p className="text-chu-phu">{w.type.why}</p></li>)}</ul>
          ) : <p className="mt-2 text-chu-phu">Chưa có loại câu nào sai từ hai lần trở lên.</p>}
        </Paper>
        {spoken && <Texts share="noi" list={spoken} />}
        {written && <Texts share="viet" list={written} />}
        {notes && <Paper title={SHARE_NAME["ghi-chu"].name}>{notes.length ? <ul className="danh-sach mt-2">{notes.map((n, i) => <li key={i} className="py-3">{n.title && <strong className="block">{n.title}</strong>}<span className="whitespace-pre-wrap">{n.body}</span></li>)}</ul> : <None />}</Paper>}
        {words && <Paper title={SHARE_NAME.tu.name}>{words.length ? <ul className="danh-sach mt-2">{words.map((w) => <li key={w.word} className="flex flex-wrap justify-between gap-x-4 py-2.5"><strong lang="en">{w.word}</strong><span className="text-chu-phu">{w.meaning}</span></li>)}</ul> : <None />}</Paper>}
      </div>
      <div className="mt-12 border-t-2 border-ke pt-5">
        <Confirm action={removeMemberAction} fields={{ class: id, user: m.id }} open="Cho ra khỏi lớp" yes="Cho ra khỏi lớp" ask={`${m.name} sẽ không còn thấy bài được giao, và bạn không xem được bài của người này nữa. Vào lại được bằng mã lớp.`} />
      </div>
    </div>
  );
}

const None = () => <p className="mt-2 text-chu-phu">Chưa có gì.</p>;

const Texts = ({ share, list }: { share: Share; list: Said[] }) => (
  <Paper title={SHARE_NAME[share].name} note="30 câu gần nhất.">
    {list.length ? <ul className="danh-sach mt-2">{list.map((s, i) => <li key={i} className="py-3"><p className="text-chu-phu" lang={langOf(s.prompt)}>{s.prompt.replaceAll("___", "……")}</p><p lang="en" className="text-lg">{s.said}</p></li>)}</ul> : <None />}
  </Paper>
);
