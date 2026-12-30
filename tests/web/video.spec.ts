import { expect, test } from "@playwright/test";
import { findVideo } from "../../content/video.ts";
import { signUp } from "./chung.ts";

const video = findVideo("poison-the-well")!;

test("học qua video phụ đề Anh–Việt: lọc chủ đề và trình độ, bật tắt từng dòng phụ đề, tự dừng, lặp câu và chạm tra từ", async ({ page }) => {
  await signUp(page);
  await page.goto("/video");
  await expect(page.getByRole("heading", { level: 1, name: "Học qua video phụ đề Anh–Việt" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Phim Anna ở Washington" })).toBeVisible();

  // Lọc theo chủ đề rồi theo trình độ, hai bộ lọc cùng giữ
  await page.getByRole("link", { name: "Thành ngữ trong một phút", exact: true }).click();
  await expect(page).toHaveURL(/nhom=thanh-ngu/);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Thành ngữ trong một phút"]);
  await page.getByRole("link", { name: video.level, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`nhom=thanh-ngu&muc=${video.level}`));

  await page.getByRole("link", { name: new RegExp(video.title) }).click();
  await page.waitForURL("**/video/poison-the-well");
  await expect(page.getByRole("heading", { level: 1, name: video.title })).toBeVisible();
  await expect(page.getByText(/Public Domain/)).toBeVisible();

  // Tắt rồi bật phụ đề tiếng Việt và tiếng Anh, từng dòng một
  for (const name of [/Phụ đề Việt:/, /Phụ đề Anh:/]) {
    const toggle = page.getByRole("button", { name });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  }

  const autoPause = page.getByRole("button", { name: /Tự dừng sau mỗi câu:/ });
  await autoPause.click();
  await expect(autoPause).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Câu sau" }).click();
  await expect(page.getByText(new RegExp(`^Câu 2/${video.cues.length}`))).toBeVisible();

  await page.getByRole("button", { name: "0,75×" }).click();
  await expect(page.getByRole("button", { name: "0,75×" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Lặp lại câu này" }).click();

  // Chạm vào một từ tiếng Anh trong phụ đề để tra nghĩa
  await page.locator(".tra-tu", { hasText: /^terrible$/i }).first().click();
  await expect(page.getByRole("dialog", { name: "Nghĩa của từ" })).toBeVisible();
  await expect(page.getByRole("dialog").getByText("terrible")).toBeVisible();
});

test("xem dở rồi mở lại vẫn ở đúng câu; đáp án không có sẵn trong trang trước khi trả lời", async ({ page }) => {
  await signUp(page);
  await page.goto("/video/poison-the-well");
  const [, , , , why] = video.questions[0];
  expect(await page.content()).not.toContain(why.slice(0, 40));

  const next = page.getByRole("button", { name: "Câu sau" });
  const saved = () => page.waitForResponse((r) => r.url().endsWith("/vi-tri") && r.status() === 204);
  await Promise.all([saved(), next.click()]);
  await expect(page.getByText(new RegExp(`^Câu 2/${video.cues.length}`))).toBeVisible();
  await Promise.all([saved(), next.click()]);
  await expect(page.getByText(new RegExp(`^Câu 3/${video.cues.length}`))).toBeVisible();

  await page.reload();
  await expect(page.getByText(new RegExp(`^Câu 3/${video.cues.length}`))).toBeVisible();

  // Trả lời một câu mới thấy lời giải thích; mở lại thì sang câu kế
  await page.getByRole("radio", { name: video.questions[0][1], exact: true }).check();
  await page.getByRole("button", { name: "Kiểm tra", exact: true }).click();
  await expect(page.getByText(why)).toBeVisible();
  await page.reload();
  await expect(page.getByText(`Câu 2 trên ${video.questions.length}`)).toBeVisible();

  await page.goto("/video?nhom=thanh-ngu");
  await expect(page.getByRole("link", { name: new RegExp(`${video.title}.*Xem tiếp từ`) })).toBeVisible();
});
