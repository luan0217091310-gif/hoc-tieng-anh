import { createReadStream } from "node:fs";
import { fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { parseByteRange, videoFilePath, videoFileSize } from "@/lib/video-store.ts";

function streamFile(filePath: string, opts?: { start: number; end: number }): ReadableStream<Uint8Array> {
  const rs = createReadStream(filePath, opts);
  let closed = false;
  return new ReadableStream<Uint8Array>({
    start(controller) {
      rs.on("data", (chunk: string | Buffer) => {
        if (closed) return;
        try {
          controller.enqueue(typeof chunk === "string" ? Buffer.from(chunk) : new Uint8Array(chunk));
        } catch {
          closed = true;
          rs.destroy();
        }
      });
      rs.on("end", () => {
        if (closed) return;
        closed = true;
        try { controller.close(); } catch { /* đã đóng do trình duyệt hủy Range */ }
      });
      rs.on("error", (err) => {
        if (closed) return;
        closed = true;
        try { controller.error(err); } catch { /* bỏ qua nếu đã đóng */ }
      });
    },
    cancel() {
      closed = true;
      rs.destroy();
    },
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại nhé.");

  const { slug } = await params;
  const filePath = videoFilePath(slug);
  if (!filePath) return fail(404, "Chưa thấy tệp video này trong kho máy.");

  const size = videoFileSize(filePath);
  const range = parseByteRange(request.headers.get("range"), size);
  if (range === "invalid") {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }

  if (range) {
    const chunkSize = range.end - range.start + 1;
    return new Response(streamFile(filePath, { start: range.start, end: range.end }), {
      status: 206,
      headers: {
        "Content-Type": "video/webm",
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes ${range.start}-${range.end}/${size}`,
        "Content-Length": String(chunkSize),
        "Cache-Control": "private, max-age=3600",
      },
    });
  }

  return new Response(streamFile(filePath), {
    status: 200,
    headers: {
      "Content-Type": "video/webm",
      "Accept-Ranges": "bytes",
      "Content-Length": String(size),
      "Cache-Control": "private, max-age=3600",
    },
  });
}
