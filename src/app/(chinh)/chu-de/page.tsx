import Link from "@/components/di.tsx";
import { decks } from "@content/bo-tu.ts";
import { SKILLS, TOPICS, type Topic } from "@content/types.ts";
import { StartLesson } from "@/components/start.tsx";
import { placeText, SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons, getLessonStatus } from "@/lib/study.ts";

export const metadata = { title: "Chủ đề" };

const isTopic = (t: unknown): t is Topic => TOPICS.includes(t as Topic);

export default async function TopicsPage({ searchParams }: { searchParams: Promise<{ chuDe?: string }> }) {
  const { user } = await requireLearner();
  const { chuDe } = await searchParams;
  const picked = isTopic(chuDe) ? chuDe : null;
  const [lessons, status] = await Promise.all([getLessons(), getLessonStatus(user.id)]);
  const shownTopics = picked ? [picked] : [...TOPICS];

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h1 className="text-3xl">Học theo chủ đề</h1>
        <Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Xem tất cả bài</Link>
      </div>
      <p className="mt-2 max-w-2xl text-chu-phu">
        Mỗi chủ đề gom đủ bài nghe, nói, đọc, viết, từ và ngữ pháp cùng bộ từ vựng liên quan.
      </p>

      <nav aria-label="Lọc theo chủ đề" className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/chu-de"
          aria-current={!picked ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-o border px-4 text-sm font-semibold ${!picked ? "border-bang bg-bang text-white" : "border-ke bg-mat text-chu hover:bg-bang-nhat"}`}
        >
          Tất cả
        </Link>
        {TOPICS.map((t) => {
          const active = picked === t;
          return (
            <Link
              key={t}
              href={`/chu-de?chuDe=${t}`}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-o border px-4 text-sm font-semibold ${active ? "border-bang bg-bang text-white" : "border-ke bg-mat text-chu hover:bg-bang-nhat"}`}
            >
              {TOPIC_NAME[t]}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 space-y-14">
        {shownTopics.map((topic) => {
          const topicLessons = lessons.filter((l) => l.topic === topic);
          const topicDecks = decks.filter((d) => d.topic === topic);
          const skillsWithLessons = SKILLS.filter((s) => topicLessons.some((l) => l.skill === s));

          return (
            <section key={topic} id={topic} className="scroll-mt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 className="text-2xl">{TOPIC_NAME[topic]}</h2>
                <span className="text-sm text-chu-phu tabular-nums">
                  {topicLessons.length} bài · {topicDecks.length} bộ từ
                </span>
              </div>

              {topicLessons.length === 0 && topicDecks.length === 0 ? (
                <p className="mt-2 text-chu-phu">Chưa có bài nào trong chủ đề này.</p>
              ) : (
                <div className="mt-4 grid gap-x-12 gap-y-8 lg:grid-cols-2">
                  {skillsWithLessons.map((skill) => (
                    <div key={skill}>
                      <h3 className="text-base font-bold text-bang">{SKILL_NAME[skill]}</h3>
                      <ul className="danh-sach mt-1">
                        {topicLessons.filter((l) => l.skill === skill).map((l) => {
                          const st = status.get(l.id);
                          return (
                            <li key={l.id} className="flex items-center gap-4 py-3">
                              <div className="min-w-0 flex-1">
                                <p className="font-semibold leading-snug">{l.title}</p>
                                <p className="text-sm text-chu-phu">
                                  {l.level} · {st?.open ? `Đang dở ở ${placeText(st.open)}` : st?.best != null ? `Đã học, đúng ${Math.round(st.best * 100)}%` : "Chưa học"}
                                </p>
                              </div>
                              <StartLesson id={l.id} className="nut nut-vien" label={`${st?.open ? "Làm tiếp" : "Học"}: ${l.title}`}>
                                {st?.open ? "Làm tiếp" : st?.done ? "Học lại" : "Học"}
                              </StartLesson>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}

                  {topicDecks.length > 0 && (
                    <div>
                      <h3 className="text-base font-bold text-bang">Từ vựng</h3>
                      <ul className="danh-sach mt-1">
                        {topicDecks.map((d) => (
                          <li key={d.id} className="flex items-center gap-4 py-3">
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold leading-snug">Bộ từ {TOPIC_NAME[topic]} {d.level}</p>
                              <p className="text-sm text-chu-phu tabular-nums">{d.level} · {d.words.length} từ</p>
                            </div>
                            <Link href="/on-lai/bo-tu" className="nut nut-vien">Xem bộ từ</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
