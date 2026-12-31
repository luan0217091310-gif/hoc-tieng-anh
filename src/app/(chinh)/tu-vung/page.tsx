import Link from "@/components/di.tsx";
import { WORD_GROUPS, WORD_LEVELS } from "@content/tu-vung/khuon.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { Pic } from "@/components/word/pic.tsx";
import { StatsBar } from "@/components/word/stats.tsx";
import { GROUP_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getSets, getWordStats, type SetView } from "@/lib/vocab.ts";
import { openRound } from "@/lib/word-play.ts";
import { Art, Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { plantOf } from "@/lib/vuon.ts";

export const metadata = { title: "Từ vựng" };

export default async function Vocabulary({ searchParams }: PageProps<"/tu-vung">) {
  const { user } = await requireLearner();
  const query = await searchParams;
  const level = WORD_LEVELS.find((l) => l === query.muc);
  const group = WORD_GROUPS.find((g) => g === query.nhom);
  const [sets, stats, open] = await Promise.all([getSets(user.id), getWordStats(user.id), openRound(user.id)]);

  const count = (s: SetView) => (level ? s.words.filter((w) => w.level === level).length : s.words.length);
  const shown = sets.filter((s) => (!group || s.group === group) && count(s) > 0);
  const link = (change: Record<string, string | undefined>) => {
    const next: Record<string, string | undefined> = { muc: level, nhom: group, ...change };
    const params = new URLSearchParams(Object.entries(next).filter((e): e is [string, string] => !!e[1]));
    return `/tu-vung${params.size ? `?${params}` : ""}`;
  };
  const words = new Set(sets.flatMap((s) => s.words.map((w) => w.word.toLowerCase()))).size;

  return (
    <div className="khung">
      <PageHead title="Từ vựng" art="c-the" wall="hong"
        actions={<>
          {open ? <Link href="/choi-tu" className="nut nut-chinh">Học tiếp: {open.title}, còn {open.left} từ</Link> : null}
          {stats.due > 0 && <Link href="/on-tu" className={`nut ${open ? "nut-vien" : "nut-chinh"}`}>Ôn {Math.min(15, stats.due)} từ đến hẹn</Link>}
          <Link href="/tu-vung/vuon" className="nut nut-vien">Vườn từ vựng</Link>
          <Link href="/tu-dien" className="noi inline-flex min-h-11 items-center">Từ điển Anh–Việt</Link>
          <Link href="/tu-vung/cua-toi#tao-bo" className="noi inline-flex min-h-11 items-center">Tự tạo bộ từ</Link>
        </>}>
        {words.toLocaleString("vi-VN")} từ chia theo {sets.length} bộ, có hình và giọng đọc. Chọn một chủ đề, xem thẻ rồi chơi để nhớ.
      </PageHead>

      {stats.total > 0 && <Paper title="Từ của bạn" art="o-hop-the" className="mt-8"><div className="mt-4"><StatsBar stats={stats} /></div></Paper>}

      <div className="mt-9 space-y-3">
        <Filter label="Trình độ" options={[["Tất cả", link({ muc: undefined }), !level], ...WORD_LEVELS.map((l): FilterChoice => [l, link({ muc: l }), level === l])]} />
        <Filter label="Nhóm" options={[["Tất cả", link({ nhom: undefined }), !group], ...WORD_GROUPS.map((g): FilterChoice => [GROUP_NAME[g], link({ nhom: g }), group === g])]} />
      </div>

      {shown.length === 0 && <div className="mt-8"><Empty title={`Nhóm này chưa có từ ${level}`} action={<Link href="/tu-vung" className="nut nut-chinh">Bỏ bộ lọc</Link>}>Bạn thử một trình độ khác hoặc xem lại tất cả bộ từ.</Empty></div>}
      {WORD_GROUPS.filter((g) => shown.some((s) => s.group === g)).map((g) => (
        <section key={g} className="mt-10">
          <h2 className="text-2xl">{GROUP_NAME[g]}</h2>
          <ul className="chia-the luoi-hinh mt-4">
            {shown.filter((s) => s.group === g).map((s) => (
              <li key={s.id}>
                <Link href={`/tu-vung/${s.id}`} className="o-hinh relative h-full">
                  <span className="grid h-28 place-items-center">{s.cover && <Pic id={s.cover} className="size-28" />}</span>
                  {s.saved > 0 && <Art name={plantOf({ ...s, total: s.words.length }).art} className="absolute right-2 top-2 h-11 w-auto" />}
                  <span className="mt-2 font-to text-lg font-bold leading-tight">{s.name}</span>
                  <span className="text-sm text-chu-phu">{count(s)} từ{level && ` ${level}`}{s.saved > 0 && (s.learned === s.words.length ? ", đã thuộc hết" : `, đã học ${s.saved}`)}</span>
                  {s.saved > 0 && <span className="mt-2 block h-2 overflow-hidden rounded-full bg-ke" aria-hidden><span className="block h-full rounded-full bg-cam" style={{ width: `${(s.saved / s.words.length) * 100}%` }} /></span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
