import { notFound } from "next/navigation";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import Link from "@/components/di.tsx";
import { StartLesson } from "@/components/start.tsx";
import { Art, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { placeText } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessonStatus } from "@/lib/study.ts";

function Text({ children }: { children: string }) {
  return children.split(/(“[^”]+”)/).map((part, i) => i % 2 ? <span key={i} lang="en" className="font-semibold">{part}</span> : part);
}

export async function generateMetadata({ params }: PageProps<"/ngu-phap/[slug]">) {
  const { slug } = await params;
  return { title: grammar.find((g) => g.slug === slug)?.title ?? "Ngữ pháp" };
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
      <header className="lop-hoc pb-2" data-buoi="trua">
        <div className="khung pt-3 sm:pt-5">
          <Link href="/ngu-phap" className="noi inline-flex min-h-11 items-center gap-1.5"><Icon name="back" />Ngữ pháp</Link>
          <div className="tren-bang bang-go bang-hien mt-3 px-5 pb-6 pt-6 sm:px-10 sm:pb-10 sm:pt-9">
            <p className="font-semibold text-phan">{topic.group}, {topic.level}</p>
            <h1 className="mt-1 text-3xl sm:text-[2.75rem]">{topic.title}</h1>
            <figure className="mt-6 sm:mt-8" aria-label="Sơ đồ câu">
              <div className="flex flex-wrap items-stretch gap-x-2 gap-y-4 sm:gap-x-3">
                {topic.parts.map(([words, role], i) => (
                  <div key={role} className="khoi-cau" style={{ "--i": i } as React.CSSProperties}>
                    <span lang="en" className="block text-xl font-semibold leading-snug wrap-anywhere sm:text-3xl">{words}</span>
                    <span className="mt-1 block text-sm font-semibold sm:text-base">{role}</span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-6 text-lg text-white/90">{topic.vi}</figcaption>
            </figure>
            <div className="mt-6 lg:max-w-[70%]">
              {state?.open ? <StartLesson id={id} className="nut nut-phan nut-to">Học tiếp từ {placeText(state.open)}</StartLesson>
                : <StartLesson id={id} className="nut nut-phan nut-to">{state?.done ? "Làm lại " : "Làm thử "}{topic.practice.length} câu</StartLesson>}
            </div>
          </div>
          <Art name="c-ngu-phap" eager className="nhay-len pointer-events-none relative z-10 mx-auto -mb-1 -mt-3 h-40 w-auto lg:absolute lg:bottom-3 lg:right-[max(2rem,calc(50vw-33rem))] lg:mt-0 lg:h-56" />
        </div>
        <div className="ke-go absolute inset-x-0 bottom-0 rounded-none!" aria-hidden />
      </header>
      <div className="khung mt-14 grid items-start gap-x-8 gap-y-12 lg:grid-cols-2">
        <Paper title="Khi nào dùng?"><p className="mt-1 text-lg"><Text>{topic.use}</Text></p></Paper>
        <Paper title="Chỗ dễ nhầm" art="o-kinh-lup"><p className="mt-1 text-lg"><Text>{topic.pitfall}</Text></p></Paper>
        <Paper title="Công thức" art="o-ngu-phap" className="lg:col-span-2">
          <p className="mt-1 text-lg"><Text>{topic.formula}</Text></p>
          <div className="hop mt-5 px-5 py-4"><p className="text-2xl leading-snug" lang="en">{topic.example[0]}</p><p className="mt-1 text-chu-phu">{topic.example[1]}</p></div>
        </Paper>
      </div>
    </article>
  );
}
