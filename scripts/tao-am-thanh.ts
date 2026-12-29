/**
 * Sinh tệp mp3 cho mọi câu nghe và câu mẫu, bằng mô hình mở Kokoro-82M (Apache 2.0). Chỉ sinh tệp còn thiếu.
 *
 *   npm i --no-save --ignore-scripts kokoro-js
 *   npm run am-thanh                 (thêm "1/4", "2/4"… để chạy bốn tiến trình song song)
 *
 * Cần ffmpeg trong PATH. Máy khác đã có kokoro-js thì đặt KOKORO_DIR trỏ tới thư mục đó.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { lessons, placement } from "../content/index.ts";
import type { Line, Voice } from "../content/types.ts";
import { audioId, itemLines } from "../src/lib/audio-id.ts";

const VOICES: Record<Voice, string> = { W: "af_heart", M: "am_michael", BW: "bf_emma", BM: "bm_george" };
const OUT = path.resolve("public/audio");
const PAUSE_SECONDS = 0.45;

const clips = new Map<string, Line[]>();
for (const lines of [
  ...lessons.flatMap((l) => [l.audio, ...l.items.map(itemLines)]),
  ...placement.map(itemLines),
]) if (lines) clips.set(audioId(lines), lines);

const [part, parts] = (process.argv[2] ?? "1/1").split("/").map(Number);
const todo = [...clips].filter(([id], i) => i % parts === part - 1 && !existsSync(path.join(OUT, `${id}.mp3`)));
console.log(`${clips.size} đoạn, phần ${part}/${parts} còn thiếu ${todo.length}`);
if (todo.length === 0) process.exit(0);

const entry = createRequire(path.join(process.env.KOKORO_DIR ?? process.cwd(), "x.js")).resolve("kokoro-js");
const { KokoroTTS } = await import(pathToFileURL(entry).href);
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" });
mkdirSync(OUT, { recursive: true });

for (const [id, lines] of todo) {
  const pieces: Float32Array[] = [];
  let rate = 24000;
  for (const [voice, text] of lines) {
    const audio = await tts.generate(text, { voice: VOICES[voice], speed: 0.95 });
    rate = audio.sampling_rate;
    pieces.push(audio.audio, new Float32Array(Math.round(rate * PAUSE_SECONDS)));
  }
  const pcm = Buffer.concat(pieces.map((p) => Buffer.from(p.buffer, p.byteOffset, p.byteLength)));
  const run = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(rate), "-ac", "1", "-i", "pipe:0",
    "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-b:a", "48k", path.join(OUT, `${id}.mp3`)], { input: pcm });
  if (run.status !== 0) throw new Error(run.stderr.toString());
  console.log(id, lines[0][1].slice(0, 50));
}
