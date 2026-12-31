/* Chỉ chạy trên máy đã bấm "Mang thẻ theo". Có mạng thì không đụng vào gì; mất mạng thì đưa trang ôn thẻ đã tải sẵn. */
const STORE = "capyup-mang-theo", PAGE = "/ngoai-tuyen";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

const kept = async (key) => (await caches.open(STORE)).match(key);

self.addEventListener("fetch", (e) => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || request.headers.has("range")) return;
  if (request.mode === "navigate") {
    e.respondWith(fetch(request).catch(async () => {
      if (url.pathname === PAGE) return (await kept(PAGE)) ?? Response.error();
      return (await kept(PAGE)) ? Response.redirect(`${PAGE}?ve=${encodeURIComponent(url.pathname + url.search)}`, 302) : Response.error();
    }));
  } else if (/^\/(_next\/static|tu|tranh)\//.test(url.pathname)) {
    e.respondWith(fetch(request).catch(async () => (await kept(url.pathname)) ?? Response.error()));
  }
});
