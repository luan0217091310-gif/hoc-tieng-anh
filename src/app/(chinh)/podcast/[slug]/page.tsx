import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import { shows, showIndex } from "@content/podcast/types.ts";
import { requireLearner } from "@/lib/page.ts";
import { audioUrl } from "@/lib/audio-id.ts";
import { Quiz } from "@/components/quiz.tsx";
import { answer, redo } from "../actions.ts";
import { episode, progress, questions, results, timing } from "../store.ts";
import { Player } from "../player.tsx";
import { Radio } from "../radio.tsx";

export default async function Listen({ params }: PageProps<"/podcast/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const e = episode(slug);
  if (!e) notFound();
  const row = (await progress(user.id)).find(r => r.slug === slug);
  return <article>
    <header className="tren-bang bg-bang text-white">
      <div className="khung max-w-4xl! pb-6">
        <Link prefetch={false} className="inline-flex min-h-11 items-center underline underline-offset-4" href="/podcast">Tất cả podcast</Link>
        <div className="grid grid-cols-[minmax(0,1fr)_30%] items-center gap-4 pt-2">
          <div>
            <p className="text-sm text-bang-nhat"><strong className="mr-2 text-phan">{e.level}</strong>{shows[showIndex(e.level)]}</p>
            <h1 lang="en" className="mt-2 text-2xl sm:text-4xl">{e.title}</h1>
            <p className="mt-2">{e.vi}</p>
          </div>
          <Radio level={e.level}/>
        </div>
        <p className="mt-3 text-sm text-bang-nhat">May và Ben · Giọng máy Kokoro</p>
      </div>
    </header>
    <div className="khung max-w-4xl!">
      <Player slug={slug} start={row?.seconds ?? 0} src={audioUrl(e.script)} duration={timing(e).at(-1)!}/>
      <Quiz slug={slug} questions={questions(e)} initial={results(e, row?.answers)} answer={answer} redo={redo}/>
      <section className="mt-8">
        <h2 className="text-2xl">Từ nên nhớ</h2>
        <dl className="danh-sach mt-3">{e.vocab.map(([word, vi]) =>
          <div key={word} className="grid grid-cols-2 gap-3 py-3">
            <dt lang="en" className="text-lg wrap-anywhere">{word}</dt><dd>{vi}</dd>
          </div>)}</dl>
      </section>
      <Link prefetch={false} className="noi mt-5 inline-flex min-h-11 items-center" href="/podcast">Chọn tập khác</Link>
    </div>
  </article>;
}
