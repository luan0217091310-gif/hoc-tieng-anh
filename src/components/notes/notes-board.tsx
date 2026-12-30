"use client";
import { useState } from "react";
import type { NoteItem, NoteTargetKind } from "@/lib/notes.ts";

type LessonOption = { id: string; title: string; skillLabel: string; level: string };

const KIND_LABEL: Record<NoteTargetKind, string> = {
  chung: "Ghi chú chung",
  bai: "Bài học",
  tu: "Từ vựng",
};

const dateText = (ms: number) =>
  new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export function NotesBoard({ initialNotes, lessons }: { initialNotes: NoteItem[]; lessons: LessonOption[] }) {
  const [notes, setNotes] = useState<NoteItem[]>(initialNotes);
  const [filter, setFilter] = useState<"all" | NoteTargetKind>("all");
  const [targetKind, setTargetKind] = useState<NoteTargetKind>("chung");
  const [lessonId, setLessonId] = useState<string>(lessons[0]?.id ?? "");
  const [word, setWord] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBody, setEditBody] = useState("");

  const filtered = filter === "all" ? notes : notes.filter((n) => n.targetKind === filter);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const pickedLesson = lessons.find((l) => l.id === lessonId);
    const payload = {
      targetKind,
      targetId: targetKind === "bai" ? lessonId : targetKind === "tu" ? word.trim() : "",
      title: targetKind === "bai" ? (pickedLesson?.title ?? "") : targetKind === "tu" ? word.trim() : title.trim(),
      body: body.trim(),
    };
    setSaving(true);
    try {
      const res = await fetch("/api/ghi-chu", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Không lưu được ghi chú.");
        return;
      }
      setNotes((prev) => [data.note, ...prev]);
      setBody("");
      setTitle("");
      if (targetKind === "tu") setWord("");
    } catch {
      setError("Mạng đang trục trặc, bạn thử lại nhé.");
    } finally {
      setSaving(false);
    }
  }

  async function onSaveEdit(id: string) {
    setError("");
    const res = await fetch(`/api/ghi-chu/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ body: editBody.trim() }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Không sửa được ghi chú.");
      return;
    }
    setNotes((prev) => prev.map((n) => (n.id === id ? data.note : n)));
    setEditingId(null);
  }

  async function onDelete(id: string) {
    setError("");
    const res = await fetch(`/api/ghi-chu/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Không xóa được ghi chú.");
      return;
    }
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="mt-6 space-y-10">
      <form onSubmit={onCreate} className="rounded-khoi border border-ke bg-mat p-4 sm:p-6">
        <h2 className="text-lg">Thêm ghi chú mới</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="loai-ghi-chu" className="mb-1 block text-sm font-semibold">Gắn với</label>
            <select id="loai-ghi-chu" value={targetKind} onChange={(e) => setTargetKind(e.target.value as NoteTargetKind)}>
              <option value="chung">Ghi chú chung</option>
              <option value="bai">Bài học</option>
              <option value="tu">Từ vựng</option>
            </select>
          </div>
          {targetKind === "bai" && (
            <div>
              <label htmlFor="chon-bai" className="mb-1 block text-sm font-semibold">Chọn bài học</label>
              <select id="chon-bai" value={lessonId} onChange={(e) => setLessonId(e.target.value)}>
                {lessons.map((l) => (
                  <option key={l.id} value={l.id}>{l.title} ({l.skillLabel} {l.level})</option>
                ))}
              </select>
            </div>
          )}
          {targetKind === "tu" && (
            <div>
              <label htmlFor="tu-ghi-chu" className="mb-1 block text-sm font-semibold">Từ tiếng Anh</label>
              <input id="tu-ghi-chu" lang="en" value={word} onChange={(e) => setWord(e.target.value)} placeholder="Ví dụ: schedule" />
            </div>
          )}
          {targetKind === "chung" && (
            <div>
              <label htmlFor="tieu-de-ghi-chu" className="mb-1 block text-sm font-semibold">Tiêu đề ngắn (không bắt buộc)</label>
              <input id="tieu-de-ghi-chu" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ví dụ: Mẹo nghe Part 2" />
            </div>
          )}
        </div>

        <div className="mt-4">
          <label htmlFor="noi-dung-ghi-chu" className="mb-1 block text-sm font-semibold">Nội dung ghi chú</label>
          <textarea
            id="noi-dung-ghi-chu"
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Viết lại điều bạn cần nhớ..."
          />
        </div>

        {error && <p role="alert" className="mt-3 text-sm font-semibold text-sai">{error}</p>}

        <div className="mt-4">
          <button type="submit" disabled={saving || !body.trim()} className="nut nut-chinh">
            {saving ? "Đang lưu..." : "Lưu ghi chú"}
          </button>
        </div>
      </form>

      <section aria-labelledby="ds-ghi-chu">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="ds-ghi-chu" className="text-xl">Đã lưu ({filtered.length})</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc ghi chú">
            {(["all", "bai", "tu", "chung"] as const).map((k) => {
              const active = filter === k;
              const label = k === "all" ? "Tất cả" : KIND_LABEL[k];
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(k)}
                  className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${active ? "border-bang bg-bang text-white" : "border-ke bg-mat text-chu hover:bg-bang-nhat"}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-4 text-chu-phu">Chưa có ghi chú nào ở mục này.</p>
        ) : (
          <ul className="danh-sach mt-2">
            {filtered.map((n) => (
              <li key={n.id} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-xs font-semibold text-bang">{KIND_LABEL[n.targetKind]}</span>
                    {n.title && (
                      <span className="font-semibold" lang={n.targetKind === "tu" ? "en" : undefined}>{n.title}</span>
                    )}
                  </div>
                  <span className="text-xs text-chu-phu tabular-nums">{dateText(n.updatedAt)}</span>
                </div>

                {editingId === n.id ? (
                  <div className="mt-3 space-y-3">
                    <textarea rows={3} aria-label="Sửa nội dung ghi chú" value={editBody} onChange={(e) => setEditBody(e.target.value)} />
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => onSaveEdit(n.id)} disabled={!editBody.trim()} className="nut nut-chinh">Lưu sửa</button>
                      <button type="button" onClick={() => setEditingId(null)} className="nut nut-vien">Hủy</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="mt-2 whitespace-pre-wrap">{n.body}</p>
                    <div className="mt-2 flex flex-wrap gap-4">
                      <button
                        type="button"
                        className="noi inline-flex min-h-11 items-center text-sm"
                        onClick={() => { setEditingId(n.id); setEditBody(n.body); }}
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-sai underline underline-offset-4"
                        onClick={() => onDelete(n.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
