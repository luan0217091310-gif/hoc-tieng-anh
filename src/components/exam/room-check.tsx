"use client";
import { useState } from "react";
import { useSpeech } from "../player/speech.tsx";
import { Art } from "../tranh.tsx";
import { Icon } from "../ui.tsx";

type Props = { hasAudio: boolean; hasMic: boolean; micSupport: string };

/** Kiểm tra nhanh loa, micro và chỗ ngồi trước khi vào phòng thi (không khóa nút Bắt đầu). */
export function RoomCheck({ hasAudio, hasMic, micSupport }: Props) {
  const [speaker, setSpeaker] = useState<"idle" | "ok" | "error">("idle");
  const [heard, setHeard] = useState("");
  const [checks, setChecks] = useState([false, false, false]);
  const speech = useSpeech((list) => { setHeard(list[0] ?? ""); });

  function testSpeaker() {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) { setSpeaker("error"); return; }
      const ctx = new Ctx();
      const now = ctx.currentTime;
      const playTone = (freq: number, start: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      playTone(440, now, 0.14);
      playTone(554.37, now + 0.16, 0.18);
      setTimeout(() => { void ctx.close().catch(() => {}); }, 500);
      setSpeaker("ok");
    } catch {
      setSpeaker("error");
    }
  }

  const toggle = (i: number) => setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  const seats = [
    "Chỗ ngồi yên tĩnh, đủ ánh sáng",
    hasAudio ? "Đã đeo tai nghe hoặc chỉnh âm lượng loa vừa tai" : "Màn hình và bàn phím sẵn sàng để gõ thoải mái",
    "Đã tắt thông báo hoặc chuyển điện thoại sang im lặng",
  ];

  return (
    <section aria-labelledby="kiem-tra-phong" className="giay to-giay relative">
      <Art name="o-nghe" className="pointer-events-none absolute -top-9 right-5 h-20 w-auto" />
      <h3 id="kiem-tra-phong" className="pr-20 text-2xl">Kiểm tra trước khi vào phòng thi</h3>
      <p className="mt-1 pr-16 text-chu-phu">Nên thử nhanh loa, micro và chỗ ngồi để tránh gián đoạn giữa chừng.</p>

      <div className="mt-4 space-y-4">
        {hasAudio && (
          <div className="flex flex-wrap items-center gap-3 border-t border-ke pt-4">
            <div className="min-w-0 flex-1 basis-56">
              <p className="font-semibold">Loa / tai nghe</p>
              <p className="text-sm text-chu-phu" role="status">
                {speaker === "ok"
                  ? <span className="inline-flex items-center gap-1.5 font-semibold text-dung"><Icon name="check" className="size-4" />Đã phát hai tiếng bíp ngắn. Nghe rõ là đạt.</span>
                  : speaker === "error"
                    ? <span className="font-semibold text-sai">Trình duyệt chặn âm thanh. Bạn kiểm tra loa hoặc quyền âm thanh của trang.</span>
                    : "Bấm để nghe thử hai tiếng bíp nhẹ."}
              </p>
            </div>
            <button type="button" className="nut nut-vien min-h-11" onClick={testSpeaker}>
              <Icon name="play" className="size-4" />Thử loa
            </button>
          </div>
        )}

        {hasMic && (
          <div className="flex flex-wrap items-center gap-3 border-t border-ke pt-4">
            <div className="min-w-0 flex-1 basis-56">
              <p className="font-semibold">Micro</p>
              <p className="text-sm text-chu-phu" role="status">
                {micSupport !== "ok"
                  ? <span className="font-semibold text-sai">Trình duyệt chưa hỗ trợ thu giọng nói ở địa chỉ này.</span>
                  : speech.listening
                    ? <span className="inline-flex items-center gap-2 font-semibold text-sai"><span className="nhip size-2.5 rounded-full bg-sai" aria-hidden />Đang nghe… thử đọc “Hello, testing one two.”</span>
                    : heard
                      ? <span className="inline-flex items-center gap-1.5 font-semibold text-dung"><Icon name="check" className="size-4" />Máy nghe được: <span lang="en" className="font-normal text-chu">{heard}</span></span>
                      : speech.problem
                        ? <span className="font-semibold text-sai">{speech.problem}</span>
                        : "Thử đọc một câu tiếng Anh ngắn để chắc micro đã nhận."}
              </p>
            </div>
            {micSupport === "ok" && (
              <button type="button" className="nut nut-vien min-h-11" onClick={() => (speech.listening ? speech.stop() : speech.start())}>
                <Icon name={speech.listening ? "stop" : "mic"} className="size-4" />{speech.listening ? "Dừng thử" : "Thử micro"}
              </button>
            )}
          </div>
        )}

        <div className="border-t border-ke pt-4">
          <p className="font-semibold">Chỗ ngồi</p>
          <ul className="mt-2 space-y-1">
            {seats.map((label, i) => (
              <li key={label}>
                <label className="flex min-h-11 items-center gap-3 py-1">
                  <input type="checkbox" checked={checks[i]} onChange={() => toggle(i)} className="size-6 shrink-0 accent-bang" />
                  <span className={checks[i] ? "text-chu-phu line-through" : ""}>{label}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
