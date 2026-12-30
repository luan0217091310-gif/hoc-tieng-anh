import Link from "next/link";
import { LEVELS } from "@content/types.ts";
import { Submit } from "@/components/submit.tsx";
import { addDeckAction } from "@/lib/actions.ts";
import { assumed, reached } from "@/lib/engine.ts";
import { TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities } from "@/lib/study.ts";
import { getDecks, type DeckView } from "@/lib/vocab.ts";

export const metadata = { title: "Bộ từ theo chủ đề" };

export default async function Decks() {
  const { user, profile } = await requireLearner();
  const [decks, abilities] = await Promise.all([getDecks(user.id), getAbilities(user.id)]);
  // Mức đang học đứng đầu, rồi tới chủ đề người học thích.
  const now = reached(assumed(abilities, "tu"));
  const fit = now === null ? "A2" : now === "A2" ? "B1" : "B2";
  const liked = (d: DeckView) => (profile.topics.includes(d.topic) ? 0 : 1);

  return (
    <div className="khung max-w-3xl! pt-8">
      <Link href="/on-lai" className="noi inline-flex min-h-11 items-center">Về Ôn lại</Link>
      <h1 className="text-3xl">Bộ từ theo chủ đề</h1>
      <p className="mt-2">Mỗi bộ mười từ, có câu ví dụ. Lấy một bộ là các từ vào lượt ôn hôm nay.</p>
      {[fit, ...LEVELS.filter((l) => l !== fit)].filter(l => decks.some(d => d.level === l)).map((level) => (
        <section key={level} className="mt-10">
          <h2 className="text-xl">{level}{level === fit && <span className="font-normal text-chu-phu"> (vừa sức bạn)</span>}</h2>
          <ul className="danh-sach mt-1">
            {decks.filter((d) => d.level === level).sort((a, b) => liked(a) - liked(b)).map((d) => (
              <li key={d.id} className="py-4">
                <div className="flex items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{TOPIC_NAME[d.topic]}</p>
                    <p className="text-chu-phu">{d.saved === 0 ? <span lang="en">{d.words.slice(0, 4).map((w) => w.word).join(", ")}…</span> : d.learned === d.words.length ? "Đã thuộc cả bộ" : `Đã lấy ${d.saved} từ, thuộc ${d.learned}`}</p>
                  </div>
                  {d.saved < d.words.length && (
                    <form action={addDeckAction}><input type="hidden" name="deck" value={d.id} /><Submit className="nut nut-vien" waiting="Đang lấy…" aria-label={`Lấy bộ từ ${TOPIC_NAME[d.topic]} ${d.level}`}>Lấy {d.words.length - d.saved} từ</Submit></form>
                  )}
                </div>
                <details>
                  <summary className="noi inline-flex min-h-11 items-center text-sm">Xem cả bộ</summary>
                  <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">{d.words.map((w) => <li key={w.word}><span lang="en" className="font-semibold">{w.word}</span>: {w.meaning}</li>)}</ul>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
