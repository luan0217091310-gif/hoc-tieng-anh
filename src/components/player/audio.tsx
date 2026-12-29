"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Sound } from "@/lib/study.ts";
import { Icon } from "../ui.tsx";
import { canSpeak, speakLines } from "../voice.ts";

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

export const hasSound = (s: Sound) => !!(s.audio || s.say?.length);

function Speeds({ speed }: { speed: number }) {
  return (
    <div className="mt-3 flex items-center gap-2" role="group" aria-label="Tốc độ đọc">
      <span className="mr-1 text-chu-phu">Tốc độ</span>
      {SPEEDS.map((s) => (
        <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)}
          className="min-h-11 rounded-o border border-vien px-3 tabular-nums aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:font-semibold aria-pressed:text-white">
          {String(s).replace(".", ",")}×
        </button>
      ))}
    </div>
  );
}

/** Đoạn nghe chính của câu hỏi. Chưa có tệp ghi sẵn thì trình duyệt đọc thay. */
export function SoundPlayer({ sound, label }: { sound: Sound; label: string }) {
  return sound.audio ? <AudioPlayer key={sound.audio} src={sound.audio} label={label} /> : <VoicePlayer sound={sound} label={label} />;
}

/** Nút nghe nhỏ, đặt cạnh một câu. */
export function SoundButton({ sound, label }: { sound: Sound; label: string }) {
  const speed = useSyncExternalStore(subscribe, readSpeed, () => 1);
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stop.current?.(), []);
  const toggle = () => {
    if (playing) { stop.current?.(); setPlaying(false); return; }
    stop.current = playSound(sound, speed, () => setPlaying(false));
    setPlaying(true);
  };
  return <button type="button" onClick={toggle} aria-label={playing ? "Dừng" : label} className="nut nut-vien size-11 p-0!"><Icon name={playing ? "stop" : "play"} /></button>;
}

let player: HTMLAudioElement | undefined;
let release: (() => void) | undefined;

/** iPhone chỉ cho tự phát tiếng ở máy phát đã từng chạy sau một cú chạm, nên gọi hàm này ngay khi bấm nút bắt đầu. */
export function primeAudio() {
  player ??= new Audio();
  player.src = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  player.play().catch(() => {});
}

/** Phát một đoạn, trả về hàm dừng. Mỗi lúc chỉ một đoạn. `onEnd` chạy cả khi hỏng, để màn thi không bị kẹt. */
export function playSound(sound: Sound, speed: number, onEnd: (failed?: boolean) => void): () => void {
  release?.();
  let live = true;
  const finish = (failed?: boolean) => { if (live) { live = false; release = undefined; onEnd(failed); } };
  let halt: () => void;
  if (sound.audio) {
    const audio = (player ??= new Audio());
    audio.onended = () => finish();
    audio.onerror = () => finish(true);
    audio.defaultPlaybackRate = speed;
    audio.src = sound.audio;
    audio.play().catch(() => finish(true));
    halt = () => audio.pause();
  } else halt = speakLines(sound.say ?? [], speed, () => finish());
  release = () => { halt(); finish(); };
  return () => { if (live) { live = false; release = undefined; halt(); } };
}

function VoicePlayer({ sound, label }: { sound: Sound; label: string }) {
  const speed = useSyncExternalStore(subscribe, readSpeed, () => 1);
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stop.current?.(), []);
  if (typeof window !== "undefined" && !canSpeak()) return <p className="rounded-khoi border border-ke bg-mat p-4">Câu này chưa có tệp âm thanh và trình duyệt của bạn không tự đọc được. Bạn bấm “Chưa biết” để qua câu này nhé.</p>;
  return (
    <div className="rounded-khoi border border-ke bg-mat p-4">
      <div className="flex items-center gap-4">
        <button type="button" className="nut nut-chinh size-14 rounded-full p-0!" aria-label={playing ? "Dừng" : label}
          onClick={() => { if (playing) { stop.current?.(); setPlaying(false); } else { setPlaying(true); stop.current = speakLines(sound.say ?? [], speed, () => setPlaying(false)); } }}>
          <Icon name={playing ? "stop" : "play"} className="size-7" />
        </button>
        <p className="text-chu-phu">Giọng đọc của trình duyệt, vì câu này chưa có tệp ghi sẵn.</p>
      </div>
      <Speeds speed={speed} />
    </div>
  );
}

function AudioPlayer({ src, label = "Nghe" }: { src: string; label?: string }) {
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
      <Speeds speed={speed} />
      {failed && (
        <p role="alert" className="mt-3 font-semibold text-sai">
          Chưa tải được đoạn nghe. <button type="button" className="underline underline-offset-4" onClick={() => { setFailed(false); ref.current!.load(); }}>Tải lại</button>
        </p>
      )}
    </div>
  );
}
