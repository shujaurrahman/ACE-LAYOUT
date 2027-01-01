"""Build the geometry modules, without Blender.
    .venv/bin/python model/make.py                 every module
    .venv/bin/python model/make.py reception work  only these
Writes build/model/<module>.npz + .json (for Blender) and .bin (for tools/preview.mjs), and prints what breaks a rule."""
import importlib, os, sys, time, json
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, plan as pl, check
ALL = ["shell", "floors", "ceilings", "reception", "collab", "conference", "work", "cabins", "meeting", "cafe", "toilets", "service", "plants"]


def build(mod):
    t = time.time(); m = importlib.import_module(mod); out = os.path.join(check.OUT, mod); os.makedirs(check.OUT, exist_ok=True); s = kit.save(m.build(), out); ix, a = check.load(mod)
    tmp = f"{out}.{os.getpid()}.bin.tmp"
    with open(tmp, "wb") as f:                                                                 # P, N, UV, T as float32, face after face
        for k in ("P", "N", "UV", "T"): f.write(a[k].astype("<f4").tobytes())
    os.replace(tmp, out + ".bin")
    print(f"{mod}: {s['parts']} parts, {s['lamps']} lamps, {s['tris']} triangles, {time.time() - t:.1f} s"); return ix, a


if __name__ == "__main__":
    mods = sys.argv[1:] or [m for m in ALL if os.path.exists(os.path.join(pl.ROOT, "model", m + ".py"))]; n = 0
    for m in mods:
        ix, a = build(m); big = sorted(ix["parts"], key=lambda p: -sum(i["n"] for i in p["items"]))[:4]; print("   largest:", ", ".join(f"{p['name']} {sum(i['n'] for i in p['items'])} faces" for p in big))
        r = check.rules(m, ix, a); n += len(r)
        for b in r: print("   RULE", b)
        n += check.report([(m, ix, a)], 12)
    print("MAKE", "OK" if not n else f"{n} things to fix"); sys.exit(1 if n else 0)
