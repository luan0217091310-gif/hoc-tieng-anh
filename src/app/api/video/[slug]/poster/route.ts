import { readFile } from "node:fs/promises";
import { fail } from "@/lib/api.ts";
import { currentUser } from "@/lib/auth.ts";
import { posterFilePath } from "@/lib/video-store.ts";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = await currentUser();
  if (!user) return fail(401, "Chưa đăng nhập.");

  const { slug } = await params;
  const filePath = posterFilePath(slug);
  if (!filePath) return fail(404, "Không thấy ảnh bìa video.");

  const bytes = await readFile(filePath);
  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
