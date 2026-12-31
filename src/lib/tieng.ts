import { onDevice } from "./luu-may.ts";

/**
 * Tiếng hiệu của lớp học, tạo ngay trong trình duyệt nên không tải tệp nào: mộc cầm khi đúng, tiếng gỗ trầm khi sai,
 * tiếng giấy khi lật thẻ, ba tiếng trống trường khi xong bài. Người học tắt được, và luôn nhỏ hơn giọng đọc.
 */
export const soundSwitch = onDevice("tieng-hieu", "bat", ["bat", "tat"]);
export type Chime = "dung" | "sai" | "lat" | "khop" | "xong" | "chuong";

let ctx: AudioContext | undefined;
function open() {
  if (typeof AudioContext === "undefined") return;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
/** iPhone chỉ cho phát tiếng sau một cú chạm, nên đánh thức bộ âm ngay ở cú chạm đầu. */
export function wakeSound() { if (soundSwitch.get() === "bat") open(); }

function tone(c: AudioContext, to: AudioNode, at: number, hz: number, loud: number, long: number, type: OscillatorType = "sine", end = hz) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(hz, at); if (end !== hz) o.frequency.exponentialRampToValueAtTime(end, at + long * 0.6);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, at + long);
  o.connect(g).connect(to); o.start(at); o.stop(at + long + 0.02);
}
function hiss(c: AudioContext, to: AudioNode, at: number, from: number, end: number, loud: number, long: number, q = 1.2) {
  const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  const data = c.createBuffer(1, Math.ceil(c.sampleRate * long), c.sampleRate);
  const line = data.getChannelData(0);
  for (let i = 0; i < line.length; i++) line[i] = Math.random() * 2 - 1;
  n.buffer = data; f.type = "bandpass"; f.Q.value = q; f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(end, at + long);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + long * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, at + long);
  n.connect(f).connect(g).connect(to); n.start(at);
}
/** Một thanh mộc cầm: âm gốc ấm, thêm âm bồi cao tắt nhanh như dùi gõ. */
const bar = (c: AudioContext, to: AudioNode, at: number, hz: number, loud = 0.3) => { tone(c, to, at, hz, loud, 0.42); tone(c, to, at, hz * 4, loud * 0.28, 0.09); hiss(c, to, at, 3200, 2200, loud * 0.12, 0.025); };
/** Một tiếng trống trường: da trống căng rồi chùng xuống. */
const drum = (c: AudioContext, to: AudioNode, at: number, loud: number) => { tone(c, to, at, 168, loud, 0.62, "sine", 66); tone(c, to, at, 262, loud * 0.3, 0.16, "triangle", 120); hiss(c, to, at, 900, 260, loud * 0.35, 0.07, 0.7); };

const PLAY: Record<Chime, (c: AudioContext, to: AudioNode, at: number) => void> = {
  dung: (c, to, t) => { bar(c, to, t, 784); bar(c, to, t + 0.09, 1046.5); },
  sai: (c, to, t) => { tone(c, to, t, 208, 0.26, 0.2, "triangle", 165); hiss(c, to, t, 700, 380, 0.07, 0.05); },
  lat: (c, to, t) => hiss(c, to, t, 1100, 3600, 0.16, 0.16, 0.8),
  khop: (c, to, t) => bar(c, to, t, 880, 0.26),
  chuong: (c, to, t) => { tone(c, to, t, 1568, 0.09, 0.8); tone(c, to, t, 2349, 0.05, 0.6); tone(c, to, t, 130, 0.14, 0.16, "sine", 80); },
  xong: (c, to, t) => {
    drum(c, to, t, 0.55); drum(c, to, t + 0.34, 0.55); drum(c, to, t + 0.68, 0.7);
    [523.25, 659.25, 784, 1046.5].forEach((hz, i) => bar(c, to, t + 0.98 + i * 0.1, hz, 0.22));
  },
};

/** Phát một tiếng hiệu. Đang tắt tiếng, hoặc trình duyệt không cho, thì im lặng. */
export function chime(name: Chime) {
  if (soundSwitch.get() !== "bat") return;
  try {
    const c = open();
    if (!c) return;
    const out = c.createGain(); out.gain.value = 0.55; out.connect(c.destination);
    PLAY[name](c, out, c.currentTime + 0.01);
  } catch { /* không có tiếng hiệu thì bài học vẫn chạy bình thường */ }
}
