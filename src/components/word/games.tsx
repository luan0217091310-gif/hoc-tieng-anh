import { PLAYS, type Play } from "@/lib/labels.ts";
import { Icon } from "../ui.tsx";
import { StartPlay } from "./start-play.tsx";

const ICON = { tron: "review", hinh: "picture", nghe: "sound", ghep: "pair", dien: "blank", go: "pen", chep: "listen" } as const satisfies Record<Play, string>;

/** Sáu trò chơi, bấm là vào ngay. */
export function Games({ set, name }: { set: string; name: string }) {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {(Object.keys(PLAYS) as Play[]).filter((p) => p !== "tron").map((p) => (
        <li key={p}>
          <StartPlay set={set} play={p} className="o-hinh w-full flex-row! items-center gap-3 text-left" label={`${PLAYS[p].name}: ${name}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-o bg-bang-nhat text-bang"><Icon name={ICON[p]} className="size-6" /></span>
            <span><span className="block font-semibold leading-snug">{PLAYS[p].name}</span><span className="block text-sm text-chu-phu">{PLAYS[p].hint}</span></span>
          </StartPlay>
        </li>
      ))}
    </ul>
  );
}
