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
import { PageHead, Paper } from "@/components/tranh.tsx";

export default async function Read({ params }: PageProps<"/truyen/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const story = stories.find(s => s.slug === slug);
  if (!story) notFound();
  const row = (await progress(user.id)).find(r => r.slug === slug);
  return (
    <article className="khung max-w-5xl!">
      <PageHead title={<span lang="en">{story.en}</span>} wall="troi" back={{ href: "/truyen", name: "Kệ truyện" }} actions={<Save slug={slug} saved={!!row?.saved} title={story.vi}/>}
        picture={<span className="bia-sach mo-sach mb-5 block w-full"><Cover slug={slug}/></span>}>
        <p className="text-xl font-semibold">{story.vi}</p>
        <p className="mt-1 text-base">{story.level} · {story.collection}</p>
      </PageHead>
      <Dictionary>
        <Reading slug={slug} start={row?.paragraph ?? 0}
          paragraphs={story.paras.map(([text]) => ({ text, src: audioUrl(narration(text)) }))}/>
      </Dictionary>
      <Quiz title="Bạn hiểu câu chuyện đến đâu?" answer={answerStory} redo={redo} slug={slug} questions={questions(story)} initial={results(story, row?.answers)}/>
      <Paper title="Từ nên nhớ" art="o-the-tu" className="mt-14">
        <dl className="tu-nho">{story.vocab.map(([word, meaning]) => <div key={word}><dt lang="en">{word}</dt><dd>{meaning}</dd></div>)}</dl>
      </Paper>
      <p className="mt-8 text-sm text-chu-phu">Kể lại theo cốt truyện <cite lang={story.collection === "Dân gian Việt Nam" ? "vi" : "en"}>{story.origin}</cite> ({story.collection}). Giọng đọc do máy tạo bằng Kokoro.</p>
      <Link prefetch={false} className="nut nut-vien mt-4" href="/truyen">Chọn truyện khác</Link>
    </article>
  );
}
