import { topics } from "@content/noi-ba-lan.ts";
import { ChooseRound } from "@/components/fluency/choose.tsx";
import { PageHead } from "@/components/tranh.tsx";
import { FLUENCY } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: FLUENCY.title };

export default async function Speaking() {
  const { user } = await requireLearner();
  return (
    <div className="khung max-w-4xl!">
      <PageHead title={FLUENCY.title} art="c-noi" wall="hong">
        <span className="hidden sm:inline">Tập đáp ngay hoặc kể chuyện gọn hơn.</span>
      </PageHead>
      <ChooseRound owner={user.id} topics={topics.map(({ id, name }) => ({ id, name }))} />
    </div>
  );
}
