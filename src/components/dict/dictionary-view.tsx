"use client";
import { useState } from "react";
import type { DictEntry, DictSuggestion } from "@/lib/dict-store.ts";
import { Icon } from "../ui.tsx";
import { speakLines } from "../voice.ts";

type FoundEntry = DictEntry & { saved: boolean };

export function DictionaryView({
  initialQuery,
  initialEntry,
  initialSuggestions,
  hasKaikki,
}: {
  initialQuery: string;
  initialEntry: FoundEntry | null;
  initialSuggestions: DictSuggestion[];
  hasKaikki: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [entry, setEntry] = useState<FoundEntry | null>(initialEntry);
  const [suggestions, setSuggestions] = useState<DictSuggestion[]>(initialSuggestions);
  const [searched, setSearched] = useState(!!initialQuery);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function search(term: string) {
    const clean = term.trim();
    setQuery(term);
    if (!clean) {
      setEntry(null);
      setSuggestions([]);
      setSearched(false);
      setError("");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const r = await fetch(`/api/tu-dien?q=${encodeURIComponent(clean)}`);
      const data = await r.json();
      if (!r.ok) {
        setError(data.error ?? "Chưa tra được lúc này.");
        return;
      }
      setEntry(data.entry);
      setSuggestions(data.suggestions ?? []);
      setSearched(true);
      window.history.replaceState(null, "", `/tu-dien?tu=${encodeURIComponent(clean)}`);
    } catch {
      setError("Đang mất mạng, bạn thử lại sau nhé.");
    } finally {
      setBusy(false);
    }
  }

  async function saveToMyWords() {
    if (!entry || entry.saved || saving) return;
    setSaving(true);
    setError("");
    try {
      const sentence = entry.examples[0]?.en ?? "";
      const r = await fetch("/api/tu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: entry.word, sentence }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data.error ?? "Chưa lưu được từ này.");
        return;
      }
      setEntry((cur) => (cur ? { ...cur, saved: true } : cur));
    } catch {
      setError("Đang mất mạng, chưa lưu được từ.");
    } finally {
      setSaving(false);
    }
  }

  const visibleSuggestions = entry
    ? suggestions.filter((s) => s.word.toLowerCase() !== entry.word.toLowerCase())
    : suggestions;

  return (
    <div className="mt-6 space-y-6">
      <form
        onSubmit={(e) => { e.preventDefault(); void search(query); }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="o-tra-tu-dien" className="sr-only">Nhập từ tiếng Anh hoặc nghĩa tiếng Việt</label>
        <input
          id="o-tra-tu-dien"
          type="search"
          lang="en"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập từ tiếng Anh (ví dụ: schedule, reliable, children) hoặc nghĩa tiếng Việt…"
          className="flex-1"
        />
        <button type="submit" disabled={busy || !query.trim()} className="nut nut-chinh shrink-0">
          {busy ? "Đang tra…" : "Tra từ"}
        </button>
      </form>

      {!searched && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-chu-phu">
          <span>Thử nhanh:</span>
          {["schedule", "reliable", "colleague", "deadline", "children"].map((sample) => (
            <button
              key={sample}
              type="button"
              lang="en"
              onClick={() => void search(sample)}
              className="min-h-11 rounded-o border border-vien bg-mat px-3 font-semibold text-chu hover:bg-bang-nhat"
            >
              {sample}
            </button>
          ))}
        </div>
      )}

      {error && <p role="alert" className="font-semibold text-sai">{error}</p>}

      {entry && (
        <article className="hien rounded-khoi border border-ke bg-mat p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <h2 lang="en" className="text-3xl font-bold">{entry.word}</h2>
            {entry.ipa && <span className="text-lg text-chu-phu">{entry.ipa}</span>}
            <button
              type="button"
              className="nut nut-vien size-11 p-0!"
              aria-label={`Nghe từ ${entry.word}`}
              onClick={() => speakLines([["W", entry.word]])}
            >
              <Icon name="play" />
            </button>
            <div className="ml-auto">
              {entry.saved ? (
                <span className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-dung" role="status">
                  <Icon name="check" />Đã lưu để ôn
                </span>
              ) : (
                <button type="button" className="nut nut-chinh" disabled={saving} onClick={() => void saveToMyWords()}>
                  {saving ? "Đang lưu…" : "Lưu để ôn"}
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {entry.senses.map((s, i) => (
              <div key={i} className="border-t border-ke pt-3 first:border-t-0 first:pt-0">
                {s.pos && <p className="text-sm font-semibold text-bang">{s.pos}</p>}
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {s.glosses.map((g, gi) => <li key={gi}>{g}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {entry.forms.length > 0 && (
            <section className="mt-6 border-t border-ke pt-4">
              <h3 className="text-base font-bold">Các dạng của từ</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {entry.forms.map((f) => (
                  <li key={`${f.form}-${f.label}`} className="rounded-o border border-ke bg-nen px-3 py-1.5 text-sm">
                    <span lang="en" className="font-semibold">{f.form}</span>
                    <span className="ml-1.5 text-chu-phu">({f.label})</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {entry.examples.length > 0 && (
            <section className="mt-6 border-t border-ke pt-4">
              <h3 className="text-base font-bold">Câu ví dụ</h3>
              <ul className="danh-sach mt-1">
                {entry.examples.map((ex, i) => (
                  <li key={i} className="flex items-start justify-between gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <p lang="en" className="text-lg leading-snug">{ex.en}</p>
                      {ex.vi && <p className="mt-1 text-chu-phu">{ex.vi}</p>}
                    </div>
                    <button
                      type="button"
                      className="nut nut-vien size-11 shrink-0 p-0!"
                      aria-label={`Nghe câu ví dụ ${i + 1}`}
                      onClick={() => speakLines([["W", ex.en]])}
                    >
                      <Icon name="play" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="mt-5 text-xs text-chu-phu">
            Nguồn: {entry.source === "noi-bo" ? "Từ điển nội bộ CapyUp và CMU Pronouncing Dictionary" : "Từ điển nội bộ CapyUp, Wiktionary qua Kaikki (CC BY-SA 4.0) và CMU Pronouncing Dictionary"}.
          </p>
        </article>
      )}

      {searched && !entry && !busy && (
        <p className="text-chu-phu">
          Chưa thấy mục khớp chính xác cho “{query}”.{suggestions.length > 0 ? " Bạn thử chọn từ gợi ý bên dưới:" : " Bạn kiểm tra lại chính tả tiếng Anh nhé."}
        </p>
      )}

      {visibleSuggestions.length > 0 && (
        <section aria-label="Gợi ý từ liên quan">
          <h3 className="text-lg">{entry ? "Từ gần giống" : "Gợi ý khớp từ khóa"}</h3>
          <ul className="danh-sach mt-2">
            {visibleSuggestions.map((s) => (
              <li key={s.word}>
                <button
                  type="button"
                  onClick={() => void search(s.word)}
                  className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-left hover:bg-bang-nhat"
                >
                  <span>
                    <strong lang="en" className="text-lg">{s.word}</strong>
                    {s.pos && <span className="ml-2 text-sm text-chu-phu">{s.pos}</span>}
                  </span>
                  <span className="text-chu-phu">{s.vi}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-sm text-chu-phu">
        {hasKaikki
          ? "Đã nối kho Wiktionary/Kaikki trên máy (hơn 118.000 mục từ Anh–Việt)."
          : "Đang dùng từ điển nội bộ của trang (gắn KHO_DIR có tu-dien.db để mở rộng hơn 118.000 mục từ Kaikki/Wiktionary)."}
      </p>
    </div>
  );
}
