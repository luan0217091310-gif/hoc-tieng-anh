"use client";
import { useState } from "react";
import type { ExamHint } from "@/lib/exam-hint.ts";

type Props = {
  examId: string;
  itemKey: string;
  cached?: ExamHint;
  onLoaded: (key: string, hint: ExamHint) => void;
};

/** Nút xem gợi ý từng câu (chỉ hiện ở chế độ Luyện có gợi ý). Bấm mới gọi máy chủ, không lộ đáp án. */
export function HintBox({ examId, itemKey, cached, onLoaded }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  async function load() {
    if (cached) { setOpen((v) => !v); return; }
    setOpen(true);
    setLoading(true);
    setError(undefined);
    try {
      const r = await fetch(`/api/thi/${examId}/goi-y`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemKey }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Chưa tải được gợi ý.");
      onLoaded(itemKey, data as ExamHint);
    } catch (e) {
      setError(e instanceof TypeError ? "Đang mất mạng, chưa tải được gợi ý." : (e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-3">
      <button type="button" className="noi inline-flex min-h-11 items-center text-sm" aria-expanded={open} onClick={() => void load()}>
        {open && cached ? "Ẩn gợi ý" : "Gợi ý câu này"}
      </button>
      {open && (
        <div className="hien mt-2 rounded-o border border-bang/30 bg-bang-nhat/60 p-4 text-sm">
          {loading ? (
            <p className="text-chu-phu">Đang tải gợi ý…</p>
          ) : error ? (
            <div className="flex flex-wrap items-center gap-3">
              <p role="alert" className="font-semibold text-sai">{error}</p>
              <button type="button" className="noi min-h-11" onClick={() => void load()}>Thử lại</button>
            </div>
          ) : cached ? (
            <div className="space-y-2">
              <p className="font-semibold text-bang">Gợi ý · {cached.point}</p>
              <p>{cached.hint}</p>
              {cached.tips.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-chu-phu">
                  {cached.tips.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
