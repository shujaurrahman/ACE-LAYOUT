"""Trial only: eight white cards under known lux in a closed black box, to read the tone curve of the picture."""
from kit import *
LUX = [12.5, 25, 50, 100, 200, 400, 800, 1600]
def build():
    out = []; p = Part("CAL_CARDS", coll="CEILING")
    for i, e in enumerate(LUX):
        x = 40000 + i * 1200; p.add("paint_plain", flat([x - 300, -300, x + 300, 300], 10), light="vx")
        w = Part(f"CAL_BOX{i}", coll="CEILING"); w.add("gap_dark", wall((x - 590, -590), (x - 590, 590), 0, 3000), wall((x + 590, 590), (x + 590, -590), 0, 3000), wall((x + 590, -590), (x - 590, -590), 0, 3000), light="vx"); out.append(w)
        out.append(Lamp(f"CAL_{i}", "area", (x, 0, 2010), e * math.pi * 4, kelvin=4300, size=(60, 60)))
    w = Part("CAL_ROOM", coll="CEILING"); w.add("gap_dark", *[m.flip() for m in [box(39000, -700, -5, 49500, 6500, 3300, bevel=0, skip="")]], light="vx"); out.append(w)
    return [p] + out
