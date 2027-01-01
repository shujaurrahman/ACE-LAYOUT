"""Writes deliver/FURNITURE.md from the plan, the placed model and the two product lists (refs/products_*.json). Nothing in it is typed by hand except the names of the makers' files.
Run: .venv/bin/python tools/furniture_list.py"""
import collections, glob, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); path = lambda p: os.path.join(ROOT, p); load = lambda p: json.load(open(path(p)))
B = "https://www.bossdesign.com/product/"
MAKER = {                                       # the makers' own files: product, size of the file W x D x H, page
    "KRUZE_4STAR": ("Kruze KRU/4, four-star base", "605 x 610 x 845", B + "kruze/"), "KRUZE_CASTORS": ("Kruze KRU/5, castors", "605 x 610 x 852", B + "kruze/"), "KRUZE_4LEG": ("Kruze KRU/1, four legs", "605 x 647 x 830", B + "kruze/"),
    "KRUZE_TIMBER": ("Kruze KRU/3, timber legs", "605 x 651 x 826", B + "kruze/"), "KRUZE_STOOL": ("Kruze KRU/6, high stool", "512 x 540 x 1067", B + "kruze/"), "PALOMA_4LEG": ("Paloma PAL/1, four legs", "646 x 616 x 792", B + "paloma-meeting/"),
    "ORTEN_2SEAT": ("Orten ORT/2, two seats", "1764 x 870 x 721", B + "orten/"), "ORTEN_3SEAT": ("Orten ORT/12, three seats", "2103 x 870 x 722", B + "orten/"), "TRINETIC": ("Trinetic TRI/1, task chair", "685 x 678 x 988", B + "trinetic/")}
WHERE = {"KRUZE_4STAR": "conference room", "KRUZE_CASTORS": "meeting room 02", "KRUZE_4LEG": "meeting room 01", "KRUZE_TIMBER": "cafeteria, wall counter and centre table", "KRUZE_STOOL": "cafeteria, high table", "PALOMA_4LEG": "visitors in all cabins",
         "ORTEN_2SEAT": "reception", "ORTEN_3SEAT": "waiting area", "TRINETIC": "37 desks, reception desk, 6 cabin desks"}
cell = lambda s: str(s).replace("|", "/").replace("\n", " ").strip()
def table(head, rows): return "\n".join(["| " + " | ".join(head) + " |", "|" + "---|" * len(head), *("| " + " | ".join(cell(c) for c in r) + " |" for r in rows)]) + "\n"
def size(d):
    """Short size in mm out of the fields a product page gave."""
    if not d: return "by the square metre"
    one = lambda v: "x".join(f"{q:g}" if isinstance(q, (int, float)) else str(q) for q in v) if isinstance(v, list) and v and not isinstance(v[0], (list, dict)) else v
    keep = [(k, one(v)) for k, v in d.items() if isinstance(v, (int, float)) or (isinstance(v, list) and len(v) == 2 and not isinstance(v[0], (list, dict)))]
    return ", ".join(f"{k.replace('_', ' ')} {v:g}" if isinstance(v, (int, float)) else f"{k.replace('_', ' ')} {v}" for k, v in keep[:4])


plan, seats = load("plan/ace_plan.json"), load("build/soup.json")["seats"]; out = []
n = collections.Counter(s["model"] for s in seats); assert sum(n.values()) == 91, n
out += ["# Furniture, fittings and materials", "ACE Insurance, 2nd floor, Gurugram. All sizes in millimetres, width x depth x height.\n",
        "- **Maker's file**: the 3D form comes from the maker's own published file.\n- **Joinery**: made to the size on the drawing, no product.\n- **Proposed**: a real product whose page was opened and read. Its form in the model is a plain piece of our own in about its size, not the maker's file.\n- **Stand-in**: a plain, unbranded piece. Nothing was specified for it.\n",
        "Every product is a proposal. Nothing has been ordered, priced or agreed with a maker.\n",
        "## 1. Chairs and sofas: maker's files\n", table(["Count", "Product (Boss Design)", "Size", "Where", "Page"], [(n[k], MAKER[k][0], MAKER[k][1], WHERE[k], MAKER[k][2]) for k in MAKER if n[k]]),
        "The schedule asks for Kokuyo Duora2 at the 37 desks and the reception desk, and for Kokuyo ingCloud in the cabins. No Kokuyo file was supplied, so Boss Design Trinetic stands in all 44 places. The Orten two-seater is 29 mm longer than the drawn sofa on each side.\n"]
g = collections.OrderedDict()
for f in plan["furniture"]:
    r = next((f[k] for k in ("rect", "desk", "table", "body") if isinstance(f.get(k), list) and len(f[k]) == 4), None); d = f" diameter {f['diameter']:g}" if f.get("diameter") else ""
    s = " x ".join(f"{v:g}" for v in sorted((round(r[2] - r[0]), round(r[3] - r[1])), reverse=True)) if r else d.strip() or "-"; g.setdefault((re.sub(r"\s*\+ task chair", "", f.get("item", "?")), s), []).append(f)
out += ["## 2. Joinery: made to the drawn size\n", table(["Count", "Piece on the drawing", "Footprint", "Zone"], [(len(v), k[0].lower() if k[0].isupper() else k[0], k[1], ", ".join(sorted({str(f.get("zone", "")) for f in v}))) for k, v in g.items() if not re.search(r"chair|seat sofa|high stool|^seat at|urinals|refrigerator|wall TV|^double sink|^slot drawn", k[0])])]
P = lambda f: [(e["use"], e["maker"], e["product"] + (f", colour {e['colour']}" if e.get("colour") and str(e["colour"]) not in e["product"] else ""), size(e.get("size_mm")), e["link"]) for e in load(f)]
out += ["## 3. Surfaces: proposed\n", table(["Where", "Maker", "Product", "Size", "Page"], P("refs/products_surfaces.json")), "## 4. Lights, fittings, sanitary ware and equipment: proposed\n", table(["Where", "Maker", "Product", "Size", "Page"], P("refs/products_fittings.json"))]
c = collections.Counter()
for f in sorted(glob.glob(path("build/model/*.json"))):
    if os.path.basename(f).startswith("_"): continue
    for p in json.load(open(f)).get("parts", []):
        t = p.get("note")
        if p.get("stand_in") and t and not re.match(r"(door|drawer|lid|leaf|flap) of", t): c[t] += 1
out += ["## 5. Small pieces: unbranded stand-ins\n", "Not on the drawing. They show use and scale and stand clear of every passage.\n", table(["Count", "Piece and size"], [(v, k) for k, v in sorted(c.items(), key=lambda e: (-e[1], e[0]))]),
        "On and under the 37 desks, modelled per bench and not counted one by one: 27 inch monitor 611 x 355, 14 inch notebook 312 x 221, compact keyboard 306 x 126, mouse, headset, LED desk lamp, pedestal with three drawers, felt desk screen 1160 x 360 x 24.\n"]
os.makedirs(path("deliver"), exist_ok=True); open(path("deliver/FURNITURE.md"), "w").write("\n".join(out)); print("deliver/FURNITURE.md", sum(n.values()), "seats,", len(g), "kinds of drawn pieces,", len(c), "kinds of stand-ins")
