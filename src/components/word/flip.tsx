"use client";
import { useRef, useState } from "react";

type Side = { label: string; run: () => void };

/**
 * Thẻ lật hai mặt, vuốt được. Bấm vào thẻ là lật; vuốt sang phải hoặc trái chạy `right`, `left` nếu có.
 * Mọi việc đều có nút ở thanh dưới, vuốt chỉ là đường tắt.
 */
export function FlipCard({ open, front, back, onTap, left, right }: { open: boolean; front: React.ReactNode; back: React.ReactNode; onTap: () => void; left?: Side; right?: Side }) {
  const card = useRef<HTMLDivElement>(null);
  const from = useRef<{ x: number; y: number; at: number } | null>(null);
  const [dx, setDx] = useState(0);
  const side = dx > 0 ? right : left;
  const far = Math.min(1, Math.abs(dx) / 110);

  function end(e: React.PointerEvent) {
    const start = from.current;
    from.current = null;
    if (!start) return;
    const fast = Math.abs(dx) > 36 && Math.abs(dx) / (e.timeStamp - start.at) > 0.6;
    if (side && (far === 1 || fast)) {
      const away = card.current!.animate({ transform: `translateX(${dx > 0 ? 120 : -120}%) rotate(${dx > 0 ? 14 : -14}deg)`, opacity: 0 }, { duration: 170, easing: "ease-out", fill: "forwards" });
      away.onfinish = () => { side.run(); away.cancel(); setDx(0); };
      return;
    }
    setDx(0);
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8 && !(e.target as HTMLElement).closest("button, a")) onTap();
  }

  return (
    <div className="chong-the the-vao mx-auto w-full max-w-xl">
      <div ref={card} className={`the-lat ${dx ? "" : "tha-ve"}`} style={{ transform: dx ? `translateX(${dx}px) rotate(${dx / 26}deg)` : undefined }}
        onPointerDown={(e) => { if (!e.button) from.current = { x: e.clientX, y: e.clientY, at: e.timeStamp }; }}
        onPointerMove={(e) => {
          const start = from.current;
          if (!start || (!left && !right)) return;
          const x = e.clientX - start.x;
          if (!dx && Math.abs(x) < 10) return;
          if (!dx) card.current!.setPointerCapture(e.pointerId);
          setDx(x > 0 && !right ? x / 5 : x < 0 && !left ? x / 5 : x);
        }}
        onPointerUp={end} onPointerCancel={() => { from.current = null; setDx(0); }}>
        <div className="hai-mat" data-lat={open || undefined}>
          <div className="mat-the" inert={open}>{front}</div>
          <div className="mat-the mat-sau" inert={!open}>{back}</div>
        </div>
        {side && <span className={`dau-the ${dx > 0 ? "left-6 -rotate-12 text-dung" : "right-6 rotate-12 text-cam-chu"}`} style={{ opacity: far }} aria-hidden>{side.label}</span>}
      </div>
    </div>
  );
}
