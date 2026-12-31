import { expect, test, type Page } from "@playwright/test";
import { wordSets } from "../../content/tu-vung/index.ts";
import { signUp } from "./chung.ts";

const family = wordSets.find((s) => s.id === "gia-dinh")!.words;
const picIn = (src: string | null) => Number(src!.match(/(\d+)\.webp/)![1]);
const choices = (page: Page) => page.getByRole("group", { name: "Các lựa chọn" }).getByRole("button");

async function pickPicture(page: Page, right: boolean) {
  // Từ có hình thì hỏi bằng hình, từ chưa có hình thì hỏi bằng nghĩa.
  await expect(choices(page).first()).toBeEnabled();
  const img = page.locator("main img[src^='/tu/']");
  const pic = (await img.count()) ? picIn(await img.first().getAttribute("src")) : undefined;
  const meaning = pic ? "" : await page.locator("main p.text-4xl").textContent();
  const names = family.filter((w) => (pic ? w.pic === pic : w.meaning === meaning)).map((w) => w.word);
  const texts = await choices(page).locator("span[lang=en]").allTextContents();
  const at = texts.findIndex((t) => names.includes(t) === right);
  await choices(page).nth(at).click();
  await expect(page.getByRole("button", { name: "Tiếp", exact: true })).toBeVisible();
}

test("từ vựng: xem thẻ, thoát ra vào lại đúng thẻ, rồi luyện", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-vung");
  await page.getByRole("link", { name: /^Gia đình/ }).click();
  await expect(page.getByText("Bạn chưa học phần nào.")).toBeVisible();
  await page.getByRole("link", { name: "Học phần 1" }).click();
  await expect(page.locator("main strong[lang=en]").first()).toBeVisible();
  const first = await page.locator("main strong[lang=en]").first().textContent();
  await page.getByRole("button", { name: "Xem nghĩa" }).click();
  await page.getByRole("button", { name: "Từ tiếp theo" }).click();
  const second = page.locator("main strong[lang=en]").first();
  await expect(second).not.toHaveText(first!);
  const shown = await second.textContent();
  await page.reload();
  await expect(page.locator("main strong[lang=en]").first()).toHaveText(shown!);
});

test("nhìn hình chọn từ: sai thì hỏi lại ở cuối, dừng giữa chừng vẫn học tiếp được", async ({ page }) => {
  test.slow(); // đi hết cả lượt, khoảng 20 màn
  await signUp(page);
  await page.goto("/tu-vung/gia-dinh");
  await page.getByRole("button", { name: /^Nhìn hình chọn từ/ }).click();
  await page.waitForURL("**/choi-tu");
  const total = Number((await page.getByText(/^\d+\/\d+$/).textContent())!.split("/")[1]);
  await pickPicture(page, false);
  await expect(page.getByText("Chưa đúng").first()).toBeVisible();
  await page.getByRole("button", { name: "Tiếp", exact: true }).click();
  await pickPicture(page, true);
  await page.getByRole("link", { name: "Dừng" }).click();
  await page.waitForURL("**/tu-vung/gia-dinh");
  await page.getByRole("link", { name: `Học tiếp, còn ${total - 1} từ` }).click();
  await expect(page.getByText(`1/${total}`)).toBeVisible();
  for (let i = 0; i < total - 1; i++) { await pickPicture(page, true); await page.getByRole("button", { name: "Tiếp", exact: true }).click(); }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Xong lượt này, đúng ngay ${total - 1} trên ${total} từ`);
  await page.goto("/tu-vung/cua-toi");
  await expect(page.getByRole("heading", { name: `Tất cả, ${total} từ` })).toBeVisible();
  // Câu hỏi lại chỉ để nhớ thêm, không tính vào thống kê.
  await expect(page.getByText(`Bạn đã trả lời ${total} lượt`)).toBeVisible();
});

test("ghép cặp: nối sai thì báo, nối đủ thì sang bàn kế", async ({ page }) => {
  await signUp(page);
  await page.goto("/tu-vung/gia-dinh");
  await page.getByRole("button", { name: /^Ghép cặp/ }).click();
  await page.waitForURL("**/choi-tu");
  const words = page.getByRole("group", { name: "Các từ" }).getByRole("button");
  const pics = page.getByRole("group", { name: "Các hình" }).getByRole("button");
  const names = await words.locator("> span:first-child").allTextContents();
  // Ô bên hình: từ chưa có hình thì hiện nghĩa.
  const faces = await pics.evaluateAll((list) => list.map((b) => b.querySelector("img")?.src.match(/(\d+)\.webp/)![1] ?? b.textContent));
  const match = names.map((n) => { const w = family.find((x) => x.word === n)!; return faces.indexOf(w.pic ? String(w.pic) : w.meaning); });
  await words.nth(0).click();
  await pics.nth(match[1]).click();
  await expect(page.getByRole("status")).toHaveText("Chưa khớp, thử cặp khác nhé.");
  for (let i = 0; i < names.length; i++) { await words.nth(i).click(); await pics.nth(match[i]).click(); await expect(pics.nth(match[i])).toBeDisabled(); await expect(page.getByRole("status")).not.toHaveText(/Giờ chọn/); }
  await expect(page.getByRole("button", { name: "Bàn tiếp theo" })).toBeVisible();
});
