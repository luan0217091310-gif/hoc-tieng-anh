import Link from "next/link";
import { VIDEOS, type VideoLevel } from "@content/video.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { requireLearner } from "@/lib/page.ts";
import { hasPosterFile, hasVideoFile } from "@/lib/video-store.ts";

export const metadata = { title: "Học qua video phụ đề Anh–Việt" };

const LEVELS: VideoLevel[] = ["A2", "B1", "B2"];

function fmtDur(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default async function VideoListPage({ searchParams }: { searchParams: Promise<{ muc?: string }> }) {
  await requireLearner();
  const { muc } = await searchParams;
  const level = LEVELS.find((l) => l === muc);
  const shown = level ? VIDEOS.filter((v) => v.level === level) : VIDEOS;

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-3xl">Học qua video phụ đề Anh–Việt</h1>
        <Link href="/tu-chon" className="noi inline-flex min-h-11 items-center">Tự chọn bài</Link>
      </div>
      <p className="mt-2 max-w-2xl text-chu-phu">
        Video ngắn từ VOA Learning English thuộc phạm vi công cộng. Bạn có thể bật tắt riêng phụ đề Anh và Việt, tự dừng sau mỗi câu, lặp lại từng câu và chạm từ để tra nghĩa ngay khi xem.
      </p>

      <div className="mt-6">
        <Filter
          label="Trình độ"
          options={[
            ["Tất cả", "/video", !level],
            ...LEVELS.map((l): FilterChoice => [l, `/video?muc=${l}`, level === l]),
          ]}
        />
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {shown.map((v) => {
          const ready = hasVideoFile(v.slug);
          const poster = hasPosterFile(v.slug);
          return (
            <li key={v.slug} className="flex flex-col overflow-hidden rounded-khoi border border-ke bg-mat">
              <Link href={`/video/${v.slug}`} className="block bg-bang-nhat">
                {poster ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/api/video/${v.slug}/poster`}
                    alt={`Ảnh bìa video: ${v.title}`}
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video items-end justify-between p-5">
                    <span className="rounded-o bg-mat px-2.5 py-1 text-sm font-semibold">{v.series}</span>
                    <span className="rounded-o bg-bang px-2.5 py-1 text-sm font-semibold text-white tabular-nums">
                      {fmtDur(v.durationSec)}
                    </span>
                  </div>
                )}
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-semibold text-bang tabular-nums">
                  {v.level} · {v.series} · {fmtDur(v.durationSec)} · {v.cues.length} câu
                </p>
                <h2 className="mt-1 text-xl">
                  <Link href={`/video/${v.slug}`} className="hover:underline">{v.title}</Link>
                </h2>
                <p className="mt-2 flex-1 text-chu-phu">{v.summary}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ke pt-3">
                  <span className="text-xs text-chu-phu">
                    {v.source} · {ready ? "Sẵn video trên máy" : "Chế độ phụ đề + giọng đọc"}
                  </span>
                  <Link href={`/video/${v.slug}`} className="nut nut-chinh">
                    Xem và học
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-10 text-sm text-chu-phu">
        Nguồn video: <a href="https://learningenglish.voanews.com" target="_blank" rel="noreferrer" className="noi">VOA Learning English (Voice of America)</a> — phạm vi công cộng (Public Domain, 17 U.S.C. § 105).
      </p>
    </div>
  );
}
