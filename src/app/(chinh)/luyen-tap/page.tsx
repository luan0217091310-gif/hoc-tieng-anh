import Link from "next/link";
import { grammarLessons } from "@content/ngu-phap/index.ts";
import { SKILLS, type Skill } from "@content/types.ts";
import { Pic } from "@/components/word/pic.tsx";
import { SKILL_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getLessons, getLessonStatus } from "@/lib/study.ts";
import { getWordStats } from "@/lib/vocab.ts";
import { sets } from "@/lib/word-sets.ts";

export const metadata = { title: "Luyện tập" };

const drawn = (word: string) => sets.flatMap((s) => s.words).find((w) => w.word === word)!.pic!;
const SKILL_LOOK: Record<Skill, [word: string, what: string]> = {
  nghe: ["headphones", "Hội thoại, bài nói, chép chính tả"], noi: ["microphone", "Đọc theo, trả lời, đóng vai"], doc: ["book", "Email, tin nhắn, bài báo ngắn"],
  viet: ["write", "Viết câu, viết email, nêu ý kiến"], tu: ["puzzle", "Điền từ, sửa câu, xếp câu"],
};

function Tile({ href, pic, name, what, note }: { href: string; pic: number; name: string; what: string; note: string }) {
  return (
    <li>
      <Link href={href} className="o-hinh h-full flex-row! items-center gap-4">
        <Pic id={pic} className="size-20" />
        <span className="min-w-0"><span className="block text-lg font-semibold leading-snug">{name}</span><span className="block leading-snug">{what}</span><span className="mt-1 block text-sm text-chu-phu">{note}</span></span>
      </Link>
    </li>
  );
}

export default async function Practice() {
  const { user } = await requireLearner();
  const [lessons, status, stats] = await Promise.all([getLessons(), getLessonStatus(user.id), getWordStats(user.id)]);
  const count = (skill: Skill) => {
    const own = lessons.filter((l) => !l.part && l.skill === skill);
    const done = own.filter((l) => status.get(l.id)?.done).length;
    return `${own.length} bài${done ? `, đã học ${done}` : ""}`;
  };
  return (
    <div className="khung pt-8">
      <h1 className="text-3xl">Luyện tập</h1>
      <p className="mt-2">Muốn luyện gì thì vào thẳng mục đó, thứ tự nào cũng được.</p>
      <section className="mt-8">
        <h2 className="text-xl">Từ vựng</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <Tile href="/tu-vung" pic={drawn("dictionary")} name="Từ vựng theo chủ đề" what="Thẻ có hình, nghe đọc, câu ví dụ" note={`${sets.length} bộ từ`} />
          <Tile href="/tu-vung/cua-toi" pic={drawn("dice")} name="Từ của tôi và bộ tự tạo" what="Tự dán bộ từ, chơi trò, nghe nối tiếp" note={stats.total ? `${stats.total} từ, ${stats.due} từ đến hẹn ôn` : "Chưa có từ nào"} />
          <Tile href="/tu-dien" pic={drawn("book")} name="Từ điển Anh–Việt" what="Tra nghĩa, phiên âm, dạng từ, ví dụ" note="Lưu thẳng để ôn" />
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-xl">Kỹ năng</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => <Tile key={s} href={`/tu-chon?kynang=${s}`} pic={drawn(SKILL_LOOK[s][0])} name={SKILL_NAME[s]} what={SKILL_LOOK[s][1]} note={count(s)} />)}
          <Tile href="/ngu-phap" pic={drawn("bricklayer")} name="Ngữ pháp" what="Sơ đồ câu, quy tắc, bài tập có gợi ý" note={`${grammarLessons.length} chủ điểm, A1 tới C1`} />
          <Tile href="/toeic" pic={drawn("medal")} name="TOEIC" what="Thi thử và luyện từng phần" note="Đủ bốn kỹ năng" />
        </ul>
      </section>
    </div>
  );
}
