"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function GradeButton({ id, count }: { id: string; count: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  async function go() {
    setBusy(true); setError(undefined);
    try {
      const r = await fetch(`/api/thi/${id}/cham`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      if (!r.ok) setError((await r.json()).error);
      router.refresh();
    } catch { setError("Chưa gửi được vì mất mạng. Bạn bấm lại khi có mạng."); } finally { setBusy(false); }
  }
  return (
    <div>
      <button type="button" className="nut nut-chinh" disabled={busy} onClick={() => void go()}>{busy ? `AI đang đọc ${count} câu, khoảng một phút…` : `Nhờ AI chấm ${count} câu`}</button>
      {error && <p role="alert" className="mt-2 font-semibold text-sai">{error}</p>}
    </div>
  );
}
