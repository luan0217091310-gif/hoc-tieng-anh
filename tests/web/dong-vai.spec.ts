import { expect, test } from "@playwright/test";
import { openLesson, overflow, signUp } from "./chung.ts";

test("20 bài đóng vai mới hiện trong Tự chọn và chạy trọn luồng từ chối lạc đề tới hoàn thành", async ({ page }) => {
  await signUp(page);

  // Kiểm tra bài mới hiện trong Tự chọn (lọc Nói + Tất cả trình độ)
  await page.goto("/tu-chon?kynang=noi&muc=tatca");
  await expect(page.getByText("Đóng vai: làm thủ tục ở sân bay")).toBeVisible();
  await expect(page.getByText("Đóng vai: đi xem và thuê căn hộ")).toBeVisible();
  await expect(page.getByText("Đóng vai: họp nhóm phân chia công việc")).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang /tu-chon ở ${width}px`).toBe(false);
  }

  // Mở bài đóng vai mới dv-a2-1 (làm thủ tục sân bay), bỏ qua câu đọc làm nóng để vào thẳng phần đóng vai
  await openLesson(page, "dv-a2-1");
  await page.getByRole("button", { name: "Bỏ qua câu này" }).click();
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();

  await expect(page.getByText("Good morning! Where are you flying today? May I see your passport, please?")).toBeVisible();

  // Không lộ lời thoại các lượt sau trong HTML
  const rawHtml = await page.content();
  expect(rawHtml).not.toContain("It leaves from gate twelve, just past security on your left.");
  expect(rawHtml).not.toContain("Boarding starts at nine thirty.");

  // Kiểm tra tràn ngang màn đóng vai ở 360, 390, 768, 1440 px
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang màn đóng vai ở ${width}px`).toBe(false);
  }

  // Nếu trình duyệt có nút chuyển sang gõ thì bấm
  const switchType = page.getByRole("button", { name: "Gõ thay vì nói" });
  if (await switchType.isVisible()) await switchType.click();

  // Lượt 1: gửi câu lạc đề -> phải báo chưa nói tới ý cần nói
  const box = page.getByLabel("Câu của bạn");
  await box.fill("I usually drink warm milk before bed.");
  await page.getByRole("button", { name: "Nói câu này" }).click();
  await expect(page.getByText("Câu này chưa nói tới ý cần nói.")).toBeVisible();

  // Trả lời đúng đủ 5 lượt bằng các cách diễn đạt tự nhiên
  const replies = [
    "Hello, I have a flight to London today and here is my passport.",
    "Yes, I have one large bag to check in.",
    "An aisle seat would be great, please.",
    "Thank you. Which gate should I go to?",
    "When do we board the plane?",
  ];
  for (const line of replies) {
    await box.fill(line);
    await page.getByRole("button", { name: "Nói câu này" }).click();
    await expect(page.getByText(line)).toBeVisible();
  }

  await expect(page.getByText("Boarding starts at nine thirty. Have a pleasant flight!")).toBeVisible();
  await page.getByRole("button", { name: "Xem góp ý" }).click();
  await page.getByRole("button", { name: "Xem kết quả" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
