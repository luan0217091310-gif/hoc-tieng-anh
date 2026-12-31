"use client";
import { useEffect, useState } from "react";
import { chime } from "@/lib/tieng.ts";

let finished = "";
/** Gọi ngay trước khi mở trang kết quả, để chỉ ăn mừng lúc vừa làm xong chứ không phải mỗi lần xem lại. */
export function justFinished(id: string) { finished = id; }

const COLORS = ["#f0914a", "#f3c057", "#9bcbab", "#f0a890", "#8cc3d8"];
/** Đánh ba tiếng trống trường và tung giấy một lần. Máy đặt giảm chuyển động thì chỉ có tiếng. */
export function Celebrate({ id, now, score }: { id?: string; /** Màn này chỉ hiện ngay sau khi làm xong. */ now?: boolean; /** Phần làm đúng, 0 đến 1. Dưới một nửa thì không tung giấy: lúc đó dễ thành trêu người học. */ score?: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => { if (!now && finished !== id) return; finished = ""; chime("xong"); if (score !== undefined && score < 0.5) return; setOn(true); const t = setTimeout(() => setOn(false), 4600); return () => clearTimeout(t); }, [id, now, score]);
  if (!on) return null;
  return (
    <div aria-hidden>
      {Array.from({ length: 46 }, (_, i) => (
        <span key={i} className="giay-roi" style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % 5], "--x": `${((i * 53) % 24) - 12}vw`, "--r": `${(i * 97) % 900}deg`, "--t": `${2.2 + ((i * 7) % 10) / 6}s`, "--d": `${0.6 + ((i * 13) % 10) / 12}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
