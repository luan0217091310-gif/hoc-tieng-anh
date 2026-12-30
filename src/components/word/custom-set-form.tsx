"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function CustomSetForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [raw, setRaw] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [skipped, setSkipped] = useState<string[]>([]);

  const lineCount = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).length;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSkipped([]);
    try {
      const r = await fetch("/api/bo-tu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, raw }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data.error ?? "Chưa tạo được bộ từ.");
        return;
      }
      if (data.skipped?.length) setSkipped(data.skipped);
      router.push(`/tu-vung/${data.set.id}`);
      router.refresh();
    } catch {
      setError("Đang mất mạng, bạn thử lại nhé.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 rounded-khoi border border-ke bg-mat p-4 sm:p-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="ten-bo-tu" className="mb-1 block font-semibold">Tên bộ từ</label>
          <input
            id="ten-bo-tu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder="Ví dụ: Từ vựng họp tuần này"
          />
        </div>
        <div>
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="danh-sach-tu" className="font-semibold">Dán danh sách từ (mỗi dòng một từ)</label>
            <span className="text-sm text-chu-phu tabular-nums">{lineCount} dòng</span>
          </div>
          <textarea
            id="danh-sach-tu"
            rows={6}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder={"schedule\ndeadline | hạn chót | We met the deadline. | Chúng tôi kịp hạn chót.\nreliable | đáng tin cậy"}
          />
          <p className="mt-1 text-sm text-chu-phu">
            Chỉ cần dán từ tiếng Anh (máy tự tra nghĩa và câu ví dụ), hoặc viết rõ: <code>từ | nghĩa | câu ví dụ | dịch câu</code>.
          </p>
        </div>
        {error && <p role="alert" className="font-semibold text-sai">{error}</p>}
        {skipped.length > 0 && (
          <p className="text-sm text-chu-phu">Đã bỏ qua {skipped.length} dòng chưa nhận ra từ.</p>
        )}
        <button type="submit" disabled={busy || !name.trim() || lineCount === 0} className="nut nut-chinh">
          {busy ? "Đang tạo bộ từ…" : "Tạo bộ từ"}
        </button>
      </div>
    </form>
  );
}

export function DeleteCustomSetButton({ id, name, count }: { id: string; name: string; count: number }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
  }, [confirming]);

  async function remove() {
    setBusy(true);
    setError("");
    try {
      const r = await fetch(`/api/bo-tu/${id}`, { method: "DELETE" });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data.error ?? "Chưa xóa được bộ từ này.");
        return;
      }
      router.push("/tu-vung/cua-toi");
      router.refresh();
    } catch {
      setError("Đang mất mạng, bạn thử lại sau nhé.");
    } finally {
      setBusy(false);
    }
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => { setError(""); setConfirming(true); }}
        aria-label={`Xóa bộ từ ${name}`}
        className="nut nut-vien text-sai!"
      >
        Xóa bộ từ này
      </button>
    );
  }

  return (
    <div role="region" aria-label={`Xác nhận xóa bộ từ ${name}`} className="w-full rounded-khoi border border-sai/40 bg-mat p-4">
      <p className="font-semibold">Xóa bộ từ “{name}” ({count} từ)?</p>
      <p className="mt-1 text-sm text-chu-phu">Bộ từ tự tạo này sẽ bị xóa khỏi tài khoản và không hoàn tác được. Các từ bạn đã lưu vào Từ của tôi vẫn giữ nguyên.</p>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-sai">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-3">
        <button ref={cancelRef} type="button" disabled={busy} onClick={() => setConfirming(false)} className="nut nut-vien">
          Quay lại
        </button>
        <button type="button" disabled={busy} onClick={() => void remove()} className="nut bg-sai text-white hover:opacity-90">
          {busy ? "Đang xóa…" : "Xác nhận xóa"}
        </button>
      </div>
    </div>
  );
}
