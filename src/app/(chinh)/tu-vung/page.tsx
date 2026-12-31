import Link from "@/components/di.tsx";
import { WORD_GROUPS, WORD_LEVELS } from "@content/tu-vung/khuon.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { Pic } from "@/components/word/pic.tsx";
import { StatsBar } from "@/components/word/stats.tsx";
import { GROUP_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getSets, getWordStats, type SetView } from "@/lib/vocab.ts";
import { openRound } from "@/lib/word-play.ts";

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
    <div className="khung pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="text-3xl">Từ vựng</h1>
        <div className="flex flex-wrap gap-x-4">
          <Link href="/tu-dien" className="noi inline-flex min-h-11 items-center">Từ điển Anh–Việt</Link>
          <Link href="/tu-vung/cua-toi#tao-bo" className="noi inline-flex min-h-11 items-center">Tự tạo bộ từ</Link>
        </div>
      </div>
      <p className="mt-2">{words.toLocaleString("vi-VN")} từ chia theo {sets.length} bộ, có hình và giọng đọc. Chọn một chủ đề, xem thẻ rồi chơi để nhớ.</p>

      {(open || stats.total > 0) && (
        <section className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center" aria-label="Từ của bạn">
          {stats.total > 0 && <StatsBar stats={stats} />}
          <div className="flex flex-col gap-3 md:min-w-64">
            {open && <Link href="/choi-tu" className="nut nut-chinh">Học tiếp: {open.title}, còn {open.left} từ</Link>}
            {stats.due > 0 && <Link href="/on-tu" className={`nut ${open ? "nut-vien" : "nut-chinh"}`}>Ôn {Math.min(15, stats.due)} từ đến hẹn</Link>}
          </div>
        </section>
      )}

      <div className="mt-8 space-y-4">
        <Filter label="Trình độ" options={[["Tất cả", link({ muc: undefined }), !level], ...WORD_LEVELS.map((l): FilterChoice => [l, link({ muc: l }), level === l])]} />
        <details open={!!group}>
          <summary className="noi inline-flex min-h-11 items-center">{group ? `Nhóm: ${GROUP_NAME[group]}` : "Chọn theo nhóm chủ đề"}</summary>
          <Filter label="Nhóm" options={[["Tất cả", link({ nhom: undefined }), !group], ...WORD_GROUPS.map((g): FilterChoice => [GROUP_NAME[g], link({ nhom: g }), group === g])]} />
        </details>
      </div>

      {shown.length === 0 && <p className="mt-8">Nhóm này chưa có từ {level}. <Link href="/tu-vung" className="noi">Bỏ bộ lọc</Link></p>}
      {WORD_GROUPS.filter((g) => shown.some((s) => s.group === g)).map((g) => (
        <section key={g} className="mt-10">
          <h2 className="text-xl">{GROUP_NAME[g]}</h2>
          <ul className="luoi-hinh mt-3">
            {shown.filter((s) => s.group === g).map((s) => (
              <li key={s.id}>
                <Link href={`/tu-vung/${s.id}`} className="o-hinh h-full">
                  <span className="grid h-24 place-items-center">{s.cover && <Pic id={s.cover} />}</span>
                  <span className="mt-2 font-semibold leading-snug">{s.name}</span>
                  <span className="text-sm text-chu-phu">{count(s)} từ{level && ` ${level}`}{s.saved > 0 && (s.learned === s.words.length ? ", đã thuộc hết" : `, đã học ${s.saved}`)}</span>
                  {s.saved > 0 && <span className="mt-2 block h-1.5 bg-ke" aria-hidden><span className="block h-full bg-bang" style={{ width: `${(s.saved / s.words.length) * 100}%` }} /></span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
