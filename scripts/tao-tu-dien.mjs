/**
 * Tạo tệp SQLite tra từ Anh–Việt ($KHO_DIR/tu-dien.db) từ bản xuất Kaikki/Wiktionary tiếng Việt (CC BY-SA 4.0).
 * Chạy: KHO_DIR=C:/Users/Edit/kho-tieng-anh node scripts/tao-tu-dien.mjs
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { pathToFileURL } from "node:url";
import zlib from "node:zlib";
import { createClient } from "@libsql/client";

const kho = process.env.KHO_DIR || "C:/Users/Edit/kho-tieng-anh";
const srcPath = path.join(kho, "tho", "kaikki", "vi.jsonl.gz");
const outPath = path.join(kho, "tu-dien.db");

if (!fs.existsSync(srcPath)) {
  console.error(`Không thấy tệp Kaikki: ${srcPath}`);
  process.exit(1);
}

const POS_VI = {
  noun: "danh từ",
  verb: "động từ",
  adj: "tính từ",
  adv: "trạng từ",
  pron: "đại từ",
  prep: "giới từ",
  conj: "liên từ",
  intj: "thán từ",
  det: "từ hạn định",
  num: "số từ",
  phrase: "cụm từ",
  name: "tên riêng",
};

const FORM_TAG_VI = {
  plural: "số nhiều",
  past: "quá khứ",
  participle: "phân từ",
  "past participle": "quá khứ phân từ",
  "present participle": "hiện tại phân từ",
  comparative: "so sánh hơn",
  superlative: "so sánh nhất",
  "third-person": "ngôi 3 số ít",
};

function cleanFormTag(tags = []) {
  const joined = tags.join(" ").toLowerCase();
  for (const [k, v] of Object.entries(FORM_TAG_VI)) {
    if (joined.includes(k)) return v;
  }
  return "";
}

console.log(`Đang đọc ${srcPath}…`);
const entries = new Map();
const rl = readline.createInterface({
  input: fs.createReadStream(srcPath).pipe(zlib.createGunzip()),
  crlfDelay: Infinity,
});

let scanned = 0;
for await (const line of rl) {
  scanned++;
  let o;
  try { o = JSON.parse(line); } catch { continue; }
  if (o.lang_code !== "en" || typeof o.word !== "string") continue;
  const word = o.word.trim();
  if (!word || word.length > 60 || !/^[A-Za-z][A-Za-z\s'-]*$/.test(word)) continue;

  const glosses = [];
  const examples = [];
  for (const s of o.senses ?? []) {
    for (const g of s.glosses ?? []) {
      const t = String(g).trim();
      if (t && !glosses.includes(t) && glosses.length < 4) glosses.push(t);
    }
    for (const ex of s.examples ?? []) {
      const en = String(ex.text ?? "").trim();
      const vi = String(ex.translation ?? "").trim();
      if (en && en.length <= 220 && examples.length < 3 && !examples.some((e) => e.en === en)) {
        examples.push({ en, vi });
      }
    }
  }
  if (!glosses.length) continue;

  const key = word.toLowerCase();
  let rec = entries.get(key);
  if (!rec) {
    rec = { word, ipa: "", senses: [], forms: [], examples: [] };
    entries.set(key, rec);
  }
  if (!rec.ipa) {
    const ipaRaw = (o.sounds ?? []).map((s) => s.ipa).find((x) => typeof x === "string" && x.startsWith("/"));
    if (ipaRaw) rec.ipa = ipaRaw;
  }
  const posLabel = POS_VI[o.pos] ?? o.pos ?? "";
  if (rec.senses.length < 5) {
    rec.senses.push({ pos: posLabel, glosses: glosses.slice(0, 3) });
  }
  for (const f of o.forms ?? []) {
    const formWord = String(f.form ?? "").trim();
    const label = cleanFormTag(f.tags);
    if (!formWord || formWord === word || !label || formWord.length > 40) continue;
    if (rec.forms.length < 6 && !rec.forms.some((x) => x.form === formWord)) {
      rec.forms.push({ form: formWord, label });
    }
  }
  for (const ex of examples) {
    if (rec.examples.length < 3 && !rec.examples.some((x) => x.en === ex.en)) rec.examples.push(ex);
  }
}
rl.close();

console.log(`Quét ${scanned} dòng -> ${entries.size} mục từ tiếng Anh. Đang ghi ${outPath}…`);
for (const ext of ["", "-wal", "-shm"]) try { fs.unlinkSync(outPath + ext); } catch {}
const db = createClient({ url: pathToFileURL(outPath).href });
await db.execute("PRAGMA journal_mode = OFF");
await db.execute("PRAGMA synchronous = OFF");
await db.execute(`CREATE TABLE entries (
  key TEXT PRIMARY KEY,
  word TEXT NOT NULL,
  ipa TEXT NOT NULL DEFAULT '',
  data TEXT NOT NULL
)`);

const rows = [...entries.entries()];
const CHUNK = 500;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  await db.batch(
    slice.map(([key, rec]) => ({
      sql: "INSERT INTO entries (key, word, ipa, data) VALUES (?, ?, ?, ?)",
      args: [key, rec.word, rec.ipa, JSON.stringify({ senses: rec.senses, forms: rec.forms, examples: rec.examples })],
    })),
    "write",
  );
}
await db.close();
console.log(`Xong: ${rows.length} từ trong ${outPath}.`);
