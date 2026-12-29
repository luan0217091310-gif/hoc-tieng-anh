import "server-only";
import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { one, run } from "./db.ts";

const derive = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>;
const COOKIE = "phien";
const SESSION_MS = 60 * 24 * 3600 * 1000;
const MAX_TRIES = 8;
const LOCK_MS = 10 * 60 * 1000;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString("base64")}.${(await derive(password.normalize("NFC"), salt, 32)).toString("base64")}`;
}

async function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(".").map((p) => Buffer.from(p, "base64"));
  return timingSafeEqual(key, await derive(password.normalize("NFC"), salt, 32));
}

// So với một mật khẩu giả khi tên không tồn tại, để thời gian trả lời không cho biết tên nào có thật.
const decoy = hashPassword(randomUUID());

async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expires = Date.now() + SESSION_MS;
  await run("INSERT INTO sessions VALUES (?, ?, ?)", [hashToken(token), userId, expires]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", expires, secure: process.env.COOKIE_SECURE === "1" || !!process.env.VERCEL,
  });
}

export type User = { id: string; username: string; name: string; role: "learner" | "admin" };

export const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const row = await one<User>(
    "SELECT u.id, u.username, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?",
    [hashToken(token), Date.now()],
  );
  return row ? { id: row.id, username: row.username, name: row.name, role: row.role } : null;
});

export async function requireUser(): Promise<User> {
  return (await currentUser()) ?? redirect("/dang-nhap");
}

export async function signUp(username: string, name: string, password: string): Promise<string | null> {
  const id = randomUUID();
  // Người đăng ký đầu tiên là người quản lý.
  const added = await run(`INSERT INTO users (id, username, name, password, created_at, role)
    VALUES (?, ?, ?, ?, ?, CASE WHEN EXISTS (SELECT 1 FROM users WHERE role = 'admin') THEN 'learner' ELSE 'admin' END) ON CONFLICT(username) DO NOTHING`,
    [id, username, name, await hashPassword(password), Date.now()]);
  if (added === 0) return "Tên đăng nhập này đã có người dùng. Bạn thử thêm số hoặc chữ khác.";
  await startSession(id);
  return null;
}

export async function signIn(username: string, password: string): Promise<string | null> {
  const now = Date.now();
  const tries = await one<{ count: number; reset_at: number }>("SELECT count, reset_at FROM login_attempts WHERE key = ?", [username]);
  if (tries && tries.reset_at > now && tries.count >= MAX_TRIES)
    return `Đã thử sai ${MAX_TRIES} lần. Bạn chờ ${Math.ceil((tries.reset_at - now) / 60000)} phút rồi thử lại.`;

  const user = await one<{ id: string; password: string }>("SELECT id, password FROM users WHERE username = ?", [username]);
  const ok = await verifyPassword(password, user?.password ?? (await decoy));
  if (!user || !ok) {
    await run(`INSERT INTO login_attempts VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET
      count = CASE WHEN reset_at > ? THEN count + 1 ELSE 1 END, reset_at = excluded.reset_at`, [username, now + LOCK_MS, now]);
    return "Tên đăng nhập hoặc mật khẩu chưa đúng.";
  }
  await run("DELETE FROM login_attempts WHERE key = ?", [username]);
  await startSession(user.id);
  return null;
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await run("DELETE FROM sessions WHERE token_hash = ?", [hashToken(token)]);
  jar.delete(COOKIE);
}

export async function changePassword(userId: string, current: string, next: string): Promise<string | null> {
  const user = await one<{ password: string }>("SELECT password FROM users WHERE id = ?", [userId]);
  if (!user || !(await verifyPassword(current, user.password))) return "Mật khẩu đang dùng chưa đúng.";
  await run("UPDATE users SET password = ? WHERE id = ?", [await hashPassword(next), userId]);
  await run("DELETE FROM sessions WHERE user_id = ?", [userId]);
  await startSession(userId);
  return null;
}

/** Người quản lý đặt mật khẩu tạm. Mọi thiết bị của tài khoản đó phải đăng nhập lại. */
export async function resetPassword(userId: string, password: string) {
  await run("UPDATE users SET password = ? WHERE id = ?", [await hashPassword(password), userId]);
  await run("DELETE FROM sessions WHERE user_id = ?", [userId]);
}
