"use client";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_EVENT, THEME_KEY } from "@/lib/nen.ts";

export type ThemePref = "may" | "sang" | "toi";

export const isNight = () => document.documentElement.dataset.nen === "toi";
export const getThemePref = (): ThemePref => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "sang" || saved === "toi") return saved;
  } catch { /* trình duyệt chặn lưu */ }
  return "may";
};
export const onTheme = (run: () => void) => { window.addEventListener(THEME_EVENT, run); return () => window.removeEventListener(THEME_EVENT, run); };

function applyTheme(pref: ThemePref) {
  try {
    if (pref === "may") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, pref);
  } catch { /* trình duyệt chặn lưu thì chỉ đổi cho lần này */ }
  const resolved = pref === "may" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "toi" : "sang") : pref;
  document.documentElement.dataset.nen = resolved;
  window.dispatchEvent(new Event(THEME_EVENT));
}

function useSystemThemeSync() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      if (getThemePref() !== "may") return;
      document.documentElement.dataset.nen = mq.matches ? "toi" : "sang";
      window.dispatchEvent(new Event(THEME_EVENT));
    };
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
}

export function ThemeToggle({ className }: { className: string }) {
  useSystemThemeSync();
  const night = useSyncExternalStore(onTheme, isNight, () => false);
  const flip = () => applyTheme(night ? "sang" : "toi");
  return (
    <button type="button" className={className} onClick={flip} aria-pressed={night} aria-label="Nền tối">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {night ? <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" fill="currentColor" /> : <><circle cx="12" cy="12" r="4.2" fill="currentColor" /><path d="M12 2.5v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4" /></>}
      </svg>
    </button>
  );
}

const CHOICES: { value: ThemePref; label: string }[] = [
  { value: "may", label: "Theo máy" },
  { value: "sang", label: "Nền sáng" },
  { value: "toi", label: "Nền tối" },
];

export function ThemeChoice() {
  useSystemThemeSync();
  const pref = useSyncExternalStore(onTheme, getThemePref, () => "may" as ThemePref);
  return (
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chọn nền hiển thị">
      {CHOICES.map((c) => {
        const active = pref === c.value;
        return (
          <button
            key={c.value}
            type="button"
            aria-pressed={active}
            onClick={() => applyTheme(c.value)}
            className={`min-h-11 rounded-o border px-4 text-sm font-semibold ${active ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"}`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
