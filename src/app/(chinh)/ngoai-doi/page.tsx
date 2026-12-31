import { scenes, type Place, type Scene } from "@content/ngoai-doi.ts";
import Link from "@/components/di.tsx";
import { Scenery } from "@/components/ngoai-doi/canh.tsx";
import { PageHead } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { clock, PLACE_NAME } from "@/lib/labels.ts";
import { progress, results, timing } from "@/lib/ngoai-doi.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Nghe như ngoài đời" };

export default async function RealLife() {
  const { user } = await requireLearner();
  const rows = new Map((await progress(user.id)).map((r) => [r.slug, r.answers]));
  const state = (s: Scene) => {
    const done = results(s, rows.get(s.slug));
    if (!done.length) return null;
    return done.length < s.questions.length ? `Đang dở ở câu ${done.length + 1}` : `Đã nghe, đúng ${done.filter((r) => r.picked === r.right).length} trên ${s.questions.length}`;
  };
  return (
    <div className="khung">
      <PageHead title="Nghe như ngoài đời" art="c-nghe" wall="troi" back={{ href: "/luyen-tap", name: "Luyện tập" }}>
        Sân bay, quán cà phê, điện thoại, cuộc họp. Bài nào cũng bắt đầu không ồn, bạn tự kéo tiếng ồn và tốc độ lên khi đã quen.
      </PageHead>
      {(Object.keys(PLACE_NAME) as Place[]).map((place) => (
        <section key={place} className="giay to-giay mt-8 grid gap-3 sm:grid-cols-[28%_1fr] sm:gap-9">
          <div className="flex items-center gap-4 sm:block">
            <div className="w-28 shrink-0 sm:w-full"><Scenery place={place} level={2} /></div>
            <div><h2 className="text-2xl sm:mt-3">{PLACE_NAME[place].name}</h2><p className="text-chu-phu">{PLACE_NAME[place].noise}</p></div>
          </div>
          <ul className="danh-sach">
            {scenes.filter((s) => s.place === place).map((s) => (
              <li key={s.slug}>
                <Link href={`/ngoai-doi/${s.slug}`} className="group flex items-center justify-between gap-3 py-4">
                  <span className="min-w-0">
                    <span className="block text-sm text-chu-phu"><strong className="text-bang">{s.level}</strong>, {clock(timing(s).at(-1)!)}</span>
                    <strong className="block text-lg leading-snug group-hover:underline">{s.title}</strong>
                    {state(s) && <span className="block font-semibold text-bang">{state(s)}</span>}
                  </span>
                  <span className="nut nut-vien nut-tron shrink-0 group-hover:bg-cam"><Icon name="play" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
