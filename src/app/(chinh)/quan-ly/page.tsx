import Link from "@/components/di.tsx";
import { LEVELS, SKILLS } from "@content/types.ts";
import { Filter, type FilterChoice } from "@/components/filter.tsx";
import { DraftForm } from "@/components/admin/draft-form.tsx";
import { Submit } from "@/components/submit.tsx";
import { Empty, PageHead } from "@/components/tranh.tsx";
import { setStatusAction } from "@/lib/actions.ts";
import { isStatus, listLessons, requireAdmin, type Status } from "@/lib/admin.ts";
import { aiReady } from "@/lib/ai.ts";
import { PART_NAME, SET_NAME, SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { isSkill } from "@/lib/study.ts";

export const metadata = { title: "Quản lý bài học" };

const STATUS: Record<Status, string> = { draft: "Chờ duyệt", published: "Đang dùng", hidden: "Đã ẩn" };

export default async function Manage({ searchParams }: PageProps<"/quan-ly">) {
  await requireAdmin();
  const query = await searchParams;
  const all = await listLessons();
  const status: Status = isStatus(query.loc) ? query.loc : all.some((l) => l.status === "draft") ? "draft" : "published";
  const skill = isSkill(query.kynang) ? query.kynang : undefined;
  const shown = all.filter((l) => l.status === status && (!skill || l.skill === skill));
  const link = (change: Record<string, string | undefined>) => {
    const next: Record<string, string | undefined> = { loc: status, kynang: skill, ...change };
    return `/quan-ly?${new URLSearchParams(Object.entries(next).flatMap(([k, v]) => (v ? [[k, v]] : [])))}`;
  };

  return (
    <div className="khung">
      <PageHead title="Quản lý bài học" art="c-giao-vien" wall="xanh" actions={<>
        <Link href="/quan-ly/bai/moi" className="nut nut-chinh">Thêm bài mới</Link>
        <Link href="/quan-ly/lop" className="nut nut-vien">Lớp học</Link>
        <Link href="/quan-ly/nguoi-hoc" className="nut nut-vien">Người học</Link>
      </>}>Bài mới nằm ở mục Chờ duyệt, người học chưa thấy cho tới khi bạn duyệt.</PageHead>

      <details className="mt-6 giay px-5 py-2">
        <summary className="noi inline-flex min-h-11 items-center">Nhờ AI soạn bài nháp</summary>
        {aiReady() ? <DraftForm /> : <p className="pb-4">Trang chưa nối với AI. Người cài đặt trang làm theo phần “Bật AI” trong README, rồi mở lại trang này.</p>}
      </details>

      <div className="mt-6 space-y-4">
        <Filter label="Tình trạng" options={(Object.keys(STATUS) as Status[]).map((s): FilterChoice => [`${STATUS[s]} (${all.filter((l) => l.status === s).length})`, link({ loc: s }), s === status])} />
        <Filter label="Kỹ năng" options={[["Tất cả", link({ kynang: undefined }), !skill], ...SKILLS.map((s): FilterChoice => [SKILL_NAME[s], link({ kynang: s }), s === skill])]} />
      </div>

      {shown.length === 0 ? <div className="mt-10"><Empty title="Trống">{status === "draft" ? "Không có bài nào chờ duyệt. Bài mới thêm sẽ nằm ở đây cho tới khi bạn duyệt." : "Không có bài nào ở mục này."}</Empty></div> : (
        LEVELS.filter((lv) => shown.some((l) => l.level === lv)).map((lv) => (
          <section key={lv} className="giay to-giay mt-9">
            <h2 className="text-2xl">{lv}</h2>
            <ul className="danh-sach mt-1">
              {shown.filter((l) => l.level === lv).map((l) => (
                <li key={l.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                  <div className="min-w-0 flex-1 basis-60">
                    <p className="text-lg font-semibold">{l.title}</p>
                    <p className="text-chu-phu">{SKILL_NAME[l.skill]}, {TOPIC_NAME[l.topic].toLowerCase()}, {l.items} câu{l.set && l.set !== "luyen" ? `. ${SET_NAME[l.set]}` : l.part ? `. Luyện ${PART_NAME[l.part]}` : ""}{l.source === "added" ? ". Bài thêm" : l.source === "edited" ? ". Đã sửa" : ""}</p>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/quan-ly/bai/${l.id}`} className="nut nut-vien" aria-label={`Sửa bài ${l.title}`}>Sửa</Link>
                    <form action={setStatusAction}>
                      <input type="hidden" name="lesson" value={l.id} /><input type="hidden" name="status" value={status === "published" ? "hidden" : "published"} />
                      <Submit className={`nut ${status === "draft" ? "nut-chinh" : "nut-vien"}`} waiting="Đang lưu…" aria-label={`${status === "published" ? "Ẩn" : status === "draft" ? "Duyệt" : "Dùng lại"} bài ${l.title}`}>{status === "published" ? "Ẩn" : status === "draft" ? "Duyệt" : "Dùng lại"}</Submit>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
