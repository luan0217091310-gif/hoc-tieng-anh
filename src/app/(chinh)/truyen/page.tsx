import Link from "@/components/di.tsx";
import { stories } from "@content/truyen/index.ts";
import { levels } from "@content/truyen/types.ts";
import { requireLearner } from "@/lib/page.ts";
import { progress } from "./store.ts";
import { Cover } from "./cover.tsx";
import { Save } from "./save.tsx";

export const metadata = { title: "Truyện theo trình độ" };
const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
const collections = [...new Set(stories.map(s => s.collection))];

export default async function Library({ searchParams }: PageProps<"/truyen">) {
  const { user } = await requireLearner();
  const rows = await progress(user.id);
  const state = new Map(rows.map(r => [r.slug, r]));
  const query = await searchParams;
  const level = levels.find(l => l === query.muc);
  const collection = collections.find(c => c === query.bo);
  const term = typeof query.tim === "string" ? query.tim.trim() : "";
  const saved = query.luu === "1";
  const params = new URLSearchParams({ muc: level ?? "", bo: collection ?? "", tim: term });
  const shown = stories.filter(s => (!level || level === s.level) && (!collection || collection === s.collection)
    && (!saved || state.get(s.slug)?.saved) && plain([s.en,s.vi,s.origin].join(" ")).includes(plain(term)));
  return <>
    <header className="tren-bang bg-bang text-white">
      <div className="khung flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-7 pt-5">
        <h1 className="text-3xl sm:text-4xl">Truyện tiếng Anh</h1>
        <nav aria-label="Kệ truyện" className="flex gap-6">
          <Link className="flex min-h-11 items-center underline-offset-8 aria-[current]:font-bold aria-[current]:text-phan aria-[current]:underline" aria-current={!saved ? "page" : undefined} href={`/truyen?${params}`}>Tất cả</Link>
          <Link className="flex min-h-11 items-center underline-offset-8 aria-[current]:font-bold aria-[current]:text-phan aria-[current]:underline" aria-current={saved ? "page" : undefined} href={`/truyen?${params}&luu=1`}>Đã lưu</Link>
        </nav>
      </div>
    </header>
    <div className="khung">
      <form action="/truyen" key={params.toString()} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-end gap-3 border-b border-ke py-6 md:grid-cols-[minmax(0,2fr)_8rem_minmax(0,1.4fr)_auto]">
        {saved && <input type="hidden" name="luu" value="1"/>}
        <label className="col-span-2 grid gap-1 font-semibold md:col-span-1">Tên truyện
          <input className="font-normal" name="tim" defaultValue={term} placeholder="Tên Anh hoặc Việt" />
        </label>
        <label className="grid gap-1 font-semibold">Trình độ
          <select className="font-normal" name="muc" defaultValue={level}><option value="">Tất cả</option>{levels.map(l => <option key={l}>{l}</option>)}</select>
        </label>
        <label className="grid gap-1 font-semibold">Bộ truyện
          <select className="font-normal" name="bo" defaultValue={collection}><option value="">Tất cả</option>{collections.map(c => <option key={c}>{c}</option>)}</select>
        </label>
        <button className="nut nut-chinh col-span-2 md:col-span-1">Tìm truyện</button>
      </form>
      {!shown.length && <section className="pt-8">
        <p>{saved && !rows.some(r => r.saved) ? "Bạn chưa lưu truyện nào. Bấm Lưu bên dưới bìa để đọc sau." : "Chưa có truyện khớp với lựa chọn này."}</p>
        <Link href="/truyen" className="noi inline-flex min-h-11 items-center">Xem tất cả truyện</Link>
      </section>}
      <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(s => {
          const row = state.get(s.slug);
          // Ước tính theo tốc độ đọc chậm 90 từ/phút, làm tròn lên.
          const minutes = Math.ceil(s.paras.reduce((n,[en]) => n + en.split(/\s+/).length, 0) / 90);
          return <li key={s.slug} className="flex flex-col">
            <Link href={`/truyen/${s.slug}`} className="group">
              <Cover slug={s.slug}/>
              <p className="mt-3 flex justify-between gap-2 text-sm text-chu-phu"><strong className="text-bang">{s.level}</strong>{s.collection}</p>
              <h2 lang="en" className="mt-1 text-2xl group-hover:underline">{s.en}</h2>
              <p className="mt-1">{s.vi}</p>
            </Link>
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <span className="text-sm text-chu-phu">Khoảng {minutes} phút đọc
                {row?.paragraph != null && <strong className="block text-bang">Đọc tiếp đoạn {row.paragraph + 1}</strong>}
              </span>
              <Save slug={s.slug} saved={!!row?.saved} title={s.vi} />
            </div>
          </li>;
        })}
      </ul>
    </div>
  </>;
}
