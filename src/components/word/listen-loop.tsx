"use client";
import Link from "@/components/di.tsx";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WordCard } from "@/lib/word-play.ts";
import { playSound } from "../player/audio.tsx";
import { Icon } from "../ui.tsx";

const RATES = [0.75, 1, 1.25, 1.5] as const;
type Stage = "tu" | "nghia" | "vi-du" | null;

function speakOnce(text: string, lang: "en-US" | "vi-VN", rate: number, done: () => void): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    const t = setTimeout(done, 450);
    return () => clearTimeout(t);
  }
  const synth = window.speechSynthesis;
  let alive = true;
  let guard: ReturnType<typeof setTimeout> | null = null;
  const finish = () => {
    if (!alive) return;
    alive = false;
    if (guard) clearTimeout(guard);
    done();
  };
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  const voices = synth.getVoices().filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (voices.length) u.voice = voices.find((v) => /natural|online|google/i.test(v.name)) ?? voices[0];
  u.onend = u.onerror = finish;
  // Dự phòng khi trình duyệt thiếu gói giọng đọc và không phát sự kiện onend.
  const estMs = Math.max(2200, Math.min(12_000, Math.round((text.length * 140) / Math.max(0.5, rate))));
  guard = setTimeout(finish, estMs);
  synth.speak(u);
  return () => {
    alive = false;
    if (guard) clearTimeout(guard);
    synth.cancel();
  };
}

/** Nghe nối tiếp từng từ: đọc từ tiếng Anh → nghĩa tiếng Việt → câu ví dụ, hỗ trợ tốc độ và lặp lại khi đi đường. */
export function ListenLoop({ title, back, cards }: { title: string; back: string; cards: WordCard[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stage, setStage] = useState<Stage>(null);
  const [rate, setRate] = useState<number>(1);
  const [loopDeck, setLoopDeck] = useState(true);
  const [repeatWord, setRepeatWord] = useState(false);
  const [sayMeaning, setSayMeaning] = useState(true);
  const [sayExample, setSayExample] = useState(true);

  const stopRef = useRef<(() => void) | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settings = useRef({ rate, loopDeck, repeatWord, sayMeaning, sayExample });
  useEffect(() => { settings.current = { rate, loopDeck, repeatWord, sayMeaning, sayExample }; });

  const halt = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStage(null);
  }, []);

  useEffect(() => halt, [halt]);

  useEffect(() => {
    if (!playing || cards.length === 0) {
      halt();
      return;
    }
    let cancelled = false;
    const card = cards[index];
    const cfg = settings.current;

    const pause = (ms: number, next: () => void) => {
      timerRef.current = setTimeout(() => { if (!cancelled) next(); }, ms);
    };

    const runQueue = (steps: (() => void)[], at = 0) => {
      if (cancelled) return;
      if (at >= steps.length) {
        pause(800, () => {
          if (cancelled) return;
          if (index + 1 < cards.length) {
            setIndex((i) => i + 1);
          } else if (settings.current.loopDeck) {
            setIndex(0);
          } else {
            setPlaying(false);
            setStage(null);
          }
        });
        return;
      }
      steps[at]();
    };

    const steps: (() => void)[] = [];
    const pushWord = () => {
      const idx = steps.length;
      steps.push(() => {
        setStage("tu");
        const next = () => pause(450, () => runQueue(steps, idx + 1));
        if (card.sound.audio) stopRef.current = playSound(card.sound, cfg.rate, next);
        else stopRef.current = speakOnce(card.word, "en-US", cfg.rate, next);
      });
    };

    pushWord();
    if (cfg.repeatWord) pushWord();

    if (cfg.sayMeaning && card.meaning) {
      const idx = steps.length;
      steps.push(() => {
        setStage("nghia");
        stopRef.current = speakOnce(card.meaning, "vi-VN", cfg.rate, () => pause(500, () => runQueue(steps, idx + 1)));
      });
    }

    if (cfg.sayExample && card.example) {
      const cleanEx = card.example.replaceAll("*", "");
      const idx = steps.length;
      steps.push(() => {
        setStage("vi-du");
        const next = () => pause(600, () => runQueue(steps, idx + 1));
        if (card.exampleSound?.audio) stopRef.current = playSound(card.exampleSound, cfg.rate, next);
        else stopRef.current = speakOnce(cleanEx, "en-US", cfg.rate, next);
      });
    }

    runQueue(steps, 0);
    return () => {
      cancelled = true;
      halt();
    };
  }, [playing, index, cards, rate, repeatWord, sayMeaning, sayExample, halt]);

  if (cards.length === 0) {
    return (
      <div className="khung max-w-3xl! pt-8">
        <Link href={back} className="noi inline-flex min-h-11 items-center">Quay lại</Link>
        <h1 className="mt-2 text-3xl">Nghe nối tiếp</h1>
        <p className="mt-3 text-chu-phu">Bộ từ này chưa có từ nào để phát.</p>
      </div>
    );
  }

  const card = cards[index];
  const prev = () => setIndex((i) => (i > 0 ? i - 1 : cards.length - 1));
  const next = () => setIndex((i) => (i + 1 < cards.length ? i + 1 : 0));

  return (
    <div className="khung max-w-3xl! pt-8">
      <Link href={back} className="noi inline-flex min-h-11 items-center">Quay lại</Link>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
        <h1 className="text-3xl">Nghe nối tiếp: {title}</h1>
        <span className="text-sm text-chu-phu tabular-nums">Từ {index + 1}/{cards.length}</span>
      </div>
      <p className="mt-1 text-chu-phu">Phát lần lượt từng từ, nghĩa tiếng Việt và câu ví dụ để nghe rảnh tay.</p>

      <section aria-live="polite" className="mt-6 rounded-khoi border border-ke bg-mat p-5 sm:p-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p lang="en" className={`text-3xl font-bold sm:text-4xl ${stage === "tu" ? "text-bang" : ""}`}>{card.word}</p>
          {card.ipa && <span className="text-lg text-chu-phu">{card.ipa}</span>}
        </div>
        <p className={`mt-3 text-xl ${stage === "nghia" ? "font-semibold text-bang" : ""}`}>{card.meaning}</p>
        {card.example && (
          <div className="mt-4 border-t border-ke pt-4">
            <p lang="en" className={`text-lg leading-relaxed ${stage === "vi-du" ? "font-semibold text-bang" : ""}`}>
              {card.example.replaceAll("*", "")}
            </p>
            {card.translation && <p className="mt-1 text-chu-phu">{card.translation}</p>}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className="nut nut-vien" onClick={prev}>Từ trước</button>
          <button type="button" className="nut nut-chinh min-w-36" onClick={() => setPlaying((p) => !p)}>
            <Icon name={playing ? "pause" : "play"} />
            {playing ? "Tạm dừng" : "Phát nối tiếp"}
          </button>
          <button type="button" className="nut nut-vien" onClick={next}>Từ sau</button>
        </div>

        <div className="mt-6 space-y-4 border-t border-ke pt-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Tốc độ đọc">
            <span className="mr-1 text-sm font-semibold">Tốc độ:</span>
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={rate === r}
                onClick={() => setRate(r)}
                className={`min-h-11 rounded-o border px-3 text-sm font-semibold tabular-nums ${rate === r ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"}`}
              >
                {String(r).replace(".", ",")}×
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={loopDeck}
              onClick={() => setLoopDeck((v) => !v)}
              className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${loopDeck ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"}`}
            >
              Lặp lại cả bộ: {loopDeck ? "Bật" : "Tắt"}
            </button>
            <button
              type="button"
              aria-pressed={repeatWord}
              onClick={() => setRepeatWord((v) => !v)}
              className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${repeatWord ? "border-bang bg-bang text-white" : "border-vien bg-mat text-chu hover:bg-bang-nhat"}`}
            >
              Đọc mỗi từ 2 lần: {repeatWord ? "Bật" : "Tắt"}
            </button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <label className="inline-flex min-h-11 items-center gap-2">
              <input type="checkbox" checked={sayMeaning} onChange={(e) => setSayMeaning(e.target.checked)} className="size-5 accent-bang" />
              Đọc nghĩa tiếng Việt
            </label>
            <label className="inline-flex min-h-11 items-center gap-2">
              <input type="checkbox" checked={sayExample} onChange={(e) => setSayExample(e.target.checked)} className="size-5 accent-bang" />
              Đọc câu ví dụ
            </label>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl">Danh sách phát ({cards.length} từ)</h2>
        <ol className="danh-sach mt-2">
          {cards.map((c, i) => (
            <li key={`${c.word}-${i}`}>
              <button
                type="button"
                aria-current={i === index ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={`flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-2 py-3 text-left hover:bg-bang-nhat ${i === index ? "bg-bang-nhat font-semibold" : ""}`}
              >
                <span lang="en" className="text-lg">{i + 1}. {c.word}</span>
                <span className="text-chu-phu">{c.meaning}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
