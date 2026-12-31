"use client";
import { useActionState, useState } from "react";
import { signInAction, signUpAction, type FormState } from "@/lib/actions.ts";
import Link from "./di.tsx";
import { Capy } from "./landing/capy.tsx";
import { ThemeToggle } from "./landing/theme.tsx";
import { Submit } from "./submit.tsx";
import { Art } from "./tranh.tsx";

function Field({ label, hint, ...input }: React.ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-semibold">{label}</span>
      <input {...input} aria-describedby={hint ? `${input.name}-hint` : undefined} />
      {hint && <span id={`${input.name}-hint`} className="mt-1 block text-sm text-chu-phu">{hint}</span>}
    </label>
  );
}

/**
 * Cổng lớp: bên trái là hiên lớp với cửa gỗ và capybara đứng đón, bên phải là thẻ học sinh để điền.
 * Đang gõ mật khẩu thì capybara nhắm mắt lại.
 */
export function AccountForm({ mode }: { mode: "dang-nhap" | "dang-ky" }) {
  const isNew = mode === "dang-ky";
  const [state, action] = useActionState<FormState, FormData>(isNew ? signUpAction : signInAction, {});
  const [name, setName] = useState("");
  const [secret, setSecret] = useState(false);
  const pose = secret ? "c-ngu" : state.error ? "c-loi" : isNew ? "c-cap" : "c-chao";
  return (
    <main className="cong-lop">
      <header className="khung relative z-10 flex items-center justify-between pt-4">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-o font-to text-2xl font-extrabold"><Capy className="size-9" />CapyUp</Link>
        <ThemeToggle className="grid size-11 place-items-center rounded-o text-cam-chu hover:bg-ke/70" />
      </header>
      <div className="khung relative grid items-end gap-x-14 lg:grid-cols-[minmax(0,1fr)_27rem] lg:items-center">
        <div className="hien-lop" aria-hidden>
          <svg viewBox="0 0 520 470" className="absolute inset-x-0 bottom-0 hidden h-full w-full lg:block" preserveAspectRatio="xMidYMax meet">
            <rect x="70" y="30" width="380" height="440" rx="20" fill="var(--color-go-dam)" /><rect x="90" y="50" width="340" height="420" fill="var(--color-bang)" className="trong-lop" />
            <rect x="140" y="92" width="240" height="120" rx="12" fill="#17483a" stroke="#c98d56" strokeWidth="12" /><text x="260" y="162" textAnchor="middle" fill="#fff" fontFamily="var(--font-to)" fontWeight="800" fontSize="34">Welcome!</text>
            <path d="M90 50L34 84v386h56z" fill="#b97a48" /><path d="M430 50l56 34v386h-56z" fill="#b97a48" /><path d="M80 90l-34 20v130l34-10zM80 262l-34 8v150l34 6zM440 90l34 20v130l-34-10zM440 262l34 8v150l-34 6z" fill="#d9a066" /><circle cx="78" cy="252" r="7" fill="#f3c057" /><circle cx="442" cy="252" r="7" fill="#f3c057" />
            <rect x="180" y="4" width="160" height="50" rx="14" fill="#f0914a" /><text x="260" y="38" textAnchor="middle" fill="#331d0d" fontFamily="var(--font-to)" fontWeight="800" fontSize="27">Lớp A1–C1</text>
          </svg>
          <div key={pose} className="nhay-len relative mx-auto"><Art name={pose} eager className="h-40 w-auto sm:h-52 lg:h-80" /></div>
        </div>
        <section className="giay to-giay relative z-10 mb-10 self-center lg:my-10">
          <h1 className="text-[2rem]">{isNew ? "Tạo tài khoản" : "Đăng nhập"}</h1>
          <p className="text-chu-phu">{isNew ? (name.trim() ? `Rất vui được gặp bạn, ${name.trim().split(/\s+/).at(-1)}.` : "Điền thẻ học sinh rồi vào lớp.") : "Bài đang dở vẫn nằm đúng chỗ cũ."}</p>
          <form action={action} className="mt-5 space-y-4">
            {isNew && <Field label="Tên của bạn" name="name" required maxLength={40} autoComplete="name" defaultValue={state.name} onChange={(e) => setName(e.target.value)} />}
            <Field label="Tên đăng nhập" name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false}
              defaultValue={state.username} hint={isNew ? "Chữ không dấu và số, ví dụ: minhanh95" : undefined} />
            <Field label="Mật khẩu" name="password" type="password" required minLength={isNew ? 8 : undefined} onFocus={() => setSecret(true)} onBlur={() => setSecret(false)}
              autoComplete={isNew ? "new-password" : "current-password"} hint={isNew ? "Ít nhất 8 ký tự" : undefined} />
            <p role="alert" className="rounded-o bg-sai-nhat px-4 py-2.5 font-semibold text-sai empty:hidden">{state.error}</p>
            <Submit className="nut nut-chinh nut-to w-full" waiting={isNew ? "Đang tạo…" : "Đang mở cửa lớp…"}>{isNew ? "Tạo tài khoản" : "Đăng nhập"}</Submit>
          </form>
          <p className="mt-4">
            {isNew ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
            <Link href={isNew ? "/dang-nhap" : "/dang-ky"} className="noi inline-flex min-h-11 items-center">{isNew ? "Đăng nhập" : "Tạo tài khoản"}</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
