# Contract for everyone who builds geometry

We build a finished, photoreal corporate office (level: ₹200 to 300 crore headquarters, photographed for a design magazine). You write one or two Python modules. They describe real things in real sizes. One script puts them into Blender, bakes real light and exports them to the browser. The camera stands at 1.60 m and walks past everything at arm's length.

**You are finished when your own preview pictures look like a real, expensive, finished room, not like a 3D model of one.** A box with a colour is never finished. Ask of every object: how is it made, where are its joints, edges, feet, fixings, cables, gaps?

## 1. Files and commands

```
export PATH=/opt/homebrew/bin:$PATH
.venv/bin/python model/make.py reception            # build your module, checks the rules. Must end with MAKE OK
.venv/bin/python model/check.py                     # all built modules together. Must end with CHECK PASS for your parts
node tools/preview.mjs OUT.png --eye=9300,15200,1600 --look=11700,13500,1300 --mods=shell,floors,ceilings,reception
     [--fov=65] [--size=1400x800] [--cut=2500] [--ortho=6000] [--only=TEXT] [--open=0..1] [--samples=56] [--plan=1]
```

- The preview light is simple (soft light from everywhere, no lamps, no glass reflections). Judge shape, proportion, joints, texture size and contact in it, not the light. `--samples=16` is a quick look. One preview at a time.
- If your module file exists already, an earlier helper was interrupted: read it, build it, look at it and go on from there.
- Eye and look are plan mm. Save pictures only in the scratch folder named in your task, never in the project.
- Write only the files named in your task. Read everything. If you need a change in `kit.py`, `plan.py`, `check.py`, `materials.json` or another module, say so in your final report; do not edit them. (New material names: use an existing name and report the wish.)
- **Never start Blender. Never run git commands that change something. Nothing is uploaded.**
- Numbers about the drawing come only from `model/plan.py` (it reads `plan/ace_plan.json`). Never type a drawn coordinate that plan.py can give you, never change a drawn size.

## 2. Interface

```python
from kit import *            # geometry, see the docstrings in model/kit.py
import plan as pl            # the drawing

def build():
    return [Part, Lamp, …]
```

Units: plan millimetres. **x to the east, y to the SOUTH, z up** from the finished floor. A facing "N" means towards smaller y.

- Collections: SHELL GLASS DOORS CEILING FURNITURE PLANTS DETAIL, and PLANVIEW for faces that only the 3D plan view from above shows.
- `Part(name, id=None, coll="DETAIL", move=None, stand_in=False).add(material, mesh, …, light="auto")`. One Part = one thing (a desk, a lamp, a door leaf). Names are unique in the whole project: start them with your area (`REC_…`, `CONF_…`).
- `Part.at(x, y, facing)` puts a thing that was modelled around (0, 0) looking south.
- `move=hinge(…) | flap(…) | slide(…)`: anything that opens in reality opens here: drawers, cabinet doors, fridge, doors. Model it shut. Each moving piece is its own Part with its inside behind it (a drawer box, shelves).
- `Lamp(name, kind, at, lumen, kelvin, …)` is the light source for Cycles, one for each real luminaire or per 3 m of a long line. The glowing face you see is a Part with a `glow_` material. Put area lamps 5 mm in front of the glowing face.

`plan_id` (`Part(id=…)`): exactly the drawn items, at exactly the drawn footprint (furniture may not differ by more than a few mm). Everything that is not drawn has no id. The id part must be the piece itself, not its lamp or its cushions.

## 3. Rules the checker enforces

1. Things that are not drawn stand only on drawn pieces, inside their footprint, or within 45 mm of a wall. Pictures, screens and wall lamps that hang entirely above 900 mm may stand 120 mm off a wall. Things that hang from the ceiling belong to `coll="CEILING"`.
2. Nothing below 2 m comes closer than 250 mm to the camera route (`pl.tour_line()`).
3. **No two faces in the same place.** They flicker and turn black. If a thing touches another one, leave the hidden face out (`skip="B"` …) or keep at least 1 mm distance. Never model a surface behind another surface.
4. All faces outwards, no faces without area.
5. Only material names from `model/materials.json`.

## 4. What makes it cheap or expensive

| Light class | For | How |
|---|---|---|
| `lm` lightmap | large, quiet, flat faces: floors, walls, ceilings, table tops, cabinet sides | `auto` picks it when a flat patch is larger than about 0.06 m² and wider than 140 mm |
| `vx` light per corner | everything small, round, ribbed, soft | faces are cut to 250 mm by itself. Where a soft shadow must be visible on such a thing, give it more corners |
| `none` | glowing faces and glass | |

- Large flat patches (over 1 m²) stay one clean rectangle or polygon each and at most 12 m long. No bevels on walls, floors and ceilings.
- Every edge of furniture that can be seen has a bevel of 1.5 to 3 mm (kit default 2). Soft things are round and full (`cushion`), with seams or piping.
- Triangles: a desk with everything on it 2,500; a sofa 12,000; a cabin complete 25,000; reception 60,000; collab 60,000; conference 60,000; a planter with plants 12,000. Spend them where the eye goes.
- No hidden geometry: no undersides on the floor, no backs against walls, no insides that never open.

## 5. Materials and texture direction

`model/materials.json` is the list. `UV` is in real metres, so textures always have their true size. `grain="x"|"y"|"z"` sets the direction of wood grain, of brushed metal and of fabric: grain runs along the longest side of a board, vertical on doors, fluted fronts and wall panels. `key=` gives a piece its own cut of the texture: neighbouring boards must never show the same grain, except where a veneer runs on over a joint on purpose. `Mesh.vary(.03, key)` gives slabs, boards and tiles a slight difference in tone.

`color` in the list is the average colour the surface has in the end; the map only adds the pattern. Pictures and screens use `picture()` (UV 0 to 1). Plants and props bring their own list `model/materials_plants.json`.

Dark metals (`bronze`, `metal_dark`) are painted dark non-metals. Only `bronze_brushed`, `steel`, `chrome` are metals: use them for small, fine things, they show only reflections.

## 6. The look in numbers

Calm, exact, expensive through restraint. Warm white plaster, honed light limestone, smoked oak veneer (fluted in the hero places), bronze-black metal, and deep teal only on the booths, a few cushions and one wall.

| Detail | Size |
|---|---|
| Ceilings | `pl.ceiling(room)`: 2700, reception and collab 3000, conference 2850, toilets and service 2400 |
| Shadow gap | gypsum ends 15 mm before every wall; dark ground 20 mm higher |
| Skirting | bronze, 60 high, 8 thick, not at doors, glass and clad walls |
| Glass partitions | bronze frame 75 deep: floor and head channel 40, end posts 30, mullions 25 at most 1250 apart; one 12 mm pane in the middle; transom at the door head 2400 |
| Privacy band | z 850 to 1450, `glass_band`, one sheet 1 mm in front of the pane (it carries fine frosted lines) |
| Glass doors | jamb 50 (so that an open leaf stands clear of the wall), leaf stiles 45 x 40, bottom rail 90, pull bar Ø18 z 800 to 1400 standing 28 off the leaf, 3 hinges, lock |
| Timber doors | leaf 44, smoked oak, flush in a 35 mm bronze frame, lever handle at 1050, 3 hinges, door stop, 4 mm gaps |
| Desk tops | 720 to 740 high, 25 thick; reception front 1100 |
| Lines of light | 60 mm wide, opal, flush in the ceiling with a 4 mm rim |
| Joints | stone 2 mm (drawn by the material), wall slabs 3 mm, veneer panels 4 mm with a dark ground |

### Who builds what

- **shell.py**: walls, columns, curve, corner fillets, windows (reveals, frames, sills, blinds, glass), glass partitions, all doors D1 to D20, skirting, switches, exit signs, `PLANVIEW` caps.
- **floors.py**: every floor, rugs, bronze strips, thresholds, door stops.
- **ceilings.py**: every ceiling with everything recessed in it, the collab coffer with its baffles, the desk pendants and baffles, and their lamps.
- **reception.py**: lifts (portals, leaves, cars, call panel), reception, waiting corner. Ring pendant over the lounge, letters.
- **collab.py**, **conference.py** (with its pendant), **work.py**, **cabins.py**, **meeting.py**, **cafe.py**, **toilets.py**, **service.py**, **plants.py**: the furniture and wall cladding of their areas.
- Chairs and the two Orten sofas are makers' files and are placed by a script. Leave their places free (`pl.FURN[id]["center"]`).

`pl.WALL_FINISH` gives the wall material of a room (plaster where nothing is listed). `pl.door_leaves(id)` and `pl.leaf_rect(leaf, open)` give the door leaves: nothing may stand where a leaf swings or rests. `gap_dark` is the dark ground in shadow gaps and open joints, `fabric_blind` the roller blind.

`pl.CLAD` lists the wall surfaces an area module covers completely. There the shell builds neither the wall face nor a skirting; the area module builds the visible surface, at most 40 mm in front of the wall line, including what closes its edges.

### Floors

Limestone 1200 x 1200. Lift lobby and reception: one grid with origin (7898, 11656), `limestone_entry`. Passages and aisles: origin (12545, 2994), `limestone`. Carpet tiles 500 x 500 in the desk zones, origin at the corner of each zone. A 3 mm bronze strip where carpet meets stone. Rugs are 10 mm thick with a rounded edge; the floor is cut out under them.

### Light

Warm and layered, never one flat brightness. Working areas 4000 K, everything else 3000 to 3500 K.

- **The unbroken line:** passage north y = 3594 from x = 400 to x = 13144.5, there south along x = 13144.5 to y = 19199.5, there it meets the line of passage south (x = 3900 to 17600). 3500 K, about 1,800 lm per metre.
- Lift lobby: a line on the axis y = 12852 (x 2800 to 7500) that leads to the reception, a wall-washer slot along the north wall, small downlights in front of the lift doors.
- Wall washers (`Lamp(kind="ies", ies="wallwasher_3000k")`): aimed straight down, the lit wall lies to the RIGHT of `along`, the same rule as `kit.wall()`. Example: `along=(1, 0, 0)` (east) lights the wall to the south of the lamp. Put them about 700 to 900 mm from the wall and about as far from each other.
- Reception: a 150 mm slot along the brand wall that grazes the stone from above, small 29° downlights over desk and lounge.
- Desks: linear pendants 4000 K, underside at 2050, about 3,000 lm per metre, half up, half down; between them felt baffles 200 high, 24 thick, at z 2420 to 2620.
- Collab: coffer 3000 in the shape of the rug, light hidden in its edge, felt baffles 250 high that follow the outline of the rug.

## 7. What gave other computer pictures away

Blind critics named these: flat light on furniture, smooth sofas without creases or seams, repeated patterns, weak or printed wood grain, smoky stone veins, black glass, trees like cut-outs, edges without radius, everything perfectly aligned, empty shelves and desks, objects that float or sink, missing sockets, cables, hinges and handles, no trace of people. Put a few calm signs of life where they belong: a jacket is too much, a notebook, a cup, a pair of glasses, a book left open are right. Nothing dirty, no readable invented names, no logos.

Turn small loose things by a few degrees (`rng(key)`), never big ones.

## 8. Before you say that you are finished

1. `make.py` for your module says MAKE OK, `check.py` shows nothing with your parts.
2. You looked at at least six preview pictures of your finished area: two from the eye height of a visitor, two close-ups at 1 m distance, one from above (`--ortho --cut`), one of what you are least sure of. You wrote down what looked artificial or poor, fixed it and looked again. At least three rounds.
3. Your final report says in a few lines: what you built, which preview pictures show it (full paths), the triangle count, what is still weak, and wishes for other modules.
