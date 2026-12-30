import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");
type Tokens = Record<string, string>;
const read = (block: string): Tokens => Object.fromEntries([...block.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const block = (start: string) => read(css.slice(css.indexOf(start)).match(/\{([\s\S]*?)\n\}/)![1]);
const light = block("@theme {");
const dark = { ...light, ...block('html[data-nen="toi"] {') };
/** Mặt bảng xanh có bộ màu riêng ở nền tối, để chữ trắng và phấn vàng nổi rõ. */
const board = { ...dark, ...block('html[data-nen="toi"] .tren-bang {') };

const bright = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => { const [x, y] = [bright(a), bright(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const colour = (t: Tokens, name: string) => (name.startsWith("#") ? name : t[name]);

const TEXT: [text: string, on: string][] = [
  ...["nen", "mat", "bang-nhat"].flatMap((on): [string, string][] => ["chu", "chu-phu", "bang", "sai", "dung"].map((c) => [c, on])),
  ["#0f3429", "phan"], ["dung", "dung-nhat"], ["chu", "dung-nhat"], ["sai", "sai-nhat"], ["chu", "sai-nhat"],
];
const EDGE: [line: string, on: string][] = [["vien", "nen"], ["vien", "mat"], ["bang", "nen"], ["bang", "mat"], ["bang", "bang-nhat"], ["dung", "dung-nhat"], ["sai", "sai-nhat"]];

describe.each([["nền sáng", light], ["nền tối", dark]] as [string, Tokens][])("độ tương phản, %s", (_, t) => {
  test.each(TEXT)("chữ %s trên %s đọc được", (text, on) => expect(contrast(colour(t, text), colour(t, on))).toBeGreaterThanOrEqual(4.5));
  test.each(EDGE)("viền %s trên %s nhìn thấy", (line, on) => expect(contrast(colour(t, line), colour(t, on))).toBeGreaterThanOrEqual(3));
});

test.each([["nền sáng", light], ["nền tối", board]] as [string, Tokens][])("chữ trắng, chữ nhạt và phấn vàng đọc được trên bảng xanh, %s", (_, t) => {
  for (const text of ["#ffffff", "bang-nhat", "phan"]) expect(contrast(colour(t, text), t.bang), text).toBeGreaterThanOrEqual(4.5);
});

test("nền tối đổi đủ các màu mặt, chữ, viền và trạng thái", () => {
  const same = ["nen", "mat", "chu", "chu-phu", "ke", "vien", "bang", "bang-nhat", "dung", "dung-nhat", "sai", "sai-nhat"].filter((n) => light[n] === dark[n]);
  expect(same).toEqual([]);
});
