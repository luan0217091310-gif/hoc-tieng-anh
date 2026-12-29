import Link from "next/link";
import { LEVELS, SKILLS, TOPICS } from "@content/types.ts";
import { StartLesson } from "@/components/start.tsx";
import { assumed, studyLevel } from "@/lib/engine.ts";
import { placeText, SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getFinished, getLessons, getLessonStatus, isLevel, isSkill } from "@/lib/study.ts";

export const metadata = { title: "Tự chọn bài" };

export default async function Library({ searchParams }: PageProps<"/tu-chon">) {
  const { user } = await requireLearner();
  const query = await searchParams;
  const skill = isSkill(query.kynang) ? query.kynang : undefined;
  const topic = TOPICS.find((t) => t === query.chude);
  const level = isLevel(query.muc) ? query.muc : query.muc === "tatca" ? "tatca" : undefined;

  const [lessons, status, abilities, finished] = await Promise.all([getLessons(), getLessonStatus(user.id), getAbilities(user.id), getFinished(user.id)]);
  const fits = Object.fromEntries(SKILLS.map((s) => [s, studyLevel(assumed(abilities, s), s, finished).level]));
  const shown = lessons.filter((l) => (!skill || l.skill === skill) && (!topic || l.topic === topic) && (level === "tatca" || l.level === (level ?? fits[l.skill])));

  const link = (change: Record<string, string | undefined>) => {
    const next = { kynang: skill, chude: topic, muc: level, ...change };
    const params = new URLSearchParams(Object.entries(next).filter((e): e is [string, string] => !!e[1]));
    return `/tu-chon${params.size ? `?${params}` : ""}`;
  };

  return (
    <div className="khung pt-8">
      <h1 className="text-3xl">Tự chọn bài</h1>
      <div className="mt-6 space-y-4">
        <Filter label="Kỹ năng" options={[["Tất cả", link({ kynang: undefined }), !skill], ...SKILLS.map((s) => [SKILL_NAME[s], link({ kynang: s }), skill === s] as Choice)]} />
        <Filter label="Trình độ" options={[["Vừa sức", link({ muc: undefined }), !level], ...LEVELS.map((l) => [l, link({ muc: l }), level === l] as Choice), ["Tất cả", link({ muc: "tatca" }), level === "tatca"]]} />
        <Filter label="Chủ đề" options={[["Tất cả", link({ chude: undefined }), !topic], ...TOPICS.map((t) => [TOPIC_NAME[t], link({ chude: t }), topic === t] as Choice)]} />
      </div>

      {shown.length === 0 ? (
        <p className="mt-10 text-lg">
          Chưa có bài nào hợp cả ba lựa chọn này. <Link className="noi" href={link({ muc: "tatca" })}>Xem mọi trình độ</Link> hoặc <Link className="noi" href="/tu-chon">bỏ hết bộ lọc</Link>.
        </p>
      ) : (
        SKILLS.filter((s) => shown.some((l) => l.skill === s)).map((s) => (
          <section key={s} className="mt-10">
            <h2 className="text-xl">{SKILL_NAME[s]}</h2>
            <ul className="danh-sach mt-1">
              {shown.filter((l) => l.skill === s).map((l) => {
                const st = status.get(l.id);
                const state = st?.open ? `Đang dở ở ${placeText(st.open)}` : st?.best != null ? `Đã học, đúng ${Math.round(st.best * 100)}%` : "Chưa học";
                return (
                  <li key={l.id} className="flex items-center gap-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug">{l.title}</p>
                      <p className="text-chu-phu">{l.level}, {TOPIC_NAME[l.topic].toLowerCase()}. {state}</p>
                    </div>
                    <StartLesson id={l.id} className="nut nut-vien" label={`${st?.open ? "Làm tiếp" : "Học"}: ${l.title}`}>{st?.open ? "Làm tiếp" : st?.best != null ? "Học lại" : "Học"}</StartLesson>
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

type Choice = [name: string, href: string, on: boolean];

function Filter({ label, options }: { label: string; options: Choice[] }) {
  return (
    <div className="grid gap-x-4 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
      <span className="font-semibold">{label}</span>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {options.map(([name, href, on]) => (
          <Link key={name} href={href} scroll={false} aria-current={on ? "true" : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-o border border-vien bg-mat px-4 hover:bg-bang-nhat aria-[current=true]:border-bang aria-[current=true]:bg-bang aria-[current=true]:font-semibold aria-[current=true]:text-white">
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
