"use client";
import { useEffect, useRef, useState } from "react";
import type { Judged, WordSounds } from "@/lib/pronounce.ts";
import type { FromWorker, ToWorker } from "./judge.worker.ts";

const KEY = "cham-giong";
const wanted = () => { try { return localStorage.getItem(KEY) === "bat"; } catch { return false; } };
const remember = () => { try { localStorage.setItem(KEY, "bat"); } catch { /* không lưu được thì lần sau hỏi lại */ } };

export type JudgeState = { step: "off" | "ready" | "failed" } | { step: "loading"; done: number };

/** Bộ chấm giọng của trang. Người học bật một lần, các lần sau tự nạp lại từ bộ nhớ trình duyệt. */
export function useJudge(version: string | null) {
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (r: Judged | null) => void>());
  const count = useRef(0);
  const [state, setState] = useState<JudgeState>({ step: "off" });

  function turnOn() {
    if (!version) return;
    setState({ step: "loading", done: 0 });
    if (!worker.current) {
      const w = new Worker(new URL("./judge.worker.ts", import.meta.url), { type: "module" });
      worker.current = w;
      const settle = (id: number, r: Judged | null) => { waiting.current.get(id)?.(r); waiting.current.delete(id); };
      w.onmessage = ({ data }: MessageEvent<FromWorker>) => {
        if (data.type === "progress") setState({ step: "loading", done: data.loaded / data.total });
        else if (data.type === "ready") { remember(); setState({ step: "ready" }); }
        else if (data.type === "failed") { console.warn("Chưa bật được bộ chấm giọng:", data.reason); setState({ step: "failed" }); }
        else settle(data.id, data.type === "judged" ? data.result : null);
      };
      w.onerror = () => { setState({ step: "failed" }); waiting.current.forEach((f) => f(null)); waiting.current.clear(); w.terminate(); worker.current = null; };
    }
    worker.current.postMessage({ type: "load", version } satisfies ToWorker);
  }

  useEffect(() => {
    if (wanted()) turnOn();
    return () => { worker.current?.terminate(); worker.current = null; };
    // Chỉ chạy lúc mở màn; đổi câu thì giữ nguyên bộ chấm.
  }, []);

  const judge = (pcm: Float32Array, words: WordSounds[]) => new Promise<Judged | null>((done) => {
    if (!worker.current) return done(null);
    const id = ++count.current;
    waiting.current.set(id, done);
    worker.current.postMessage({ type: "judge", id, pcm, words } satisfies ToWorker);
  });

  return { state, turnOn, judge };
}
