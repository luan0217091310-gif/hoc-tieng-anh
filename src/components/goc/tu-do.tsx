"use client";
import { chime } from "@/lib/tieng.ts";
import { Art } from "../tranh.tsx";
import { MyCapy } from "./capy-toi.tsx";
import { layerOf, wearing, WEAR, type Slot } from "./do-mac.ts";

const ORDER: Slot[] = ["mu", "kinh", "co"];

function Row({ slot }: { slot: Slot }) {
  const now = wearing[slot].use(), { name, list } = WEAR[slot];
  return (
    <div role="group" aria-label={name}>
      <h3 className="text-lg">{name}</h3>
      <div className="mt-2 grid grid-cols-4 gap-2 sm:gap-3">
        {Object.entries(list).map(([id, label]) => (
          <button key={id} type="button" className="o-do" aria-pressed={now === id} onClick={() => { chime("lat"); wearing[slot].set(id); }}>
            <span className={`mieng-thu mieng-${slot}`} aria-hidden><span><Art name="d-goc" />{id !== "khong" && <Art name={layerOf(id)} />}</span></span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Tủ đồ của capybara: bấm món nào thấy mặc ngay món đó. Không món nào phải mở khóa. */
export function Wardrobe() {
  return (
    <div className="mt-5 grid items-center gap-x-10 gap-y-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative mx-auto w-52 sm:w-64 md:w-full md:max-w-96"><MyCapy className="relative z-10" /><div className="ke-go -mt-3 rounded-[10px]!" aria-hidden /></div>
      <div className="space-y-5">{ORDER.map((s) => <Row key={s} slot={s} />)}</div>
    </div>
  );
}
