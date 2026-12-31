import Link from "@/components/di.tsx";
import { episodes } from "@content/podcast/index.ts";
import { stories } from "@content/truyen/index.ts";
import { VIDEOS } from "@content/video.ts";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { clock } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { hasPosterFile, videoProgress } from "@/lib/video-store.ts";
import { progress as heard } from "../podcast/store.ts";
import { Radio } from "../podcast/radio.tsx";
import { Cover } from "../truyen/cover.tsx";
import { progress as read } from "../truyen/store.ts";

export const metadata = { title: "Kệ sách của tôi" };

type Thing = { href: string; kind: string; title: string; vi: string; note: string; picture: React.ReactNode; done: boolean; saved?: boolean };
const count = (json: string) => (JSON.parse(json) as number[]).length;

function Shelf({ list }: { list: Thing[] }) {
  return (
    <ul className="chia-the mt-5 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((t) => (
        <li key={t.href}>
          <Link prefetch={false} href={t.href} className="group block">
            {t.picture}
            <p className="mt-3 text-sm text-chu-phu">{t.kind}</p>
            <h3 lang="en" className="text-xl group-hover:underline">{t.title}</h3>
            <p className="leading-snug">{t.vi}</p>
            <p className="mt-1 flex items-center gap-1.5 font-semibold text-cam-chu">{t.done && <Icon name="check" className="size-5" />}{t.note}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function MyShelf() {
  const { user } = await requireLearner();
  const [r, h, v] = await Promise.all([read(user.id), heard(user.id), videoProgress.progress(user.id)]);
  const things: Thing[] = [
    ...r.flatMap((row): Thing[] => {
      const s = stories.find((x) => x.slug === row.slug);
      if (!s || (row.paragraph === null && !row.saved && !count(row.answers))) return [];
      const done = count(row.answers) >= s.questions.length;
      return [{ href: `/truyen/${s.slug}`, kind: `Truyện · ${s.level}`, title: s.en, vi: s.vi, done, saved: !!row.saved, picture: <span className="bia-sach block"><Cover slug={s.slug} /></span>, note: done ? "Đã đọc xong" : row.paragraph === null ? "Chưa đọc" : `Đọc tiếp đoạn ${row.paragraph + 1}` }];
    }),
    ...h.flatMap((row): Thing[] => {
      const e = episodes.find((x) => x.slug === row.slug);
      if (!e || (!row.seconds && !count(row.answers))) return [];
      const done = count(row.answers) >= e.questions.length;
      return [{ href: `/podcast/${e.slug}`, kind: `Podcast · ${e.level}`, title: e.title, vi: e.vi, done, picture: <span className="block overflow-hidden rounded-[18px] shadow-[0_6px_0_var(--color-mep)]"><Radio level={e.level} /></span>, note: done ? "Đã nghe xong" : `Nghe tiếp từ ${clock(row.seconds)}` }];
    }),
    ...v.flatMap((row): Thing[] => {
      const x = VIDEOS.find((y) => y.slug === row.slug);
      if (!x || (!row.seconds && !count(row.answers))) return [];
      const done = count(row.answers) >= x.questions.length;
      return [{ href: `/video/${x.slug}`, kind: `Video · ${x.level}`, title: x.englishTitle, vi: x.title, done, note: done ? "Đã xem xong" : `Xem tiếp từ ${clock(row.seconds)}`, picture: (
        <span className="relative block overflow-hidden rounded-[18px] bg-bang-nhat shadow-[0_6px_0_var(--color-mep)]">
          {hasPosterFile(x.slug) ? <img src={`/api/video/${x.slug}/poster`} alt="" loading="lazy" className="aspect-video w-full object-cover" /> : <span className="block aspect-video" />}
          <span className="nut-xem" aria-hidden><Icon name="play" /></span>
        </span>
      ) }];
    }),
  ];
  const open = things.filter((t) => !t.done && t.note !== "Chưa đọc"), saved = things.filter((t) => t.saved && !open.includes(t)), done = things.filter((t) => t.done && !t.saved);

  return (
    <div className="khung">
      <PageHead title="Kệ sách của tôi" art="c-doc" wall="troi" actions={<>
        <Link href="/truyen" className="nut nut-vien">Truyện</Link><Link href="/podcast" className="nut nut-vien">Podcast</Link><Link href="/video" className="nut nut-vien">Video</Link>
      </>}>Truyện, podcast và video bạn đã mở nằm ở đây. Bấm vào là tiếp đúng chỗ đang dở.</PageHead>
      {things.length === 0 && <div className="mt-10"><Empty title="Kệ còn trống" action={<Link href="/truyen" className="nut nut-chinh">Chọn truyện đầu tiên</Link>}>Mở một truyện, một tập podcast hoặc một video thì nó tự nằm lên kệ này.</Empty></div>}
      <div className="mt-12 space-y-12">
        {open.length > 0 && <Paper title="Đang dở" art="o-doc"><Shelf list={open} /></Paper>}
        {saved.length > 0 && <Paper title="Truyện đã lưu" art="o-truyen"><Shelf list={saved} /></Paper>}
        {done.length > 0 && <Paper title="Đã xong" art="o-cup"><Shelf list={done} /></Paper>}
      </div>
    </div>
  );
}
