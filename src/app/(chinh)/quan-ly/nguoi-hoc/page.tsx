import Link from "@/components/di.tsx";
import { TemporaryPassword } from "@/components/admin/temporary-password.tsx";
import { Submit } from "@/components/submit.tsx";
import { PageHead } from "@/components/tranh.tsx";
import { setRoleAction } from "@/lib/actions.ts";
import { listUsers, requireAdmin } from "@/lib/admin.ts";

export const metadata = { title: "Người học" };

const date = (ms: number) => new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ms);

export default async function Users() {
  const me = await requireAdmin();
  const users = await listUsers();
  return (
    <div className="khung max-w-4xl!">
      <PageHead title="Người học" art="c-cap" wall="xanh" back={{ href: "/quan-ly", name: "Về quản lý bài học" }}>Người quên mật khẩu thì bạn cấp mật khẩu tạm, họ đăng nhập rồi tự đổi ở trang Tài khoản.</PageHead>
      <ul className="danh-sach giay mt-8 px-5 py-2 sm:px-8">
        {users.map((u) => (
          <li key={u.id} className="space-y-3 py-4">
            <div>
              <p className="text-lg font-semibold">{u.name} <span className="font-normal text-chu-phu">{u.username}{u.role === "admin" && ", người quản lý"}</span></p>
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
