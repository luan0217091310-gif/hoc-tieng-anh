"use client";

/** Một đoạn tiếng đã giải mã: 16 kHz, một kênh, cắt bớt khoảng lặng hai đầu. */
export type Clip = { url: string; pcm: Float32Array; seconds: number; /** Bản thu gốc, để cất trên máy. Câu mẫu thì không có. */ blob?: Blob };

const RATE = 16000;

/** Tiếng nào cũng đưa về cùng một dạng để vẽ sóng và chấm. null khi gần như không có tiếng. */
export async function decode(data: ArrayBuffer, url: string): Promise<Clip | null> {
  // Giải mã không cần tới loa, và trình duyệt tự đổi về đúng 16 kHz.
  const sound = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(data);
  const all = new Float32Array(sound.length);
  for (let c = 0; c < sound.numberOfChannels; c++) sound.getChannelData(c).forEach((v, i) => { all[i] += v / sound.numberOfChannels; });
  const pcm = trim(all);
  return pcm && { url, pcm, seconds: pcm.length / RATE };
}

const STEP = RATE / 50;

function trim(pcm: Float32Array): Float32Array | null {
  const loud = Array.from({ length: Math.floor(pcm.length / STEP) }, (_, i) => {
    let sum = 0;
    for (let k = i * STEP; k < (i + 1) * STEP; k++) sum += pcm[k] ** 2;
    return Math.sqrt(sum / STEP);
  });
  const top = loud.reduce((max, v) => Math.max(max, v), 0);
  if (top < 0.004) return null;
  const heard = (v: number) => v > top * 0.06;
  const from = loud.findIndex(heard), to = loud.findLastIndex(heard);
  // Chừa 0,2 giây hai đầu để không cắt mất âm gió.
  return pcm.slice(Math.max(0, from - 10) * STEP, Math.min(loud.length, to + 11) * STEP);
}

/** Chiều cao của từng vạch sóng, 0–1. */
export function bars({ pcm }: Clip, count: number): number[] {
  const size = Math.max(1, Math.floor(pcm.length / count));
  const peaks = Array.from({ length: count }, (_, i) => { let top = 0; for (let k = i * size; k < (i + 1) * size && k < pcm.length; k++) top = Math.max(top, Math.abs(pcm[k])); return top; });
  const top = Math.max(...peaks, 1e-6);
  return peaks.map((p) => p / top);
}

export type Recording = { stop(): void; result: Promise<Clip | null>; /** Độ to ngay lúc này, 0–1, để vẽ sóng đang chạy. */ level(): number };

/** Mở micro và thu. Trình duyệt tự khử tiếng loa để nói đuổi theo mẫu không bị lẫn. */
export async function record(): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const recorder = new MediaRecorder(stream);
  const meter = new AudioContext(), ear = meter.createAnalyser(), heard = new Float32Array(ear.fftSize);
  meter.createMediaStreamSource(stream).connect(ear);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  const result = new Promise<Clip | null>((done, failed) => {
    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      void meter.close();
      const blob = new Blob(chunks, { type: recorder.mimeType });
      try {
        const clip = blob.size ? await decode(await blob.arrayBuffer(), "") : null;
        done(clip && { ...clip, blob, url: URL.createObjectURL(blob) });
      } catch (error) { failed(error); }
    };
  });
  recorder.start();
  return { stop: () => { if (recorder.state !== "inactive") recorder.stop(); }, result, level: () => { ear.getFloatTimeDomainData(heard); return heard.reduce((top, v) => Math.max(top, Math.abs(v)), 0); } };
}

export function micProblem(error: unknown): string {
  const name = error instanceof DOMException ? error.name : "";
  if (name === "NotAllowedError") return "Trang chưa được dùng micro. Bấm biểu tượng cạnh thanh địa chỉ, cho phép micro rồi thử lại.";
  if (name === "NotFoundError") return "Không tìm thấy micro. Bạn cắm tai nghe có micro hoặc kiểm tra cài đặt âm thanh.";
  if (name === "NotReadableError") return "Micro đang bị ứng dụng khác dùng. Tắt ứng dụng đó rồi thử lại.";
  return "Chưa thu được tiếng. Bạn thử lại lần nữa.";
}
