"use client";
import { useActionState, useState } from "react";
import { temporaryPasswordAction } from "@/lib/actions.ts";
import { Submit } from "../submit.tsx";

/** Đổi mật khẩu của người khác nên hỏi lại một lần. Mật khẩu tạm chỉ hiện đúng lúc này. */
export function TemporaryPassword({ user, name }: { user: string; name: string }) {
  const [state, action] = useActionState(temporaryPasswordAction, {});
  const [sure, setSure] = useState(false);
  if (state.done) return <p role="status">Mật khẩu tạm của {name}: <strong className="select-all font-mono text-lg">{state.done}</strong>. Chép lại ngay, rời trang là không xem lại được.</p>;
  if (!sure) return <button type="button" className="nut nut-vien" onClick={() => setSure(true)} aria-label={`Cấp mật khẩu tạm cho ${name}`}>Cấp mật khẩu tạm</button>;
  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <input type="hidden" name="user" value={user} />
      <span>Mật khẩu cũ của {name} sẽ hết dùng được.</span>
      <button type="button" autoFocus className="nut nut-vien" onClick={() => setSure(false)}>Quay lại</button>
      <Submit className="nut nut-chinh" waiting="Đang đổi…">Đổi mật khẩu</Submit>
    </form>
  );
}
