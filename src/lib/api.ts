import "server-only";
import type { z } from "zod";
import { currentUser, type User } from "./auth.ts";

export const fail = (status: number, error: string, extra = {}) => Response.json({ error, ...extra }, { status });

/** Phần chung của mọi đường API: đúng nguồn, đã đăng nhập, dữ liệu gửi lên đúng khuôn. */
export async function readBody<T extends z.ZodType>(request: Request, schema: T): Promise<{ user: User; body: z.infer<T> } | Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail(403, "Yêu cầu đến từ trang khác.");
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại, bài vẫn còn nguyên.");
  const input = schema.safeParse(await request.json().catch(() => null));
  return input.success ? { user, body: input.data } : fail(400, "Nội dung gửi lên không đọc được.");
}
