/**
 * Cài bộ chấm giọng vào kho dữ liệu ngoài repo: mô hình nhận âm vị và thư viện chạy mô hình trong trình duyệt.
 *
 *   KHO_DIR=C:/duong-dan/kho npm run cai-giong
 *
 * Cần uv (https://docs.astral.sh/uv/) để đổi mô hình một lần. Tải khoảng 420 MB, giữ lại 140 MB. Chạy lại thì chỉ làm phần còn thiếu.
 * Không cài thì trang vẫn chạy: phần nói theo vẫn thu và nghe lại được, chỉ không có chấm giọng.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, createReadStream, createWriteStream, existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

try { process.loadEnvFile(".env.local"); } catch { /* chưa có tệp cài đặt riêng */ }
if (!process.env.KHO_DIR) { console.error("Chưa đặt KHO_DIR. Xem mục “Bật chấm giọng” trong README."); process.exit(1); }

// Ghim đúng bản đã đo trong docs/do-giong.md. Đổi bản thì đo lại rồi mới đổi mức cắt trong src/lib/pronounce.ts.
const MODEL = "https://huggingface.co/bobboyms/wav2vec2-base-en-phoneme-ctc-41h/resolve/04111e5d2ee8030f715b057f076defa227827454";
const MODEL_FILES = [["config.json"], ["vocab.json"], ["model.safetensors", "sha256", "72a9b7f4d348e8dd85bd887e29ba635a2bd2fe503f1a7f16687c5bb2844afef7"]];
const RUNTIME = "https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.31.1.tgz";
const RUNTIME_SUM = "5GeH+bWQ+HxM10z7erGlsWqryrwMbSvm/1tkIsKTT48g0fI19VXVVC435t4t7VsPdSQeS7NmuZPXrQ73k82URw==";
const RUNTIME_FILES = ["ort.wasm.min.mjs", "ort-wasm-simd-threaded.mjs", "ort-wasm-simd-threaded.wasm"];

const out = path.resolve(process.env.KHO_DIR, "giong");
const temp = path.join(out, "tam");
const missing = (names) => names.some((n) => !existsSync(path.join(out, n)));
const run = (command, args, options = {}) => { const { status } = spawnSync(command, args, { stdio: "inherit", ...options }); if (status !== 0) throw new Error(`${command} không chạy xong.`); };

async function download(url, file, algorithm, sum) {
  console.log(`Tải ${path.basename(file)}…`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Không tải được ${url}: ${response.status}`);
  await pipeline(Readable.fromWeb(response.body), createWriteStream(file));
  if (!sum) return;
  const hash = createHash(algorithm);
  await pipeline(createReadStream(file), hash);
  if (hash.digest(sum.endsWith("=") ? "base64" : "hex") !== sum) throw new Error(`${path.basename(file)} tải về không đúng bản đã kiểm.`);
}

mkdirSync(temp, { recursive: true });
if (missing(RUNTIME_FILES)) {
  await download(RUNTIME, path.join(temp, "ort.tgz"), "sha512", RUNTIME_SUM);
  run("tar", ["-xzf", "ort.tgz", ...RUNTIME_FILES.map((f) => `package/dist/${f}`)], { cwd: temp });
  for (const f of RUNTIME_FILES) copyFileSync(path.join(temp, "package/dist", f), path.join(out, f));
}
if (missing(["am-vi.onnx", "am-vi.json"])) {
  for (const [name, algorithm, sum] of MODEL_FILES) await download(`${MODEL}/${name}`, path.join(temp, name), algorithm, sum);
  console.log("Đổi mô hình sang dạng chạy được trong trình duyệt, mất vài phút…");
  run("uv", ["run", "--no-project", path.resolve("scripts/doi-giong.py"), temp, path.join(temp, "am-vi.onnx")]);
  for (const f of ["am-vi.json", "am-vi.onnx"]) renameSync(path.join(temp, f), path.join(out, f));
}
rmSync(temp, { recursive: true });
console.log(`Xong. Bộ chấm giọng nằm ở ${out}. Khởi động lại trang để dùng.`);
