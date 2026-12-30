"use client";
import { useSyncExternalStore } from "react";
import { THEME_EVENT, THEME_KEY } from "@/lib/nen.ts";

export const isNight = () => document.documentElement.dataset.nen === "toi";
export const onTheme = (run: () => void) => { window.addEventListener(THEME_EVENT, run); return () => window.removeEventListener(THEME_EVENT, run); };

export function ThemeToggle({ className }: { className: string }) {
  const night = useSyncExternalStore(onTheme, isNight, () => false);
  const flip = () => {
    const next = night ? "sang" : "toi";
    document.documentElement.dataset.nen = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* trình duyệt chặn lưu thì chỉ đổi cho lần này */ }
    window.dispatchEvent(new Event(THEME_EVENT));
  };
  return (
    <button type="button" className={className} onClick={flip} aria-pressed={night} aria-label="Nền tối" title={night ? "Đổi sang nền sáng" : "Đổi sang nền tối"}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {night ? <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" fill="currentColor" /> : <><circle cx="12" cy="12" r="4.2" fill="currentColor" /><path d="M12 2.5v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4" /></>}
      </svg>
    </button>
  );
}
