import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createClient, type Client } from "@libsql/client";
import { DICTIONARY, IRREGULAR, POS } from "@content/tu-dien.ts";
import { sets } from "./word-sets.ts";
import { sound, type Sound } from "./study.ts";
import { ipa, lookup } from "./words.ts";

export type DictSense = { pos: string; glosses: string[] };
export type DictForm = { form: string; label: string };
export type DictExample = { en: string; vi: string };
export type SpokenExample = DictExample & { sound: Sound };

export type DictEntry = {
  word: string;
  shown: string;
  ipa: string | null;
  senses: DictSense[];
  forms: DictForm[];
  examples: SpokenExample[];
  sound: Sound;
  source: "noi-bo" | "kaikki" | "ket-hop";
};

export type DictSuggestion = { word: string; vi: string; pos: string };

let extClient: Client | null | undefined;
let extPath = "";

function dictDbPath(): string | null {
  const dir = process.env.KHO_DIR?.trim();
  if (!dir) return null;
  const full = path.join(dir, "tu-dien.db");
  return existsSync(full) ? full : null;
}

export function hasExternalDict(): boolean {
  return dictDbPath() !== null;
}

function getExtDb(): Client | null {
  const p = dictDbPath();
  if (!p) return null;
  if (extClient && extPath === p) return extClient;
  extPath = p;
  extClient = createClient({ url: pathToFileURL(p).href });
  return extClient;
}

// Chỉ mục câu ví dụ từ bộ từ có sẵn trong repo để làm giàu kết quả tra từ ngay cả khi chưa gắn KHO_DIR.
const BUILTIN_EXAMPLES = new Map<string, DictExample[]>();
for (const s of sets) {
  for (const w of s.words) {
    const key = w.word.toLowerCase();
    if (!w.example) continue;
    const cleanEn = w.example.replaceAll("*", "");
    const list = BUILTIN_EXAMPLES.get(key) ?? [];
    if (list.length < 2 && !list.some((e) => e.en === cleanEn)) {
      list.push({ en: cleanEn, vi: w.translation });
      BUILTIN_EXAMPLES.set(key, list);
    }
  }
}

// Bảng ngược dạng bất quy tắc để gợi ý dạng của từ khi chưa có kho ngoài.
const IRREGULAR_FORMS = new Map<string, string[]>();
for (const [inflected, base] of IRREGULAR.entries()) {
  const list = IRREGULAR_FORMS.get(base) ?? [];
  if (!list.includes(inflected)) list.push(inflected);
  IRREGULAR_FORMS.set(base, list);
}

type KaikkiRow = { word: string; ipa: string; data: string };
type KaikkiData = { senses?: DictSense[]; forms?: DictForm[]; examples?: DictExample[] };

async function queryKaikki(key: string): Promise<{ word: string; ipa: string; data: KaikkiData } | null> {
  const db = getExtDb();
  if (!db) return null;
  try {
    const res = await db.execute({ sql: "SELECT word, ipa, data FROM entries WHERE key = ? LIMIT 1", args: [key] });
    const row = res.rows[0] as unknown as KaikkiRow | undefined;
    if (!row) return null;
    return { word: String(row.word), ipa: String(row.ipa || ""), data: JSON.parse(String(row.data)) as KaikkiData };
  } catch {
    return null;
  }
}

/** Tra một từ Anh–Việt đầy đủ: kết hợp từ điển nội bộ, câu ví dụ trong kho bài học và kho Kaikki/Wiktionary (nếu có KHO_DIR). */
export async function lookupFull(raw: string): Promise<DictEntry | null> {
  const cleaned = raw.trim().replace(/[’‘]/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
  if (!cleaned || cleaned.length > 60) return null;
  const lower = cleaned.toLowerCase();

  const local = lookup(cleaned);
  const kaikki = (await queryKaikki(lower)) ?? (local ? await queryKaikki(local.word.toLowerCase()) : null);
  if (!local && !kaikki) return null;

  const headword = local?.word ?? kaikki!.word;
  const headKey = headword.toLowerCase();
  const senses: DictSense[] = [];
  if (local) {
    senses.push({ pos: local.pos, glosses: [local.vi] });
  }
  if (kaikki?.data.senses) {
    for (const s of kaikki.data.senses) {
      if (!s.glosses?.length) continue;
      const cleanedGlosses = s.glosses
        .map((g) => g.replace(/^[,;:\-–\s]+/, "").trim())
        .filter((g) => g.length > 0 && !senses.some((ex) => ex.glosses.some((eg) => eg.toLowerCase() === g.toLowerCase())));
      if (!cleanedGlosses.length) continue;
      const pos = s.pos || "";
      const samePos = senses.find((ex) => ex.pos.toLowerCase() === pos.toLowerCase());
      if (samePos) {
        for (const g of cleanedGlosses) {
          if (samePos.glosses.length < 4) samePos.glosses.push(g);
        }
      } else {
        senses.push({ pos, glosses: cleanedGlosses.slice(0, 3) });
      }
      if (senses.length >= 6) break;
    }
  }

  const forms: DictForm[] = [...(kaikki?.data.forms ?? [])];
  for (const inflected of IRREGULAR_FORMS.get(headKey) ?? []) {
    if (!forms.some((f) => f.form.toLowerCase() === inflected) && forms.length < 6) {
      forms.push({ form: inflected, label: "dạng biến đổi" });
    }
  }

  const examples: DictExample[] = [...(BUILTIN_EXAMPLES.get(headKey) ?? [])];
  for (const ex of kaikki?.data.examples ?? []) {
    if (examples.length >= 4) break;
    if (!examples.some((e) => e.en.toLowerCase() === ex.en.toLowerCase())) examples.push(ex);
  }

  return {
    word: headword,
    shown: cleaned,
    ipa: local?.ipa ?? (kaikki?.ipa || ipa(headword)),
    senses,
    forms: forms.slice(0, 6),
    examples: examples.slice(0, 4).map((e) => ({ ...e, sound: sound([["M", e.en]]) })),
    sound: sound([["W", headword]]),
    source: local && kaikki ? "ket-hop" : kaikki ? "kaikki" : "noi-bo",
  };
}

/** Gợi ý tìm kiếm theo tiền tố tiếng Anh hoặc nghĩa tiếng Việt (tối đa `limit` mục). */
export async function searchDictionary(rawQuery: string, limit = 16): Promise<DictSuggestion[]> {
  const q = rawQuery.trim().toLowerCase();
  if (!q || q.length > 50) return [];
  const out: DictSuggestion[] = [];
  const seen = new Set<string>();
  const push = (word: string, vi: string, pos: string) => {
    const k = word.toLowerCase();
    if (seen.has(k) || out.length >= limit) return;
    seen.add(k);
    out.push({ word, vi, pos });
  };

  // 1) Khớp tiền tố tiếng Anh trong từ điển nội bộ.
  for (const [w, e] of DICTIONARY.entries()) {
    if (w.startsWith(q)) push(w, e.vi, POS[e.pos]);
    if (out.length >= limit) return out;
  }

  // 2) Khớp tiền tố trong kho Kaikki ngoài (nếu có KHO_DIR/tu-dien.db).
  const db = getExtDb();
  if (db && /^[a-z][a-z\s'-]*$/.test(q)) {
    try {
      const upper = `${q}\uffff`;
      const res = await db.execute({
        sql: "SELECT word, data FROM entries WHERE key >= ? AND key < ? ORDER BY length(key), key LIMIT ?",
        args: [q, upper, limit],
      });
      for (const row of res.rows) {
        const word = String(row.word);
        const data = JSON.parse(String(row.data)) as KaikkiData;
        const firstSense = data.senses?.[0];
        if (firstSense?.glosses?.[0]) push(word, firstSense.glosses[0], firstSense.pos ?? "");
        if (out.length >= limit) return out;
      }
    } catch { /* bỏ qua nếu kho lỗi */ }
  }

  // 3) Khớp theo nghĩa tiếng Việt trong từ điển nội bộ.
  for (const [w, e] of DICTIONARY.entries()) {
    if (e.vi.toLowerCase().includes(q)) push(w, e.vi, POS[e.pos]);
    if (out.length >= limit) return out;
  }
  return out;
}
