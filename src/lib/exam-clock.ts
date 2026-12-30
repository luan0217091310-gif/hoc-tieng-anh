/**
 * Đồng hồ thi tính theo giờ thật (`performance.now()`) thay vì đếm từng nhịp `setInterval`,
 * để khi chuyển sang tab khác đồng hồ vẫn chạy đúng dù trình duyệt làm chậm tab ẩn.
 *
 * Khi máy ngủ: trên macOS/Linux `performance.now()` tạm dừng còn giờ hệ thống nhảy tiếp;
 * trên Windows cả hai cùng nhảy nhưng không có nhịp nào chạy trong lúc ngủ. Khoảng nhảy vượt
 * ngưỡng dưới đây được coi là máy ngủ nên không trừ vào giờ làm bài.
 */
export const VISIBLE_SLEEP_MS = 10_000;
/** Trình duyệt làm chậm tab ẩn tối đa xuống mỗi 60 giây một nhịp; lấy 75 giây để chừa độ trễ. */
export const HIDDEN_SLEEP_MS = 75_000;
export const CLOCK_JUMP_MS = 3_000;
export const CLOCK_TICK_MS = 500;

export type ClockSample = { mono: number; wall: number; hidden: boolean };
export type ClockState = { remainingMs: number; last: ClockSample };

export const clockSample = (): ClockSample => ({
  mono: performance.now(),
  wall: Date.now(),
  hidden: document.visibilityState === "hidden",
});

export const remainingSeconds = (remainingMs: number) => Math.max(0, Math.ceil(remainingMs / 1000));

export function advanceClock(state: ClockState, now: ClockSample): { state: ClockState; deductedMs: number; slept: boolean } {
  const monoDelta = now.mono - state.last.mono;
  const wallDelta = now.wall - state.last.wall;

  if (monoDelta <= 0) return { state: { remainingMs: state.remainingMs, last: now }, deductedMs: 0, slept: false };

  const sleepLimit = state.last.hidden ? HIDDEN_SLEEP_MS : VISIBLE_SLEEP_MS;
  if (monoDelta > sleepLimit || (wallDelta - monoDelta > CLOCK_JUMP_MS && wallDelta > sleepLimit)) {
    return { state: { remainingMs: state.remainingMs, last: now }, deductedMs: 0, slept: true };
  }

  const remainingMs = Math.max(0, state.remainingMs - monoDelta);
  return { state: { remainingMs, last: now }, deductedMs: state.remainingMs - remainingMs, slept: false };
}
