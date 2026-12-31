import Link from "@/components/di.tsx";
import { StartReview } from "@/components/start.tsx";
import { Submit } from "@/components/submit.tsx";
import { removeWordAction } from "@/lib/actions.ts";
import { placeText, SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { dayInVietnam, getOpen, getReviewList } from "@/lib/study.ts";
import { getMistakeBook } from "@/lib/so-loi.ts";
import { countToUse } from "@/lib/dat-cau.ts";
import { listWords, type SavedWord } from "@/lib/vocab.ts";
import { CarryCards } from "@/components/mang-theo.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";

export const metadata = { title: "Ôn lại" };

const day = (iso: string) => new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(iso));

export default async function Review() {
  const { user } = await requireLearner();
  const [{ due, later }, open, words, book, ready] = await Promise.all([getReviewList(user.id), getOpen(user.id), listWords(user.id), getMistakeBook(user.id), countToUse(user.id)]);
  const stuck = book.entries.filter((e) => !e.fixed);
  const doing = open.find((s) => s.kind === "review");
  const byDay = Map.groupBy(later, (r) => r.dueOn);
  const today = dayInVietnam();
  const dueWords = words.filter((w) => w.dueOn && w.dueOn <= today).length;
  const nextWord = words.find((w) => w.dueOn && w.dueOn > today);
  // Mỗi lúc một nút chính: câu sai đứng trước, hết câu sai mới tới từ.
  const sentencesFirst = !!doing || due.length > 0;

  return (
    <div className="khung">
      <PageHead title="Ôn lại" art="c-nghi" wall="troi">Câu từng sai và từ đã lưu tự quay lại đúng lúc sắp quên. Bỏ vài hôm cũng không sao, chúng vẫn chờ ở đây.</PageHead>
      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-2">
        <Paper title="Câu từng sai" art="o-viet">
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
            <details className="mt-3" open={due.length + later.length <= 12}>
              <summary className="noi inline-flex min-h-11 items-center">Xem từng loại câu</summary>
              {due.length > 0 && <List title="Đến lúc ôn" rows={due} />}
              {[...byDay].map(([d, rows]) => <List key={d} title={`Quay lại vào ${day(d)}`} rows={rows} />)}
            </details>
          )}
        </Paper>

        <Paper title="Từ đã lưu" art="o-the-tu">
          {dueWords > 0 ? (
            <><p className="mt-1">{dueWords} từ đã đến lúc gặp lại.</p><Link href="/on-tu" className={`nut mt-4 ${sentencesFirst ? "nut-vien" : "nut-chinh"}`}>Ôn {Math.min(15, dueWords)} từ</Link></>
          ) : words.length ? (
            <p className="mt-1">{nextWord ? `Hôm nay chưa có từ nào cần ôn. Lượt gần nhất là ${day(nextWord.dueOn!)}.` : "Bạn đã thuộc hết các từ đã lưu."}</p>
          ) : (
            <p className="mt-1">Chưa có từ nào. Khi đọc bài hoặc xem lời thoại, chạm vào một từ rồi bấm “Lưu để ôn”, hoặc học một bộ từ có hình theo chủ đề.</p>
          )}
          {ready > 0 && <p className="mt-3">{ready} từ đã quen, đủ để thử tự dùng. <Link href="/dat-cau" className="noi inline-flex min-h-11 items-center">Đặt câu của mình</Link></p>}
          <Link href="/tu-vung" className="noi mt-3 flex min-h-11 w-fit items-center">Thêm từ theo chủ đề</Link>
          {nextWord || dueWords > 0 ? <CarryCards /> : null}
          {words.length > 0 && <ul className="danh-sach mt-2">{words.slice(0, 6).map((w) => <WordRow key={w.word} w={w} today={today} />)}</ul>}
          {words.length > 6 && (
            <details className="mt-2"><summary className="noi inline-flex min-h-11 items-center">Xem {words.length - 6} từ còn lại</summary>
              <ul className="danh-sach">{words.slice(6).map((w) => <WordRow key={w.word} w={w} today={today} />)}</ul>
            </details>
          )}
        </Paper>

        <Paper title="Sổ lỗi" art="o-kinh-lup" className="lg:col-span-2">
          <p className="mt-1 max-w-2xl">{stuck.length
            ? <>Đang vướng nhiều nhất: {stuck.slice(0, 3).map((e, i) => <span key={e.type.id}>{i > 0 && ", "}<strong>{e.type.name}</strong></span>)}. Mở sổ để xem vì sao hay sai và luyện đúng loại đó.</>
            : "Câu sai của mọi bài được gom theo loại, để bạn luyện đúng chỗ đang vướng thay vì làm lại cả bài."}</p>
          <Link href="/so-loi" className="nut nut-vien mt-4">Mở sổ lỗi</Link>
        </Paper>
      </div>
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
