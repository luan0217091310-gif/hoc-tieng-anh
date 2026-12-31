import { RadioRoom } from "@/components/dai.tsx";
import { Visited } from "@/components/khung-hoc.tsx";
import { Nav } from "@/components/nav.tsx";
import { requireUser } from "@/lib/auth.ts";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <Visited />
      <Nav name={user.name} admin={user.role === "admin"} />
      <RadioRoom><main className="pb-40 md:pb-24">{children}</main></RadioRoom>
    </>
  );
}
