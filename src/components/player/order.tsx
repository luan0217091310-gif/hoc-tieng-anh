"use client";
import { useRef, useState } from "react";
import type { ClientItem } from "@/lib/study.ts";
import type { Draft } from "./question.tsx";

type Drag = { i: number; x: number; y: number; dx: number; dy: number; at: number | null };

/** Xếp cụm thành câu: kéo thả bằng chuột hoặc ngón tay, hoặc chỉ bấm. Bàn phím dùng Tab và Enter như nút thường. */
export function OrderAnswer({ item, draft, setDraft, busy }: { item: ClientItem; draft: Draft; setDraft: (d: Draft) => void; busy: boolean }) {
  const line = useRef<HTMLDivElement>(null);
  const press = useRef<{ i: number; x: number; y: number; dx: number; dy: number } | null>(null);
  const dragged = useRef(false);
  const [drag, setShown] = useState<Drag | null>(null);
  /** Chỗ đang kéo tới lúc này. Thả tay nhanh hơn một nhịp vẽ thì `drag` còn là hình cũ, nên quyết định theo ref. */
  const live = useRef<Drag | null>(null);
  const setDrag = (d: Drag | null) => { live.current = d; setShown(d); };
  const order = draft.order;
  const set = (next: number[]) => setDraft({ ...draft, order: next });

  /** Chỗ sẽ chèn: đếm các cụm nằm trước con trỏ, theo từng hàng. null là đang ở ngoài khung câu. */
  function slot(x: number, y: number, i: number): number | null {
    const box = line.current!.getBoundingClientRect();
    if (y < box.top - 36 || y > box.bottom + 24 || x < box.left - 40 || x > box.right + 40) return null;
    const rest = [...line.current!.querySelectorAll<HTMLElement>("[data-cum]")].filter((e) => Number(e.dataset.cum) !== i);
    return rest.filter((e) => { const r = e.getBoundingClientRect(); return y > r.bottom || (y >= r.top && x > r.left + r.width / 2); }).length;
  }
  const handlers = (i: number) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (busy || e.button) return;
      const r = e.currentTarget.getBoundingClientRect();
      // Giữ con trỏ ngay từ lúc nhấn: vẩy chuột nhanh thì lần di chuyển đầu tiên đã ra ngoài nút.
      e.currentTarget.setPointerCapture(e.pointerId);
      dragged.current = false;
      press.current = { i, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top };
    },
    onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => {
      const p = press.current;
      if (!p || (!live.current && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7)) return;
      dragged.current = true;
      setDrag({ i, x: e.clientX, y: e.clientY, dx: p.dx, dy: p.dy, at: slot(e.clientX, e.clientY, i) });
    },
    onPointerUp: () => {
      press.current = null;
      const end = live.current;
      if (!end) return;
      const rest = order.filter((x) => x !== i);
      set(end.at === null ? rest : [...rest.slice(0, end.at), i, ...rest.slice(end.at)]);
      setDrag(null);
    },
    onPointerCancel: () => { press.current = null; setDrag(null); },
  });
  const click = (next: number[]) => () => { if (dragged.current) { dragged.current = false; return; } set(next); };

  const others = drag ? order.filter((x) => x !== drag.i) : order;
  const mark = (n: number) => drag?.at === n && <span key="cho-tha" className="cho-tha" aria-hidden />;
  return (
    <>
      <h2 className="text-xl">Xếp các cụm thành câu: <span className="font-sans font-normal">“{item.ask}”</span></h2>
      <div ref={line} className="dong-ke flex min-h-24 flex-wrap content-center items-center gap-2 rounded-[22px] px-4 py-4" aria-label="Câu đang xếp" role="group">
        {order.length === 0 && !drag && <span className="text-chu-phu">Kéo hoặc bấm từng cụm để đưa lên đây</span>}
        {order.map((i) => {
          const n = others.indexOf(i);
          return (
            <span key={i} className="contents">
              {n >= 0 && mark(n)}
              <button type="button" data-cum={i} lang="en" disabled={busy} className={`cum-chu ${drag?.i === i ? "dang-keo" : ""}`} {...handlers(i)} onClick={click(order.filter((x) => x !== i))}>
                {item.chunks![i]}<span className="sr-only" lang="vi">, bấm để bỏ ra</span>
              </button>
            </span>
          );
        })}
        {mark(others.length)}
      </div>
      <div className="flex min-h-14 flex-wrap gap-2.5" aria-label="Các cụm còn lại" role="group">
        {item.chunks!.map((text, i) => !order.includes(i) && (
          <button key={i} type="button" lang="en" disabled={busy} className={`cum-chu ${drag?.i === i ? "dang-keo" : ""}`} {...handlers(i)} onClick={click([...order, i])}>{text}</button>
        ))}
      </div>
      {drag && <span lang="en" aria-hidden className="cum-chu cum-bay" style={{ left: drag.x - drag.dx, top: drag.y - drag.dy }}>{item.chunks![drag.i]}</span>}
    </>
  );
}
