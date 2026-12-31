import { expect, test } from "@playwright/test";
import { scenes } from "../../content/ngoai-doi.ts";
import { overflow, signUp } from "./chung.ts";

const scene = scenes.find((s) => s.slug === "doi-cua")!;

test("nghe như ngoài đời: mở ra không ồn, kéo ồn rồi tắt được, trả lời xong mới thấy lời thoại, vào lại đúng câu đang dở", async ({ page }) => {
  await signUp(page);
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Nghe như ngoài đời/ }).click();
  await expect(page).toHaveURL(/\/ngoai-doi$/);
  await page.getByRole("link", { name: new RegExp(scene.title) }).click();
  await expect(page.getByRole("heading", { name: scene.title })).toBeVisible();
  expect(await overflow(page)).toBeLessThanOrEqual(0);

  const noise = page.getByRole("slider", { name: /Tiếng ồn/ });
  await expect(noise).toHaveValue("0");
  await expect(page.getByRole("button", { name: "Đang không ồn" })).toBeDisabled();
  await page.getByRole("button", { name: "Nghe", exact: true }).click();
  await expect.poll(() => page.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.3);
  await noise.fill("3");
  await expect(noise).toHaveAttribute("aria-valuetext", "Ồn");
  await page.getByRole("slider", { name: /Tốc độ/ }).fill("0");
  expect(await page.locator("audio").evaluate((a: HTMLAudioElement) => a.playbackRate)).toBeCloseTo(0.7);
  await page.getByRole("button", { name: "Tắt tiếng ồn" }).click();
  await expect(noise).toHaveValue("0");
  await page.getByRole("button", { name: "Dừng" }).click();
  await expect(page.getByRole("button", { name: "Nghe", exact: true })).toBeVisible();

  // Trước khi trả lời, trang không có lời thoại và lời giải thích.
  const html = await page.content();
  for (const secret of [scene.lines[1][1], scene.questions[0][4], scene.traps[0][2]]) expect(html).not.toContain(secret);

  for (const [i, q] of scene.questions.entries()) {
    await expect(page.getByText(`Câu ${i + 1} trên 3`)).toBeVisible();
    await page.getByRole("radio", { name: q[1], exact: true }).check();
    await page.getByRole("button", { name: "Kiểm tra" }).click();
    await expect(page.getByText(q[4])).toBeVisible();
    if (i === 0) {
      await page.reload();
      await expect(page.getByText("Câu 2 trên 3")).toBeVisible();
      await expect(noise).toHaveValue("0");
    } else await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(page.getByRole("heading", { name: "Lời thoại" })).toBeVisible();
  await expect(page.locator("mark").first()).toContainText("gate fifteen");
  await expect(page.getByText(scene.traps[0][2])).toBeVisible();
  await page.getByRole("button", { name: /Nghe lại ở mức/ }).click();
  await expect(noise).toHaveValue("2");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  await page.goto("/ngoai-doi");
  await expect(page.getByRole("link", { name: new RegExp(scene.title) })).toContainText("đúng 3 trên 3");
});
