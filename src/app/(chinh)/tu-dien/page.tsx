import Link from "@/components/di.tsx";
import { DictionaryView } from "@/components/dict/dictionary-view.tsx";
import { hasExternalDict, lookupFull, searchDictionary } from "@/lib/dict-store.ts";
import { requireLearner } from "@/lib/page.ts";
import { hasWord } from "@/lib/vocab.ts";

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
    <div className="khung max-w-3xl! pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 className="text-3xl">Từ điển Anh–Việt</h1>
        <Link href="/tu-vung/cua-toi" className="noi inline-flex min-h-11 items-center">Từ của tôi</Link>
      </div>
      <p className="mt-2 text-chu-phu">
        Tra nghĩa, phiên âm, các dạng của từ và câu ví dụ; bấm một lần để lưu thẳng vào lịch ôn.
      </p>
      <DictionaryView
        initialQuery={query}
        initialEntry={entry ? { ...entry, saved } : null}
        initialSuggestions={suggestions}
        hasKaikki={hasExternalDict()}
      />
    </div>
  );
}
