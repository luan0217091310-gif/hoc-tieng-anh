import { CLINIC_GROUPS, type ClinicGroupId } from "@content/sua-loi.ts";
import { requireLearner } from "@/lib/page.ts";
import { getClinicClientItems } from "@/lib/sua-loi.ts";
import { SuaLoiClient } from "./sua-loi-client.tsx";

export const metadata = { title: "Phòng sửa lỗi người Việt hay mắc" };

export default async function SuaLoiPage({ searchParams }: { searchParams: Promise<{ nhom?: string }> }) {
  await requireLearner();
  const { nhom } = await searchParams;
  const items = getClinicClientItems();
  const initialGroup: "tat-ca" | ClinicGroupId =
    nhom && CLINIC_GROUPS.includes(nhom as ClinicGroupId) ? (nhom as ClinicGroupId) : "tat-ca";

  return <SuaLoiClient items={items} initialGroup={initialGroup} />;
}
