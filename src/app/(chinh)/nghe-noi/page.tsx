import Link from "@/components/di.tsx";
import { practiceSets } from "@content/nghe-noi/index.ts";
import { LEVELS, type Level } from "@content/types.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { assumed, studyLevel } from "@/lib/engine.ts";
import { TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getPlaces, type Mode, type Place } from "@/lib/practice.ts";
import { getAbilities, getFinished, isLevel } from "@/lib/study.ts";
import { Art, PageHead } from "@/components/tranh.tsx";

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
    <div className="khung">
      <PageHead title={<>Chép chính&nbsp;tả và nói&nbsp;theo</>} art="c-nghe" wall="xanh">Mỗi bộ sáu câu, dùng được hai cách. Nên chép trước cho quen tai, rồi nói theo chính những câu đó.</PageHead>
      <div className="mt-6">
        <Filter label="Trình độ" options={LEVELS.map((l): FilterChoice => [l === fit ? `${l}, vừa sức` : l, `/nghe-noi?muc=${l}`, l === level])} />
      </div>
      <ul className="chia-the mt-8 grid gap-6 md:grid-cols-2">
        {sets.map((s) => {
          const place = (mode: Mode) => places.get(`${s.id}/${mode}`);
          const states = [stateOf("Chép", place("chep"), s.lines.length), stateOf("Nói theo", place("noi"), s.lines.length)].filter(Boolean);
          return (
            <li key={s.id} className="giay flex flex-col gap-4 px-5 py-5 sm:px-6">
              <div className="flex-1">
                <h2 className="text-xl leading-snug">{s.title}</h2>
                <p className="mt-1 text-chu-phu">{TOPIC_NAME[s.topic]}. {states.length ? `${states.join(". ")}.` : "Chưa làm."}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link href={`/nghe-noi/${s.id}/chep`} className="nut nut-vien justify-start! gap-3 px-3!" aria-label={`Chép chính tả: ${s.title}`}><Art name="o-viet" className="h-9 w-10 object-contain" />Chép {verb(place("chep"), s.lines.length)}</Link>
                {/* Tải lại cả trang để trình duyệt cho bộ chấm giọng chạy nhiều luồng, xem next.config.ts. */}
                <a href={`/nghe-noi/${s.id}/noi`} className="nut nut-vien justify-start! gap-3 px-3!" aria-label={`Nói theo: ${s.title}`}><Art name="o-noi" className="h-9 w-10 object-contain" />Nói {verb(place("noi"), s.lines.length) || "theo"}</a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
