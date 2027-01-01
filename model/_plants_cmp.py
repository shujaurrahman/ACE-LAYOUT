from kit import *
import gltf, plants
import numpy as np
SH = {"pachira": ("c", [(1, 1), (.3, .25), (.2, .15), (.14, .1)]), "calathea": ("a", [(1, 1), (.45, .2), (.3, .12), (.2, .08)]), "syngonium": ("leaves", [(1, 1), (.4, .2), (.25, .12), (.16, .08)]), "anthurium": ("a", [(1, 1), (.12, 1), (.08, 1), (.05, 1)]), "fern": ("b", [(1, 1), (.6, 1), (.4, 1), (.3, 1)])}
def build():
    out = []; y = 0
    for kind, (v, l) in SH.items():
        for k, sh in enumerate(l):
            plants.KIND[kind] = (plants.KIND[kind][0], sh, sh); plants._grown.clear(); stem, leaves = plants.grow(kind, v); p = Part(f"{kind}_{k}", coll="PLANTS"); n = 0
            for j, i in enumerate((1, 4, 7) if kind != "calathea" else (1, 3, 5)):
                f = leaves[i]; m = f.near.copy(); m.P = m.P - f.S.mean(0); m.move(0, 0, 1200); a = -f.phi - math.pi / 2; c, s = math.cos(a), math.sin(a); R = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]]); m.P = m.P @ R.T; m.N = m.N @ R.T; m.move(9000 + k * 260, 9000 + y, -j * 230); p.add(f.mat, m, light="vx"); n += m.tris
            print(kind, v, sh, "triangles per leaf", n / 3); out.append(p)
        y += 1500
    return out
