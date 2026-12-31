import { expect, test } from "@playwright/test";
import { overflow, signUp } from "./chung.ts";

test("Bảng 44 âm, cặp âm dễ lẫn, nối âm, trọng âm và ngữ điệu hoạt động ở mọi khổ màn", async ({ page }) => {
  await signUp(page);
  await page.goto("/phat-am");

  await expect(page.getByRole("heading", { name: "Phát âm 44 âm chuẩn IPA" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Tất cả (44)" })).toBeVisible();

  // Chọn âm /θ/ và kiểm tra hình khẩu miệng + 4 từ mẫu
  await page.getByRole("button", { name: /\/θ\/\s+thin/ }).click();
  const detail = page.locator("#chi-tiet-am");
  await expect(detail).toContainText("/θ/");
  await expect(detail).toContainText("th không rung");
  await expect(detail.getByRole("img", { name: /Hình mặt cắt khẩu miệng cho âm \/θ\// })).toBeVisible();
  for (const w of ["thin", "think", "bath", "tooth"]) {
    await expect(detail.getByRole("button", { name: new RegExp(`Nghe từ ${w},`) })).toBeVisible();
  }

  // Lọc theo nhóm nguyên âm đơn
  await page.getByRole("button", { name: "Nguyên âm đơn (12)" }).click();
  await expect(page.getByRole("heading", { name: "Nguyên âm đơn (12)" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Phụ âm (24)" })).toHaveCount(0);

  // Kiểm tra tràn ngang ở 360, 390, 768, 1440 px trên tab Bảng 44 âm
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang ở ${width}px`).toBe(false);
  }

  // Tab 2: Nghe phân biệt cặp âm
  await page.getByRole("tab", { name: "Nghe phân biệt cặp âm" }).click();
  await expect(page.getByRole("button", { name: "Nghe từ cần phân biệt" })).toBeVisible();
  await page.getByRole("button", { name: /ship\s+con tàu/ }).click();
  await expect(page.getByRole("button", { name: /Nghe lại cả hai/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Cặp tiếp theo/ })).toBeVisible();

  // Tab 3: Nối âm, nuốt âm (xem mẫu + nghe và chép lại)
  // Bảo đảm HTML tải xuống không làm lộ câu chép chính tả trước khi người học nộp
  const rawHtml = await page.content();
  for (const leaked of [
    "Could you pick it up from the floor?",
    "The package arrived the next day.",
    "I want to leave early today.",
    "We are almost out of time.",
  ]) {
    expect(rawHtml, `HTML lộ câu chép: ${leaked}`).not.toContain(leaked);
  }

  await page.getByRole("tab", { name: "Nối âm, nuốt âm" }).click();
  await expect(page.getByRole("button", { name: "Nghe chậm rồi tự nhiên" })).toBeVisible();
  await page.getByRole("button", { name: /next day/ }).click();
  await expect(page.getByText("ngày hôm sau").first()).toBeVisible();

  await page.getByRole("button", { name: "Nghe và chép lại" }).click();
  await expect(page.getByLabel("Chép lại câu tiếng Anh bạn nghe được")).toBeVisible();
  await page.getByLabel("Chép lại câu tiếng Anh bạn nghe được").fill("Could you pick it up from the floor?");
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Chính xác cả câu.")).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang tab nối âm ở ${width}px`).toBe(false);
  }

  // Tab 4: Trọng âm từ
  await page.getByRole("tab", { name: "Trọng âm từ" }).click();
  await page.getByRole("button", { name: "Xem 6 quy tắc" }).click();
  await expect(page.getByText("Đuôi -tion, -sion, -ic").first()).toBeVisible();
  await page.getByRole("button", { name: "Âm tiết 1: mar" }).click();
  await expect(page.getByText(/Đúng\. Nhấn ở âm tiết 1/)).toBeVisible();
  await expect(page.getByText("/ˈmɑːrkət/")).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang tab trọng âm từ ở ${width}px`).toBe(false);
  }

  // Tab 5: Trọng âm câu & ngữ điệu
  await page.getByRole("tab", { name: "Trọng âm câu & ngữ điệu" }).click();
  await page.getByRole("group", { name: "Chọn từ được nhấn trọng tâm" }).getByRole("button", { name: "repeat" }).click();
  await page.getByRole("radio", { name: /Giọng đi lên/ }).check();
  await page.getByRole("radio", { name: /Câu nhờ lặp lại lịch sự dạng hỏi Có\/Không/ }).check();
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText("Đúng cả ba phần: từ nhấn, hướng giọng và lý do.")).toBeVisible();

  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await overflow(page)) > 0, `tràn ngang tab ngữ điệu ở ${width}px`).toBe(false);
  }
});
