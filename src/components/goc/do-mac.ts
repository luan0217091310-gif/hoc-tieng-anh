import { onDevice } from "@/lib/luu-may.ts";
import type { Tranh } from "@/lib/tranh.ts";

/** Đồ cho capybara, món nào cũng mở sẵn. Mỗi nhóm chọn một món hoặc không. */
export const WEAR = {
  mu: { name: "Mũ", list: { khong: "Không đội", "non-la": "Nón lá", "mu-len": "Mũ len", "cu-nhan": "Mũ cử nhân" } },
  co: { name: "Cổ", list: { khong: "Không đeo", khan: "Khăn len", no: "Nơ", chuong: "Chuông" } },
  kinh: { name: "Kính", list: { khong: "Không kính", "kinh-tron": "Kính tròn", "kinh-ram": "Kính râm", "kinh-tim": "Kính trái tim" } },
} as const;
export type Slot = keyof typeof WEAR;
export const SLOTS = ["co", "kinh", "mu"] as const satisfies Slot[];
export const wearing = Object.fromEntries(SLOTS.map((s) => [s, onDevice(`do-${s}`, "khong", Object.keys(WEAR[s].list))])) as Record<Slot, ReturnType<typeof onDevice<string>>>;
export const layerOf = (item: string) => `d-${item}` as Tranh;
