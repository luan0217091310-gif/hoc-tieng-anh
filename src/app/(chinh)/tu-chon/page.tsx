import Link from "@/components/di.tsx";
import { LEVELS, SKILLS, TOPICS, type Skill } from "@content/types.ts";
import { Filter, type FilterChoice as Choice } from "@/components/filter.tsx";
import { assumed, studyLevel } from "@/lib/engine.ts";
import { SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getAbilities, getFinished, getLessons, getLessonStatus, isLevel, isSkill } from "@/lib/study.ts";
import { LessonRow } from "@/components/bai.tsx";
import { Empty, PageHead, Paper, type Wall } from "@/components/tranh.tsx";
import type { Tranh } from "@/lib/tranh.ts";

export const metadata = { title: "Tự chọn bài" };

const LOOK: Record<Skill, [capy: Tranh, thing: Tranh, wall: Wall]> = { nghe: ["c-nghe", "o-nghe", "xanh"], noi: ["c-noi", "o-noi", "hong"], doc: ["c-doc", "o-doc", "vang"], viet: ["c-viet", "o-viet", "cam"], tu: ["c-ngu-phap", "o-tu", "troi"] };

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
    <div className="khung">
      <PageHead title="Tự chọn bài" art={skill ? LOOK[skill][0] : "c-cap"} wall={skill ? LOOK[skill][2] : "xanh"} actions={<>
        <Link href="/video" className="noi inline-flex min-h-11 items-center">Video phụ đề</Link>
        <Link href="/ngu-phap" className="noi inline-flex min-h-11 items-center">Ngữ pháp</Link>
      </>}>
        Bài theo từng phần của đề thi nằm ở <Link href="/toeic" className="noi">trang TOEIC</Link>. Bộ từ có hình ở <Link href="/tu-vung" className="noi">trang Từ vựng</Link>. Luyện tai và luyện giọng theo từng câu ở <Link href="/nghe-noi" className="noi">Chép chính tả và nói theo</Link>.
      </PageHead>
      <div className="mt-6 space-y-4">
        <Filter label="Kỹ năng" options={[["Tất cả", link({ kynang: undefined }), !skill], ...SKILLS.map((s) => [SKILL_NAME[s], link({ kynang: s }), skill === s] as Choice)]} />
        <Filter compact label="Trình độ" options={[["Vừa sức", link({ muc: undefined }), !level], ...LEVELS.map((l) => [l, link({ muc: l }), level === l] as Choice), ["Tất cả", link({ muc: "tatca" }), level === "tatca"]]} />
        <Filter label="Chủ đề" options={[["Tất cả", link({ chude: undefined }), !topic], ...TOPICS.map((t) => [TOPIC_NAME[t], link({ chude: t }), topic === t] as Choice)]} />
      </div>

      {shown.length === 0 ? (
        <div className="mt-8">
          <Empty title="Chưa có bài nào hợp với các lựa chọn này" action={<>
            <Link className="nut nut-chinh" href="/tu-chon">Bỏ bộ lọc</Link>
            {level !== "tatca" && <Link className="noi inline-flex min-h-11 items-center" href={link({ muc: "tatca" })}>Xem mọi trình độ</Link>}
          </>} />
        </div>
      ) : (
        <div className="mt-12 space-y-12">
          {SKILLS.filter((s) => shown.some((l) => l.skill === s)).map((s) => (
            <Paper key={s} title={SKILL_NAME[s]} art={LOOK[s][1]}>
              <ul className="hai-cot mt-3">{shown.filter((l) => l.skill === s).map((l) => <LessonRow key={l.id} id={l.id} title={l.title} about={`${l.level}, ${TOPIC_NAME[l.topic].toLowerCase()}. `} st={status.get(l.id)} />)}</ul>
            </Paper>
          ))}
        </div>
      )}
    </div>
  );
}
