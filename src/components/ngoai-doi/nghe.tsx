"use client";
import { useEffect, useRef, useState } from "react";
import type { Place } from "@content/ngoai-doi.ts";
import type { ScriptLine } from "@/lib/ngoai-doi.ts";
import { clock, PLACE_NAME } from "@/lib/labels.ts";
import { NOISE_LEVELS, openField, SPEEDS, SPEED_NAME, type Field } from "@/lib/tieng-on.ts";
import { Dictionary, LookupButton, Tap } from "../reader.tsx";
import { Icon } from "../ui.tsx";
import { Scenery } from "./canh.tsx";

const NORMAL = SPEEDS.indexOf(1);

/** Máy phát của một cảnh ngoài đời: người học tự kéo mức ồn và tốc độ. Lần mở nào cũng bắt đầu không ồn, và nút tắt ồn luôn nằm cạnh nút Nghe. */
export function Listen({ src, duration, place, script, children }: { src: string; duration: number; place: Place; script: ScriptLine[] | null; children: React.ReactNode }) {
  const el = useRef<HTMLAudioElement>(null), field = useRef<Field | null>(null), until = useRef(Infinity);
  const [level, setLevel] = useState(0), [speed, setSpeed] = useState(NORMAL);
  const [playing, setPlaying] = useState(false), [time, setTime] = useState(0), [failed, setFailed] = useState(false);
  useEffect(() => () => { field.current?.close(); field.current = null; }, []);

  const play = (from?: number, to = Infinity) => {
    const a = el.current!;
    if (!field.current) { field.current = openField(a, place); field.current?.level(level); }
    until.current = to; setFailed(false);
    if (from !== undefined) a.currentTime = from; else if (a.ended || a.currentTime >= duration - 0.3) a.currentTime = 0;
    a.playbackRate = SPEEDS[speed];
    void a.play().catch(() => setFailed(true));
  };
  const noise = (n: number) => { setLevel(n); field.current?.level(n); };
  const pace = (n: number) => { setSpeed(n); if (el.current) el.current.playbackRate = SPEEDS[n]; };
  const seek = (to: number) => { until.current = Infinity; if (el.current) el.current.currentTime = to; setTime(to); };
  const harder = level === 0 ? 2 : Math.min(level + 1, NOISE_LEVELS.length - 1);

  return (
    <>
      <audio ref={el} src={src} preload="auto" onPlay={() => { setPlaying(true); field.current?.run(true); }} onPause={() => { setPlaying(false); field.current?.run(false); }}
        onEnded={() => { setPlaying(false); field.current?.run(false); }} onError={() => setFailed(true)}
        onTimeUpdate={(e) => { const t = e.currentTarget.currentTime; setTime(t); if (t >= until.current) { until.current = Infinity; e.currentTarget.pause(); } }} />
      <section aria-label="Máy phát" className="giay sticky top-[5.4rem] z-10 mt-8 px-4 pb-4 pt-2 sm:px-6">
        <div className="flex items-center gap-3 font-semibold tabular-nums">
          <span>{clock(time)}</span>
          <input type="range" aria-label="Vị trí nghe" aria-valuetext={clock(time)} className="thanh-nghe h-11 min-w-0 flex-1" style={fill(time / duration)} min={0} max={duration} step={0.1} value={Math.min(time, duration)} onChange={(e) => seek(e.currentTarget.valueAsNumber)} />
          <span>{clock(duration)}</span>
        </div>
        <div className="mx-auto grid max-w-md grid-cols-[2fr_3fr] gap-3">
          <button type="button" className="nut nut-chinh px-3!" onClick={() => (playing ? el.current!.pause() : play())}><Icon name={playing ? "pause" : "play"} />{playing ? "Dừng" : failed ? "Thử lại" : "Nghe"}</button>
          <button type="button" className="nut nut-vien px-3!" disabled={level === 0} onClick={() => noise(0)}><Icon name="mute" />{level === 0 ? "Đang không ồn" : "Tắt tiếng ồn"}</button>
        </div>
        {failed && <p role="alert" className="mt-2 text-center">Chưa phát được tiếng. Bạn bấm Thử lại nhé.</p>}
      </section>

      <section className="giay to-giay mt-6 grid items-center gap-x-8 gap-y-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" aria-label="Độ khó">
        <Scenery place={place} level={level} />
        <div className="grid gap-5">
          <Dial label="Tiếng ồn" names={NOISE_LEVELS} value={level} onChange={noise} hint={level === 0 ? "Bài luôn mở ra ở mức này. Nghe được rồi hãy kéo lên." : PLACE_NAME[place].noise} />
          <Dial label="Tốc độ" names={SPEED_NAME} value={speed} onChange={pace} hint={speed === NORMAL ? "Đúng nhịp nói lúc ghi." : `Bằng ${Math.round(SPEEDS[speed] * 100)}% nhịp nói lúc ghi.`} />
        </div>
      </section>

      {children}

      {script && (
        <Dictionary>
          <section className="giay to-giay hien mt-8">
            <div className="flex flex-wrap items-center justify-between gap-x-4"><h2 className="text-2xl">Lời thoại</h2><LookupButton /></div>
            <p className="text-chu-phu">Chỗ tô vàng là chỗ hay nghe nhầm. Bấm nút bên cạnh để nghe lại đúng câu đó.</p>
            <ol className="danh-sach mt-2">
              {script.map((l) => (
                <li key={l.from} className="flex gap-3 py-4 sm:gap-4">
                  <button type="button" className="nut nut-vien nut-tron shrink-0 self-start" aria-label={`Nghe lại câu của ${l.name}`} onClick={() => play(l.from, l.to - 0.25)}><Icon name="play" /></button>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-bang">{l.name}</p>
                    <p lang="en" className="text-lg leading-relaxed"><Marked line={l} /></p>
                    {l.traps.map((t) => (
                      <p key={t.said} className="mt-2 rounded-2xl bg-phan/15 px-3 py-2"><strong lang="en" className="font-en">{t.said}</strong> dễ nghe ra <span lang="en" className="font-en italic">{t.heard}</span>. {t.why}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            {level < NOISE_LEVELS.length - 1 && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t-2 border-ke pt-5">
                <button type="button" className="nut nut-vien" onClick={() => { noise(harder); play(0); }}>Nghe lại ở mức “{NOISE_LEVELS[harder].toLowerCase()}”</button>
                <p className="min-w-0 flex-1 basis-60 text-chu-phu">Đã biết lời rồi thì thử lại giữa tiếng ồn, tai sẽ quen dần với chỗ bị che mất.</p>
              </div>
            )}
          </section>
        </Dictionary>
      )}
    </>
  );
}

const fill = (part: number) => ({ "--da": `${Math.min(1, part) * 100}%` }) as React.CSSProperties;

function Dial({ label, names, value, onChange, hint }: { label: string; names: readonly string[]; value: number; onChange: (n: number) => void; hint: string }) {
  return (
    <label className="block">
      <span className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="font-semibold">{label}</span><strong className="text-bang">{names[value]}</strong></span>
      <input type="range" className="thanh-nghe h-11 w-full" min={0} max={names.length - 1} step={1} value={value} aria-valuetext={names[value]} style={fill(value / (names.length - 1))} onChange={(e) => onChange(e.currentTarget.valueAsNumber)} />
      <span className="block text-sm text-chu-phu">{hint}</span>
    </label>
  );
}

/** Tô những cụm hay nghe nhầm, chữ nào cũng chạm được để tra. */
function Marked({ line: { text, traps } }: { line: ScriptLine }) {
  const cuts = traps.map((t) => ({ at: text.indexOf(t.said), long: t.said.length })).sort((a, b) => a.at - b.at);
  const out: React.ReactNode[] = [];
  let from = 0;
  for (const c of cuts) {
    if (c.at < from) continue;
    out.push(<Tap key={from} text={text.slice(from, c.at)} />, <mark key={`m${c.at}`} className="rounded-md bg-phan/60 px-0.5 text-chu"><Tap text={text.slice(c.at, c.at + c.long)} /></mark>);
    from = c.at + c.long;
  }
  return <>{out}<Tap key="cuoi" text={text.slice(from)} /></>;
}
