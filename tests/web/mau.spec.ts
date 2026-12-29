import { expect, test, type Page } from "@playwright/test";

async function checkLayout(page: Page) {
  for (const width of [360, 380, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => document.fonts.ready);
    const buttons = await page.getByRole("group", { name: /Chọn từ/ }).getByRole("button").evaluateAll(els =>
      els.map(el => ({ top: el.getBoundingClientRect().top, height: el.clientHeight, fits: el.scrollWidth <= el.clientWidth })));
    expect(buttons).toHaveLength(3);
    expect.soft(new Set(buttons.map(b => b.top)).size, "ba nút cùng hàng ở " + width).toBe(1);
    expect.soft(buttons.every(b => b.fits && b.height >= 44), "đủ chỗ bấm ở " + width).toBe(true);
    const lines = await page.getByText("every day.", { exact: true }).evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getClientRects().length;
    });
    expect.soft(lines, "every day ở " + width).toBe(1);
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "vừa màn " + width).toBe(true);
  }
}

for (const sample of ["A", "B", "C"]) {
  test(`mẫu ${sample} giữ cả cụm every day và ba nút cùng hàng trước và sau khi điền`, async ({ page }) => {
    await page.goto("/mau");
    await page.getByRole("link", { name: "Thử mẫu " + sample }).click();
    await expect(page.getByRole("group", { name: /Chọn từ/ })).toBeVisible();
    expect(await page.content()).not.toContain("Thói quen hiện tại dùng thì hiện tại đơn");
    await checkLayout(page);
    const result = page.getByRole("status");
    for (const word of ["learning", "learned", "learn"]) {
      const button = page.getByRole("button", { name: word, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".cho-trong")).toHaveText(word);
      await expect(result).toContainText(word === "learn" ? "Đúng." : "Chưa đúng.");
      if (word === "learning") await checkLayout(page);
    }
    await page.getByText("Xem ví dụ", { exact: true }).first().click();
    await expect(page.getByText("I walk to school every day.")).toBeVisible();
    await page.getByRole("link", { name: "Tạo tài khoản để bắt đầu" }).click();
    await expect(page.getByRole("heading", { name: "Tạo tài khoản" })).toBeVisible();
  });
}
