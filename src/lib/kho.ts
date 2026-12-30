import "server-only";
import { statSync } from "node:fs";
import path from "node:path";

/*
 * Kho dữ liệu lớn nằm ngoài repo, chỉ tới bằng biến KHO_DIR. Không có kho thì trang vẫn chạy, phần nào cần kho thì không hiện.
 */

/** Đường dẫn tới một tệp trong kho, null khi không có. */
export function khoFile(...parts: string[]): { file: string; size: number; version: string } | null {
  if (!process.env.KHO_DIR) return null;
  const file = path.join(/* turbopackIgnore: true */ process.env.KHO_DIR, ...parts);
  try {
    const { size, mtimeMs } = statSync(file);
    return { file, size, version: `${size.toString(36)}-${Math.round(mtimeMs).toString(36)}` };
  } catch {
    return null;
  }
}

/** Các tệp của bộ chấm giọng, do scripts/cai-giong.mjs đặt vào kho. */
export const VOICE_FILES: Record<string, string> = {
  "am-vi.onnx": "application/octet-stream", "am-vi.json": "application/json",
  "ort.wasm.min.mjs": "text/javascript", "ort-wasm-simd-threaded.mjs": "text/javascript", "ort-wasm-simd-threaded.wasm": "application/wasm",
};

export type VoiceKit = { version: string; megabytes: number };

/** Bộ chấm giọng đã cài đủ chưa. */
export function voiceKit(): VoiceKit | null {
  const files = Object.keys(VOICE_FILES).map((f) => khoFile("giong", f));
  if (files.some((f) => !f)) return null;
  return { version: files[0]!.version, megabytes: Math.round(files.reduce((sum, f) => sum + f!.size, 0) / 1e6) };
}
