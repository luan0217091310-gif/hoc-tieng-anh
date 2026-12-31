"use client";
import Link from "@/components/di.tsx";
import { useEffect, useRef, useState } from "react";
import type { DayActivity } from "@/lib/stats.ts";

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function dayOfWeekMon0(dayKey: string): number {
  const [y, m, d] = dayKey.split("-").map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

function formatViDay(dayKey: string): string {
  const [y, m, d] = dayKey.split("-").map(Number);
  return `${d}/${m}/${y}`;
}

function formatShortTime(seconds: number): string {
  if (seconds <= 0) return "0 phút";
  if (seconds < 60) return "dưới 1 phút";
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} giờ ${m} phút` : `${h} giờ`;
}

function levelOf(questions: number): 0 | 1 | 2 | 3 | 4 {
  if (questions <= 0) return 0;
  if (questions <= 5) return 1;
  if (questions <= 15) return 2;
  if (questions <= 30) return 3;
  return 4;
}

const CELL_STYLE: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "border-ke bg-nen",
  1: "border-bang/30 bg-bang/20",
  2: "border-bang/50 bg-bang/45",
  3: "border-bang/80 bg-bang/75",
  4: "border-bang-dam bg-bang",
};

/**
 * Lịch học 90 ngày: ô càng đậm là làm càng nhiều câu, bấm vào ô xem hôm đó học gì.
 * Giữ luật H-01: không chuỗi ngày, không thưởng phạt; ngày không học để trống, không nhắc nhở.
 */
export function Calendar90({ days }: { days: DayActivity[] }) {
  const defaultDay = [...days].reverse().find((d) => d.questions > 0)?.day ?? days.at(-1)?.day ?? "";
  const [picked, setPicked] = useState<string>(defaultDay);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const selected = days.find((d) => d.day === picked) ?? days.at(-1);

  // Trên màn hẹp, cuộn sẵn sang phía phải để thấy ngay những tuần gần nhất.
  useEffect(() => {
    const el = scrollerRef.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth;
  }, []);

  // Xếp thành các cột tuần (Thứ 2 → Chủ nhật) để đọc theo hàng thứ quen mắt.
  const leadPad = days.length ? dayOfWeekMon0(days[0].day) : 0;
  const cells: (DayActivity | null)[] = [...Array.from({ length: leadPad }, () => null), ...days];
  const weeks: (DayActivity | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    const col = cells.slice(i, i + 7);
    while (col.length < 7) col.push(null);
    weeks.push(col);
  }

  // Nhãn tháng ở cột đầu tiên có ngày thuộc tháng mới.
  const monthLabels = weeks.map((col, wIdx) => {
    const first = col.find((c) => c !== null);
    if (!first) return "";
    const month = Number(first.day.slice(5, 7));
    if (wIdx === 0) return `Th${month}`;
    const prevFirst = weeks[wIdx - 1].find((c) => c !== null);
    const prevMonth = prevFirst ? Number(prevFirst.day.slice(5, 7)) : month;
    return month !== prevMonth ? `Th${month}` : "";
  });

  return (
    <div className="rounded-khoi border border-ke bg-mat">
      <div className="p-4 sm:p-5">
        <div ref={scrollerRef} className="overflow-x-auto px-1 pb-1">
          <div className="inline-block min-w-full">
            <div className="mb-1.5 flex items-center gap-1 pl-7 text-xs text-chu-phu tabular-nums" aria-hidden>
              {weeks.map((_, i) => (
                <span key={i} className="w-11 shrink-0 text-left sm:w-9">{monthLabels[i]}</span>
              ))}
            </div>
            <div className="flex gap-1">
              <div className="flex w-6 shrink-0 flex-col justify-between py-0.5 text-xs text-chu-phu" aria-hidden>
                {WEEKDAYS.map((w, idx) => (
                  <span key={w} className="flex h-11 items-center sm:h-9">{idx % 2 === 0 ? w : ""}</span>
                ))}
              </div>
              {weeks.map((col, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {col.map((cell, rIdx) => {
                    if (!cell) return <span key={rIdx} className="size-11 sm:size-9" aria-hidden />;
                    const lvl = levelOf(cell.questions);
                    const active = cell.day === selected?.day;
                    const label = cell.questions > 0
                      ? `Ngày ${formatViDay(cell.day)}: ${cell.questions} câu`
                      : `Ngày ${formatViDay(cell.day)}: trống`;
                    return (
                      <button
                        key={cell.day}
                        type="button"
                        aria-label={label}
                        aria-pressed={active}
                        title={label}
                        onClick={() => setPicked(cell.day)}
                        className={`size-11 rounded-[4px] border transition-colors sm:size-9 ${CELL_STYLE[lvl]} ${active ? "ring-2 ring-chu ring-offset-1" : "hover:border-bang"}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-chu-phu">
          <span>Bấm vào một ô để xem hôm đó học gì.</span>
          <span className="inline-flex items-center gap-1.5" aria-hidden>
            <span>Ít</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span key={lvl} className={`inline-block size-3.5 rounded-[3px] border ${CELL_STYLE[lvl]}`} />
            ))}
            <span>Nhiều</span>
          </span>
        </div>
      </div>

      {selected && (
        <div role="region" aria-label="Chi tiết ngày đã chọn" className="border-t border-ke p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-bold tabular-nums">Ngày {formatViDay(selected.day)}</h3>
            {selected.questions > 0 && (
              <p className="text-sm text-chu-phu tabular-nums">
                {selected.questions} câu
                {selected.graded > 0 && ` · đúng ${Math.round((selected.right / selected.graded) * 100)}%`}
                {` · ${formatShortTime(selected.seconds)}`}
              </p>
            )}
          </div>
          {selected.sessions.length > 0 ? (
            <ul className="danh-sach mt-2">
              {selected.sessions.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5 hover:bg-bang-nhat">
                    <span className="font-semibold">{s.title}</span>
                    <span className="text-sm text-chu-phu tabular-nums">
                      {s.questions} câu{s.graded > 0 ? `, đúng ${s.right}/${s.graded}` : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-chu-phu">Không có lượt học.</p>
          )}
        </div>
      )}
    </div>
  );
}
