import Link from "@/components/di.tsx";
import { decks } from "@content/bo-tu.ts";
import { SKILLS, TOPICS, type Skill, type Topic } from "@content/types.ts";
import { SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons, getLessonStatus } from "@/lib/study.ts";
import { LessonRow } from "@/components/bai.tsx";
import { Art, PageHead } from "@/components/tranh.tsx";
import { Pic } from "@/components/word/pic.tsx";
import type { Tranh } from "@/lib/tranh.ts";
import { sets } from "@/lib/word-sets.ts";

export const metadata = { title: "Chủ đề" };

const drawn = (word: string) => sets.flatMap((s) => s.words).find((w) => w.word === word)!.pic!;
const COVER: Record<Topic, number> = { "cong-viec": drawn("office"), "doi-song": drawn("house"), "du-lich": drawn("airplane"), "mua-sam": drawn("shopping"), "suc-khoe": drawn("doctor"), "cong-nghe": drawn("computer") };
const THING: Record<Skill, Tranh> = { nghe: "o-nghe", noi: "o-noi", doc: "o-doc", viet: "o-viet", tu: "o-tu" };

const isTopic = (t: unknown): t is Topic => TOPICS.includes(t as Topic);

export default async function TopicsPage({ searchParams }: { searchParams: Promise<{ chuDe?: string }> }) {
  const { user } = await requireLearner();
  const { chuDe } = await searchParams;
  const picked = isTopic(chuDe) ? chuDe : null;
  const [lessons, status] = await Promise.all([getLessons(), getLessonStatus(user.id)]);
  const shownTopics = picked ? [picked] : [...TOPICS];

  return (
    <div className="khung">
      <PageHead title="Học theo chủ đề" art="c-chu-de" wall="troi" actions={<Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Xem tất cả bài</Link>}>
        Mỗi chủ đề gom đủ bài nghe, nói, đọc, viết, từ và ngữ pháp cùng bộ từ vựng liên quan.
      </PageHead>

      <nav aria-label="Lọc theo chủ đề" className="mt-6 flex flex-wrap gap-2">
        <Link href="/chu-de" aria-current={!picked ? "page" : undefined} className="chip">Tất cả</Link>
        {TOPICS.map((t) => <Link key={t} href={`/chu-de?chuDe=${t}`} aria-current={picked === t ? "page" : undefined} className="chip">{TOPIC_NAME[t]}</Link>)}
      </nav>

      <div className="mt-12 space-y-12">
        {shownTopics.map((topic) => {
          const topicLessons = lessons.filter((l) => l.topic === topic);
          const topicDecks = decks.filter((d) => d.topic === topic);
          return (
            <section key={topic} id={topic} className="giay to-giay relative scroll-mt-28">
              <Pic id={COVER[topic]} className="the-hinh absolute -top-8 right-4 size-20 rotate-3 sm:right-8 sm:size-28" />
              <div className="pr-24 sm:pr-36"><h2 className="text-3xl">{TOPIC_NAME[topic]}</h2><p className="text-chu-phu tabular-nums">{topicLessons.length} bài · {topicDecks.length} bộ từ</p></div>
              {topicLessons.length === 0 && topicDecks.length === 0 ? (
                <p className="mt-2 text-chu-phu">Chưa có bài nào trong chủ đề này.</p>
              ) : (
                <div className="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-2">
                  {SKILLS.filter((s) => topicLessons.some((l) => l.skill === s)).map((skill) => (
                    <div key={skill}>
                      <h3 className="flex items-center gap-2.5 text-xl"><Art name={THING[skill]} className="h-9 w-10 object-contain" />{SKILL_NAME[skill]}</h3>
                      <ul className="danh-sach mt-1">{topicLessons.filter((l) => l.skill === skill).map((l) => <LessonRow key={l.id} id={l.id} title={l.title} about={`${l.level} · `} st={status.get(l.id)} />)}</ul>
                    </div>
                  ))}
                  {topicDecks.length > 0 && (
                    <div>
                      <h3 className="flex items-center gap-2.5 text-xl"><Art name="o-the-tu" className="h-9 w-10 object-contain" />Từ vựng</h3>
                      <ul className="danh-sach mt-1">
                        {topicDecks.map((d) => (
                          <li key={d.id} className="flex items-center gap-4 py-3">
                            <div className="min-w-0 flex-1"><p className="font-semibold leading-snug">Bộ từ {TOPIC_NAME[topic]} {d.level}</p><p className="text-sm text-chu-phu tabular-nums">{d.level} · {d.words.length} từ</p></div>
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
