import { expect, test } from "@playwright/test";
import type { Item } from "../../content/types.ts";
import { DRILL_SIZE } from "../../src/lib/chon-cau.ts";
import { typeOf } from "../../src/lib/loai-loi.ts";
import { answer, answered, openLesson, overflow, signUp } from "./chung.ts";

test("sổ lỗi: câu sai tự vào đúng loại, bấm là luyện loại đó, ra vào lại vẫn đúng lượt đang dở", async ({ page }) => {
  await signUp(page);
  await page.goto("/so-loi");
  await expect(page.getByText("Chưa có lỗi nào")).toBeVisible();

  const lesson = await openLesson(page, "tu-b1-1"), items = lesson.items as Extract<Item, { kind: "choice" }>[];
  // Hai câu đầu làm sai, nên cuối bài hai câu đó hỏi lại.
  for (const [i, item] of [...items, ...items.slice(0, 2)].entries()) {
    if (i < 2) await page.getByRole("radio", { name: item.options[1], exact: true }).check();
    else await answer(page, item);
    await Promise.all([answered(page), page.getByRole("button", { name: "Kiểm tra" }).click()]);
    await page.getByRole("button", { name: /Câu tiếp theo|Xem kết quả/ }).click();
  }
  await expect(page.getByRole("heading", { level: 2, name: "Câu cần xem lại" })).toBeVisible();

  const type = typeOf("tu", items[0].point);
  await page.goto("/on-lai");
  await page.getByRole("link", { name: /sổ lỗi/i }).first().click();
  await page.waitForURL("**/so-loi");
  await expect(page.getByRole("heading", { level: 2, name: type.name })).toBeVisible();
  await expect(page.getByText(`Sai 2 trên ${items.length} câu`)).toBeVisible();
  await expect(page.getByText(type.why)).toBeVisible();
  await expect(page.getByText(items[0].explain)).toBeVisible();
  expect(await overflow(page)).toBe(0);

  await page.getByRole("button", { name: `Luyện ${DRILL_SIZE} câu loại này` }).click();
  await page.waitForURL("**/hoc/**");
  const drill = page.url();
  await expect(page.getByText(`Câu 1/${DRILL_SIZE}`)).toBeVisible();
  await page.goto("/hom-nay");
  await page.goto("/so-loi");
  await page.getByRole("button", { name: `Luyện ${DRILL_SIZE} câu loại này` }).click();
  await page.waitForURL("**/hoc/**");
  expect(page.url()).toBe(drill);
});
