# /// script
# requires-python = ">=3.11"
# dependencies = ["pyarrow", "soundfile", "numpy"]
# ///
"""Rút tiếng từ hai bộ dữ liệu mở ra dạng scripts/do-giong.ts đọc được: uv run scripts/do-giong.py <thư mục>

Trong thư mục cần có sẵn hai tệp tải từ Hugging Face:
  so.parquet     mispeech/speechocean762, data/test-00000-of-00001.parquet: người học, có người chấm từng âm
  libri.parquet  openslr/librispeech_asr, all/test.clean/0000.parquet: người bản xứ đọc sách
"""
import io
import json
import random
import sys

import numpy as np
import pyarrow.parquet as pq
import soundfile as sf

folder = sys.argv[1]
for name, limit in (("so", 500), ("libri", 200)):
    rows = pq.read_table(f"{folder}/{name}.parquet").to_pylist()
    random.Random(7).shuffle(rows)
    kept, sounds, at = [], [], 0
    for row in rows:
        pcm, rate = sf.read(io.BytesIO(row["audio"]["bytes"]), dtype="float32")
        assert rate == 16000
        if name == "libri" and not 2 < len(pcm) / rate < 9:
            continue
        kept.append({**{k: v for k, v in row.items() if k != "audio"}, "at": at, "n": len(pcm)})
        sounds.append(pcm)
        at += len(pcm)
        if len(kept) == limit:
            break
    np.concatenate(sounds).astype("<f4").tofile(f"{folder}/{name}.f32")
    with open(f"{folder}/{name}.json", "w", encoding="utf8") as f:
        json.dump(kept, f, ensure_ascii=False)
    print(name, len(kept), "câu", round(at / 16000 / 60, 1), "phút")
