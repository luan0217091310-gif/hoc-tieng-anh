import { CLINIC_GROUPS, type ClinicGroupId } from "@content/sua-loi-nhom.ts";
import { requireLearner } from "@/lib/page.ts";
import { getClinicClientItems, type ClientClinicItem } from "@/lib/sua-loi.ts";
import { SuaLoiClient } from "./sua-loi-client.tsx";

export const metadata = { title: "Phòng sửa lỗi người Việt hay mắc" };

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Chọn 1 câu ngẫu nhiên từ mỗi nhóm lỗi (đủ 10 nhóm) rồi xáo thứ tự ở máy chủ để không lệch hydration. */
function buildInitialQueueIds(items: ClientClinicItem[], group: "tat-ca" | ClinicGroupId): string[] {
  if (group !== "tat-ca") {
    return items.filter((x) => x.group === group).map((x) => x.id);
  }
  const picked = CLINIC_GROUPS.flatMap((g) => {
    const inGroup = items.filter((x) => x.group === g);
    if (inGroup.length === 0) return [];
    return [inGroup[Math.floor(Math.random() * inGroup.length)].id];
  });
  return shuffle(picked);
}

export default async function SuaLoiPage({ searchParams }: { searchParams: Promise<{ nhom?: string }> }) {
  const { user } = await requireLearner();
  const { nhom } = await searchParams;
  const items = getClinicClientItems();
  const hasExplicitGroup = Boolean(nhom && CLINIC_GROUPS.includes(nhom as ClinicGroupId));
  const initialGroup: "tat-ca" | ClinicGroupId = hasExplicitGroup ? (nhom as ClinicGroupId) : "tat-ca";
  const initialQueueIds = buildInitialQueueIds(items, initialGroup);

  return (
    <SuaLoiClient
      userId={user.id}
      items={items}
      initialGroup={initialGroup}
      hasExplicitGroup={hasExplicitGroup}
      initialQueueIds={initialQueueIds}
    />
  );
}
