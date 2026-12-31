import "server-only";
import { existsSync, statSync } from "node:fs";
import path from "node:path";

/*
 * Kho tệp nặng: video, mô hình chấm giọng, từ điển lớn. Tìm ở KHO_DIR trước, không có thì ở thư mục kho/ của repo.
 * Trên mạng, video và mô hình nằm ở kho tệp riêng: KHO_URL là địa chỉ gốc của kho đó, tệp xếp giống hệt thư mục kho/.
 * Không có kho thì trang vẫn chạy, phần nào cần kho thì không hiện.
 */

/** Địa chỉ một tệp ở kho trên mạng, null khi trang dùng kho ngay trên máy. */
export function khoUrl(...parts: string[]): string | null {
  const base = process.env.KHO_URL?.trim().replace(/\/+$/, "");
  return base ? [base, ...parts].join("/") : null;
}

/** Đường dẫn một tệp trong kho trên máy, null khi không có. */
export function khoPath(...parts: string[]): string | null {
  for (const dir of [process.env.KHO_DIR?.trim(), path.join(/* turbopackIgnore: true */ process.cwd(), "kho")]) {
    if (!dir) continue;
    const file = path.join(/* turbopackIgnore: true */ dir, ...parts);
    if (existsSync(/* turbopackIgnore: true */ file)) return file;
  }
  return null;
}

export type KhoFile = { /** Các mảnh theo thứ tự. GitHub không nhận tệp quá 100 MB nên tệp lớn trong repo được cắt thành .0, .1, … */ parts: string[]; size: number; version: string };

export function khoFile(...name: string[]): KhoFile | null {
  const whole = khoPath(...name);
  const parts: string[] = whole ? [whole] : [];
  if (!whole) for (let i = 0; ; i++) {
    const part = khoPath(...name.slice(0, -1), `${name.at(-1)}.${i}`);
    if (!part) break;
    parts.push(part);
  }
  if (!parts.length) return null;
  const stats = parts.map((p) => statSync(/* turbopackIgnore: true */ p));
  const size = stats.reduce((sum, s) => sum + s.size, 0);
  return { parts, size, version: `${size.toString(36)}-${Math.round(stats[0].mtimeMs).toString(36)}` };
}

/** Mô hình chấm giọng và bảng âm của nó. Phần chạy mô hình (ONNX Runtime) nằm ở public/cham-giong. */
export const VOICE_FILES: Record<string, string> = { "am-vi.onnx": "application/octet-stream", "am-vi.json": "application/json" };
/** Cỡ mô hình ở kho trên mạng. Đổi mô hình thì đổi số này, trình duyệt của người học sẽ tải lại. */
const ONLINE_MODEL_BYTES = 122429642;

export type VoiceKit = { version: string; megabytes: number; /** Cỡ mô hình, để biết đã tải đủ chưa. */ bytes: number; /** Nơi lấy mô hình, có dấu / ở cuối. */ from: string };

/** Bộ chấm giọng, null khi máy này chưa có đủ tệp. */
export function voiceKit(): VoiceKit | null {
  const online = khoUrl("giong");
  if (online) return { version: ONLINE_MODEL_BYTES.toString(36), megabytes: Math.round(ONLINE_MODEL_BYTES / 1e6), bytes: ONLINE_MODEL_BYTES, from: `${online}/` };
  const model = khoFile("giong", "am-vi.onnx");
  if (!model || !khoFile("giong", "am-vi.json")) return null;
  return { version: model.version, megabytes: Math.round(model.size / 1e6), bytes: model.size, from: "/api/giong/" };
}
