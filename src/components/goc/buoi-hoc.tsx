"use client";
import { onDevice } from "@/lib/luu-may.ts";

const TIMES = ["5", "10", "20"] as const;
const chosen = onDevice("phut-hoc", "10", TIMES);
export type SessionStep = { key: string; minutes: number; row: React.ReactNode };

/** Lấy lần lượt các bước theo thứ tự lộ trình, bước nào quá giờ thì bỏ qua để lấy bước ngắn hơn phía sau. Luôn có ít nhất một bước. */
export function fit(steps: { minutes: number }[], limit: number): { picked: number[]; total: number } {
  const picked: number[] = [];
  let total = 0;
  steps.forEach((s, i) => { if (total + s.minutes <= limit + 1) { picked.push(i); total += s.minutes; } });
  if (!picked.length && steps.length) { const i = steps.reduce((best, s, n) => (s.minutes < steps[best].minutes ? n : best), 0); return { picked: [i], total: steps[i].minutes }; }
  return { picked, total };
}

/** Chọn học bao lâu, trang xếp các bước vừa đủ. Số phút tính theo loại câu trong bài nên luôn ghi "chừng". */
export function Session({ steps }: { steps: SessionStep[] }) {
  const time = chosen.use();
  const { picked, total } = fit(steps, Number(time));
  return (
    <>
      <div role="group" aria-label="Hôm nay bạn có bao lâu?" className="mt-3 flex flex-wrap items-center gap-2">
        {TIMES.map((t) => <button key={t} type="button" className="chip" aria-pressed={time === t} onClick={() => chosen.set(t)}>{t} phút</button>)}
        <p className="text-chu-phu" aria-live="polite">{picked.length} việc, chừng {total} phút</p>
      </div>
      <ul key={time} className="danh-sach lan-luot mt-2">{picked.map((i) => <li key={steps[i].key}>{steps[i].row}</li>)}</ul>
    </>
  );
}
