"use client";
import { useEffect, useRef, useState } from "react";
import type { ClientItem, Reveal } from "@/lib/study.ts";
import { Photo } from "./passage.tsx";
import { ReviewView } from "./review.tsx";

const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;

/** `gone`: câu đã nộp ở nơi khác, `signedOut`: hết phiên. Hai trường hợp này thử lại cũng không lưu được, nên không giữ người học ở lại. */
type Saved = "saved" | "failed" | "gone" | "signedOut";
export type SaveRef = React.RefObject<(() => Promise<Saved>) | null>;

const outcome = (r: Response): Saved => (r.ok ? "saved" : r.status === 404 ? "gone" : r.status === 401 ? "signedOut" : "failed");
const NOTE: Record<Exclude<Saved, "saved">, string> = {
  failed: "Chưa lưu được nháp. Kiểm tra mạng rồi bấm Dừng để thử lại.",
  gone: "Câu này đã làm ở một cửa sổ khác. Bấm Dừng rồi vào lại để làm tiếp.",
  signedOut: "Phiên đăng nhập đã hết. Bấm Dừng để đăng nhập lại, rồi mở lại bài trong cửa sổ này thì chữ vừa viết vẫn còn.",
};

/** Mỗi câu có một hàng đợi ghi, để lần lưu chậm không đè lên chữ vừa gõ. */
function useAutosave(studyId: string, position: number, text: string, off: boolean, flush: SaveRef) {
  const saved = useRef(text);
  const writing = useRef<Promise<Saved> | null>(null);
  const [state, setState] = useState<"" | Saved>("");
  const key = `nhap:${studyId}:${position}`;

  // Nút lùi có thể gỡ màn viết ngay khi đổi lịch sử trong cùng trang.
  useEffect(() => {
    const leave = () => { void flush.current?.(); };
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [flush]);

  useEffect(() => {
    if (off) {
      try { sessionStorage.removeItem(key); } catch { /* Lưu trữ bị chặn. */ }
      return;
    }
    let active = true;
    async function save(): Promise<Saved> {
      while (writing.current) await writing.current;
      if (text === saved.current) return "saved";
      const request = fetch(`/api/hoc/${studyId}/nhap`, {
        method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ position, text }),
      }).then(outcome, (): Saved => "failed");
      writing.current = request;
      const result = await request;
      writing.current = null;
      if (result === "saved") saved.current = text;
      if (active && (result === "saved" || result === "gone")) {
        try { sessionStorage.removeItem(key); } catch { /* Lưu trữ bị chặn. */ }
      }
      if (active) setState(result);
      return result;
    }
    flush.current = save;
    const dirty = text !== saved.current || writing.current;
    if (dirty) setState("");
    try {
      if (dirty) sessionStorage.setItem(key, JSON.stringify({ text, before: saved.current }));
      else sessionStorage.removeItem(key);
    } catch { /* Vẫn lưu lên máy chủ nếu lưu trữ bị chặn. */ }
    const timer = dirty ? setTimeout(save, 1200) : undefined;
    return () => {
      active = false;
      flush.current = null;
      clearTimeout(timer);
    };
  }, [studyId, position, text, off, flush, key]);
  return state;
}

type Props = { flush: SaveRef; studyId: string; position: number; item: ClientItem; text: string; setText: (t: string) => void; review: Reveal["review"] | null; reveal: Reveal | null; busy: boolean };

export function ComposeAnswer({ flush, studyId, position, item, text, setText, review, reveal, busy }: Props) {
  useEffect(() => {
    const key = `nhap:${studyId}:${position}`;
    try {
      const local = sessionStorage.getItem(key);
      if (local !== null) {
        sessionStorage.removeItem(key);
        const draft = JSON.parse(local);
        if (text === draft.before && typeof draft.text === "string") setText(draft.text);
      }
    } catch { /* Vẫn dùng nháp từ máy chủ nếu lưu trữ bị chặn. */ }
  }, [studyId, position]);
  const state = useAutosave(studyId, position, text, !!reveal, flush);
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
            {long && `${words} chữ, nên viết từ ${item.min}`}{long && state && ". "}{state === "saved" ? "Đã lưu nháp" : state && <span role="alert" className="text-sai">{NOTE[state]}</span>}
          </span>
        </span>
        <textarea lang="en" rows={rows} style={{ minHeight: `calc(${rows}lh + 1.5rem)` }} maxLength={6000} value={text} readOnly={busy}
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
