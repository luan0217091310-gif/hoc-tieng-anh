import Link from "@/components/di.tsx";
import { NotesBoard } from "@/components/notes/notes-board.tsx";
import { SKILL_NAME } from "@/lib/labels.ts";
import { listNotes } from "@/lib/notes.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons } from "@/lib/study.ts";
import { PageHead } from "@/components/tranh.tsx";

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
    <div className="khung max-w-5xl!">
      <PageHead title="Ghi chú của tôi" art="c-ghi-chu" wall="vang" actions={<Link href="/hom-nay" className="noi inline-flex min-h-11 items-center">Về Hôm nay</Link>}>Lưu lại điểm ngữ pháp, từ mới hoặc mẹo làm bài gắn với từng bài học hoặc từ vựng.</PageHead>
      <NotesBoard initialNotes={notes} lessons={lessonOptions} />
    </div>
  );
}
