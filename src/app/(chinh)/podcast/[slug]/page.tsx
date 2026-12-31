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
import { PageHead, Paper } from "@/components/tranh.tsx";

export default async function Listen({ params }: PageProps<"/podcast/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const e = episode(slug);
  if (!e) notFound();
  const row = (await progress(user.id)).find(r => r.slug === slug);
  return <article className="khung max-w-5xl!">
    <PageHead title={<span lang="en">{e.title}</span>} wall="cam" back={{ href: "/podcast", name: "Tất cả podcast" }} picture={<span className="nhay-len mb-6 block w-full rotate-2 overflow-hidden rounded-[22px] shadow-[0_6px_0_var(--color-mep)]"><Radio level={e.level}/></span>}>
      <p className="text-xl font-semibold">{e.vi}</p>
      <p className="mt-1 text-base">{e.level} · {shows[showIndex(e.level)]} · May và Ben, giọng máy Kokoro</p>
    </PageHead>
    <Player track={{ slug, src: audioUrl(e.script), title: e.title, duration: timing(e).at(-1)!, start: row?.seconds ?? 0 }}/>
    <Quiz slug={slug} questions={questions(e)} initial={results(e, row?.answers)} answer={answer} redo={redo}/>
    <Paper title="Từ nên nhớ" art="o-the-tu" className="mt-14">
      <dl className="tu-nho">{e.vocab.map(([word, vi]) => <div key={word}><dt lang="en">{word}</dt><dd>{vi}</dd></div>)}</dl>
    </Paper>
    <Link prefetch={false} className="nut nut-vien mt-8" href="/podcast">Chọn tập khác</Link>
  </article>;
}
