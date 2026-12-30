/*
 * Chấm phát âm từ kết quả của mô hình nhận âm vị. Chạy trong trình duyệt của người học và trong bài đo ở scripts/do-giong.ts.
 *
 * Với mỗi âm cần đọc, máy so hai điều: xác suất cả câu được đọc đúng như mẫu, và xác suất của mọi câu chỉ khác ở đúng âm đó
 * (thay bằng âm khác, hoặc bỏ mất). Tỉ số nằm từ 0 tới 1: gần 1 là máy nghe đúng âm ấy, gần 0 là nghe ra âm khác hoặc không thấy.
 * Cách này không cần cắt tiếng thành từng âm trước, nên không hỏng theo khi cắt lệch.
 */

/** Âm viết theo ký hiệu ARPAbet của từ điển CMU, bỏ dấu nhấn. */
const CONSONANTS: Record<string, string[]> = {
  B: ["b"], CH: ["tʃ"], D: ["d", "ɾ"], DH: ["ð"], F: ["f"], G: ["ɡ"], HH: ["h"], JH: ["dʒ"], K: ["k", "x"], L: ["l"], M: ["m"], N: ["n"], NG: ["ŋ"],
  P: ["p"], R: ["ɹ", "r"], S: ["s"], SH: ["ʃ"], T: ["t", "ɾ", "ʔ"], TH: ["θ"], V: ["v"], W: ["w"], Y: ["j"], Z: ["z"], ZH: ["ʒ"],
};
const VOWELS: Record<string, string[]> = {
  AA: ["ɑː", "ɔː", "ɔ"], AE: ["æ"], AH: ["ʌ", "ɐ", "ə"], AO: ["ɔː", "ɔ", "ɑː"], AW: ["aʊ"], AY: ["aɪ"], EH: ["ɛ"], ER: ["ɜː", "ɚ"], EY: ["eɪ"],
  IH: ["ɪ", "ᵻ"], IY: ["iː", "i"], OW: ["oʊ"], OY: ["ɔɪ"], UH: ["ʊ"], UW: ["uː"],
  // Âm yếu: đọc nhẹ thành âm nào trong nhóm này cũng là đúng.
  AX: ["ə", "ɐ", "ʌ", "ᵻ", "ɪ"],
  IX: ["i", "iː", "ɪ", "ᵻ"],
};
/** Mô hình ghi vài cặp âm đi liền thành một ký hiệu. */
const PAIRS: Record<string, string[]> = {
  "AA R": ["ɑːɹ", "ɔːɹ"], "AO R": ["ɔːɹ", "ɑːɹ"], "EH R": ["ɛɹ"], "AE R": ["ɛɹ"], "EY R": ["ɛɹ"], "IH R": ["ɪɹ"], "IY R": ["ɪɹ"], "UH R": ["ʊɹ", "ɔːɹ"],
  "AX L": ["əl"], "AY ER": ["aɪɚ"], "AY AX": ["aɪə"], "IY AX": ["iə"], "IX AX": ["iə"],
};
export const SOUNDS: Record<string, string[]> = { ...CONSONANTS, ...VOWELS, ...PAIRS };
export const isVowel = (sound: string) => sound.split(" ")[0] in VOWELS;

/** Một từ của câu mẫu với các cách đọc đều được coi là đúng. */
export type WordSounds = { text: string; ways: string[][] };

export type SoundScore = {
  sound: string;
  /** Xác suất đúng là âm này, 0–1. */
  p: number;
  /** Âm máy nghe ra khi khác mẫu; "" là không nghe thấy âm nào ở chỗ đó. */
  heard?: string;
};
export type WordScore = { text: string; sounds: SoundScore[]; clear: boolean };
export type Judged = { words: WordScore[]; /** 0–100, làm tròn tới 5. */ score: number; /** Tiếng thu được có khớp với câu này không. */ matched: boolean };

/** Gộp cặp âm mà mô hình thường ghi thành một. */
function toUnits(sounds: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < sounds.length; i++) {
    const pair = `${sounds[i]} ${sounds[i + 1]}`;
    if (pair in PAIRS) { out.push(pair); i++; } else out.push(sounds[i]);
  }
  return out;
}

/** Xác suất theo từng khung tiếng, đã gộp dấu nhấn. */
export type Heard = { frames: number; blank: Float64Array; tokens: Map<string, Float64Array> };

const plain = (token: string) => token.replace(/[ˈˌ]/g, "");
/** Không để xác suất nào bằng 0, vì một khung nghe nhầm sẽ xóa sạch cả câu. */
const FLOOR = 1e-9;

/** `vocab` là danh sách ký hiệu theo thứ tự cột. Dấu cách từ và ký hiệu lạ được coi như khoảng lặng. */
export function readLogits(logits: Float32Array, vocab: string[]): Heard {
  const width = vocab.length;
  const frames = Math.floor(logits.length / width);
  const blank = new Float64Array(frames).fill(FLOOR);
  const tokens = new Map(Object.values(SOUNDS).flat().map((t) => [t, new Float64Array(frames).fill(FLOOR)]));
  const rows = vocab.map((v) => tokens.get(plain(v)) ?? blank);
  for (let t = 0; t < frames; t++) {
    const at = t * width;
    let top = -Infinity, sum = 0;
    for (let v = 0; v < width; v++) top = Math.max(top, logits[at + v]);
    for (let v = 0; v < width; v++) sum += Math.exp(logits[at + v] - top);
    for (let v = 0; v < width; v++) rows[v][t] += Math.exp(logits[at + v] - top) / sum;
  }
  return { frames, blank, tokens };
}

/** Xác suất ở mỗi khung của một nhóm ký hiệu. */
function rowOf({ tokens, frames }: Heard, sound: string): Float64Array {
  const rows = SOUNDS[sound].map((t) => tokens.get(t)!);
  return rows.length === 1 ? rows[0] : Float64Array.from({ length: frames }, (_, t) => rows.reduce((sum, r) => sum + r[t], 0));
}

/*
 * Đi xuôi qua câu: on[i][t] là xác suất vừa đọc xong âm thứ i và khung t-1 vẫn ở âm đó, gap[i][t] là đang ở khoảng lặng sau nó.
 * Hàng 0 là trước âm đầu tiên. Mỗi khung chia cho `scale` để số không nhỏ dần về 0; log của tích các `scale` là phần đã chia ra.
 */
function forward({ frames, blank }: Heard, rows: Float64Array[], same: (i: number) => boolean) {
  const n = rows.length;
  const make = () => Array.from({ length: n + 1 }, () => new Float64Array(frames + 1));
  const on = make(), gap = make(), scale = new Float64Array(frames + 1).fill(1);
  gap[0][0] = 1;
  for (let t = 1; t <= frames; t++) {
    let sum = 0;
    for (let i = 0; i <= n; i++) {
      if (i > 0) sum += on[i][t] = (on[i][t - 1] + gap[i - 1][t - 1] + (same(i - 1) ? 0 : on[i - 1][t - 1])) * rows[i - 1][t - 1];
      sum += gap[i][t] = (gap[i][t - 1] + on[i][t - 1]) * blank[t - 1];
    }
    scale[t] = sum;
    for (let i = 0; i <= n; i++) { on[i][t] /= sum; gap[i][t] /= sum; }
  }
  const end = on[n][frames] + gap[n][frames];
  return { on, gap, scale, end, log: Math.log(end) + scale.reduce((a, s) => a + Math.log(s), 0) };
}

/** Đi ngược: quiet[i][t] là xác suất đọc nốt phần sau âm i khi khung t là khoảng lặng, next[i][t] là khi khung t bước vào âm i+1. */
function backward({ frames, blank }: Heard, rows: Float64Array[], same: (i: number) => boolean, scale: Float64Array) {
  const n = rows.length;
  const make = () => Array.from({ length: n + 1 }, () => new Float64Array(frames + 1));
  const quiet = make(), next = make();
  const rest = (i: number, t: number) => (t === frames ? (i === n ? 1 : 0) : quiet[i][t] + next[i][t]);
  for (let t = frames - 1; t >= 0; t--)
    for (let i = n; i >= 0; i--) {
      quiet[i][t] = (blank[t] * rest(i, t + 1)) / scale[t + 1];
      if (i < n) {
        // Ở lại âm i+1, hoặc nghỉ, hoặc sang âm i+2 (hai âm giống nhau thì phải nghỉ ở giữa).
        const stay = t + 1 === frames ? 0 : (next[i][t + 1]);
        const leave = t + 1 === frames ? (i + 1 === n ? 1 : 0) : quiet[i + 1][t + 1] + (i + 1 < n && !same(i + 1) ? next[i + 1][t + 1] : 0);
        next[i][t] = (rows[i][t] * (stay + leave)) / scale[t + 1];
      }
    }
  return { quiet, next };
}

const overlap = (a: string, b: string) => SOUNDS[a].some((t) => SOUNDS[b].includes(t));

/** Các âm đem ra so khi hỏi "có phải người học đã đọc thành âm khác không". */
const RIVALS = [...Object.keys(CONSONANTS), ...Object.keys(VOWELS).filter((v) => v !== "AX" && v !== "IX"), ...Object.keys(PAIRS)];
const RIVALS_OF = new Map(Object.keys(SOUNDS).map((s) => [s, RIVALS.filter((r) => !overlap(r, s))]));

/** Xác suất đúng của từng âm trong một chuỗi đã chọn. */
function scoreUnits(heard: Heard, units: string[]): SoundScore[] {
  const { frames } = heard, n = units.length;
  const rows = units.map((u) => rowOf(heard, u));
  const same = (i: number) => i > 0 && units[i] === units[i - 1];
  const { on, gap, scale, end } = forward(heard, rows, same);
  // Tiếng thu được khác hẳn câu mẫu: khỏi tính từng âm.
  if (!(end > 1e-250)) return units.map((sound) => ({ sound, p: 0 }));
  const { quiet, next } = backward(heard, rows, same, scale);
  const all = new Map(RIVALS.map((r) => [r, rowOf(heard, r)]));

  return units.map((sound, i) => {
    const last = i + 1 === n;
    const through = (rival: string) => {
      const row = all.get(rival)!, repeat = i > 0 && units[i - 1] === rival, clash = !last && units[i + 1] === rival;
      let here = 0, sum = 0;
      for (let t = 1; t <= frames; t++) {
        here = ((here + gap[i][t - 1] + (repeat ? 0 : on[i][t - 1])) * row[t - 1]) / scale[t];
        sum += here * (t === frames ? (last ? 1 : 0) : quiet[i + 1][t] + (last || clash ? 0 : next[i + 1][t]));
      }
      return sum;
    };
    // Bỏ mất âm: đi từ âm trước thẳng sang phần sau.
    let dropped = 0;
    if (last) dropped = on[i][frames] + gap[i][frames];
    else {
      const repeat = i > 0 && units[i - 1] === units[i + 1];
      for (let t = 0; t < frames; t++) dropped += (gap[i][t] + (repeat ? 0 : on[i][t])) * next[i + 1][t];
    }
    let others = dropped, top = dropped, name = "";
    for (const rival of RIVALS_OF.get(sound)!) {
      const v = through(rival);
      others += v;
      if (v > top) { top = v; name = rival; }
    }
    const p = end / (end + others);
    return { sound, p, ...(p < 0.5 ? { heard: name } : {}) };
  });
}

/** Cả câu khớp tới đâu so với cách đọc tự do mà máy nghe rõ nhất, tính trên mỗi âm. Đọc nhầm câu khác thì rất thấp. */
function fit({ frames, blank, tokens }: Heard, all: number, count: number) {
  const rows = [blank, ...tokens.values()];
  let free = 0;
  for (let t = 0; t < frames; t++) free += Math.log(rows.reduce((top, r) => Math.max(top, r[t]), 0));
  return (all - free) / count;
}

/** Các mức cắt chọn từ bài đo với giọng người học và giọng bản xứ, số liệu ở docs/do-giong.md. */
export const LIMITS = {
  /** Một âm có xác suất đúng dưới mức này là chưa rõ. */
  sound: 0.01,
  /** Hai mức dưới đây cho biết tiếng thu được có phải câu này không. */
  fit: -5.5, odds: -2.5,
};

export type Raw = { words: { text: string; sounds: SoundScore[] }[]; fit: number };

/** Phần đo thô, chưa quy ra "rõ" hay "chưa rõ". Tách riêng để bài đo chọn mức cắt. */
export function measure(heard: Heard, words: WordSounds[]): Raw {
  const pick = words.map(() => 0);
  // Cặp như "ə" và "l" có lúc mô hình ghi gộp, có lúc ghi rời: thử cả hai.
  const ways = words.map((w) => w.ways.flatMap((way) => { const joined = toUnits(way); return joined.length < way.length ? [joined, way] : [way]; }));
  const units = () => ways.flatMap((w, i) => w[pick[i]]);
  const value = (list: string[]) => {
    return forward(heard, list.map((u) => rowOf(heard, u)), (i) => i > 0 && list[i] === list[i - 1]).log;
  };
  // Từ nào có nhiều cách đọc đúng thì lấy cách khớp nhất với tiếng của người học.
  let best = value(units());
  ways.forEach((w, i) => {
    for (let k = 1; k < w.length; k++) {
      const before = pick[i];
      pick[i] = k;
      const v = value(units());
      if (v > best) best = v; else pick[i] = before;
    }
  });
  const list = units();
  const scores = scoreUnits(heard, list);
  let at = 0;
  return {
    words: words.map((w, i) => { const n = ways[i][pick[i]].length; at += n; return { text: w.text, sounds: scores.slice(at - n, at) }; }),
    fit: fit(heard, best, list.length),
  };
}

const mean = (list: number[]) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

/** Đổi xác suất ra thang log rồi chặn hai đầu, để một âm hỏng hẳn không kéo sập điểm cả câu. */
const odds = (p: number) => Math.min(2, Math.max(-4, Math.log10(Math.max(p, 1e-12) / Math.max(1 - p, 1e-12))));

export function judge(heard: Heard, words: WordSounds[]): Judged {
  const raw = measure(heard, words);
  const level = mean(raw.words.flatMap((w) => w.sounds.map((s) => odds(s.p))));
  const matched = raw.fit > LIMITS.fit && level > LIMITS.odds;
  // Người bản xứ đọc rõ nằm quanh 2 (100 điểm); độ dốc chọn theo điểm người chấm cho người học.
  const score = matched ? Math.max(0, Math.round((100 - 22 * (2 - level)) / 5) * 5) : 0;
  return { matched, score, words: raw.words.map((w) => ({ ...w, clear: w.sounds.every((s) => s.p >= LIMITS.sound) })) };
}
