import { expect, test } from "@playwright/test";
import { overflow, signUp } from "./chung.ts";

test("Phòng sửa lỗi: không lộ đáp án hay loại lỗi khi trộn, lưu tiến độ khi rời trang và đưa câu sai vào lịch ôn", async ({ page }) => {
  await signUp(page);

  // Vào từ Luyện tập -> chế độ Trộn 10 câu
  await page.goto("/luyen-tap");
  await page.getByRole("link", { name: /Phòng sửa lỗi người Việt hay mắc/ }).click();
  await page.waitForURL("**/sua-loi");

  await expect(page.getByRole("heading", { name: "Phòng sửa lỗi người Việt hay mắc" })).toBeVisible();

  // Không lộ lời giải hay câu đúng trong HTML
  const rawHtml = await page.content();
  expect(rawHtml).not.toContain("Thì hiện tại tiếp diễn phải có đủ");
  expect(rawHtml).not.toContain("My brother is very tall.");

  // Ở chế độ trộn, dòng tiêu đề câu KHÔNG nói trước tên nhóm lỗi trước khi chấm
  const headerText = await page.locator("section").first().getByText(/Câu 1 \/ 10/).textContent();
  expect(headerText ?? "").not.toContain("·");

  // Kiểm tra tràn ngang ở 360, 390, 768, 1440 px
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang /sua-loi ở ${width}px`).toBe(false);
  }

  // Bấm "Xem đáp án" ở câu 1 để kiểm tra hiện tên nhóm sau khi chấm + xếp vào lịch ôn
  await page.getByRole("button", { name: "Xem đáp án" }).click();
  await expect(page.getByText(/Nhóm lỗi:/)).toBeVisible();
  await expect(page.getByText(/Đã thêm câu này vào/)).toBeVisible();

  // Sang câu 2, rời sang /hom-nay rồi quay lại /sua-loi -> phải về đúng Câu 2 / 10
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByText(/Câu 2 \/ 10/)).toBeVisible();
  const secondMeaning = await page.locator("section").first().getByText(/Ý cần diễn đạt:/).textContent();

  await page.goto("/hom-nay");
  await page.goto("/sua-loi");
  await expect(page.getByText(/Câu 2 \/ 10/)).toBeVisible();
  await expect(page.locator("section").first().getByText(/Ý cần diễn đạt:/)).toHaveText(secondMeaning ?? "");

  // Mở riêng nhóm "thieu-be" để kiểm tra luồng sửa đúng + viết câu tự do khác câu mẫu không báo dấu gạch đỏ
  await page.goto("/sua-loi?nhom=thieu-be");
  await page.getByRole("group", { name: "Chọn chỗ sai trong câu" }).getByRole("button", { name: "brother" }).click();
  await page.getByLabel(/Sửa lại câu này cho đúng/).fill("My brother is very tall.");
  await page.getByRole("button", { name: "Kiểm tra câu sửa" }).click();
  await expect(page.getByText("Chính xác. Bạn tìm đúng chỗ sai và sửa rất gọn.")).toBeVisible();

  await page.getByLabel("Câu tiếng Anh tương tự của bạn").fill("My elder sister is really friendly.");
  await page.getByRole("button", { name: "Chấm câu tự viết" }).click();
  await expect(page.getByText("Khác câu mẫu, chưa chắc đã sai. Máy chỉ so chữ, không phải AI.")).toBeVisible();

  // Kiểm tra mục Ôn lại có câu đã làm sai ở trên
  await page.goto("/on-lai");
  await expect(page.getByText(/Phòng sửa lỗi/)).toBeVisible();
});
