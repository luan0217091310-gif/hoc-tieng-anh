import { describe, expect, it } from "vitest";
import { findCueAt, findVideo, VIDEOS } from "@content/video.ts";
import { parseByteRange } from "@/lib/video-store.ts";

describe("kho video phụ đề VOA", () => {
  it("đủ thông tin nguồn, giấy phép phạm vi công cộng và mốc phụ đề tăng dần hợp lệ", () => {
    expect(VIDEOS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(VIDEOS.map((v) => v.slug)).size).toBe(VIDEOS.length);

    for (const v of VIDEOS) {
      expect(findVideo(v.slug)?.voaId).toBe(v.voaId);
      expect(v.source).toContain("VOA");
      expect(v.license).toContain("Public Domain");
      expect(v.cues.length).toBeGreaterThanOrEqual(5);

      let prevStart = -1;
      for (const c of v.cues) {
        expect(c.start, `${v.slug}`).toBeGreaterThanOrEqual(0);
        expect(c.end, `${v.slug}`).toBeGreaterThan(c.start);
        expect(c.start, `${v.slug}`).toBeGreaterThanOrEqual(prevStart);
        expect(c.en.trim().length, `${v.slug}`).toBeGreaterThan(0);
        expect(c.vi.trim().length, `${v.slug}`).toBeGreaterThan(0);
        prevStart = c.start;
      }
    }
  });

  it("tìm đúng câu phụ đề theo thời gian phát", () => {
    const cues = VIDEOS[0].cues;
    expect(findCueAt(cues, 0)).toBe(-1);
    expect(findCueAt(cues, cues[0].start + 0.1)).toBe(0);
    // Mốc giao nhau chính xác (cues[0].end === cues[1].start) phải thuộc về câu sau.
    expect(findCueAt(cues, cues[1].start)).toBe(1);
    expect(findCueAt(cues, cues[2].start + 0.5)).toBe(2);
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
