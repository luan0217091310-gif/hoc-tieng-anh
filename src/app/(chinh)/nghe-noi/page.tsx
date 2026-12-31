import Link from "@/components/di.tsx";
import { practiceSets } from "@content/nghe-noi/index.ts";
import { LEVELS, type Level } from "@content/types.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { assumed, studyLevel } from "@/lib/engine.ts";
import { TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getPlaces, type Mode, type Place } from "@/lib/practice.ts";
import { getAbilities, getFinished, isLevel } from "@/lib/study.ts";

export const metadata = { title: "Chép chính tả và nói theo" };

const stateOf = (name: string, place: Place | undefined, total: number) =>
  !place?.position ? null : place.position >= total ? `${name}: đã xong` : `${name}: đang ở câu ${place.position + 1}`;

export default async function Practice({ searchParams }: PageProps<"/nghe-noi">) {
  const { user } = await requireLearner();
  const { muc } = await searchParams;
  const [abilities, finished, places] = await Promise.all([getAbilities(user.id), getFinished(user.id), getPlaces(user.id)]);
  const fit = studyLevel(assumed(abilities, "nghe"), "nghe", finished).level;
  const level: Level = isLevel(muc) ? muc : fit;
  const sets = practiceSets.filter((s) => s.level === level);
  const verb = (place: Place | undefined, total: number) => (place?.position && place.position < total ? "tiếp" : "");

  return (
    <div className="khung pt-8">
      <h1 className="text-3xl">Chép chính&nbsp;tả và nói&nbsp;theo</h1>
      <p className="mt-2 max-w-2xl">Mỗi bộ sáu câu, dùng được hai cách. Nên chép trước cho quen tai, rồi nói theo chính những câu đó.</p>
      <div className="mt-6">
        <Filter label="Trình độ" options={LEVELS.map((l): FilterChoice => [l === fit ? `${l}, vừa sức` : l, `/nghe-noi?muc=${l}`, l === level])} />
      </div>
      <ul className="danh-sach mt-6">
        {sets.map((s) => {
          const place = (mode: Mode) => places.get(`${s.id}/${mode}`);
          const states = [stateOf("Chép", place("chep"), s.lines.length), stateOf("Nói theo", place("noi"), s.lines.length)].filter(Boolean);
          return (
            <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
              <div className="min-w-0 flex-1 basis-60">
                <h2 className="text-base leading-snug">{s.title}</h2>
                <p className="text-chu-phu">{TOPIC_NAME[s.topic]}. {states.length ? `${states.join(". ")}.` : "Chưa làm."}</p>
              </div>
              <div className="flex gap-3">
                <Link href={`/nghe-noi/${s.id}/chep`} className="nut nut-vien" aria-label={`Chép chính tả: ${s.title}`}>Chép {verb(place("chep"), s.lines.length)}</Link>
                {/* Tải lại cả trang để trình duyệt cho bộ chấm giọng chạy nhiều luồng, xem next.config.ts. */}
                <a href={`/nghe-noi/${s.id}/noi`} className="nut nut-vien" aria-label={`Nói theo: ${s.title}`}>Nói {verb(place("noi"), s.lines.length) || "theo"}</a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
