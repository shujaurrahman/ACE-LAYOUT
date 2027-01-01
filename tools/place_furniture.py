"""Swap the grey stand-ins for the makers' real models, at the drawn centre and facing the drawn way.

  <blender> -b build/shell.blend --python-exit-code 1 -P tools/place_furniture.py -- plan/ace_plan.json build/furniture.blend build/office.blend

Add "WEB" at the end to place the light browser copies. Each line of USE names the models in order of preference:
the first one that is in furniture.blend is used. If none is there, the stand-in stays.
"""
import bpy, json, math, os, re, sys
args = sys.argv[sys.argv.index("--") + 1:]; P = json.load(open(args[0])); web = "_WEB" if args[3:] == ["WEB"] else ""
USE = [(r"CONF-CHAIR-\d+", ["KRUZE_4STAR"]), (r"M2-CHAIR\d", ["KRUZE_CASTORS"]), (r"M1-CHAIR\d", ["KRUZE_4LEG"]), (r"CAFE-[AB]\d", ["KRUZE_TIMBER"]),
       (r"CAFE-C\d", ["KRUZE_STOOL"]), (r".*CABIN-\d+-VISITOR\d", ["PALOMA_4LEG"]), ("REC-SOFA", ["ORTEN_2SEAT"]), ("WAIT-SOFA", ["ORTEN_3SEAT"]),
       (r"WS\d+_CHAIR|REC-CHAIR", ["DUORA2", "TRINETIC"]), (r".*CABIN-\d+-CHAIR", ["INGCLOUD", "TRINETIC"])]
TURN = {"S": 0, "E": 90, "N": 180, "W": 270}
with bpy.data.libraries.load(os.path.abspath(args[1]), link=False) as (a, b): b.collections = [c for c in a.collections if c.endswith("_WEB") == bool(web)]
have = {c.name: c for c in b.collections}; count = {}; kept = []
for f in P["furniture"]:
    if "facing" not in f: continue
    i, at = (f["id"] + "_CHAIR", f["chair_center"]) if "chair_center" in f else (f["id"], f.get("center") or [(f["rect"][0] + f["rect"][2]) / 2, (f["rect"][1] + f["rect"][3]) / 2])
    wish = next((m for p, m in USE if re.fullmatch(p, i)), None); model = next((m for m in wish or [] if m + web in have), None)
    if not model: kept += [i] if wish else []; continue
    for o in [o for o in bpy.data.objects if o.get("plan_id") == i]:
        for k in list(o.children_recursive): bpy.data.objects.remove(k)
        bpy.data.objects.remove(o)
    e = bpy.data.objects.new(i, None); e.empty_display_size = .1; e.instance_type = "COLLECTION"; e.instance_collection = have[model + web]
    e.location = (at[0] / 1000, -at[1] / 1000, 0); e.rotation_euler.z = math.radians(TURN[f["facing"]]); e["plan_id"] = i; e["product"] = model
    bpy.data.collections["FURNITURE"].objects.link(e); count[model] = count.get(model, 0) + 1
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args[2]))
print("PLACED", ", ".join(f"{n} x {m}" for m, n in count.items()), f"| stand-ins left: {len(kept)}")
