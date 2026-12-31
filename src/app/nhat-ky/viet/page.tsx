import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { DiaryEditor } from "@/components/viet/nhat-ky.tsx";
import { WRITING } from "@/lib/labels.ts";
import { diaryPage, diaryPrompt, openDraft, promptOrder } from "@/lib/nhat-ky.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: WRITING.diary };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** Mã trang luôn nằm trên địa chỉ, nên tải lại hay bấm lùi vẫn đúng trang đang viết. Không có mã thì mở trang đang dở, hoặc trang mới. */
export default async function WriteDiary({ searchParams }: PageProps<"/nhat-ky/viet">) {
  const { user } = await requireLearner();
  const { id, goiy } = await searchParams;
  if (typeof id !== "string" || !UUID.test(id)) redirect(`/nhat-ky/viet?id=${(await openDraft(user.id))?.id ?? randomUUID()}`);
  const [old, order] = await Promise.all([diaryPage(user.id, id), promptOrder(user.id)]);
  const prompt = old?.prompt ?? (typeof goiy === "string" && diaryPrompt(goiy) ? goiy : order[0]);
  const prompts = [prompt, ...order.filter((p) => p !== prompt).slice(0, 19)].map((p) => diaryPrompt(p)!);
  return <DiaryEditor key={id} who={user.id} at={old?.at ?? 0} prompts={prompts} page={{ id, prompt, lines: old?.lines ?? ["", "", ""], done: old?.done ?? false }} />;
}
