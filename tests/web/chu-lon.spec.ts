import { expect, test } from "@playwright/test";
import { signUp } from "./chung.ts";

/** Người mắt kém hay đặt chữ to gấp đôi. Thanh trên và thanh dưới vẫn phải nằm gọn trong màn 360 px, không nút nào đè nút nào. */
test("chữ to gấp đôi ở khổ 360: hai thanh điều hướng vẫn nằm trong màn và không đè nhau", async ({ page }) => {
  await signUp(page);
  await page.setViewportSize({ width: 360, height: 740 });
  for (const theme of ["sang", "toi"]) for (const size of ["100%", "200%"]) {
    await page.goto("/luyen-tap");
    await page.evaluate((t) => localStorage.setItem("nen", t), theme);
    await page.reload();
    await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
    const found = await page.evaluate(() => {
      const wide = document.documentElement.clientWidth, bars = [document.querySelector("header")!, ...document.querySelectorAll('nav[aria-label="Các mục chính"]')].filter((b) => b.getClientRects().length);
      const bad: string[] = [];
      for (const bar of bars) {
        const items = [...bar.querySelectorAll("a, button")].filter((i) => i.getClientRects().length && !i.closest("dialog"));
        const boxes = items.map((i) => { const r = document.createRange(); r.selectNodeContents(i); const a = i.getBoundingClientRect(), b = r.getBoundingClientRect(); return { name: i.textContent || i.getAttribute("aria-label"), left: Math.min(a.left, b.left), right: Math.max(a.right, b.right), high: a.height }; });
        for (const [n, b] of boxes.entries()) {
          if (b.left < -0.5 || b.right > wide + 0.5) bad.push(`${b.name} ra khỏi màn: ${b.left} tới ${b.right}`);
          if (n && b.left < boxes[n - 1].right - 0.5) bad.push(`${b.name} đè lên ${boxes[n - 1].name}`);
          if (b.high < 43.5) bad.push(`${b.name} chỉ cao ${b.high}`);
        }
      }
      return { bars: bars.length, bad };
    });
    expect(found, `${theme} ${size}`).toEqual({ bars: 2, bad: [] });
  }
});
