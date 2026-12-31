/** Ô lịch càng đậm là ngày đó làm càng nhiều câu. Dùng chung cho lịch 90 ngày và trang tổng kết tuần. */
export function levelOf(questions: number): 0 | 1 | 2 | 3 | 4 {
  if (questions <= 0) return 0;
  if (questions <= 5) return 1;
  if (questions <= 15) return 2;
  if (questions <= 30) return 3;
  return 4;
}

export const CELL_STYLE: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-nen shadow-[inset_0_0_0_2px_var(--color-ke)]",
  1: "bg-bang/25",
  2: "bg-bang/50",
  3: "bg-bang/75",
  4: "bg-bang",
};
