import { useSyncExternalStore } from "react";

/** Một lựa chọn nhỏ chỉ nhớ trên máy này: tiếng hiệu, cỡ chữ, đồ của capybara. Trình duyệt chặn lưu thì vẫn dùng được trong lần mở này. */
export function onDevice<T extends string>(key: string, first: T, allowed: readonly T[]) {
  const watching = new Set<() => void>();
  let now: T | undefined;
  const get = (): T => {
    if (now !== undefined) return now;
    try { const saved = localStorage.getItem(key) as T | null; now = saved !== null && allowed.includes(saved) ? saved : first; } catch { now = first; }
    return now;
  };
  const set = (value: T) => {
    now = value;
    try { localStorage.setItem(key, value); } catch { /* chỉ mất phần ghi nhớ */ }
    watching.forEach((f) => f());
  };
  const watch = (f: () => void) => { watching.add(f); return () => void watching.delete(f); };
  return { get, set, use: () => useSyncExternalStore(watch, get, () => first) };
}
