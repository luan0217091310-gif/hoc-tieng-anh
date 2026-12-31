"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { keepTake, takesOf, type Take } from "@/lib/ban-thu.ts";
import type { VoiceKit } from "@/lib/kho.ts";
import type { ShadowLine } from "@/lib/practice.ts";
import { LIMITS, type Judged } from "@/lib/pronounce.ts";
import { playSound, SoundPlayer } from "../player/audio.tsx";
import { justFinished } from "../player/celebrate.tsx";
import { Buddy } from "../player/buddy.tsx";
import { Icon } from "../ui.tsx";
import { Before } from "./before.tsx";
import { Bar, Frame, post } from "./frame.tsx";
import { useJudge } from "./judge.ts";
import { decode, micProblem, record, type Clip, type Recording } from "./recorder.ts";
import { clarity, Report } from "./report.tsx";
import { LiveWave, Wave } from "./wave.tsx";

type Playing = "mau" | "ban" | null;
/** Vừa hiện ra thì cuộn vừa đủ để thanh nút phía dưới không che sóng tiếng. */
const show = (el: HTMLElement | null) => { el?.scrollIntoView({ block: "nearest" }); };

export function Shadow({ owner, setId, title, lines, start, kit }: { /** Phân biệt bản thu khi nhiều người dùng chung một máy. */ owner: string; setId: string; title: string; lines: ShadowLine[]; start: number; kit: VoiceKit | null }) {
  const router = useRouter();
  const [at, setAt] = useState(start);
  const [together, setTogether] = useState(false);
  const [phase, setPhase] = useState<"cho" | "mo" | "thu" | "cham">("cho");
  const [mine, setMine] = useState<Clip | null>(null);
  const [model, setModel] = useState<Clip | null>(null);
  const [judged, setJudged] = useState<Judged | null>(null);
  const [problem, setProblem] = useState<string>();
  const [playing, setPlaying] = useState<Playing>(null);
  const [saving, setSaving] = useState(false);
  const recording = useRef<Recording | null>(null);
  const halt = useRef<(() => void) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const live = useRef(true);
  const { state, turnOn, judge } = useJudge(kit?.version ?? null);
  const line = lines[at];
  const place = `${owner}/${setId}/${at}`;
  const [old, setOld] = useState<Take[]>([]);
  const level = useCallback(() => recording.current?.level() ?? 0, []);
  useEffect(() => { let on = true; setOld([]); void takesOf(place).then((list) => { if (on) setOld(list); }); return () => { on = false; }; }, [place]);

  const silence = () => { halt.current?.(); halt.current = null; setPlaying(null); };

  useEffect(() => {
    live.current = true;
    return () => { live.current = false; clearTimeout(timer.current); recording.current?.stop(); halt.current?.(); };
  }, []);

  // Giải mã câu mẫu để vẽ sóng. Câu chưa có tệp ghi sẵn thì chỉ có bản của người học.
  useEffect(() => {
    setModel(null);
    const url = line.sound.audio;
    if (!url) return;
    const stop = new AbortController();
    fetch(url, { signal: stop.signal }).then((r) => r.arrayBuffer()).then((data) => decode(data, url)).then((clip) => { if (!stop.signal.aborted) setModel(clip); }).catch(() => {});
    return () => stop.abort();
  }, [line]);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine.url); }, [mine]);

  function play(which: "mau" | "ban", then?: () => void) {
    if (playing === which && !then) return silence();
    silence();
    setPlaying(which);
    halt.current = playSound(which === "mau" ? line.sound : { audio: mine!.url }, 1, () => { setPlaying(null); then?.(); });
  }

  async function listen() {
    silence();
    setProblem(undefined); setPhase("mo");
    try {
      const r = await record();
      if (!live.current) return r.stop();
      recording.current = r;
      setMine(null); setJudged(null); setPhase("thu");
      const length = model?.seconds ?? 4;
      // Nói đuổi: mẫu phát cùng lúc, tự dừng sau khi mẫu hết. Bình thường thì người học tự bấm dừng.
      if (together) halt.current = playSound(line.sound, 1, () => { timer.current = setTimeout(() => r.stop(), 1500); });
      else timer.current = setTimeout(() => r.stop(), (length * 3 + 4) * 1000);
      const clip = await r.result;
      clearTimeout(timer.current);
      recording.current = null;
      if (!live.current) return;
      if (!clip) { setProblem("Chưa nghe thấy gì. Bạn nói gần micro hơn rồi thử lại."); setPhase("cho"); return; }
      setMine(clip);
      const result = state.step === "ready" ? await grade(clip) : null;
      if (live.current) setPhase("cho");
      if (clip.blob) void keepTake({ line: place, at: Date.now(), score: result?.matched ? result.score : null, blob: clip.blob });
    } catch (error) {
      clearTimeout(timer.current);
      recording.current = null;
      if (live.current) { setProblem(micProblem(error)); setPhase("cho"); }
    }
  }

  async function grade(clip: Clip) {
    setPhase("cham");
    const result = await judge(clip.pcm, line.words);
    if (!live.current) return null;
    setJudged(result); setPhase("cho");
    if (!result) setProblem("Máy chưa chấm được lần này. Bản thu vẫn nghe lại được, bạn bấm micro để thử lại.");
    return result;
  }
  // Bật chấm giọng sau khi đã thu thì chấm luôn bản đang có.
  useEffect(() => { if (state.step === "ready" && mine && !judged && phase === "cho") void grade(mine); }, [state.step]);

  async function go() {
    silence();
    setSaving(true); setProblem(undefined);
    const weak = judged?.matched ? [...new Set(judged.words.flatMap((w) => (w.clear ? [] : w.sounds.filter((s) => s.p < LIMITS.sound).map((s) => s.sound))))].slice(0, 20) : [];
    const reply = await post("/api/nghe-noi/noi", { set: setId, line: at, score: judged?.matched ? judged.score / 100 : null, weak });
    setSaving(false);
    if ("error" in reply) return setProblem(reply.error);
    if (at + 1 >= lines.length) { justFinished(`${setId}-noi`); return router.refresh(); }
    setAt(at + 1); setMine(null); setJudged(null);
    window.scrollTo(0, 0);
  }

  const busy = phase === "mo" || phase === "cham";
  const scale = Math.max(mine?.seconds ?? 0, model?.seconds ?? 0, 1);

  return (
    <Frame title={title} at={at} total={lines.length} bar={
      <Bar>
        {problem && <p role="alert" className="w-full font-semibold text-sai">{problem}</p>}
        <button type="button" className={`nut ml-auto min-w-36 ${mine ? "nut-chinh" : "nut-vien"}`} disabled={saving || phase !== "cho"} onClick={() => void go()}>
          {saving ? "Đang lưu…" : !mine ? "Bỏ qua câu này" : at + 1 < lines.length ? "Câu tiếp theo" : "Xem kết quả"}
        </button>
      </Bar>
    }>
      <main key={at} className="cau-vao khung max-w-3xl! flex-1 space-y-6 pb-28 pt-6 sm:pt-10">
        <div>
          <p lang="en" className="text-2xl leading-snug sm:text-3xl sm:leading-snug">
            {judged?.matched ? judged.words.map((w, i) => (
              <span key={i}>{w.clear ? w.text : <mark className="bg-sai-nhat text-sai underline decoration-2 underline-offset-4">{w.text}</mark>} </span>
            )) : line.en}
          </p>
          <p className="mt-2 text-lg text-chu-phu">{line.vi}</p>
        </div>

        <SoundPlayer sound={line.sound} label="Nghe câu mẫu" />

        <div className="giay p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <button type="button" disabled={busy} onClick={() => (phase === "thu" ? recording.current?.stop() : void listen())}
              className={`nut size-16 shrink-0 rounded-full! p-0! ${phase === "thu" ? "nut-thu" : mine ? "nut-vien" : "nut-chinh"}`} aria-label={phase === "thu" ? "Nói xong" : mine ? "Thu lại" : "Bắt đầu thu"}>
              <Icon name={phase === "thu" ? "stop" : "mic"} className={`size-7 ${phase === "thu" ? "nhip" : ""}`} />
            </button>
            <p className="min-w-0 flex-1 font-semibold" aria-live="polite">
              {phase === "thu" ? (together ? "Nói đuổi theo mẫu, máy tự dừng khi hết câu." : "Đang thu. Nói xong thì bấm nút đỏ.") : phase === "cham" ? "Đang nghe lại từng âm…" : phase === "mo" ? "Đang mở micro…" : judged?.matched ? `${clarity(judged)}. Muốn nói lại thì bấm micro.` : mine ? "Muốn nói lại thì bấm micro." : "Nghe mẫu vài lần, rồi bấm micro và nói theo."}
            </p>
          </div>
          <label className="mt-3 flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={together} disabled={phase !== "cho"} onChange={(e) => setTogether(e.target.checked)} className="size-5 shrink-0 accent-bang" />
            <span>Nói đuổi: mẫu phát cùng lúc với bạn. Nên đeo tai nghe.</span>
          </label>
          {phase === "thu" && <div ref={show} className="hien scroll-mb-32 mt-3 space-y-3 border-t-2 border-ke pt-4">{model && <Wave name="Câu mẫu" tone="mau" clip={model} scale={Math.max(model.seconds * 1.5, 3)} playing={together && playing === null} />}<LiveWave level={level} scale={model ? Math.max(model.seconds * 1.5, 3) : 6} /></div>}
        </div>

        {mine && (
          <section ref={show} className="giay hien scroll-mb-32 space-y-4 p-4 sm:p-5" aria-label="Hai bản tiếng">
            {model && <Wave name="Câu mẫu" tone="mau" clip={model} scale={scale} playing={playing === "mau"} onPlay={() => play("mau")} />}
            <Wave name="Bản của bạn" tone="ban" clip={mine} scale={scale} playing={playing === "ban"} onPlay={() => play("ban")} />
            {model && <button type="button" className="noi inline-flex min-h-11 items-center" onClick={() => play("mau", () => play("ban", () => {}))}>Nghe hai bản liền nhau</button>}
          </section>
        )}

        {mine && old.length > 0 && <Before takes={old} mine={mine} model={model} />}
        {mine && judged && <Report judged={judged} note={line.note} />}
        {kit && state.step !== "ready" && (
          <section className="giay to-giay">
            <h2 className="text-2xl">Chấm phát âm ngay trên máy bạn</h2>
            <p className="mt-1">Tải {kit.megabytes} MB một lần, lần sau dùng luôn. Giọng của bạn không gửi đi đâu.</p>
            {state.step === "loading" ? (
              <div className="mt-3" role="progressbar" aria-label="Đang tải bộ chấm giọng" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(state.done * 100)}>
                <div className="h-3 overflow-hidden rounded-full bg-ke"><div className="h-full origin-left rounded-full bg-cam" style={{ transform: `scaleX(${state.done})` }} /></div>
                <p className="mt-1 text-chu-phu">{state.done < 1 ? `Đã tải ${Math.round(state.done * 100)}%. Bạn cứ nghe và nói trong lúc chờ.` : "Đang khởi động…"}</p>
              </div>
            ) : (
              <>
                {state.step === "failed" && <p role="alert" className="mt-2 font-semibold text-sai">Chưa bật được. Bạn kiểm tra mạng rồi bấm lại; thu và nghe lại vẫn dùng bình thường.</p>}
                <button type="button" className="nut nut-vien mt-3" onClick={turnOn}>{state.step === "failed" ? "Thử lại" : "Bật chấm phát âm"}</button>
              </>
            )}
          </section>
        )}
        {mine && !judged && <p className="text-chu-phu">{line.note}</p>}
      </main>
      <Buddy art={phase === "thu" ? "c-nghe" : judged?.matched && judged.words.every((w) => w.clear) ? "c-dung" : mine ? "c-goc" : "c-noi"} move={judged?.matched && judged.words.every((w) => w.clear) ? "gat-dau" : "ngoi-vao"} />
    </Frame>
  );
}
