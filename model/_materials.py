"""Test fields for the materials (scratch module, will be deleted)."""
from kit import *
import plan as pl
def fields(x0, y0, names, z=1200, w=1200, h=1200, gap=60):
    out = []
    for i, n in enumerate(names):
        x = x0 + i * (w + gap); out.append(Part(f"TM_FIELD_{n}").add(n, wall((x, y0), (x + w, y0), 300, 300 + h, key=n) if False else wall((x + w, y0), (x, y0), 300, 300 + h, key=n)))
    return out
def build():
    P = []
    # floors 6 x 6 m side by side
    fl = ["limestone", "terrazzo", "carpet", "tile_stone", "screed", "rug_collab", "rug_wait"]
    for i, n in enumerate(fl):
        x = i * 6400; r = rrect(x, 0, x + 6000, 6000, 0) if False else None
        import shapely.geometry as sg
        P.append(Part(f"TM_FLOOR_{n}").add(n, flat(sg.box(x, 0, x + 6000, 6000), 0, uv="world", **({"tile": (500, 500), "turn_tiles": True, "tile_tint": .05} if n == "carpet" else {}))))
        P.append(Part(f"TM_BACK_{n}").add("plaster", wall((x + 6000, 6000), (x, 6000), 0, 2700)))
    return P
