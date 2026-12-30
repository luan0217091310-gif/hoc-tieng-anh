import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { stories, narration } from "@content/truyen/index.ts";
import { CLIPS } from "@content/am-thanh.ts";
import { bookmark, progress, questions, remember, respond } from "@/app/(chinh)/truyen/store.ts";
import { lookup } from "@/lib/words.ts";
import { audioId } from "@/lib/audio-id.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();

test("tranh, lời kể song ngữ, tiếng từng đoạn và năm câu đọc hiểu", () => {
  expect(stories).toHaveLength(12);
  expect(new Set(stories.map(s => s.level))).toEqual(new Set(["A1","A2","B1","B2","C1"]));
  expect(new Set(stories.map(s => s.slug)).size).toBe(stories.length);
  for (const s of stories) {
    expect(s.questions).toHaveLength(5);
    expect(s.origin && s.en && s.vi).toBeTruthy();
    expect(s.vocab.length).toBeGreaterThanOrEqual(3);
    for (const [en, vi] of s.paras) {
      expect(vi).toBeTruthy();
      const clip = audioId(narration(en));
      expect(CLIPS).toContain(clip);
      expect(existsSync("public/audio/" + clip + ".mp3")).toBe(true);
      for (const word of en.match(/[a-z]+(?:['’-][a-z]+)*/gi) ?? []) expect(lookup(word), word).not.toBeNull();
    }
    const view = questions(s);
    for (const [i,[ask, answer, , , why]] of s.questions.entries()) {
      expect(view[i].ask).toBe(ask);
      expect(new Set(view[i].options).size).toBe(3);
      expect(view[i].options).toContain(answer);
      expect(JSON.stringify(view)).not.toContain(why);
    }
  }
});

test("tách người đọc, lưu đoạn độc lập với đánh dấu và chặn trả lời vượt câu", async () => {
  const a = await newUser(), b = await newUser();
  const story = stories[0];
  await remember(a, story.slug, 2);
  await bookmark(a, story.slug, true);
  expect(await progress(a)).toMatchObject([{ saved: 1, paragraph: 2 }]);
  await expect(remember(a, story.slug, -1)).rejects.toThrow();
  expect(await respond(a, story.slug, 3, 0)).toEqual([]);
  for (const [i,q] of questions(story).entries()) {
    const picked = q.options.indexOf(story.questions[i][1]);
    const results = await respond(a, story.slug, i, picked);
    expect(results).toHaveLength(i + 1);
    expect(results[i]).toEqual({ picked, right: picked, why: story.questions[i][4] });
  }
  await bookmark(a, story.slug, false);
  expect(await progress(a)).toMatchObject([{ saved: 0, paragraph: 2 }]);
  expect(await progress(b)).toEqual([]);
});
