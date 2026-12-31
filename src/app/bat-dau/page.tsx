import { GoalForm } from "@/components/goal-form.tsx";
import { requireUser } from "@/lib/auth.ts";
import { getProfile } from "@/lib/study.ts";

export const metadata = { title: "Mục tiêu của bạn" };

export default async function Page() {
  const user = await requireUser();
  const profile = await getProfile(user.id);
  return (
    <main>
      <GoalForm initial={profile ?? undefined} heading={<h1 className="text-lg font-semibold sm:text-xl">Chào {user.name}, điền nốt câu này nhé</h1>} />
    </main>
  );
}
