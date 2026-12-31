import Link from "@/components/di.tsx";
import { grammar, lessonId } from "@content/ngu-phap/index.ts";
import { grammarLevels } from "@content/ngu-phap/types.ts";
import { Icon } from "@/components/ui.tsx";
import { requireLearner } from "@/lib/page.ts";
import { placeText } from "@/lib/labels.ts";
import { getLessonStatus } from "@/lib/study.ts";
import { PageHead } from "@/components/tranh.tsx";

export const metadata = { title: "Ngữ pháp" };

export default async function GrammarPage({ searchParams }: PageProps<"/ngu-phap">) {
  const { user } = await requireLearner();
  const status = await getLessonStatus(user.id);
  const { muc } = await searchParams;
  const level = grammarLevels.find(l => l === muc);
  const shown = grammar.filter(g => !level || g.level === level);
  const groups = Map.groupBy(shown, g => g.group);
  return (
    <div className="khung">
      <PageHead title="Ngữ pháp" art="c-ngu-phap" wall="vang">Xem sơ đồ rồi điền từ. Mở từng gợi ý khi cần.</PageHead>
      <div className="mt-6">
        <nav aria-label="Trình độ" className="grid grid-cols-[1.5fr_repeat(5,minmax(0,1fr))] gap-1 sm:flex sm:gap-2">
          {[undefined, ...grammarLevels].map(l => (
            <Link key={l ?? "all"} href={l ? `/ngu-phap?muc=${l}` : "/ngu-phap"} aria-current={l === level ? "page" : undefined}
              className="chip flex">
              {l ?? "Tất cả"}
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid items-start gap-7 lg:grid-cols-2">
          {[...groups].map(([group, topics]) => (
            <section key={group} className="giay to-giay">
              <h2 className="text-2xl">{group}</h2>
              <ul className="danh-sach">
                {topics.map(g => {
                  const state = status.get(lessonId(g.slug));
                  return (
                    <li key={g.slug}>
                      <Link href={`/ngu-phap/${g.slug}`} className="group flex items-center gap-4 py-3.5">
                        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-vang/50 font-to font-extrabold shadow-[inset_0_-4px_0_rgb(110_66_24/0.14)]">{g.level}</span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg group-hover:underline">{g.title}</h3>
                          <p className="mt-1 flex items-center gap-1 text-sm text-chu-phu">
                            {state?.open ? <>Đang học, {placeText(state.open)}</> : state?.done ? <><Icon name="check" />Đã xong</> : "Chưa học"}
                          </p>
                        </div>
                        <span className="text-cam-chu transition-transform group-hover:translate-x-1"><Icon name="next" /></span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
