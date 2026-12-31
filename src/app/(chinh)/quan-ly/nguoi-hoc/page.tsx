import Link from "@/components/di.tsx";
import { TemporaryPassword } from "@/components/admin/temporary-password.tsx";
import { Submit } from "@/components/submit.tsx";
import { setRoleAction } from "@/lib/actions.ts";
import { listUsers, requireAdmin } from "@/lib/admin.ts";

export const metadata = { title: "Người học" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Users() {
  const me = await requireAdmin();
  const users = await listUsers();
  return (
    <div className="khung max-w-3xl! pt-8">
      <Link href="/quan-ly" className="noi inline-flex min-h-11 items-center">Về quản lý bài học</Link>
      <h1 className="text-3xl">Người học</h1>
      <p className="mt-2 text-chu-phu">Người quên mật khẩu thì bạn cấp mật khẩu tạm, họ đăng nhập rồi tự đổi ở trang Tài khoản.</p>
      <ul className="danh-sach mt-6">
        {users.map((u) => (
          <li key={u.id} className="space-y-3 py-4">
            <div>
              <p className="font-semibold">{u.name} <span className="font-normal text-chu-phu">{u.username}{u.role === "admin" && ", người quản lý"}</span></p>
              <p className="text-chu-phu">Vào từ {date(u.createdAt)}. Đã học {u.lessons} bài{u.lastAt ? `, lần gần nhất ${date(u.lastAt)}` : ""}.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {u.id !== me.id && <TemporaryPassword user={u.id} name={u.name} />}
              {(u.id !== me.id || users.filter((x) => x.role === "admin").length > 1) && (
                <form action={setRoleAction}>
                  <input type="hidden" name="user" value={u.id} /><input type="hidden" name="role" value={u.role === "admin" ? "learner" : "admin"} />
                  <Submit className="nut nut-vien" waiting="Đang lưu…" aria-label={`${u.role === "admin" ? "Bỏ quyền quản lý của" : "Cho quản lý:"} ${u.name}`}>{u.role === "admin" ? "Bỏ quyền quản lý" : "Cho làm quản lý"}</Submit>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
