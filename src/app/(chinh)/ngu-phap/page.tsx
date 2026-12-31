import Link from "@/components/di.tsx";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import { grammarLevels } from "@content/ngu-phap/types.ts";
import { Icon } from "@/components/ui.tsx";
import { requireLearner } from "@/lib/page.ts";
import { placeText } from "@/lib/labels.ts";
import { getLessonStatus } from "@/lib/study.ts";

export const metadata = { title: "Ngữ pháp" };

export default async function GrammarPage({ searchParams }: PageProps<"/ngu-phap">) {
  const { user } = await requireLearner();
  const status = await getLessonStatus(user.id);
  const { muc } = await searchParams;
  const level = grammarLevels.find(l => l === muc);
  const shown = grammar.filter(g => !level || g.level === level);
  const groups = Map.groupBy(shown, g => g.group);
  return (
    <>
      <header className="tren-bang bg-bang text-white">
        <div className="khung flex items-center justify-between gap-4 py-8 sm:py-12">
          <div>
            <h1 className="text-3xl sm:text-4xl">Ngữ pháp</h1>
            <p className="mt-2 text-bang-nhat">Xem sơ đồ rồi điền từ. Mở từng gợi ý khi cần.</p>
          </div>
          <svg viewBox="0 0 140 76" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-20 shrink-0 sm:w-36" aria-hidden>
            <path d="M52 7h36v18H52zM70 25v14M18 53V39h104v14M70 39v14M3 53h30v17H3zM107 53h30v17h-30z"/>
            <path d="M55 53h30v17H55z" stroke="var(--color-phan)"/>
          </svg>
        </div>
      </header>
      <div className="khung pt-6">
        <nav aria-label="Trình độ" className="grid grid-cols-[1.5fr_repeat(5,minmax(0,1fr))] gap-1 sm:flex sm:gap-2">
          {[undefined, ...grammarLevels].map(l => (
            <Link key={l ?? "all"} href={l ? `/ngu-phap?muc=${l}` : "/ngu-phap"} aria-current={l === level ? "page" : undefined}
              className="flex min-h-11 items-center justify-center rounded-o border border-vien bg-mat text-sm font-semibold hover:bg-bang-nhat aria-[current=page]:border-bang aria-[current=page]:bg-bang aria-[current=page]:text-white sm:px-5 sm:text-base">
              {l ?? "Tất cả"}
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-x-16">
          {[...groups].map(([group, topics]) => (
            <section key={group}>
              <h2 className="border-b-2 border-bang pb-3 text-xl">{group}</h2>
              <ul className="danh-sach">
                {topics.map(g => {
                  const state = status.get(lessonId(g.slug));
                  return (
                    <li key={g.slug}>
                      <Link href={`/ngu-phap/${g.slug}`} className="flex items-center gap-4 py-4 hover:bg-bang-nhat">
                        <span className="w-7 shrink-0 font-semibold text-bang">{g.level}</span>
                        <div className="min-w-0 flex-1">
                          <h3>{g.title}</h3>
                          <p className="mt-1 flex items-center gap-1 text-sm text-chu-phu">
                            {state?.open ? <>Đang học, {placeText(state.open)}</> : state?.done ? <><Icon name="check" />Đã xong</> : "Chưa học"}
                          </p>
                        </div>
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m7 4 6 6-6 6"/></svg>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
