import { judge, readLogits, type Judged, type WordSounds } from "@/lib/pronounce.ts";

/*
 * Chạy mô hình nhận âm vị ở luồng riêng để màn hình không đứng. Mọi thứ nằm trong trình duyệt của người học:
 * mô hình tải về một lần rồi cất trong bộ nhớ trình duyệt, tiếng nói không rời khỏi máy.
 */

type Tensor = { data: Float32Array };
type Runtime = {
  env: { wasm: { wasmPaths: string; numThreads: number } };
  Tensor: new (type: "float32", data: Float32Array, dims: number[]) => Tensor;
  InferenceSession: { create(model: Uint8Array, options: object): Promise<{ run(feeds: Record<string, Tensor>): Promise<Record<string, Tensor>> }> };
};

/** Bộ chấm giọng do máy chủ chỉ tới, xem voiceKit trong lib/kho.ts. */
export type Kit = { version: string; bytes: number; from: string };
export type ToWorker = { type: "load"; kit: Kit } | { type: "judge"; id: number; pcm: Float32Array; words: WordSounds[] };
export type FromWorker =
  | { type: "progress"; loaded: number; total: number } | { type: "ready" } | { type: "failed"; reason: string }
  | { type: "judged"; id: number; result: Judged } | { type: "error"; id: number };

const RUNTIME = `${location.origin}/cham-giong/`;
const scope = self as unknown as { postMessage(m: FromWorker): void; onmessage: ((e: MessageEvent<ToWorker>) => void) | null; crossOriginIsolated: boolean };

/** Lấy từ bộ nhớ trình duyệt, chưa có thì tải và cất lại. Bản cũ được dọn đi. */
async function fetchKept(file: string, kit: Kit, total = 0): Promise<Uint8Array> {
  const url = `${new URL(kit.from + file, location.origin)}?v=${kit.version}`;
  const store = await caches.open("cham-giong").catch(() => null);
  const kept = await store?.match(url);
  if (kept) return new Uint8Array(await kept.arrayBuffer());
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error(String(response.status));
  const pieces: Uint8Array<ArrayBuffer>[] = [];
  let loaded = 0;
  const reader = response.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    pieces.push(value);
    loaded += value.length;
    if (total) scope.postMessage({ type: "progress", loaded, total });
  }
  if (total && loaded !== total) throw new Error("thiếu dữ liệu");
  const out = new Uint8Array(await new Blob(pieces).arrayBuffer());
  if (store) {
    for (const old of await store.keys()) if (new URL(old.url).pathname.endsWith(`/${file}`)) await store.delete(old);
    await store.put(url, new Response(out)).catch(() => {}); // Hết chỗ lưu thì lần sau tải lại.
  }
  return out;
}

let ready: Promise<(pcm: Float32Array, words: WordSounds[]) => Promise<Judged>> | undefined;

async function load(kit: Kit) {
  const ort = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${RUNTIME}ort.wasm.min.mjs`)) as Runtime;
  ort.env.wasm.wasmPaths = RUNTIME;
  // Chạy nhiều luồng khi trang được cách ly; chừa máy cho việc khác.
  ort.env.wasm.numThreads = scope.crossOriginIsolated ? Math.max(1, Math.min(4, Math.floor(navigator.hardwareConcurrency / 2))) : 1;
  const vocab = JSON.parse(new TextDecoder().decode(await fetchKept("am-vi.json", kit))) as string[];
  const session = await ort.InferenceSession.create(await fetchKept("am-vi.onnx", kit, kit.bytes), { executionProviders: ["wasm"] });
  return async (pcm: Float32Array, words: WordSounds[]) => {
    const middle = pcm.reduce((a, x) => a + x, 0) / pcm.length;
    const spread = Math.sqrt(pcm.reduce((a, x) => a + (x - middle) ** 2, 0) / pcm.length + 1e-7);
    const input = pcm.map((x) => (x - middle) / spread);
    const { logits } = await session.run({ input_values: new ort.Tensor("float32", input, [1, input.length]) });
    return judge(readLogits(logits.data, vocab), words);
  };
}

scope.onmessage = async ({ data }) => {
  if (data.type === "load") {
    ready ??= load(data.kit);
    try { await ready; scope.postMessage({ type: "ready" }); } catch (error) { ready = undefined; scope.postMessage({ type: "failed", reason: String(error) }); }
    return;
  }
  try {
    scope.postMessage({ type: "judged", id: data.id, result: await (await ready!)(data.pcm, data.words) });
  } catch { scope.postMessage({ type: "error", id: data.id }); }
};
