"use client";
import { useActionState } from "react";
import { LEVELS, SKILLS, TOPICS } from "@content/types.ts";
import { draftLessonAction } from "@/lib/actions.ts";
import { SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";
import { Submit } from "../submit.tsx";

export function DraftForm() {
  const [state, action] = useActionState(draftLessonAction, {});
  return (
    <form action={action} className="space-y-4 pb-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <label><span className="mb-1 block font-semibold">Kỹ năng</span><select name="skill">{SKILLS.map((s) => <option key={s} value={s}>{SKILL_NAME[s]}</option>)}</select></label>
        <label><span className="mb-1 block font-semibold">Trình độ</span><select name="level" defaultValue="B1">{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></label>
        <label><span className="mb-1 block font-semibold">Chủ đề</span><select name="topic">{TOPICS.map((t) => <option key={t} value={t}>{TOPIC_NAME[t]}</option>)}</select></label>
      </div>
      <label className="block"><span className="mb-1 block font-semibold">Bạn muốn bài nói về gì (không bắt buộc)</span><input name="wish" maxLength={500} placeholder="Ví dụ: gọi điện đổi lịch hẹn nha sĩ" /></label>
      {state.error && <p role="alert" className="font-semibold text-sai">{state.error}</p>}
      <Submit className="nut nut-vien" waiting="AI đang soạn, khoảng một phút…">Soạn bài nháp</Submit>
      <p className="text-sm text-chu-phu">Bài nháp chưa hiện với người học. Bạn đọc lại, sửa rồi bấm Duyệt.</p>
    </form>
  );
}
