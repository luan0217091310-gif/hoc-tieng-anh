/**
 * Cảnh 3D của trang đầu: sân trường, cổng, lớp học. Trang chỉ đưa vào một số từ 0 tới 1 (đã cuộn tới đâu), cảnh tự lo máy quay.
 * Khối cứng (nhà, bàn, sách) gộp thành một lưới duy nhất cho nhẹ; khối mềm (capybara, cây, mây) nặn sẵn bằng scripts/tao-hinh-3d.ts.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type V3 = readonly [number, number, number];
type Key = { p: number; from: V3; to: V3; shift?: number };

const C = {
  grass: "#a9cf8c", grassDark: "#8fbd78", path: "#f1dcb8", stone: "#e4c795", wall: "#fff1d6", wallShade: "#f6dfb9", roof: "#e08a52", roofDark: "#c56f3c",
  wood: "#b97a48", woodDark: "#8d5732", woodLight: "#d9a066", mint: "#b9dcc4", mintDark: "#8fc2a2", board: "#17483a", chalk: "#f5cf4d", glass: "#cfe9f3",
  orange: "#f0914a", cream: "#fff8e8", red: "#dc6b54", blue: "#7fb4cf", ink: "#3a2618", gold: "#f3c057", pink: "#f3b3a0", plaster: "#fff0d8", floor: "#e9c69a", seam: "#d3a673",
} as const;
const BOOKS = [C.orange, C.mintDark, C.red, C.blue, C.gold, C.cream, C.pink, C.woodLight];

/** Máy quay dừng ở ba chỗ trong lớp để người xem kịp đọc ba thẻ. `shift` đẩy cảnh sang phải, nhường chỗ cho chữ. */
const WIDE: Key[] = [
  { p: 0, from: [0.3, 2.3, 21.6], to: [0.3, 2.75, 0], shift: 0.17 },
  { p: 0.05, from: [0.3, 2.3, 21], to: [0.3, 2.7, 0], shift: 0.17 },
  { p: 0.26, from: [-0.25, 1.95, 4.4], to: [0, 1.95, -6], shift: 0 },
  { p: 0.42, from: [-0.7, 1.85, -1.7], to: [1.5, 1.6, -9] },
  { p: 0.55, from: [-0.8, 1.85, -2.1], to: [1.5, 1.6, -9] },
  { p: 0.64, from: [1.5, 1.8, -2.9], to: [-2.2, 1.55, -9.4] },
  { p: 0.74, from: [1.5, 1.8, -3.3], to: [-2.2, 1.55, -9.4] },
  { p: 0.83, from: [-0.7, 1.95, -4.2], to: [1.15, 2, -12] },
  { p: 0.92, from: [-0.7, 1.95, -4.5], to: [1.15, 2, -12] },
  { p: 1, from: [1.7, 1.7, -7.6], to: [5, 1.62, -7.7] },
];
const TALL: Key[] = [
  { p: 0, from: [0.9, 2.5, 21.8], to: [0.9, 5.3, 0] },
  { p: 0.05, from: [0.9, 2.5, 21.2], to: [0.9, 5.2, 0] },
  { p: 0.26, from: [-0.1, 1.95, 4.4], to: [0, 1.95, -6] },
  { p: 0.42, from: [0.2, 1.9, -1.4], to: [1.75, 0.35, -9] },
  { p: 0.55, from: [0.2, 1.9, -1.8], to: [1.75, 0.35, -9] },
  { p: 0.64, from: [1.3, 1.85, -3.3], to: [-3, 0.25, -7.5] },
  { p: 0.74, from: [1.3, 1.85, -3.6], to: [-3, 0.25, -7.5] },
  { p: 0.83, from: [1.2, 2, -4.6], to: [2.35, 0.6, -10.8] },
  { p: 0.92, from: [1.2, 2, -4.9], to: [2.35, 0.6, -10.8] },
  { p: 1, from: [2.1, 1.7, -7.6], to: [5, 1.62, -7.7] },
];

const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Gom khối cứng: mỗi khối mang màu riêng theo đỉnh, cuối cùng nhập thành một lưới. */
class Bag {
  private parts: THREE.BufferGeometry[] = [];
  add(geometry: THREE.BufferGeometry, color: string, at: V3 = [0, 0, 0], turn: V3 = [0, 0, 0], size: V3 = [1, 1, 1]) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(...size)));
    for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal") g.deleteAttribute(name);
    const c = new THREE.Color(color);
    const count = g.getAttribute("position").count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) c.toArray(colors, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    this.parts.push(g);
  }
  box(w: number, h: number, d: number, color: string, at: V3, turn?: V3, round = 0.05) {
    this.add(new RoundedBoxGeometry(w, h, d, Math.max(w, h, d) > 1 && round > 0.06 ? 3 : 1, Math.min(round, w / 2.01, h / 2.01, d / 2.01)), color, at, turn);
  }
  tube(top: number, bottom: number, h: number, color: string, at: V3, turn?: V3) { this.add(new THREE.CylinderGeometry(top, bottom, h, top > 0.1 ? 28 : 10), color, at, turn); }
  ball(r: number, color: string, at: V3, size?: V3) { this.add(new THREE.SphereGeometry(r, r > 5 ? 40 : r > 0.12 ? 20 : 10, r > 5 ? 24 : r > 0.12 ? 14 : 8), color, at, undefined, size); }
  mesh(material: THREE.Material) {
    const mesh = new THREE.Mesh(mergeGeometries(this.parts), material);
    this.parts.forEach((g) => g.dispose());
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  }
}

async function soft(name: string): Promise<THREE.BufferGeometry> {
  const response = await fetch(`/3d/${name}.bin`);
  if (!response.ok) throw new Error(`Không tải được hình ${name}`);
  const data = await response.arrayBuffer();
  const [v, n] = new Uint32Array(data, 0, 2);
  const position = Float32Array.from(new Int16Array(data, 8, v * 3), (x) => x / 8000);
  const normal = Float32Array.from(new Int8Array(data, 8 + v * 6, v * 3), (x) => x / 127);
  const raw = new Uint8Array(data, 8 + v * 9, v * 3);
  const colors = new Float32Array(v * 3);
  const c = new THREE.Color();
  for (let i = 0; i < v; i++) c.setRGB(raw[i * 3] / 255, raw[i * 3 + 1] / 255, raw[i * 3 + 2] / 255, THREE.SRGBColorSpace).toArray(colors, i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(data.slice(8 + v * 12, 8 + v * 12 + n * 2)), 1));
  return g;
}

/** Chữ trong cảnh vẽ ra tấm ảnh nhỏ rồi dán lên khối. */
function lettering(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext("2d")!, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function school(bag: Bag) {
  // Tường trước chừa cửa giữa, hai cánh nhà thấp hơn.
  for (const s of [1, -1]) {
    bag.box(3.7, 4.4, 0.4, C.wall, [s * 3.15, 2.2, 0]);
    bag.box(3.7, 0.7, 0.5, C.mint, [s * 3.15, 0.35, 0.03]);
    for (const x of [2.35, 3.95]) {
      bag.box(1.16, 1.5, 0.2, C.cream, [s * x, 2.3, 0.2], undefined, 0.12);
      bag.box(1.3, 0.14, 0.42, C.woodLight, [s * x, 1.5, 0.28]);
      bag.ball(0.17, C.red, [s * (x - 0.3), 1.66, 0.34]); bag.ball(0.17, C.gold, [s * x, 1.68, 0.36]); bag.ball(0.17, C.pink, [s * (x + 0.3), 1.66, 0.34]);
    }
    bag.tube(0.17, 0.2, 3.4, C.cream, [s * 1.45, 1.7, 0.75]);
  }
  // Chỉ một cánh nhà bên phải: bên trái để trời thoáng cho chữ.
  bag.box(4.2, 3.1, 5, C.wallShade, [7.05, 1.55, -3]); bag.box(4.7, 0.35, 5.6, C.roof, [7.05, 3.25, -3], undefined, 0.15);
  for (const x of [6.1, 7.9]) bag.box(1.1, 1.3, 0.16, C.cream, [x, 1.75, -0.48], undefined, 0.12);
  bag.box(2.7, 1.1, 0.4, C.wall, [0, 3.85, 0]);
  const gable = new THREE.Shape([new THREE.Vector2(-5.7, 0), new THREE.Vector2(5.7, 0), new THREE.Vector2(0, 2.5)]);
  bag.add(new THREE.ExtrudeGeometry(gable, { depth: 13.4, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 }), C.roof, [0, 4.4, -13]);
  const porch = new THREE.Shape([new THREE.Vector2(-2.05, 0), new THREE.Vector2(2.05, 0), new THREE.Vector2(0, 1.35)]);
  bag.add(new THREE.ExtrudeGeometry(porch, { depth: 1.1, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }), C.roofDark, [0, 3.75, 0]);
  bag.box(3.6, 0.35, 1.2, C.cream, [0, 3.58, 0.55]);
  bag.tube(0.62, 0.62, 0.2, C.cream, [0, 5.75, 0.62], [Math.PI / 2, 0, 0]);
  bag.tube(0.52, 0.52, 0.22, C.mint, [0, 5.75, 0.64], [Math.PI / 2, 0, 0]);
  bag.box(0.07, 0.36, 0.05, C.ink, [0, 5.9, 0.78]); bag.box(0.07, 0.28, 0.05, C.ink, [0.1, 5.7, 0.78], [0, 0, -2]);
  bag.box(3.4, 0.16, 1.7, C.stone, [0, 0.08, 1.1]); bag.box(4, 0.1, 2.3, C.path, [0, 0.03, 1.3]);
}

function yard(bag: Bag) {
  bag.add(new THREE.CircleGeometry(60, 48), C.grass, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  bag.add(new THREE.PlaneGeometry(2.4, 26), C.path, [0, 0.012, 14.6], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 15; i++) bag.box(0.85 + (i % 3) * 0.12, 0.07, 0.62, C.stone, [i % 2 ? 0.5 : -0.48, 0.03, 2.9 + i * 1.35], [0, (i % 5) * 0.12 - 0.2, 0], 0.035);
  for (const [x, z, r] of [[-19, -30, 8], [-6, -38, 9], [12, -32, 10], [27, -26, 9], [-33, -26, 8]] as const) bag.ball(r, C.grassDark, [x, -r * 0.45, z], [1.5, 0.8, 1]);
  // Hoa trong cỏ: rải theo góc vàng nên đều mà không thẳng hàng.
  for (let i = 0; i < 80; i++) {
    const a = i * 2.399963, r = 2.2 + Math.sqrt(i) * 1.35, x = Math.cos(a) * r, z = 11 + Math.sin(a) * r * 0.75;
    if (Math.abs(x) < 1.7 || z < 1.8) continue;
    bag.tube(0.018, 0.018, 0.2, C.grassDark, [x, 0.1, z]);
    bag.ball(0.075, [C.cream, C.gold, C.pink, C.orange][i % 4], [x, 0.22, z], [1, 0.7, 1]);
  }
  for (const s of [1, -1]) for (let i = 0; i < 8; i++) {
    bag.box(0.16, 0.8, 0.1, C.cream, [s * (9.6 + i * 0.9), 0.4, 1.4], undefined, 0.05);
    if (i < 7) bag.box(0.9, 0.09, 0.06, C.cream, [s * (10.05 + i * 0.9), 0.52, 1.4]);
  }
}

function desk(bag: Bag, x: number, z: number, i: number) {
  bag.box(1.35, 0.09, 0.75, C.woodLight, [x, 0.92, z], undefined, 0.04);
  for (const a of [-0.55, 0.55]) for (const b of [-0.27, 0.27]) bag.tube(0.035, 0.035, 0.9, C.woodDark, [x + a, 0.45, z + b]);
  bag.box(0.72, 0.07, 0.55, C.mintDark, [x, 0.55, z + 0.8], undefined, 0.03);
  bag.box(0.72, 0.5, 0.07, C.mintDark, [x, 0.98, z + 1.05], undefined, 0.03);
  for (const a of [-0.28, 0.28]) for (const b of [0.6, 1.02]) bag.tube(0.028, 0.028, 0.55, C.woodDark, [x + a, 0.27, z + b]);
  bag.box(0.42, 0.06, 0.3, BOOKS[i % 5], [x - 0.28, 0.99, z], [0, 0.25, 0], 0.02);
  if (i % 2) bag.tube(0.07, 0.06, 0.16, C.cream, [x + 0.4, 1.04, z - 0.1]);
}

function classroom(bag: Bag) {
  bag.box(10, 0.1, 12.6, C.floor, [0, -0.02, -6.4], undefined, 0.02);
  for (let i = 0; i < 12; i++) bag.box(0.03, 0.02, 12.3, C.seam, [-4.6 + i * 0.84, 0.035, -6.4], undefined, 0.005);
  bag.box(0.2, 4.4, 12.6, C.plaster, [5, 2.2, -6.4]);
  // Tường trái có ba cửa sổ lớn.
  bag.box(0.2, 1.1, 12.6, C.mint, [-5, 0.55, -6.4]); bag.box(0.2, 1, 12.6, C.plaster, [-5, 3.9, -6.4]);
  for (const z of [-0.6, -4.2, -7.8, -11.8]) bag.box(0.2, 2.4, 1.3, C.plaster, [-5, 2.25, z]);
  for (const z of [-2.4, -6, -9.75]) { bag.box(0.12, 2.3, 0.09, C.cream, [-4.95, 2.25, z]); bag.box(0.12, 0.09, 2.5, C.cream, [-4.95, 2.25, z]); bag.box(0.4, 0.1, 2.5, C.woodLight, [-4.8, 1.1, z]); }
  bag.box(0.24, 1.1, 12.6, C.mint, [4.98, 0.55, -6.4]); bag.box(0.3, 0.08, 12.6, C.cream, [4.95, 1.12, -6.4]);
  bag.box(10, 4.4, 0.2, C.plaster, [0, 2.2, -12.6]); bag.box(10, 1.1, 0.24, C.mint, [0, 0.55, -12.58]);
  bag.box(10, 0.15, 12.6, C.cream, [0, 4.4, -6.4]);
  for (const z of [-2.5, -5.5, -8.5, -11.3]) bag.box(9.9, 0.2, 0.22, C.woodLight, [0, 4.25, z]);
  // Bảng, bàn giáo viên, thảm.
  bag.box(5.1, 2.25, 0.1, C.wood, [0, 2.45, -12.44], undefined, 0.05); bag.box(4.8, 1.95, 0.1, C.board, [0, 2.45, -12.4], undefined, 0.02);
  bag.box(4.8, 0.07, 0.2, C.woodLight, [0, 1.36, -12.3]);
  bag.box(2.3, 0.1, 0.95, C.wood, [-2.3, 1, -10.6]); bag.box(2.1, 0.95, 0.75, C.woodLight, [-2.3, 0.48, -10.6]);
  bag.ball(0.27, C.blue, [-3.05, 1.42, -10.6]); bag.tube(0.03, 0.03, 0.2, C.woodDark, [-3.05, 1.12, -10.6]); bag.tube(0.16, 0.18, 0.05, C.woodDark, [-3.05, 1.07, -10.6]);
  bag.ball(0.11, C.red, [-1.5, 1.16, -10.5]);
  for (let i = 0; i < 4; i++) bag.box(0.62 - i * 0.04, 0.1, 0.42, BOOKS[i], [-2.2, 1.1 + i * 0.1, -10.6], [0, i * 0.13, 0], 0.02);
  bag.add(new THREE.CylinderGeometry(1.7, 1.7, 0.04, 40), C.orange, [0, 0.05, -9.4]); bag.add(new THREE.CylinderGeometry(1.35, 1.35, 0.05, 40), C.cream, [0, 0.055, -9.4]);
  let i = 0;
  for (const z of [-3.6, -6, -8.2]) for (const x of [-3.4, 2.5]) desk(bag, x, z, i++);
  // Tủ sách áp tường phải: chỗ máy quay dừng trước khi sang phần chọn khóa học.
  bag.box(0.12, 3.3, 5, C.woodDark, [4.84, 1.7, -7.7]);
  for (const z of [-5.2, -10.2]) bag.box(0.75, 3.4, 0.14, C.wood, [4.5, 1.7, z]);
  for (let s = 0; s < 5; s++) bag.box(0.75, 0.12, 5, C.wood, [4.5, 0.1 + s * 0.81, -7.7]);
  for (let s = 0; s < 4; s++) {
    let z = -5.4;
    for (let k = 0; z > -9.95; k++) {
      const wide = 0.13 + ((k * 7 + s * 3) % 5) * 0.028, tall = 0.46 + ((k * 5 + s * 2) % 6) * 0.04;
      if ((k + s * 4) % 13 !== 12) bag.box(0.42, tall, wide, BOOKS[(k * 3 + s * 5) % 8], [4.42, 0.17 + s * 0.81 + tall / 2, z - wide / 2], undefined, 0.02);
      z -= wide + 0.012;
    }
  }
}

function accessories(bag: Bag, glasses: boolean) {
  // Tai nghe ôm đầu, sách mở trên tay. Tọa độ theo capybara nặn sẵn.
  bag.add(new THREE.TorusGeometry(0.74, 0.075, 12, 40, Math.PI), C.orange, [0, 2.24, -0.02], [-0.08, 0, 0], [1, 0.98, 1.2]);
  for (const s of [1, -1]) {
    bag.tube(0.29, 0.29, 0.2, C.orange, [s * 0.76, 2.22, 0], [0, 0, Math.PI / 2]);
    bag.tube(0.24, 0.27, 0.14, C.cream, [s * 0.66, 2.22, 0], [0, 0, Math.PI / 2]);
    bag.ball(0.092, C.ink, [s * 0.46, 2.5, 0.655], [0.8, 1, 0.75]);
    bag.ball(0.03, "#ffffff", [s * 0.455 + 0.025, 2.54, 0.727]);
    bag.add(new THREE.TorusGeometry(0.075, 0.017, 8, 14, Math.PI), C.ink, [s * 0.075, 2.13, 1.185], [0.1, 0, Math.PI]);
    bag.ball(0.05, C.ink, [s * 0.15, 2.34, 1.17], [1.1, 0.75, 0.6]);
    bag.box(0.62, 0.05, 0.78, C.red, [s * 0.31, 1.16, 1.2], [0.62, 0, s * 0.16], 0.02);
    bag.box(0.56, 0.08, 0.7, C.cream, [s * 0.29, 1.21, 1.18], [0.62, 0, s * 0.16], 0.03);
    for (let i = 0; i < 4; i++) bag.box(0.38, 0.012, 0.035, "#c9b18a", [s * 0.29, 1.355 - i * 0.075, 1.06 + i * 0.105], [0.62, 0, s * 0.16], 0.005);
    if (glasses) bag.add(new THREE.TorusGeometry(0.17, 0.025, 8, 24), C.ink, [s * 0.42, 2.5, 0.77], [0, s * 0.42, 0]);
  }
  if (glasses) bag.box(0.54, 0.03, 0.03, C.ink, [0, 2.53, 0.85]);
}

const note = (bag: Bag, color: string) => {
  bag.ball(0.16, color, [-0.16, 0, 0], [1.15, 0.85, 0.7]); bag.ball(0.16, color, [0.34, 0.08, 0], [1.15, 0.85, 0.7]);
  bag.tube(0.035, 0.035, 0.62, color, [0, 0.32, 0]); bag.tube(0.035, 0.035, 0.62, color, [0.5, 0.4, 0]);
  bag.box(0.56, 0.12, 0.08, color, [0.25, 0.68, 0], [0, 0, 0.16], 0.03);
};

export type Stage = { progress(p: number): void; pointer(x: number, y: number): void; night(on: boolean): void; resize(): void; play(): void; stop(): void; dispose(): void };

export async function openStage(canvas: HTMLCanvasElement, night: boolean): Promise<Stage> {
  const [capyShape, tree, cloud, bush] = await Promise.all([soft("capy"), soft("cay"), soft("may"), soft("bui"), document.fonts.load('800 40px "Baloo 2"'), document.fonts.load('500 40px "Literata Variable"')]);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xffffff, 26, 66);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);

  const clay = new THREE.MeshLambertMaterial({ vertexColors: true });
  // Hai nhóm để giấu bớt: cửa còn đóng thì không vẽ lớp học, vào lớp rồi thì không vẽ sân.
  const field = new THREE.Group(), room = new THREE.Group();
  scene.add(field, room);
  const front = new Bag(), inside = new Bag();
  yard(front); school(front); classroom(inside);
  field.add(front.mesh(clay)); room.add(inside.mesh(clay));

  const put = (shape: THREE.BufferGeometry, x: number, y: number, z: number, size: number, turn = 0) => { const m = new THREE.Mesh(shape, clay); m.position.set(x, y, z); m.scale.setScalar(size); m.rotation.y = turn; m.castShadow = m.receiveShadow = true; field.add(m); return m; };
  for (const [x, z, s, r] of [[-10.7, 6.4, 1.2, 0], [11.8, 2.6, 1.3, 2], [9.6, 6.6, 1, 3], [16, -3, 1.7, 5]] as const) put(tree, x, 0, z, s, r);
  for (const [x, z, s] of [[-2.3, 1.1, 0.8], [2.4, 1.1, 0.8], [-4.4, 0.9, 1], [4.6, 0.9, 1], [6.6, 0.5, 1.1], [-6.1, 0.4, 0.9], [4.9, 13.4, 0.75], [-5.6, 15.4, 0.7]] as const) put(bush, x, 0, z, s, x);

  // Ba capybara dùng chung một khối nặn: một đọc sách ngoài sân, một đứng lớp, một học trò.
  const seat = (home: THREE.Group, x: number, y: number, z: number, size: number, turn: number, glasses = false) => {
    const group = new THREE.Group();
    const body = new THREE.Mesh(capyShape, clay); body.castShadow = body.receiveShadow = true;
    const extra = new Bag(); accessories(extra, glasses);
    group.add(body, extra.mesh(clay));
    group.position.set(x, y, z); group.scale.setScalar(size); group.rotation.y = turn;
    home.add(group);
    return group;
  };
  const hero = seat(field, 1.75, 0, 13.1, 0.74, -0.26);
  const teacher = seat(room, 2.7, 0, -10.8, 0.8, -0.3, true);
  const pupil = seat(room, -3.35, 0.5, -7.35, 0.52, Math.PI * 0.62);

  const doors = [1, -1].map((s) => {
    const bag = new Bag();
    bag.box(1.28, 3.3, 0.12, C.wood, [s * -0.64, 1.65, 0]); bag.box(0.95, 1.1, 0.16, C.woodLight, [s * -0.64, 0.85, 0], undefined, 0.08); bag.box(0.95, 1.25, 0.16, C.woodLight, [s * -0.64, 2.3, 0], undefined, 0.08);
    bag.ball(0.08, C.gold, [s * -1.12, 1.55, 0.12]);
    const hinge = new THREE.Group(); hinge.add(bag.mesh(clay)); hinge.position.set(s * 1.3, 0.1, 0.05); field.add(hinge);
    return { hinge, side: s };
  });

  // Kính cửa sổ và đèn: ngày thì xanh nhạt, đêm thì sáng ấm.
  const glass = new THREE.MeshLambertMaterial({ color: C.glass, emissive: "#ffc766", emissiveIntensity: 0 });
  const panes: THREE.BufferGeometry[] = [];
  const pane = (w: number, h: number, x: number, y: number, z: number) => { const g = new THREE.PlaneGeometry(w, h); g.translate(x, y, z); panes.push(g); };
  for (const s of [1, -1]) { for (const x of [2.35, 3.95]) for (const a of [-0.25, 0.25]) for (const b of [-0.33, 0.33]) pane(0.44, 0.58, s * x + a, 2.3 + b, 0.315); }
  for (const x of [6.1, 7.9]) for (const a of [-0.23, 0.23]) pane(0.4, 1.05, x + a, 1.75, -0.39);
  field.add(new THREE.Mesh(mergeGeometries(panes), glass));
  const outside = new THREE.MeshBasicMaterial({ color: "#d8effa" });
  const view = new THREE.Mesh(new THREE.PlaneGeometry(12, 3), outside); view.position.set(-5.6, 2.3, -6.4); view.rotation.y = Math.PI / 2; room.add(view);
  const bulb = new THREE.MeshLambertMaterial({ color: "#fff3cf", emissive: "#ffd27a", emissiveIntensity: 0.9 });
  const shades = new Bag();
  for (const z of [-3.6, -7, -10]) { shades.tube(0.02, 0.02, 0.7, C.ink, [0, 4, z]); shades.add(new THREE.ConeGeometry(0.42, 0.34, 28, 1, true), C.orange, [0, 3.55, z]); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), bulb); ball.position.set(0, 3.42, z); room.add(ball); }
  const shade = clay.clone(); shade.side = THREE.DoubleSide; room.add(shades.mesh(shade));

  const plate = (home: THREE.Group, texture: THREE.Texture, w: number, h: number, at: V3) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false })); m.position.set(...at); home.add(m); };
  plate(field, lettering(1024, 224, (c, w, h) => { c.font = '800 168px "Baloo 2"'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff3d8"; c.fillText("CapyUp", w / 2, h / 2 + 14); }), 2.5, 0.55, [0, 4.32, 1.21]);
  // Câu viết ở nửa trên bảng để thẻ giới thiệu không che mất chữ.
  plate(room, lettering(1536, 608, (c) => {
    c.textBaseline = "alphabetic"; c.fillStyle = "#ffffff"; c.font = '500 88px "Literata Variable"';
    c.fillText("I", 70, 140); c.fillText("a little English every day.", 390, 140);
    c.fillStyle = C.chalk; c.fillRect(130, 150, 225, 9);
    c.fillStyle = "#cfe3d8"; c.font = '500 58px "Literata Variable"'; c.fillText("learn", 1250, 340); c.fillText("learned", 1250, 425); c.fillText("learning", 1250, 510);
  }), 4.6, 1.82, [0, 2.45, -12.33]);

  // Những thứ lơ lửng quanh capybara và trên trời.
  const drift: { it: THREE.Object3D; y: number; speed: number; swing: number; phase: number }[] = [];
  const floaty = (it: THREE.Object3D, speed: number, swing: number, phase: number) => drift.push({ it, y: it.position.y, speed, swing, phase });
  const puff = clay.clone(); puff.emissive.set("#ffffff");
  [[-13.4, 8.2, -9, 1.5], [-6.2, 7, -12, 1.05], [-8.6, 4.9, -20, 0.9], [9.6, 8.6, -7, 1.35], [15, 6.4, -9, 1.1]].forEach(([x, y, z, s], i) => { const m = put(cloud, x, y, z, s, 0.2); m.material = puff; m.castShadow = false; floaty(m, 0.35 + i * 0.05, 0.22, i * 1.7); });
  ([[0.62, 2.0, 13.4, 0.34, C.orange], [2.75, 2.42, 12.6, 0.3, C.mintDark], [0.42, 1.25, 13.8, 0.24, C.red]] as const).forEach(([x, y, z, s, color], i) => { const bag = new Bag(); note(bag, color); const m = bag.mesh(clay); m.castShadow = false; m.position.set(x, y, z); m.scale.setScalar(s); field.add(m); floaty(m, 1.1 + i * 0.2, 0.13, i * 2.1); });
  const paper = clay.clone(); paper.emissive.set("#c9b9a0"); paper.emissiveIntensity = 0;
  const bubble = (words: string, x: number, y: number, z: number, w: number, color: string, phase: number) => {
    const bag = new Bag();
    const q = 0.24, a = w / 2 - q, b = 0.26 - q + 0.001, pill = new THREE.Shape();
    pill.absarc(a, b, q, 0, Math.PI / 2, false); pill.absarc(-a, b, q, Math.PI / 2, Math.PI, false); pill.absarc(-a, -b, q, Math.PI, Math.PI * 1.5, false); pill.absarc(a, -b, q, Math.PI * 1.5, Math.PI * 2, false);
    bag.add(new THREE.ExtrudeGeometry(pill, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 4, curveSegments: 16 }), color, [0, 0, -0.04]); bag.add(new THREE.ConeGeometry(0.13, 0.26, 14), color, [-w * 0.22, -0.32, 0], [0, 0, Math.PI + 0.35]);
    const group = new THREE.Group(); const m = bag.mesh(paper); m.castShadow = false; group.add(m);
    const text = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.52), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, map: lettering(Math.round(w * 400), 208, (c, cw, ch) => { c.font = '800 118px "Baloo 2"'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = C.ink; c.fillText(words, cw / 2, ch / 2 + 10); }) }));
    text.position.z = 0.09; group.add(text); group.position.set(x, y, z); group.rotation.y = -0.12; field.add(group); floaty(group, 0.9, 0.1, phase); return group;
  };
  bubble("Hello!", 2.2, 2.82, 12.4, 0.98, C.cream, 0.6);
  const skyBubble = bubble("Let’s read", -0.95, 5.1, 9, 1.7, C.mint, 2.4);

  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(Float32Array.from({ length: 150 * 3 }, (_, i) => { const k = Math.floor(i / 3), a = k * 2.399963; return i % 3 === 0 ? Math.cos(a) * (12 + k * 0.32) : i % 3 === 1 ? 9 + ((k * 37) % 100) * 0.24 : -46 + (k % 7); }), 3)), new THREE.PointsMaterial({ color: "#fff4cf", size: 0.22, fog: false }));
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.7, 32, 24), new THREE.MeshBasicMaterial({ color: "#fff0c4", fog: false })); moon.position.set(11, 15.5, -42);
  field.add(stars, moon);

  const sky = new THREE.HemisphereLight("#ffffff", "#f0cfa0", 1.9);
  const sun = new THREE.DirectionalLight("#fff0d2", 2.3);
  sun.position.set(-8, 14, 19); sun.target.position.set(1, 0, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 20, bottom: -13, near: 1, far: 56 });
  const lamp = new THREE.PointLight("#ffedd0", 8, 13, 1.5); lamp.position.set(0, 3.2, -4.4);
  const lamp2 = new THREE.PointLight("#ffedd0", 8, 13, 1.5); lamp2.position.set(0.6, 3.2, -9.4);
  // Đèn sân ban đêm, để capybara vẫn đọc được sách.
  const lantern = new THREE.PointLight("#ffd9a6", 0, 14, 1.4); lantern.position.set(-0.3, 3.4, 16.4);
  scene.add(sky, sun, sun.target, lamp, lamp2, lantern);

  const setNight = (on: boolean) => {
    const air = new THREE.Color(on ? "#2b2f52" : "#fdeccb");
    scene.background = air; (scene.fog as THREE.Fog).color = air;
    sky.color.set(on ? "#a3acdf" : "#ffffff"); sky.groundColor.set(on ? "#6b5568" : "#f0cfa0"); sky.intensity = on ? 1.35 : 1.9;
    sun.color.set(on ? "#c3ccff" : "#fff0d2"); sun.intensity = on ? 1.1 : 2.3;
    glass.color.set(on ? "#8a6a3c" : C.glass); glass.emissiveIntensity = on ? 1.1 : 0; bulb.emissiveIntensity = on ? 1.8 : 0.9;
    lamp.color.set(on ? "#ffd39a" : "#fff0d8"); lamp2.color.copy(lamp.color);
    lantern.intensity = on ? 30 : 0; paper.emissiveIntensity = on ? 0.55 : 0;
    puff.emissiveIntensity = on ? 0.06 : 0.42;
    lamp.intensity = lamp2.intensity = on ? 12 : 8;
    outside.color.set(on ? "#3a4272" : "#d8effa");
    stars.visible = moon.visible = on;
  };
  setNight(night);

  let first = true, goal = 0, now = 0, px = 0, py = 0, tx = 0, ty = 0, frame = 0, tallView = false, level = 0, slow = 0, last = 0, width = 1, height = 1, stale = true;
  const resize = () => {
    const box = canvas.parentElement!.getBoundingClientRect();
    stale = true; // đổi cỡ thì khung vẽ bị xóa trắng, phải vẽ lại dù đang nghỉ
    width = Math.max(1, box.width); height = Math.max(1, box.height);
    tallView = width / height < 0.85;
    skyBubble.visible = !tallView; // khổ dọc: chữ nằm trên trời, không để bong bóng đè lên
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, Math.sqrt(1_600_000 / (width * height))) * [1, 0.8, 0.62][level]); renderer.setSize(width, height, false);
    camera.fov = tallView ? 46 : width / height < 1.4 ? 42 : 34;
  };
  const look = new THREE.Vector3();
  const aim = (p: number) => {
    const keys = tallView ? TALL : WIDE;
    const i = Math.max(0, keys.findIndex((k, n) => n === keys.length - 1 || p < keys[n + 1].p));
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    const t = b.p === a.p ? 0 : ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
    const calm = Math.max(0, 1 - p * 2);
    camera.position.set(mix(a.from[0], b.from[0], t) + px * (0.12 + 0.35 * calm), mix(a.from[1], b.from[1], t) - py * (0.06 + 0.14 * calm), mix(a.from[2], b.from[2], t));
    look.set(mix(a.to[0], b.to[0], t), mix(a.to[1], b.to[1], t), mix(a.to[2], b.to[2], t));
    camera.lookAt(look);
    const shift = mix(a.shift ?? 0, b.shift ?? 0, t);
    if (shift > 0.0005) camera.setViewOffset(width, height, -shift * width, 0, width, height); else camera.clearViewOffset();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const indoors = camera.position.z < -0.6;
    field.visible = !indoors; room.visible = p > 0.09; view.visible = indoors;
    if (first) { first = false; field.visible = room.visible = true; renderer.shadowMap.needsUpdate = true; } // bóng đổ chỉ tính một lần, lúc mọi thứ còn đủ
    const swing = ease(Math.min(1, Math.max(0, (p - 0.1) / 0.13)));
    for (const d of doors) d.hinge.rotation.y = d.side * swing * 1.75;
  };
  const draw = (time: number) => {
    frame = requestAnimationFrame(draw);
    // Đang mở hộp sách thì cảnh phía sau đứng yên, để dành sức máy cho hộp và lúc chuyển trang.
    if (!stale && document.querySelector("dialog[open]")) { last = time; return; }
    const gap = Math.min(100, time - last); last = time;
    // Máy yếu: khung hình chậm liên tục thì giảm độ nét, không giảm chuyển động.
    slow = Math.max(0, slow + (gap > 21 ? 1 : -1));
    if (slow > 24 && level < 2) { level++; slow = 0; resize(); }
    const k = 1 - Math.exp(-gap / 90);
    now += (goal - now) * k; px += (tx - px) * k * 0.5; py += (ty - py) * k * 0.5;
    const s = time / 1000;
    if (now < 0.4) {
      for (const d of drift) { d.it.position.y = d.y + Math.sin(s * d.speed + d.phase) * d.swing; if (d.swing < 0.2) d.it.rotation.z = Math.sin(s * d.speed * 0.8 + d.phase) * 0.09; }
      hero.scale.y = 0.74 * (1 + Math.sin(s * 1.6) * 0.011);
    } else { teacher.scale.y = 0.8 * (1 + Math.sin(s * 1.5) * 0.011); pupil.scale.y = 0.52 * (1 + Math.sin(s * 1.7 + 1) * 0.012); }
    aim(now);
    renderer.render(scene, camera);
    stale = false;
  };
  resize();
  await renderer.compileAsync(scene, camera);
  return {
    progress: (p) => { goal = p; }, pointer: (x, y) => { tx = x; ty = y; }, night: setNight, resize,
    play: () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } },
    stop: () => { cancelAnimationFrame(frame); frame = 0; },
    dispose: () => {
      cancelAnimationFrame(frame);
      scene.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.Points) { o.geometry.dispose(); for (const m of [o.material].flat()) { (m as THREE.MeshBasicMaterial).map?.dispose(); m.dispose(); } } });
      renderer.dispose();
    },
  };
}
