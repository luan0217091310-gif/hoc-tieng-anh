"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FORMS, LEVELS, SKILLS, TOPICS, type Item, type Lesson, type Passage, type Voice } from "@content/types.ts";
import { PHOTOS } from "@content/anh.ts";
import { saveLessonAction } from "@/lib/actions.ts";
import { FORM_NAME, SKILL_NAME, TOPIC_NAME } from "@/lib/labels.ts";

/* Mỗi dạng câu là một danh sách ô nhập. Dữ liệu phức tạp được gõ theo dòng, mỗi dòng một mục. */

const KINDS: Record<Item["kind"], string> = {
  choice: "Chọn một trong bốn", write: "Gõ câu trả lời", order: "Xếp cụm thành câu", dictation: "Nghe và chép lại", hear: "Nghe rồi chọn A, B, C, D",
  read: "Đọc to theo mẫu", say: "Nói một câu theo tình huống", speak: "Nói tự do", compose: "Viết tự do", talk: "Đóng vai",
};
const VOICES: Record<Voice, string> = { W: "Nữ, giọng Mỹ", M: "Nam, giọng Mỹ", BW: "Nữ, giọng Anh", BM: "Nam, giọng Anh" };

type Obj = Record<string, unknown>;
type Field = { key: string; label: string; hint?: string; type: "text" | "long" | "number" | "voice" | "image" | "list" | "line" | "lines" | "pairs" | "groups" | "points" | "turns" | "passage"; optional?: boolean };

const POINT: Field = { key: "point", label: "Điểm kiến thức", hint: "Ví dụ: Giới từ thời gian. Dùng để thống kê người học hay sai gì.", type: "text" };
const EXPLAIN: Field = { key: "explain", label: "Giải thích bằng tiếng Việt", type: "long" };
const AUDIO: Field = { key: "audio", label: "Đoạn nghe riêng của câu này", hint: "Mỗi dòng: giọng | lời. Giọng là W, M (Mỹ), BW, BM (Anh). Ví dụ: W | Good morning.", type: "lines", optional: true };
const IMAGE: Field = { key: "image", label: "Ảnh", type: "image", optional: true };
const PASSAGE: Field = { key: "passage", label: "Bài đọc riêng của câu này", type: "passage", optional: true };
const POINTS: Field = { key: "points", label: "Các ý cần có", hint: "Mỗi dòng: ý cần có | chữ nhận biết, cách nhau bằng dấu phẩy. Chỉ ghi cụm đủ rõ nghĩa: thấy cụm nào là máy báo đã có, không thấy thì bảo người học tự xem lại. Ví dụ: Nói lý do | because, due to, the reason is", type: "points" };

const FIELDS: Record<Item["kind"], Field[]> = {
  choice: [{ key: "ask", label: "Câu hỏi", type: "text", optional: true }, { key: "sentence", label: "Câu có chỗ trống ___", type: "text", optional: true }, { key: "options", label: "Bốn đáp án", hint: "Mỗi dòng một đáp án. Đáp án ĐÚNG ở dòng đầu, trang tự xáo.", type: "list" }, AUDIO, IMAGE, PASSAGE],
  hear: [{ key: "prompt", label: "Câu hỏi được đọc lên", hint: "giọng | lời. Bỏ trống nếu là câu tả ảnh.", type: "line", optional: true }, { key: "voice", label: "Giọng đọc đáp án", type: "voice" }, { key: "options", label: "Ba hoặc bốn câu trả lời", hint: "Mỗi dòng một câu, câu ĐÚNG ở dòng đầu.", type: "list" }, IMAGE],
  write: [{ key: "ask", label: "Yêu cầu", type: "text" }, { key: "given", label: "Câu cho sẵn, có thể có ___", type: "text" }, { key: "answers", label: "Các đáp án chấp nhận", hint: "Mỗi dòng một đáp án.", type: "list" }],
  order: [{ key: "ask", label: "Nghĩa tiếng Việt của câu", type: "text" }, { key: "chunks", label: "Các cụm theo đúng thứ tự", hint: "Mỗi dòng một cụm.", type: "list" }, { key: "alt", label: "Cách xếp khác cũng đúng", type: "list", optional: true }],
  dictation: [{ key: "say", label: "Câu đọc lên", hint: "giọng | lời", type: "line" }],
  read: [{ key: "text", label: "Câu cần đọc to", type: "long" }, { key: "voice", label: "Giọng mẫu", type: "voice" }],
  say: [{ key: "ask", label: "Tình huống", type: "text" }, { key: "answers", label: "Câu mẫu", hint: "Mỗi dòng một cách nói.", type: "list" }, { key: "must", label: "Chữ bắt buộc", hint: "Mỗi dòng một nhóm, trong nhóm có một chữ là đủ, cách nhau bằng dấu phẩy.", type: "groups" }],
  speak: [{ key: "ask", label: "Yêu cầu", type: "text" }, { key: "cue", label: "Câu hỏi tiếng Anh", type: "text", optional: true }, IMAGE, { key: "prep", label: "Giây chuẩn bị", type: "number" }, { key: "seconds", label: "Giây để nói", type: "number" }, POINTS, { key: "model", label: "Bài mẫu", type: "long" }, PASSAGE],
  compose: [{ key: "ask", label: "Yêu cầu", type: "long" }, { key: "cue", label: "Đề bài tiếng Anh", type: "long", optional: true }, IMAGE, { key: "words", label: "Chữ bắt buộc dùng", hint: "Mỗi dòng một chữ.", type: "list", optional: true }, { key: "min", label: "Số chữ tối thiểu", type: "number" }, POINTS, { key: "model", label: "Bài mẫu", type: "long" }, PASSAGE],
  talk: [{ key: "scene", label: "Tình huống, viết bằng tiếng Anh cho AI", type: "long" }, { key: "you", label: "Người học là ai", type: "text" }, { key: "partner", label: "Người nói cùng là ai", type: "text" }, { key: "voice", label: "Giọng người nói cùng", type: "voice" }, { key: "goals", label: "Việc cần làm", hint: "Mỗi dòng một việc, ứng với từng lượt nói.", type: "list" },
    { key: "turns", label: "Các lượt nói", hint: "Mỗi dòng: lời người kia | gợi ý cho người học | chữ nhận biết, cách nhau dấu phẩy | câu mẫu", type: "turns" }, { key: "bye", label: "Lời kết của người kia", type: "text" }],
};

const BLANK: Record<Item["kind"], Obj> = {
  choice: { sentence: "", options: ["", "", "", ""] }, hear: { voice: "W", options: ["", "", ""] }, write: { ask: "", given: "", answers: [""] }, order: { ask: "", chunks: [""] },
  dictation: { say: ["W", ""] }, read: { text: "", voice: "W" }, say: { ask: "", answers: [""], must: [[""]] }, speak: { ask: "", prep: 45, seconds: 30, points: [], model: "" },
  compose: { ask: "", min: 40, points: [], model: "" }, talk: { scene: "", you: "", partner: "", voice: "W", goals: [""], turns: [], bye: "" },
};

const commas = (s = "") => s.split(",").map((x) => x.trim()).filter(Boolean);
const rows = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
const bars = (s: string) => s.split("|").map((x) => x.trim());
const asLine = (s: string) => { const [v, ...rest] = bars(s); return v in VOICES && rest.length ? [v, rest.join(" | ")] : ["W", s.trim()]; };

/** Đổi giữa dữ liệu và chữ trong ô nhập. */
const CODEC: Partial<Record<Field["type"], { show: (v: never) => string; read: (s: string) => unknown }>> = {
  list: { show: (v: string[]) => v.join("\n"), read: rows },
  line: { show: (v: [string, string]) => (v[1] ? v.join(" | ") : ""), read: asLine },
  lines: { show: (v: [string, string][]) => v.map((l) => l.join(" | ")).join("\n"), read: (s) => rows(s).map(asLine) },
  pairs: { show: (v: [string, string][]) => v.filter((p) => p[0]).map((p) => p.join(" | ")).join("\n"), read: (s) => rows(s).map(bars).map(([a = "", b = ""]) => [a, b]) },
  groups: { show: (v: string[][]) => v.map((g) => g.join(", ")).join("\n"), read: (s) => rows(s).map(commas) },
  points: { show: (v: { text: string; any: string[] }[]) => v.map((p) => `${p.text} | ${p.any.join(", ")}`).join("\n"), read: (s) => rows(s).map(bars).map(([text, any]) => ({ text, any: commas(any) })) },
  turns: { show: (v: { say: string; hint: string; any: string[]; sample: string }[]) => v.map((t) => [t.say, t.hint, t.any.join(", "), t.sample].join(" | ")).join("\n"), read: (s) => rows(s).map(bars).map(([say = "", hint = "", any = "", sample = ""]) => ({ say, hint, any: commas(any), sample })) },
};

function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const codec = CODEC[field.type];
  // Giữ nguyên chữ đang gõ, để dấu xuống dòng và dấu phẩy không bị nuốt giữa chừng.
  const [raw, setRaw] = useState(() => (codec && value !== undefined ? codec.show(value as never) : String(value ?? "")));
  const type = (s: string) => { setRaw(s); onChange(field.optional && !s.trim() ? undefined : codec ? codec.read(s) : s); };
  if (field.type === "passage") return <PassageFields value={value as Passage | undefined} onChange={onChange} label={field.label} />;
  const wide = codec && field.type !== "line";
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{field.label}{field.optional && <span className="font-normal text-chu-phu"> (không bắt buộc)</span>}</span>
      {field.hint && <span className="mb-1 block text-sm text-chu-phu">{field.hint}</span>}
      {field.type === "voice" ? <select value={String(value ?? "W")} onChange={(e) => onChange(e.target.value)}>{Object.entries(VOICES).map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>
        : field.type === "image" ? <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value || undefined)}><option value="">Không có ảnh</option>{Object.entries(PHOTOS).map(([n, [, , alt]]) => <option key={n} value={n}>{alt}</option>)}</select>
        : field.type === "number" ? <input type="number" min={0} value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />
        : field.type === "long" || wide ? <textarea rows={wide ? Math.max(3, raw.split("\n").length + 1) : 3} value={raw} onChange={(e) => type(e.target.value)} />
        : <input value={raw} onChange={(e) => type(e.target.value)} />}
    </label>
  );
}

function PassageFields({ value, onChange, label }: { value?: Passage; onChange: (v: Passage | undefined) => void; label: string }) {
  const [body, setBody] = useState(value?.body.join("\n\n") ?? "");
  const now = value ?? { form: "thong-bao" as const, body: [] };
  const set = (patch: Partial<Passage>) => { const next = { ...now, ...patch }; onChange(next.body.length || next.title ? next : undefined); };
  return (
    <details open={!!value} className="rounded-o border border-ke px-4 py-1">
      <summary className="min-h-11 content-center font-semibold">{label}</summary>
      <div className="space-y-4 pb-3">
        <label className="block"><span className="mb-1 block font-semibold">Loại bài</span><select value={now.form} onChange={(e) => set({ form: e.target.value as Passage["form"] })}>{FORMS.map((f) => <option key={f} value={f}>{FORM_NAME[f]}</option>)}</select></label>
        <label className="block"><span className="mb-1 block font-semibold">Tiêu đề</span><input lang="en" value={now.title ?? ""} onChange={(e) => set({ title: e.target.value || undefined })} /></label>
        <label className="block"><span className="mb-1 block font-semibold">Nội dung</span><span className="mb-1 block text-sm text-chu-phu">Cách một dòng trống là sang đoạn mới.</span>
          <textarea lang="en" rows={8} value={body} onChange={(e) => { setBody(e.target.value); set({ body: e.target.value.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) }); }} /></label>
      </div>
    </details>
  );
}

type Row = { id: number; item: Obj & { kind: Item["kind"] } };
let counter = 0;

export function Editor({ id, initial }: { id: string | null; initial: Lesson }) {
  const router = useRouter();
  const [lesson, setLesson] = useState(initial);
  const [items, setItems] = useState<Row[]>(() => initial.items.map((item) => ({ id: counter++, item: item as unknown as Row["item"] })));
  const [kind, setKind] = useState<Item["kind"]>("choice");
  const [problems, setProblems] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [waiting, start] = useTransition();
  const set = (patch: Partial<Lesson>) => { setSaved(false); setLesson({ ...lesson, ...patch }); };
  const change = (row: number, key: string, value: unknown) => { setSaved(false); setItems((list) => list.map((r) => (r.id === row ? { ...r, item: { ...r.item, [key]: value } } : r))); };
  const move = (i: number, by: number) => { setSaved(false); setItems((list) => { const next = [...list]; [next[i], next[i + by]] = [next[i + by], next[i]]; return next; }); };
  const pick = <T extends string>(label: string, value: T, names: Record<T, string>, onPick: (v: T) => void) => (
    <label><span className="mb-1 block font-semibold">{label}</span><select value={value} onChange={(e) => onPick(e.target.value as T)}>{(Object.keys(names) as T[]).map((k) => <option key={k} value={k}>{names[k]}</option>)}</select></label>
  );

  const save = () => start(async () => {
    const { id: _id, set: _set, ...rest } = lesson;
    const sent = items;
    const result = await saveLessonAction(id, { ...rest, tip: { ...lesson.tip, examples: lesson.tip.examples.filter(([a, b]) => a.trim() && b.trim()) }, items: sent.map((r) => r.item) });
    setProblems(result.problems ?? []);
    if (!result.id) return;
    const byRow = new Map(sent.map((r, i) => [r.id, result.itemIds[i]]));
    setItems((list) => list.map((r) => (byRow.has(r.id) ? { ...r, item: { ...r.item, id: byRow.get(r.id) } } : r)));
    setSaved(true);
    if (id) router.refresh(); else router.push(`/quan-ly/bai/${result.id}`);
  });

  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {pick("Kỹ năng", lesson.skill, SKILL_NAME, (skill) => set({ skill }))}
        {pick("Trình độ", lesson.level, Object.fromEntries(LEVELS.map((l) => [l, l])) as Record<Lesson["level"], string>, (level) => set({ level }))}
        {pick("Chủ đề", lesson.topic, TOPIC_NAME, (topic) => set({ topic }))}
      </div>
      <FieldInput field={{ key: "title", label: "Tên bài", type: "text" }} value={lesson.title} onChange={(v) => set({ title: String(v ?? "") })} />
      {!lesson.part && <FieldInput field={{ key: "hook", label: "Câu trên bảng", hint: "Một câu tiếng Anh ngắn có đúng một chỗ trống, viết bằng ba dấu gạch dưới. Ví dụ: Where ___ you live?", type: "text" }} value={lesson.hook} onChange={(v) => set({ hook: String(v ?? "") })} />}
      <FieldInput field={{ key: "tip", label: "Mẹo đầu bài", type: "long" }} value={lesson.tip.text} onChange={(v) => set({ tip: { ...lesson.tip, text: String(v ?? "") } })} />
      <FieldInput field={{ key: "examples", label: "Ví dụ của mẹo", hint: "Mỗi dòng: câu tiếng Anh | nghĩa tiếng Việt", type: "pairs", optional: true }}
        value={lesson.tip.examples} onChange={(v) => set({ tip: { ...lesson.tip, examples: (v ?? []) as Lesson["tip"]["examples"] } })} />
      <FieldInput field={{ key: "audio", label: "Đoạn nghe chung của bài", hint: AUDIO.hint, type: "lines", optional: true }} value={lesson.audio} onChange={(v) => set({ audio: v as Lesson["audio"] })} />
      <PassageFields label="Bài đọc chung của bài" value={lesson.passage} onChange={(passage) => set({ passage })} />

      <h2 className="border-t border-ke pt-8 text-2xl">{items.length} câu hỏi</h2>
      {items.map(({ id: row, item }, i) => (
        <details key={row} className="rounded-khoi border border-ke bg-mat px-5 py-2" open={!item.explain}>
          <summary className="min-h-11 content-center"><strong>Câu {i + 1}.</strong> {KINDS[item.kind]}{item.point ? `: ${String(item.point)}` : ""}</summary>
          <div className="space-y-4 py-3">
            {[POINT, ...FIELDS[item.kind], EXPLAIN].map((f) => <FieldInput key={f.key} field={f} value={item[f.key]} onChange={(v) => change(row, f.key, v)} />)}
            <div className="flex flex-wrap gap-3">
              {i > 0 && <button type="button" className="nut nut-vien" onClick={() => move(i, -1)}>Đưa lên</button>}
              {i < items.length - 1 && <button type="button" className="nut nut-vien" onClick={() => move(i, 1)}>Đưa xuống</button>}
              <button type="button" className="nut nut-vien text-sai!" onClick={() => { setSaved(false); setItems(items.filter((r) => r.id !== row)); }}>Bỏ câu này</button>
            </div>
          </div>
        </details>
      ))}
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-60 flex-1">{pick("Thêm một câu", kind, KINDS, setKind)}</div>
        <button type="button" className="nut nut-vien" onClick={() => { setSaved(false); setItems([...items, { id: counter++, item: { kind, point: "", explain: "", ...structuredClone(BLANK[kind]) } }]); }}>Thêm câu</button>
      </div>

      <div className="sticky bottom-15 z-10 -mx-4 border-t border-ke bg-mat px-4 py-3 shadow-day sm:mx-0 md:bottom-0">
        {problems.length > 0 && <ul role="alert" className="mb-3 list-disc pl-6 font-semibold text-sai">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
        <div className="flex items-center gap-4"><button type="button" className="nut nut-chinh" disabled={waiting} onClick={save}>{waiting ? "Đang lưu…" : "Lưu bài"}</button>{saved && !waiting && <span role="status" className="font-semibold text-dung">Đã lưu</span>}</div>
      </div>
    </div>
  );
}
