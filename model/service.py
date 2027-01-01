"""service.py : what the stair still needs. floors.py has built both flights, the landings, the divider and the handrail of the flight that goes up;
the flight that goes down has none. Here it gets the same one. The other service rooms stay empty: the drawing shows nothing in them."""
from kit import *
import plan as pl

RISE = 150                                                   # as in floors.py
OFF = 62                                                     # middle of the rail from the wall, as on the other flight


def build():
    s = pl.STAIR; xs = s["treads_x"]; x0, x1, n = xs[0], xs[-1], len(xs); deep = (x1 - x0) / (n - 1); fall = n * RISE; y = s["flight_down"][1]; yr = y + OFF; xe = x0 - deep
    p = Part("SERVICE_STAIR_RAIL", coll="SHELL")
    p.add("metal_dark", tube(bend([(x1 + 300, yr, 900), (x1, yr, 900), (xe, yr, 900 - fall), (xe - 300, yr, 900 - fall)], 60, 4), 20, 12), light="vx")
    for k in range(4):                                       # brackets, lined up with those of the other flight
        x = x1 + (x0 - x1) * (k + .5) / 4; z = 900 - fall * (x1 - x) / (x1 - xe)
        p.add("metal_dark", tube(bend([(x, y + 1, z - 70), (x, yr, z - 70), (x, yr, z - 18)], 25, 3), 6, 6), light="vx")
    return [p]
