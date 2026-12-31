import { expect, test } from "@playwright/test";
import { stepLessons } from "@content/viet-tung-buoc.ts";
import { overflow, signUp } from "./chung.ts";

const lesson = stepLessons[0];

test("viết từng bước: mỗi bước dùng lại câu trước, thoát giữa chừng vẫn còn chữ, bài mẫu chỉ mở sau khi nộp", async ({ page }) => {
  await signUp(page);
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Viết từng bước/ }).click();
  await page.waitForURL("**/viet-tung-buoc");
  expect(await overflow(page)).toBe(0);
  await page.getByRole("link", { name: "Bắt đầu viết" }).click();
  await page.waitForURL(`**/viet-tung-buoc/${lesson.id}`);

  // Bước 1: bấm gợi ý hai câu, tự gõ câu thứ ba rồi rời trang ngay, không chờ lưu.
  await page.getByRole("button", { name: "half past six" }).click();
  await page.getByRole("button", { name: "catch the bus" }).click();
  await page.getByRole("textbox", { name: "Ăn sáng xong bạn làm gì?" }).fill("walk my dog");
  await page.getByRole("link", { name: "Dừng" }).click();
  await page.waitForURL("**/viet-tung-buoc");
  await page.goBack();
  await expect(page.getByRole("textbox", { name: "Ăn sáng xong bạn làm gì?" })).toHaveValue("walk my dog");
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Ăn sáng xong bạn làm gì?" })).toHaveValue("walk my dog");
  expect(await page.content()).not.toContain(lesson.model.slice(0, 40));
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await expect(page.getByText("Máy dò theo quy tắc, không phải AI")).toBeVisible();
  await page.getByRole("button", { name: "Sang bước 2" }).click();

  // Bước 2: chép y nguyên thì được nhắc, nối rồi thì qua.
  const join = page.getByRole("textbox", { name: /Viết lại thành một câu/ });
  await expect(join).toHaveValue("I usually get up at half past six. I need to catch the bus before eight.");
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await expect(page.getByRole("heading", { name: "Tự sửa trước đã" })).toBeVisible();
  await expect(page.getByText("Hai câu đã thành một: chưa thấy")).toBeVisible();
  await join.fill("I usually get up at half past six because I need to catch the bus before eight.");
  await page.getByRole("button", { name: "Dò lại" }).click();
  await expect(page.getByRole("heading", { name: "Dò xong bước này" })).toBeVisible();
  await page.getByRole("button", { name: "Sang bước 3" }).click();

  // Bước 3: câu chủ đề.
  await page.getByRole("textbox", { name: "Câu chủ đề của bạn" }).fill("My mornings are always busy.");
  expect(await overflow(page)).toBe(0);
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await page.getByRole("button", { name: "Sang bước 4" }).click();

  // Bước 4: ba mảnh tự ghép lại, thêm câu của mình rồi nộp.
  const para = page.getByRole("textbox", { name: "Cả đoạn, sửa thoải mái" });
  await expect(para).toHaveValue("My mornings are always busy. I usually get up at half past six because I need to catch the bus before eight. After breakfast, I walk my dog.");
  await para.press("Control+End");
  await para.pressSequentially(" She don't like rain, but I enjoy it.");
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await expect(page.getByRole("heading", { name: "Tự sửa trước đã" })).toBeVisible();
  await expect(page.getByText("She doesn't")).toHaveCount(0);
  expect(await page.content()).not.toContain(lesson.model.slice(0, 40));
  await page.getByRole("button", { name: "Nộp đoạn này" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Bạn vừa viết xong một đoạn văn" })).toBeVisible();
  await expect(page.getByText("She doesn't")).toBeVisible();
  await expect(page.getByText(lesson.model)).toBeVisible();
  expect(await overflow(page)).toBe(0);

  // Tải lại vẫn ở bài đã nộp; mở ra sửa thì chữ còn nguyên và bài mẫu cất đi.
  await page.reload();
  await expect(page.getByText(lesson.model)).toBeVisible();
  await page.getByRole("button", { name: "Sửa đoạn này" }).click();
  await expect(para).toHaveValue(/She don't like rain, but I enjoy it\.$/);
  await expect(page.getByText(lesson.model)).toHaveCount(0);
  await page.goto("/viet-tung-buoc");
  await expect(page.getByText("Đang viết, bước 4 trên 4")).toBeVisible();
});

test("nhật ký: viết dở rồi đi mất mạng vẫn còn chữ, cất vào sổ, người khác không đọc được, xóa hỏi lại một lần", async ({ page, browser }) => {
  await signUp(page);
  await page.goto("/nhat-ky");
  await expect(page.getByRole("heading", { name: "Sổ còn trắng" })).toBeVisible();
  await page.getByRole("link", { name: "Viết ba câu" }).click();
  await page.waitForURL("**/nhat-ky/viet?id=*");
  const url = page.url(), id = new URL(url).searchParams.get("id")!;
  const first = page.getByRole("textbox", { name: /^1\./ }), second = page.getByRole("textbox", { name: /^2\./ });
  await first.fill("This morning, I had noodles.");
  await expect(page.getByText("Đã lưu", { exact: true })).toBeVisible();

  // Mất mạng: chữ giữ trên máy, có mạng lại thì tự lưu.
  await page.route("**/api/nhat-ky", (r) => r.abort());
  await second.fill("I eat at home with my mother");
  await expect(page.getByText(/Chưa lưu được vì mất mạng/)).toBeVisible();
  await page.reload();
  await expect(second).toHaveValue("I eat at home with my mother");
  await page.unroute("**/api/nhat-ky");
  await page.evaluate(() => dispatchEvent(new Event("online")));
  await expect(page.getByText("Đã lưu", { exact: true })).toBeVisible();

  await page.goto("/nhat-ky");
  await expect(page.getByText("Trang này bạn đang viết dở.")).toBeVisible();
  await page.getByRole("link", { name: "Viết tiếp", exact: true }).click();
  await expect(second).toHaveValue("I eat at home with my mother");
  await page.getByRole("button", { name: "Dò lỗi" }).click();
  await expect(page.getByText("Cuối câu còn thiếu dấu câu.")).toBeVisible();
  await second.fill("I ate at home with my mother.");
  expect(await overflow(page)).toBe(0);
  await page.getByRole("button", { name: "Cất vào sổ" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Đã cất vào sổ" })).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("nhat-ky:")))).toEqual([]);

  // Tài khoản khác: mở đúng địa chỉ cũng chỉ thấy trang trắng, và không ghi đè được.
  const other = await browser.newContext(), theirs = await other.newPage();
  await signUp(theirs);
  await theirs.goto(url);
  await expect(theirs.getByRole("textbox", { name: /^1\./ })).toHaveValue("");
  expect(await theirs.content()).not.toContain("noodles");
  const steal = await theirs.request.post("/api/nhat-ky", { data: { viec: "cat", id, prompt: "nk-bua-sang", lines: ["Mine now.", "", ""] } });
  expect(steal.status()).toBe(404);
  await other.close();

  await page.getByRole("link", { name: "Mở sổ nhật ký" }).click();
  await expect(page.getByText("I ate at home with my mother.")).toBeVisible();
  expect(await overflow(page)).toBe(0);
  await page.getByRole("button", { name: /^Xóa trang/ }).click();
  await expect(page.getByRole("button", { name: "Giữ lại" })).toBeFocused();
  await page.getByRole("button", { name: "Xóa hẳn" }).click();
  await expect(page.getByRole("heading", { name: "Sổ còn trắng" })).toBeVisible();
});
