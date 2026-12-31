import { expect, test } from "@playwright/test";
import type { Item } from "../../content/types.ts";
import { whyNot } from "../../content/vi-sao/index.ts";
import { answer, answered, openLesson, overflow, signUp } from "./chung.ts";

test("chọn sai thì thấy vì sao câu mình chọn sai, xem được cả các câu còn lại; trước đó trang không có sẵn lời giải", async ({ page }) => {
  await signUp(page);
  const lesson = await openLesson(page, "tu-b1-1"), items = lesson.items as Extract<Item, { kind: "choice" }>[];
  const [mine, ...others] = whyNot["tu-b1-1-1"];
  await expect(page.getByRole("radio", { name: items[0].options[1], exact: true })).toBeVisible();
  for (const reason of [mine, ...others]) expect(await page.content()).not.toContain(reason);

  await page.getByRole("radio", { name: items[0].options[1], exact: true }).check();
  await Promise.all([answered(page), page.getByRole("button", { name: "Kiểm tra" }).click()]);
  await expect(page.getByText(`Bạn chọn “${items[0].options[1]}”.`)).toBeVisible();
  await expect(page.getByText(mine)).toBeVisible();
  await expect(page.getByText(others[0])).toBeHidden();
  await page.getByText("Vì sao câu còn lại cũng sai").click();
  for (const reason of others) await expect(page.getByText(reason, { exact: true })).toBeVisible();
  expect(await overflow(page)).toBe(0);
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();

  // Đúng rồi vẫn xem được, phòng khi đoán trúng.
  await answer(page, items[1]);
  await Promise.all([answered(page), page.getByRole("button", { name: "Kiểm tra" }).click()]);
  await page.getByText("Vì sao các câu kia sai").click();
  for (const reason of whyNot["tu-b1-1-2"]) await expect(page.getByText(reason, { exact: true })).toBeVisible();
});
