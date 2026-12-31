import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import { Submit } from "@/components/submit.tsx";
import { DeleteCustomSetButton } from "@/components/word/custom-set-form.tsx";
import { Games } from "@/components/word/games.tsx";
import { Pic } from "@/components/word/pic.tsx";
import { StartPlay } from "@/components/word/start-play.tsx";
import { WordTile } from "@/components/word/tile.tsx";
import { addDeckAction } from "@/lib/actions.ts";
import { isCustomSetId } from "@/lib/custom-sets.ts";
import { requireLearner } from "@/lib/page.ts";
import { listWords, stateOf } from "@/lib/vocab.ts";
import { findSetFor, openRound, wordCard } from "@/lib/word-play.ts";
import { findSet, partsOf } from "@/lib/word-sets.ts";
import { Mark } from "@/components/bai.tsx";
import { Art, PageHead } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";

export async function generateMetadata({ params }: PageProps<"/tu-vung/[id]">) {
  const id = (await params).id;
  return { title: isCustomSetId(id) ? "Bộ từ tự tạo" : `Từ vựng: ${findSet(id)?.name ?? "không tìm thấy"}` };
}

export default async function SetPage({ params }: PageProps<"/tu-vung/[id]">) {
  const { user } = await requireLearner();
  const id = (await params).id;
  const set = (await findSetFor(user.id, id)) ?? notFound();
  const custom = isCustomSetId(id);
  const [saved, open] = await Promise.all([listWords(user.id), openRound(user.id)]);
  const mine = new Map(saved.map((w) => [w.word, w]));
  const parts = partsOf(set).map((p) => ({ ...p, met: p.words.filter((w) => mine.has(w.word)).length }));
  const met = parts.reduce((n, p) => n + p.met, 0);
  const now = parts.find((p) => p.met < p.words.length) ?? parts[0];
  const here = open?.setId === set.id ? open : null;

  return (
    <div className="khung">
      <PageHead title={set.name} wall="hong" back={{ href: "/tu-vung", name: "Mọi chủ đề" }}
        picture={set.cover ? <Pic id={set.cover} className="the-hinh nhay-len mb-5 size-28 -rotate-3 sm:size-52" /> : <Art name="o-hop-the" className="nhay-len mb-1 h-32 w-auto sm:h-48" />}
        actions={<>
          {here
            ? <Link href="/choi-tu" className="nut nut-chinh nut-to">Học tiếp, còn {here.left} từ</Link>
            : <Link href={`/the-tu/${set.id}/${now.number}`} className="nut nut-chinh nut-to">{met === set.words.length ? "Xem lại từ phần 1" : `Học phần ${now.number}`}</Link>}
          <Link href={`/tu-vung/nghe?bo=${set.id}`} className="nut nut-vien"><Icon name="listen" />Nghe nối tiếp</Link>
        </>}>
        {set.words.length} từ, chia {parts.length} phần. {met === 0 ? "Bạn chưa học phần nào." : `Bạn đã học ${met} từ.`}
      </PageHead>

      <section className="mt-8">
        <h2 className="text-2xl">Chơi với chủ đề này</h2>
        <p className="text-chu-phu">Mỗi lượt tối đa mười hai từ, ưu tiên từ bạn chưa học hoặc hay quên.</p>
        <Games set={set.id} name={set.name} />
      </section>

      <div className="mt-10 space-y-6">
        {parts.map((p) => (
          <details key={p.number} open={p.number === now.number} className="giay to-giay group">
            <summary className="flex min-h-11 flex-wrap items-center gap-x-3.5">
              <Mark state={p.met === 0 ? "chua" : p.met === p.words.length ? "xong" : "do"} />
              <h2 className="text-2xl">Phần {p.number}</h2>
              <span className="text-chu-phu">{p.levels.join(", ")}. {p.met === 0 ? `${p.words.length} từ mới` : p.met === p.words.length ? "Đã học" : `Đã học ${p.met} trên ${p.words.length} từ`}</span>
              <span className="noi ml-auto group-open:hidden">Mở xem</span>
            </summary>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href={`/the-tu/${set.id}/${p.number}`} className="nut nut-vien" aria-label={`Xem thẻ phần ${p.number}`}>Xem thẻ</Link>
              <StartPlay set={set.id} part={p.number} className="nut nut-vien" label={`Luyện phần ${p.number}`}>Luyện</StartPlay>
            </div>
            <ul className="luoi-hinh mt-5">
              {p.words.map((w) => { const own = mine.get(w.word); return <WordTile key={w.word} card={wordCard(w)} kind={w.kind} state={own && stateOf(own)} />; })}
            </ul>
          </details>
        ))}
      </div>

      {(met < set.words.length || custom) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {met < set.words.length && <form action={addDeckAction}><input type="hidden" name="deck" value={set.id} /><Submit className="nut nut-vien" waiting="Đang thêm…">Đã biết rồi, đưa cả bộ vào lịch ôn</Submit></form>}
          {custom && <DeleteCustomSetButton id={set.id} name={set.name} count={set.words.length} />}
        </div>
      )}
    </div>
  );
}
