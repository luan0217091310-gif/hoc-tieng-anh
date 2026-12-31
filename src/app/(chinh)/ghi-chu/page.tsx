import Link from "@/components/di.tsx";
import { NotesBoard } from "@/components/notes/notes-board.tsx";
import { SKILL_NAME } from "@/lib/labels.ts";
import { listNotes } from "@/lib/notes.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons } from "@/lib/study.ts";

export const metadata = { title: "Ghi chú của tôi" };

export default async function NotesPage() {
  const { user } = await requireLearner();
  const [notes, lessons] = await Promise.all([listNotes(user.id), getLessons()]);
  const lessonOptions = lessons.map((l) => ({
    id: l.id,
    title: l.title,
    skillLabel: SKILL_NAME[l.skill],
    level: l.level,
  }));

  return (
    <div className="khung max-w-3xl! pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 className="text-3xl">Ghi chú của tôi</h1>
        <Link href="/hom-nay" className="noi inline-flex min-h-11 items-center">Về Hôm nay</Link>
      </div>
      <p className="mt-2 text-chu-phu">Lưu lại điểm ngữ pháp, từ mới hoặc mẹo làm bài gắn với từng bài học hoặc từ vựng.</p>
      <NotesBoard initialNotes={notes} lessons={lessonOptions} />
    </div>
  );
}
