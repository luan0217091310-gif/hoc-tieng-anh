import Link from "@/components/di.tsx";
import { stories } from "@content/truyen/index.ts";
import { levels } from "@content/truyen/types.ts";
import { requireLearner } from "@/lib/page.ts";
import { progress } from "./store.ts";
import { Cover } from "./cover.tsx";
import { Save } from "./save.tsx";
import { Empty, PageHead } from "@/components/tranh.tsx";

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
  return (
    <div className="khung">
      <PageHead title="Truyện tiếng Anh" art="c-truyen" wall="troi" actions={
        <nav aria-label="Kệ truyện" className="flex gap-2">
          <Link className="chip" aria-current={!saved ? "page" : undefined} href={`/truyen?${params}`}>Tất cả</Link>
          <Link className="chip" aria-current={saved ? "page" : undefined} href={`/truyen?${params}&luu=1`}>Đã lưu</Link>
        </nav>}>Đọc hoặc nghe từng đoạn, chạm vào từ để tra, đọc xong có vài câu hỏi.</PageHead>
      <form action="/truyen" key={params.toString()} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] giay items-end gap-3 p-5 mt-6 md:grid-cols-[minmax(0,2fr)_8rem_minmax(0,1.4fr)_auto]">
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
        <button className="nut nut-vien col-span-2 md:col-span-1">Tìm truyện</button>
      </form>
      {!shown.length && <div className="mt-8"><Empty title={saved && !rows.some(r => r.saved) ? "Bạn chưa lưu truyện nào" : "Chưa có truyện khớp với lựa chọn này"} action={<Link href="/truyen" className="nut nut-chinh">Xem tất cả truyện</Link>}>{saved && !rows.some(r => r.saved) ? "Bấm Lưu bên dưới bìa để đọc sau." : null}</Empty></div>}
      <ul className="chia-the mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(s => {
          const row = state.get(s.slug);
          // Ước tính theo tốc độ đọc chậm 90 từ/phút, làm tròn lên.
          const minutes = Math.ceil(s.paras.reduce((n,[en]) => n + en.split(/\s+/).length, 0) / 90);
          return <li key={s.slug} className="flex flex-col">
            <Link href={`/truyen/${s.slug}`} className="group">
              <span className="bia-sach block"><Cover slug={s.slug}/></span>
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
  );
}
