import { KIND_NAME, STATE_NAME } from "@/lib/labels.ts";
import type { WordState } from "@/lib/vocab.ts";
import type { WordCard } from "@/lib/word-play.ts";
import type { WordKind } from "@content/tu-vung/khuon.ts";
import { SoundButton } from "../player/audio.tsx";
import { Pic } from "./pic.tsx";

/** Một từ trong bộ: hình, từ, phiên âm, nghĩa, nút nghe. */
export function WordTile({ card, kind, state, children }: { card: WordCard; kind?: WordKind; state?: WordState; children?: React.ReactNode }) {
  return (
    <li className="o-hinh relative">
      <div className="grid h-28 place-items-center">
        {card.pic ? <Pic id={card.pic} className="size-28" /> : <span lang="en" className="text-5xl text-ke" aria-hidden>{card.word[0]}</span>}
      </div>
      <p lang="en" className="mt-2 text-lg font-semibold leading-snug [overflow-wrap:anywhere]">{card.word}</p>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {card.ipa && <p className="text-sm text-chu-phu [overflow-wrap:anywhere]">{card.ipa}</p>}
          <p className="leading-snug">{card.meaning}</p>
        </div>
        <SoundButton sound={card.sound} label={`Nghe từ ${card.word}`} />
      </div>
      {(kind || state) && <p className="mt-1 text-sm text-chu-phu">{[kind && KIND_NAME[kind], state && STATE_NAME[state].toLowerCase()].filter(Boolean).join(", ")}</p>}
      {children}
    </li>
  );
}
