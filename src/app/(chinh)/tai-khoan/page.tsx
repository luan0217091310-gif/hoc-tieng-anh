import Link from "@/components/di.tsx";
import { MyCapy } from "@/components/goc/capy-toi.tsx";
import { OnThisDevice, SoundChoices } from "@/components/goc/tren-may.tsx";
import { Wardrobe } from "@/components/goc/tu-do.tsx";
import { ThemeChoice } from "@/components/landing/theme.tsx";
import { PasswordForm } from "@/components/password-form.tsx";
import { Submit } from "@/components/submit.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";
import { signOutAction } from "@/lib/actions.ts";
import { aiReady } from "@/lib/ai.ts";
import { GOALS, TOPIC_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Tài khoản" };

export default async function Account() {
  const { user, profile } = await requireLearner();
  return (
    <div className="khung">
      <PageHead title={user.name} wall="cam" picture={<MyCapy className="nhay-len -mb-1 w-28 sm:w-48 lg:w-56" />}
        actions={<form action={signOutAction}><Submit className="nut nut-vien" waiting="Đang thoát…">Đăng xuất</Submit></form>}>
        Tên đăng nhập: {user.username}
      </PageHead>

      <Paper title="Tủ đồ của capybara" art="o-hop-the" note="Món nào cũng mở sẵn. Capybara mặc bộ này ở trang Hôm nay và trên giấy khen." className="mt-10"><Wardrobe /></Paper>

      <div className="mt-12 grid items-start gap-x-8 gap-y-12 lg:grid-cols-2">
        <Paper title="Mục tiêu" art="o-cup" action={<Link href="/bat-dau" className="noi inline-flex min-h-11 items-center">Đổi mục tiêu</Link>}>
          <p className="mt-1">
            Học để {GOALS[profile.goal].name}. {profile.toeic ? `Muốn đạt ${profile.toeic} điểm TOEIC.` : "Chưa cần điểm TOEIC."}{" "}
            {profile.topics.length > 0 && `Thích bài về ${profile.topics.map((t) => TOPIC_NAME[t].toLowerCase()).join(", ")}.`}
          </p>
        </Paper>

        <Paper title="Nền và tiếng" art="o-loa" className="lg:row-span-2">
          <div className="mt-3 space-y-6">
            <div><h3 className="text-lg">Nền</h3><ThemeChoice /></div>
            <SoundChoices />
          </div>
        </Paper>

        <Paper title="Đổi mật khẩu"><PasswordForm /></Paper>

        <Paper title="Chỉ nằm trên máy này" note="Trình duyệt này giữ, máy chủ không có."><OnThisDevice /></Paper>

        <Paper title="Dữ liệu của bạn đi đâu">
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Kết quả học và bài viết nằm trên máy chạy trang này.</li>
            <li>Khi bấm micro ở bài nói, trình duyệt gửi giọng nói tới hãng làm trình duyệt để đổi thành chữ. Trang chỉ lưu phần chữ.</li>
            <li>{aiReady() ? "Khi nhờ xem bài viết, bài nói hoặc đóng vai, phần chữ đó được gửi tới Anthropic để AI Claude đọc. Tên và tài khoản của bạn không gửi kèm." : "Trang đang không dùng AI. Bài viết và bài nói được máy dò theo quy tắc ngay tại đây."}</li>
          </ul>
          <Link href="/nguon" className="noi mt-2 inline-flex min-h-11 items-center">Nguồn ảnh, giọng đọc và từ điển</Link>
        </Paper>

        <Paper title="Lớp học" action={<Link href="/lop" className="noi inline-flex min-h-11 items-center">Mở lớp của tôi</Link>}><p className="mt-1">Vào lớp bằng mã của giáo viên, chọn thứ giáo viên được xem, rời lớp lúc nào cũng được.</p></Paper>

        {user.role === "admin" && <Paper title="Quản lý" action={<Link href="/quan-ly" className="noi inline-flex min-h-11 items-center">Mở trang quản lý</Link>}><p className="mt-1">Thêm, sửa, duyệt bài học và xem danh sách người học.</p></Paper>}
      </div>
    </div>
  );
}
