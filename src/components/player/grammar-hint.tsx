"use client";

import { useState } from "react";
import { hint } from "@/app/(chinh)/ngu-phap/hint.ts";

export function GrammarHint({ studyId, position }: { studyId: string; position: number }) {
  const [notes, setNotes] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function show() {
    setBusy(true);
    setError("");
    try {
      const note = await hint(studyId, position, notes.length);
      if (note) setNotes([...notes, note]);
      else setError("Câu đã đổi. Tải lại trang để tiếp tục.");
    } catch {
      setError("Chưa tải được gợi ý.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div>
      <div role="status" className="space-y-2">
        {notes.map((note, i) => <p key={note}><strong>Gợi ý {i + 1}.</strong> {note}</p>)}
        {error && <p>{error}</p>}
      </div>
      {notes.length < 2 && <button type="button" className="noi min-h-11" onClick={show} disabled={busy}>
        {busy ? "Đang tải…" : error ? "Thử lại" : notes.length ? "Gợi ý thêm" : "Xem gợi ý"}
      </button>}
    </div>
  );
}
