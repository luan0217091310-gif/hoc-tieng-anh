/**
 * Ghép phụ đề Anh–Việt đã soạn với mốc giờ của từng từ, in ra dữ liệu cho `content/video/`.
 * Cách làm từ đầu đến cuối ở README, mục "Thêm video".
 *
 *   node scripts/phu-de-video.mjs <thư mục bản soạn> <thư mục có slug.wav và slug.wav.json> [slug…]
 *
 * Bản soạn `slug.txt`: các dòng `tên: giá trị` (nhom, voa, ten, goc, loat, muc, ngay, tom), các dòng `cum: anh = việt`,
 * `hoi: câu hỏi | đúng | sai | sai | giải thích`, rồi mỗi câu phụ đề một dòng `tiếng Anh | tiếng Việt`.
 * Câu lặp lại thì chỉ cần viết phần tiếng Anh; `@3-9` là chép lại câu 3 tới câu 9.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 16000;
const STEP = 0.01;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

export function parseDraft(text) {
  const d = { phrases: [], questions: [], cues: [] };
  for (const line of text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    const field = /^(nhom|voa|ten|goc|loat|muc|ngay|tom|cum|hoi): (.+)$/.exec(line);
    const again = /^@(\d+)-(\d+)$/.exec(line);
    if (again) d.cues.push(...d.cues.slice(again[1] - 1, again[2]));
    else if (!field) {
      const [en, own, extra] = line.split(" | ");
      const vi = own ?? d.cues.find((c) => c.en === en)?.vi;
      if (!vi || extra) throw new Error(`Dòng phụ đề sai mẫu: ${line}`);
      d.cues.push({ en, vi });
    } else if (field[1] === "cum") d.phrases.push(field[2].split(" = "));
    else if (field[1] === "hoi") d.questions.push(field[2].split(" | "));
    else d[field[1]] = field[2];
  }
  return d;
}

/** Từ do máy nghe ra, kèm giây bắt đầu. */
function heardWords(json) {
  const words = [];
  for (const segment of json.transcription) {
    for (const t of segment.tokens) {
      if (t.text.startsWith("[_") || t.t_dtw < 0) continue;
      if (t.text.startsWith(" ") || !words.length) words.push({ text: t.text, at: t.t_dtw / 100 });
      else words.at(-1).text += t.text;
    }
  }
  return words.map((w) => ({ ...w, text: norm(w.text) })).filter((w) => w.text);
}

/** So hai dãy từ để biết từ nào trong bản soạn ứng với từ nào máy nghe được. */
function align(a, b) {
  const cost = Array.from({ length: a.length + 1 }, () => new Float64Array(b.length + 1));
  for (let i = 1; i <= a.length; i++) cost[i][0] = i;
  for (let j = 1; j <= b.length; j++) cost[0][j] = j;
  const swap = (i, j) => (a[i - 1] === b[j - 1] ? 0 : 1.2);
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) cost[i][j] = Math.min(cost[i - 1][j - 1] + swap(i, j), cost[i - 1][j] + 1, cost[i][j - 1] + 1);
  }
  const pair = new Array(a.length).fill(-1);
  for (let i = a.length, j = b.length; i && j; ) {
    if (cost[i][j] === cost[i - 1][j - 1] + swap(i, j)) { i--; j--; pair[i] = j; }
    else if (cost[i][j] === cost[i - 1][j] + 1) i--;
    else j--;
  }
  return pair;
}

/** Độ to của tiếng (dB) trong mỗi 10 ms. */
function loudness(file) {
  const buf = fs.readFileSync(file);
  const at = buf.indexOf("data") + 8;
  const pcm = new Int16Array(buf.buffer.slice(buf.byteOffset + at, buf.byteOffset + buf.length - ((buf.length - at) % 2)));
  const size = RATE * STEP;
  return Array.from({ length: Math.floor(pcm.length / size) }, (_, i) => {
    let sum = 0;
    for (let k = i * size; k < (i + 1) * size; k++) sum += pcm[k] ** 2;
    return 10 * Math.log10(sum / size + 1);
  });
}

/** Khoảng lặng dài nhất giữa hai giây `from` và `to`; không có thì lấy chỗ nhỏ tiếng nhất. */
function quietGap(db, from, to) {
  const lo = Math.max(0, Math.floor(from / STEP)), hi = Math.min(db.length - 1, Math.ceil(to / STEP));
  const part = db.slice(lo, hi + 1);
  const min = Math.min(...part), max = Math.max(...part);
  const limit = min + Math.min(8, (max - min) * 0.3);
  let best = [part.indexOf(min), part.indexOf(min)];
  for (let i = 0; i < part.length; i++) {
    if (part[i] > limit) continue;
    let j = i;
    while (j + 1 < part.length && part[j + 1] <= limit) j++;
    if (j - i > best[1] - best[0]) best = [i, j];
    i = j;
  }
  return [(lo + best[0]) * STEP, (lo + best[1] + 1) * STEP];
}

export function timeCues(cues, json, db) {
  const heard = heardWords(json);
  const mine = cues.flatMap((c, i) => c.en.split(/[\s–—]+/).map(norm).filter(Boolean).map((text) => ({ text, i })));
  const pair = align(mine.map((w) => w.text), heard.map((w) => w.text));
  const warn = [];
  const spans = cues.map((c, i) => {
    const own = mine.flatMap((w, k) => (w.i === i ? [k] : []));
    const hit = own.filter((k) => pair[k] >= 0 && heard[pair[k]].text === mine[k].text);
    const near = own.map((k) => pair[k]).filter((k) => k >= 0);
    if (hit.length < own.length) warn.push(`câu ${i + 1}: ${c.en}\n    máy nghe: ${heard.slice(near[0], near.at(-1) + 1).map((w) => w.text).join(" ")}`);
    const times = own.filter((k) => pair[k] >= 0).map((k) => heard[pair[k]].at);
    // Máy hay đặt nhầm từ đầu câu vào khúc nhạc phía trước: từ nào cách từ kế quá xa thì bỏ.
    while (times.length > 1 && times[1] - times[0] > 2.5) times.shift();
    return times.length ? [times[0], times.at(-1)] : null;
  });
  const missing = new Set(pair);
  const extra = heard.map((w, j) => (missing.has(j) ? null : `${w.at.toFixed(1)}:${w.text}`)).filter(Boolean);
  if (extra.length) warn.push(`máy nghe thừa ra: ${extra.join(" ")}`);
  spans.forEach((s, i) => { if (!s) throw new Error(`Không tìm được giờ của câu ${i + 1}: ${cues[i].en}`); });
  const out = cues.map((c) => ({ start: 0, end: 0, ...c }));
  const total = db.length * STEP;
  out[0].start = Math.max(0, quietGap(db, Math.max(0, spans[0][0] - 1.5), spans[0][0])[1] - 0.15);
  for (let i = 1; i < out.length; i++) {
    const [a, b] = quietGap(db, spans[i - 1][1], Math.max(spans[i][0], spans[i - 1][1] + 0.05));
    out[i - 1].end = Math.min(a + 0.2, (a + b) / 2, spans[i - 1][1] + 1.5);
    out[i].start = Math.max(b - 0.15, (a + b) / 2, spans[i][0] - 1.2);
  }
  out.at(-1).end = Math.min(total, spans.at(-1)[1] + 1.2);
  return { cues: out.map((c) => ({ ...c, start: +c.start.toFixed(2), end: +c.end.toFixed(2) })), warn };
}

const q = JSON.stringify;
function toSource(slug, d, cues, seconds) {
  return `  {
    slug: ${q(slug)},
    voaId: ${q(d.voa)},
    group: ${q(d.nhom)},
    title: ${q(d.ten)},
    englishTitle: ${q(d.goc)},
    series: ${q(d.loat)},
    level: ${q(d.muc)},
    durationSec: ${seconds},
    summary: ${q(d.tom)},
    publishedAt: ${q(d.ngay)},
    phrases: [
${d.phrases.map((p) => `      [${p.map(q).join(", ")}],`).join("\n")}
    ],
    questions: [
${d.questions.map((p) => `      [${p.map(q).join(", ")}],`).join("\n")}
    ],
    cues: [
${cues.map((c) => `      { start: ${c.start}, end: ${c.end}, en: ${q(c.en)}, vi: ${q(c.vi)} },`).join("\n")}
    ],
  },`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [drafts, audio, ...only] = process.argv.slice(2);
  const slugs = only.length ? only : fs.readdirSync(drafts).filter((f) => f.endsWith(".txt")).map((f) => f.slice(0, -4));
  for (const slug of slugs) {
    const d = parseDraft(fs.readFileSync(path.join(drafts, `${slug}.txt`), "utf8"));
    const db = loudness(path.join(audio, `${slug}.wav`));
    const { cues, warn } = timeCues(d.cues, JSON.parse(fs.readFileSync(path.join(audio, `${slug}.wav.json`), "utf8")), db);
    for (const w of warn) console.error(`${slug}: ${w}`);
    console.log(toSource(slug, d, cues, Math.floor(db.length * STEP)));
  }
}
