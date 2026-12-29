"use client";
import { useActionState } from "react";
import { changePasswordAction, type FormState } from "@/lib/actions.ts";
import { Submit } from "./submit.tsx";

export function PasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(changePasswordAction, {});
  return (
    <form action={action} className="mt-4 max-w-sm space-y-4">
      <label className="block"><span className="mb-1 block font-semibold">Mật khẩu đang dùng</span><input name="current" type="password" required autoComplete="current-password" /></label>
      <label className="block"><span className="mb-1 block font-semibold">Mật khẩu mới, ít nhất 8 ký tự</span><input name="next" type="password" required minLength={8} autoComplete="new-password" /></label>
      <p role="alert" className="font-semibold text-sai empty:hidden">{state.error}</p>
      <p role="status" className="font-semibold text-dung empty:hidden">{state.done}</p>
      <Submit className="nut nut-vien" waiting="Đang đổi…">Đổi mật khẩu</Submit>
    </form>
  );
}
