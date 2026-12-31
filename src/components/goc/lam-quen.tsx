"use client";
import { useEffect, useRef, useState } from "react";
import { onDevice } from "@/lib/luu-may.ts";
import { Art } from "../tranh.tsx";
import type { Tranh } from "@/lib/tranh.ts";

export const tourSeen = onDevice("lam-quen", "chua", ["chua", "roi"]);

const STOPS: { at: string; art: Tranh; say: string }[] = [
  { at: "#bang-hom-nay", art: "c-chao", say: "Trên bảng luôn là việc nên làm tiếp, kèm lý do. Bấm “Học tiếp” là vào đúng chỗ đang dở." },
  { at: ".ban-hoc ul", art: "c-the", say: "Mỗi món trên bàn mở một phần: tai nghe là Nghe, micro là Nói, quyển sách là truyện song ngữ." },
  { at: "[aria-label='Tìm trong trang']", art: "c-tim", say: "Kính lúp tìm được mọi thứ: từ vựng, bài học, truyện, video, ngữ pháp. Phím tắt là Ctrl K." },
  { at: "a[href='/on-lai']", art: "c-dung", say: "Câu làm sai và từ đã lưu sẽ quay lại ở mục Ôn lại, đúng lúc sắp quên." },
];

/** Lần đầu vào trang: capybara chỉ bốn chỗ. Bỏ qua được ở mọi bước, xem lại được ở Tài khoản. */
export function Tour() {
  const seen = tourSeen.use();
  const [step, setStep] = useState(-1);
  const [spot, setSpot] = useState<DOMRect>();
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => { if (seen === "chua" && !navigator.webdriver) { for (const s of STOPS) new Image().src = `/tranh/${s.art}.webp`; const t = setTimeout(() => setStep(0), 900); return () => clearTimeout(t); } }, [seen]);
  useEffect(() => {
    if (step < 0) return;
    const place = () => {
      const target = [...document.querySelectorAll(STOPS[step].at)].find((e) => e.getClientRects().length);
      target?.scrollIntoView({ block: "center", behavior: "instant" });
      setSpot(target?.getBoundingClientRect());
    };
    place();
    if (!box.current?.open) box.current?.showModal();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [step]);

  const end = () => { box.current?.close(); };
  if (step < 0) return null;
  const { art, say } = STOPS[step];
  const below = !spot || spot.top + spot.height / 2 < window.innerHeight / 2;
  return (
    <dialog ref={box} aria-label="Làm quen với trang" onClose={() => { tourSeen.set("roi"); setStep(-1); }} className="lam-quen fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent text-chu">
      {spot && <div className="o-sang" style={{ left: spot.left - 10, top: spot.top - 10, width: spot.width + 20, height: spot.height + 20 }} aria-hidden />}
      <div key={step} className="giay hien absolute left-1/2 flex w-[min(34rem,calc(100%-24px))] -translate-x-1/2 items-end gap-3 p-4 sm:gap-5 sm:p-5"
        style={below ? { top: Math.min((spot?.bottom ?? 200) + 28, window.innerHeight - 250) } : { bottom: Math.min(window.innerHeight - (spot?.top ?? 200) + 28, window.innerHeight - 250) }}>
        <Art name={art} eager className="h-28 w-auto shrink-0 sm:h-36" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-chu-phu">{step + 1} trên {STOPS.length}</p>
          <p className="mt-1 sm:text-lg">{say}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <button type="button" autoFocus className="nut nut-chinh" onClick={() => (step + 1 < STOPS.length ? setStep(step + 1) : end())}>{step + 1 < STOPS.length ? "Xem tiếp" : "Bắt đầu học"}</button>
            {step + 1 < STOPS.length && <button type="button" className="noi min-h-11" onClick={end}>Bỏ qua</button>}
          </div>
        </div>
      </div>
    </dialog>
  );
}
