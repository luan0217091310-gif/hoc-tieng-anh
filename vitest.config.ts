import path from "node:path";
import { defineConfig } from "vitest/config";

const at = (p: string) => path.resolve(import.meta.dirname, p);

export default defineConfig({
  resolve: { alias: { "@content": at("content"), "@": at("src"), "server-only": at("tests/empty.ts") } },
  test: { include: ["tests/*.test.ts"] },
});
