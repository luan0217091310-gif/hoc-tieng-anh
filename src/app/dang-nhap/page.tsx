import { redirect } from "next/navigation";
import { AccountForm } from "@/components/account-form.tsx";
import { currentUser } from "@/lib/auth.ts";

export const metadata = { title: "Đăng nhập" };

export default async function Page() {
  if (await currentUser()) redirect("/hom-nay");
  return <AccountForm mode="dang-nhap" />;
}
