"use client";
import { useState } from "react";
import { TOPICS, type Topic } from "@content/types.ts";
import { saveGoalAction } from "@/lib/actions.ts";
import { GOALS, TOEIC_TARGETS, TOPIC_NAME, type Goal } from "@/lib/labels.ts";
import type { Tranh } from "@/lib/tranh.ts";
import { Submit } from "./submit.tsx";
import { Art } from "./tranh.tsx";
import { Icon } from "./ui.tsx";

const Blank = ({ children }: { children?: React.ReactNode }) => (
  <span className="cho-trong min-w-[4em]! font-semibold">{children || <>&nbsp;</>}</span>
);

function Option({ children, picture, ...input }: React.ComponentProps<"input"> & { picture?: React.ReactNode }) {
  return (
    <label className="phim-chon">
      <input {...input} />
      {picture}
      <span>{children}</span>
    </label>
  );
}

const Check = ({ on }: { on: boolean }) => <span className={`o-dau ${on ? "bg-dung text-mat" : "bg-mat text-transparent"}`} aria-hidden><Icon name="check" /></span>;

const GOAL_ART = { toeic: "o-de-thi", "cong-viec": "o-cap", "giao-tiep": "o-giao-tiep", "du-lich": "o-chu-de" } satisfies Record<Goal, Tranh>;

type Initial = { goal: Goal; toeic: number | null; topics: Topic[] };

/** Người học khai mục tiêu bằng cách điền nốt một câu. */
export function GoalForm({ initial, heading }: { initial?: Initial; heading: React.ReactNode }) {
  const [goal, setGoal] = useState<Goal | undefined>(initial?.goal);
  const [toeic, setToeic] = useState<number | null | undefined>(initial ? initial.toeic : undefined);
  const [topics, setTopics] = useState<Topic[]>(initial?.topics ?? []);
  const ready = goal !== undefined && toeic !== undefined;

  return (
    <form action={saveGoalAction}>
      <div className="lop-hoc mt-0! pb-2 pt-6! sm:pt-10!" data-buoi="sang">
        <div className="khung max-w-5xl!">
          <div className="tren-bang bang-go bang-hien px-6 py-7 sm:px-10 sm:py-10 lg:pr-80">
            {heading}
            <p className="mt-3 text-xl leading-loose sm:text-2xl sm:leading-loose" aria-live="polite">
              Tôi học tiếng Anh để <Blank>{goal && GOALS[goal].name}</Blank>.{" "}
              {toeic === null ? "Tôi chưa cần điểm TOEIC." : <>Tôi muốn đạt <Blank>{toeic}</Blank> điểm TOEIC.</>}{" "}
              Tôi thích bài về <Blank>{topics.map((t) => TOPIC_NAME[t].toLowerCase()).join(", ")}</Blank>.
            </p>
          </div>
          <Art name="c-giao-vien" eager className="nhay-len pointer-events-none relative z-10 mx-auto -mb-1 -mt-3 h-40 w-auto lg:absolute lg:bottom-3 lg:right-[max(1rem,calc(50vw-33rem))] lg:mt-0 lg:h-72" />
        </div>
        <div className="ke-go absolute inset-x-0 bottom-0 rounded-none!" aria-hidden />
      </div>
      <div className="khung max-w-4xl! space-y-12 pb-20 pt-12">
        <fieldset>
          <legend className="mb-3 font-to text-2xl font-extrabold">Bạn học để làm gì?</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {(Object.keys(GOALS) as Goal[]).map((g) => (
              <Option key={g} picture={<Art name={GOAL_ART[g]} className="h-16 w-14 shrink-0" />} type="radio" name="goal" value={g} required checked={goal === g} onChange={() => setGoal(g)}>
                {GOALS[g].name[0].toUpperCase() + GOALS[g].name.slice(1)}
                <span className="block text-sm font-normal text-chu-phu">{GOALS[g].hint}</span>
              </Option>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-to text-2xl font-extrabold">Bạn muốn bao nhiêu điểm TOEIC?</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {TOEIC_TARGETS.map((t) => (
              <Option key={t} type="radio" name="toeic" value={t} required checked={toeic === t} onChange={() => setToeic(t)}>{t} điểm</Option>
            ))}
            <Option type="radio" name="toeic" value="0" checked={toeic === null} onChange={() => setToeic(null)}>Chưa cần</Option>
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-to text-2xl font-extrabold">Bạn thích chủ đề nào?</legend>
          <p className="mb-3 text-chu-phu">Chọn bao nhiêu cũng được, bỏ trống cũng được.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {TOPICS.map((t) => (
              <Option key={t} picture={<Check on={topics.includes(t)} />} type="checkbox" name="topics" value={t} checked={topics.includes(t)}
                onChange={(e) => setTopics(e.target.checked ? [...topics, t] : topics.filter((x) => x !== t))}>
                {TOPIC_NAME[t]}
              </Option>
            ))}
          </div>
        </fieldset>
        <Submit disabled={!ready} waiting="Đang lưu…" className="nut nut-chinh nut-to w-full sm:w-auto">
          {initial ? "Lưu mục tiêu" : "Tiếp theo: đo trình độ"}
        </Submit>
      </div>
    </form>
  );
}
