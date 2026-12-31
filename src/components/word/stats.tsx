import Link from "@/components/di.tsx";
import { STATE_NAME } from "@/lib/labels.ts";
import type { WordState, WordStats } from "@/lib/vocab.ts";

const LOOK: Record<WordState, string> = { "dang-hoc": "bg-vang", "dang-on": "bg-xanh", "da-thuoc": "bg-dung" };
const STATES = Object.keys(LOOK) as WordState[];

/** Một thanh ba đoạn cho mọi từ đã học. Bấm vào tên đoạn để xem đúng các từ đó. */
export function StatsBar({ stats }: { stats: WordStats }) {
  const right = stats.seen ? Math.round((stats.hits / stats.seen) * 100) : null;
  return (
    <div>
      <div className="flex h-6 gap-1 overflow-hidden rounded-full bg-ke p-1" aria-hidden>
        {STATES.map((s) => stats[s] > 0 && <div key={s} className={`rounded-full ${LOOK[s]}`} style={{ flexGrow: stats[s], minWidth: 6 }} />)}
      </div>
      <ul className="mt-1 flex flex-wrap gap-x-6">
        {STATES.map((s) => (
          <li key={s}>
            <Link href={`/tu-vung/cua-toi?loai=${s}`} className="flex min-h-11 items-center gap-2 hover:underline">
              <span className={`size-4 rounded-full border-2 border-chu/25 ${LOOK[s]}`} aria-hidden />{STATE_NAME[s]} <strong className="tabular-nums">{stats[s]}</strong>
            </Link>
          </li>
        ))}
        <li><Link href="/tu-vung/cua-toi" className="noi flex min-h-11 items-center">Tất cả {stats.total} từ</Link></li>
      </ul>
      <p className="text-chu-phu">{right === null ? "Chưa trả lời câu nào." : `Bạn đã trả lời ${stats.seen} lượt, đúng ${right}%.`}</p>
    </div>
  );
}
