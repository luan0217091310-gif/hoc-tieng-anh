import Link from "@/components/di.tsx";
import { DictionaryView } from "@/components/dict/dictionary-view.tsx";
import { hasExternalDict, lookupFull, searchDictionary } from "@/lib/dict-store.ts";
import { requireLearner } from "@/lib/page.ts";
import { hasWord } from "@/lib/vocab.ts";
import { PageHead } from "@/components/tranh.tsx";

export const metadata = { title: "Từ điển Anh–Việt" };

export default async function DictionaryPage({ searchParams }: { searchParams: Promise<{ tu?: string }> }) {
  const { user } = await requireLearner();
  const { tu } = await searchParams;
  const query = typeof tu === "string" ? tu.trim() : "";
  const [entry, suggestions] = query
    ? await Promise.all([lookupFull(query), searchDictionary(query, 14)])
    : [null, []];
  const saved = entry ? await hasWord(user.id, entry.word) : false;

  return (
    <div className="khung max-w-5xl!">
      <PageHead title="Từ điển Anh–Việt" art="c-tim" wall="troi" actions={<Link href="/tu-vung/cua-toi" className="noi inline-flex min-h-11 items-center">Từ của tôi</Link>}>Tra nghĩa, phiên âm, các dạng của từ và câu ví dụ; bấm một lần để lưu thẳng vào lịch ôn.</PageHead>
      <DictionaryView
        initialQuery={query}
        initialEntry={entry ? { ...entry, saved } : null}
        initialSuggestions={suggestions}
        hasKaikki={hasExternalDict()}
      />
    </div>
  );
}
