"use client";
import { useSyncExternalStore } from "react";
import type { Card } from "./vocab.ts";

/**
 * Thẻ từ mang theo khi mất mạng. Người học bấm mới tải: thẻ và câu trả lời nằm trong trình duyệt này,
 * trang ôn không mạng và hình của thẻ nằm trong kho của `public/sw.js`. Có mạng lại thì câu trả lời được gửi lên một lần.
 */
export type CarriedCard = Card & { due: string };
export type Reply = { word: string; remembered: boolean; at: number };
type Pack = { owner: string; at: number; cards: CarriedCard[]; replies: Reply[] };
const KEY = "the-mang-theo", STORE = "capyup-mang-theo", NONE: Pack = { owner: "", at: 0, cards: [], replies: [] };
const PAGE = "/ngoai-tuyen";

const watching = new Set<() => void>();
let now: Pack | undefined;
function read(): Pack {
  if (now) return now;
  try { now = { ...NONE, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { now = NONE; }
  return now!;
}
function write(pack: Pack) { now = pack; localStorage.setItem(KEY, JSON.stringify(pack)); watching.forEach((f) => f()); }
const watch = (f: () => void) => {
  const other = (e: StorageEvent) => { if (e.key === KEY) { now = undefined; f(); } };
  watching.add(f); window.addEventListener("storage", other);
  return () => { watching.delete(f); window.removeEventListener("storage", other); };
};
export const useCarried = () => useSyncExternalStore(watch, read, () => NONE);

export const canCarry = () => "serviceWorker" in navigator && "caches" in window;
export const today = (at = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(at);
/** Thẻ tới hẹn hôm nay mà chưa trả lời khi không có mạng. */
export const readyCards = (pack: Pick<Pack, "cards" | "replies">, day = today()) => pack.cards.filter((c) => c.due <= day && !pack.replies.some((r) => r.word === c.word));

/** Tải thẻ, trang ôn và hình về máy. */
export async function carryCards(): Promise<number> {
  const r = await fetch("/api/tu/mang-theo", { cache: "no-store" });
  if (!r.ok) throw new Error((await r.json().catch(() => null))?.error);
  const { owner, cards } = await r.json() as { owner: string; cards: CarriedCard[] };
  await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
  const page = await fetch(PAGE, { cache: "no-store" });
  if (!page.ok) throw new Error();
  const html = await page.clone().text();
  const parts = [...new Set(html.match(/\/_next\/static\/[^"'\\\s?)]+\.(?:js|css|woff2)/g) ?? [])];
  const pics = [...new Set(cards.flatMap((c) => (c.pic ? [`/tu/${c.pic}.webp`] : [])))];
  // Kho mới thay kho cũ khi đã tải xong, để đứt mạng giữa chừng không làm mất thẻ đang có.
  const fresh = await caches.open(`${STORE}-moi`);
  await fresh.put(PAGE, page);
  await fresh.addAll([...parts, "/tranh/c-mung.webp", "/tranh/c-the.webp", "/tranh/c-ngu.webp", ...pics]);
  for (const css of parts.filter((p) => p.endsWith(".css"))) {
    const fonts = [...(await (await fresh.match(css))!.text()).matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map((m) => new URL(m[1], new URL(css, location.origin)).pathname);
    await fresh.addAll([...new Set(fonts)]);
  }
  await caches.delete(STORE);
  const store = await caches.open(STORE);
  for (const key of await fresh.keys()) await store.put(key, (await fresh.match(key))!);
  await caches.delete(`${STORE}-moi`);
  write({ owner, at: Date.now(), cards, replies: read().owner === owner ? read().replies : [] });
  return cards.length;
}

export async function dropCards() {
  write(NONE);
  await caches.delete(STORE);
  for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
}

export function keepReply(reply: Reply) { const pack = read(); write({ ...pack, replies: [...pack.replies, reply] }); }

let sending: Promise<number> | undefined;
/** Gửi câu trả lời đã làm lúc mất mạng. Trả về số từ vừa ghi được; đang mất mạng thì giữ nguyên để lần sau gửi. */
export const sendReplies = () => (sending ??= send().finally(() => { sending = undefined; }));
async function send(): Promise<number> {
  const { owner, replies } = read();
  if (!replies.length || !navigator.onLine) return 0;
  const r = await fetch("/api/tu/mang-theo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ owner, replies: replies.slice(0, 200) }) }).catch(() => null);
  if (!r?.ok) return 0;
  const { saved } = await r.json() as { saved: number };
  const done = new Set(replies.slice(0, 200).map((x) => `${x.word}/${x.at}`)), pack = read();
  write({ ...pack, cards: pack.cards.filter((c) => !replies.some((x) => x.word === c.word)), replies: pack.replies.filter((x) => !done.has(`${x.word}/${x.at}`)) });
  return saved;
}
