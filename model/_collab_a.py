import sys; sys.path.insert(0, "/private/tmp/claude-501/s/485749748325/scratchpad/collab/sim")
from t1 import *
from gltf import reduce
def build():
    R = []
    out, it, ib, N = boxcover(642, 446, 190, (14, 14, 50, 50), key=("seat", 5), ease=.032, seam=.045, corner=.05, stiff=.22, puff=34, D=110, dents=((330, 235, 150, 12),)); a, b = fine(out, it, ib); a.smooth(75); b.smooth(75); print("fine", a.tris, b.tris)
    for n, (sa, sb, soft) in enumerate(((1, 1, 0), (.17, .1, .02), (.17, .1, .2))):
        p = Part(f"T{n}"); q = [(m if s == 1 else reduce(m, s, softness=soft)).copy() for m, s in ((a, sa), (b, sb))]; print(n, [m.tris for m in q]); p.add("fabric_sand", *[m.move(13000 + 760 * n, 12000, 200) for m in q], light="vx"); R.append(p)
    return R
