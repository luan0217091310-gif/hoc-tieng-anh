import Link from "@/components/di.tsx";
import { episodes } from "@content/podcast/index.ts";
import { levels, shows, showIndex } from "@content/podcast/types.ts";
import { clock } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { Icon } from "@/components/ui.tsx";
import { Radio } from "./radio.tsx";
import { progress, timing } from "./store.ts";
import { Empty, PageHead } from "@/components/tranh.tsx";

export const metadata = { title: "Podcast tiếng Anh" };
const topics = [...new Set(episodes.map(e => e.topic))];

export default async function Library({ searchParams }: PageProps<"/podcast">) {
  const { user } = await requireLearner();
  const rows = await progress(user.id);
  const query = await searchParams;
  const level = levels.find(l => l === query.muc);
  const topic = topics.find(t => t === query.chuDe);
  const show = shows.find(s => s === query.kenh);
  const filtered = episodes.filter(e => (!level || level === e.level) && (!topic || topic === e.topic)
    && (!show || shows[showIndex(e.level)] === show));
  return (
    <div className="khung">
      <PageHead title="Podcast tiếng Anh" art="c-podcast" wall="cam">Chọn một cuộc trò chuyện ngắn. Bạn có thể mở lời thoại để đọc theo và tra từ.</PageHead>
      <form action="/podcast" className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] giay items-end gap-3 p-5 mt-6 md:grid-cols-[minmax(0,2fr)_7rem_minmax(0,1.5fr)_auto]">
        <label className="col-span-2 grid gap-1 font-semibold md:col-span-1">Chương trình
          <select className="font-normal" name="kenh" defaultValue={show}><option value="">Tất cả</option>{shows.map(s => <option key={s}>{s}</option>)}</select>
        </label>
        <label className="grid gap-1 font-semibold">Trình độ
          <select className="font-normal" name="muc" defaultValue={level}><option value="">Tất cả</option>{levels.map(l => <option key={l}>{l}</option>)}</select>
        </label>
        <label className="grid gap-1 font-semibold">Chủ đề
          <select className="font-normal" name="chuDe" defaultValue={topic}><option value="">Tất cả</option>{topics.map(t => <option key={t}>{t}</option>)}</select>
        </label>
        <button className="nut nut-vien col-span-2 md:col-span-1">Lọc tập</button>
      </form>
      {!filtered.length && <div className="mt-8"><Empty title="Chưa có tập phù hợp" action={<Link className="nut nut-chinh" href="/podcast">Xem tất cả</Link>} /></div>}
      {shows.map((title, i) => {
        const list = filtered.filter(e => showIndex(e.level) === i);
        if (!list.length) return null;
        return <section key={title} className="giay to-giay mt-8 grid gap-3 sm:grid-cols-[28%_1fr] sm:gap-9">
          <div>
            <div className="flex items-center gap-4 sm:block">
              <div className="w-24 shrink-0 sm:w-full"><Radio level={list[0].level}/></div>
              <h2 className="text-2xl sm:mt-3">{title}</h2>
            </div>
          </div>
          <ul className="danh-sach">{list.map(e => {
            const at = rows.find(r => r.slug === e.slug)?.seconds;
            return <li key={e.slug}>
              <Link className="group flex items-center justify-between gap-3 py-4" href={`/podcast/${e.slug}`}>
                <div>
                  <p className="text-sm text-chu-phu"><strong className="text-bang">{e.level}</strong> · {e.topic} · {clock(timing(e).at(-1)!)}</p>
                  <h3 lang="en" className="mt-1 text-xl group-hover:underline sm:text-2xl">{e.title}</h3>
                  <p>{e.vi}</p>
                  {!!at && <p className="mt-1 font-semibold text-bang">Nghe tiếp từ {clock(at)}</p>}
                </div>
                <span className="nut nut-vien nut-tron shrink-0 group-hover:bg-cam"><Icon name="play"/></span>
              </Link>
            </li>;
          })}</ul>
        </section>;
      })}
      <p className="mt-4 text-sm text-chu-phu">Các tập sử dụng giọng máy Kokoro.</p>
    </div>
  );
}
