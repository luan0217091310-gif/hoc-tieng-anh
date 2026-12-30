import { existsSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { practiceSets } from "../../content/nghe-noi/index.ts";
import { audioId } from "../../src/lib/audio-id.ts";
import { signUp } from "./chung.ts";

const set = practiceSets.find((s) => s.id === "a2-mua-sam")!;
const clip = (line: number) => `/audio/${audioId([[set.voice, set.lines[line][0]]])}.mp3`;

/** Micro giả phát một tệp tiếng có sẵn, để cả đường thu, giải mã và chấm chạy thật. */
async function speakInto(page: Page, url: string) {
  await page.evaluate((src) => { (window as unknown as Record<string, string>).__tieng = src; }, url);
}
const fakeInput = () => {
  navigator.mediaDevices.getUserMedia = async () => {
    const w = window as unknown as Record<string, string>;
    if (w.__chan) throw new DOMException("", "NotAllowedError");
    const context = new AudioContext();
    const out = context.createMediaStreamDestination();
    if (w.__tieng) {
      const source = context.createBufferSource();
      source.buffer = await context.decodeAudioData(await (await fetch(w.__tieng)).arrayBuffer());
      source.connect(out);
      source.start(context.currentTime + 0.3);
      source.onended = () => { w.__xong = "1"; setTimeout(() => void context.close(), 1500); };
    }
    return out.stream;
  };
};
async function recordWith(page: Page, url: string) {
  await speakInto(page, url);
  await page.evaluate(() => { delete (window as unknown as Record<string, string>).__xong; });
  await page.getByRole("button", { name: /Bắt đầu thu|Thu lại/ }).click();
  await page.waitForFunction(() => (window as unknown as Record<string, string>).__xong === "1");
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: "Nói xong" }).click();
}

test("chép chính tả: tô đúng chỗ sai, không lộ câu trước, vào lại đúng câu dở, xong có tổng kết", async ({ page }) => {
  await signUp(page);
  await page.goto("/nghe-noi?muc=A2");
  await page.getByRole("link", { name: `Chép chính tả: ${set.title}` }).click();
  const [first, ...rest] = set.lines;
  await expect(page.getByText("Câu 1/6")).toBeVisible();
  for (const [en] of set.lines) expect(await page.content()).not.toContain(en);
  await expect.poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.duration)).toBeGreaterThan(1);

  await page.getByLabel("Bạn nghe được").fill("I'm looking for warm jackets");
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Đúng 4 trên 6 từ")).toBeVisible();
  await expect(page.locator("del")).toContainText("jackets");
  await expect(page.locator("ins")).toContainText("jacket.");
  await expect(page.locator(".cho-trong")).toContainText("a");
  await expect(page.getByText(first[1])).toBeVisible();
  await page.getByRole("button", { name: "Chép lại" }).click();
  await page.getByLabel("Bạn nghe được").fill("i am looking for a warm jacket");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Đúng cả câu")).toBeVisible();

  await page.goto("/nghe-noi?muc=A2");
  await expect(page.getByText("Chép: đang ở câu 2")).toBeVisible();
  await page.getByRole("link", { name: `Chép chính tả: ${set.title}` }).click();
  for (const [i, [en]] of rest.entries()) {
    await expect(page.getByText(`Câu ${i + 2}/6`)).toBeVisible();
    if (i === 0) await page.getByRole("button", { name: "Xem câu đúng" }).click();
    else { await page.getByLabel("Bạn nghe được").fill(en); await page.getByRole("button", { name: "Kiểm tra" }).click(); }
    await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chép đúng trọn 5 trên 6 câu");
  await page.getByRole("button", { name: "Làm lại từ đầu" }).click();
  await expect(page.getByText("Câu 1/6")).toBeVisible();
});

test("nói theo: thu, nghe hai bản cạnh nhau, bỏ qua được, micro bị chặn thì nói rõ", async ({ page }) => {
  await page.addInitScript(fakeInput);
  await signUp(page);
  await page.goto(`/nghe-noi/${set.id}/noi`);
  await expect(page.getByText(set.lines[0][0])).toBeVisible();
  await page.evaluate(() => { (window as unknown as Record<string, string>).__chan = "1"; });
  await page.getByRole("button", { name: "Bắt đầu thu" }).click();
  await expect(page.getByText(/cho phép micro rồi thử lại/)).toBeVisible();
  await page.evaluate(() => { delete (window as unknown as Record<string, string>).__chan; });

  await recordWith(page, clip(0));
  await expect(page.getByRole("img", { name: /Sóng tiếng câu mẫu/ })).toBeVisible();
  await expect(page.getByRole("img", { name: /Sóng tiếng bản của bạn/ })).toBeVisible();
  await page.getByRole("button", { name: "Nghe bản của bạn" }).click();
  await expect(page.getByRole("button", { name: "Dừng", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByText("Câu 2/6")).toBeVisible();
  await page.getByRole("button", { name: "Bỏ qua câu này" }).click();
  await expect(page.getByText("Câu 3/6")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Câu 3/6")).toBeVisible();
});

test("chấm phát âm ngay trong trình duyệt: đúng câu thì điểm cao, khác câu thì không chấm, tiếng không gửi đi", async ({ page }) => {
  test.skip(!process.env.KHO_DIR || !existsSync(`${process.env.KHO_DIR}/giong/am-vi.onnx`), "máy này chưa cài bộ chấm giọng");
  test.setTimeout(240_000);
  const sent: { url: string; size: number }[] = [];
  page.on("request", (r) => { if (r.method() === "POST") sent.push({ url: r.url(), size: r.postDataBuffer()?.length ?? 0 }); });
  await page.addInitScript(fakeInput);
  await signUp(page);
  await page.goto(`/nghe-noi/${set.id}/noi`);
  expect(await page.evaluate(() => crossOriginIsolated)).toBe(true);
  await page.getByRole("button", { name: "Bật chấm phát âm" }).click();
  await expect(page.getByText("Chấm phát âm ngay trên máy bạn")).toBeHidden({ timeout: 120_000 });
  sent.length = 0;
  await recordWith(page, clip(0));
  await expect(page.getByText(/^Khoảng \d+ trên 100 điểm/)).toBeVisible({ timeout: 60_000 });
  expect(Number((await page.getByText(/^Khoảng \d+ trên 100 điểm/).innerText()).match(/\d+/)![0])).toBeGreaterThanOrEqual(85);
  await recordWith(page, clip(4));
  await expect(page.getByText("Máy chưa nhận ra câu này")).toBeVisible({ timeout: 60_000 });
  await recordWith(page, clip(0));
  await expect(page.getByText(/^Khoảng \d+ trên 100 điểm/)).toBeVisible({ timeout: 60_000 });
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByText("Câu 2/6")).toBeVisible();
  // Chỉ có một lần gửi, là con số và tên âm.
  expect(sent.map((s) => new URL(s.url).pathname)).toEqual(["/api/nghe-noi/noi"]);
  expect(sent[0].size).toBeLessThan(400);
});

test("các màn nghe nói không tràn ngang ở khổ 360", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await signUp(page);
  for (const path of ["/nghe-noi", "/nghe-noi?muc=B2", "/nghe-noi/b2-cong-viec/chep", "/nghe-noi/b2-cong-viec/noi"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});
