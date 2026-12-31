import Link from "@/components/di.tsx";
import { ThemeChoice } from "@/components/landing/theme.tsx";
import { PasswordForm } from "@/components/password-form.tsx";
import { Submit } from "@/components/submit.tsx";
import { signOutAction } from "@/lib/actions.ts";
import { aiReady } from "@/lib/ai.ts";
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

      <section className="mt-10">
        <h2 className="text-xl">Giao diện</h2>
        <p className="mt-1 text-chu-phu">Mặc định đi theo máy. Lựa chọn của bạn được nhớ trên trình duyệt này.</p>
        <ThemeChoice />
      </section>

      <section className="mt-10"><h2 className="text-xl">Đổi mật khẩu</h2><PasswordForm /></section>

      {user.role === "admin" && (
        <section className="mt-10"><h2 className="text-xl">Quản lý</h2><p className="mt-2">Thêm, sửa, duyệt bài học và xem danh sách người học.</p><Link href="/quan-ly" className="nut nut-vien mt-4">Mở trang quản lý</Link></section>
      )}

      <section className="mt-10">
        <h2 className="text-xl">Dữ liệu của bạn đi đâu</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6">
          <li>Kết quả học và bài viết nằm trên máy chạy trang này.</li>
          <li>Khi bấm micro, trình duyệt gửi giọng nói tới hãng làm trình duyệt để đổi thành chữ. Trang chỉ lưu phần chữ.</li>
          <li>{aiReady() ? "Khi nhờ xem bài viết, bài nói hoặc đóng vai, phần chữ đó được gửi tới Anthropic để AI Claude đọc. Tên và tài khoản của bạn không gửi kèm." : "Trang đang không dùng AI. Bài viết và bài nói được máy dò theo quy tắc ngay tại đây."}</li>
        </ul>
        <Link href="/nguon" className="noi mt-2 inline-flex min-h-11 items-center">Nguồn ảnh, giọng đọc và từ điển</Link>
      </section>

      <form action={signOutAction} className="mt-10 border-t border-ke pt-6"><Submit className="nut nut-vien" waiting="Đang thoát…">Đăng xuất</Submit></form>
    </div>
  );
}
