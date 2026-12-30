import { readFileSync } from "node:fs";
import { test, expect } from "vitest";
import { episodes } from "@content/podcast/index.ts";
import { levels, shows, showIndex } from "@content/podcast/types.ts";
import { CLIPS } from "@content/am-thanh.ts";
import { audioId } from "@/lib/audio-id.ts";
import { lookup } from "@/lib/words.ts";
import { grade, progress, questions, remember, timing } from "@/app/(chinh)/podcast/store.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();

test("12 tập, ba chương trình, mỗi tập 2–4 phút và mốc theo từng lượt thoại", () => {
  expect(episodes).toHaveLength(12);
  expect(new Set(episodes.map(e => e.slug)).size).toBe(12);
  expect(new Set(episodes.map(e => shows[showIndex(e.level)]))).toEqual(new Set(shows));
  expect(new Set(episodes.map(e => e.level))).toEqual(new Set(levels));
  for (const e of episodes) {
    const id = audioId(e.script);
    expect(CLIPS).toContain(id);
    const times = timing(e);
    expect(times).toHaveLength(e.script.length + 1);
    expect(times[0]).toBe(0);
    expect(times.at(-1), e.slug).toBeGreaterThanOrEqual(120);
    expect(times.at(-1), e.slug).toBeLessThanOrEqual(240);
    const bytes = readFileSync("public/audio/" + id + ".mp3").length;
    expect(Math.abs(bytes / 6000 - times.at(-1)!)).toBeLessThan(1);
    expect(new Set(e.script.map(([voice]) => voice)).size).toBe(2);
    e.script.forEach(([voice, text], i) => {
      expect(times[i + 1]).toBeGreaterThan(times[i]);
      expect(voice.endsWith("W")).toBe(i % 2 === 0);
      expect(text.trim()).toBeTruthy();
      for (const w of text.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) ?? []) expect(lookup(w), w).not.toBeNull();
    });
    expect(e.questions).toHaveLength(5);
    expect(e.vocab.length).toBeGreaterThanOrEqual(3);
    const view = questions(e);
    e.questions.forEach(([, correct,,,why], i) => {
      expect(view[i].options).toContain(correct);
      expect(new Set(view[i].options).size).toBe(3);
      expect(JSON.stringify(view)).not.toContain(why);
    });
  }
});

test("nhớ vị trí và chấm từng câu riêng theo tài khoản", async () => {
  const a = await newUser(), b = await newUser(), e = episodes[0];
  expect(await remember(a, e.slug, -5)).toBe(false);
  expect(await remember(a, e.slug, 999)).toBe(false);
  expect(await remember(a, e.slug, 12.75)).toBe(true);
  expect(await grade(a, e.slug, 2, 1)).toEqual([]);
  for (const [i, q] of questions(e).entries()) {
    const picked = q.options.indexOf(e.questions[i][1]);
    const result = await grade(a, e.slug, i, picked);
    expect(result).toHaveLength(i + 1);
    expect(result[i]).toEqual({ picked, right: picked, why: e.questions[i][4] });
  }
  expect(await progress(a)).toMatchObject([{ seconds: 12.75 }]);
  expect(await progress(b)).toEqual([]);
});
