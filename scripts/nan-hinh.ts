/** Nặn khối mềm bằng hàm khoảng cách (SDF) rồi phủ lưới lên bề mặt. Dùng chung cho tao-hinh-3d.ts và ve-tranh.ts. */
export type V = [number, number, number];
/** Một khối: khoảng cách tới mặt khối, màu, độ mềm khi hòa vào khối trước đó. `paint` thì chỉ tô màu, không thêm khối. */
export type Part = { d: (p: V) => number; color: string; k: number; paint?: boolean };

export const len = (x: number, y: number, z: number) => Math.hypot(x, y, z);
export const turn = ([x, y, z]: V, [rx, ry, rz]: V): V => {
  let c = Math.cos(-rz), s = Math.sin(-rz); [x, y] = [x * c - y * s, x * s + y * c];
  c = Math.cos(-ry); s = Math.sin(-ry); [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(-rx); s = Math.sin(-rx); [y, z] = [y * c - z * s, y * s + z * c];
  return [x, y, z];
};
export const at = (c: V, f: (p: V) => number, rot: V = [0, 0, 0]) => (p: V) => f(turn([p[0] - c[0], p[1] - c[1], p[2] - c[2]], rot));
export const egg = (c: V, r: V, rot?: V) => at(c, ([x, y, z]) => { const a = len(x / r[0], y / r[1], z / r[2]); const b = len(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return b === 0 ? -Math.min(...r) : (a * (a - 1)) / b; }, rot);
export const box = (c: V, h: V, round: number, rot?: V) => at(c, (p) => { const q = p.map((v, i) => Math.abs(v) - h[i] + round) as V; return len(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(...q), 0) - round; }, rot);
export const limb = (a: V, b: V, ra: number, rb = ra) => (p: V) => {
  const ab = b.map((v, i) => v - a[i]) as V, ap = p.map((v, i) => v - a[i]) as V;
  const t = Math.min(1, Math.max(0, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)));
  return len(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t) - (ra + (rb - ra) * t);
};
export const both = (f: (side: 1 | -1) => Part): Part[] => [f(1), f(-1)];
export const rgb = (hex: string): V => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as V;

export function mold(parts: Part[], low: V, high: V, step: number) {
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

export const FUR = "#c0834a", DARK = "#8a5730", LIGHT = "#dba672", FOOT = "#6f452a", CHEEK = "#e59a72";
