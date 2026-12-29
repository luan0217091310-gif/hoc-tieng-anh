import Link from "next/link";
import { StartReview } from "@/components/start.tsx";
import { placeText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getOpen, getReviewList } from "@/lib/study.ts";

export const metadata = { title: "Ôn lại" };

const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

export default async function Review() {
  const { user } = await requireLearner();
  const [{ due, later }, open] = await Promise.all([getReviewList(user.id), getOpen(user.id)]);
  const doing = open.find((s) => s.kind === "review");
  const byDay = Map.groupBy(later, (r) => r.dueOn);

  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">Ôn lại</h1>
      {doing ? (
        <>
          <p className="mt-3 text-lg">Lượt ôn trước còn dở ở {placeText(doing)}.</p>
          <Link href={`/hoc/${doing.id}`} className="nut nut-chinh mt-5">Ôn tiếp</Link>
        </>
      ) : due.length ? (
        <>
          <p className="mt-3 text-lg">{due.length} câu đã đến lúc gặp lại.{due.length > 10 && " Mỗi lượt 10 câu, phần còn lại cứ để đó."}</p>
          <div className="mt-5"><StartReview>Ôn {Math.min(10, due.length)} câu</StartReview></div>
        </>
      ) : later.length ? (
        <p className="mt-3 text-lg">Hôm nay chưa có câu nào cần ôn. Lượt gần nhất là {day(later[0].dueOn)}.</p>
      ) : (
        <p className="mt-3 text-lg">Chưa có câu nào để ôn. Câu bạn làm sai sẽ tự vào đây, rồi quay lại sau 1, 3, 7, 16 và 35 ngày tới khi nhớ hẳn.</p>
      )}

      {due.length > 0 && <List title="Đến lúc ôn" rows={due} />}
      {[...byDay].map(([d, rows]) => <List key={d} title={`Quay lại vào ${day(d)}`} rows={rows} />)}
    </div>
  );
}

function List({ title, rows }: { title: string; rows: Awaited<ReturnType<typeof getReviewList>>["due"] }) {
  const groups = [...Map.groupBy(rows, (r) => `${SKILL_NAME[r.skill]}: ${r.point}`)];
  return (
    <section className="mt-10">
      <h2 className="text-xl">{title}</h2>
      <ul className="danh-sach mt-1">
        {groups.map(([name, list]) => (
          <li key={name} className="flex justify-between gap-4 py-3"><span>{name}</span><span className="shrink-0 tabular-nums text-chu-phu">{list.length} câu</span></li>
        ))}
      </ul>
    </section>
  );
}
