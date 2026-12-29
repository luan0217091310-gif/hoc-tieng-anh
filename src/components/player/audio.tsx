"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "../ui.tsx";

const SPEEDS = [0.75, 1, 1.25];
const KEY = "toc-do-nghe";
const listeners = new Set<() => void>();
const readSpeed = () => {
  try { return SPEEDS.find((s) => s === Number(localStorage.getItem(KEY))) ?? 1; } catch { return 1; }
};
const setSpeed = (speed: number) => {
  try { localStorage.setItem(KEY, String(speed)); } catch { /* trình duyệt chặn lưu thì chỉ mất ghi nhớ tốc độ */ }
  listeners.forEach((f) => f());
};
const subscribe = (f: () => void) => { listeners.add(f); return () => void listeners.delete(f); };

export function AudioPlayer({ src, label = "Nghe" }: { src: string; label?: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const speed = useSyncExternalStore(subscribe, readSpeed, () => 1);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => { if (ref.current) ref.current.playbackRate = speed; }, [speed, src]);

  const toggle = () => {
    const audio = ref.current!;
    if (!audio.paused) return audio.pause();
    audio.playbackRate = speed;
    audio.play().catch(() => setFailed(true));
  };

  return (
    <div className="rounded-khoi border border-ke bg-mat p-4">
      <audio ref={ref} src={src} preload="auto" onPlay={() => { setPlaying(true); setFailed(false); }} onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} onError={() => setFailed(true)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { setLength(e.currentTarget.duration); e.currentTarget.playbackRate = speed; }} />
      <div className="flex items-center gap-3">
        <button type="button" onClick={toggle} className="nut nut-chinh size-14 rounded-full p-0!" aria-label={playing ? "Tạm dừng" : label}>
          <Icon name={playing ? "pause" : "play"} className="size-7" />
        </button>
        <input type="range" min={0} max={length || 1} step={0.1} value={time} aria-label="Vị trí trong đoạn nghe"
          onChange={(e) => { ref.current!.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }}
          className="h-11 min-w-0 flex-1 accent-bang" />
        <button type="button" onClick={() => { ref.current!.currentTime = 0; void ref.current!.play().catch(() => setFailed(true)); }}
          className="nut nut-vien size-12 p-0!" aria-label="Nghe lại từ đầu"><Icon name="replay" /></button>
      </div>
      <div className="mt-3 flex items-center gap-2" role="group" aria-label="Tốc độ đọc">
        <span className="mr-1 text-chu-phu">Tốc độ</span>
        {SPEEDS.map((s) => (
          <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)}
            className="min-h-11 rounded-o border border-vien px-3 tabular-nums aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:font-semibold aria-pressed:text-white">
            {String(s).replace(".", ",")}×
          </button>
        ))}
      </div>
      {failed && (
        <p role="alert" className="mt-3 font-semibold text-sai">
          Chưa tải được đoạn nghe. <button type="button" className="underline underline-offset-4" onClick={() => { setFailed(false); ref.current!.load(); }}>Tải lại</button>
        </p>
      )}
    </div>
  );
}
