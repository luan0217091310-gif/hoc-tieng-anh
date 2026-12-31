import { afterEach, describe, expect, it } from "vitest";
import { khoFile, voiceKit } from "@/lib/kho.ts";
import { posterUrl, videoUrl } from "@/lib/video-store.ts";

const before = { dir: process.env.KHO_DIR, url: process.env.KHO_URL };
const put = (key: "KHO_DIR" | "KHO_URL", value?: string) => { if (value === undefined) delete process.env[key]; else process.env[key] = value; };
afterEach(() => { put("KHO_DIR", before.dir); put("KHO_URL", before.url); });

describe("kho tệp nặng", () => {
  it("không đặt gì thì lấy từ thư mục kho/ của repo, mô hình cắt mảnh vẫn tính là một tệp", () => {
    put("KHO_DIR"); put("KHO_URL");
    const model = khoFile("giong", "am-vi.onnx")!;
    expect(model.parts.length).toBeGreaterThan(1);
    expect(voiceKit()).toMatchObject({ from: "/api/giong/", bytes: model.size });
    expect(videoUrl("anna-01-chao-mung")).toBe("/api/video/anna-01-chao-mung");
    expect(videoUrl("khong-co")).toBeNull();
  });

  it("có KHO_URL thì lấy từ kho trên mạng, cỡ mô hình ghi sẵn khớp với tệp trong repo", () => {
    put("KHO_DIR"); put("KHO_URL", "https://kho.example/");
    expect(videoUrl("anna-01-chao-mung")).toBe("https://kho.example/video/anna-01-chao-mung.webm");
    expect(posterUrl("anna-01-chao-mung")).toBe("https://kho.example/video/anna-01-chao-mung.webp");
    expect(voiceKit()).toMatchObject({ from: "https://kho.example/giong/", bytes: khoFile("giong", "am-vi.onnx")!.size });
  });
});
