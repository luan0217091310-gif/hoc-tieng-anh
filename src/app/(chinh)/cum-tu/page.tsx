import Link from "@/components/di.tsx";
import { PageHead } from "@/components/tranh.tsx";
import { requireLearner } from "@/lib/page.ts";
import {
  getCollocationCards,
  getTabCounts,
  getVerbQuizData,
  getWordFamilies,
  getWordFormQuizData,
  type CumTuTab,
} from "@/lib/the-cum.ts";
import { CumTuClient } from "./cum-tu-client.tsx";

export const metadata = { title: "Thẻ cụm và họ từ" };

const VALID_TABS: readonly CumTuTab[] = ["the-cum", "dong-tu", "ho-tu", "dang-tu"];

function resolveTab(raw: string | undefined): CumTuTab {
  return VALID_TABS.includes(raw as CumTuTab) ? (raw as CumTuTab) : "the-cum";
}

export default async function CumTuPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { user } = await requireLearner();
  const params = await searchParams;
  const tab = resolveTab(params.tab);
  const counts = await getTabCounts(user.id);

  // Chỉ tải đúng dữ liệu của thẻ đang mở: hai tab bài tập không bao giờ kéo kèm danh sách đáp án/thẻ học.
  const cards = tab === "the-cum" ? await getCollocationCards(user.id) : undefined;
  const verbQuiz = tab === "dong-tu" ? getVerbQuizData() : undefined;
  const families = tab === "ho-tu" ? await getWordFamilies(user.id) : undefined;
  const formQuiz = tab === "dang-tu" ? getWordFormQuizData() : undefined;

  const tabs: { id: CumTuTab; label: string; count: number }[] = [
    { id: "the-cum", label: "Thẻ cụm", count: counts.collocations },
    { id: "dong-tu", label: "Chọn make / do / take / have / get", count: counts.verbQuiz },
    { id: "ho-tu", label: "Họ từ", count: counts.families },
    { id: "dang-tu", label: "Điền dạng từ TOEIC", count: counts.formQuiz },
  ];

  return (
    <div className="khung pb-16">
      <PageHead
        title="Thẻ cụm và họ từ"
        art="c-the"
        wall="hong"
        back={{ href: "/luyen-tap", name: "Luyện tập" }}
        actions={
          counts.dueWords > 0 ? (
            <Link href="/on-tu" className="nut nut-chinh">
              Ôn {counts.dueWords} thẻ đến hẹn
            </Link>
          ) : (
            <Link href="/on-tu" className="nut nut-vien">
              Mở lịch ôn từ
            </Link>
          )
        }
      >
        Học theo cụm đi cùng nhau để tránh ghép sai kiểu “do a decision”, và nắm gọn bốn dạng của một họ từ cho bài điền từ TOEIC Part 5.
      </PageHead>

      <nav aria-label="Chọn phần luyện cụm từ và họ từ" className="mt-2 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={`/cum-tu?tab=${t.id}`}
            className="chip"
            aria-current={tab === t.id ? "true" : undefined}
          >
            <span>{t.label}</span>
            <span className="text-sm opacity-80 tabular-nums">({t.count})</span>
          </Link>
        ))}
      </nav>

      <div className="mt-6">
        <CumTuClient
          userId={user.id}
          tab={tab}
          dueWords={counts.dueWords}
          cards={cards}
          verbQuiz={verbQuiz}
          families={families}
          formQuiz={formQuiz}
        />
      </div>
    </div>
  );
}
