/**
 * Đo xem máy chấm giọng có phân biệt được đọc đúng với đọc sai không, bằng đúng đoạn mã chạy trên trang. Số đo ghi ở docs/do-giong.md.
 *
 *   KHO_DIR=… KOKORO_DIR=… node scripts/do-giong.ts cap       các cặp câu chỉ khác một âm, giọng máy đọc
 *   KHO_DIR=… KOKORO_DIR=… node scripts/do-giong.ts <thư mục> [số câu]   giọng người thật, do scripts/do-giong.py rút ra
 *
 * KOKORO_DIR là thư mục đã cài kokoro-js, xem scripts/tao-am-thanh.ts.
 */
import { closeSync, openSync, readFileSync, readSync } from "node:fs";
import { createRequire } from "node:module";
import { cpus } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { judge, LIMITS, measure, readLogits, type Heard, type WordSounds } from "../src/lib/pronounce.ts";
import { plainSounds, soundsOf, waysOf } from "../src/lib/sounds.ts";

const need = createRequire(path.join(process.env.KOKORO_DIR ?? process.cwd(), "x.js"));
const kit = path.join(process.env.KHO_DIR!, "giong");
const vocab: string[] = JSON.parse(readFileSync(path.join(kit, "am-vi.json"), "utf8"));
const ort = need("onnxruntime-node");
const session = await ort.InferenceSession.create(path.join(kit, "am-vi.onnx"), { intraOpNumThreads: Math.max(1, Math.floor(cpus().length / 4)) });

async function hear(pcm: Float32Array): Promise<Heard> {
  const middle = pcm.reduce((a, x) => a + x, 0) / pcm.length;
  const spread = Math.sqrt(pcm.reduce((a, x) => a + (x - middle) ** 2, 0) / pcm.length + 1e-7);
  const { logits } = await session.run({ input_values: new ort.Tensor("float32", pcm.map((x) => (x - middle) / spread), [1, pcm.length]) });
  return readLogits(logits.data, vocab);
}
const percent = (n: number, all: number) => `${((100 * n) / all).toFixed(1)}% (${n}/${all})`;

/** Lỗi người Việt hay mắc: [câu mẫu, câu bị đọc sai, từ bị sai, âm bị sai]. */
const PAIRS: [string, string, string, string][] = [
  // Bỏ âm cuối
  ["She likes music.", "She like music.", "likes", "S"], ["He plays football.", "He play football.", "plays", "Z"], ["This is a nice place.", "This is a nigh place.", "nice", "S"],
  ["My house is big.", "My how is big.", "house", "S"], ["I need some rice.", "I need some rye.", "rice", "S"], ["I bought a boat.", "I bought a bow.", "boat", "T"],
  ["We had a great week.", "We had a gray week.", "great", "T"], ["He lives in the north.", "He live in the north.", "lives", "Z"], ["I made a cake.", "I may a cake.", "made", "D"],
  ["Please take a seat.", "Please take a sea.", "seat", "T"], ["It was a long road.", "It was a long row.", "road", "D"], ["I want a new bike.", "I want a new buy.", "bike", "K"],
  ["Turn on the light.", "Turn on the lie.", "light", "T"], ["We walked home.", "We walk home.", "walked", "T"], ["She worked late.", "She work late.", "worked", "T"],
  ["I have two cats.", "I have two cat.", "cats", "S"], ["Give me the soap.", "Give me the so.", "soap", "P"], ["He cooked the beef.", "He cooked the bee.", "beef", "F"],
  // Đổi thành âm khác
  ["I think so.", "I tink so.", "think", "TH"], ["We have three tickets.", "We have tree tickets.", "three", "TH"], ["Thanks for coming.", "Tanks for coming.", "thanks", "TH"],
  ["He has a bad tooth.", "He has a bad toot.", "tooth", "TH"], ["They are here.", "Day are here.", "they", "DH"], ["She bought shoes.", "She bought sues.", "shoes", "SH"],
  ["I wash the dishes.", "I woss the dishes.", "wash", "SH"], ["The ship is here.", "The sheep is here.", "ship", "IH"], ["We live near here.", "We leave near here.", "live", "IH"],
  ["It is very cheap.", "It is very sheep.", "cheap", "CH"], ["She has a red vest.", "She has a red best.", "vest", "V"], ["Turn right here.", "Turn light here.", "right", "R"],
  ["I pack my bag.", "I back my bag.", "pack", "P"], ["Please pay now.", "Please bay now.", "pay", "P"], ["He sat on the bed.", "He sat on the bad.", "bed", "EH"],
  ["The pool is full.", "The pull is full.", "pool", "UW"], ["Read the full page.", "Read the fool page.", "full", "UH"], ["It is a hot cup.", "It is a hot cop.", "cup", "AH"],
];

async function pairs() {
  const { KokoroTTS } = await import(pathToFileURL(need.resolve("kokoro-js")).href);
  const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
  const say = async (text: string, voice: string) => {
    const { audio, sampling_rate: rate } = await tts.generate(text, { voice, speed: 0.95 });
    const step = rate / 16000;
    // Lấy trung bình quanh mỗi điểm để hạ tần số mẫu mà không bị rít.
    return Float32Array.from({ length: Math.floor(audio.length / step) }, (_, i) => { const at = i * step, k = Math.floor(at); return audio[k] * (1 - at + k) + (audio[k + 1] ?? 0) * (at - k); });
  };
  let caught = 0, wrongWord = 0, falseAlarm = 0, words = 0, higher = 0;
  const missed: string[] = [];
  for (const voice of ["af_heart", "am_michael"])
    for (const [right, wrong, word, sound] of PAIRS) {
      const expected = soundsOf(right);
      const good = judge(await hear(await say(right, voice)), expected), bad = judge(await hear(await say(wrong, voice)), expected);
      const at = expected.findIndex((w) => w.text.toLowerCase().replace(/[^a-z]/g, "") === word);
      const weak = (r: typeof good) => r.words[at].sounds.some((s) => s.sound.split(" ").includes(sound) && s.p < LIMITS.sound);
      if (weak(bad)) caught++; else missed.push(`${wrong} (${voice}: ${bad.words[at].sounds.map((s) => `${s.sound} ${s.p.toFixed(3)}`).join(", ")})`);
      if (!bad.words[at].clear) wrongWord++;
      if (good.score > bad.score) higher++;
      falseAlarm += good.words.filter((w) => !w.clear).length; words += good.words.length;
    }
  const n = PAIRS.length * 2;
  console.log(`Bắt đúng âm sai: ${percent(caught, n)}\nBắt đúng từ sai: ${percent(wrongWord, n)}\nBáo nhầm từ đọc đúng: ${percent(falseAlarm, words)}\nCâu đọc đúng có điểm cao hơn câu đọc sai: ${percent(higher, n)}`);
  if (missed.length) console.log(`Bỏ lọt:\n  ${missed.join("\n  ")}`);
}

type Row = { text: string; at: number; n: number; speaker?: string; accuracy?: number; words?: { text: string; accuracy: number; phones: string[]; "phones-accuracy": number[] }[] };

/** Xác suất một mẫu đúng có điểm cao hơn một mẫu sai. 0,5 là đoán bừa, 1 là tách hoàn toàn. */
function auc(good: number[], bad: number[]) {
  const all = [...good.map((v) => [v, 1]), ...bad.map((v) => [v, 0])].sort((a, b) => a[0] - b[0]);
  let below = 0, sum = 0;
  for (let i = 0; i < all.length;) {
    let j = i, g = 0, b = 0;
    while (j < all.length && all[j][0] === all[i][0]) { if (all[j][1]) g++; else b++; j++; }
    sum += g * (below + b / 2); below += b; i = j;
  }
  return (sum / (good.length * bad.length)).toFixed(3);
}

async function people(folder: string, limit: number) {
  const load = (name: string) => JSON.parse(readFileSync(path.join(folder, `${name}.json`), "utf8")).slice(0, limit) as Row[];
  const run = async (name: string, sounds: (r: Row) => WordSounds[] | null) => {
    const rows = load(name), file = openSync(path.join(folder, `${name}.f32`), "r");
    const list = rows.map((r) => ({ r, words: sounds(r) })).filter((x): x is { r: Row; words: WordSounds[] } => !!x.words);
    const out = [];
    for (const [i, { r, words }] of list.entries()) {
      const bytes = Buffer.alloc(r.n * 4);
      readSync(file, bytes, 0, bytes.length, r.at * 4);
      const heard = await hear(new Float32Array(bytes.buffer, bytes.byteOffset, r.n));
      out.push({ r, raw: measure(heard, words), own: judge(heard, words), other: judge(heard, list[(i + 1) % list.length].words) });
    }
    closeSync(file);
    return out;
  };
  const native = await run("libri", (r) => { const w = r.text.split(" ").map((text) => ({ text, ways: waysOf(text) })); return w.every((x) => x.ways) ? w as WordSounds[] : null; });
  const learner = await run("so", (r) => r.words!.map((w) => ({ text: w.text, ways: [plainSounds(w.phones)] })));

  const phones = learner.flatMap(({ r, raw }) => raw.words.flatMap((w, i) => {
    let at = 0;
    return w.sounds.map((s) => { const n = s.sound.split(" ").length; const truth = Math.min(...r.words![i]["phones-accuracy"].slice(at, at + n)); at += n; return { p: s.p, truth }; });
  }));
  const good = phones.filter((x) => x.truth >= 1.5).map((x) => x.p), bad = phones.filter((x) => x.truth < 0.5).map((x) => x.p);
  const low = (list: number[]) => percent(list.filter((p) => p < LIMITS.sound).length, list.length);
  const nativePhones = native.flatMap((x) => x.raw.words.flatMap((w) => w.sounds.map((s) => s.p)));
  const nativeWords = native.flatMap((x) => x.own.words);
  console.log(`Người học ${learner.length} câu, bản xứ ${native.length} câu`);
  console.log(`Âm người chấm cho là sai mà máy bắt được: ${low(bad)}\nÂm người chấm cho là đúng mà máy báo chưa rõ: ${low(good)}\nAUC: ${auc(good, bad)}`);
  console.log(`Âm của người bản xứ bị báo chưa rõ: ${low(nativePhones)}; từ: ${percent(nativeWords.filter((w) => !w.clear).length, nativeWords.length)}`);
  for (const [name, list] of [["Bản xứ", native], ["Người học", learner]] as const)
    console.log(`${name}: nhận đúng câu ${percent(list.filter((x) => x.own.matched).length, list.length)}, nhận nhầm câu khác ${percent(list.filter((x) => x.other.matched).length, list.length)}`);
  const middle = (list: number[]) => list.sort((a, b) => a - b)[Math.floor(list.length / 2)];
  console.log(`Điểm giữa: bản xứ ${middle(native.map((x) => x.own.score))}; người học theo điểm người chấm: ${[[9, 10], [7, 8], [5, 6], [0, 4]].map(([a, b]) => { const l = learner.filter((x) => x.own.matched && x.r.accuracy! >= a && x.r.accuracy! <= b); return `${a}–${b}: ${l.length ? middle(l.map((x) => x.own.score)) : "không có"}`; }).join(", ")}`);
}

const [what, limit = "100000"] = process.argv.slice(2);
if (what === "cap") await pairs(); else await people(what, Number(limit));
