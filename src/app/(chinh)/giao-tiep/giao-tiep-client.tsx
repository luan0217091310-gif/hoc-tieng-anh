"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  COLLOCATION_GROUP_LABEL,
  COLLOCATIONS,
  IDIOMS,
  type CollocationGroup,
  type PhraseLevel,
} from "@content/cum-tu.ts";
import {
  FORMALITY_LABEL,
  SITUATION_GROUP_LABEL,
  SITUATIONS,
  type Formality,
  type SituationGroup,
} from "@content/giao-tiep.ts";
import { playSound } from "@/components/player/audio.tsx";
import { Icon } from "@/components/ui.tsx";
import type { Sound } from "@/lib/study.ts";

type Tab = "tinh-huong" | "cum-tu" | "thanh-ngu";

const SPEEDS = [0.75, 1, 1.25] as const;
const SITUATION_GROUPS: SituationGroup[] = ["di-lai", "an-uong-mua-sam", "doi-song", "cong-viec"];
const COLLOCATION_GROUPS: CollocationGroup[] = ["make-do", "take-keep", "cong-viec", "tinh-tu-danh-tu", "doi-song"];
const LEVELS: PhraseLevel[] = ["B1", "B2", "C1"];
const FORMALITIES: Formality[] = ["than-mat", "lich-su", "trang-trong"];

export function GiaoTiepClient({ audioMap }: { audioMap: Record<string, string> }) {
  const [tab, setTab] = useState<Tab>("tinh-huong");
  const [speed, setSpeed] = useState<number>(1);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Bộ lọc tab 20 tình huống
  const [situationId, setSituationId] = useState<string>(SITUATIONS[0].id);
  const [formalityFilter, setFormalityFilter] = useState<"tat-ca" | Formality>("tat-ca");
  const [phraseSearch, setPhraseSearch] = useState("");

  // Bộ lọc tab Cụm từ
  const [colGroup, setColGroup] = useState<"tat-ca" | CollocationGroup>("tat-ca");
  const [colLevel, setColLevel] = useState<"tat-ca" | PhraseLevel>("tat-ca");
  const [colSearch, setColSearch] = useState("");

  // Bộ lọc tab Thành ngữ
  const [idiomLevel, setIdiomLevel] = useState<"tat-ca" | PhraseLevel>("tat-ca");
  const [idiomSearch, setIdiomSearch] = useState("");

  const stopRef = useRef<(() => void) | null>(null);
  const stopAudio = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlayingKey(null);
  };
  useEffect(() => () => stopAudio(), []);

  const speak = (text: string, voice: "W" | "M", key: string) => {
    if (playingKey === key) {
      stopAudio();
      return;
    }
    stopAudio();
    setPlayingKey(key);
    const url = audioMap[`${voice}|${text}`];
    const sound: Sound = url ? { audio: url, say: [[voice, text]] } : { say: [[voice, text]] };
    stopRef.current = playSound(sound, speed, () => {
      setPlayingKey((cur) => (cur === key ? null : cur));
      stopRef.current = null;
    });
  };

  const activeSituation = SITUATIONS.find((s) => s.id === situationId) ?? SITUATIONS[0];

  const shownPhrases = useMemo(() => {
    const q = phraseSearch.trim().toLowerCase();
    return activeSituation.phrases.filter((p) => {
      if (formalityFilter !== "tat-ca" && p.formality !== formalityFilter) return false;
      if (!q) return true;
      return (
        p.en.toLowerCase().includes(q) ||
        p.vi.toLowerCase().includes(q) ||
        p.reply.en.toLowerCase().includes(q) ||
        p.reply.vi.toLowerCase().includes(q)
      );
    });
  }, [activeSituation, formalityFilter, phraseSearch]);

  const shownCollocations = useMemo(() => {
    const q = colSearch.trim().toLowerCase();
    return COLLOCATIONS.filter((c) => {
      if (colGroup !== "tat-ca" && c.group !== colGroup) return false;
      if (colLevel !== "tat-ca" && c.level !== colLevel) return false;
      if (!q) return true;
      return (
        c.phrase.toLowerCase().includes(q) ||
        c.vi.toLowerCase().includes(q) ||
        c.exampleEn.toLowerCase().includes(q)
      );
    });
  }, [colGroup, colLevel, colSearch]);

  const shownIdioms = useMemo(() => {
    const q = idiomSearch.trim().toLowerCase();
    return IDIOMS.filter((i) => {
      if (idiomLevel !== "tat-ca" && i.level !== idiomLevel) return false;
      if (!q) return true;
      return (
        i.idiom.toLowerCase().includes(q) ||
        i.vi.toLowerCase().includes(q) ||
        i.exampleEn.toLowerCase().includes(q)
      );
    });
  }, [idiomLevel, idiomSearch]);

  return (
    <div className="khung pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl">Giao tiếp, cụm từ và thành ngữ</h1>
          <p className="mt-2 max-w-2xl text-chu-phu">
            20 tình huống thường gặp, cụm từ hay đi cùng nhau và thành ngữ từ B1 đến C1, kèm câu đáp lại và giọng đọc mẫu.
          </p>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Tốc độ đọc">
          <span className="mr-1 text-sm text-chu-phu">Tốc độ</span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={speed === s}
              onClick={() => setSpeed(s)}
              className="min-h-11 rounded-o border border-vien bg-mat px-3 text-sm tabular-nums aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:font-semibold aria-pressed:text-white"
            >
              {String(s).replace(".", ",")}×
            </button>
          ))}
        </div>
      </div>

      {/* Chuyển 3 mục chính */}
      <div role="tablist" aria-label="Nội dung giao tiếp" className="mt-6 flex flex-wrap gap-2 border-b border-ke pb-3">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tinh-huong"}
          onClick={() => {
            stopAudio();
            setTab("tinh-huong");
          }}
          className={`min-h-11 rounded-o border px-4 font-semibold ${
            tab === "tinh-huong" ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"
          }`}
        >
          20 tình huống (300 câu)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "cum-tu"}
          onClick={() => {
            stopAudio();
            setTab("cum-tu");
          }}
          className={`min-h-11 rounded-o border px-4 font-semibold ${
            tab === "cum-tu" ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"
          }`}
        >
          Cụm từ đi cùng nhau ({COLLOCATIONS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "thanh-ngu"}
          onClick={() => {
            stopAudio();
            setTab("thanh-ngu");
          }}
          className={`min-h-11 rounded-o border px-4 font-semibold ${
            tab === "thanh-ngu" ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"
          }`}
        >
          Thành ngữ B1–C1 ({IDIOMS.length})
        </button>
      </div>

      {tab === "tinh-huong" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start">
          {/* Danh sách 20 tình huống: chọn gọn trên điện thoại, cột trái trên máy tính */}
          <aside>
            <div className="lg:hidden">
              <label htmlFor="chon-tinh-huong" className="block text-sm font-semibold text-chu">
                Chọn tình huống (20)
              </label>
              <select
                id="chon-tinh-huong"
                value={activeSituation.id}
                onChange={(e) => {
                  stopAudio();
                  setSituationId(e.target.value);
                }}
                className="mt-1.5"
              >
                {SITUATION_GROUPS.map((g) => (
                  <optgroup key={g} label={SITUATION_GROUP_LABEL[g]}>
                    {SITUATIONS.filter((s) => s.group === g).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <nav aria-label="20 tình huống giao tiếp" className="hidden space-y-6 lg:block">
              {SITUATION_GROUPS.map((g) => (
                <div key={g}>
                  <h2 className="text-sm font-bold text-chu-phu">
                    {SITUATION_GROUP_LABEL[g]}
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {SITUATIONS.filter((s) => s.group === g).map((s) => {
                      const active = s.id === activeSituation.id;
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            aria-current={active ? "true" : undefined}
                            onClick={() => {
                              stopAudio();
                              setSituationId(s.id);
                            }}
                            className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-o px-3 py-2 text-left text-sm font-semibold transition-colors ${
                              active ? "bg-bang text-white" : "text-chu hover:bg-bang-nhat"
                            }`}
                          >
                            <span>{s.title}</span>
                            <span className={`text-sm tabular-nums ${active ? "text-white/85" : "text-chu-phu"}`}>
                              {s.phrases.length}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* 15 câu của tình huống đang chọn */}
          <section className="rounded-khoi border border-ke bg-mat p-5 sm:p-6">
            <div className="border-b border-ke pb-4">
              <p className="text-sm font-semibold text-bang">{SITUATION_GROUP_LABEL[activeSituation.group]}</p>
              <h2 className="mt-1 text-2xl">{activeSituation.title}</h2>
              <p className="mt-1 text-chu-phu">{activeSituation.summary}</p>

              <div className="mt-4 flex flex-col gap-3">
                <div>
                  <label htmlFor="tim-cau-giao-tiep" className="sr-only">Tìm câu trong tình huống</label>
                  <input
                    id="tim-cau-giao-tiep"
                    type="search"
                    value={phraseSearch}
                    onChange={(e) => setPhraseSearch(e.target.value)}
                    placeholder="Tìm câu tiếng Anh hoặc nghĩa tiếng Việt…"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc mức lịch sự">
                  <button
                    type="button"
                    aria-pressed={formalityFilter === "tat-ca"}
                    onClick={() => setFormalityFilter("tat-ca")}
                    className="min-h-11 rounded-o border border-vien bg-nen px-3 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                  >
                    Tất cả
                  </button>
                  {FORMALITIES.map((f) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={formalityFilter === f}
                      onClick={() => setFormalityFilter(f)}
                      className="min-h-11 rounded-o border border-vien bg-nen px-3 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                    >
                      {FORMALITY_LABEL[f]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {shownPhrases.length === 0 ? (
              <div className="py-8">
                <p>Không thấy câu nào khớp với bộ lọc hiện tại.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFormalityFilter("tat-ca");
                    setPhraseSearch("");
                  }}
                  className="nut nut-vien mt-3"
                >
                  Xem cả 15 câu
                </button>
              </div>
            ) : (
              <ul className="danh-sach mt-1">
                {shownPhrases.map((phrase, idx) => {
                  const askKey = `${activeSituation.id}-ask-${idx}`;
                  const repKey = `${activeSituation.id}-rep-${idx}`;
                  return (
                    <li key={phrase.en} className="py-5">
                      <div className="flex items-start gap-3">
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-o border border-ke bg-nen px-2.5 py-0.5 text-sm font-semibold text-chu-phu">
                            {FORMALITY_LABEL[phrase.formality]}
                          </span>
                          <p lang="en" className="mt-2 text-lg font-semibold leading-snug text-chu">
                            {phrase.en}
                          </p>
                          <p className="mt-1 text-chu-phu">{phrase.vi}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speak(phrase.en, "W", askKey)}
                          aria-label={`Nghe câu: ${phrase.en}`}
                          className={`nut size-11 shrink-0 p-0! ${playingKey === askKey ? "nut-chinh" : "nut-vien"}`}
                        >
                          <Icon name={playingKey === askKey ? "stop" : "play"} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-start gap-3 rounded-o border border-ke bg-nen p-3.5">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-bang">Câu đáp lại</p>
                          <p lang="en" className="mt-0.5 font-semibold text-chu">
                            {phrase.reply.en}
                          </p>
                          <p className="mt-0.5 text-sm text-chu-phu">{phrase.reply.vi}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speak(phrase.reply.en, "M", repKey)}
                          aria-label={`Nghe câu đáp lại: ${phrase.reply.en}`}
                          className={`nut size-11 shrink-0 p-0! ${playingKey === repKey ? "nut-chinh" : "nut-vien"}`}
                        >
                          <Icon name={playingKey === repKey ? "stop" : "play"} />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      )}

      {tab === "cum-tu" && (
        <div className="mt-6 max-w-4xl">
          <p className="rounded-o border border-ke bg-mat p-4 text-sm text-chu-phu">
            Thẻ ôn và trò chơi ghép cặp cho các cụm từ này sẽ được nối với bộ trò chơi từ vựng sau khi #32 được gộp.
          </p>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc nhóm cụm từ">
              <button
                type="button"
                aria-pressed={colGroup === "tat-ca"}
                onClick={() => setColGroup("tat-ca")}
                className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
              >
                Tất cả ({COLLOCATIONS.length})
              </button>
              {COLLOCATION_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={colGroup === g}
                  onClick={() => setColGroup(g)}
                  className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                >
                  {COLLOCATION_GROUP_LABEL[g]}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc trình độ cụm từ">
                <button
                  type="button"
                  aria-pressed={colLevel === "tat-ca"}
                  onClick={() => setColLevel("tat-ca")}
                  className="min-h-11 rounded-o border border-vien bg-mat px-3 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                >
                  Mọi mức
                </button>
                {LEVELS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={colLevel === l}
                    onClick={() => setColLevel(l)}
                    className="min-h-11 rounded-o border border-vien bg-mat px-3 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="flex-1">
                <label htmlFor="tim-cum-tu" className="sr-only">Tìm cụm từ</label>
                <input
                  id="tim-cum-tu"
                  type="search"
                  value={colSearch}
                  onChange={(e) => setColSearch(e.target.value)}
                  placeholder="Tìm cụm từ (ví dụ: decision, heavy)…"
                />
              </div>
            </div>
          </div>

          {shownCollocations.length === 0 ? (
            <div className="mt-6">
              <p>Không thấy cụm từ nào hợp với lựa chọn này.</p>
              <button
                type="button"
                onClick={() => {
                  setColGroup("tat-ca");
                  setColLevel("tat-ca");
                  setColSearch("");
                }}
                className="nut nut-vien mt-3"
              >
                Bỏ bộ lọc
              </button>
            </div>
          ) : (
            <ul className="danh-sach mt-6 rounded-khoi border border-ke bg-mat px-5">
              {shownCollocations.map((item) => {
                const key = `col-${item.id}`;
                return (
                  <li key={item.id} className="py-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span lang="en" className="text-xl font-bold text-bang">{item.phrase}</span>
                          <span className="rounded-o border border-ke bg-nen px-2 py-0.5 text-sm font-semibold text-chu-phu">
                            {item.level}
                          </span>
                          <span className="text-sm text-chu-phu">{COLLOCATION_GROUP_LABEL[item.group]}</span>
                        </div>
                        <p className="mt-1 font-semibold text-chu">{item.vi}</p>
                        <p className="mt-1 text-sm text-sai">{item.avoid}</p>
                        <p lang="en" className="mt-2 text-chu">{item.exampleEn}</p>
                        <p className="text-sm text-chu-phu">{item.exampleVi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(item.exampleEn, "W", key)}
                        aria-label={`Nghe ví dụ: ${item.phrase}`}
                        className={`nut size-11 shrink-0 p-0! ${playingKey === key ? "nut-chinh" : "nut-vien"}`}
                      >
                        <Icon name={playingKey === key ? "stop" : "play"} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {tab === "thanh-ngu" && (
        <div className="mt-6 max-w-4xl">
          <p className="rounded-o border border-ke bg-mat p-4 text-sm text-chu-phu">
            Thẻ ghi nhớ và trò chơi ghép cặp thành ngữ sẽ được nối với bộ trò chơi từ vựng sau khi #32 được gộp.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc trình độ thành ngữ">
              <button
                type="button"
                aria-pressed={idiomLevel === "tat-ca"}
                onClick={() => setIdiomLevel("tat-ca")}
                className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
              >
                Tất cả ({IDIOMS.length})
              </button>
              {LEVELS.map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={idiomLevel === l}
                  onClick={() => setIdiomLevel(l)}
                  className="min-h-11 rounded-o border border-vien bg-mat px-3.5 text-sm font-semibold aria-pressed:border-bang aria-pressed:bg-bang aria-pressed:text-white"
                >
                  {l} ({IDIOMS.filter((i) => i.level === l).length})
                </button>
              ))}
            </div>
            <div className="flex-1">
              <label htmlFor="tim-thanh-ngu" className="sr-only">Tìm thành ngữ</label>
              <input
                id="tim-thanh-ngu"
                type="search"
                value={idiomSearch}
                onChange={(e) => setIdiomSearch(e.target.value)}
                placeholder="Tìm thành ngữ hoặc nghĩa tiếng Việt…"
              />
            </div>
          </div>

          {shownIdioms.length === 0 ? (
            <div className="mt-6">
              <p>Không thấy thành ngữ nào hợp với lựa chọn này.</p>
              <button
                type="button"
                onClick={() => {
                  setIdiomLevel("tat-ca");
                  setIdiomSearch("");
                }}
                className="nut nut-vien mt-3"
              >
                Bỏ bộ lọc
              </button>
            </div>
          ) : (
            <ul className="danh-sach mt-6 rounded-khoi border border-ke bg-mat px-5">
              {shownIdioms.map((item) => {
                const key = `idiom-${item.id}`;
                return (
                  <li key={item.id} className="py-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span lang="en" className="text-xl font-bold text-bang">{item.idiom}</span>
                          <span className="rounded-o border border-ke bg-nen px-2 py-0.5 text-sm font-semibold text-chu-phu">
                            {item.level}
                          </span>
                        </div>
                        <p className="mt-1 font-semibold text-chu">{item.vi}</p>
                        <p className="mt-1 text-sm text-chu-phu">{item.meaningNote}</p>
                        <p lang="en" className="mt-2 text-chu">{item.exampleEn}</p>
                        <p className="text-sm text-chu-phu">{item.exampleVi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(item.exampleEn, "W", key)}
                        aria-label={`Nghe ví dụ thành ngữ: ${item.idiom}`}
                        className={`nut size-11 shrink-0 p-0! ${playingKey === key ? "nut-chinh" : "nut-vien"}`}
                      >
                        <Icon name={playingKey === key ? "stop" : "play"} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
