import Link from "@/components/di.tsx";
import { notFound } from "next/navigation";
import type { Lesson } from "@content/types.ts";
import { Editor } from "@/components/admin/editor.tsx";
import { Submit } from "@/components/submit.tsx";
import { Icon } from "@/components/ui.tsx";
import { deleteDraftAction, previewLessonAction, setStatusAction } from "@/lib/actions.ts";
import { getLesson, requireAdmin } from "@/lib/admin.ts";

export const metadata = { title: "Sửa bài học" };

const EMPTY: Lesson = { id: "", skill: "tu", level: "A2", topic: "doi-song", title: "", hook: "", tip: { text: "", examples: [["", ""]] }, items: [] };
const STATE = { draft: "Bài đang chờ duyệt, người học chưa thấy.", published: "Bài đang dùng. Sửa xong bấm Lưu là người học thấy ngay.", hidden: "Bài đang ẩn, người học không thấy." };

export default async function EditLesson({ params }: PageProps<"/quan-ly/bai/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const found = id === "moi" ? null : (await getLesson(id)) ?? notFound();
  const field = <input type="hidden" name="lesson" value={id} />;

  return (
    <div className="khung max-w-4xl! pt-6">
      <Link href="/quan-ly" className="noi inline-flex min-h-11 items-center gap-1.5"><Icon name="back" />Về danh sách bài</Link>
      <h1 className="text-3xl sm:text-[2.6rem]">{found ? found.lesson.title : "Thêm bài mới"}</h1>
      <p className="mt-1 text-chu-phu">{found ? STATE[found.status] : "Lưu xong, bài nằm ở mục Chờ duyệt."}</p>
      {found && (
        <div className="mt-4 flex flex-wrap gap-3">
          <form action={previewLessonAction}>{field}<Submit className="nut nut-vien">Làm thử bài này</Submit></form>
          <Link href={`/in/${encodeURIComponent(id)}`} className="nut nut-vien">In ra giấy</Link>
          {found.status !== "published" && <form action={setStatusAction}>{field}<input type="hidden" name="status" value="published" /><Submit className="nut nut-vien" waiting="Đang lưu…">{found.status === "draft" ? "Duyệt bài" : "Dùng lại"}</Submit></form>}
          {found.status === "draft" && found.source === "added" && <form action={deleteDraftAction}>{field}<Submit className="nut nut-vien text-sai!" waiting="Đang xóa…">Xóa bài nháp</Submit></form>}
        </div>
      )}
      <Editor key={id} id={found ? id : null} initial={found?.lesson ?? EMPTY} />
    </div>
  );
}
