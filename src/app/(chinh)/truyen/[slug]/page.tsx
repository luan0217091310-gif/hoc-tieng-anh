import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import { narration, stories } from "@content/truyen/index.ts";
import { Dictionary } from "@/components/reader.tsx";
import { audioUrl } from "@/lib/audio-id.ts";
import { requireLearner } from "@/lib/page.ts";
import { progress, questions, results } from "../store.ts";
import { Reading } from "../reading.tsx";
import { Quiz } from "@/components/quiz.tsx";
import { answerStory, redo } from "../actions.ts";
import { Cover } from "../cover.tsx";
import { Save } from "../save.tsx";

export default async function Read({ params }: PageProps<"/truyen/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const story = stories.find(s => s.slug === slug);
  if (!story) notFound();
  const row = (await progress(user.id)).find(r => r.slug === slug);
  return (
    <article>
      <header className="tren-bang bg-bang text-white">
        <div className="khung max-w-4xl! pb-6">
          <div className="flex items-center justify-between gap-4 pb-4">
            <Link prefetch={false} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4" href="/truyen">
              <svg width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden><path d="M16 9H2m6-6L2 9l6 6"/></svg>
              Kệ truyện
            </Link>
            <Save slug={slug} saved={!!row?.saved} title={story.vi}/>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_32%] items-center gap-3 sm:gap-8">
            <div>
              <p className="text-sm text-bang-nhat"><strong className="mr-2 text-phan">{story.level}</strong>{story.collection}</p>
              <h1 className="mt-2 text-2xl sm:text-4xl" lang="en">{story.en}</h1>
              <p className="mt-2">{story.vi}</p>
            </div>
            <Cover slug={slug}/>
          </div>
        </div>
      </header>
      <div className="khung max-w-4xl!">
        <Dictionary>
          <Reading slug={slug} start={row?.paragraph ?? 0}
            paragraphs={story.paras.map(([text]) => ({ text, src: audioUrl(narration(text)) }))}/>
        </Dictionary>
        <Quiz title="Bạn hiểu câu chuyện đến đâu?" answer={answerStory} redo={redo} slug={slug} questions={questions(story)} initial={results(story, row?.answers)}/>
        <section className="py-8">
          <h2 className="text-2xl">Từ nên nhớ</h2>
          <dl className="danh-sach mt-3">
            {story.vocab.map(([word, meaning]) =>
              <div key={word} className="grid grid-cols-2 items-center gap-3 py-3">
                <dt lang="en" className="text-lg wrap-anywhere">{word}</dt><dd>{meaning}</dd>
              </div>)}
          </dl>
        </section>
        <p className="text-sm text-chu-phu">Kể lại theo cốt truyện <cite lang={story.collection === "Dân gian Việt Nam" ? "vi" : "en"}>{story.origin}</cite> ({story.collection}). Giọng đọc do máy tạo bằng Kokoro.</p>
        <Link prefetch={false} className="noi mt-4 inline-flex min-h-11 items-center" href="/truyen">Chọn truyện khác</Link>
      </div>
    </article>
  );
}
