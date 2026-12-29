import "server-only";
import { redirect } from "next/navigation";
import { requireUser } from "./auth.ts";
import { getProfile } from "./study.ts";

/** Dùng ở đầu mọi trang cần đăng nhập và đã khai mục tiêu. */
export async function requireLearner() {
  const user = await requireUser();
  const profile = (await getProfile(user.id)) ?? redirect("/bat-dau");
  return { user, profile };
}
