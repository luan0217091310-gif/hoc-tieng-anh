import Link from "@/components/di.tsx";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { Submit } from "@/components/submit.tsx";
import { CustomSetForm } from "@/components/word/custom-set-form.tsx";
import { Games } from "@/components/word/games.tsx";
import { StatsBar } from "@/components/word/stats.tsx";
import { WordTile } from "@/components/word/tile.tsx";
import { removeSentenceAction, removeWordAction } from "@/lib/actions.ts";
import { listCustomSets } from "@/lib/custom-sets.ts";
import { countToUse, listSentences, ROUND } from "@/lib/dat-cau.ts";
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
  const [words, stats, customSets, sentences, ready] = await Promise.all([listWords(user.id), getWordStats(user.id), listCustomSets(user.id), listSentences(user.id), countToUse(user.id)]);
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
          <Paper id="cau-cua-ban" title={sentences.length ? `Câu của bạn (${sentences.length})` : "Câu của bạn"} art="o-viet" className="mt-12">
            <p className="mt-1 max-w-2xl pr-20 sm:pr-28">{ready > 0
              ? `${ready} từ bạn đã nhớ từ hai lần trở lên. Đặt một câu của mình với chúng, để không chỉ nhận ra mà còn dùng được.`
              : sentences.length ? "Từ nào đã quen cũng có câu rồi. Ôn thêm thì có từ mới để viết." : "Từ nào nhớ được hai lần liền khi ôn thẻ thì xuất hiện ở đây, để bạn thử đặt một câu của mình."}</p>
            {ready > 0 && <Link href="/dat-cau" className={`nut mt-4 ${stats.due > 0 ? "nut-vien" : "nut-chinh"}`}>Đặt câu với {Math.min(ROUND, ready)} từ</Link>}
            {sentences.length > 0 && (
              <ul className="danh-sach mt-3">
                {sentences.map((s) => (
                  <li key={s.word} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3">
                    <div className="min-w-0 flex-1 basis-64"><p lang="en" className="text-lg leading-snug [overflow-wrap:anywhere]">{s.text}</p><p className="text-sm text-chu-phu"><strong lang="en">{s.word}</strong>{s.meaning && `, ${s.meaning}`}</p></div>
                    <div className="flex items-center gap-4">
                      {s.meaning !== null && <Link href={`/dat-cau?tu=${encodeURIComponent(s.word)}`} className="noi inline-flex min-h-11 items-center text-sm" aria-label={`Sửa câu có từ ${s.word}`}>Sửa</Link>}
                      <form action={removeSentenceAction}><input type="hidden" name="word" value={s.word} /><Submit className="noi min-h-11 text-sm" waiting="Đang bỏ…" aria-label={`Bỏ câu có từ ${s.word}`}>Bỏ</Submit></form>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Paper>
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
