"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { onDevice } from "@/lib/luu-may.ts";
import { chime, soundSwitch, wakeSound } from "@/lib/tieng.ts";
import Link from "./di.tsx";
import { AmbientButton } from "./tieng-nen.tsx";
import { Icon } from "./ui.tsx";

/** Chế độ tập trung: chỉ còn câu hỏi. Nhớ trên máy, bài sau mở ra vẫn vậy. */
export const focusMode = onDevice("tap-trung", "tat", ["bat", "tat"]);

const ROUND = "grid size-11 shrink-0 place-items-center rounded-o text-cam-chu hover:bg-ke/70 aria-pressed:bg-cam-nhat";

export function SoundToggle() {
  const on = soundSwitch.use() === "bat";
  return <button type="button" className={ROUND} aria-pressed={on} aria-label="Tiếng hiệu" data-nhan={on ? "Tắt tiếng hiệu" : "Bật tiếng hiệu"} onClick={() => { soundSwitch.set(on ? "tat" : "bat"); if (!on) chime("dung"); }}><Icon name={on ? "sound" : "mute"} /></button>;
}

type TopProps = {
  /** Đường thoát. `onStop` chạy trước để kịp lưu bài đang viết. */
  back: string; stop?: string; stopLong?: string; onStop?: (e: React.MouseEvent<HTMLAnchorElement>) => void; stopHint?: string;
  title: React.ReactNode; note?: React.ReactNode; place: React.ReactNode; placeLabel?: string; done: number; total: number;
  /** Màn đã có tiếng nói của riêng nó thì không cho bật tiếng nền. */
  ambient?: boolean; keys?: [string, string][];
};

/** Thanh trên của mọi màn làm bài: thoát, tên bài, đang ở câu nào, các ô đã làm. */
export function StudyTop({ back, stop = "Dừng", stopLong, onStop, stopHint, title, note, place, placeLabel, done, total, ambient = true, keys }: TopProps) {
  const focus = focusMode.use() === "bat";
  useEffect(() => { window.addEventListener("pointerdown", wakeSound, { once: true, passive: true }); return () => window.removeEventListener("pointerdown", wakeSound); }, []);
  return (
    <header className={`sticky top-0 z-20 px-2 pt-2 sm:px-5 sm:pt-3 ${focus ? "tap-trung" : ""}`}>
      <div className="giay mx-auto flex max-w-[71rem] flex-wrap items-center gap-x-2 rounded-[22px]! px-2 pb-2.5 pt-1.5 sm:px-3">
        <Link href={back} onClick={onStop} title={stopHint} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-o px-2 font-semibold text-cam-chu hover:bg-ke/70 sm:px-3"><Icon name="back" /><span>{stop}{stopLong && <span className="hidden lg:inline">{stopLong}</span>}</span></Link>
        <h1 className="an-khi-tap-trung min-w-0 flex-1 truncate text-center text-base font-bold sm:text-lg">{title}{note && <span className="hidden font-sans text-sm font-normal text-chu-phu sm:inline"> · {note}</span>}</h1>
        <span className="ml-auto shrink-0 px-1 font-semibold tabular-nums text-chu-phu" aria-label={placeLabel}>{place}</span>
        <span className="an-khi-tap-trung hidden items-center sm:flex">{ambient && <AmbientButton className={ROUND} />}<SoundToggle />{keys && <Keys keys={keys} />}</span>
        <button type="button" className={`${ROUND} hidden sm:grid`} aria-pressed={focus} aria-label="Chế độ tập trung" data-nhan={focus ? "Hiện lại đủ thanh" : "Tập trung: chỉ còn câu hỏi"} onClick={() => focusMode.set(focus ? "tat" : "bat")}><Icon name="focus" /></button>
        <span className="flex sm:hidden"><SoundToggle /></span>
        <Steps done={done} total={total} />
      </div>
    </header>
  );
}

/** Mỗi câu một ô, làm xong thì tô. Bài dài hơn 24 câu thì gộp thành một thanh liền. */
function Steps({ done, total }: { done: number; total: number }) {
  return (
    <div className="mx-1 mt-1 flex h-2.5 w-full gap-1 sm:mx-2" role="progressbar" aria-label="Đã làm" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(done, total)}>
      {total <= 24
        ? Array.from({ length: total }, (_, i) => <span key={i} className="relative flex-1 overflow-hidden rounded-full bg-ke"><span className="absolute inset-0 origin-left rounded-full bg-cam transition-transform duration-300 ease-ra" style={{ transform: `scaleX(${i < done ? 1 : 0})` }} /></span>)
        : <span className="relative flex-1 overflow-hidden rounded-full bg-ke"><span className="absolute inset-0 origin-left rounded-full bg-cam transition-transform duration-300 ease-ra" style={{ transform: `scaleX(${Math.min(1, done / total)})` }} /></span>}
    </div>
  );
}

/** Thanh dưới của mọi màn làm bài: nút chính luôn ở đây. */
export function StudyBar({ wide, tone, children, className = "" }: { wide?: boolean; tone?: "dung" | "sai" | "thuong"; children: React.ReactNode; className?: string }) {
  return (
    <div className="mat-ban sticky bottom-0 z-20 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-5 sm:pb-4">
      <div className={`mx-auto rounded-[24px] shadow-[0_5px_0_var(--color-mep),var(--shadow-day)] ${wide ? "max-w-[71rem]" : "max-w-3xl"} ${tone === "dung" ? "bg-dung-nhat" : tone === "sai" ? "bg-sai-nhat" : "bg-mat"}`}>
        <div className={`flex flex-wrap items-center gap-3 px-3 py-3 sm:px-5 ${className}`}>{children}</div>
      </div>
    </div>
  );
}

/** Bảng phím tắt, mở bằng nút hoặc phím ?. */
export function Keys({ keys }: { keys: [string, string][] }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "?" && !(e.target as HTMLElement).matches("textarea, input:not([type=radio])")) { e.preventDefault(); if (box.current?.open) box.current.close(); else box.current?.showModal(); } };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button type="button" className={ROUND} aria-label="Phím tắt" data-nhan="Phím tắt (?)" onClick={() => box.current?.showModal()}><Icon name="keys" /></button>
      <dialog ref={box} aria-labelledby="ten-phim-tat" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }} className="hop-tim m-auto w-[min(420px,calc(100%-24px))] overflow-visible bg-transparent text-chu">
        <div className="giay to-giay">
          <h2 id="ten-phim-tat" className="text-2xl">Phím tắt</h2>
          <dl className="danh-sach mt-2">{keys.map(([k, what]) => <div key={k} className="flex items-center gap-4 py-2.5"><dt className="flex w-28 shrink-0 gap-1.5">{k.split(" ").map((one) => <kbd key={one} className="rounded-lg bg-nen px-2.5 py-1 font-sans text-sm font-bold shadow-[0_3px_0_var(--color-mep)]">{one}</kbd>)}</dt><dd>{what}</dd></div>)}</dl>
          <button type="button" className="nut nut-vien mt-4 w-full" onClick={() => box.current?.close()}>Đóng</button>
        </div>
      </dialog>
    </>
  );
}

let visited = false;
const never = () => () => {};
/** Cửa lớp mở ra khi đi từ trang khác vào bài. Tải thẳng trang bài thì không diễn lại. */
export function Door({ sound = true }: { sound?: boolean }) {
  const [enter] = useState(() => visited);
  const client = useSyncExternalStore(never, () => true, () => false);
  useEffect(() => { if (enter && sound && !matchMedia("(prefers-reduced-motion: reduce)").matches) chime("chuong"); visited = true; }, [enter, sound]);
  return enter && client ? <div className="cua" aria-hidden><div className="canh-cua canh-trai" /><div className="canh-cua canh-phai" /></div> : null;
}
/** Đặt trong khung chung để nhớ rằng người học đã ở trong trang. */
export function Visited() { useEffect(() => { visited = true; }, []); return null; }
