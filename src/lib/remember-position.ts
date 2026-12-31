import { useEffect, useState, type RefObject } from "react";

export async function savePosition(url: string, seconds: number) {
  const r = await fetch(url, { method: "POST", body: JSON.stringify(seconds), headers: { "Content-Type": "application/json" }, keepalive: true });
  if (r.status !== 204) throw new Error();
}

/** Mở lại đúng chỗ đang nghe, rồi lưu mỗi 5 giây, khi dừng, khi tua và khi rời trang. Trả về `true` nếu lần lưu gần nhất bị hỏng. */
export function useRememberPosition(media: RefObject<HTMLMediaElement | null>, url: string, start: number): boolean {
  const [unsaved, setUnsaved] = useState(false);
  useEffect(() => {
    const el = media.current;
    if (!el) return;
    // Tua về giây 0 khi chưa xem gì sẽ làm mất ảnh bìa của video.
    if (start > 0 || el.currentTime > 0) el.currentTime = start;
    let last = start;
    function save() {
      const pos = el!.ended ? 0 : el!.currentTime;
      if (Math.abs(pos - last) < 0.05) return;
      last = pos;
      savePosition(url, pos).then(() => setUnsaved(false)).catch(() => { last = -1; setUnsaved(true); });
    }
    const tick = setInterval(() => { if (!el.paused) save(); }, 5000);
    const hide = () => { if (document.hidden) save(); };
    document.addEventListener("visibilitychange", hide);
    el.addEventListener("pause", save);
    el.addEventListener("seeked", save);
    el.addEventListener("ended", save);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", hide);
      el.removeEventListener("pause", save);
      el.removeEventListener("seeked", save);
      el.removeEventListener("ended", save);
      save();
    };
  }, [media, url, start]);
  return unsaved;
}
