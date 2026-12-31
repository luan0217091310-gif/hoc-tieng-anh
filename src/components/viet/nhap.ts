"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type SaveState = "" | "luu" | "loi" | "mat" | "dang-nhap";
export const SAVE_NOTE: Record<Exclude<SaveState, "">, string> = {
  luu: "Đã lưu",
  loi: "Chưa lưu được vì mất mạng. Chữ vẫn giữ trên máy này, có mạng lại thì tự lưu.",
  mat: "Bài này đã đổi ở một cửa sổ khác. Tải lại trang để xem bản mới.",
  "dang-nhap": "Phiên đăng nhập đã hết. Đăng nhập lại trong cửa sổ này, chữ vừa viết vẫn còn.",
};
type Kept<T> = { at: number; value: T };
/** Bản đã lưu xong trong lần mở trang này. Bấm nút lùi thì trình duyệt đưa lại trang cũ, lấy ở đây mới đúng chữ mới nhất. */
const seen = new Map<string, Kept<unknown>>();
const local = <T,>(key: string): Kept<T> | null => { try { return JSON.parse(localStorage.getItem(key) ?? "null") as Kept<T> | null; } catch { return null; } };
const put = (key: string, kept: Kept<unknown> | null) => { try { if (kept) localStorage.setItem(key, JSON.stringify(kept)); else localStorage.removeItem(key); } catch { /* Bị chặn lưu trên máy thì vẫn lưu lên máy chủ. */ } };

export type Reply = { at: number; [more: string]: unknown };
type Options<T> = { /** Có mã người dùng, để hai tài khoản chung máy không thấy chữ của nhau. */ key: string; at: number; url: string; body: (value: T, viec: string) => unknown };

/**
 * Chữ đang gõ: giữ ngay trên máy, rồi lưu lên máy chủ sau một nhịp hoặc khi rời trang. Lưu xong thì xóa bản trên máy.
 * Bản nào có mốc giờ mới hơn thì dùng bản đó. Các lần gửi xếp hàng, nên lần chậm không đè lên chữ mới.
 */
export function useDraft<T>(first: T, { key, at, url, body }: Options<T>) {
  const [value, setValue] = useState(first);
  const [state, setState] = useState<SaveState>("");
  const now = useRef(first), saved = useRef(JSON.stringify(first)), stamp = useRef(at), queue = useRef<Promise<unknown>>(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /** Gửi bản mới nhất. `viec` khác "luu" thì luôn gửi, kể cả khi chữ chưa đổi. */
  const send = useCallback((viec = "luu"): Promise<Reply | null> => {
    clearTimeout(timer.current);
    const job = queue.current.then(async () => {
      const text = JSON.stringify(now.current);
      if (viec === "luu" && text === saved.current) return null;
      try {
        const r = await fetch(url, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body(now.current, viec)) });
        if (!r.ok) { setState(r.status === 404 ? "mat" : r.status === 401 ? "dang-nhap" : "loi"); return null; }
        const reply = await r.json() as Reply;
        saved.current = text; stamp.current = reply.at;
        seen.set(key, { at: reply.at, value: JSON.parse(text) });
        if (JSON.stringify(now.current) === text) { put(key, null); setState("luu"); } else put(key, { at: reply.at, value: now.current });
        return reply;
      } catch { setState("loi"); return null; }
    });
    queue.current = job;
    return job;
  }, [key, url, body]);

  const change = useCallback((next: T | ((old: T) => T)) => {
    now.current = typeof next === "function" ? (next as (old: T) => T)(now.current) : next;
    setValue(now.current); setState("");
    put(key, { at: stamp.current, value: now.current });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void send(), 900);
  }, [key, send]);

  // Có bản mới hơn bản trang vừa tải thì mở đúng bản đó.
  useEffect(() => {
    const unsent = local<T>(key), done = seen.get(key) as Kept<T> | undefined;
    const best = [unsent, done].find((k) => k && k.at >= at);
    if (unsent && best !== unsent) put(key, null);
    if (!best || JSON.stringify(best.value) === JSON.stringify(now.current)) return;
    now.current = best.value; stamp.current = best.at; setValue(best.value);
    if (best === done) saved.current = JSON.stringify(best.value); else void send();
  }, [key, at, send]);

  useEffect(() => {
    const leave = () => void send(), back = () => void send();
    window.addEventListener("pagehide", leave); window.addEventListener("online", back);
    return () => { window.removeEventListener("pagehide", leave); window.removeEventListener("online", back); leave(); };
  }, [send]);

  /** Máy chủ vừa đổi trạng thái của bài (đã nộp, đã cất): ghi nhận luôn, không gửi lại, và bỏ bản nháp trên máy. */
  const settle = useCallback((next: T, when: number) => {
    clearTimeout(timer.current);
    now.current = next; saved.current = JSON.stringify(next); stamp.current = when; setValue(next);
    seen.set(key, { at: when, value: next }); put(key, null);
  }, [key]);
  return { value, change, send, state, settle };
}
