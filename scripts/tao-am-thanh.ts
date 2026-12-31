/**
 * Sinh tệp mp3 cho mọi câu nghe và câu mẫu, bằng mô hình mở Kokoro-82M (Apache 2.0). Chỉ sinh tệp còn thiếu.
 *
 *   npm i --no-save --ignore-scripts kokoro-js
 *   npm run am-thanh                 (thêm "1/4", "2/4"… để chạy bốn tiến trình song song)
 *   npm run am-thanh 1/1 nghe-noi    (chỉ ghi một nguồn: bai, nghe-noi, phan-xa, truyen, podcast, phat-am, tu-vung, cum-tu, ngoai-doi)
 *   npm run am-thanh danh-sach       (chỉ ghi lại danh sách tệp đang có, dùng khi gộp nhánh bị xung đột)
 *
 * Bài do người quản lý thêm được đọc từ cơ sở dữ liệu. Xong thì build lại trang để dùng tệp mới.
 * Cần ffmpeg trong PATH. Máy khác đã có kokoro-js thì đặt KOKORO_DIR trỏ tới thư mục đó.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@libsql/client";
import { lessons, placement } from "../content/index.ts";
import { decks } from "../content/bo-tu.ts";
import { practiceSets } from "../content/nghe-noi/index.ts";
import { scenes } from "../content/ngoai-doi.ts";
import { questions } from "../content/phan-xa.ts";
import { pronunciationClips } from "../content/phat-am.ts";
import { advancedPronunciationClips } from "../content/phat-am-nang-cao.ts";
import { episodes } from "../content/podcast/index.ts";
import { narration, stories } from "../content/truyen/index.ts";
import { collocationClips } from "../content/the-cum.ts";
import { wordFamilyClips } from "../content/ho-tu.ts";
import { wordSets } from "../content/tu-vung/index.ts";
import type { Item, Line, Voice } from "../content/types.ts";
import { audioId, exampleLines, itemClips, wordLines } from "../src/lib/audio-id.ts";

const VOICES: Record<Voice, string> = { W: "af_heart", M: "am_michael", BW: "bf_emma", BM: "bm_george" };
const OUT = path.resolve("public/audio");
const PAUSE_SECONDS = 0.45;

async function addedLessons(): Promise<(Line[] | undefined)[]> {
  const file = path.resolve("data/hoc-tieng-anh.db");
  if (!process.env.DATABASE_URL && !existsSync(file)) return [];
  const db = createClient({ url: process.env.DATABASE_URL ?? pathToFileURL(file).href, authToken: process.env.DATABASE_TOKEN });
  const [items, rows] = await Promise.all([
    db.execute("SELECT data FROM items WHERE status = 'published' AND source <> 'built-in'"), db.execute("SELECT data FROM lessons WHERE source <> 'built-in'"),
  ]);
  return [...items.rows.flatMap((r) => itemClips(JSON.parse(String(r.data)) as Item)), ...rows.rows.map((r) => (JSON.parse(String(r.data)) as { audio?: Line[] }).audio)];
}

/** Danh sách tệp đã có, để trang biết câu nào phải nhờ trình duyệt đọc. */
function writeList() {
  const ids = readdirSync(OUT).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4)).sort();
  writeFileSync("content/am-thanh.ts", `// Tệp này do npm run am-thanh ghi ra. Đừng sửa tay.\nexport const CLIPS: string[] = [\n${ids.map((i) => `  "${i}",\n`).join("")}];\n`);
}

/** Nguồn câu cần tiếng, theo thứ tự ghi: phần học trước, từ vựng sau cùng vì nhiều nhất. */
const SOURCES: Record<string, () => (Line[] | undefined)[]> = {
  bai: () => [...lessons.flatMap((l) => [l.audio, ...l.items.flatMap(itemClips)]), ...placement.flatMap(itemClips)],
  "nghe-noi": () => practiceSets.flatMap((s) => s.lines.map(([en]): Line[] => [[s.voice, en]])),
  "phan-xa": () => questions.map((q) => [q.prompt]),
  truyen: () => stories.flatMap((s) => s.paras.map(([text]) => narration(text))),
  podcast: () => episodes.map((e) => e.script),
  "ngoai-doi": () => scenes.map((s) => s.lines),
  "phat-am": () => [...pronunciationClips(), ...advancedPronunciationClips()],
  "tu-vung": () => [...wordSets, ...decks].flatMap((s) => s.words).flatMap((w) => [wordLines(w.word), ...(w.example ? [exampleLines(w.example)] : [])]),
  "cum-tu": () => [...collocationClips(), ...wordFamilyClips()],
};
const only = process.argv[3];
if (only && !SOURCES[only]) throw new Error(`Không có nguồn "${only}". Chọn một trong: ${Object.keys(SOURCES).join(", ")}`);

const clips = new Map<string, Line[]>();
for (const lines of [...(only ? [] : await addedLessons()), ...Object.entries(SOURCES).filter(([name]) => !only || name === only).flatMap(([, list]) => list())])
  if (lines) clips.set(audioId(lines), lines);

/** Mô hình chỉ đọc được đoạn ngắn, nên bài dài phải cắt theo câu. */
function sentences(text: string): string[] {
  const list = text.replace(/\s+/g, " ").split(/(?<=[.!?]["”]?)(?<!\b(?:Mr|Ms|Mrs|Dr|St|[ap]\.m)\.) (?=["“A-Z])/);
  return list.reduce<string[]>((out, s) => {
    const last = out.at(-1);
    if (last && last.length + s.length < 220) out[out.length - 1] = `${last} ${s}`; else out.push(s);
    return out;
  }, []);
}

if (process.argv[2] === "danh-sach") { writeList(); process.exit(0); }
const [part, parts] = (process.argv[2] ?? "1/1").split("/").map(Number);
const podcasts = new Set([...episodes.map(e => audioId(e.script)), ...scenes.map((s) => audioId(s.lines))]);
const marks = (id: string) => path.join(OUT, `${id}.json`);
const todo = [...clips].filter(([id], i) => i % parts === part - 1 &&
  (!existsSync(path.join(OUT, `${id}.mp3`)) || (podcasts.has(id) && !existsSync(marks(id)))));
console.log(`${clips.size} đoạn, phần ${part}/${parts} còn thiếu ${todo.length}`);
if (todo.length === 0) { writeList(); process.exit(0); }

const entry = createRequire(path.join(process.env.KOKORO_DIR ?? process.cwd(), "x.js")).resolve("kokoro-js");
// Việc này kéo dài, nên chạy ở mức ưu tiên thấp để máy vẫn dùng bình thường.
os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL);
// Bản đầy đủ nặng 325 MB nhưng đọc nhanh hơn bản nén q8 chừng ba lần trên CPU.
const { KokoroTTS } = await import(pathToFileURL(entry).href);
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
mkdirSync(OUT, { recursive: true });

for (const [id, lines] of todo) {
  const pieces: Float32Array[] = [];
  const times = [0];
  let rate = 24000;
  for (const [voice, text] of lines) {
    for (const part of sentences(text)) {
      const audio = await tts.generate(part, { voice: VOICES[voice], speed: 0.95 });
      rate = audio.sampling_rate;
      pieces.push(audio.audio);
    }
    pieces.push(new Float32Array(Math.round(rate * PAUSE_SECONDS)));
    if (podcasts.has(id)) times.push(Number((pieces.reduce((sum, p) => sum + p.length, 0) / rate).toFixed(3)));
  }
  const pcm = Buffer.concat(pieces.map((p) => Buffer.from(p.buffer, p.byteOffset, p.byteLength)));
  const run = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(rate), "-ac", "1", "-i", "pipe:0",
    "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "48k", path.join(OUT, `${id}.mp3`)], { input: pcm });
  if (run.status !== 0) throw new Error(run.stderr.toString());
  if (podcasts.has(id)) writeFileSync(marks(id), JSON.stringify(times) + "\n");
  console.log(id, lines[0][1].slice(0, 50));
}
writeList();
