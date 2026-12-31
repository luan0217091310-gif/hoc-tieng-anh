/**
 * Đo đường cao độ (F0) của mọi tệp âm thanh trong SENTENCE_STRESS_ITEMS bằng Praat (praat-parselmouth).
 * Dùng khi thêm hoặc đổi câu ở phần Trọng âm câu & ngữ điệu để bảo đảm tiếng máy khớp hướng giọng dạy.
 *
 * Chạy: node scripts/do-ngu-dieu.mjs
 * Yêu cầu: uv trong PATH (tự nạp praat-parselmouth và numpy vào môi trường tạm).
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { SENTENCE_STRESS_ITEMS } from "../content/phat-am-nang-cao.ts";
import { audioId } from "../src/lib/audio-id.ts";

const items = SENTENCE_STRESS_ITEMS.map((item) => {
  const voice = item.voice ?? "W";
  const id = audioId([[voice, item.sentence]]);
  const file = path.resolve("public/audio", `${id}.mp3`);
  return {
    id: item.id,
    sentence: item.sentence,
    voice,
    intonation: item.intonation,
    file,
    exists: existsSync(file),
  };
});

const missing = items.filter((x) => !x.exists);
if (missing.length > 0) {
  console.error("Thiếu tệp mp3 cho các câu sau (chạy npm run am-thanh 1/1 phat-am trước):");
  for (const m of missing) console.error(`  - ${m.id}: ${m.sentence} (${path.basename(m.file)})`);
  process.exit(1);
}

const pyCode = `
import json, sys, numpy as np, parselmouth

items = json.loads(sys.stdin.read())
failed = 0
print(f"{'ID':24} {'Đáp án':8} {'Q1':>6} {'Q3':>6} {'ΔQ3-1':>6} {'Đỉnh':>6} {'Cuối':>6} {'Kết quả'}")
print("-" * 85)
for it in items:
    snd = parselmouth.Sound(it["file"])
    pitch = snd.to_pitch(time_step=0.01, pitch_floor=75.0, pitch_ceiling=500.0)
    times = pitch.xs()
    vals = np.array([pitch.get_value_at_time(t) for t in times], dtype=float)
    mask = np.isfinite(vals) & (vals > 0)
    vt, vf = times[mask], vals[mask]
    if len(vf) < 5:
        print(f"{it['id']:24} {it['intonation']:8}   N/A    N/A    N/A    N/A LỖI (ít khung có thanh)")
        failed += 1
        continue
    med = np.median(vf)
    st = 12.0 * np.log2(vf / med)
    tail = st[vt >= vt[-1] - 0.35]
    if len(tail) < 3:
        tail = st[-5:]
    n = len(tail)
    q1 = float(np.median(tail[:max(1, n // 3)]))
    q3 = float(np.median(tail[max(1, (2 * n) // 3):]))
    delta = q3 - q1
    peak = float(np.max(tail))
    end = float(tail[-1])
    if it["intonation"] == "len":
        ok = (delta >= 1.5) and (q3 >= 0.5) and (peak >= 1.0)
    else:
        ok = (q3 <= 0.0) and ((q3 <= -0.5) or (delta <= -0.8 and end <= -2.0))
    status = "ĐẠT" if ok else "LỆCH"
    if not ok:
        failed += 1
    print(f"{it['id']:24} {it['intonation']:8} {q1:+6.1f} {q3:+6.1f} {delta:+6.1f} {peak:+6.1f} {end:+6.1f} {status}  {it['sentence']}")

print("-" * 78)
print(f"Tổng: {len(items) - failed}/{len(items)} câu khớp hướng cao độ Praat (0,35s cuối, nửa cung so với trung vị).")
sys.exit(1 if failed else 0)
`;

const res = spawnSync(
  "uv",
  ["run", "--with", "praat-parselmouth", "--with", "numpy", "python", "-c", pyCode],
  { input: JSON.stringify(items), encoding: "utf8", stdio: ["pipe", "inherit", "inherit"] },
);

if (res.error) {
  console.error("Không chạy được uv:", res.error.message);
  process.exit(1);
}
process.exit(res.status ?? 1);
