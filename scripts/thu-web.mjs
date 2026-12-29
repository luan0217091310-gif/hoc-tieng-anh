/** Build bản thử vào .next-thu rồi chạy Playwright, không đụng tới bản đang chạy trong .next. Tham số chuyển thẳng cho Playwright. */
import { spawnSync } from "node:child_process";
import { createServer } from "node:net";

// Cổng trống bất kỳ, để nhiều bản chép của dự án thử cùng lúc không giành cổng của nhau.
const freePort = () => new Promise((done) => { const s = createServer().listen(0, "localhost", () => { const { port } = s.address(); s.close(() => done(String(port))); }); });
const env = { ...process.env, BAN_THU: "1", PORT_THU: process.env.PORT_THU ?? (await freePort()) };

const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { stdio: "inherit", env });
  if (status) process.exit(status);
};
if (!process.argv.includes("--khong-build")) run("node_modules/next/dist/bin/next", "build");
run("node_modules/@playwright/test/cli.js", "test", ...process.argv.slice(2).filter((a) => a !== "--khong-build"));
