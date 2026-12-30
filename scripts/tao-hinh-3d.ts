/**
 * Nặn các hình khối mềm của trang đầu rồi ghi ra public/3d. Chạy lại khi muốn sửa dáng: node scripts/tao-hinh-3d.ts
 *
 * Mỗi hình là vài khối tròn hòa vào nhau (hàm khoảng cách, SDF), rồi phủ lưới lên bề mặt. Làm sẵn ở đây để máy người xem không phải tính.
 * Tệp: Uint32 số đỉnh, Uint32 số chỉ số, vị trí Int16 x3 (chia 8000), pháp tuyến Int8 x3, màu Uint8 x3 (sRGB), chỉ số Uint16.
 */
import { mkdirSync, writeFileSync } from "node:fs";

type V = [number, number, number];
/** Một khối: khoảng cách tới mặt khối, màu, độ mềm khi hòa vào khối trước đó. `paint` thì chỉ tô màu, không thêm khối. */
type Part = { d: (p: V) => number; color: string; k: number; paint?: boolean };

const len = (x: number, y: number, z: number) => Math.hypot(x, y, z);
const turn = ([x, y, z]: V, [rx, ry, rz]: V): V => {
  let c = Math.cos(-rz), s = Math.sin(-rz); [x, y] = [x * c - y * s, x * s + y * c];
  c = Math.cos(-ry); s = Math.sin(-ry); [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(-rx); s = Math.sin(-rx); [y, z] = [y * c - z * s, y * s + z * c];
  return [x, y, z];
};
const at = (c: V, f: (p: V) => number, rot: V = [0, 0, 0]) => (p: V) => f(turn([p[0] - c[0], p[1] - c[1], p[2] - c[2]], rot));
const egg = (c: V, r: V, rot?: V) => at(c, ([x, y, z]) => { const a = len(x / r[0], y / r[1], z / r[2]); const b = len(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return b === 0 ? -Math.min(...r) : (a * (a - 1)) / b; }, rot);
const box = (c: V, h: V, round: number, rot?: V) => at(c, (p) => { const q = p.map((v, i) => Math.abs(v) - h[i] + round) as V; return len(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(...q), 0) - round; }, rot);
const limb = (a: V, b: V, ra: number, rb = ra) => (p: V) => {
  const ab = b.map((v, i) => v - a[i]) as V, ap = p.map((v, i) => v - a[i]) as V;
  const t = Math.min(1, Math.max(0, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)));
  return len(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t) - (ra + (rb - ra) * t);
};
const both = (f: (side: 1 | -1) => Part): Part[] => [f(1), f(-1)];
const rgb = (hex: string): V => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as V;

function mold(parts: Part[], low: V, high: V, step: number) {
  const n = low.map((l, i) => Math.ceil((high[i] - l) / step) + 1) as V;
  const colors = parts.map((p) => rgb(p.color));
  const field = (p: V): [number, V] => {
    let d = 1e9, c: V = colors[0];
    parts.forEach((part, i) => {
      const e = part.d(p);
      const h = Math.min(1, Math.max(0, 0.5 + (0.5 * (d - e)) / part.k));
      if (h > 0) c = c.map((v, j) => v + (colors[i][j] - v) * h) as V;
      if (!part.paint) d = d + (e - d) * h - part.k * h * (1 - h);
    });
    return [d, c];
  };
  const grid = new Float32Array(n[0] * n[1] * n[2]);
  const id = (x: number, y: number, z: number) => x + n[0] * (y + n[1] * z);
  const world = (x: number, y: number, z: number): V => [low[0] + x * step, low[1] + y * step, low[2] + z * step];
  for (let z = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++) grid[id(x, y, z)] = field(world(x, y, z))[0];

  const vertex = new Int32Array(grid.length).fill(-1);
  const points: V[] = [];
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < n[1] - 1; y++) for (let x = 0; x < n[0] - 1; x++) {
    let sum: V = [0, 0, 0], hits = 0;
    for (let e = 0; e < 12; e++) {
      const axis = e >> 2, u = e & 1, v = (e >> 1) & 1;
      const a: V = [0, 0, 0]; a[(axis + 1) % 3] = u; a[(axis + 2) % 3] = v;
      const b: V = [...a]; b[axis] = 1;
      const da = grid[id(x + a[0], y + a[1], z + a[2])], db = grid[id(x + b[0], y + b[1], z + b[2])];
      if (da < 0 === db < 0) continue;
      const t = da / (da - db);
      sum = sum.map((s, i) => s + a[i] + (b[i] - a[i]) * t) as V; hits++;
    }
    if (hits) { vertex[id(x, y, z)] = points.length; points.push(world(x + sum[0] / hits, y + sum[1] / hits, z + sum[2] / hits)); }
  }
  const index: number[] = [];
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < n[1] - 1; y++) for (let x = 1; x < n[0] - 1; x++) for (let axis = 0; axis < 3; axis++) {
    const o: V = [x, y, z], next: V = [x, y, z]; next[axis]++;
    const da = grid[id(...o)], db = grid[id(...next)];
    if (da < 0 === db < 0) continue;
    const u = (axis + 1) % 3, v = (axis + 2) % 3;
    const quad = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([i, j]) => { const c: V = [x, y, z]; c[u] -= i; c[v] -= j; return vertex[id(...c)]; });
    const [a, b, c, d] = da < 0 ? quad : [quad[3], quad[2], quad[1], quad[0]];
    index.push(a, b, c, a, c, d);
  }
  const e = step * 0.35;
  const normals = points.map(([x, y, z]) => { const g: V = [field([x + e, y, z])[0] - field([x - e, y, z])[0], field([x, y + e, z])[0] - field([x, y - e, z])[0], field([x, y, z + e])[0] - field([x, y, z - e])[0]]; const l = len(...g) || 1; return g.map((v) => v / l) as V; });
  return { points, normals, colors: points.map((p) => field(p)[1]), index };
}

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

const FUR = "#c0834a", DARK = "#8a5730", LIGHT = "#dba672", FOOT = "#6f452a", CHEEK = "#e59a72";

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
