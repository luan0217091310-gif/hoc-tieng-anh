# /// script
# requires-python = ">=3.11,<3.13"
# dependencies = ["torch==2.16.0", "transformers<6", "onnx", "onnxruntime", "numpy"]
#
# [[tool.uv.index]]
# name = "cpu"
# url = "https://download.pytorch.org/whl/cpu"
# explicit = true
#
# [tool.uv.sources]
# torch = { index = "cpu" }
# ///
"""Đổi mô hình nhận âm vị sang ONNX và nén còn 8 bit. Do scripts/cai-giong.mjs gọi: doi-giong.py <thư mục mô hình gốc> <tệp ra>"""
import json
import os
import sys
import warnings

import torch
from onnxruntime.quantization import QuantType, quantize_dynamic
from transformers import Wav2Vec2ForCTC

warnings.filterwarnings("ignore")
source, out = sys.argv[1], sys.argv[2]
model = Wav2Vec2ForCTC.from_pretrained(source, attn_implementation="eager").eval()


class Logits(torch.nn.Module):
    def __init__(self, inner):
        super().__init__()
        self.inner = inner

    def forward(self, input_values):
        return self.inner(input_values).logits


full = out + ".goc"
torch.onnx.export(Logits(model), (torch.randn(1, 32000),), full, input_names=["input_values"], output_names=["logits"],
                  dynamic_axes={"input_values": {1: "n"}, "logits": {1: "t"}}, opset_version=17, dynamo=False)
quantize_dynamic(full, out, weight_type=QuantType.QInt8, op_types_to_quantize=["MatMul", "Gemm"], per_channel=True)
os.remove(full)

vocab = json.load(open(os.path.join(source, "vocab.json"), encoding="utf8"))
names = [""] * model.config.vocab_size
for name, i in vocab.items():
    names[i] = name
with open(os.path.splitext(out)[0] + ".json", "w", encoding="utf8", newline="\n") as f:
    json.dump(names, f, ensure_ascii=False)
