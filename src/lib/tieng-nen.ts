import { onDevice } from "./luu-may.ts";

/** Tiếng nền khi học, tạo trong trình duyệt: mưa, suối, đêm có dế. Mặc định tắt. */
export const AMBIENT = { tat: "Tắt", mua: "Mưa ngoài cửa sổ", suoi: "Suối chảy", de: "Đêm có dế" } as const;
export type Ambient = keyof typeof AMBIENT;
export const ambientChoice = onDevice<Ambient>("tieng-nen", "tat", Object.keys(AMBIENT) as Ambient[]);

let ctx: AudioContext | undefined, stop: (() => void) | undefined, playing: Ambient = "tat";

function noise(c: AudioContext, seconds: number, brown: boolean) {
  const buffer = c.createBuffer(2, c.sampleRate * seconds, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buffer.getChannelData(ch); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = brown ? (last + 0.02 * w) / 1.02 : w; d[i] = brown ? last * 3.2 : w; }
    // Nối đuôi vào đầu cho khỏi nghe thấy chỗ lặp.
    const n = Math.floor(c.sampleRate * 0.4);
    for (let i = 0; i < n; i++) { const t = i / n; d[i] = d[i] * t + d[d.length - n + i] * (1 - t); }
  }
  const s = c.createBufferSource(); s.buffer = buffer; s.loop = true; s.loopEnd = seconds - 0.4;
  return s;
}
function filtered(c: AudioContext, to: AudioNode, s: AudioBufferSourceNode, type: BiquadFilterType, hz: number, loud: number, q = 0.7) {
  const f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = loud;
  s.connect(f).connect(g).connect(to); s.start();
  return { f, g };
}

const MAKE: Record<Exclude<Ambient, "tat">, (c: AudioContext, to: AudioNode) => () => void> = {
  mua: (c, to) => {
    filtered(c, to, noise(c, 7, false), "lowpass", 1700, 0.05); filtered(c, to, noise(c, 9, false), "bandpass", 5200, 0.018); filtered(c, to, noise(c, 8, true), "lowpass", 320, 0.35);
    const drop = setInterval(() => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime, hz = 900 + Math.random() * 1800; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.6, t + 0.05); g.gain.setValueAtTime(0.012 * Math.random() + 0.003, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07); o.connect(g).connect(to); o.start(t); o.stop(t + 0.08); }, 130);
    return () => clearInterval(drop);
  },
  suoi: (c, to) => {
    filtered(c, to, noise(c, 8, true), "lowpass", 520, 0.3);
    for (const [hz, speed] of [[900, 0.23], [1500, 0.37], [2300, 0.51]] as const) { const { f } = filtered(c, to, noise(c, 6, false), "bandpass", hz, 0.03, 3.5); const o = c.createOscillator(), g = c.createGain(); o.frequency.value = speed; g.gain.value = hz * 0.22; o.connect(g).connect(f.frequency); o.start(); }
    return () => {};
  },
  de: (c, to) => {
    filtered(c, to, noise(c, 9, true), "lowpass", 240, 0.28);
    const chirp = (hz: number, pan: number, every: number, count: number) => {
      const p = c.createStereoPanner(); p.pan.value = pan; p.connect(to);
      const sing = () => { let t = c.currentTime + Math.random() * 0.3; for (let i = 0; i < count; i++) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.013, t + 0.012); g.gain.linearRampToValueAtTime(0.0001, t + 0.04); o.connect(g).connect(p); o.start(t); o.stop(t + 0.05); t += 0.062; } };
      return setInterval(sing, every);
    };
    const all = [chirp(4300, -0.6, 1250, 5), chirp(4750, 0.5, 1730, 4), chirp(3900, 0.1, 2900, 7)];
    return () => all.forEach(clearInterval);
  },
};

/** Đổi tiếng nền đang chạy. Gọi trong cú bấm để trình duyệt cho phát. */
export function playAmbient(name: Ambient) {
  if (name === playing) return;
  const old = stop; stop = undefined; playing = name;
  old?.();
  if (name === "tat" || typeof AudioContext === "undefined") return;
  ctx ??= new AudioContext(); void ctx.resume();
  const out = ctx.createGain(), c = ctx, off = MAKE[name](ctx, out);
  out.gain.setValueAtTime(0.0001, c.currentTime); out.gain.linearRampToValueAtTime(0.7, c.currentTime + 1.2); out.connect(c.destination);
  stop = () => { off(); out.gain.cancelScheduledValues(c.currentTime); out.gain.setTargetAtTime(0, c.currentTime, 0.2); setTimeout(() => out.disconnect(), 1200); };
}
