/** Build bản thử vào .next-thu rồi chạy Playwright, không đụng tới bản đang chạy trong .next. Tham số chuyển thẳng cho Playwright. */
import { spawnSync } from "node:child_process";

const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { stdio: "inherit", env: { ...process.env, BAN_THU: "1" } });
  if (status) process.exit(status);
};
if (!process.argv.includes("--khong-build")) run("node_modules/next/dist/bin/next", "build");
run("node_modules/@playwright/test/cli.js", "test", ...process.argv.slice(2).filter((a) => a !== "--khong-build"));
