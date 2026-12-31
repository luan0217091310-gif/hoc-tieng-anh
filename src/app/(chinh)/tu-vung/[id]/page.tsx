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
    <div className="khung pt-8">
      <Link href="/tu-vung" className="noi inline-flex min-h-11 items-center">Mọi chủ đề</Link>
      <div className="flex items-center gap-5">
        {set.cover && <Pic id={set.cover} className="size-24 rounded-khoi bg-mat p-2 sm:size-32" />}
        <div>
          <h1 className="text-3xl">{set.name}</h1>
          <p className="mt-1">{set.words.length} từ, chia {parts.length} phần. {met === 0 ? "Bạn chưa học phần nào." : `Bạn đã học ${met} từ.`}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {here
          ? <Link href="/choi-tu" className="nut nut-chinh">Học tiếp, còn {here.left} từ</Link>
          : <Link href={`/the-tu/${set.id}/${now.number}`} className="nut nut-chinh">{met === set.words.length ? "Xem lại từ phần 1" : `Học phần ${now.number}`}</Link>}
        <Link href={`/tu-vung/nghe?bo=${set.id}`} className="nut nut-vien">Nghe nối tiếp</Link>
        {met < set.words.length && (
          <form action={addDeckAction}><input type="hidden" name="deck" value={set.id} /><Submit className="nut nut-vien" waiting="Đang thêm…">Đã biết rồi, đưa cả bộ vào lịch ôn</Submit></form>
        )}
        {custom && <DeleteCustomSetButton id={set.id} name={set.name} count={set.words.length} />}
      </div>

      <section className="mt-10">
        <h2 className="text-xl">Chơi với chủ đề này</h2>
        <p className="text-chu-phu">Mỗi lượt tối đa mười hai từ, ưu tiên từ bạn chưa học hoặc hay quên.</p>
        <Games set={set.id} name={set.name} />
      </section>

      {parts.map((p) => (
        <details key={p.number} open={p.number === now.number} className="group mt-6 border-t border-ke pt-4">
          <summary className="flex min-h-11 flex-wrap items-baseline gap-x-3">
            <h2 className="text-xl">Phần {p.number}</h2>
            <span className="text-chu-phu">{p.levels.join(", ")}. {p.met === 0 ? `${p.words.length} từ mới` : p.met === p.words.length ? "Đã học" : `Đã học ${p.met} trên ${p.words.length} từ`}</span>
            <span className="noi ml-auto group-open:hidden">Mở xem</span>
          </summary>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link href={`/the-tu/${set.id}/${p.number}`} className="nut nut-vien" aria-label={`Xem thẻ phần ${p.number}`}>Xem thẻ</Link>
            <StartPlay set={set.id} part={p.number} className="nut nut-vien" label={`Luyện phần ${p.number}`}>Luyện</StartPlay>
          </div>
          <ul className="luoi-hinh mt-4">
            {p.words.map((w) => { const own = mine.get(w.word); return <WordTile key={w.word} card={wordCard(w)} kind={w.kind} state={own && stateOf(own)} />; })}
          </ul>
        </details>
      ))}
    </div>
  );
}
