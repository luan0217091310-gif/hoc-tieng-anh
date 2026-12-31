import type { ClientItem, Reveal } from "@/lib/study.ts";
import type { Tranh } from "@/lib/tranh.ts";
import { Art } from "../tranh.tsx";

const WAIT: Record<ClientItem["kind"], Tranh> = {
  choice: "c-goc", hear: "c-nghe", dictation: "c-nghe", write: "c-viet", compose: "c-viet", order: "c-ngu-phap", read: "c-noi", say: "c-noi", speak: "c-noi", talk: "c-giao-tiep",
};

/** Capybara phản ứng theo câu trả lời: đúng thì gật đầu, chưa đúng thì nghiêng đầu nghĩ lại. Không buồn, không trách. */
export function moodOf(item: ClientItem, reveal: Reveal | null, gaveUp: boolean): { art: Tranh; move: string } {
  if (!reveal) return { art: item.audio || item.say ? (item.kind === "choice" ? "c-nghe" : WAIT[item.kind]) : item.kind === "choice" && item.passage ? "c-doc" : WAIT[item.kind], move: "ngoi-vao" };
  if (gaveUp || reveal.correct === null) return { art: "c-doc", move: "ngoi-vao" };
  return reveal.correct ? { art: "c-dung", move: "gat-dau" } : { art: "c-thu-lai", move: "nghieng-dau" };
}

/** Chỗ ngồi bên phải câu hỏi, chỉ khi màn đủ rộng để không che chữ. */
export function Buddy({ art, move }: { art: Tranh; move: string }) {
  return (
    <div className="pointer-events-none fixed bottom-[3.1rem] z-20 left-[calc(50%+25.5rem)] hidden w-52 xl:block" aria-hidden>
      <div key={`${art}${move}`} className={move}><Art name={art} eager className="mx-auto h-60 w-auto max-w-none" /></div>
    </div>
  );
}
