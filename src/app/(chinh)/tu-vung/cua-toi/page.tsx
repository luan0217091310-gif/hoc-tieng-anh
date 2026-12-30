import Link from "next/link";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { Submit } from "@/components/submit.tsx";
import { Games } from "@/components/word/games.tsx";
import { StatsBar } from "@/components/word/stats.tsx";
import { WordTile } from "@/components/word/tile.tsx";
import { removeWordAction } from "@/lib/actions.ts";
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
  const [words, stats] = await Promise.all([listWords(user.id), getWordStats(user.id)]);
  const list = words.filter((w) => !state || stateOf(w) === state);
  const limit = Math.max(PAGE, Number(query.xem) || PAGE);

  return (
    <div className="khung pt-8">
      <Link href="/tu-vung" className="noi inline-flex min-h-11 items-center">Mọi chủ đề</Link>
      <h1 className="text-3xl">Từ của tôi</h1>
      {words.length === 0 ? (
        <div className="mt-4">
          <p>Chưa có từ nào. Học một chủ đề, hoặc chạm vào từ lạ khi đọc bài rồi bấm “Lưu để ôn”.</p>
          <Link href="/tu-vung" className="nut nut-chinh mt-4">Chọn chủ đề</Link>
        </div>
      ) : (
        <>
          <div className="mt-4"><StatsBar stats={stats} /></div>
          {stats.due > 0 && <Link href="/on-tu" className="nut nut-chinh mt-4">Ôn {Math.min(15, stats.due)} từ đến hẹn</Link>}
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
    </div>
  );
}
