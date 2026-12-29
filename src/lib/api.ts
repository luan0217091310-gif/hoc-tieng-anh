import "server-only";
import type { z } from "zod";
import { currentUser, type User } from "./auth.ts";

export const fail = (status: number, error: string, extra = {}) => Response.json({ error, ...extra }, { status });

const WINDOW_MS = 60_000;
const apiHits = new Map<string, { count: number; resetAt: number }>();

/** Kiểm tra nguồn gọi API. Header Origin hỏng hoặc khác host đều trả false (403), không để văng lỗi 500. */
export function sameOrigin(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host")?.trim().toLowerCase();
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

/** Giới hạn số lượt gọi API mỗi phút cho từng tài khoản, chống gửi dồn dập. */
export function checkRate(userId: string, now = Date.now()): Response | null {
  const limit = Math.max(1, Number(process.env.API_LIMIT_PER_MIN ?? 120) || 120);
  if (apiHits.size > 500) {
    for (const [key, entry] of apiHits) if (entry.resetAt <= now) apiHits.delete(key);
  }
  const hit = apiHits.get(userId);
  if (!hit || hit.resetAt <= now) {
    apiHits.set(userId, { count: 1, resetAt: now + WINDOW_MS });
    return null;
  }
  hit.count += 1;
  return hit.count > limit ? fail(429, "Bạn thao tác quá nhanh. Chờ một lát rồi thử lại nhé.") : null;
}

/** Phần chung của mọi đường API: đúng nguồn, đã đăng nhập, chưa vượt tốc độ, dữ liệu gửi lên đúng khuôn. */
export async function readBody<T extends z.ZodType>(request: Request, schema: T): Promise<{ user: User; body: z.infer<T> } | Response> {
  if (!sameOrigin(request)) return fail(403, "Yêu cầu đến từ trang khác.");
  const user = await currentUser();
  if (!user) return fail(401, "Phiên đăng nhập đã hết. Bạn đăng nhập lại, bài vẫn còn nguyên.");
  const limited = checkRate(user.id);
  if (limited) return limited;
  const input = schema.safeParse(await request.json().catch(() => null));
  return input.success ? { user, body: input.data } : fail(400, "Nội dung gửi lên không đọc được.");
}
