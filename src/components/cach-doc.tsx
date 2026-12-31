"use client";
import { useEffect, useRef, useState } from "react";
import { onDevice } from "@/lib/luu-may.ts";
import { Icon } from "./ui.tsx";

const size = onDevice("co-chu", "vua", ["nho", "vua", "lon", "rat-lon"]);
const line = onDevice("dong-chu", "vua", ["sat", "vua", "thua"]);
const paper = onDevice("nen-giay", "theo", ["theo", "trang", "nau", "dem"]);
/** Bật thì bản dịch hiện sẵn dưới mỗi đoạn. */
export const vietnamese = onDevice("ban-dich", "tat", ["bat", "tat"]);

/** Vùng đọc: cỡ chữ, giãn dòng và màu giấy theo lựa chọn của người đọc, nhớ trên máy. Chữ bên trong dùng lớp `chu-doc`. */
export function ReadBox({ className = "", small, children }: { className?: string; /** Bài đọc nằm cạnh câu hỏi thì chữ nhỏ hơn một bậc. */ small?: boolean; children: React.ReactNode }) {
  return <div className={`trang-doc ${small ? "doc-gon" : ""} ${className}`} data-co={size.use()} data-dong={line.use()} data-giay={paper.use()}>{children}</div>;
}

function Row<T extends string>({ name, store, options }: { name: string; store: { get: () => T; set: (v: T) => void; use: () => T }; options: [T, React.ReactNode, string?][] }) {
  const now = store.use();
  return (
    <div role="group" aria-label={name} className="py-2">
      <p className="mb-1.5 font-semibold">{name}</p>
      <div className="flex flex-wrap gap-2">{options.map(([v, label, spoken]) => <button key={v} type="button" className="chip flex-1 whitespace-nowrap px-3!" aria-pressed={now === v} aria-label={spoken} onClick={() => store.set(v)}>{label}</button>)}</div>
    </div>
  );
}

/** Nút “Cách đọc” và bảng chọn. Bấm ra ngoài hoặc Esc để đóng. */
export function ReadSettings({ dual }: { /** Bài có bản dịch thì cho chọn hiện sẵn. */ dual?: boolean }) {
  const [open, setOpen] = useState(false);
  /** Bảng đặt theo màn hình chứ không theo khung chứa, vì bài đọc trong bài học nằm ở khung cuộn riêng. */
  const [place, setPlace] = useState<React.CSSProperties>();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); box.current?.querySelector("button")?.focus(); } };
    addEventListener("pointerdown", out); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", out); removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={box} className="relative" lang="vi">
      <button type="button" className="noi inline-flex min-h-11 items-center gap-1.5" aria-expanded={open} onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect(), sheet = innerWidth < 640;
        setPlace(sheet ? undefined : { top: Math.max(12, Math.min(r.bottom + 4, innerHeight - (dual ? 480 : 370))), left: Math.max(12, Math.min(r.right - 320, innerWidth - 332)) });
        setOpen(!open);
      }}><Icon name="text" />Cách đọc</button>
      {open && (
        <div style={place} className="hien giay fixed z-50 outline-2 outline-mep px-5 py-3 text-base text-chu max-sm:inset-x-3 max-sm:bottom-[calc(96px+env(safe-area-inset-bottom))] sm:w-80">
          <Row name="Cỡ chữ" store={size} options={[["nho", <span key="a" className="text-sm">A</span>, "Chữ nhỏ"], ["vua", <span key="b" className="text-base">A</span>, "Chữ vừa"], ["lon", <span key="c" className="text-xl">A</span>, "Chữ lớn"], ["rat-lon", <span key="d" className="text-2xl">A</span>, "Chữ rất lớn"]]} />
          <Row name="Giãn dòng" store={line} options={[["sat", "Sát"], ["vua", "Vừa"], ["thua", "Thưa"]]} />
          <Row name="Màu giấy" store={paper} options={[["theo", "Theo trang"], ["trang", "Trắng"], ["nau", "Nâu ấm"], ["dem", "Đêm"]]} />
          {dual && <Row name="Bản dịch" store={vietnamese} options={[["tat", "Bấm mới hiện"], ["bat", "Hiện sẵn"]]} />}
        </div>
      )}
    </div>
  );
}
