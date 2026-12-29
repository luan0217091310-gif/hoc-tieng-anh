import Link from "next/link";
import { PasswordForm } from "@/components/password-form.tsx";
import { Submit } from "@/components/submit.tsx";
import { signOutAction } from "@/lib/actions.ts";
import { GOALS, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Tài khoản" };

export default async function Account() {
  const { user, profile } = await requireLearner();
  return (
    <div className="khung max-w-3xl! pt-8">
      <h1 className="text-3xl">{user.name}</h1>
      <p className="mt-1 text-chu-phu">Tên đăng nhập: {user.username}</p>

      <section className="mt-10">
        <h2 className="text-xl">Mục tiêu</h2>
        <p className="mt-2">
          Học để {GOALS[profile.goal].name}. {profile.toeic ? `Muốn đạt ${profile.toeic} điểm TOEIC.` : "Chưa cần điểm TOEIC."}{" "}
          {profile.topics.length > 0 && `Thích bài về ${profile.topics.map((t) => TOPIC_NAME[t].toLowerCase()).join(", ")}.`}
        </p>
        <Link href="/bat-dau" className="nut nut-vien mt-4">Đổi mục tiêu</Link>
      </section>

      <section className="mt-10"><h2 className="text-xl">Đổi mật khẩu</h2><PasswordForm /></section>

      <form action={signOutAction} className="mt-10 border-t border-ke pt-6"><Submit className="nut nut-vien" waiting="Đang thoát…">Đăng xuất</Submit></form>
    </div>
  );
}
