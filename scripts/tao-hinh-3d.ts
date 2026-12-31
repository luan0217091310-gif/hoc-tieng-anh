/**
 * Nặn các hình khối mềm của trang đầu rồi ghi ra public/3d. Chạy lại khi muốn sửa dáng: node scripts/tao-hinh-3d.ts
 *
 * Mỗi hình là vài khối tròn hòa vào nhau (hàm khoảng cách, SDF), rồi phủ lưới lên bề mặt. Làm sẵn ở đây để máy người xem không phải tính.
 * Tệp: Uint32 số đỉnh, Uint32 số chỉ số, vị trí Int16 x3 (chia 8000), pháp tuyến Int8 x3, màu Uint8 x3 (sRGB), chỉ số Uint16.
 */
import { mkdirSync, writeFileSync } from "node:fs";

import { both, box, CHEEK, DARK, egg, FOOT, FUR, LIGHT, limb, mold, type Part, type V } from "./nan-hinh.ts";

function save(name: string, parts: Part[], low: V, high: V, step: number) {
  const m = mold(parts, low, high, step);
  const v = m.points.length;
  if (v > 65535) throw new Error(`${name}: ${v} đỉnh, quá nhiều`);
  const bytes = Buffer.alloc(8 + v * 12 + m.index.length * 2);
  bytes.writeUInt32LE(v, 0); bytes.writeUInt32LE(m.index.length, 4);
  m.points.forEach((p, i) => p.forEach((c, j) => bytes.writeInt16LE(Math.round(c * 8000), 8 + (i * 3 + j) * 2)));
  m.normals.forEach((p, i) => p.forEach((c, j) => bytes.writeInt8(Math.round(c * 127), 8 + v * 6 + i * 3 + j)));
  m.colors.forEach((p, i) => p.forEach((c, j) => bytes.writeUInt8(Math.round(c), 8 + v * 9 + i * 3 + j)));
  m.index.forEach((n, i) => bytes.writeUInt16LE(n, 8 + v * 12 + i * 2));
  mkdirSync("public/3d", { recursive: true });
  writeFileSync(`public/3d/${name}.bin`, bytes);
  console.log(`${name}: ${v} đỉnh, ${m.index.length / 3} mặt, ${(bytes.length / 1024).toFixed(0)} KB`);
}


/** Capybara ngồi đọc sách: đầu vuông, mõm cùn, tai nhỏ, không đuôi. */
save("capy", [
  { d: egg([0, 0.92, -0.05], [0.98, 1.0, 0.86]), color: FUR, k: 0.01 },
  { d: egg([0, 1.5, 0], [0.74, 0.66, 0.66]), color: FUR, k: 0.3 },
  { d: egg([0, 0.86, 0.62], [0.62, 0.68, 0.34]), color: LIGHT, k: 0.22, paint: true },
  { d: box([0, 2.3, 0.12], [0.62, 0.52, 0.6], 0.4, [0.12, 0, 0]), color: FUR, k: 0.26 },
  { d: box([0, 2.12, 0.78], [0.45, 0.38, 0.42], 0.3, [0.12, 0, 0]), color: FUR, k: 0.2 },
  { d: egg([0, 2.16, 1.2], [0.4, 0.3, 0.2]), color: DARK, k: 0.16, paint: true },
  ...both((s) => ({ d: egg([s * 0.52, 2.12, 0.72], [0.16, 0.13, 0.2]), color: CHEEK, k: 0.12, paint: true })),
  ...both((s) => ({ d: egg([s * 0.47, 2.86, -0.18], [0.17, 0.2, 0.12], [0, 0, -s * 0.35]), color: FUR, k: 0.09 })),
  ...both((s) => ({ d: egg([s * 0.49, 2.88, -0.06], [0.09, 0.12, 0.07], [0, 0, -s * 0.35]), color: DARK, k: 0.05, paint: true })),
  ...both((s) => ({ d: limb([s * 0.74, 1.42, 0.16], [s * 0.66, 0.98, 0.72], 0.25, 0.2), color: FUR, k: 0.14 })),
  ...both((s) => ({ d: limb([s * 0.66, 0.98, 0.72], [s * 0.42, 1.06, 1.06], 0.2, 0.17), color: DARK, k: 0.1 })),
  ...both((s) => ({ d: egg([s * 0.66, 0.36, 0.42], [0.42, 0.38, 0.62], [0, s * 0.3, 0]), color: FUR, k: 0.16 })),
  ...both((s) => ({ d: egg([s * 0.82, 0.26, 1.0], [0.24, 0.25, 0.3], [0, s * 0.3, 0]), color: FOOT, k: 0.14 })),
], [-1.35, -0.12, -1.1], [1.35, 3.2, 1.55], 0.052);

const LEAF = "#8fb573", LEAF_LIGHT = "#b4d08f";
save("cay", [
  { d: limb([0, 0, 0], [0, 1.5, 0], 0.2, 0.13), color: "#8a5a38", k: 0.01 },
  { d: egg([0, 2.35, 0], [0.95, 0.9, 0.9]), color: LEAF, k: 0.08 },
  { d: egg([0.6, 2.0, 0.2], [0.6, 0.55, 0.55]), color: LEAF, k: 0.2 },
  { d: egg([-0.62, 2.1, 0.1], [0.58, 0.56, 0.55]), color: LEAF, k: 0.2 },
  { d: egg([-0.1, 3.0, 0.1], [0.62, 0.55, 0.55]), color: LEAF_LIGHT, k: 0.25 },
], [-1.4, -0.1, -1.1], [1.4, 3.7, 1.1], 0.11);
save("may", [
  { d: egg([0, 0.4, 0], [0.8, 0.55, 0.45]), color: "#ffffff", k: 0.01 },
  { d: egg([0.75, 0.28, 0], [0.55, 0.4, 0.38]), color: "#ffffff", k: 0.22 },
  { d: egg([-0.75, 0.26, 0.02], [0.52, 0.38, 0.36]), color: "#ffffff", k: 0.22 },
  { d: egg([0.28, 0.72, 0], [0.42, 0.38, 0.34]), color: "#ffffff", k: 0.2 },
], [-1.5, -0.25, -0.65], [1.5, 1.3, 0.65], 0.09);
save("bui", [
  { d: egg([0, 0.28, 0], [0.55, 0.42, 0.45]), color: LEAF, k: 0.01 },
  { d: egg([0.5, 0.2, 0.05], [0.36, 0.3, 0.32]), color: LEAF_LIGHT, k: 0.14 },
  { d: egg([-0.48, 0.2, 0.05], [0.38, 0.3, 0.33]), color: LEAF, k: 0.14 },
], [-1, -0.15, -0.6], [1, 0.85, 0.6], 0.08);
