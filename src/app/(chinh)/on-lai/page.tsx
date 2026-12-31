import Link from "@/components/di.tsx";
import { StartReview } from "@/components/start.tsx";
import { Submit } from "@/components/submit.tsx";
import { removeWordAction } from "@/lib/actions.ts";
import { placeText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { dayInVietnam, getOpen, getReviewList } from "@/lib/study.ts";
import { listWords, type SavedWord } from "@/lib/vocab.ts";

export const metadata = { title: "Ôn lại" };

const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

export default async function Review() {
  const { user } = await requireLearner();
  const [{ due, later }, open, words] = await Promise.all([getReviewList(user.id), getOpen(user.id), listWords(user.id)]);
  const doing = open.find((s) => s.kind === "review");
  const byDay = Map.groupBy(later, (r) => r.dueOn);
  const today = dayInVietnam();
  const dueWords = words.filter((w) => w.dueOn && w.dueOn <= today).length;
  const nextWord = words.find((w) => w.dueOn && w.dueOn > today);
  // Mỗi lúc một nút chính: câu sai đứng trước, hết câu sai mới tới từ.
  const sentencesFirst = !!doing || due.length > 0;

  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">Ôn lại</h1>

      <section className="mt-8">
        <h2 className="text-xl">Câu từng sai</h2>
        {doing ? (
          <><p className="mt-1">Lượt ôn trước còn dở ở {placeText(doing)}.</p><Link href={`/hoc/${doing.id}`} className="nut nut-chinh mt-4">Ôn tiếp</Link></>
        ) : due.length ? (
          <><p className="mt-1">{due.length} câu đã đến lúc gặp lại.{due.length > 10 && " Mỗi lượt 10 câu, phần còn lại cứ để đó."}</p><div className="mt-4"><StartReview>Ôn {Math.min(10, due.length)} câu</StartReview></div></>
        ) : later.length ? (
          <p className="mt-1">Hôm nay chưa có câu nào cần ôn. Lượt gần nhất là {day(later[0].dueOn)}.</p>
        ) : (
          <p className="mt-1">Chưa có câu nào để ôn. Câu bạn làm sai sẽ tự vào đây, rồi quay lại sau 1, 3, 7, 16 và 35 ngày tới khi nhớ hẳn.</p>
        )}
        {(due.length > 0 || later.length > 0) && (
          <details className="mt-3">
            <summary className="noi inline-flex min-h-11 items-center">Xem từng loại câu</summary>
            {due.length > 0 && <List title="Đến lúc ôn" rows={due} />}
            {[...byDay].map(([d, rows]) => <List key={d} title={`Quay lại vào ${day(d)}`} rows={rows} />)}
          </details>
        )}
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="text-xl">Từ đã lưu</h2>
          <Link href="/tu-vung" className="noi inline-flex min-h-11 items-center">Thêm từ theo chủ đề</Link>
        </div>
        {dueWords > 0 ? (
          <><p className="mt-1">{dueWords} từ đã đến lúc gặp lại.</p><Link href="/on-tu" className={`nut mt-4 ${sentencesFirst ? "nut-vien" : "nut-chinh"}`}>Ôn {Math.min(15, dueWords)} từ</Link></>
        ) : words.length ? (
          <p className="mt-1">{nextWord ? `Hôm nay chưa có từ nào cần ôn. Lượt gần nhất là ${day(nextWord.dueOn!)}.` : "Bạn đã thuộc hết các từ đã lưu."}</p>
        ) : (
          <p className="mt-1">Chưa có từ nào. Khi đọc bài hoặc xem lời thoại, chạm vào một từ rồi bấm “Lưu để ôn”, hoặc học một bộ từ có hình theo chủ đề.</p>
        )}
        {words.length > 0 && <ul className="danh-sach mt-4">{words.slice(0, 10).map((w) => <WordRow key={w.word} w={w} today={today} />)}</ul>}
        {words.length > 10 && (
          <details className="mt-2"><summary className="noi inline-flex min-h-11 items-center">Xem {words.length - 10} từ còn lại</summary>
            <ul className="danh-sach">{words.slice(10).map((w) => <WordRow key={w.word} w={w} today={today} />)}</ul>
          </details>
        )}
      </section>
    </div>
  );
}

function WordRow({ w, today }: { w: SavedWord; today: string }) {
  return (
    <li className="flex items-center gap-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-3"><span lang="en" className="text-lg font-semibold">{w.word}</span><span>{w.meaning}</span></p>
        <p className="text-sm text-chu-phu">{w.dueOn === null ? "Đã thuộc" : w.dueOn <= today ? "Ôn hôm nay" : `Ôn ${day(w.dueOn)}`}</p>
      </div>
      <form action={removeWordAction}><input type="hidden" name="word" value={w.word} /><Submit className="noi min-h-11 px-2" waiting="Đang bỏ…" aria-label={`Bỏ từ ${w.word}`}>Bỏ</Submit></form>
    </li>
  );
}

function List({ title, rows }: { title: string; rows: Awaited<ReturnType<typeof getReviewList>>["due"] }) {
  const groups = [...Map.groupBy(rows, (r) => `${SKILL_NAME[r.skill]}: ${r.point}`)];
  return (
    <div className="mt-4">
      <h3 className="font-semibold">{title}</h3>
      <ul className="danh-sach mt-1">
        {groups.map(([name, list]) => (
          <li key={name} className="flex justify-between gap-4 py-3"><span>{name}</span><span className="shrink-0 tabular-nums text-chu-phu">{list.length} câu</span></li>
        ))}
      </ul>
    </div>
  );
}
