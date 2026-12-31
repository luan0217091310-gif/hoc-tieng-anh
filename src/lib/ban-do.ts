import { STAGES, type Stage } from "../../content/ban-do.ts";
import { SKILLS, type Skill } from "../../content/types.ts";
import type { Abilities } from "./engine.ts";

/** `toi`: đã tới mức của chặng. `con`: chưa tới. `chua-do`: chưa đo nên chưa biết. */
export type SkillAt = "toi" | "con" | "chua-do";
export type StageView = Stage & { skills: Record<Skill, SkillAt>; passed: boolean };
export type Road = {
  stages: StageView[];
  /** Chặng đang đi: chặng đầu tiên còn kỹ năng chưa tới. Bằng `stages.length` khi đã qua hết. */
  at: number;
  /** Chặng có mục tiêu của người học. */
  goal: number;
  unmeasured: Skill[];
};

/** Chỉ tính kỹ năng đã đo. Chưa đo phần nào thì đứng ở đầu đường, và màn hình phải nói rõ là chưa đo. */
export function roadTo(abilities: Abilities, guessed: Partial<Record<Skill, number>>, target: number): Road {
  const known = (s: Skill) => (guessed[s] ? undefined : abilities[s]);
  const unmeasured = SKILLS.filter((s) => known(s) === undefined);
  const stages = STAGES.map((stage): StageView => {
    const skills = Object.fromEntries(SKILLS.map((s) => [s, known(s) === undefined ? "chua-do" : known(s)! >= stage.from ? "toi" : "con"])) as Record<Skill, SkillAt>;
    return { ...stage, skills, passed: unmeasured.length < SKILLS.length && SKILLS.every((s) => skills[s] !== "con") };
  });
  const first = stages.findIndex((s) => !s.passed), goal = stages.findIndex((s) => s.from >= target);
  return { stages, at: first < 0 ? stages.length : first, goal: goal < 0 ? stages.length - 1 : goal, unmeasured };
}
