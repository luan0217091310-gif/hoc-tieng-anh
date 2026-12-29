"use client";
import { useState } from "react";
import { TOPICS, type Topic } from "@content/types.ts";
import { saveGoalAction } from "@/lib/actions.ts";
import { GOALS, TOEIC_TARGETS, TOPIC_NAME, type Goal } from "@/lib/labels.ts";
import { Submit } from "./submit.tsx";

const Blank = ({ children }: { children?: React.ReactNode }) => (
  <span className="cho-trong min-w-[4em]! font-semibold">{children || <>&nbsp;</>}</span>
);

function Option({ children, ...input }: React.ComponentProps<"input">) {
  return (
    <label className="flex min-h-12 items-center gap-3 rounded-o border border-vien bg-mat px-4 py-2 has-checked:border-bang has-checked:bg-bang-nhat has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bang">
      <input {...input} className="size-5 shrink-0 accent-bang outline-none" />
      <span>{children}</span>
    </label>
  );
}

type Initial = { goal: Goal; toeic: number | null; topics: Topic[] };

/** Người học khai mục tiêu bằng cách điền nốt một câu. */
export function GoalForm({ initial }: { initial?: Initial }) {
  const [goal, setGoal] = useState<Goal | undefined>(initial?.goal);
  const [toeic, setToeic] = useState<number | null | undefined>(initial ? initial.toeic : undefined);
  const [topics, setTopics] = useState<Topic[]>(initial?.topics ?? []);
  const ready = goal !== undefined && toeic !== undefined;

  return (
    <form action={saveGoalAction}>
      <div className="tren-bang bg-bang text-white">
        <p className="khung max-w-3xl! py-8 text-xl leading-loose sm:py-12 sm:text-2xl sm:leading-loose" aria-live="polite">
          Tôi học tiếng Anh để <Blank>{goal && GOALS[goal].name}</Blank>.{" "}
          {toeic === null ? "Tôi chưa cần điểm TOEIC." : <>Tôi muốn đạt <Blank>{toeic}</Blank> điểm TOEIC.</>}{" "}
          Tôi thích bài về <Blank>{topics.map((t) => TOPIC_NAME[t].toLowerCase()).join(", ")}</Blank>.
        </p>
      </div>
      <div className="khung max-w-3xl! space-y-10 py-8">
        <fieldset>
          <legend className="mb-3 text-lg font-bold">Bạn học để làm gì?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(GOALS) as Goal[]).map((g) => (
              <Option key={g} type="radio" name="goal" value={g} required checked={goal === g} onChange={() => setGoal(g)}>
                {GOALS[g].name[0].toUpperCase() + GOALS[g].name.slice(1)}
                <span className="block text-sm font-normal text-chu-phu">{GOALS[g].hint}</span>
              </Option>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-lg font-bold">Bạn muốn bao nhiêu điểm TOEIC?</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {TOEIC_TARGETS.map((t) => (
              <Option key={t} type="radio" name="toeic" value={t} required checked={toeic === t} onChange={() => setToeic(t)}>{t} điểm</Option>
            ))}
            <Option type="radio" name="toeic" value="0" checked={toeic === null} onChange={() => setToeic(null)}>Chưa cần</Option>
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-lg font-bold">Bạn thích chủ đề nào?</legend>
          <p className="mb-3 text-chu-phu">Chọn bao nhiêu cũng được, bỏ trống cũng được.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {TOPICS.map((t) => (
              <Option key={t} type="checkbox" name="topics" value={t} checked={topics.includes(t)}
                onChange={(e) => setTopics(e.target.checked ? [...topics, t] : topics.filter((x) => x !== t))}>
                {TOPIC_NAME[t]}
              </Option>
            ))}
          </div>
        </fieldset>
        <Submit disabled={!ready} waiting="Đang lưu…" className="nut nut-chinh w-full sm:w-auto">
          {initial ? "Lưu mục tiêu" : "Tiếp theo: đo trình độ"}
        </Submit>
      </div>
    </form>
  );
}
