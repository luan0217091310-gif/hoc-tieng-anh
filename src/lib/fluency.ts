import { mixed } from "./grade.ts";

export const QUICK_LEVELS = ["A2", "B1", "B2"] as const;
export const QUICK_TIMES = [5, 8, 12, 0] as const;
export const REPEAT_TIMES = [120, 90, 60] as const;
export const QUICK_COUNT = 8;
export const clock = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
export type Feedback = { question: string; examples: [string, string]; more: string };
export type Reply = { text: string; recorded?: number; seconds?: number; feedback?: Feedback };
export type Round = {
  order: string[]; at: number; replies: Reply[]; draft: string; typing: boolean; timed: boolean; limit: number;
  updated?: number;
};

export function fresh(ids: string[], limit = 8): Round {
  const order = ids.length === 1 ? REPEAT_TIMES.map(() => ids[0])
    : mixed(ids.length, Math.random().toString()).slice(0, QUICK_COUNT).map((i) => ids[i]);
  return { order, at: 0, replies: [], draft: "", typing: false, timed: true, limit };
}

export const roundKey = (owner: string, set: string) => `noi-troi-chay/${owner}/${set}`;
export function readRound(owner: string, set: string): Round | null {
  try {
    const r: Round = JSON.parse(localStorage.getItem(roundKey(owner, set)) ?? "null");
    const quick = QUICK_LEVELS.some((l) => l === set);
    if (r && Array.isArray(r.order) && r.order.length === (quick ? QUICK_COUNT : REPEAT_TIMES.length)
      && r.order.every((id) => typeof id === "string" && (quick || id === set))
      && QUICK_TIMES.some((s) => r.limit === s) && typeof r.typing === "boolean" && typeof r.timed === "boolean"
      && Number.isInteger(r.at) && r.at >= 0 && r.at <= r.order.length && Array.isArray(r.replies)
      && r.replies.length >= r.at && r.replies.length <= Math.min(r.at + 1, r.order.length)
      && r.replies.every((a) => a && typeof a.text === "string" && (a.text || a.recorded)
        && (!a.feedback || Array.isArray(a.feedback.examples))) && typeof r.draft === "string") return r;
  } catch { /* Không đọc được thì vẫn có thể luyện. */ }
  return null;
}

/**
 * Đo trên bản đã cắt khoảng lặng ở hai đầu. Mỗi cửa sổ dài 20 ms.
 * Đếm một nhịp nếu hai đỉnh cách nhau ít nhất 160 ms và giữa chúng âm lượng
 * hạ ít nhất 20%. Ngưỡng thử trên 60 câu phản xạ và kiểm lại với 30 câu nói theo.
 * Nhịp chỉ xấp xỉ số từ, người học có thể tự đếm lại. Không nhận giọng qua mạng.
 */
export function measureSpeech(pcm: Float32Array) {
  const levels: number[] = [];
  let peak = 0;
  for (let i = 0; i + 320 <= pcm.length; i += 320) {
    let sum = 0;
    for (let k = i; k < i + 320; k++) sum += pcm[k] * pcm[k];
    const power = Math.sqrt(sum / 320);
    levels.push(power);
    peak = Math.max(peak, power);
  }
  const floor = Math.max(0.002, peak * 0.07);
  let last = -1, pauses = 0, beats = 0, high = 0, low = 0, hit = -10;
  for (const [i, power] of levels.entries()) {
    if (power >= floor) {
      if (last !== -1 && i - last > 50) pauses++;
      last = i;
    }
    low = Math.min(low, power);
    if (power < floor) continue;
    if (i - hit >= 8 && low < power * 0.8 && low <= high * 0.8) {
      beats++;
      hit = i;
      high = low = power;
    } else if (power > high) { high = low = power; hit = i; }
  }
  return { pauses, words: beats };
}

export const perMinute = (words: number, seconds: number) => seconds > 0 ? Math.round(words * 60 / seconds) : 0;
