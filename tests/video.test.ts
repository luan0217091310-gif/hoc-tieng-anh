import { existsSync } from "node:fs";
import { describe, expect, it, test } from "vitest";
import { findVideo, VIDEOS } from "@content/video.ts";
import { findCueAt, VIDEO_GROUPS } from "@content/video/kieu.ts";
import { hasVideoFile, parseByteRange, videoProgress } from "@/lib/video-store.ts";
import { newUser, useTempDb } from "./may-thu.ts";

useTempDb();

describe("kho video phụ đề VOA", () => {
  it("mỗi video một mã, nhóm nào cũng có video", () => {
    expect(new Set(VIDEOS.map((v) => v.slug)).size).toBe(VIDEOS.length);
    expect(new Set(VIDEOS.map((v) => v.voaId)).size).toBe(VIDEOS.length);
    expect(new Set(VIDEOS.map((v) => v.title)).size).toBe(VIDEOS.length);
    for (const g of VIDEO_GROUPS) expect(VIDEOS.some((v) => v.group === g.id), g.name).toBe(true);
  });

  it.each(VIDEOS.map((v) => [v.slug, v] as const))("%s: phụ đề trọn câu, mốc giờ tăng dần, đủ cụm từ và câu hỏi", (slug, v) => {
    expect(findVideo(slug)).toBe(v);
    expect(v.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(v.cues.length).toBeGreaterThanOrEqual(10);
    v.cues.forEach((c, i) => {
      expect(c.end, c.en).toBeGreaterThan(c.start + 0.2);
      if (i) expect(c.start, c.en).toBeGreaterThanOrEqual(v.cues[i - 1].end - 0.01);
      expect(c.en, "phụ đề cắt giữa câu").toMatch(/[.!?:,…”]$/);
      expect(c.vi.trim(), c.en).toBeTruthy();
    });
    expect(v.cues.at(-1)!.end).toBeLessThanOrEqual(v.durationSec + 1);

    expect(v.phrases.length).toBeGreaterThanOrEqual(3);
    for (const p of v.phrases) expect(p.every((x) => x.trim()), p[0]).toBe(true);

    expect(v.questions).toHaveLength(3);
    const said = v.cues.map((c) => c.en).join(" ").toLowerCase().replaceAll(/[“”‘’'",.!?:]/g, "");
    for (const [ask, right, second, third, why] of v.questions) {
      expect(new Set([right, second, third]).size, ask).toBe(3);
      expect(why, ask).toBeTruthy();
      // Lời giải thích trích câu nào thì câu đó phải có thật trong video.
      for (const [, quote] of why.matchAll(/“([^”]+)”/g)) {
        const words = quote.toLowerCase().replaceAll(/[‘’'",.!?:–]/g, "").replaceAll(/\s+/g, " ").trim();
        if (words.split(" ").length >= 4) for (const part of words.split("…")) expect(said, `${ask} → ${quote}`).toContain(part.trim());
      }
    }
    if (process.env.KHO_DIR && existsSync(`${process.env.KHO_DIR}/video`)) expect(hasVideoFile(slug), slug).toBe(true);
  });

  it("tìm đúng câu phụ đề theo thời gian phát", () => {
    const cues = [{ start: 1, end: 2, en: "A.", vi: "a" }, { start: 2, end: 3, en: "B.", vi: "b" }, { start: 4, end: 5, en: "C.", vi: "c" }];
    expect(findCueAt(cues, 0)).toBe(-1);
    expect(findCueAt(cues, 1.1)).toBe(0);
    // Đúng lúc câu trước hết, câu sau bắt đầu thì tính là câu sau.
    expect(findCueAt(cues, 2)).toBe(1);
    expect(findCueAt(cues, 3.5)).toBe(-1);
    expect(findCueAt(cues, 5)).toBe(2);
    expect(findCueAt(cues, 9999)).toBe(-1);
  });

  it("đọc đúng header Range để tua video mượt (HTTP 206)", () => {
    expect(parseByteRange(null, 1000)).toBeNull();
    expect(parseByteRange("bytes=0-99", 1000)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange("bytes=500-", 1000)).toEqual({ start: 500, end: 999 });
    expect(parseByteRange("bytes=-200", 1000)).toEqual({ start: 800, end: 999 });
    expect(parseByteRange("bytes=0-99999", 1000)).toEqual({ start: 0, end: 999 });
    expect(parseByteRange("bytes=1000-1200", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=500-200", 1000)).toBe("invalid");
    expect(parseByteRange("items=0-5", 1000)).toBe("invalid");
  });
});

test("nhớ chỗ đang xem và chấm câu hỏi riêng theo tài khoản, đáp án không lộ trước khi trả lời", async () => {
  const a = await newUser(), b = await newUser(), v = VIDEOS[0];
  expect(await videoProgress.remember(a, v.slug, -1)).toBe(false);
  expect(await videoProgress.remember(a, v.slug, v.durationSec + 60)).toBe(false);
  expect(await videoProgress.remember(a, "khong-co", 3)).toBe(false);
  expect(await videoProgress.remember(a, v.slug, 42.5)).toBe(true);

  const view = videoProgress.questions(v.slug);
  expect(JSON.stringify(view)).not.toContain(v.questions[0][4]);
  expect(await videoProgress.grade(a, v.slug, 1, 0)).toEqual([]);
  await expect(videoProgress.grade(a, v.slug, 0, 3)).rejects.toThrow();
  for (const [i, q] of v.questions.entries()) {
    const picked = view[i].options.indexOf(q[1]);
    expect((await videoProgress.grade(a, v.slug, i, picked))[i]).toEqual({ picked, right: picked, why: q[4] });
  }
  expect(await videoProgress.progress(a)).toMatchObject([{ slug: v.slug, seconds: 42.5 }]);
  expect(await videoProgress.progress(b)).toEqual([]);
  await videoProgress.redo(a, v.slug);
  expect((await videoProgress.progress(a))[0]).toMatchObject({ seconds: 42.5, answers: "[]" });
});
