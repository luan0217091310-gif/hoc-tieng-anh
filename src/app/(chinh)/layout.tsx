import { Visited } from "@/components/khung-hoc.tsx";
import { Nav } from "@/components/nav.tsx";
import { requireUser } from "@/lib/auth.ts";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <Visited />
      <Nav name={user.name} admin={user.role === "admin"} />
      <main className="pb-32 md:pb-20">{children}</main>
    </>
  );
}
