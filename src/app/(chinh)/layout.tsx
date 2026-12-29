import { Nav } from "@/components/nav.tsx";
import { requireUser } from "@/lib/auth.ts";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <Nav name={user.name} admin={user.role === "admin"} />
      <main className="pb-28 md:pb-16">{children}</main>
    </>
  );
}
