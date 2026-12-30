import { LIMITS, type Judged, type SoundScore, type WordScore } from "@/lib/pronounce.ts";
import { soundProblem, soundTip } from "@/lib/sound-names.ts";

const SHOWN = 3;

/** Âm yếu nhất của một từ, và nó có đứng cuối từ không. */
function worst({ sounds }: WordScore): [SoundScore, boolean] {
  const sound = sounds.reduce((a, b) => (b.p < a.p ? b : a));
  return [sound, sound === sounds.at(-1) && sounds.length > 1];
}

export const clarity = ({ words }: Judged) => { const clear = words.filter((w) => w.clear).length; return clear < words.length ? `Rõ ${clear} trên ${words.length} từ` : "Máy nghe rõ mọi từ"; };

/** Kết quả máy chấm: khoảng điểm, số từ nghe rõ, và nhiều nhất ba từ nên sửa trước. */
export function Report({ judged, note }: { judged: Judged; note: string }) {
  if (!judged.matched)
    return (
      <section className="hien border-t border-ke pt-6" aria-live="polite">
        <h2 className="text-xl">Máy chưa nhận ra câu này</h2>
        <p className="mt-1">Có thể tiếng ồn lớn, nói quá nhỏ, hoặc câu bạn nói khác câu mẫu. Lần này không tính điểm.</p>
      </section>
    );
  const unclear = judged.words.filter((w) => !w.clear).sort((a, b) => worst(a)[0].p - worst(b)[0].p);
  return (
    <section className="hien border-t border-ke pt-6" aria-live="polite">
      <h2 className="text-xl">{unclear.length ? "Nên sửa trước" : "Không có từ nào phải sửa"}</h2>
      <p className="mt-1">Khoảng <b className="tabular-nums">{judged.score}</b> trên 100 điểm, do máy ước tính theo giọng Mỹ, không phải giáo viên chấm.</p>
      {unclear.length > 0 && (
        <ul className="danh-sach mt-3">
          {unclear.slice(0, SHOWN).map((w, i) => {
            const [sound, atEnd] = worst(w);
            return (
              <li key={i} className="grid gap-x-6 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <span lang="en" className="text-xl font-semibold">{w.text.replace(/[.,?!;:]+$/, "")}</span>
                <span><span className="font-semibold">{soundProblem(sound, atEnd)}</span> {sound.p < LIMITS.sound && soundTip(sound.sound)}</span>
              </li>
            );
          })}
        </ul>
      )}
      {unclear.length > SHOWN && <p className="mt-2 text-chu-phu">Còn {unclear.length - SHOWN} từ nữa được tô đỏ ở trên. Sửa vài từ này trước đã.</p>}
      <p className="mt-3 text-chu-phu">{note}</p>
    </section>
  );
}
