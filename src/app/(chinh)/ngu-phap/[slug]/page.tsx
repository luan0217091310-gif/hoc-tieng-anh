import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import { StartLesson } from "@/components/start.tsx";
import { requireLearner } from "@/lib/page.ts";
import { getLessonStatus } from "@/lib/study.ts";
import { placeText } from "@/lib/labels.ts";

function Text({ children }: { children: string }) {
  return children.split(/(“[^”]+”)/).map((part, i) => i % 2 ? <span key={i} lang="en">{part}</span> : part);
}

export default async function Topic({ params }: PageProps<"/ngu-phap/[slug]">) {
  const { user } = await requireLearner();
  const { slug } = await params;
  const topic = grammar.find(g => g.slug === slug);
  if (!topic) notFound();
  const id = lessonId(slug);
  const state = (await getLessonStatus(user.id)).get(id);
  return (
    <article>
      <header className="tren-bang bg-bang text-white">
        <div className="khung pb-8 pt-3 sm:pb-12">
          <Link href="/ngu-phap" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
            <svg width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden><path d="M16 9H2m6-6L2 9l6 6"/></svg>
            Ngữ pháp
          </Link>
          <p className="mt-4 text-bang-nhat">{topic.group}, {topic.level}</p>
          <h1 className="mt-1 text-3xl sm:text-4xl">{topic.title}</h1>
          <figure className="mt-6 sm:mt-10" aria-label="Sơ đồ câu">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-5">
              {topic.parts.map(([words, role]) => (
                <div key={role} className="grid grid-cols-[minmax(0,1.4fr)_1fr] items-center gap-x-4 sm:flex sm:flex-col sm:items-start">
                  <span lang="en" className="text-xl leading-snug text-balance wrap-anywhere sm:text-3xl">{words}</span>
                  <span className="flex items-center gap-2 text-sm text-phan sm:mt-2 sm:text-base">
                    <svg width="20" height="12" className="shrink-0 sm:rotate-90" aria-hidden><path d="M1 6h18M7 1 1 6l6 5" stroke="currentColor" strokeWidth="1.8" fill="none"/></svg>
                    {role}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="mt-6 border-t border-white/40 pt-4">{topic.vi}</figcaption>
          </figure>
          {state?.open && <StartLesson id={id} className="nut nut-phan mt-5">Học tiếp từ {placeText(state.open)}</StartLesson>}
        </div>
      </header>
      <div className="khung grid items-start gap-8 py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 lg:py-12">
        <div className="space-y-6">
          <section>
            <h2 className="text-xl">Khi nào dùng?</h2>
            <p className="mt-2"><Text>{topic.use}</Text></p>
          </section>
          <section>
            <h2 className="text-xl">Công thức</h2>
            <p className="mt-2"><Text>{topic.formula}</Text></p>
            <p className="mt-4 text-xl text-bang" lang="en">{topic.example[0]}</p>
            <p className="mt-1 text-chu-phu">{topic.example[1]}</p>
          </section>
        </div>
        <div className="space-y-6">
          <section className="rounded-khoi border border-ke bg-mat p-4 sm:p-6">
            <h2 className="text-xl">Chỗ dễ nhầm</h2>
            <p className="mt-2"><Text>{topic.pitfall}</Text></p>
          </section>
          {!state?.open && <StartLesson id={id} className="nut nut-chinh mt-6 w-full">
            {state?.done ? "Làm lại " : "Làm thử "}{topic.practice.length} câu
          </StartLesson>}
        </div>
      </div>
    </article>
  );
}
