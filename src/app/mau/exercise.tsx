"use client";

import { useState } from "react";
import { Icon } from "@/components/ui.tsx";
import { checkWord } from "./check.ts";
import styles from "./sample.module.css";

export function Exercise() {
  const [picked, setPicked] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof checkWord>>>();
  const [failed, setFailed] = useState(false);
  const waiting = !!picked && !result && !failed;

  async function pick(word: string) {
    if (waiting) return;
    setPicked(word);
    setResult(undefined);
    setFailed(false);
    try {
      setResult(await checkWord(word));
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className={styles.exercise}>
      <p id="prompt">Chọn từ để nói về thói quen hiện tại.</p>
      <p lang="en" className={styles.sentence}>
        I <span className="cho-trong" data-filled={!!picked}>{picked || <><span lang="vi" className="sr-only">chỗ trống</span>&nbsp;</>}</span> a little{" "}
        <span>English <span className="whitespace-nowrap">every day.</span></span>
      </p>
      <div className={styles.answers} role="group" aria-labelledby="prompt">
        {["learn", "learned", "learning"].map(word => (
          <button type="button" lang="en" key={word} aria-pressed={picked === word}
            aria-disabled={waiting} className="nut" onClick={() => pick(word)}>
            {word}
          </button>
        ))}
      </div>
      <div role="status" className={styles.feedback}>
        {waiting && <span className="cho-tai">Đang kiểm tra…</span>}
        {failed && <>Chưa nhận được kết quả. <button className="min-h-11 underline" onClick={() => pick(picked)}>Thử lại</button></>}
        {result && <>
          <Icon name={result.correct ? "check" : "cross"} className="mt-0.5 size-6 text-phan" />
          <p>
            <strong>{result.correct ? "Đúng." : "Chưa đúng."}</strong>{" "}
            {result.note.split(/(“[^”]+”)/).map((part, i) => i % 2 ? <span key={i} lang="en">{part}</span> : part)}
          </p>
        </>}
      </div>
    </div>
  );
}
