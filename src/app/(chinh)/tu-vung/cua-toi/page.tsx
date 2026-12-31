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
import { Art, PageHead, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";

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
    <div className="khung">
      <PageHead title="Từ của tôi" wall="vang" back={{ href: "/tu-vung", name: "Mọi chủ đề" }} picture={<Art name="o-hop-the" eager className="nhay-len mb-1 h-28 w-auto max-w-none sm:h-52" />}
        actions={words.length > 0 ? <>
          {stats.due > 0 && <Link href="/on-tu" className="nut nut-chinh">Ôn {Math.min(15, stats.due)} từ đến hẹn</Link>}
          <Link href="/tu-vung/nghe?bo=cua-toi" className="nut nut-vien"><Icon name="listen" />Nghe nối tiếp ({words.length} từ)</Link>
          <Link href="/tu-dien" className="noi inline-flex min-h-11 items-center">Từ điển Anh–Việt</Link>
        </> : <><Link href="/tu-vung" className="nut nut-chinh">Chọn chủ đề</Link><Link href="/tu-dien" className="nut nut-vien">Mở từ điển</Link></>}>
        {words.length === 0 ? "Chưa có từ nào. Học một chủ đề, tra ở Từ điển, hoặc tự dán danh sách từ bên dưới." : "Mọi từ bạn đã học, đã lưu và các bộ bạn tự tạo."}
      </PageHead>
      {words.length > 0 && (
        <>
          <Paper title="Nhớ tới đâu" art="o-the-tu" className="mt-8"><div className="mt-4"><StatsBar stats={stats} /></div></Paper>
          {stats.total > stats["da-thuoc"] && <section className="mt-10"><h2 className="text-2xl">Chơi với từ hay quên</h2><Games set={MINE} name="Từ của tôi" /></section>}
          <section className="mt-10">
            <h2 className="text-2xl">{state ? STATE_NAME[state] : "Tất cả"}, {list.length} từ</h2>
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

      <section id="tao-bo" className="giay to-giay mt-12 scroll-mt-28">
        <h2 className="text-2xl">Bộ từ tự tạo ({customSets.length})</h2>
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
