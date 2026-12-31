"use client";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useRef, useState } from "react";
import type { Hit } from "@/lib/tim.ts";
import { Art } from "./tranh.tsx";
import { Icon } from "./ui.tsx";
import { Pic } from "./word/pic.tsx";

/** Ô tìm chung cho cả trang: từ, bài học, truyện, video, ngữ pháp, các mục. Mở bằng nút trên thanh hoặc Ctrl K. */
export function SearchButton() {
  const router = useRouter();
  const box = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [at, setAt] = useState(0);
  const [error, setError] = useState<string>();

  const show = () => { box.current?.showModal(); setOpen(true); };
  const close = () => box.current?.close();

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); box.current?.open ? close() : show(); } };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (!open) return;
    const stop = new AbortController();
    const wait = setTimeout(() => {
      fetch(`/api/tim?q=${encodeURIComponent(q)}`, { signal: stop.signal })
        .then(async (r) => { const data = await r.json(); if (!r.ok) throw new Error(data.error); setHits(data.hits); setAt(0); setError(undefined); })
        .catch((e) => { if (e.name !== "AbortError") setError(e instanceof TypeError ? "Chưa tìm được vì mất mạng." : e.message); });
    }, q ? 130 : 0);
    return () => { clearTimeout(wait); stop.abort(); };
  }, [q, open]);

  const go = (hit: Hit) => { close(); startTransition(() => router.push(hit.href)); };
  const onKey = (e: React.KeyboardEvent) => {
    if (!hits?.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setAt((n) => (n + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length); }
    if (e.key === "Enter") { e.preventDefault(); go(hits[at]); }
  };
  useEffect(() => { box.current?.querySelector(`#ket-qua-${at}`)?.scrollIntoView({ block: "nearest" }); }, [at]);

  return (
    <>
      <button type="button" onClick={show} aria-label="Tìm trong trang" data-nhan="Tìm trong trang (Ctrl K)" className="grid size-11 max-md:size-[min(2.75rem,14vw)] shrink-0 place-items-center rounded-o text-cam-chu hover:bg-ke/70"><Icon name="search" className="size-[min(1.375rem,7vw)] md:size-5.5" /></button>
      <dialog ref={box} aria-label="Tìm trong trang" onClose={() => { setOpen(false); setQ(""); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="hop-tim m-auto mt-[max(12px,8dvh)] w-[min(640px,calc(100%-24px))] overflow-visible bg-transparent text-chu">
        <div className="giay whitespace-normal p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <input type="text" role="combobox" aria-expanded={!!hits?.length} aria-controls="ket-qua-tim" aria-activedescendant={hits?.length ? `ket-qua-${at}` : undefined} aria-label="Bạn cần tìm gì?"
              placeholder="Tìm từ, bài học, truyện, ngữ pháp…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} maxLength={60} autoComplete="off" spellCheck={false} autoFocus className="text-lg!" />
            <button type="button" onClick={close} aria-label="Đóng" className="grid size-12 shrink-0 place-items-center rounded-o hover:bg-ke/70"><Icon name="cross" /></button>
          </div>
          {!hits && !error && <p className="cho-chut px-2 pb-2 pt-3 text-chu-phu">Đang tìm…</p>}
          {error && <p role="alert" className="px-2 pt-3 font-semibold text-sai">{error}</p>}
          <ul id="ket-qua-tim" role="listbox" aria-label="Kết quả" className="mt-2 max-h-[62dvh] overflow-y-auto overscroll-contain">
            {hits?.map((h, i) => (
              <li key={`${h.kind}-${h.href}`} id={`ket-qua-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => go(h)}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-o px-2 py-1.5 aria-selected:bg-cam-nhat">
                <span className="grid size-11 shrink-0 place-items-center">{h.pic ? <Pic id={h.pic} className="size-11" /> : h.art ? <Art name={h.art} className="max-h-11 w-auto" /> : <Icon name="text" />}</span>
                <span className="min-w-0 flex-1"><span lang={/^(Từ|Truyện|Podcast|Video)$/.test(h.kind) ? "en" : undefined} className="block truncate font-semibold">{h.name}</span><span className="block truncate text-sm text-chu-phu">{h.note}</span></span>
                <span className="shrink-0 text-sm text-chu-phu">{h.kind}</span>
              </li>
            ))}
          </ul>
          {hits && !hits.length && <p className="px-2 pb-2 pt-1">Không thấy “{q}”. Thử một từ ngắn hơn, tiếng Anh hoặc tiếng Việt đều được.</p>}
        </div>
      </dialog>
    </>
  );
}
