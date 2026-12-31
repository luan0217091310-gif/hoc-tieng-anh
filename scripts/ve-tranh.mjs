/**
 * Dựng tranh đất sét bằng Blender rồi nén vào public/tranh.
 *   node scripts/ve-tranh.mjs               dựng hết
 *   node scripts/ve-tranh.mjs c-doc o-nghe  chỉ dựng vài tranh
 *   node scripts/ve-tranh.mjs --ghi-co      chỉ ghi lại bảng cỡ tranh
 * Cần Blender 4.5 trở lên: đặt BLENDER=đường dẫn tới blender.exe, hoặc để trong KHO_DIR/cong-cu/blender.
 * Phông: KHO_DIR/cong-cu/phong/{baloo,literata}.ttf (đổi từ gói @fontsource bằng fonttools).
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const tools = path.join(process.env.KHO_DIR ?? "", "cong-cu");
const blender = process.env.BLENDER ?? path.join(tools, "blender/blender.exe");
const listOnly = process.argv.includes("--ghi-co");
if (!listOnly && !existsSync(blender)) { console.error(`Không thấy Blender ở ${blender}. Đặt BLENDER hoặc KHO_DIR.`); process.exit(1); }
const names = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const raw = process.argv.includes("--giu") ? "tranh-tho" : mkdtempSync(path.join(tmpdir(), "tranh-"));
mkdirSync(raw, { recursive: true });
const fonts = { dam: path.join(tools, "phong/baloo.ttf"), en: path.join(tools, "phong/literata.ttf") };
const run = listOnly ? { stdout: "", stderr: "" } : spawnSync(blender, ["-b", "--factory-startup", "-P", "scripts/ve-tranh/ve.py"], { env: { ...process.env, PYTHONUTF8: "1", VE_TRANH: JSON.stringify([path.resolve(raw), fonts, names]) }, encoding: "utf8", maxBuffer: 1 << 28 });
const bad = (run.stdout + run.stderr).split("\n").filter((l) => /Error|Traceback|line \d+/.test(l));
if (bad.length) console.error(bad.slice(0, 20).join("\n"));

mkdirSync("public/tranh", { recursive: true });
for (const file of readdirSync(raw).filter((f) => f.endsWith(".png"))) {
  const name = file.slice(0, -4), to = `public/tranh/${name}.webp`;
  if (name.startsWith("d-")) {
    // Lớp đồ mặc: mọi lớp cắt cùng một khung để chồng khít nhau.
    await sharp(path.join(raw, file)).extract({ left: 150, top: 60, width: 600, height: 690 }).resize({ width: 480 }).webp({ quality: 86, alphaQuality: 92 }).toFile(to);
    console.log(name, `${(statSync(to).size / 1024).toFixed(0)} KB`);
    continue;
  }
  // Cắt sát hình, thu về một cỡ, rồi vẽ bóng mềm dưới chân theo bề ngang của phần chạm đất.
  const side = name.startsWith("c-") ? 640 : 360, low = Math.round(side * 0.035);
  const cut = await sharp(await sharp(path.join(raw, file)).trim({ threshold: 6 }).toBuffer()).resize({ width: side, height: side - low, fit: "inside" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = cut.info;
  let left = width, right = 0;
  for (let y = Math.round(height * 0.88); y < height; y++) for (let x = 0; x < width; x++) if (cut.data[(y * width + x) * 4 + 3] > 128) { left = Math.min(left, x); right = Math.max(right, x); }
  const rx = (right - left) * 0.52, cx = (left + right) / 2;
  const shade = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height + low}"><defs><radialGradient id="b"><stop offset=".45" stop-color="#2a1608" stop-opacity=".42"/><stop offset="1" stop-color="#2a1608" stop-opacity="0"/></radialGradient></defs><ellipse cx="${cx}" cy="${height - low * 0.55}" rx="${rx}" ry="${low * 1.5}" fill="url(#b)"/></svg>`;
  await sharp(Buffer.from(shade)).composite([{ input: cut.data, raw: { width, height, channels: 4 }, left: 0, top: 0 }]).webp({ quality: 84, alphaQuality: 90 }).toFile(to);
  console.log(name, `${(statSync(to).size / 1024).toFixed(0)} KB`);
}
// Ghi cỡ từng tranh để trang chừa sẵn chỗ, và để gõ sai tên thì máy báo ngay.
const sizes = await Promise.all(readdirSync("public/tranh").filter((f) => f.endsWith(".webp")).sort().map(async (f) => { const { width, height } = await sharp(`public/tranh/${f}`).metadata(); return `  "${f.slice(0, -5)}": [${width}, ${height}],`; }));
writeFileSync("src/lib/tranh.ts", `/** Do scripts/ve-tranh.mjs sinh ra, đừng sửa tay. Tên tranh trong public/tranh và cỡ [rộng, cao]. */\nexport const TRANH = {\n${sizes.join("\n")}\n} as const;\nexport type Tranh = keyof typeof TRANH;\n`);
if (!process.argv.includes("--giu")) rmSync(raw, { recursive: true });
process.exit(bad.length ? 1 : 0);
