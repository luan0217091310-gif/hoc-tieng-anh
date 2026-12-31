"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { clock } from "@/lib/labels.ts";
import { useRememberPosition } from "@/lib/remember-position.ts";
import Link from "./di.tsx";
import { Art } from "./tranh.tsx";
import { Icon } from "./ui.tsx";

export type Track = { slug: string; src: string; title: string; duration: number; start: number };
type Radio = {
  track: Track | null; time: number; playing: boolean; failed: boolean; unsaved: boolean; rate: number;
  tune: (t: Track) => void; play: (t: Track) => void; seek: (to: number) => void; setRate: (n: number) => void; leave: (slug: string) => void;
};
const Room = createContext<Radio | null>(null);
export const useRadio = () => useContext(Room)!;

/**
 * Cái đài của cả trang: thẻ âm thanh nằm ở khung chung nên sang trang khác podcast vẫn phát.
 * Vào phòng làm bài hoặc bật tiếng khác thì đài tự dừng.
 */
export function RadioRoom({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState<Track | null>(null);
  const [heard, setHeard] = useState(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [rate, setRateState] = useState(1);
  const wantsPlay = useRef(false);

  // Trang có tiếng khác (truyện, video) bắt đầu phát thì đài nhường.
  useEffect(() => {
    const other = (e: Event) => { if (e.target !== audio.current) audio.current?.pause(); };
    document.addEventListener("play", other, true);
    return () => document.removeEventListener("play", other, true);
  }, []);

  const radio = useMemo<Radio>(() => {
    const seek = (to: number) => { const el = audio.current!; el.currentTime = Math.max(0, Math.min(track!.duration, to)); setTime(el.currentTime); };
    const start = async () => {
      const el = audio.current!;
      setHeard(true); setFailed(false);
      try { await el.play(); } catch (e) { if ((e as Error).name !== "AbortError") setFailed(true); }
    };
    const tune = (t: Track) => { setTrack(t); setTime(t.start); setFailed(false); setHeard(false); };
    return {
      track, time, playing, failed, unsaved, rate, tune, seek,
      play: (t) => {
        if (track?.slug !== t.slug) { audio.current?.pause(); wantsPlay.current = true; tune(t); setHeard(true); return; }
        const el = audio.current!;
        if (!el.paused) return el.pause();
        if (failed) { el.load(); seek(time); }
        if (el.ended || el.currentTime >= t.duration) seek(0);
        void start();
      },
      setRate: (n) => { setRateState(n); if (audio.current) audio.current.playbackRate = n; },
      // Rời trang tập này mà chưa bấm nghe thì cất đài đi.
      leave: (slug) => { if (track?.slug === slug && !heard) setTrack(null); },
    };
  }, [track, time, playing, failed, unsaved, rate, heard]);

  return (
    <Room.Provider value={radio}>
      {children}
      {track && (
        <audio key={track.slug} ref={audio} src={track.src} preload="metadata" onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => { e.currentTarget.playbackRate = rate; if (wantsPlay.current) { wantsPlay.current = false; void e.currentTarget.play().catch(() => setFailed(true)); } }}
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setFailed(true); }} />
      )}
      {track && <Remember key={`nho-${track.slug}`} audio={audio} track={track} onState={setUnsaved} />}
      {track && heard && <MiniBar close={() => { audio.current?.pause(); setTrack(null); }} />}
    </Room.Provider>
  );
}

function Remember({ audio, track, onState }: { audio: React.RefObject<HTMLAudioElement | null>; track: Track; onState: (unsaved: boolean) => void }) {
  const unsaved = useRememberPosition(audio, `/podcast/${track.slug}/vi-tri`, track.start);
  useEffect(() => onState(unsaved), [unsaved, onState]);
  return null;
}

/** Thanh nhỏ ở góc: chỉ hiện khi đã rời trang của tập đang nghe. */
function MiniBar({ close }: { close: () => void }) {
  const { track, time, playing, failed, play, seek } = useRadio();
  const path = usePathname();
  if (!track || path === `/podcast/${track.slug}`) return null;
  return (
    <section aria-label="Podcast đang nghe" className="ngoi-vao fixed inset-x-2 bottom-[calc(5.4rem+env(safe-area-inset-bottom))] z-20 flex items-center gap-2 rounded-[22px] bg-mat py-2 pl-3 pr-2 shadow-[0_5px_0_var(--color-mep),0_14px_30px_var(--color-bong)] md:inset-x-auto md:bottom-5 md:left-5 md:w-[25rem]">
      <Art name="o-podcast" eager className="h-12 w-11" />
      <Link prefetch={false} href={`/podcast/${track.slug}`} className="min-w-0 flex-1 hover:underline">
        <span lang="en" className="block truncate font-semibold">{track.title}</span>
        <span className="block text-sm tabular-nums text-chu-phu">{failed ? "Chưa phát được tiếng" : `${clock(time)} / ${clock(track.duration)}`}</span>
      </Link>
      <button type="button" className="chip shrink-0 px-2.5! text-sm" aria-label="Lùi 5 giây" onClick={() => seek(time - 5)}>−5 s</button>
      <button type="button" className="nut nut-chinh nut-tron shrink-0" aria-label={playing ? "Dừng podcast" : "Nghe tiếp podcast"} onClick={() => play(track)}><Icon name={playing ? "pause" : "play"} /></button>
      <button type="button" className="grid size-11 shrink-0 place-items-center rounded-[14px] hover:bg-ke/60" aria-label="Cất podcast" onClick={close}><Icon name="cross" /></button>
      <span className="pointer-events-none absolute inset-x-5 -bottom-0.5 h-1.5 overflow-hidden rounded-full bg-ke" aria-hidden><span className="block h-full origin-left rounded-full bg-cam" style={{ transform: `scaleX(${Math.min(1, time / track.duration)})` }} /></span>
    </section>
  );
}
