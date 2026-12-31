import type { Tranh } from "./tranh.ts";

/** Cây của một bộ từ lớn theo số từ đã học và đã thuộc. Cây không bao giờ héo: nghỉ bao lâu cũng vẫn nguyên. */
export function plantOf({ saved, learned, total }: { saved: number; learned: number; total: number }): { art: Tranh; name: string } {
  if (!saved) return { art: "cay-0", name: "Chậu mới gieo" };
  if (learned >= total) return { art: "cay-5", name: "Đã ra quả" };
  if (saved >= total) return learned * 2 >= total ? { art: "cay-4", name: "Cây xanh tốt" } : { art: "cay-3", name: "Cây non" };
  return saved * 2 >= total ? { art: "cay-2", name: "Nhiều lá" } : { art: "cay-1", name: "Mới nảy mầm" };
}
