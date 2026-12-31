import type { StepTexts } from "@/lib/ghep-cau.ts";

/** Màu của từng mảnh trong đoạn văn, dùng chung cho hình giải thích và tờ giấy đang lớn dần. */
export const PIECE = { topic: "bg-vang/55", join: "bg-xanh/60", third: "bg-troi/60", own: "bg-hong/60" } as const;
type Piece = keyof typeof PIECE;

const Bar = ({ tone, className }: { tone: Piece; className: string }) => <span className={`h-3 rounded-full ${PIECE[tone]} ${className}`} />;
const Gap = () => <span className="h-3 w-6 rounded-md border-2 border-dashed border-chu-phu" />;

/** Hình của bốn bước: mỗi vạch là một câu, cùng màu là cùng một câu đi từ bước này sang bước kia. */
export function StepsPicture({ names }: { names: readonly string[] }) {
  const looks = [
    <><span className="flex gap-1"><Bar tone="join" className="w-1/2" /><Gap /></span><span className="flex gap-1"><Bar tone="join" className="w-1/3" /><Gap /></span><span className="flex gap-1"><Bar tone="third" className="w-2/5" /><Gap /></span></>,
    <><span className="flex items-center gap-1"><Bar tone="join" className="flex-1" /><b className="font-sans text-xs" lang="en">because</b><Bar tone="join" className="flex-1" /></span><Bar tone="third" className="w-3/5" /></>,
    <><Bar tone="topic" className="w-4/5" /><Bar tone="join" className="w-full" /><Bar tone="third" className="w-3/5" /></>,
    <><Bar tone="topic" className="w-4/5" /><Bar tone="join" className="w-full" /><span className="flex gap-1"><Bar tone="third" className="w-1/2" /><Bar tone="own" className="flex-1" /></span></>,
  ];
  return (
    <ol className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Bốn bước của một bài">
      {names.map((name, i) => (
        <li key={name} className="hop flex flex-col p-3 sm:p-4">
          <span className="flex h-16 flex-col justify-center gap-2" aria-hidden>{looks[i]}</span>
          <span className="mt-2 font-semibold leading-snug">{i + 1}. {name}</span>
        </li>
      ))}
    </ol>
  );
}

const Slot = ({ tone, name, text, empty }: { tone: Piece; name: string; text: string; empty: string }) => (
  <li className={`rounded-2xl px-3.5 py-2.5 ${text ? PIECE[tone] : "border-2 border-dashed border-vien"}`}>
    <span className="block text-sm font-semibold">{name}</span>
    {text ? <span lang="en" className="[overflow-wrap:anywhere]">{text}</span> : <span className="text-chu-phu">{empty}</span>}
  </li>
);

/** Tờ giấy bên cạnh: đoạn văn lớn dần theo từng bước, xếp đúng thứ tự của đoạn hoàn chỉnh. */
export function Growing({ step, texts, lines }: { step: number; texts: StepTexts; lines: readonly string[] }) {
  const [a, b, c] = lines.map((l, i) => (texts.gaps[i].trim() ? l : ""));
  const joined = step > 2 || (step === 2 && texts.join !== texts.joinSeed) ? texts.join.trim() : "";
  return (
    <aside className="giay to-giay" aria-label="Đoạn văn của bạn đang lớn dần">
      <h2 className="text-xl">Đoạn văn đang lớn dần</h2>
      <ol className="mt-3 space-y-2">
        <Slot tone="topic" name="Câu chủ đề" text={texts.topic.trim()} empty="Viết ở bước 3" />
        {joined ? <Slot tone="join" name="Câu nối" text={joined} empty="" /> : <><Slot tone="join" name="Câu 1" text={a} empty="Viết ở bước 1" /><Slot tone="join" name="Câu 2" text={b} empty="Viết ở bước 1" /></>}
        <Slot tone="third" name="Câu 3" text={c} empty="Viết ở bước 1" />
        <Slot tone="own" name="Câu của riêng bạn" text="" empty={step === 4 ? "Viết thêm vào cuối đoạn" : "Viết ở bước 4"} />
      </ol>
    </aside>
  );
}
