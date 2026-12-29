"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "../ui.tsx";

/* Trình duyệt chuyển giọng nói thành chữ. TypeScript chưa có sẵn kiểu cho phần này. */
type Alternative = { transcript: string };
type ResultList = ArrayLike<ArrayLike<Alternative> & { isFinal: boolean }>;
type Recognition = {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ResultList }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

const recognizer = () => (window as SpeechWindow).SpeechRecognition ?? (window as SpeechWindow).webkitSpeechRecognition;
const support = () => (!window.isSecureContext ? "insecure" : recognizer() ? "ok" : "missing");

const PROBLEM: Record<string, string> = {
  "not-allowed": "Trang chưa được dùng micro. Bấm biểu tượng cạnh thanh địa chỉ, cho phép micro rồi thử lại.",
  "service-not-allowed": "Trình duyệt này đang tắt chuyển giọng nói thành chữ. Mở trang bằng Chrome, Edge hoặc Safari.",
  "audio-capture": "Không tìm thấy micro. Bạn cắm tai nghe có micro hoặc kiểm tra cài đặt âm thanh.",
  "no-speech": "Chưa nghe thấy gì. Bạn nói gần micro hơn rồi thử lại.",
  network: "Mất kết nối tới dịch vụ chuyển giọng nói. Kiểm tra mạng rồi thử lại.",
};

export const useSpeechSupport = () => useSyncExternalStore(() => () => {}, support, () => "ok");

/** Nghe từ micro. Tách riêng để màn thi tự bấm giờ mà không cần nút. */
export function useSpeech(onHeard: (list: string[]) => void) {
  const ref = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  const [live, setLive] = useState("");
  const [problem, setProblem] = useState<string>();

  useEffect(() => () => ref.current?.abort(), []);

  function start() {
    const Recognizer = recognizer();
    if (!Recognizer) return;
    const r = new Recognizer();
    ref.current = r;
    r.lang = "en-US";
    r.interimResults = true;
    r.maxAlternatives = 3;
    r.continuous = !/Android/i.test(navigator.userAgent); // Chrome trên Android lặp chữ khi nghe liên tục
    let found: string[] = [];
    r.onresult = ({ results }) => {
      const parts = Array.from(results);
      const joined = [0, 1, 2].map((i) => parts.map((p) => (p[i] ?? p[0]).transcript.trim()).join(" ").trim());
      found = [...new Set(joined)].filter(Boolean);
      setLive(found[0] ?? "");
    };
    r.onerror = ({ error }) => { if (error !== "aborted") setProblem(PROBLEM[error] ?? "Micro dừng giữa chừng. Bạn thử nói lại."); };
    r.onend = () => { setListening(false); if (found.length) { setProblem(undefined); onHeard(found); } };
    setProblem(undefined);
    setLive("");
    onHeard([]);
    setListening(true);
    r.start();
  }

  return { listening, live, problem, start, stop: () => ref.current?.stop() };
}

export function SpeechInput({ heard, onHeard, disabled, skippable = true }: { heard: string[]; onHeard: (list: string[]) => void; disabled: boolean; skippable?: boolean }) {
  const state = useSpeechSupport();
  const { listening, live, problem, start, stop } = useSpeech(onHeard);

  if (state !== "ok")
    return (
      <p className="rounded-khoi border border-ke bg-mat p-4">
        {state === "insecure"
          ? "Trình duyệt chỉ cho dùng micro khi địa chỉ trang bắt đầu bằng https, hoặc mở ngay trên máy đang chạy trang."
          : "Trình duyệt này chưa chuyển được giọng nói thành chữ. Mở trang bằng Chrome, Edge hoặc Safari để luyện nói."}{" "}
        {skippable ? "Bạn có thể bỏ qua câu này, không bị tính sai." : "Bạn gõ câu của mình vào ô bên dưới cũng được."}
      </p>
    );

  return (
    <div className="rounded-khoi border border-ke bg-mat p-4">
      <div className="flex items-center gap-4">
        <button type="button" disabled={disabled} onClick={() => (listening ? stop() : start())}
          className={`nut size-16 rounded-full p-0! ${listening ? "bg-sai text-white" : "nut-chinh"}`} aria-label={listening ? "Nói xong" : heard.length ? "Nói lại" : "Bắt đầu nói"}>
          <Icon name={listening ? "stop" : "mic"} className={`size-7 ${listening ? "nhip" : ""}`} />
        </button>
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="font-semibold">{listening ? "Đang nghe. Nói xong thì bấm nút đỏ." : heard.length ? "Máy nghe được:" : "Bấm micro rồi nói bằng tiếng Anh."}</p>
          {(listening ? live : heard[0]) && <p lang="en" className="text-lg">{listening ? live : heard[0]}</p>}
          {!listening && !disabled && heard.length > 0 && <p className="text-chu-phu">Chưa đúng ý thì bấm micro nói lại, chưa tính điểm.</p>}
        </div>
      </div>
      {problem && !listening && <p role="alert" className="mt-3 font-semibold text-sai">{problem}</p>}
      <p className="mt-3 text-sm text-chu-phu">Trình duyệt gửi giọng nói tới dịch vụ của hãng làm trình duyệt để chuyển thành chữ. Trang này chỉ lưu phần chữ, không lưu ghi âm.</p>
    </div>
  );
}
