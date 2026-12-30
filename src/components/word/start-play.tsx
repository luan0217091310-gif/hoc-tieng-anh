import { startPlayAction } from "@/lib/actions.ts";
import type { Play } from "@/lib/labels.ts";
import { Submit } from "../submit.tsx";

/** Nút mở một lượt luyện từ. `part` bằng 0 là lấy từ cả bộ. */
export const StartPlay = ({ set, part = 0, play = "tron", className, label, children }: { set: string; part?: number; play?: Play; className?: string; label?: string; children: React.ReactNode }) => (
  <form action={startPlayAction} className="contents">
    <input type="hidden" name="set" value={set} />
    <input type="hidden" name="part" value={part} />
    <input type="hidden" name="play" value={play} />
    <Submit className={className} aria-label={label}>{children}</Submit>
  </form>
);
