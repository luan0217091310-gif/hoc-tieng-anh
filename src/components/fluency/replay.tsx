"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { takesOf } from "@/lib/ban-thu.ts";
import { measureSpeech, perMinute, type Reply } from "@/lib/fluency.ts";
import { REVIEWER } from "@/lib/labels.ts";
import { Pair } from "../practice/before.tsx";
import { decode, type Clip } from "../practice/recorder.ts";
import { Wave } from "../practice/wave.tsx";
import { playSound } from "../player/audio.tsx";
import { Paper } from "../tranh.tsx";

export type Archive = { line: string; recent: Map<number, Blob> };

function useClip(archive: Archive, reply: Reply) {
  const [clip, setClip] = useState<Clip | null>();
  const at = reply.recorded;
  useEffect(() => {
    if (!at) return;
    let live = true, url = "";
    async function load(time: number) {
      const blob = archive.recent.get(time) ?? (await takesOf(archive.line)).find((t) => t.at === time)?.blob;
      if (!blob || !live) return null;
      url = URL.createObjectURL(blob);
      return decode(await blob.arrayBuffer(), url);
    }
    void load(at).catch(() => null).then((c) => { if (live) setClip(c); });
    return () => { live = false; if (url) URL.revokeObjectURL(url); };
  }, [archive, at]);
  return clip;
}

function Stats({ clip }: { clip: Clip }) {
  const { pauses, words } = useMemo(() => measureSpeech(clip.pcm), [clip]);
  const [count, setCount] = useState("");
  const own = Number(count) > 0 && Number.isInteger(Number(count));
  return (
    <div className="mt-1">
      <p className="font-semibold tabular-nums">
        {own ? "Theo số bạn đếm" : "Ước tính"} · {perMinute(own ? Number(count) : words, clip.seconds)} từ/phút · {pauses} chỗ ngừng dài
      </p>
      <details>
        <summary className="noi min-h-11 content-center">Tính theo số từ bạn đếm</summary>
        <label className="block max-w-sm">Số từ trong bản thu
          <input className="mt-1" type="number" min={1} step={1} inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} />
        </label>
      </details>
    </div>
  );
}

function One({ reply, clip, name, stats }: { reply: Reply; clip: Clip | null | undefined; name: string; stats?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  if (reply.text) return <>
    <p className="font-semibold">{name} · Đã gõ</p>
    <p className="wrap-anywhere whitespace-pre-wrap" lang="en">{reply.text}</p>
    {stats && <p className="text-chu-phu">Chưa đo tốc độ và khoảng ngừng vì bạn gõ thay.</p>}
  </>;
  if (!clip) return <p role="status">{name} · {clip === null ? "Không tìm thấy bản thu trên máy này." : "Đang mở bản thu…"}</p>;
  return (
    <>
      <Wave name={name} tone="ban" clip={clip} scale={clip.seconds} playing={playing} onPlay={() => {
        if (playing) { stop.current?.(); setPlaying(false); return; }
        setPlaying(true);
        stop.current = playSound({ audio: clip.url }, 1, () => setPlaying(false));
      }} />
      {stats && <Stats clip={clip} />}
    </>
  );
}

export function YourReply({ archive, reply }: { archive: Archive; reply: Reply }) {
  const clip = useClip(archive, reply);
  return <One reply={reply} clip={clip} name="Câu trả lời của bạn" />;
}

export function Comparison({ archive, replies }: { archive: Archive; replies: Reply[] }) {
  const first = useClip(archive, replies[0]);
  const last = useClip(archive, replies[2]);
  return (
    <Paper title="Lần đầu và lần cuối" art="o-podcast">
      {first && last
        ? <Pair old={first} mine={last} names={["Lần đầu", "Lần cuối"]} action="Nghe lần đầu rồi lần cuối"
            notes={[<Stats key="first" clip={first} />, <Stats key="last" clip={last} />]} />
        : <div className="danh-sach mt-4">
            <div className="py-3"><One reply={replies[0]} clip={first} name="Lần đầu" stats /></div>
            <div className="py-3"><One reply={replies[2]} clip={last} name="Lần cuối" stats /></div>
          </div>}
      {(first || last) && <div className="mt-3 border-t border-ke pt-4 text-sm text-chu-phu">
        <p className="font-semibold">{REVIEWER["quy-tac"]}</p>
        <p>Máy đếm khoảng lặng từ 1 giây giữa lúc nói và ước tính số từ theo nhịp âm. Tốc độ tính trên thời lượng đã cắt im lặng ở hai đầu. Tiếng ồn và cách phát âm có thể làm số đo lệch.</p>
      </div>}
    </Paper>
  );
}
