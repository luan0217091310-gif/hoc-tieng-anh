import { PLAYS, type Play } from "@/lib/labels.ts";
import { Icon } from "../ui.tsx";
import { StartPlay } from "./start-play.tsx";

const ICON = { tron: "review", hinh: "picture", nghe: "sound", ghep: "pair", dien: "blank", go: "pen", chep: "listen" } as const satisfies Record<Play, string>;

const TONE = { tron: "", hinh: "bg-hong", nghe: "bg-xanh", ghep: "bg-vang", dien: "bg-troi", go: "bg-cam", chep: "bg-xanh" } as const satisfies Record<Play, string>;

/** Sáu trò chơi, bấm là vào ngay. */
export function Games({ set, name }: { set: string; name: string }) {
  return (
    <ul className="chia-the mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(Object.keys(PLAYS) as Play[]).filter((p) => p !== "tron").map((p) => (
        <li key={p}>
          <StartPlay set={set} play={p} className="o-hinh w-full flex-row! items-center gap-4 text-left" label={`${PLAYS[p].name}: ${name}`}>
            <span className={`grid size-14 shrink-0 place-items-center rounded-[18px] text-[#2b170a] shadow-[inset_0_-5px_0_rgb(60_30_8/0.16),inset_0_3px_0_rgb(255_255_255/0.4)] ${TONE[p]}`}><Icon name={ICON[p]} className="size-7" /></span>
            <span><span className="block font-to text-lg font-bold leading-tight">{PLAYS[p].name}</span><span className="block text-sm text-chu-phu">{PLAYS[p].hint}</span></span>
          </StartPlay>
        </li>
      ))}
    </ul>
  );
}
