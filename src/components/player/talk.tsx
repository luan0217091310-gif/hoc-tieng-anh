"use client";
import { useEffect, useRef, useState } from "react";
import type { ClientItem, ClientLine, ClientWork, TalkResult } from "@/lib/study.ts";
import { Tap } from "../reader.tsx";
import { Icon } from "../ui.tsx";
import { playSound, SoundButton } from "./audio.tsx";
import { SpeechInput, useSpeechSupport } from "./speech.tsx";

/** Đóng vai viết như một trang kịch bản: lời đã nói nằm trên, câu kế của bạn là chỗ trống. */
export function TalkAnswer({ studyId, position, item, work, setWork, busy }: { studyId: string; position: number; item: ClientItem; work: ClientWork; setWork: (w: ClientWork) => void; busy: boolean }) {
  const support = useSpeechSupport();
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [unclear, setUnclear] = useState<TalkResult["unclear"]>();
  const [tip, setTip] = useState<TalkResult["tip"]>();
  const [round, setRound] = useState(0);
  const end = useRef<HTMLLIElement>(null);
  const stop = useRef<(() => void) | null>(null);
  const lines = work.lines!;
  const byHand = typing || support !== "ok";
  useEffect(() => () => stop.current?.(), []);

  async function say(said: string, force = false) {
    if (!said.trim() || sending) return;
    setSending(true); setError(undefined);
    try {
      const r = await fetch(`/api/hoc/${studyId}/noi-tiep`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ position, said: said.trim(), force }) });
      const data = await r.json();
      if (!r.ok) return setError(data.error);
      const result = data as TalkResult;
      setUnclear(result.unclear); setTip(result.tip);
      setWork(result.work);
      if (result.unclear) return;
      setText(""); setRound((n) => n + 1);
      const last = result.work.lines!.at(-1) as ClientLine;
      stop.current?.();
      stop.current = playSound(last, 1, () => {});
      requestAnimationFrame(() => end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    } catch { setError("Chưa gửi được vì mất mạng. Câu của bạn vẫn còn, bấm lại khi có mạng."); } finally { setSending(false); }
  }

  return (
    <>
      <div>
        <h2 id="cau-hoi" className="scroll-mt-6 text-xl">Bạn là: {item.you!.charAt(0).toLowerCase() + item.you!.slice(1)}</h2>
        <p className="text-chu-phu">Người nói cùng: {item.partner!.toLowerCase()}. {work.ai ? "AI đóng vai này và trả lời theo câu bạn nói." : "Lời của vai này soạn sẵn, bạn nói theo từng gợi ý."}</p>
      </div>
      {work.notice && (
        <p role="status" className="rounded-khoi border border-ke bg-mat p-4 font-semibold">{work.notice}</p>
      )}
      <ul className="flex flex-wrap gap-x-6 gap-y-1" aria-label="Việc cần làm trong cuộc nói chuyện">
        {item.goals!.map((g, i) => (
          <li key={g} className="flex items-center gap-1.5"><Icon name={work.met?.includes(i) ? "check" : "blank"} className={`size-5 ${work.met?.includes(i) ? "text-dung" : "text-chu-phu"}`} />{g}{work.met?.includes(i) && <span className="sr-only">, đã làm</span>}</li>
        ))}
      </ul>

      <ol className="danh-sach border-y border-ke" aria-live="polite">
        {lines.map((l, i) => (
          <li key={i} className="flex items-start gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className={`text-sm font-semibold ${l.who === "ban" ? "text-bang" : "text-chu-phu"}`}>{l.who === "ban" ? "Bạn" : item.partner}</p>
              <p lang="en" className="text-xl leading-snug"><Tap text={l.text} /></p>
            </div>
            {l.who === "kia" && <SoundButton sound={l} label="Nghe câu này" />}
          </li>
        ))}
        {!work.over && !busy && (
          <li className="py-4" ref={end}>
            <p className="text-sm font-semibold text-bang">Bạn</p>
            <p className="mt-1"><span className="cho-trong w-40 text-xl">&nbsp;</span>{work.hint && <span className="mt-2 block">{work.hint}</span>}</p>
          </li>
        )}
      </ol>

      {tip && (
        <div className="rounded-khoi border border-ke bg-mat p-4" role="status">
          <p className="text-sm text-chu-phu">AI gợi ý cho câu vừa rồi</p>
          <p lang="en" className="text-lg font-semibold">{tip.better}</p><p>{tip.why}</p>
        </div>
      )}
      {!work.over && !busy && (
        <div className="space-y-4">
          {byHand ? (
            <form className="flex flex-wrap gap-3" onSubmit={(e) => { e.preventDefault(); void say(text); }}>
              <input lang="en" aria-label="Câu của bạn" value={text} onChange={(e) => setText(e.target.value)} maxLength={600} autoComplete="off" className="min-w-0 flex-1 basis-60 text-lg!" />
              <button className="nut nut-chinh" disabled={!text.trim() || sending}>{sending ? "Đang chờ trả lời…" : "Nói câu này"}</button>
            </form>
          ) : (
            <>
              <SpeechInput key={round} heard={text ? [text] : []} onHeard={(h) => { setText(h[0] ?? ""); setUnclear(undefined); }} disabled={sending} skippable={false} />
              {text && <button type="button" className="nut nut-chinh w-full sm:w-auto" disabled={sending} onClick={() => void say(text)}>{sending ? "Đang chờ trả lời…" : "Nói câu này"}</button>}
            </>
          )}
          {unclear && (
            <div role="alert" className="rounded-khoi border border-sai bg-sai-nhat p-4">
              <p className="font-semibold text-sai">Câu này chưa nói tới ý cần nói.</p>
              <p>{unclear.hint} Ví dụ: <span lang="en" className="text-lg">{unclear.sample}</span></p>
              <button type="button" className="nut nut-vien mt-3" disabled={sending} onClick={() => void say(text, true)}>Giữ câu của tôi, nói tiếp</button>
            </div>
          )}
          {error && <p role="alert" className="font-semibold text-sai">{error}</p>}
          {support === "ok" && <button type="button" className="noi min-h-11" onClick={() => setTyping(!typing)}>{typing ? "Nói bằng micro" : "Gõ thay vì nói"}</button>}
        </div>
      )}
    </>
  );
}
