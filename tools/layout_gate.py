"""Layout gate. Plain Python 3, no packages.

  python3 tools/layout_gate.py plan/ace_plan.json build/placed.json

Compares what was really built with the measured drawing and prints one number, the layout delta.
PASS needs all of: nothing missing, layout delta under 2 %, walls / glass / columns within 10 mm,
furniture within 25 mm (loose sofas 30 mm, because a real product differs a little from the drawn block),
seats within 60 mm and facing the right way, seat counts as on the drawing.
"""
import json, math, sys
P = json.load(open(sys.argv[1])); B = json.load(open(sys.argv[2])); bad = []; rows = []
DEG = {"E": 0, "S": 90, "W": 180, "N": 270}
def rect(i, want, tol):
    b = B.get(i)
    if not b: bad.append(f"MISSING {i}"); rows.append((area(want), 0)); return
    g = b["rect"]; err = max(abs(a - c) for a, c in zip(want, g)); w = max(0, min(want[2], g[2]) - max(want[0], g[0])); h = max(0, min(want[3], g[3]) - max(want[1], g[1]))
    inter = w * h; iou = inter / (area(want) + area(g) - inter); rows.append((area(want), iou))
    if err > tol: bad.append(f"OFF {i}: {err:.0f} mm (limit {tol}) drawing {want} built {g}")
def area(r): return (r[2] - r[0]) * (r[3] - r[1])
SOLID = [w["id"] for w in P["walls"]] + [f"COL{n + 1}" for n in range(len(P["columns_600x600"]))] + [s["id"] for s in P["shafts_closed"] if "outer" in s]
FILL = [q for i in SOLID if i in B for q in B[i]["parts"]]
def wall(i, want, tol=10):
    """A wall may be built in pieces and give way to a column, so check that the drawn strip is solid and nothing sticks out."""
    b = B.get(i); out = max(0, *(max(want[0] - q[0], want[1] - q[1], q[2] - want[2], q[3] - want[3]) for q in b["parts"])) if b and b["parts"] else 0
    near = [q for q in FILL if q[0] < want[2] and q[2] > want[0] and q[1] < want[3] and q[3] > want[1]]
    nx, ny = (max(2, int((want[k + 2] - want[k]) / 40)) for k in (0, 1)); hit = 0
    for a in range(nx):
        x = want[0] + (a + .5) * (want[2] - want[0]) / nx
        for c in range(ny):
            y = want[1] + (c + .5) * (want[3] - want[1]) / ny; hit += any(q[0] <= x <= q[2] and q[1] <= y <= q[3] for q in near)
    full = hit / (nx * ny); rows.append((area(want), full))
    if not b and full < .99: bad.append(f"MISSING {i}")
    elif full < .99: bad.append(f"GAP {i}: only {100 * full:.0f} % of the drawn wall is there")
    if out > tol: bad.append(f"OFF {i}: sticks out {out:.0f} mm (limit {tol})")
def seat(i, c, face, tol=60):
    b = B.get(i)
    if not b: bad.append(f"MISSING seat {i}"); return 0
    d = math.hypot(b["origin"][0] - c[0], b["origin"][1] - c[1]); a = abs((b["yaw"] - DEG[face] + 180) % 360 - 180)
    if d > tol: bad.append(f"OFF seat {i}: {d:.0f} mm")
    if a > 12: bad.append(f"TURNED seat {i}: {a:.0f} degrees, must face {face}")
    return 1
for w in P["walls"]: wall(w["id"], w["rect"])
for n, c in enumerate(P["columns_600x600"], 1): rect(f"COL{n}", c, 10)
for g in P["glass_partitions_75"]: rect(g["id"], g["rect"], 10)
for d in P["doors"]: rect(d["id"], d["opening"], 10)
for s in P["shafts_closed"]:
    if "outer" in s: rect(s["id"], s["outer"], 10)
count = dict.fromkeys(P["seat_counts_must_match"], 0); room = {"CONFERENCE": "conference", "MEETING-01": "meeting_01", "MEETING-02": "meeting_02", "CAFETERIA": "cafeteria"}
for f in P["furniture"]:
    i = f["id"]
    if "desk" in f and "chair_center" in f: rect(i + "_DESK", f["desk"], 25); count["open_workstations"] += seat(i + "_CHAIR", f["chair_center"], f["facing"])
    elif "center" in f and "facing" in f:
        ok = seat(i, f["center"], f["facing"])
        if f["zone"] in room: count[room[f["zone"]]] += ok
        if f["item"] == "executive chair": count["cabins"] += ok
    elif "diameter" in f: r = f["diameter"] / 2; x, y = f["center"]; rect(i, [x - r, y - r, x + r, y + r], 25)
    elif "rect" in f:
        rect(i, f["rect"], 30 if "seat sofa" in f["item"] else 25)
        if i.startswith("BOOTH"): count["booths"] += i in B
for k, v in P["seat_counts_must_match"].items():
    if count[k] != v: bad.append(f"COUNT {k}: drawing {v}, built {count[k]}")
delta = 100 * (1 - sum(a * i for a, i in rows) / sum(a for a, _ in rows))
print("\n".join(bad) or "no differences outside the limits"); print("seats", count)
print(f"LAYOUT DELTA {delta:.2f} %  ({len(rows)} footprints)  ->  {'PASS' if not bad and delta < 2 else 'FAIL'}"); sys.exit(0 if not bad and delta < 2 else 1)
