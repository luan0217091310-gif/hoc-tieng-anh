import Link from "@/components/di.tsx";
import type { PracticeSet } from "@content/nghe-noi/types.ts";
import { restartPracticeAction } from "@/lib/actions.ts";
import type { LineResult, Mode } from "@/lib/practice.ts";
import { soundIpa, soundTip } from "@/lib/sound-names.ts";
import { Board } from "../bang.tsx";
import { Celebrate } from "../player/celebrate.tsx";
import { Submit } from "../submit.tsx";
import { Paper } from "../tranh.tsx";

const percent = (score: number) => `${Math.round(score * 100)}%`;

/** Tổng kết một bộ câu: từng câu ra sao, âm nào nên luyện thêm, rồi mời làm kiểu còn lại. */
export function Done({ set, mode, lines }: { set: PracticeSet; mode: Mode; lines: (LineResult | null)[] }) {
  const scores = lines.flatMap((l) => (l?.score == null ? [] : [l.score]));
  const whole = scores.filter((s) => s === 1).length;
  const counts = new Map<string, number>();
  for (const l of lines) for (const s of l?.weak ?? []) counts.set(s, (counts.get(s) ?? 0) + 1);
  const weak = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const heading = mode === "chep" ? (whole === set.lines.length ? `Chép đúng cả ${whole} câu` : `Chép đúng trọn ${whole} trên ${set.lines.length} câu`) : `Đã nói theo xong ${set.lines.length} câu`;
  const state = (l: LineResult | null) => (l?.score == null ? (mode === "noi" ? "Chưa chấm" : "Chưa làm") : mode === "chep" ? (l.score === 1 ? "Đúng cả câu" : `Đúng ${percent(l.score)}`) : `Khoảng ${Math.round(l.score * 100)} điểm`);

  return (
    <main className="pb-20">
      <Celebrate id={`${set.id}-${mode}`} score={mode === "chep" && scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : undefined} />
      <Board title={heading} dots={mode === "chep" ? [whole, set.lines.length] : undefined} actions={<>
        {/* Màn nói theo cần tải lại cả trang để trình duyệt cho chạy nhiều luồng, xem next.config.ts. */}
        {mode === "chep" ? <a href={`/nghe-noi/${set.id}/noi`} className="nut nut-phan nut-to">Nói theo bộ này</a> : <Link href="/nghe-noi" className="nut nut-phan nut-to">Chọn bộ khác</Link>}
        <form action={restartPracticeAction} className="contents">
          <input type="hidden" name="set" value={set.id} /><input type="hidden" name="mode" value={mode} />
          <Submit className="min-h-12 font-semibold text-white underline underline-offset-4">Làm lại từ đầu</Submit>
        </form>
        {mode === "chep" && <Link href="/nghe-noi" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Chọn bộ khác</Link>}
      </>}>{mode === "chep" ? "Chép chính tả" : "Nói theo"}: {set.title}</Board>
      <div className="khung max-w-4xl! space-y-12 pt-14">
      {weak.length > 0 && (
        <Paper title="Âm nên luyện thêm" art="o-loa">
          <ul className="danh-sach mt-1">
            {weak.map(([s, n]) => <li key={s} className="grid gap-x-6 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]"><span className="font-semibold"><span className="text-xl">/{soundIpa(s)}/</span> <span className="whitespace-nowrap font-normal text-chu-phu">ở {n} câu</span></span><span>{soundTip(s)}</span></li>)}
          </ul>
          <Link href="/phat-am" className="noi mt-3 inline-flex min-h-11 items-center">Xem cách đặt lưỡi ở bảng 44 âm</Link>
        </Paper>
      )}
      <Paper title="Cả bộ câu" art="o-nghe">
      <ul className="danh-sach mt-1">
        {set.lines.map(([en, vi], i) => (
          <li key={i} className="grid gap-x-6 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div><p lang="en" className="text-lg leading-snug">{en}</p><p className="text-chu-phu">{vi}</p></div>
            <p className={`whitespace-nowrap tabular-nums sm:text-right ${lines[i]?.score === 1 ? "font-semibold text-dung" : "text-chu-phu"}`}>{state(lines[i] ?? null)}</p>
          </li>
        ))}
      </ul>
      </Paper>
      </div>
    </main>
  );
}
