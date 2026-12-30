import { defineConfig, devices } from "@playwright/test";

// Dùng Edge có sẵn trên Windows; máy khác thì đặt BROWSER_CHANNEL=chrome.
const channel = process.env.BROWSER_CHANNEL ?? "msedge";
const port = Number(process.env.PORT_THU ?? 3971);

export default defineConfig({
  testDir: "tests/web",
  outputDir: "tests/web/.ket-qua",
  fullyParallel: true,
  workers: 6,
  timeout: 60_000,
  use: { baseURL: `http://localhost:${port}`, channel, trace: "retain-on-failure" },
  projects: [
    { name: "dien-thoai", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium", channel } },
    { name: "may-tinh", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: `npx next start -H localhost -p ${port}`,
    port,
    timeout: 180_000, // máy có nhiều AI cùng chạy thì mở trang lâu hơn bình thường
    reuseExistingServer: false,
    env: { DATABASE_URL: "file:./tests/web/.thu.db", BAN_THU: "1" },
  },
});
