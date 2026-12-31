import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { questions } from "@content/phan-xa.ts";
import { topics } from "@content/noi-ba-lan.ts";
import { CLIPS } from "@content/am-thanh.ts";
import { audioId } from "@/lib/audio-id.ts";
import { fresh, measureSpeech, perMinute, QUICK_LEVELS, REPEAT_TIMES, roundKey } from "@/lib/fluency.ts";
import { search } from "@/lib/tim.ts";

test("mỗi trình độ 20 câu độc lập, đủ tệp nghe, hai cách đáp và lời gợi ý", () => {
  expect(new Set(questions.map((q) => q.id)).size).toBe(60);
  expect(new Set(questions.map((q) => q.prompt[1])).size).toBe(60);
  for (const q of questions) {
    const id = audioId([q.prompt]);
    expect(CLIPS).toContain(id);
    expect(existsSync(`public/audio/${id}.mp3`)).toBe(true);
    expect(q.examples[0]).not.toEqual(q.examples[1]);
    expect(q.examples.every((s) => s.trim().length > 4)).toBe(true);
    expect(q.more.length).toBeGreaterThan(15);
  }
  for (const level of QUICK_LEVELS) {
    const ids = questions.filter((q) => q.level === level).map((q) => q.id);
    expect(ids).toHaveLength(20);
    const { order } = fresh(ids);
    expect(new Set(order).size).toBe(8);
    expect(order.every((id) => ids.includes(id))).toBe(true);
  }
  expect(search("phan xa", [])[0].href).toBe("/noi-troi-chay");
  expect(roundKey("a", "A2")).not.toBe(roundKey("b", "A2"));
});

test("15 đề có dàn ý, ba lần cùng đề với mốc 2 phút, 1 phút rưỡi, 1 phút", () => {
  expect(new Set(topics.map((t) => t.id)).size).toBe(15);
  for (const topic of topics) {
    expect(topic.outline.every((s) => s.trim().length > 8)).toBe(true);
    expect(fresh([topic.id]).order).toEqual(Array(3).fill(topic.id));
  }
  expect(REPEAT_TIMES).toEqual([120, 90, 60]);
});

test("khoảng ngừng từ một giây chỉ tính giữa hai đoạn có tiếng", () => {
  const pcm = new Float32Array(16000 * 8);
  pcm.fill(0.4, 16000, 24000);
  pcm.fill(0.45, 40000, 48000); // đúng 1 giây
  pcm.fill(0.4, 63680, 68000); // 980 ms
  pcm.fill(0.6, 96000, 104000);
  const stats = measureSpeech(pcm);
  expect(stats.pauses).toBe(2);
  expect(stats.words).toBe(4);
  expect(measureSpeech(new Float32Array(16000))).toEqual({ pauses: 0, words: 0 });
  expect(perMinute(150, 90)).toBe(100);
});
