"""Order a true Cycles picture (real lamps, daylight, makers' chairs) from the one Blender that runs on this Mac.
  .venv/bin/python tools/cycles.py OUT.png --eye=x,y,z --look=x,y,z [--fov=65] [--size=1280x720] [--samples=64] [--mods=a,b,...]
  .venv/bin/python tools/cycles.py OUT.png --view=02_reception          a camera of model/views.json
More: --time=day|sunset|night  --ev=0.5 (brighter by half a stop)  --shift=0.05 (lens shift down, share of the width)  --level (camera level)  --open=0..1 (all doors)  --only=TEXT (parts whose name contains TEXT)
Plan millimetres. --mods shows only these modules (add "chairs" for the chairs); without it everything that is built is shown."""
import json, os, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); Q = os.path.join(ROOT, "build", "queue")
def order(r, wait=3600):
    os.makedirs(Q, exist_ok=True); b = os.path.join(Q, f"{time.time():.3f}-{os.getpid()}"); open(b + ".tmp", "w").write(json.dumps(r)); os.replace(b + ".tmp", b + ".req"); t = time.time()
    while time.time() - t < wait:
        for e in (".ok", ".err"):
            if os.path.exists(b + e): s = open(b + e).read(); os.remove(b + e); return e == ".ok", s
        time.sleep(.3)
    if os.path.exists(b + ".req"): os.remove(b + ".req")
    return False, "no answer from the render server"
if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1].startswith("-h"): print(__doc__); sys.exit(0)
    o = dict((a.lstrip("-").split("=", 1) + ["1"])[:2] for a in sys.argv[2:])
    if not os.path.exists(Q + "/READY"): print("the render server is not running (build/queue/READY is missing): use tools/preview.mjs for now"); sys.exit(2)
    for k in ("eye", "look"):
        if k in o: o[k] = [float(v) for v in o[k].split(",")]
    if "size" in o: o["size"] = [int(v) for v in o["size"].split("x")]
    o["out"] = os.path.abspath(sys.argv[1]); os.makedirs(os.path.dirname(o["out"]), exist_ok=True); ok, s = order(o); print("OK" if ok else "ERROR", s); print(o["out"] if ok else ""); sys.exit(0 if ok else 1)
