import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CLIPS } from "@content/am-thanh.ts";
import { CONFUSION_GROUPS, PHONEMES, pronunciationClips } from "@content/phat-am.ts";
import { audioId } from "@/lib/audio-id.ts";

describe("bảng 44 âm và cặp âm dễ lẫn", () => {
  it("có đủ 44 âm chuẩn IPA với mã và ký hiệu không trùng", () => {
    expect(PHONEMES).toHaveLength(44);
    expect(PHONEMES.filter((p) => p.group === "nguyen-am-don")).toHaveLength(12);
    expect(PHONEMES.filter((p) => p.group === "nguyen-am-doi")).toHaveLength(8);
    expect(PHONEMES.filter((p) => p.group === "phu-am")).toHaveLength(24);
    expect(new Set(PHONEMES.map((p) => p.id)).size).toBe(44);
    expect(new Set(PHONEMES.map((p) => p.symbol)).size).toBe(44);
  });

  it("mỗi âm đều có hướng dẫn đặt lưỡi tiếng Việt và 4 từ mẫu", () => {
    for (const p of PHONEMES) {
      expect(p.tongue.length, p.id).toBeGreaterThan(20);
      expect(p.tipVi.length, p.id).toBeGreaterThan(15);
      expect(p.examples, p.id).toHaveLength(4);
      expect(new Set(p.examples.map((e) => e.word)).size, p.id).toBe(4);
      for (const ex of p.examples) {
        expect(ex.ipa, `${p.id}:${ex.word}`).toMatch(/^\/.+\/$/);
        expect(ex.vi, `${p.id}:${ex.word}`).toBeTruthy();
      }
      if (p.pairWith) {
        expect(PHONEMES.some((other) => other.id === p.pairWith), p.pairWith).toBe(true);
      }
    }
  });

  it("các nhóm cặp âm dễ lẫn có đủ ship/sheep, bad/bed, thin/tin và âm cuối s/z/t/d", () => {
    const pairs = CONFUSION_GROUPS.flatMap((g) => g.items.map((i) => `${i.wordA}/${i.wordB}`));
    expect(pairs).toContain("ship/sheep");
    expect(pairs).toContain("bad/bed");
    expect(pairs).toContain("thin/tin");
    expect(CONFUSION_GROUPS.some((g) => g.id === "am-cuoi-s-z")).toBe(true);
    expect(CONFUSION_GROUPS.some((g) => g.id === "am-cuoi-t-d")).toBe(true);

    for (const g of CONFUSION_GROUPS) {
      expect(g.items.length, g.id).toBeGreaterThanOrEqual(5);
      for (const item of g.items) {
        expect(item.wordA).not.toBe(item.wordB);
        expect(item.ipaA).toMatch(/^\/.+\/$/);
        expect(item.ipaB).toMatch(/^\/.+\/$/);
        expect(item.viA && item.viB && item.note).toBeTruthy();
      }
    }
  });

  it("mọi từ mẫu và cặp âm đều có tệp âm thanh (thiếu thì chạy npm run am-thanh)", () => {
    const needed = pronunciationClips().map(audioId);
    expect(needed.filter((id) => !CLIPS.includes(id))).toEqual([]);
    expect(CLIPS.filter((id) => !existsSync(`public/audio/${id}.mp3`))).toEqual([]);
  });
});
