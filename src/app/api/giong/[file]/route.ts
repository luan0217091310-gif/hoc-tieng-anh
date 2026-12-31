import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { khoFile, VOICE_FILES } from "@/lib/kho.ts";

/** Đọc nối các mảnh của một tệp như một dòng liền. */
async function* joined(parts: string[]) {
  for (const part of parts) yield* createReadStream(/* turbopackIgnore: true */ part, { highWaterMark: 1 << 20 });
}

/** Đưa mô hình chấm giọng từ kho xuống trình duyệt. Giọng người học không đi qua đây: máy của họ tự chấm. */
export async function GET(_: Request, { params }: RouteContext<"/api/giong/[file]">) {
  const { file } = await params;
  if (!(await currentUser())) return fail(401, "Bạn cần đăng nhập.");
  const found = Object.hasOwn(VOICE_FILES, file) ? khoFile("giong", file) : null;
  if (!found) return fail(404, "Máy này chưa cài bộ chấm giọng.");
  // no-transform: nén mô hình tốn hơn mười giây mà không nhỏ đi mấy.
  return new Response(Readable.toWeb(Readable.from(joined(found.parts), { objectMode: false })) as ReadableStream, {
    headers: {
      "Content-Type": VOICE_FILES[file], "Cache-Control": "private, max-age=31536000, immutable, no-transform",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  });
}
