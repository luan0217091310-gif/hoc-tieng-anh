"use client";
import { useEffect, useRef, useState } from "react";
import { clock, type Reply, type Round } from "@/lib/fluency.ts";
import { keepTake } from "@/lib/ban-thu.ts";
import { StudyBar } from "../khung-hoc.tsx";
import { Art } from "../tranh.tsx";
import { playSound } from "../player/audio.tsx";
import { micProblem, record, type Recording } from "../practice/recorder.ts";
import { LiveWave } from "../practice/wave.tsx";
import { Times } from "./choose.tsx";
import type { Archive } from "./replay.tsx";

type Props = {
  audio?: string; round: Round; archive: Archive; duration: number;
  update: (changes: Partial<Round>) => void; finish: (reply: Reply) => void; storageError: () => void;
};
export function Answer({ audio, round, duration, archive, update, finish, storageError }: Props) {
  const [phase, setPhase] = useState<"ready" | "listen" | "opening" | "record" | "saving">("ready");
  const [error, setError] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const live = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const halt = useRef<(() => void) | null>(null);
  const mic = useRef<Recording | null>(null);
  const limit = audio ? round.limit : round.timed ? duration : 0;
  const { typing, draft } = round;
  useEffect(() => {
    live.current = true;
    return () => { live.current = false; clearInterval(timer.current); halt.current?.(); mic.current?.stop(); };
  }, []);

  async function capture() {
    setError(""); setElapsed(0); setPhase("opening");
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        setPhase("ready"); setError("Chưa dùng được micro. Mở trang qua HTTPS hoặc trên máy chạy trang, rồi cho phép micro cạnh thanh địa chỉ.");
        return;
      }
      const rec = await record();
      if (!live.current) rec.stop();
      else {
        mic.current = rec; setPhase("record");
        const start = performance.now();
        timer.current = setInterval(() => {
          const seconds = Math.floor((performance.now() - start) / 1000);
          setElapsed(seconds);
          if (limit && seconds >= limit) rec.stop();
        }, 100);
      }
      const clip = await rec.result;
      clearInterval(timer.current); mic.current = null;
      if (clip) URL.revokeObjectURL(clip.url);
      if (!live.current) return;
      if (!clip?.blob) {
        setPhase("ready"); setError("Chưa nghe thấy tiếng. Bạn nói gần micro hơn rồi thử lại.");
        return;
      }
      setPhase("saving");
      const at = Date.now();
      archive.recent.set(at, clip.blob);
      if (!await keepTake({ line: archive.line, at, score: null, blob: clip.blob })) storageError();
      if (live.current) finish({ recorded: at, seconds: clip.seconds, text: "" });
    } catch (e) {
      clearInterval(timer.current); mic.current = null;
      if (live.current) { setError(micProblem(e)); setPhase("ready"); }
    }
  }

  function listen(andRecord: boolean) {
    setError(""); setPhase("listen");
    halt.current = playSound({ audio }, 1, (failed) => {
      if (!live.current) return;
      if (failed) setError("Chưa phát được câu hỏi. Kiểm tra mạng rồi nghe lại nhé.");
      if (!failed && andRecord) void capture();
      else setPhase("ready");
    });
  }
  const ready = phase === "ready";
  const busy = phase === "opening" || phase === "saving";
  return (
    <>
      <section className="khung mb-auto max-w-3xl! space-y-5 pb-8" aria-label="Trả lời">
        {phase === "record" && mic.current ? <div className="giay to-giay">
          <LiveWave key={limit ? 0 : Math.floor(elapsed / 60)} level={mic.current.level} scale={limit || 60} />
        </div> : <div className="giay to-giay space-y-4">
          {typing ? <>
            {audio && <button className="nut nut-vien" disabled={!ready} onClick={() => listen(false)}>Nghe câu hỏi</button>}
            <label className="block font-semibold">Câu trả lời của bạn
              <textarea className="mt-2 block font-normal" lang="en" rows={audio ? 3 : 6} value={draft} maxLength={4000}
                onChange={(e) => update({ draft: e.target.value })} />
            </label>
            <p className="text-chu-phu">Khi gõ, bạn không cần canh giờ.</p>
          </> : <>
            {audio ? <fieldset disabled={!ready}><Times limit={round.limit} change={(n) => update({ limit: n })} /></fieldset>
              : <div className="flex items-center justify-between gap-3">
                  <label className="flex min-h-11 items-center gap-3 font-semibold">
                    <input type="checkbox" className="size-5 shrink-0" disabled={!ready} checked={round.timed} onChange={(e) => update({ timed: e.target.checked })} />
                    Tự dừng sau {clock(duration)}
                  </label>
                  <Art name="o-dong-ho" className="h-16 w-auto" />
                </div>}
            <p className="text-chu-phu">{audio ? "Câu hỏi dứt thì micro bắt đầu thu. " : ""}Bản thu chỉ lưu trên máy này.</p>
          </>}
        </div>}
        {error && <p role="alert" className="font-semibold text-sai">{error}</p>}
      </section>
      <StudyBar>
        {ready && <button className="noi min-h-11 px-1" onClick={() => { setError(""); update({ typing: !typing }); }}>{typing ? "Dùng micro" : "Gõ thay"}</button>}
        {phase === "record" && <span role="timer" className="text-xl font-semibold tabular-nums">{clock(limit ? Math.max(0, limit - elapsed) : elapsed)}</span>}
        {phase === "listen" && <span role="status">Đang đọc câu hỏi…</span>}
        {phase === "listen" ? <button className="nut nut-vien ml-auto" onClick={() => { halt.current?.(); setPhase("ready"); }}>Dừng nghe</button>
          : phase === "record" ? <button className="nut nut-chinh ml-auto" onClick={() => mic.current?.stop()}>Nói xong</button>
          : typing ? <button className="nut nut-chinh ml-auto" disabled={!draft.trim()} onClick={() => finish({ text: draft.trim() })}>Trả lời</button>
          : <button className="nut nut-chinh ml-auto" disabled={busy} onClick={() => audio ? listen(true) : void capture()}>
              {phase === "opening" ? "Đang mở micro…" : phase === "saving" ? "Đang lưu…" : audio ? "Nghe và trả lời" : "Bắt đầu thu"}
            </button>}
      </StudyBar>
    </>
  );
}
