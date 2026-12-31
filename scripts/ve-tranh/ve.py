"""Dựng tranh đất sét cho các trang học. Chạy qua ve-tranh.mjs, đừng gọi thẳng."""
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
for file, name in (("dat-set.py", "dat_set"), ("do-vat.py", "do_vat"), ("tranh.py", "tranh")):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, file)); mod = importlib.util.module_from_spec(spec); sys.modules[name] = mod; spec.loader.exec_module(mod)

out, fonts, names = json.loads(os.environ["VE_TRANH"])
kit, art = sys.modules["dat_set"], sys.modules["tranh"]
for name in names or art.TRANH:
    floor = kit.start(fonts)
    shot = art.TRANH[name](kit.Nhom())
    kit.shoot(os.path.join(out, name + ".png"), **(shot or {}))
    print("XONG", name, flush=True)
