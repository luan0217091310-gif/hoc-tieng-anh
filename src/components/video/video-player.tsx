"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { findCueAt, type VideoLesson } from "@content/video.ts";
import { Dictionary, LookupButton, Tap } from "@/components/reader.tsx";
import { Icon } from "@/components/ui.tsx";
import { speakLines } from "@/components/voice.ts";

const SPEEDS = [0.75, 1, 1.25] as const;

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function VideoPlayer({
  video,
  hasFile,
  hasPoster,
}: {
  video: VideoLesson;
  hasFile: boolean;
  hasPoster: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stopSpeechRef = useRef<(() => void) | null>(null);
  const stopAtRef = useRef<number | null>(null);
  const autoPausedCueRef = useRef<number>(-1);

  const [cueIndex, setCueIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<number>(1);
  const [showEn, setShowEn] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [autoPause, setAutoPause] = useState(false);
  const [statusNote, setStatusNote] = useState("");

  const activeCue = video.cues[cueIndex] ?? video.cues[0];

  const stopSpeech = useCallback(() => {
    stopSpeechRef.current?.();
    stopSpeechRef.current = null;
  }, []);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = rate;
  }, [rate]);

  const pauseMedia = useCallback(() => {
    stopSpeech();
    stopAtRef.current = null;
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setPlaying(false);
  }, [stopSpeech]);

  const jumpToCue = useCallback(
    (index: number, shouldPlay: boolean, stopAtEnd = false) => {
      const clamped = Math.max(0, Math.min(video.cues.length - 1, index));
      const cue = video.cues[clamped];
      setCueIndex(clamped);
      setStatusNote("");
      autoPausedCueRef.current = -1;
      stopSpeech();

      const el = videoRef.current;
      if (hasFile && el) {
        stopAtRef.current = stopAtEnd ? cue.end : null;
        // Cộng nhẹ 20ms để tránh làm tròn số thực bị lùi sang mốc cuối của câu trước.
        el.currentTime = Math.min(cue.start + 0.02, Math.max(cue.start, cue.end - 0.05));
        el.playbackRate = rate;
        if (shouldPlay) {
          void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          el.pause();
          setPlaying(false);
        }
        return;
      }

      // Dự phòng khi máy chưa gắn tệp video VOA: đọc câu hiện tại bằng giọng trình duyệt.
      if (shouldPlay) {
        setPlaying(true);
        stopSpeechRef.current = speakLines([["W", cue.en]], rate, () => {
          setPlaying(false);
          if (autoPause || stopAtEnd) {
            setStatusNote("Đã dừng sau câu này — bấm Lặp lại câu này hoặc Câu sau.");
          }
        });
      } else {
        setPlaying(false);
      }
    },
    [video.cues, hasFile, rate, autoPause, stopSpeech],
  );

  const togglePlay = () => {
    setStatusNote("");
    const el = videoRef.current;
    if (hasFile && el) {
      if (!el.paused) {
        pauseMedia();
        return;
      }
      stopAtRef.current = null;
      // Nếu vừa tự dừng cuối câu, bấm Phát sẽ chuyển tiếp sang câu kế nếu đang ở sát cuối câu.
      if (autoPause && activeCue && el.currentTime >= activeCue.end - 0.12 && cueIndex + 1 < video.cues.length) {
        const nextIdx = cueIndex + 1;
        setCueIndex(nextIdx);
        autoPausedCueRef.current = -1;
        el.currentTime = video.cues[nextIdx].start;
      }
      el.playbackRate = rate;
      void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      return;
    }

    if (playing) {
      pauseMedia();
    } else {
      jumpToCue(cueIndex, true, false);
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;

    if (stopAtRef.current !== null && t >= stopAtRef.current - 0.05) {
      el.pause();
      stopAtRef.current = null;
      setPlaying(false);
      setStatusNote("Đã lặp xong câu này.");
      return;
    }

    const found = findCueAt(video.cues, t);
    if (found >= 0 && found !== cueIndex) {
      setCueIndex(found);
      autoPausedCueRef.current = -1;
    }

    if (autoPause && !el.paused) {
      const targetIdx = found >= 0 ? found : cueIndex;
      const cue = video.cues[targetIdx];
      if (cue && t >= cue.end - 0.06 && autoPausedCueRef.current !== targetIdx) {
        autoPausedCueRef.current = targetIdx;
        el.pause();
        setPlaying(false);
        setStatusNote("Đã tự dừng sau câu này — bấm Lặp lại câu này hoặc Phát tiếp.");
      }
    }
  };

  // Khi người học chạm vào một từ tiếng Anh để tra nghĩa, tự tạm dừng video để đọc thoải mái.
  const handleWordAreaClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.classList.contains("tra-tu")) {
      pauseMedia();
    }
  };

  return (
    <Dictionary>
      <div className="khung pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Link href="/video" className="noi inline-flex min-h-11 items-center">Tất cả video</Link>
          <LookupButton />
        </div>

        <div className="mt-2">
          <p className="text-sm font-semibold text-bang">
            {video.level} · {video.series} · {fmtTime(video.durationSec)}
          </p>
          <h1 className="mt-1 text-3xl">{video.title}</h1>
          <p lang="en" className="mt-1 text-chu-phu">{video.englishTitle}</p>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
          {/* Cột chính: khung video + phụ đề hai dòng + thanh điều khiển học */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-khoi border border-ke bg-mat">
              {hasFile ? (
                <video
                  ref={videoRef}
                  src={`/api/video/${video.slug}`}
                  poster={hasPoster ? `/api/video/${video.slug}/poster` : undefined}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => { setPlaying(true); setStatusNote(""); }}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  className="aspect-video w-full bg-black"
                />
              ) : (
                <div className="flex aspect-video flex-col justify-center gap-2 bg-bang-nhat p-6">
                  <p className="font-semibold">Chưa gắn tệp video VOA trên máy</p>
                  <p className="text-sm text-chu-phu">
                    Đặt biến môi trường <code>KHO_DIR</code> và chạy <code>node scripts/trich-voa-video.mjs</code> để trích video từ <code>voa.zim</code>.
                    Hiện bạn vẫn đọc đủ phụ đề song ngữ, chạm từ để tra và bấm nghe từng câu bằng giọng đọc trình duyệt.
                  </p>
                </div>
              )}

              {/* Vùng phụ đề hai dòng đồng bộ ngay dưới khung hình */}
              <div
                onClickCapture={handleWordAreaClick}
                aria-live="polite"
                className="min-h-32 border-t border-ke p-5"
              >
                <div className="flex items-center justify-between gap-2 text-sm text-chu-phu">
                  <span className="tabular-nums">
                    Câu {cueIndex + 1}/{video.cues.length} ({fmtTime(activeCue.start)}–{fmtTime(activeCue.end)})
                  </span>
                  <span>Chạm vào từ tiếng Anh để tra nghĩa</span>
                </div>

                {!showEn && !showVi ? (
                  <p className="mt-3 text-chu-phu">Đang ẩn cả hai dòng phụ đề để bạn tự luyện nghe.</p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {showEn && (
                      <p lang="en" className="text-xl leading-relaxed font-semibold">
                        <Tap text={activeCue.en} />
                      </p>
                    )}
                    {showVi && (
                      <p className="text-lg leading-relaxed text-chu-phu">{activeCue.vi}</p>
                    )}
                  </div>
                )}

                {statusNote && (
                  <p role="status" className="mt-3 text-sm font-semibold text-bang">
                    {statusNote}
                  </p>
                )}
              </div>
            </div>

            {/* Thanh điều khiển học từng câu */}
            <div className="space-y-4 rounded-khoi border border-ke bg-mat p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => jumpToCue(cueIndex - 1, playing)} disabled={cueIndex === 0} className="nut nut-vien">
                  Câu trước
                </button>
                <button type="button" onClick={togglePlay} className="nut nut-chinh min-w-32">
                  <Icon name={playing ? "pause" : "play"} />
                  {playing ? "Tạm dừng" : "Phát"}
                </button>
                <button type="button" onClick={() => jumpToCue(cueIndex, true, true)} className="nut nut-vien">
                  Lặp lại câu này
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCue(cueIndex + 1, playing)}
                  disabled={cueIndex >= video.cues.length - 1}
                  className="nut nut-vien"
                >
                  Câu sau
                </button>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-ke pt-4" role="group" aria-label="Tùy chọn phụ đề và tự dừng">
                <button
                  type="button"
                  aria-pressed={showEn}
                  onClick={() => setShowEn((v) => !v)}
                  className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${
                    showEn ? "border-bang bg-bang text-white" : "border-vien bg-nen text-chu hover:bg-bang-nhat"
                  }`}
                >
                  Phụ đề Anh: {showEn ? "Bật" : "Tắt"}
                </button>
                <button
                  type="button"
                  aria-pressed={showVi}
                  onClick={() => setShowVi((v) => !v)}
                  className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${
                    showVi ? "border-bang bg-bang text-white" : "border-vien bg-nen text-chu hover:bg-bang-nhat"
                  }`}
                >
                  Phụ đề Việt: {showVi ? "Bật" : "Tắt"}
                </button>
                <button
                  type="button"
                  aria-pressed={autoPause}
                  onClick={() => {
                    autoPausedCueRef.current = -1;
                    setAutoPause((v) => !v);
                  }}
                  className={`min-h-11 rounded-o border px-3.5 text-sm font-semibold ${
                    autoPause ? "border-bang bg-bang text-white" : "border-vien bg-nen text-chu hover:bg-bang-nhat"
                  }`}
                >
                  Tự dừng sau mỗi câu: {autoPause ? "Bật" : "Tắt"}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-ke pt-4" role="group" aria-label="Tốc độ phát">
                <span className="mr-1 text-sm font-semibold">Tốc độ:</span>
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={rate === s}
                    onClick={() => setRate(s)}
                    className={`min-h-11 rounded-o border px-3 text-sm font-semibold tabular-nums ${
                      rate === s ? "border-bang bg-bang text-white" : "border-vien bg-nen text-chu hover:bg-bang-nhat"
                    }`}
                  >
                    {String(s).replace(".", ",")}×
                  </button>
                ))}
              </div>
            </div>

            <footer className="rounded-o border border-ke bg-mat p-4 text-sm text-chu-phu">
              <p>
                <strong className="text-chu">Nguồn:</strong>{" "}
                <a href={video.sourceUrl} target="_blank" rel="noreferrer" className="noi">
                  {video.source}
                </a>{" "}
                ({video.publishedAt})
              </p>
              <p className="mt-1">
                <strong className="text-chu">Giấy phép:</strong> {video.license}
              </p>
            </footer>
          </div>

          {/* Cột phụ: danh sách toàn bộ câu phụ đề để nhảy nhanh và chạm tra từ */}
          <section
            aria-label="Lời thoại theo từng câu"
            onClickCapture={handleWordAreaClick}
            className="rounded-khoi border border-ke bg-mat p-4 sm:p-5"
          >
            <h2 className="text-xl">Lời thoại ({video.cues.length} câu)</h2>
            <p className="mt-1 text-sm text-chu-phu">Bấm mốc giờ để nhảy tới đúng câu; chạm chữ tiếng Anh để tra nghĩa.</p>
            <ol className="danh-sach mt-3 max-h-[38rem] overflow-y-auto pr-1">
              {video.cues.map((cue, i) => {
                const active = i === cueIndex;
                return (
                  <li
                    key={`${cue.start}-${i}`}
                    aria-current={active ? "true" : undefined}
                    className={`rounded-o px-2 py-3 ${active ? "bg-bang-nhat" : ""}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => jumpToCue(i, true)}
                        aria-label={`Phát từ câu ${i + 1} lúc ${fmtTime(cue.start)}`}
                        className={`min-h-11 shrink-0 rounded-o border px-2.5 text-sm font-semibold tabular-nums ${
                          active ? "border-bang bg-bang text-white" : "border-vien bg-nen text-chu hover:bg-bang-nhat"
                        }`}
                      >
                        {fmtTime(cue.start)}
                      </button>
                      <div className="min-w-0 flex-1 space-y-1">
                        {showEn && (
                          <p lang="en" className={active ? "font-semibold" : ""}>
                            <Tap text={cue.en} />
                          </p>
                        )}
                        {showVi && <p className="text-sm text-chu-phu">{cue.vi}</p>}
                        {!showEn && !showVi && (
                          <p className="text-sm text-chu-phu">Câu {i + 1} (đang ẩn phụ đề)</p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </div>
    </Dictionary>
  );
}
