"use client";
import { useEffect, useRef, useState } from "react";
import { AMBIENT, ambientChoice, playAmbient, type Ambient } from "@/lib/tieng-nen.ts";
import { Icon } from "./ui.tsx";

/** Nút chọn tiếng nền trên thanh làm bài. Rời màn làm bài thì tự tắt, lần sau vào lại vẫn nhớ lựa chọn. */
export function AmbientButton({ className }: { className: string }) {
  const now = ambientChoice.use();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // Trình duyệt chỉ cho phát sau cú chạm đầu tiên trong trang.
    const begin = () => playAmbient(ambientChoice.get());
    if (navigator.userActivation?.hasBeenActive) begin(); else window.addEventListener("pointerdown", begin, { once: true });
    return () => { window.removeEventListener("pointerdown", begin); playAmbient("tat"); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !wrap.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("pointerdown", away); window.addEventListener("keydown", away);
    return () => { window.removeEventListener("pointerdown", away); window.removeEventListener("keydown", away); };
  }, [open]);
  const choose = (name: Ambient) => { ambientChoice.set(name); playAmbient(name); setOpen(false); };
  return (
    <span ref={wrap} className="relative">
      <button type="button" className={className} aria-pressed={now !== "tat"} aria-expanded={open} aria-label="Tiếng nền" data-nhan={`Tiếng nền: ${AMBIENT[now].toLowerCase()}`} onClick={() => setOpen(!open)}><Icon name="rain" /></button>
      {open && (
        <span role="group" aria-label="Chọn tiếng nền" className="giay hien absolute right-0 top-13 z-30 grid w-56 gap-1 rounded-[20px]! p-2">
          {(Object.keys(AMBIENT) as Ambient[]).map((a) => <button key={a} type="button" aria-pressed={now === a} onClick={() => choose(a)} className="min-h-11 rounded-o px-3 text-left font-semibold hover:bg-ke/70 aria-pressed:bg-bang aria-pressed:text-white">{AMBIENT[a]}</button>)}
        </span>
      )}
    </span>
  );
}
