import { GoalForm } from "@/components/goal-form.tsx";
import { requireUser } from "@/lib/auth.ts";
import { getProfile } from "@/lib/study.ts";

export const metadata = { title: "Mục tiêu của bạn" };

export default async function Page() {
  const user = await requireUser();
  const profile = await getProfile(user.id);
  return (
    <main>
      <h1 className="tren-bang bg-bang pt-8 text-white"><span className="khung block max-w-3xl! text-base font-semibold">Chào {user.name}, điền nốt câu này nhé</span></h1>
      <GoalForm initial={profile ?? undefined} />
    </main>
  );
}
