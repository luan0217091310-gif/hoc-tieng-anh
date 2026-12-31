import { notFound } from "next/navigation";
import { scenes } from "@content/ngoai-doi.ts";
import Link from "@/components/di.tsx";
import { Listen } from "@/components/ngoai-doi/nghe.tsx";
import { Quiz } from "@/components/quiz.tsx";
import { PageHead } from "@/components/tranh.tsx";
import { audioUrl } from "@/lib/audio-id.ts";
import { PLACE_NAME } from "@/lib/labels.ts";
import { findScene, progress, questions, results, script, timing } from "@/lib/ngoai-doi.ts";
import { requireLearner } from "@/lib/page.ts";
import { answer, redo } from "../actions.ts";

export async function generateMetadata({ params }: PageProps<"/ngoai-doi/[slug]">) {
  return { title: findScene((await params).slug)?.title ?? "Nghe như ngoài đời" };
}

export default async function SceneRoom({ params }: PageProps<"/ngoai-doi/[slug]">) {
  const { user } = await requireLearner();
  const s = findScene((await params).slug) ?? notFound();
  const done = results(s, (await progress(user.id)).find((r) => r.slug === s.slug)?.answers);
  const next = scenes[scenes.indexOf(s) + 1];
  return (
    <article className="khung max-w-5xl!">
      <PageHead title={s.title} wall="troi" art="c-nghe" back={{ href: "/ngoai-doi", name: "Nghe như ngoài đời" }}>
        <p>{s.scene}</p>
        <p className="mt-1 text-base">{PLACE_NAME[s.place].name}, mức {s.level}. Giọng máy Kokoro.</p>
      </PageHead>
      <Listen src={audioUrl(s.lines)} duration={timing(s).at(-1)!} place={s.place} script={script(s, done.length)}>
        <Quiz slug={s.slug} questions={questions(s)} initial={done} answer={answer} redo={redo} />
      </Listen>
      <div className="mt-8 flex flex-wrap gap-3">
        {next && <Link href={`/ngoai-doi/${next.slug}`} className="nut nut-vien">Bài sau: {next.title}</Link>}
        <Link href="/ngoai-doi" className="nut nut-vien">Chọn bài khác</Link>
      </div>
    </article>
  );
}
