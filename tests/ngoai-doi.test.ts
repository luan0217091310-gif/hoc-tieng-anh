import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CLIPS } from "@content/am-thanh.ts";
import { scenes } from "@content/ngoai-doi.ts";
import { audioId } from "@/lib/audio-id.ts";
import { mulberry } from "./may-ngau-nhien.ts";
import { grade, progress, questions, redo, script, timing } from "@/lib/ngoai-doi.ts";
import { ABOVE_NOISE, makeNoise, NOISE_LEVELS, noiseGain, SPEEDS, SPEED_NAME } from "@/lib/tieng-on.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();
const PLACES = ["san-bay", "quan-ca-phe", "dien-thoai", "cuoc-hop"] as const;

describe("16 bài nghe", () => {
  it("mỗi nơi bốn bài từ dễ tới khó, có đủ bốn giọng Anh và Mỹ", () => {
    expect(scenes).toHaveLength(16);
    expect(new Set(scenes.map((s) => s.slug)).size).toBe(16);
    for (const p of PLACES) {
      const levels = scenes.filter((s) => s.place === p).map((s) => s.level);
      expect(levels).toHaveLength(4);
      expect([...levels].sort()).toEqual(levels);
    }
    expect(new Set(scenes.flatMap((s) => s.lines.map(([v]) => v)))).toEqual(new Set(["W", "M", "BW", "BM"]));
    // Bài có từ hai người nói trở lên thì luôn có cả giọng Anh và giọng Mỹ.
    for (const s of scenes) {
      const voices = [...new Set(s.lines.map(([v]) => v))];
      expect(Object.keys(s.who).sort(), s.slug).toEqual([...voices].sort());
      if (voices.length > 1) expect(new Set(voices.map((v) => v.startsWith("B"))).size, s.slug).toBe(2);
    }
  });

  it("câu hỏi có một đáp án đúng, chỗ hay nghe nhầm có nguyên văn trong lời thoại", () => {
    for (const s of scenes) {
      const all = s.lines.map(([, t]) => t).join(" ");
      expect(s.questions).toHaveLength(3);
      expect(s.traps).toHaveLength(3);
      for (const [q, ...rest] of s.questions) { expect(q.endsWith("?")).toBe(true); expect(new Set(rest.slice(0, 3)).size, q).toBe(3); expect(rest[3].length).toBeGreaterThan(20); }
      for (const [said, heard, why] of s.traps) { expect(all, said).toContain(said); expect(heard).not.toBe(said); expect(why.length).toBeGreaterThan(30); }
    }
  });

  it("đã ghi tiếng, có mốc từng câu", () => {
    for (const s of scenes) {
      const id = audioId(s.lines), times = timing(s);
      expect(CLIPS, s.slug).toContain(id);
      expect(times).toHaveLength(s.lines.length + 1);
      expect(times.every((t, i) => i === 0 || t > times[i - 1])).toBe(true);
      expect(Math.abs(readFileSync(`public/audio/${id}.mp3`).length / 6000 - times.at(-1)!), s.slug).toBeLessThan(1);
      expect(times.at(-1), s.slug).toBeLessThan(75);
    }
  });
});

describe("tiếng ồn", () => {
  it("mặc định là không ồn, càng kéo càng ồn mà giọng vẫn to hơn", () => {
    expect(NOISE_LEVELS).toHaveLength(ABOVE_NOISE.length);
    expect(SPEEDS).toHaveLength(SPEED_NAME.length);
    expect(noiseGain(0)).toBe(0);
    for (let n = 1; n < NOISE_LEVELS.length; n++) { expect(noiseGain(n)).toBeGreaterThan(noiseGain(n - 1)); expect(noiseGain(n)).toBeLessThan(0.7); }
  });

  it("bốn nơi to bằng nhau, không vỡ tiếng, chỗ nối vòng không giật", () => {
    for (const p of PLACES) {
      const rate = 16000, x = makeNoise(p, rate, 5, mulberry(7));
      expect(x).toHaveLength(rate * 5);
      const rms = Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);
      expect(rms, p).toBeGreaterThan(0.075); expect(rms, p).toBeLessThan(0.11);
      expect(x.every((v) => Number.isFinite(v) && Math.abs(v) <= 0.95)).toBe(true);
      const step = (i: number) => Math.abs(x[(i + 1) % x.length] - x[i]);
      let usual = 0; for (let i = 0; i < x.length - 1; i++) usual = Math.max(usual, step(i));
      expect(step(x.length - 1), p).toBeLessThanOrEqual(usual);
    }
  });
});

it("lời thoại và đáp án chỉ rời máy chủ khi đã trả lời hết", async () => {
  const user = await newUser(), s = scenes[0];
  const before = JSON.stringify(questions(s));
  for (const [, , , , why] of s.questions) expect(before).not.toContain(why);
  for (let i = 0; i < s.questions.length; i++) {
    expect(script(s, i)).toBeNull();
    const picked = questions(s)[i].options.indexOf(s.questions[i][1]);
    expect((await grade(user, s.slug, i, picked)).at(-1)).toMatchObject({ picked, right: picked });
  }
  const lines = script(s, JSON.parse((await progress(user))[0].answers).length)!;
  expect(lines.map((l) => l.text)).toEqual(s.lines.map(([, t]) => t));
  // Cụm lặp lại hai lần chỉ giải thích một lần.
  expect(lines.flatMap((l) => l.traps)).toHaveLength(s.traps.length);
  await redo(user, s.slug);
  expect(JSON.parse((await progress(user))[0].answers)).toEqual([]);
});
