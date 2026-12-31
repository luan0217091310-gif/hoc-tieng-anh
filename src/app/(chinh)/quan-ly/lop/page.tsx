import Link from "@/components/di.tsx";
import { NewClass } from "@/components/lop/bieu-mau.tsx";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { requireAdmin } from "@/lib/admin.ts";
import { listClasses } from "@/lib/lop.ts";

export const metadata = { title: "Lớp học" };

export default async function Classes() {
  const me = await requireAdmin();
  const classes = await listClasses(me.id);
  return (
    <div className="khung">
      <PageHead title="Lớp học" art="c-giao-vien" wall="xanh" back={{ href: "/quan-ly", name: "Về quản lý bài học" }}>
        Tạo lớp, đưa mã cho người học tự vào, rồi giao bài và xem cả lớp vướng ở đâu.
      </PageHead>
      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {classes.length ? (
          <Paper title="Lớp của bạn">
            <ul className="danh-sach mt-2">
              {classes.map((c) => (
                <li key={c.id}>
                  <Link href={`/quan-ly/lop/${c.id}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3.5 hover:bg-bang-nhat">
                    <span className="text-lg font-semibold">{c.name}</span>
                    <span className="text-chu-phu tabular-nums">{c.members ? `${c.members} người học` : "chưa có ai"}, {c.assignments ? `${c.assignments} bài đã giao` : "chưa giao bài"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Paper>
        ) : <Empty art="c-giao-vien" title="Chưa có lớp nào">Đặt tên cho lớp đầu tiên, trang sẽ cho bạn một mã sáu chữ để đưa người học.</Empty>}
        <Paper title="Tạo lớp mới"><NewClass /></Paper>
      </div>
    </div>
  );
}
