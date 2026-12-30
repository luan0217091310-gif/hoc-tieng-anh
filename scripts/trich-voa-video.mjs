/**
 * Trích xuất các video học tiếng Anh thuộc phạm vi công cộng (VOA Learning English,
 * tác phẩm Chính phủ Hoa Kỳ — Public Domain) từ gói Kiwix `tho/voa/voa.zim` ra `$KHO_DIR/video/`.
 *
 * Dùng:
 *   KHO_DIR=C:/Users/Edit/kho-tieng-anh node scripts/trich-voa-video.mjs
 *   … node scripts/trich-voa-video.mjs ten-bai=MA_VIDEO   # thêm một video chưa có trong bài học
 *   … node scripts/trich-voa-video.mjs --mo-ta            # in thêm lời giới thiệu của VOA
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const KHO = process.env.KHO_DIR?.trim() || "C:/Users/Edit/kho-tieng-anh";
const ZIM = path.join(KHO, "tho", "voa", "voa.zim");
const OUT = path.join(KHO, "video");

/** Lấy đúng những video đang có trong bài học, cộng video mới muốn xem thử: `ten-bai=MA_VIDEO`. */
const { VIDEOS } = await import("../content/video.ts");
const TARGETS = [
  ...VIDEOS.map((v) => ({ slug: v.slug, voaId: v.voaId })),
  ...process.argv.slice(2).filter((a) => a.includes("=")).map((a) => {
    const cut = a.indexOf("=");
    return { slug: a.slice(0, cut), voaId: a.slice(cut + 1) };
  }),
];

if (!fs.existsSync(ZIM)) {
  console.error(`Chưa thấy tệp ${ZIM}. Tải gói VOA bằng tai.sh voa trước.`);
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
const fd = fs.openSync(ZIM, "r");
const fileSize = fs.fstatSync(fd).size;

function rd(pos, len) {
  const buf = Buffer.alloc(len);
  fs.readSync(fd, buf, 0, len, pos);
  return buf;
}

const header = rd(0, 80);
const articleCount = header.readUInt32LE(24);
const clusterCount = header.readUInt32LE(28);
const urlPtrPos = Number(header.readBigUInt64LE(32));
const clusterPtrPos = Number(header.readBigUInt64LE(48));
const mimeListPos = Number(header.readBigUInt64LE(56));

const mimeBuf = rd(mimeListPos, 2048);
const mimes = [];
for (let i = 0; i < mimeBuf.length; ) {
  const z = mimeBuf.indexOf(0, i);
  if (z === i || z < 0) break;
  mimes.push(mimeBuf.subarray(i, z).toString("utf8"));
  i = z + 1;
}

const urlPtrs = rd(urlPtrPos, articleCount * 8);
const clusterPtrs = rd(clusterPtrPos, clusterCount * 8);
const entries = new Map();

for (let i = 0; i < articleCount; i++) {
  const p = Number(urlPtrs.readBigUInt64LE(i * 8));
  const e = rd(p, 260);
  const mt = e.readUInt16LE(0);
  if (mt >= mimes.length) continue;
  const cnum = e.readUInt32LE(8);
  const bnum = e.readUInt32LE(12);
  const uEnd = e.indexOf(0, 16);
  const url = e.subarray(16, uEnd).toString("utf8");
  entries.set(url, { mime: mimes[mt], cnum, bnum });
}

const clusterCache = new Map();
function readBlob(url) {
  const ent = entries.get(url);
  if (!ent) return null;
  let data = clusterCache.get(ent.cnum);
  if (!data) {
    const pos = Number(clusterPtrs.readBigUInt64LE(ent.cnum * 8));
    const nextPos = ent.cnum + 1 < clusterCount ? Number(clusterPtrs.readBigUInt64LE((ent.cnum + 1) * 8)) : fileSize;
    const raw = rd(pos, nextPos - pos);
    const info = raw[0];
    const comp = info & 0x0f;
    const ext = (info & 0x10) !== 0;
    const body = comp === 5 ? zlib.zstdDecompressSync(raw.subarray(1)) : raw.subarray(1);
    data = { body, ext };
    if (body.length < 4 * 1024 * 1024) clusterCache.set(ent.cnum, data);
  }
  const sz = data.ext ? 8 : 4;
  const off = data.ext ? Number(data.body.readBigUInt64LE(ent.bnum * sz)) : data.body.readUInt32LE(ent.bnum * sz);
  const end = data.ext ? Number(data.body.readBigUInt64LE((ent.bnum + 1) * sz)) : data.body.readUInt32LE((ent.bnum + 1) * sz);
  return data.body.subarray(off, end);
}

for (const t of TARGETS) {
  const webm = readBlob(`videos/${t.voaId}/video.webm`);
  const webp = readBlob(`videos/${t.voaId}/video.webp`);
  if (!webm) {
    console.warn(`Không thấy video cho ${t.voaId}`);
    continue;
  }
  fs.writeFileSync(path.join(OUT, `${t.slug}.webm`), webm);
  if (webp) fs.writeFileSync(path.join(OUT, `${t.slug}.webp`), webp);
  console.log(`Đã trích ${t.slug}.webm (${(webm.length / 1024 / 1024).toFixed(2)} MB)${webp ? ` + ${t.slug}.webp` : ""}`);
}

if (process.argv.includes("--mo-ta")) {
  const wanted = new Set(TARGETS.map((t) => t.voaId));
  for (const u of entries.keys()) {
    if (!/^videos\/[^/]+\.json$/.test(u)) continue;
    const j = JSON.parse(readBlob(u).toString("utf8"));
    if (wanted.has(j.id)) {
      console.log(`\n=== ${j.id}: ${j.title} ===\n${j.description}\n`);
    }
  }
}

fs.closeSync(fd);
