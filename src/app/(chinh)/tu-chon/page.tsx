import Link from "@/components/di.tsx";
import { LEVELS, SKILLS, TOPICS } from "@content/types.ts";
import { Filter, type FilterChoice as Choice } from "@/components/filter.tsx";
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

  const [all, status, abilities, finished] = await Promise.all([getLessons(), getLessonStatus(user.id), getAbilities(user.id), getFinished(user.id)]);
  // Bài luyện theo từng phần TOEIC nằm ở trang TOEIC.
  const lessons = all.filter((l) => !l.part);
  const fits = Object.fromEntries(SKILLS.map((s) => [s, studyLevel(assumed(abilities, s), s, finished).level]));
  const shown = lessons.filter((l) => (!skill || l.skill === skill) && (!topic || l.topic === topic) && (level === "tatca" || l.level === (level ?? fits[l.skill])));

  const link = (change: Record<string, string | undefined>) => {
    const next = { kynang: skill, chude: topic, muc: level, ...change };
    const params = new URLSearchParams(Object.entries(next).filter((e): e is [string, string] => !!e[1]));
    return `/tu-chon${params.size ? `?${params}` : ""}`;
  };

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h1 className="text-3xl">Tự chọn bài</h1>
        <div className="flex flex-wrap gap-x-4">
          <Link href="/video" className="noi inline-flex min-h-11 items-center">Video phụ đề</Link>
          <Link href="/ngu-phap" className="noi inline-flex min-h-11 items-center">Ngữ pháp</Link>
        </div>
      </div>
      <p className="mt-2 text-chu-phu">Bài theo từng phần của đề thi nằm ở <Link href="/toeic" className="noi">trang TOEIC</Link>. Bộ từ có hình ở <Link href="/tu-vung" className="noi">trang Từ vựng</Link>. Luyện tai và luyện giọng theo từng câu ở <Link href="/nghe-noi" className="noi">Chép chính tả và nói theo</Link>.</p>
      <div className="mt-6 space-y-4">
        <Filter label="Kỹ năng" options={[["Tất cả", link({ kynang: undefined }), !skill], ...SKILLS.map((s) => [SKILL_NAME[s], link({ kynang: s }), skill === s] as Choice)]} />
        <Filter compact label="Trình độ" options={[["Vừa sức", link({ muc: undefined }), !level], ...LEVELS.map((l) => [l, link({ muc: l }), level === l] as Choice), ["Tất cả", link({ muc: "tatca" }), level === "tatca"]]} />
        <Filter label="Chủ đề" options={[["Tất cả", link({ chude: undefined }), !topic], ...TOPICS.map((t) => [TOPIC_NAME[t], link({ chude: t }), topic === t] as Choice)]} />
      </div>

      {shown.length === 0 ? (
        <div className="mt-6">
          <p>Chưa có bài nào hợp với các lựa chọn này.</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <Link className="nut nut-chinh" href="/tu-chon">Bỏ bộ lọc</Link>
            {level !== "tatca" && <Link className="noi inline-flex min-h-11 items-center" href={link({ muc: "tatca" })}>Xem mọi trình độ</Link>}
          </div>
        </div>
      ) : (
        SKILLS.filter((s) => shown.some((l) => l.skill === s)).map((s) => (
          <section key={s} className="mt-10">
            <h2 className="text-xl">{SKILL_NAME[s]}</h2>
            <ul className="danh-sach mt-1">
              {shown.filter((l) => l.skill === s).map((l) => {
                const st = status.get(l.id);
                const state = st?.open ? `Đang dở ở ${placeText(st.open)}` : st?.best != null ? `Đã học, đúng ${Math.round(st.best * 100)}%` : st?.done ? "Đã làm" : "Chưa học";
                return (
                  <li key={l.id} className="flex items-center gap-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug">{l.title}</p>
                      <p className="text-chu-phu">{l.level}, {TOPIC_NAME[l.topic].toLowerCase()}. {state}</p>
                    </div>
                    <StartLesson id={l.id} className="nut nut-vien" label={`${st?.open ? "Làm tiếp" : "Học"}: ${l.title}`}>{st?.open ? "Làm tiếp" : st?.done ? "Học lại" : "Học"}</StartLesson>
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
