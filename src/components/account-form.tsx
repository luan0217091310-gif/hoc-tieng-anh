"use client";
import Link from "@/components/di.tsx";
import { useActionState } from "react";
import { signInAction, signUpAction, type FormState } from "@/lib/actions.ts";
import { Submit } from "./submit.tsx";

function Field({ label, hint, ...input }: React.ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{label}</span>
      <input {...input} aria-describedby={hint ? `${input.name}-hint` : undefined} />
      {hint && <span id={`${input.name}-hint`} className="mt-1 block text-sm text-chu-phu">{hint}</span>}
    </label>
  );
}

export function AccountForm({ mode }: { mode: "dang-nhap" | "dang-ky" }) {
  const isNew = mode === "dang-ky";
  const [state, action] = useActionState<FormState, FormData>(isNew ? signUpAction : signInAction, {});
  return (
    <main className="khung max-w-md! py-10 sm:py-20">
      <Link href="/" className="noi inline-flex min-h-11 items-center">CapyUp</Link>
      <h1 className="mt-4 text-3xl">{isNew ? "Tạo tài khoản" : "Đăng nhập"}</h1>
      <form action={action} className="mt-6 space-y-5">
        {isNew && <Field label="Tên của bạn" name="name" required maxLength={40} autoComplete="name" defaultValue={state.name} />}
        <Field label="Tên đăng nhập" name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false}
          defaultValue={state.username} hint={isNew ? "Chữ không dấu và số, ví dụ: minhanh95" : undefined} />
        <Field label="Mật khẩu" name="password" type="password" required minLength={isNew ? 8 : undefined}
          autoComplete={isNew ? "new-password" : "current-password"} hint={isNew ? "Ít nhất 8 ký tự" : undefined} />
        <p role="alert" className="font-semibold text-sai empty:hidden">{state.error}</p>
        <Submit className="nut nut-chinh w-full" waiting={isNew ? "Đang tạo…" : "Đang đăng nhập…"}>{isNew ? "Tạo tài khoản" : "Đăng nhập"}</Submit>
      </form>
      <p className="mt-6">
        {isNew ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
        <Link href={isNew ? "/dang-nhap" : "/dang-ky"} className="noi inline-flex min-h-11 items-center">{isNew ? "Đăng nhập" : "Tạo tài khoản"}</Link>
      </p>
    </main>
  );
}
