"use client";
import { useState } from "react";
import { saveStory } from "./actions.ts";

export function Save({ slug, saved, title }: { slug: string; saved: boolean; title: string }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = saved ? "Bỏ lưu" : "Lưu";
  return <button type="button" aria-label={`${label} truyện ${title}`} aria-pressed={saved}
    className="chip gap-2" disabled={busy}
    onClick={async () => {
      setBusy(true);
      setFailed(false);
      try { await saveStory(slug, !saved); } catch { setFailed(true); } finally { setBusy(false); }
    }}>
    <svg width="18" height="22" stroke="currentColor" strokeWidth="2" fill={saved ? "currentColor" : "none"} aria-hidden><path d="M2 2h14v17L9 14l-7 5Z"/></svg>
    {busy ? "Đang lưu…" : failed ? "Thử lại" : label}
  </button>;
}
