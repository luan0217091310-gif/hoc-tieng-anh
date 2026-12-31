/**
 * Bản thu giọng của người học. Chỉ nằm trong trình duyệt này (IndexedDB), không gửi lên máy chủ.
 * Mỗi câu giữ bản đầu tiên và bốn bản gần nhất, để nghe lại mình ngày trước và mình bây giờ.
 */
export type Take = { id: string; line: string; at: number; score: number | null; blob: Blob };
const RECENT = 4;

function open(): Promise<IDBDatabase> {
  return new Promise((done, failed) => {
    const r = indexedDB.open("capyup-ban-thu", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("thu", { keyPath: "id" }).createIndex("line", "line");
    r.onsuccess = () => done(r.result);
    r.onerror = () => failed(r.error);
  });
}
async function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((done, failed) => {
      const tx = db.transaction("thu", mode), r = work(tx.objectStore("thu"));
      tx.oncomplete = () => done(r.result);
      tx.onerror = tx.onabort = () => failed(tx.error);
    });
  } finally { db.close(); }
}

/** Bản nào cần bỏ khi một câu đã có quá nhiều bản: giữ bản đầu và các bản mới nhất. */
export const surplus = (takes: { id: string; at: number }[]) => [...takes].sort((a, b) => a.at - b.at).slice(1, -RECENT).map((t) => t.id);

export async function takesOf(line: string): Promise<Take[]> {
  try { return (await run<Take[]>("readonly", (s) => s.index("line").getAll(line))).sort((a, b) => a.at - b.at); } catch { return []; }
}
export async function keepTake(take: Omit<Take, "id">) {
  try {
    await run("readwrite", (s) => s.put({ ...take, id: `${take.line}:${take.at}` }));
    for (const id of surplus(await takesOf(take.line))) await run("readwrite", (s) => s.delete(id));
  } catch { /* máy hết chỗ hoặc chặn lưu: vẫn luyện bình thường, chỉ không có bản cũ để so */ }
}
export async function countTakes(): Promise<number> { try { return await run<number>("readonly", (s) => s.count()); } catch { return 0; } }
export const clearTakes = () => run("readwrite", (s) => s.clear());
