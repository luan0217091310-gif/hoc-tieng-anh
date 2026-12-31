import type { Place } from "@content/ngoai-doi.ts";

/**
 * Tiếng ồn của bốn nơi, tính ra từ số ngẫu nhiên ngay trong trình duyệt, không tải tệp nào.
 * Mức 0 là im hoàn toàn và giọng đọc đi thẳng ra loa, không qua bộ lọc nào.
 */
export const NOISE_LEVELS = ["Không ồn", "Hơi ồn", "Ồn vừa", "Ồn", "Rất ồn"] as const;
/** Giọng nói to hơn tiếng ồn bao nhiêu dB ở từng mức. Mức cao nhất vẫn để giọng to hơn. */
export const ABOVE_NOISE = [Infinity, 20, 13, 8, 4] as const;
export const SPEEDS = [0.7, 0.85, 1, 1.15, 1.3] as const;
export const SPEED_NAME = ["Chậm hẳn", "Hơi chậm", "Bình thường", "Nhanh", "Rất nhanh"] as const;

/** Tệp tiếng ghi ở khoảng này (RMS so với mức tối đa), đo trên cả 16 bài. Tiếng ồn được chuẩn về cùng mức rồi mới hạ theo bảng trên. */
const SPEECH_RMS = 0.1;
export const noiseGain = (level: number) => (level > 0 ? 10 ** (-ABOVE_NOISE[level] / 20) : 0);

type Random = () => number;
type Track = Float32Array<ArrayBuffer>;
const add = (to: Track, at: number, long: number, f: (i: number) => number) => { for (let i = 0; i < long; i++) to[(at + i) % to.length] += f(i); };

/** Tiếng trầm rì rầm: máy lạnh, bánh xe, sảnh rộng. */
function rumble(out: Track, loud: number, random: Random) {
  let last = 0;
  for (let i = 0; i < out.length; i++) { last = (last + 0.02 * (random() * 2 - 1)) / 1.02; out[i] += last * 3 * loud; }
}

/** Nhiều người nói cùng lúc, không ra chữ nào: mỗi giọng là một chuỗi xung đi qua hai bộ lọc đổi theo từng tiếng. */
function babble(out: Track, rate: number, voices: number, loud: number, random: Random) {
  for (let v = 0; v < voices; v++) {
    const pitch = 95 + random() * 130;
    let phase = random(), a1 = 0, a2 = 0, b1 = 0, b2 = 0, left = 0, long = 1, f1 = 500, f2 = 1500, hz = pitch, on = false;
    const start = Math.floor(random() * out.length);
    for (let i = 0; i < out.length; i++) {
      if (left <= 0) {
        on = random() > 0.22; long = left = Math.floor(rate * (0.11 + random() * 0.17));
        f1 = 280 + random() * 520; f2 = 900 + random() * 1400; hz = pitch * (0.88 + random() * 0.26);
      }
      left--;
      if (!on) { a1 *= 0.99; b1 *= 0.99; }
      phase += hz / rate;
      const pulse = phase >= 1 ? 1 : 0; if (pulse) phase -= 1;
      const source = on ? (pulse * 6 + (random() - 0.5) * 0.12) * Math.sin((Math.PI * left) / long) : 0;
      const r = 0.985, a = source + 2 * r * Math.cos((2 * Math.PI * f1) / rate) * a1 - r * r * a2, b = source + 2 * r * Math.cos((2 * Math.PI * f2) / rate) * b1 - r * r * b2;
      a2 = a1; a1 = a; b2 = b1; b1 = b;
      out[(start + i) % out.length] += (a * 0.05 + b * 0.03) * loud;
    }
  }
}

const clink = (out: Track, rate: number, at: number, loud: number, random: Random) => {
  const hz = 2300 + random() * 1900;
  add(out, at, Math.floor(rate * 0.22), (i) => Math.exp(-i / (rate * 0.035)) * loud * (Math.sin((2 * Math.PI * hz * i) / rate) + 0.5 * Math.sin((2 * Math.PI * hz * 1.47 * i) / rate)));
};
const click = (out: Track, rate: number, at: number, loud: number, random: Random) => { let low = 0; add(out, at, Math.floor(rate * 0.03), (i) => { low += 0.4 * (random() * 2 - 1 - low); return low * loud * Math.exp(-i / (rate * 0.006)); }); };
const hiss = (out: Track, rate: number, at: number, seconds: number, loud: number, random: Random) => {
  const long = Math.floor(rate * seconds); let low = 0;
  add(out, at, long, (i) => { const w = random() * 2 - 1; low += 0.35 * (w - low); return (w - low) * loud * Math.min(1, i / (rate * 0.15), (long - i) / (rate * 0.3)); });
};

const MAKE: Record<Place, (out: Track, rate: number, random: Random) => void> = {
  "san-bay": (out, rate, random) => {
    rumble(out, 1, random); babble(out, rate, 7, 0.5, random);
    // Bánh va-li lăn qua khe gạch.
    for (let k = 0; k < 2; k++) { const from = Math.floor(random() * out.length), gap = Math.floor(rate * (0.16 + random() * 0.06)); for (let i = 0; i < 14; i++) click(out, rate, (from + i * gap) % out.length, 0.5 * Math.sin((Math.PI * (i + 1)) / 15), random); }
  },
  "quan-ca-phe": (out, rate, random) => {
    rumble(out, 0.35, random); babble(out, rate, 8, 0.65, random);
    for (let i = 0; i < 9; i++) clink(out, rate, Math.floor(random() * out.length), 0.08 + random() * 0.1, random);
    hiss(out, rate, Math.floor(random() * out.length), 2.4, 0.16, random);
  },
  "dien-thoai": (out, rate, random) => {
    let low = 0;
    for (let i = 0; i < out.length; i++) { const w = random() * 2 - 1; low += 0.5 * (w - low); out[i] += low * 0.3; }
    for (let i = 0; i < 26; i++) click(out, rate, Math.floor(random() * out.length), 0.5 + random() * 0.7, random);
  },
  "cuoc-hop": (out, rate, random) => {
    rumble(out, 0.9, random); babble(out, rate, 3, 0.5, random);
    for (let k = 0; k < 4; k++) { let at = Math.floor(random() * out.length); for (let i = 0; i < 9; i++) { click(out, rate, at % out.length, 0.35 + random() * 0.3, random); at += Math.floor(rate * (0.08 + random() * 0.13)); } }
    for (let k = 0; k < 3; k++) hiss(out, rate, Math.floor(random() * out.length), 0.5, 0.12, random);
  },
};

/** Một vòng tiếng ồn, đầu và đuôi nối liền nên lặp không nghe thấy chỗ nối. Độ to luôn bằng nhau ở cả bốn nơi. */
export function makeNoise(place: Place, rate: number, seconds = 9, random: Random = Math.random): Track {
  const join = Math.floor(rate * 0.4), raw = new Float32Array(Math.floor(rate * seconds) + join);
  MAKE[place](raw, rate, random);
  const out = raw.slice(0, raw.length - join);
  for (let i = 0; i < join; i++) { const t = i / join; out[i] = raw[i] * t + raw[out.length + i] * (1 - t); }
  let sum = 0;
  for (const x of out) sum += x * x;
  const scale = SPEECH_RMS / Math.sqrt(sum / out.length || 1);
  for (let i = 0; i < out.length; i++) out[i] = Math.max(-0.95, Math.min(0.95, out[i] * scale));
  return out;
}

/** Sảnh sân bay vang hơn một giây. */
function hall(c: BaseAudioContext) {
  const b = c.createBuffer(1, Math.floor(c.sampleRate * 1.1), c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.22)) * 0.05;
  return b;
}

export type Field = { level: (n: number) => void; run: (on: boolean) => void; close: () => void };

/** Nối máy phát vào nơi đang đứng. Gọi trong cú bấm để trình duyệt cho phát. Trình duyệt không có bộ âm thì trả về null, bài vẫn nghe được bình thường. */
export function openField(el: HTMLAudioElement, place: Place): Field | null {
  if (typeof AudioContext === "undefined") return null;
  const c = new AudioContext(), voice = c.createMediaElementSource(el), clean = c.createGain(), worn = c.createGain(), noise = c.createGain();
  voice.connect(clean).connect(c.destination);
  worn.gain.value = 0; noise.gain.value = 0; noise.connect(c.destination);
  const pass = (type: BiquadFilterType, hz: number) => { const f = c.createBiquadFilter(); f.type = type; f.frequency.value = hz; return f; };
  const wearing = place === "dien-thoai" || place === "san-bay", echo = place === "san-bay" ? c.createGain() : null;
  if (wearing) {
    const thin = voice.connect(pass("highpass", place === "dien-thoai" ? 320 : 220)).connect(pass("lowpass", place === "dien-thoai" ? 3300 : 5200));
    thin.connect(worn).connect(c.destination);
    if (echo) { const room = c.createConvolver(); room.buffer = hall(c); echo.gain.value = 0; thin.connect(room).connect(echo).connect(c.destination); }
  }
  let loop: AudioBufferSourceNode | undefined, now = 0, on = false, gaps: ReturnType<typeof setTimeout> | undefined;
  const ease = (p: AudioParam, to: number, slow = 0.12) => { p.cancelScheduledValues(c.currentTime); p.setTargetAtTime(to, c.currentTime, slow); };
  const apply = () => {
    if (on && now > 0 && !loop) {
      const data = makeNoise(place, c.sampleRate), buffer = c.createBuffer(1, data.length, c.sampleRate);
      buffer.copyToChannel(data, 0);
      loop = c.createBufferSource(); loop.buffer = buffer; loop.loop = true; loop.connect(noise); loop.start();
    }
    ease(noise.gain, on ? noiseGain(now) : 0, 0.18);
    ease(clean.gain, wearing && now > 0 ? 0 : 1); ease(worn.gain, wearing && now > 0 ? 1 : 0);
    if (echo) ease(echo.gain, on || now === 0 ? now * 0.22 : echo.gain.value);
    clearTimeout(gaps);
    if (place === "dien-thoai" && on && now >= 3) drop();
  };
  /** Sóng yếu: thỉnh thoảng hụt một nhịp rất ngắn, không mất trọn một từ. */
  const drop = () => { gaps = setTimeout(() => {
    const t = c.currentTime; worn.gain.cancelScheduledValues(t); worn.gain.setValueAtTime(0.12, t); worn.gain.setValueAtTime(1, t + 0.05 + Math.random() * 0.04); drop();
  }, (now === 4 ? 900 : 1900) + Math.random() * 1200); };
  return {
    level: (n) => { now = n; apply(); },
    run: (next) => { on = next; if (next) void c.resume(); apply(); },
    close: () => { clearTimeout(gaps); try { loop?.stop(); } catch { /* chưa chạy thì thôi */ } void c.close(); },
  };
}
