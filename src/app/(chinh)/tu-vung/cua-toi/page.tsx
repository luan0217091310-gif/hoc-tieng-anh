import Link from "@/components/di.tsx";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { Submit } from "@/components/submit.tsx";
import { CustomSetForm } from "@/components/word/custom-set-form.tsx";
import { Games } from "@/components/word/games.tsx";
import { StatsBar } from "@/components/word/stats.tsx";
import { WordTile } from "@/components/word/tile.tsx";
import { removeWordAction } from "@/lib/actions.ts";
import { listCustomSets } from "@/lib/custom-sets.ts";
import { STATE_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getWordStats, listWords, stateOf, type WordState } from "@/lib/vocab.ts";
import { MINE, wordCard } from "@/lib/word-play.ts";

export const metadata = { title: "Từ của tôi" };

const STATES = Object.keys(STATE_NAME) as WordState[];
const PAGE = 48;

export default async function MyWords({ searchParams }: PageProps<"/tu-vung/cua-toi">) {
  const { user } = await requireLearner();
  const query = await searchParams;
  const state = STATES.find((s) => s === query.loai);
  const [words, stats, customSets] = await Promise.all([listWords(user.id), getWordStats(user.id), listCustomSets(user.id)]);
  const list = words.filter((w) => !state || stateOf(w) === state);
  const limit = Math.max(PAGE, Number(query.xem) || PAGE);

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <Link href="/tu-vung" className="noi inline-flex min-h-11 items-center">Mọi chủ đề</Link>
        <div className="flex flex-wrap gap-x-4">
          <Link href="/tu-dien" className="noi inline-flex min-h-11 items-center">Từ điển Anh–Việt</Link>
          {words.length > 0 && <Link href="/tu-vung/nghe?bo=cua-toi" className="noi inline-flex min-h-11 items-center">Nghe nối tiếp</Link>}
        </div>
      </div>
      <h1 className="text-3xl">Từ của tôi</h1>
      {words.length === 0 ? (
        <div className="mt-4">
          <p>Chưa có từ nào. Học một chủ đề, tra ở Từ điển, hoặc tự dán danh sách từ bên dưới.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/tu-vung" className="nut nut-chinh">Chọn chủ đề</Link>
            <Link href="/tu-dien" className="nut nut-vien">Mở từ điển</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4"><StatsBar stats={stats} /></div>
          <div className="mt-4 flex flex-wrap gap-3">
            {stats.due > 0 && <Link href="/on-tu" className="nut nut-chinh">Ôn {Math.min(15, stats.due)} từ đến hẹn</Link>}
            <Link href="/tu-vung/nghe?bo=cua-toi" className="nut nut-vien">Nghe nối tiếp ({words.length} từ)</Link>
          </div>
          {stats.total > stats["da-thuoc"] && <section className="mt-10"><h2 className="text-xl">Chơi với từ hay quên</h2><Games set={MINE} name="Từ của tôi" /></section>}
          <section className="mt-10">
            <h2 className="text-xl">{state ? STATE_NAME[state] : "Tất cả"}, {list.length} từ</h2>
            <div className="mt-2"><Filter label="Đang xem" options={[["Tất cả", "/tu-vung/cua-toi", !state], ...STATES.map((s): FilterChoice => [STATE_NAME[s], `/tu-vung/cua-toi?loai=${s}`, state === s])]} /></div>
            {list.length === 0 && <p className="mt-4">Chưa có từ nào ở nhóm này.</p>}
            <ul className="luoi-hinh mt-4">
              {list.slice(0, limit).map((w) => (
                <WordTile key={w.word} card={wordCard(w)} state={stateOf(w)}>
                  <p className="text-sm text-chu-phu">{w.seen > 0 ? `Đúng ${w.hits} trên ${w.seen} lượt` : "Chưa hỏi lần nào"}</p>
                  <form action={removeWordAction} className="mt-auto"><input type="hidden" name="word" value={w.word} /><Submit className="noi min-h-11 text-sm" waiting="Đang bỏ…" aria-label={`Bỏ từ ${w.word}`}>Bỏ</Submit></form>
                </WordTile>
              ))}
            </ul>
            {list.length > limit && <Link href={`/tu-vung/cua-toi?${new URLSearchParams({ ...(state && { loai: state }), xem: String(limit + PAGE) })}`} scroll={false} className="nut nut-vien mt-4">Xem thêm {Math.min(PAGE, list.length - limit)} từ</Link>}
          </section>
        </>
      )}

      <section id="tao-bo" className="mt-12 scroll-mt-6 border-t border-ke pt-8">
        <h2 className="text-xl">Bộ từ tự tạo ({customSets.length})</h2>
        <p className="mt-1 text-chu-phu">Dán danh sách từ của riêng bạn để xem thẻ, chơi đủ trò và nghe nối tiếp như bộ có sẵn.</p>
        {customSets.length > 0 && (
          <ul className="danh-sach mt-3">
            {customSets.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <Link href={`/tu-vung/${s.id}`} className="font-semibold hover:underline">{s.name}</Link>
                  <p className="text-sm text-chu-phu tabular-nums">{s.words.length} từ</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/tu-vung/${s.id}`} className="nut nut-vien">Mở bộ</Link>
                  <Link href={`/tu-vung/nghe?bo=${s.id}`} className="nut nut-vien">Nghe nối tiếp</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
        <CustomSetForm />
      </section>
    </div>
  );
}
