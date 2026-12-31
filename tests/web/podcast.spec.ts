import { expect, test } from "@playwright/test";
import { episodes } from "../../content/podcast/index.ts";
import { signUp } from "./chung.ts";

test("lọc tập, nghe, tua, mở lời thoại, tra từ, nghe tiếp và làm bài", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page);
  await page.goto("/podcast");
  await page.getByRole("combobox", { name: "Trình độ" }).selectOption("A1");
  await page.getByRole("combobox", { name: "Chủ đề" }).selectOption("Đi lại");
  await page.getByRole("button", { name: "Lọc tập" }).click();
  await page.getByRole("link", { name: /The Bag on the Bus/ }).click();
  const e = episodes[0], audio = page.locator("audio");
  await expect(audio).toHaveCount(1);
  const html = await page.content();
  expect(html).not.toContain(e.script[0][1]);
  expect(html).not.toContain(e.questions[0][4]);
  const btn = (name: string) => page.getByRole("button", { name, exact: true });
  await btn("Nghe").click();
  const time = () => audio.evaluate((el: HTMLAudioElement) => el.currentTime);
  await expect.poll(time, { timeout: 20_000 }).toBeGreaterThan(0);
  await btn("Dừng").click();
  const stopped = await time();
  await btn("Tiến 5 giây").click();
  await expect.poll(time).toBeCloseTo(stopped + 5, 0);
  await btn("Lùi 5 giây").click();
  await expect.poll(time).toBeCloseTo(stopped, 0);
  await page.getByLabel("Tốc độ phát").selectOption("1.25");
  expect(await audio.evaluate((el: HTMLAudioElement) => el.playbackRate)).toBe(1.25);
  await btn("Xem lời thoại").click();
  const lines = page.locator("article ol li");
  await lines.first().getByText("bus", { exact: true }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  const saved = page.waitForResponse(r => r.url().endsWith("/vi-tri") && r.status() === 204 && Number(r.request().postData()) > 25);
  await lines.nth(3).getByRole("button").click();
  await expect(lines.nth(3)).toHaveAttribute("aria-current", "step");
  await saved;
  const at = await time();
  await page.reload();
  await expect.poll(time, { timeout: 20_000 }).toBeCloseTo(at, 0);
  await expect(lines).toHaveCount(0);
  for (const [i, [, right,,, why]] of e.questions.entries()) {
    await page.getByRole("radio", { name: right, exact: true }).check();
    await btn("Kiểm tra").click();
    await expect(page.getByText(why)).toBeVisible();
    await btn(i === 4 ? "Xem kết quả" : "Câu tiếp theo").click();
  }
  await expect(page.getByText("Bạn trả lời đúng 5 trên 5 câu.")).toBeVisible();

  // Rời trang thì podcast vẫn phát, có thanh nhỏ để dừng và quay lại; đóng thanh thì hết hẳn.
  await btn("Nghe").click();
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(false);
  await page.getByRole("link", { name: "Tất cả podcast" }).click();
  await page.waitForURL("**/podcast");
  const bar = page.getByRole("region", { name: "Podcast đang nghe" });
  await expect(bar.getByText(e.title)).toBeVisible();
  expect(await audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(false);
  await bar.getByRole("button", { name: "Dừng podcast" }).click();
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true);
  await bar.getByRole("button", { name: "Cất podcast" }).click();
  await expect(audio).toHaveCount(0);
});
