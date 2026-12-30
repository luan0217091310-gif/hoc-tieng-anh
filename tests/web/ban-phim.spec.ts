import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

test("đi hết các màn chính chỉ bằng Tab và kiểm tra landmark cho trình đọc màn hình", async ({ page }) => {
  await signUp(page);

  for (const route of ["/hom-nay", "/tu-chon", "/toeic", "/tien-bo", "/on-lai", "/tai-khoan"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Đi qua ít nhất 8 điểm dừng bằng Tab mà không bị kẹt ở cùng một phần tử.
    const visited = new Set<string>();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      const tag = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "BODY";
        return `${el.tagName}:${el.getAttribute("href") ?? el.textContent?.trim().slice(0, 30) ?? ""}`;
      });
      expect(tag).not.toBe("BODY");
      visited.add(tag);
    }
    expect(visited.size).toBeGreaterThanOrEqual(4);
  }
});

test("làm bài và tra từ bằng bàn phím, Escape đóng hộp thoại", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-chon?kynang=doc&muc=A2");
  await page.getByRole("button", { name: /^Học:/ }).first().click();
  await page.getByRole("button", { name: "Làm câu đầu tiên" }).click();

  // Mở bảng tra từ bằng bàn phím rồi đóng bằng Escape.
  const lookupBtn = page.getByRole("button", { name: "Tra từ" });
  await lookupBtn.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Nghĩa của từ" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  // Chọn đáp án bằng phím mũi tên/Space trong radiogroup rồi nộp bằng Enter.
  const firstRadio = page.getByRole("radio").first();
  await firstRadio.focus();
  await page.keyboard.press("Space");
  await expect(firstRadio).toBeChecked();
  const submit = page.getByRole("button", { name: /^(Trả lời|Kiểm tra)$/ });
  await expect(submit).toBeEnabled();
  await submit.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /^(Câu tiếp theo|Xem kết quả)$/ })).toBeVisible();
});
