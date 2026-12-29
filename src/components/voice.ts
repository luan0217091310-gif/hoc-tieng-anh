"use client";
import type { Line } from "@content/types.ts";

/** Giọng đọc có sẵn trong trình duyệt, dùng khi câu chưa có tệp ghi sẵn (bài mới thêm, lời AI khi đóng vai). */
export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function speakLines(lines: Line[], rate = 1, onEnd?: () => void): () => void {
  if (!canSpeak()) { onEnd?.(); return () => {}; }
  const synth = window.speechSynthesis;
  let live = true;
  synth.cancel();
  lines.forEach(([voice, text], i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice.startsWith("B") ? "en-GB" : "en-US";
    u.rate = rate * 0.95;
    u.pitch = voice.endsWith("M") ? 0.85 : 1.1;
    const own = synth.getVoices().filter((v) => v.lang.replace("_", "-").startsWith(u.lang));
    if (own.length) u.voice = own.find((v) => /natural|online|google/i.test(v.name)) ?? own[0];
    if (i === lines.length - 1) u.onend = u.onerror = () => { if (live) onEnd?.(); };
    synth.speak(u);
  });
  return () => { live = false; synth.cancel(); };
}
