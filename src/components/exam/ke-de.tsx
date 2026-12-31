"use client";
import { useState } from "react";
import { Icon } from "@/components/ui.tsx";

export type Booklet = { no: number; state: "chua" | "do" | "xong"; panel: React.ReactNode };
const STATE = { chua: "chưa làm", do: "đang làm dở", xong: "đã làm" } as const;

/** Kệ đề đầy đủ: mỗi đề một phím số, bấm số nào thì mở phần giới thiệu và nút thi của đề đó. */
export function ExamShelf({ booklets, start }: { booklets: Booklet[]; start: number }) {
  const [no, setNo] = useState(start);
  return (
    <>
      <fieldset className="mt-4">
        <legend className="sr-only">Chọn đề đầy đủ</legend>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(3.75rem,1fr))] gap-3 sm:grid-cols-6">
          {booklets.map((b) => (
            <label key={b.no} className="phim-chon justify-center! p-2! font-to text-2xl font-extrabold tabular-nums">
              <input type="radio" name="de-day-du" aria-label={`Đề số ${b.no}, ${STATE[b.state]}`} checked={b.no === no} onChange={() => setNo(b.no)} />
              <span aria-hidden>{b.no}</span>
              {b.state !== "chua" && (
                <span className={`pointer-events-none absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full ${b.state === "xong" ? "bg-dung text-mat" : "bg-cam text-[#2b170a]"} [&_svg]:size-4`} aria-hidden>
                  <Icon name={b.state === "xong" ? "check" : "play"} />
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="hop mt-5 px-4 py-4 sm:px-5" aria-live="polite">{booklets.find((b) => b.no === no)?.panel}</div>
    </>
  );
}
