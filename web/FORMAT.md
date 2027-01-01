# Files of the browser model

Made by `tools/export_web.py` from one dump of `office.blend` (`build/soup.*`) and the bake (`build/bake/`). Never edited by hand. Metres in three.js axes: x east, y up, z south (= plan millimetres / 1000, y of the plan is z).

`web/data/scene.json`

| Key | Content |
|---|---|
| `fingerprint` | of the dump. The exporter stops if light maps or textures belong to another one |
| `grid` | `at`, `step`: position = at + code x step, one common grid for all pieces that are not chairs. `step` is 0.4 mm, so two layers need at least 1 mm between them, else they flicker |
| `lod` | `[5.5, 12]`: from these distances in metres on, a piece is drawn in its second and third level |
| `look` | copy of `model/look.json`: states day, sunset, night, view |
| `sun` | `dir` points to the sun (x east, y up, z south), `light` = what arrives on a surface that faces it, divided by pi. Written by `tools/bake.py`; the day bake holds the sun only after its first bounce |
| `files` | `{name: {file, bytes, packed}}`, gzip files of arrays, one per region and one each for chairs and their light |
| `regions` | 14 names. A piece lies in the file of its region |
| `rooms` | reflection rooms: `id`, `cells`, `min`, `max` (box), `at` (place of the probe), `ev` per state. Their number is the room number everywhere; 63 = none, 255 = outside |
| `cells` | 40 rooms and open areas of the plan: `id`, `room`, `region`, `zone`, `ceil`, `ring` |
| `zones` | light maps: `day`, `lamps`, `small_day`, `small_lamps` (EXR) |
| `materials` | sets of pictures, each a picture of its own: `kind` (solid, leaf, screen, glass), `color`, `nr`, `cover`, `cut`, `normal` (scale), `spec`, `metal` |
| `chunks` | pieces, see below |
| `movers` | doors and flaps: `hinge` (`at`, `axis`, `turn` in radians) or `slide` (`by`), `rest`, `click`, `name`, `pair`, `box` in the shut place |
| `models` | chairs and sofas: `parts` are pieces with their own grid (`at`, `step`), `low` is one piece without pictures with three levels `lod` for the distance |
| `seats` | 91 places: `model`, `at`, `turn` (about y), `room`, `cell`, `first` (first light point) |
| `seatlight` | light of all chair points, see below |

**Piece:** `file`, `form`, `mat` (number in `materials`), `uv` (range of the codes), `v`, `i`, `wide` (index 32 bit), `at` (byte offset of every array), `zone`, `box`, `rects` (`[x0, z0, x1, z1, cell]`, for hiding what walls cover; for movers the floor they sweep plus 0.2 m), `lod` (`[[start, count] x 3]`: three ranges of the index over the same corners), flags `mirror` (polished floor), `ceiling`, `movers` (moves), `plan` (closes wall tops in the 3D plan view), `echo` (coarse copy of a region without pictures, for the mirror image in the floor while the visitor moves).

Levels exist only for pieces with light per corner. Pieces with light maps, glass, leaves and plan caps are always drawn in full. Largest error of the levels: 0.3, 3 and 6 mm; chairs 1.8, 5 and 14 mm; coarse copies 13 mm.

**Arrays.** Each array is stored as difference to the vertex before, split into byte planes component by component (`v` bytes of component 0 low, `v` bytes component 0 high, component 1 low ...). Padding to 4 bytes.

| Name | Type | Meaning |
|---|---|---|
| `pos` | uint16 x 4 | position codes; 4th: room + 64 x (mover + 1). Chairs: 0 |
| `nor` | int16 x 2 | octahedral normal, stored as uint16 |
| `uv` | uint16 x 2 | picture coordinates / 65535 x `uv`. v runs down (pictures with `flipY = false`), so the y of the normal map is negated |
| `tint` | uint8 x 4 | with pictures: rgb = (code / 255)² x 6 times the picture, a = roughness factor / 2. Without: rgb = (code / 255)² is the colour |
| `rm` | uint8 x 4 | without pictures: roughness, metal, emission (0 none, else 2^(code / 16 - 8) times the colour), specular level. Glass: 0 clear, 1 film, 2 window, 3 silver mirror; room in front (side of the normal); room behind |
| `uv1` | uint16 x 2 | light map coordinates |
| `day`, `lamps` | uint32 | light per corner, RGB9E5, irradiance / pi. Movers: also `day1`, `lamps1` for the open place |
| `pid` | uint32 | chairs: number of the light point, counted from `first` of the seat |
| `index` | uint16 or uint32 | triangles |

Forms: `tex_lm`, `pal_lm` (light map), `tex_vx`, `pal_vx` (light per corner), `glass`, `seat_tex`, `seat_pal`.

**`seatlight`:** file, number of points `n`, width `w` and height `h` of the texture, `first` per seat, and for `day` and `lamps` the byte offsets `at` of three planes and the brightest point `top` per seat. One byte each per point: root of the share of `top`; red and blue as share of the brightness in 64ths.

Light maps and light per corner hold irradiance / pi without the surface colour. Window glass (factor .85 on daylight) is already in both. Glowing faces have no light and carry their emission.
