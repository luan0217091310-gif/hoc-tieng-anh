"use client";
import { useEffect, useRef, useState } from "react";

const OPEN = "mo-cau";
const afterPaint = (run: () => void) => requestAnimationFrame(() => requestAnimationFrame(run));

function show(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  for (let box = el.closest("details"); box; box = box.parentElement?.closest("details") ?? null) box.open = true;
  el.scrollIntoView({ block: "center" });
  el.focus({ preventScroll: true });
  return true;
}

/** Phần gấp lại, mở ra mới dựng nội dung: một đề 200 câu mà dựng hết thì điện thoại chậm. `ids` là các mục bên trong, để nút khác mở tới được. */
export function Fold({ summary, ids = [], open: start = false, children }: { summary: string; ids?: string[]; open?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(start);
  const inside = useRef(ids);
  useEffect(() => {
    const look = (e: Event) => { if (inside.current.includes((e as CustomEvent<string>).detail)) setOpen(true); };
    window.addEventListener(OPEN, look);
    return () => window.removeEventListener(OPEN, look);
  }, []);
  return (
    <details open={open} onToggle={(e) => { if (e.target === e.currentTarget) setOpen(e.currentTarget.open); }}>
      <summary className="noi inline-flex min-h-11 items-center">{summary}</summary>
      {open && children}
    </details>
  );
}

/** Nút đi tới một chỗ trong phần chữa bài, tự mở các phần đang gấp. */
export function GoTo({ id, children, className = "noi inline-flex min-h-11 items-center" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => {
      if (show(id)) return;
      window.dispatchEvent(new CustomEvent(OPEN, { detail: id }));
      afterPaint(() => show(id));
    }}>{children}</button>
  );
}
