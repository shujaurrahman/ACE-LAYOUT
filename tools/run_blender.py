"""Run a Blender job in the queue of the picture server (one Blender at a time), or directly when the server is not running.
  .venv/bin/python tools/run_blender.py office      build/office.blend new, measured, gate
  .venv/bin/python tools/run_blender.py -- <blender arguments>"""
import os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "tools")); import cycles
def run(a, wait=6 * 3600):
    if os.path.exists(cycles.Q + "/READY"): return cycles.order({"run": a}, wait)
    p = subprocess.run(["blender"] + a, cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env={**os.environ, "PATH": "/opt/homebrew/bin:" + os.environ["PATH"]}); return p.returncode == 0, p.stdout[-6000:]
def show(s, words=None): print("\n".join(l for l in s.split("\n") if l.strip() and (words is None or any(w in l for w in words))))
if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["office"]:
        ok, s = run(["-b", "build/shell.blend", "--python-exit-code", "1", "-P", "tools/build_office.py", "-P", "tools/place_furniture.py", "-P", "tools/dress_office.py", "--", "plan/ace_plan.json", "build/furniture.blend", "build/office.blend"]); show(s, None if not ok else ["OFFICE", "PLACED", "parts,", "repaired", "rror"])
        if not ok: sys.exit(1)
        ok, s = run(["-b", "build/office.blend", "--python-exit-code", "1", "-P", "tools/measure_scene.py", "--", "build/placed.json"]); show(s, ["MEASURED", "rror"])
        if not ok: sys.exit(1)
        sys.exit(subprocess.run([sys.executable, "tools/layout_gate.py", "plan/ace_plan.json", "build/placed.json"], cwd=ROOT).returncode)
    ok, s = run(a[1:] if a[:1] == ["--"] else a); show(s); sys.exit(0 if ok else 1)
