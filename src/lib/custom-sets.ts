import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { SetWord, WordSet } from "@content/tu-vung/khuon.ts";
import { all, one, run } from "./db.ts";
import { lookupFull } from "./dict-store.ts";
import { picOf } from "./word-sets.ts";

export const CUSTOM_PREFIX = "rieng-";
export const isCustomSetId = (id: string) => id.startsWith(CUSTOM_PREFIX);

export const customSetSchema = z.object({
  name: z.string().trim().min(1, "Bạn đặt tên cho bộ từ nhé.").max(80, "Tên bộ từ tối đa 80 ký tự."),
  raw: z.string().trim().min(1, "Bạn dán ít nhất một từ vào danh sách nhé.").max(30_000, "Danh sách quá dài."),
});

type Row = { id: string; name: string; words: string; created_at: number; updated_at: number };

export type CustomSetSummary = {
  id: string;
  name: string;
  words: SetWord[];
  createdAt: number;
  updatedAt: number;
};

export type ParseResult = {
  words: SetWord[];
  skipped: string[];
};

const MAX_WORDS = 150;

/**
 * Đọc danh sách dán vào thành bộ từ chuẩn:
 * - Hỗ trợ "word | nghĩa | câu ví dụ | dịch câu" (hoặc tách bằng Tab, " - ", " : ", " = ").
 * - Hoặc chỉ dán mỗi dòng một từ tiếng Anh -> tự tra nghĩa, câu ví dụ và hình minh họa.
 */
export async function parseWordList(rawText: string): Promise<ParseResult> {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const words: SetWord[] = [];
  const skipped: string[] = [];
  const seen = new Set<string>();

  for (const line of lines) {
    if (words.length >= MAX_WORDS) break;
    // Bỏ số thứ tự đầu dòng nếu người dùng dán từ ghi chú ("1. schedule - lịch trình").
    const stripped = line.replace(/^\d+[.)]\s+/, "");
    let parts: string[];
    if (stripped.includes("|")) parts = stripped.split("|").map((p) => p.trim());
    else if (stripped.includes("\t")) parts = stripped.split("\t").map((p) => p.trim());
    else if (/\s+[-–:=]\s+/.test(stripped)) parts = stripped.split(/\s+[-–:=]\s+/).map((p) => p.trim());
    else parts = [stripped];

    const rawWord = parts[0]?.replace(/[’‘]/g, "'").trim() ?? "";
    if (!rawWord || rawWord.length > 50 || !/^[A-Za-z][A-Za-z\s'-]*$/.test(rawWord)) {
      skipped.push(line);
      continue;
    }
    const key = rawWord.toLowerCase();
    if (seen.has(key)) continue;

    let meaning = parts[1] ?? "";
    let example = parts[2] ?? "";
    let translation = parts[3] ?? "";

    if (!meaning || !example) {
      const found = await lookupFull(rawWord);
      if (found) {
        if (!meaning && found.senses[0]?.glosses[0]) meaning = found.senses[0].glosses[0];
        if (!example && found.examples[0]) {
          example = found.examples[0].en;
          if (!translation) translation = found.examples[0].vi;
        }
      }
    }
    if (!meaning) {
      skipped.push(line);
      continue;
    }

    // Nếu câu ví dụ chưa đánh dấu *từ*, tự đánh dấu lần xuất hiện đầu tiên để chơi được trò Điền vào câu.
    if (example && !example.includes("*")) {
      const escaped = rawWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`\\b(${escaped})\\b`, "i");
      if (re.test(example)) example = example.replace(re, "*$1*");
    }

    seen.add(key);
    words.push({
      word: rawWord,
      meaning: meaning.slice(0, 160),
      example: example.slice(0, 260),
      translation: translation.slice(0, 260),
      level: "B1",
      pic: picOf(rawWord, meaning),
    });
  }

  return { words, skipped };
}

export function customToWordSet(row: CustomSetSummary): WordSet {
  return {
    id: row.id,
    name: row.name,
    group: "bai-hoc",
    cover: row.words.find((w) => w.pic)?.pic,
    words: row.words,
  };
}

export async function listCustomSets(userId: string): Promise<CustomSetSummary[]> {
  const rows = await all<Row>("SELECT id, name, words, created_at, updated_at FROM custom_sets WHERE user_id = ? ORDER BY updated_at DESC, rowid DESC", [userId]);
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    words: JSON.parse(r.words) as SetWord[],
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export async function getCustomSet(userId: string, id: string): Promise<WordSet | null> {
  if (!isCustomSetId(id)) return null;
  const row = await one<Row>("SELECT id, name, words, created_at, updated_at FROM custom_sets WHERE id = ? AND user_id = ?", [id, userId]);
  if (!row) return null;
  return customToWordSet({
    id: row.id,
    name: row.name,
    words: JSON.parse(row.words) as SetWord[],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

export async function createCustomSet(userId: string, name: string, rawText: string): Promise<{ set: CustomSetSummary; skipped: string[] } | { error: string }> {
  const parsed = await parseWordList(rawText);
  if (parsed.words.length === 0) {
    return { error: "Chưa đọc được từ nào hợp lệ. Hãy viết theo dạng “từ | nghĩa” hoặc dán từng từ tiếng Anh quen thuộc mỗi dòng một từ." };
  }
  const id = `${CUSTOM_PREFIX}${randomUUID().slice(0, 12)}`;
  const now = Date.now();
  await run("INSERT INTO custom_sets (id, user_id, name, words, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)", [
    id, userId, name.trim(), JSON.stringify(parsed.words), now, now,
  ]);
  return { set: { id, name: name.trim(), words: parsed.words, createdAt: now, updatedAt: now }, skipped: parsed.skipped };
}

export async function deleteCustomSet(userId: string, id: string): Promise<boolean> {
  if (!isCustomSetId(id)) return false;
  const changed = await run("DELETE FROM custom_sets WHERE id = ? AND user_id = ?", [id, userId]);
  return changed > 0;
}

export function serializeWords(words: SetWord[]): string {
  return words.map((w) => [w.word, w.meaning, w.example.replaceAll("*", ""), w.translation].filter(Boolean).join(" | ")).join("\n");
}
