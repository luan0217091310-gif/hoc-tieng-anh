import "server-only";
import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { batch, one, run } from "./db.ts";

const derive = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>;
const COOKIE = "phien";
const SESSION_MS = 60 * 24 * 3600 * 1000;
const MAX_TRIES = 8;
const MAX_IP_TRIES = 20;
const LOCK_MS = 10 * 60 * 1000;
const SIGNUP_WINDOW_MS = 60 * 60 * 1000;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

const lastIp = (value: string | null) => value?.split(",").map((s) => s.trim()).filter(Boolean).at(-1);

/** Lấy IP thật chỉ khi chạy trên Vercel hoặc sau proxy đáng tin (TRUST_PROXY=1). Không biết IP thật thì trả null để tránh gom mọi người vào chung một giới hạn. */
async function clientKey(): Promise<string | null> {
  try {
    const h = await headers();
    const raw = process.env.VERCEL
      ? lastIp(h.get("x-vercel-forwarded-for")) ?? lastIp(h.get("x-forwarded-for")) ?? h.get("x-real-ip")?.trim()
      : process.env.TRUST_PROXY === "1"
        ? lastIp(h.get("x-forwarded-for")) ?? h.get("x-real-ip")?.trim()
        : undefined;
    if (raw) return raw.slice(0, 64);
  } catch { /* ngoài request Next.js */ }
  return null;
}

export const bumpStatement = (key: string, windowMs: number, now: number) => ({
  sql: `INSERT INTO login_attempts VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET
    count = CASE WHEN reset_at > ? THEN count + 1 ELSE 1 END,
    reset_at = CASE WHEN reset_at > ? THEN reset_at ELSE excluded.reset_at END`,
  args: [key, now + windowMs, now, now],
});

export async function waitMinutes(key: string, max: number, now: number): Promise<number> {
  const row = await one<{ count: number; reset_at: number }>("SELECT count, reset_at FROM login_attempts WHERE key = ?", [key]);
  return row && row.reset_at > now && row.count >= max ? Math.ceil((row.reset_at - now) / 60000) : 0;
}

/** Dọn phiên đã hết hạn và các mốc giới hạn thử cũ. */
export async function cleanupAuth(now = Date.now()) {
  await batch([
    { sql: "DELETE FROM sessions WHERE expires_at <= ?", args: [now] },
    { sql: "DELETE FROM login_attempts WHERE reset_at <= ?", args: [now] },
  ]);
}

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
  const now = Date.now();
  await cleanupAuth(now);
  const client = await clientKey();
  const signupKey = client ? `signup:ip:${client}` : null;
  const limit = Math.max(1, Number(process.env.SIGNUP_LIMIT ?? 10) || 10);
  if (signupKey) {
    const wait = await waitMinutes(signupKey, limit, now);
    if (wait > 0) return `Đã tạo quá nhiều tài khoản từ máy này. Bạn chờ ${wait} phút rồi thử lại.`;
  }

  const id = randomUUID();
  // Người đăng ký đầu tiên là người quản lý.
  const added = await run(`INSERT INTO users (id, username, name, password, created_at, role)
    VALUES (?, ?, ?, ?, ?, CASE WHEN EXISTS (SELECT 1 FROM users WHERE role = 'admin') THEN 'learner' ELSE 'admin' END) ON CONFLICT(username) DO NOTHING`,
    [id, username, name, await hashPassword(password), now]);
  if (added === 0) return "Tên đăng nhập này đã có người dùng. Bạn thử thêm số hoặc chữ khác.";
  if (signupKey) {
    const stmt = bumpStatement(signupKey, SIGNUP_WINDOW_MS, now);
    await run(stmt.sql, stmt.args);
  }
  await startSession(id);
  return null;
}

export async function signIn(username: string, password: string): Promise<string | null> {
  const now = Date.now();
  await cleanupAuth(now);
  const client = await clientKey();
  const userKey = client ? `login:u:${client}:${username}` : `login:u:${username}`;
  const ipKey = client ? `login:ip:${client}` : null;

  if (ipKey) {
    const ipWait = await waitMinutes(ipKey, MAX_IP_TRIES, now);
    if (ipWait > 0) return `Đã thử đăng nhập sai quá nhiều lần từ máy này. Bạn chờ ${ipWait} phút rồi thử lại.`;
  }
  const userWait = await waitMinutes(userKey, MAX_TRIES, now);
  if (userWait > 0) return `Đã thử sai ${MAX_TRIES} lần. Bạn chờ ${userWait} phút rồi thử lại.`;

  const user = await one<{ id: string; password: string }>("SELECT id, password FROM users WHERE username = ?", [username]);
  const ok = await verifyPassword(password, user?.password ?? (await decoy));
  if (!user || !ok) {
    await batch([bumpStatement(userKey, LOCK_MS, now), ...(ipKey ? [bumpStatement(ipKey, LOCK_MS, now)] : [])]);
    return "Tên đăng nhập hoặc mật khẩu chưa đúng.";
  }
  // Chỉ xóa mốc của cặp (máy, tên đăng nhập); giữ mốc theo IP để tránh đăng nhập tài khoản phụ nhằm xóa bộ đếm thử rải.
  await run("DELETE FROM login_attempts WHERE key = ?", [userKey]);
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
  const now = Date.now();
  const key = `pw:${userId}`;
  const wait = await waitMinutes(key, MAX_TRIES, now);
  if (wait > 0) return `Đã nhập sai mật khẩu cũ ${MAX_TRIES} lần. Bạn chờ ${wait} phút rồi thử lại.`;

  const user = await one<{ password: string }>("SELECT password FROM users WHERE id = ?", [userId]);
  if (!user || !(await verifyPassword(current, user.password))) {
    const stmt = bumpStatement(key, LOCK_MS, now);
    await run(stmt.sql, stmt.args);
    return "Mật khẩu đang dùng chưa đúng.";
  }
  await run("DELETE FROM login_attempts WHERE key = ?", [key]);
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
