"use client";
import { useEffect, useRef, useState } from "react";
import type { ClientItem, Reveal } from "@/lib/study.ts";
import { Photo } from "./passage.tsx";
import { ReviewView } from "./review.tsx";

const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;

/** Lưu bản nháp sau khi ngừng gõ một lúc, để thoát ra vào lại vẫn còn. */
function useAutosave(studyId: string, position: number, text: string, off: boolean) {
  const saved = useRef(text);
  const [state, setState] = useState<"" | "saved" | "failed">("");
  useEffect(() => {
    if (off || text === saved.current) return;
    setState("");
    const timer = setTimeout(async () => {
      try {
        const r = await fetch(`/api/hoc/${studyId}/nhap`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ position, text }) });
        if (r.ok) saved.current = text;
        setState(r.ok ? "saved" : "failed");
      } catch { setState("failed"); }
    }, 1200);
    return () => clearTimeout(timer);
  }, [studyId, position, text, off]);
  return state;
}

type Props = { studyId: string; position: number; item: ClientItem; text: string; setText: (t: string) => void; review: Reveal["review"] | null; reveal: Reveal | null; busy: boolean };

export function ComposeAnswer({ studyId, position, item, text, setText, review, reveal, busy }: Props) {
  const state = useAutosave(studyId, position, text, busy);
  const words = wordCount(text);
  const long = item.min! > 5;
  const rows = long ? Math.min(16, Math.max(7, Math.round(item.min! / 12))) : 2;
  return (
    <>
      <h2 id="cau-hoi" className="scroll-mt-6 text-xl">{item.ask}</h2>
      {item.image && <Photo image={item.image} />}
      {item.cue && <p lang="en" className="text-xl leading-snug">{item.cue}</p>}
      {item.words && <p className="text-lg">Dùng hai chữ: {item.words.map((w, i) => <span key={w}>{i > 0 && ", "}<strong lang="en">{w}</strong></span>)}</p>}
      {item.points!.length > 0 && !review && !reveal && (
        <div><p className="font-semibold">Bài nên có:</p><ul className="list-disc pl-6">{item.points!.map((p) => <li key={p}>{p}</li>)}</ul></div>
      )}
      <label className="block">
        <span className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="font-semibold">Bài của bạn</span>
          <span className="text-sm text-chu-phu tabular-nums" aria-live="polite">
            {long && `${words} chữ, nên viết từ ${item.min}`}{long && state && ". "}{state === "saved" ? "Đã lưu nháp" : state === "failed" ? "Chưa lưu được nháp, đang mất mạng" : ""}
          </span>
        </span>
        <textarea lang="en" rows={rows} style={{ minHeight: `calc(${rows}lh + 1.5rem)` }} maxLength={6000} value={text} readOnly={busy && !!reveal}
          onChange={(e) => setText(e.target.value)} autoCapitalize="sentences" autoCorrect="off" autoComplete="off" spellCheck={false} className="field-sizing-content text-lg! leading-relaxed" />
      </label>
      {reveal?.review ? <ReviewView review={reveal.review} title="Góp ý sau khi nộp" /> : review && <ReviewView review={review} title="Tự sửa trước đã" />}
      {review && !reveal && <p>Sửa ngay trong ô ở trên rồi nộp. Cách sửa và bài mẫu sẽ mở ra sau khi nộp.</p>}
      {reveal?.answers && <ModelAnswer text={reveal.answers[0]} explain={reveal.explain} />}
    </>
  );
}

export function ModelAnswer({ text, explain, children }: { text: string; explain: string; children?: React.ReactNode }) {
  return (
    <section className="rounded-khoi border border-ke bg-mat p-5">
      <div className="flex items-center justify-between gap-4"><h3 className="text-lg">Một bài mẫu</h3>{children}</div>
      <p lang="en" className="mt-2 whitespace-pre-line text-lg leading-relaxed">{text}</p>
      <p className="mt-3 border-t border-ke pt-3">{explain}</p>
    </section>
  );
}
