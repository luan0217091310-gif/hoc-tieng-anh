"use client";
import { useState } from "react";
import { Submit } from "../submit.tsx";

/** Việc khó đảo ngược thì hỏi lại một lần: nói rõ mất gì, tiêu điểm nằm ở "Quay lại". */
export function Confirm({ action, fields, open, ask, yes, waiting = "Đang lưu…", label }: {
  action: (form: FormData) => Promise<void>; fields: Record<string, string>; open: string; ask: string; yes: string; waiting?: string; label?: string;
}) {
  const [sure, setSure] = useState(false);
  if (!sure) return <button type="button" className="nut nut-vien" onClick={() => setSure(true)} aria-label={label}>{open}</button>;
  return (
    <form action={action} className="hien flex flex-wrap items-center gap-3">
      {Object.entries(fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <span className="basis-full">{ask}</span>
      <button type="button" autoFocus className="nut nut-vien" onClick={() => setSure(false)}>Quay lại</button>
      <Submit className="nut nut-vien text-sai!" waiting={waiting}>{yes}</Submit>
    </form>
  );
}
