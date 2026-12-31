import Link from "@/components/di.tsx";
import { VIDEOS } from "@content/video.ts";
import { VIDEO_GROUPS, VIDEO_LEVELS, VIDEO_SOURCE, VIDEO_SOURCE_URL } from "@content/video/kieu.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { clock } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { hasPosterFile, videoProgress } from "@/lib/video-store.ts";
import { Empty, PageHead } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";

export const metadata = { title: "Học qua video phụ đề Anh–Việt" };

export default async function VideoListPage({ searchParams }: PageProps<"/video">) {
  const { user } = await requireLearner();
  const query = await searchParams;
  const level = VIDEO_LEVELS.find((l) => l === query.muc);
  const group = VIDEO_GROUPS.find((g) => g.id === query.nhom);
  const rows = new Map((await videoProgress.progress(user.id)).map((r) => [r.slug, r]));
  const shown = VIDEOS.filter((v) => (!level || v.level === level) && (!group || v.group === group.id));
  const href = (muc?: string, nhom?: string) => `/video?${new URLSearchParams({ ...(nhom && { nhom }), ...(muc && { muc }) })}`.replace(/\?$/, "");
  const levels = VIDEO_LEVELS.filter((l) => VIDEOS.some((v) => v.level === l));

  return (
    <div className="khung">
      <PageHead title="Học qua video phụ đề Anh–Việt" art="c-video" wall="hong">
        {VIDEOS.length} video ngắn của VOA Learning English. Tự dừng sau mỗi câu, lặp lại câu khó, chạm vào từ để tra nghĩa, xem xong có vài câu hỏi.
      </PageHead>

      <div className="mt-6 space-y-3">
        <Filter label="Chủ đề" options={[["Tất cả", href(level), !group], ...VIDEO_GROUPS.map((g): FilterChoice => [g.name, href(level, g.id), g === group])]} />
        <Filter label="Trình độ" options={[["Tất cả", href(undefined, group?.id), !level], ...levels.map((l): FilterChoice => [l, href(l, group?.id), l === level])]} />
      </div>

      {!shown.length && <div className="mt-8"><Empty title={`Chưa có video ${level} trong nhóm này`} action={<Link className="nut nut-chinh" href="/video">Xem tất cả video</Link>} /></div>}

      {VIDEO_GROUPS.map((g) => {
        const list = shown.filter((v) => v.group === g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} aria-labelledby={g.id} className="mt-10">
            <h2 id={g.id} className="text-2xl">{g.name}</h2>
            <p className="mt-1 max-w-2xl text-chu-phu">{g.what}</p>
            <ul className="chia-the mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((v) => {
                const row = rows.get(v.slug);
                return (
                  <li key={v.slug}>
                    <Link prefetch={false} href={`/video/${v.slug}`} className="group flex h-full flex-col overflow-hidden giay the-nhac">
                      <span className="relative block bg-bang-nhat">
                        {hasPosterFile(v.slug)
                          // eslint-disable-next-line @next/next/no-img-element
                          ? <img src={`/api/video/${v.slug}/poster`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                          : <span lang="en" className="flex aspect-video items-center justify-center p-5 text-center text-xl">{v.englishTitle}</span>}
                        <span className="nut-xem" aria-hidden><Icon name="play" /></span>
                        <span className="absolute right-2 bottom-2 rounded-[10px] bg-[#23150b] px-2.5 py-0.5 text-sm font-semibold text-white tabular-nums">{clock(v.durationSec)}</span>
                      </span>
                      <span className="flex flex-1 flex-col p-4">
                        <span className="text-sm text-chu-phu"><strong className="text-bang">{v.level}</strong> · {v.cues.length} câu</span>
                        <h3 className="mt-1 text-lg leading-snug group-hover:underline">{v.title}</h3>
                        <span className="mt-1 leading-snug text-chu-phu">{v.summary}</span>
                        {!!row?.seconds && <span className="mt-2 font-semibold text-bang tabular-nums">Xem tiếp từ {clock(row.seconds)}</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <p className="mt-10 text-sm text-chu-phu">
        Nguồn video: <a href={VIDEO_SOURCE_URL} target="_blank" rel="noreferrer" className="noi">{VIDEO_SOURCE}</a>, phạm vi công cộng. Phụ đề do máy nghe chép lại, CapyUp soát và dịch.
      </p>
    </div>
  );
}
