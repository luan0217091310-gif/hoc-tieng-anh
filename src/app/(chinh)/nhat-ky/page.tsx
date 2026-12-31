import { randomUUID } from "node:crypto";
import { diaryPrompts } from "@content/nhat-ky.ts";
import Link from "@/components/di.tsx";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { RemovePage } from "@/components/viet/nhat-ky.tsx";
import { WRITING } from "@/lib/labels.ts";
import { countDiary, diaryPrompt, listDiary, openDraft, promptOrder } from "@/lib/nhat-ky.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: WRITING.diary };
const STEP = 20;
const day = new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

export default async function DiaryBook({ searchParams }: PageProps<"/nhat-ky">) {
  const { user } = await requireLearner();
  const limit = Math.min(2000, Math.max(STEP, Number((await searchParams).xem) || STEP));
  const [pages, total, draft, order] = await Promise.all([listDiary(user.id, limit), countDiary(user.id), openDraft(user.id), promptOrder(user.id)]);
  const now = diaryPrompt(draft?.prompt ?? order[0])!;
  // Mỗi đường mở trang mới mang sẵn một mã, để viết dở rồi tải lại vẫn đúng trang đó.
  const fresh = (prompt: string) => `/nhat-ky/viet?id=${randomUUID()}&goiy=${prompt}`;
  return (
    <div className="khung max-w-5xl!">
      <PageHead title={WRITING.diary} art="c-ghi-chu" wall="troi" back={{ href: "/luyen-tap", name: "Luyện tập" }}>Mỗi lần một gợi ý, ba câu là đủ. Sổ này chỉ mở được bằng tài khoản của bạn.</PageHead>

      <Paper className="mt-10" art="o-nhat-ky" title={now.title} note={draft ? "Trang này bạn đang viết dở." : "Gợi ý bạn chưa viết lần nào, hoặc lâu rồi chưa gặp lại."}>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">{now.asks.map((a, i) => <li key={a} className="hop px-4 py-3 sm:text-lg">{i + 1}. {a}</li>)}</ol>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href={draft ? `/nhat-ky/viet?id=${draft.id}` : fresh(now.id)} className="nut nut-chinh">{draft ? "Viết tiếp" : "Viết ba câu"}</Link>
        </div>
        <details className="group mt-4">
          <summary className="noi inline-flex min-h-11 cursor-pointer items-center">Chọn chuyện khác</summary>
          <ul className="mt-2 flex flex-wrap gap-2">{diaryPrompts.map((p) => <li key={p.id}><Link href={fresh(p.id)} prefetch={false} className="chip flex">{p.title}</Link></li>)}</ul>
        </details>
      </Paper>

      <section className="mt-12" aria-labelledby="so-cua-ban">
        <h2 id="so-cua-ban" className="text-2xl">Sổ của bạn</h2>
        {pages.length === 0
          ? <div className="mt-4"><Empty art="c-nghi" title="Sổ còn trắng">Trang đầu tiên không cần hay. Viết đúng chuyện của bạn là được, sửa lúc nào cũng được.</Empty></div>
          : <ul className="mt-4 grid items-start gap-5 md:grid-cols-2">
            {pages.map((p) => {
              const title = diaryPrompt(p.prompt)?.title ?? "Trang nhật ký";
              return (
                <li key={p.id} className="giay to-giay">
                  <h3 className="text-xl">{title}</h3>
                  <p className="text-sm text-chu-phu"><time dateTime={new Date(p.created).toISOString()}>{day.format(p.created)}</time>{!p.done && ", đang viết dở"}</p>
                  <div lang="en" className="mt-3 space-y-1.5 text-lg leading-relaxed [overflow-wrap:anywhere]">{p.lines.filter((l) => l.trim()).map((l, i) => <p key={i}>{l}</p>)}</div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                    <Link href={`/nhat-ky/viet?id=${p.id}`} className="noi inline-flex min-h-11 items-center" aria-label={`${p.done ? "Sửa" : "Viết tiếp"} trang ${title}`}>{p.done ? "Sửa" : "Viết tiếp"}</Link>
                    <RemovePage id={p.id} title={title} />
                  </div>
                </li>
              );
            })}
          </ul>}
        {total > pages.length && <Link href={`/nhat-ky?xem=${limit + STEP}`} scroll={false} className="nut nut-vien mt-6">Xem thêm trang cũ</Link>}
      </section>
    </div>
  );
}
