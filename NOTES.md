# Notes: decisions and why

Newest at the bottom of each section. Facts about the drawing are in `plan/ace_plan.json`, not here.

## Machine

- The brief says MacBook Air M1. This Mac is an Apple M5 (10 CPU and 8 GPU cores, 16 GB). The limits of section 7 (250 draw calls, 1.2 million triangles, 80 MB) stay as they are.
- Blender 5.3.1, Node 26.15.1, ffmpeg 9.1 and Open Image Denoise come from Homebrew. An older Node is first in the normal PATH, so start with `export PATH=/opt/homebrew/bin:$PATH`.
- The Desktop folder is synced to the owner's own iCloud Drive by macOS, and the disk is 96 % full, so "Optimise Mac Storage" takes files away while we work (`find DIR -type f -flags +dataless` shows them; scripts then stop with `TimeoutError: [Errno 60]`). Generated folders are therefore named `NAME.nosync` with a link `NAME` beside them: done for `build` and `web/data`. Nothing of the owner's was moved.
- Every Blender script that renders uses `tools/metal_gpu.py`. It switches Metal on, prints the device and stops if there is none.
- Measured on the white model: still 960 x 540 with 64 samples 3.2 s (16.6 s the first time), bake 2048 x 2048 with 64 samples 13.4 s. The real scene is slower and is timed again before the final bake.

## Way of building

- **Geometry is written in plain Python, without Blender** (`model/`). The modules work in plan millimetres (x east, y south, z up). One Blender script then puts everything into `build/office.blend`. Reason: only one Blender job may run at a time, but helpers can write and check their modules in parallel.
- `build/office.blend` stays the only master. Everything for the browser is exported from it by script.
- Walls, columns, glass and doors keep the drawn footprint exactly and carry the `plan_id`. Panels, stone and skirting are extras in front of them and carry none.
- What several modules must agree on stands in `model/plan.py`: `CLAD` (wall surfaces an area module covers completely), `WALL_FINISH`, `JAMB`, `LEAF`, `door_leaves()`, `leaf_rect()`. Rules for all builders: `model/CONTRACT.md`.
- Nothing loose stands on free floor. Only drawn pieces stand there; extras sit on drawn pieces or flat on walls.
- No surface behind another surface. Ceilings end at the inside outline. Large flat slabs keep sharp corners; bevels are for furniture and edges.
- Letters are cut from Jost (SIL Open Font License, `assets/fonts/`). Plain letters, no logo.
- The chain in full: `model/make.py` (raw geometry) > `model/pack.py` (lightmap places, zone and cell of every face, moving parts to light per corner) > `tools/run_blender.py office` (one Blender run: builds `office.blend`, places the makers' models, dresses them, measures, runs the gate) > `tools/soup.py` (dumps `office.blend` once, in a fixed order, with a fingerprint) > `tools/bake.py` > `tools/lightmaps.py` > `tools/export_web.py` > `web/build.mjs`. Bake and export read the same dump, so light and geometry always belong together.
- The layout delta of the finished model is 0.50 % instead of 0.14 %. What it consists of (share in %): reception sofa 0.107 (the product is 29 mm longer on each side), conference TV front 0.050 (22 mm further back in its niche), toilet cubicles 0.039 + 0.039 + 0.013 + 0.013 (their panels follow the panel lines of the drawing at x 1112 and 2116), waiting sofa 0.028, conference benches 0.011 each, reception desk 0.005, desk joints of 2.4 mm 0.004 each; the rest are the frames of the real doors inside the drawn openings. Nothing has moved. Door casings, panels and open leaves are extras without `plan_id`.
- **Chairs for the browser** are made by `tools/soup.py` from the makers' full models, not from the `_WEB` copies the brief names: those were cut so far that seat shells looked faceted. Three levels each (TRINETIC 10,841 triangles > 6,323 / 2,726 / 1,119). The full models are used for stills.
- **Two layers stand at least 1 mm apart.** The browser's position grid is 0.4 mm, thinner layers fall together and flicker. Where something lies on a surface, either 1 mm is kept or the face behind is left out.
- **Turned bodies** (`lathe()` in `model/kit.py`) have one fixed rule for the outside: a piece of the profile that goes up faces away from the axis. Guessing it from the longest piece had turned a carafe and some lamp shades inside out.
- The makers' chair meshes have faces nobody can see, and in the Kruze files 15 % of the fabric faces point inwards. The dump (`soup.py`) drops hidden faces and turns inward ones round; otherwise they are baked from inside and stay black. `office.blend` itself keeps the makers' files unchanged.
- All pictures go through one Blender that stays open (`tools/cycles_server.py`, orders in `build/queue/`). It works them off one after the other. Other Blender jobs wait their turn in the same queue.
- `COL-CORNER` (the column corner that stands in the collab planter) and the planter's arch overlap on the drawing. `JOINTS` in `model/plan.py` names the place, the checker allows it only there. The white model's own pieces `COL-CORNER` and `*_SCREEN` (37 screens) are taken out when `office.blend` is built: the finished planter and the monitors stand in their place. They carried no `plan_id`.
- Three wall pieces start west of the building's outline: `EXT-W-STUB` and `EXT-S2` at x -425, `NB9` at x -11. They are drawn so, they stay.
- On 1 January, 00:35 to 00:41, `model/collab.py` and the web lab were edited by somebody else. The lab edits were kept. `collab.py` had lost edges on ledge and counter, so it was built again from the helper's version with my own fixes.

## Light

- Sun: a real position for the site, 28.46 N 77.03 E, winter morning, from the south-east. It enters the east and south windows. DAY (sun and sky) and LAMPS are baked apart; day, sunset and night are mixes of the two.
- Large surfaces get lightmaps. Chairs, props and fluted panels get light baked per corner at single points (`tools/lightpoints.py`), for each single chair at its own place. The brief proposes a grid of light probes for chairs; light per corner contains the same light plus the real shading under arms and seats, so it is the more exact way. Doors are baked shut and open and blended while they move.
- Light per corner is never denoised by a picture filter, so its grain showed as clouds on fabrics. It is smoothed along the surface over neighbours that look the same way (`tools/smooth_points.py`); real shadow edges stay. Neighbours count only if they lie on the same side of the same body, and a slanted plane is laid through them instead of a mean (else the bright outside of a thin blind shines through to its inside).
- Thin cloth (roller blinds) lets 5 % of the light of its other side through: `"through"` in `model/materials.json`, used by Blender and by the export.
- The baked value is light without surface colour. The browser multiplies it with the same textures Blender uses.
- Lightmaps are denoised with the lightmap filter of Open Image Denoise. Before that, hidden texels are filled from the same surface, else dark edges grow into the picture.
- The bake opens `office.blend`, merges the faces per zone in memory and never saves. The chairs stand in it as the browser's own copies. Result: irradiance divided by pi without surface colour (Cycles DIFFUSE, direct and indirect), day and lamps apart. Test: a closed white furnace must give 1.0; `bake.py -- --test` prints it.
- Dark metals (bronze black, powder coat) are non-metals in the bake and in the browser. As metals they have no diffuse light and turn black.
- In the day state the lamps are turned down. Night keeps about 2 % of the daylight, tinted blue. Sunset is a tint and level, not a third bake.
- Window glass and partitions are left out of the bake. The 15 % that window glass takes away is a factor on the baked daylight afterwards.
- The model is a shell without thickness above and below. Slabs (`add_slabs()`) above the ceilings and below the floor keep light from leaking in at the joints; `tools/check_leaks.py` counts the rays that still get through.
- Seams between lightmap pieces are evened out only where the difference is below 45 %. A larger difference is a real edge of light.
- Surfaces up to 6 texels wide (joints, reveals, panel edges, blind rails; 539 of 1,499 pieces) are smoothed along their length only, row by row, and up to 3 texels wide across the whole width (`strip()` in `tools/lightmaps.py`). Before that they showed black and bright dashes, because half hidden texels were not recognised as hidden on such narrow pieces.
- The sun is much weaker than a real one, so that a sunlit floor is about twice as bright as the shade beside it. On 1 January it went from 9.0 to 6.0 W/m2, because the white piers between the windows and the conference table burnt out.
- Small lamps have shades of opal glass or cloth (`opal_30`), brightest where the bulb sits. A shade of one even brightness was a white blot in the picture.
- Zones for lightmaps: lobby and west common; reception; north-west desks with north passage and repro; cabins 01 to 04; north-east desks, north wall, quiet team, booths; main passage and collab; conference; south-east desks, south passage, waiting; meeting rooms and head cabins; cafeteria; toilets and plain rooms.
- Measured with a test room: 177.83 lumens are one watt in Blender. Area lamps, spots and light files agree within 1.6 % with the hand calculation. A wall washer's light file throws to the lamp's local -Y side.
- The look is "AgX - Medium High Contrast". Plain AgX looked flat and milky next to the benchmark photographs, the "High Contrast" look lost the dark oak. White is 4300 K, so warm lamps stay warm and daylight stays slightly cool.
- Lift lobby and reception are lit with 3500 K instead of 3000 K: at 3000 K limestone, plaster and stone wall turned one yellow brown.
- The brand wall stone is lighter than first planned (#D0C9BE), else it swallowed the letters' glow.
- Exposure is set per room like a photographer does ("expose for the room, not for the window"). The value comes from the mean baked light of the room and is limited. While walking it follows slowly.
- Outside the windows stands a real photograph of hills and haze (Poly Haven, CC0, `assets/SOURCES.md`), rearranged by `tools/sky_make.py`: green hill and far city stand in front of the north and east windows, no recognisable building. Day, sunset and night are made from the same picture, so the horizon stays where it is. By day the sky lies at 220 and the land at 190 of 255, the wall beside it at 174.
- The sky is shown darker than it really is, as a photographer does when he blends two exposures. So the room's own mirror image in the window glass is turned down with it (`window` per state in `model/look.json`: day .12, sunset .5, night 1), in Blender and in the browser. Without this, pale hard blocks stood in the windows by day.
- The outside faces of our own building are dark warm stone slabs (`facade`, about 1180 x 800 mm, joints 8 mm), because white walls in full daylight burnt out behind the windows. They also close the floor in the 3D plan view.
- Downlights have a glowing reflector in two steps instead of a black cone: from the side one sees that they are on.
- Light points that lie inside another body (a cushion in the seat, a leg in the rug) take the light of their free neighbours (`tools/bake.py`, `tools/smooth_points.py`). Before that they were black blots on the sofa.
- View 02 (reception) was moved once, before the first critique round, because a door leaf filled a third of the picture. View 09 (cabin 04) was moved as well: its camera stood behind the open door leaf, now it stands in the doorway. From round 1 on no view changes.

## Browser

- Three.js, all files local, nothing loaded from the internet.
- Reflection pictures are taken in the browser from the finished rooms, one per room, corrected to the room box. Stone floors get a soft real mirror image.
- AgX is the view transform in Blender and in the browser. The browser uses a table made from Blender's own AgX, three's formula is 8 to 10 steps off.
- Lightmaps travel as EXR (DWAB 90: 62 % of the size of DWAA 45, error on the screen 0.3 steps of 255 on average, 99 % under 1.8; half the resolution would have cost 17) and are unpacked to RGB9E5 in workers, no bands. Reasons and measurements: `refs/THREE_FACTS.md`.
- Own shader instead of three's standard material (`web/src/engine/`). It reads the same material list as Blender, and the view table is applied inside it, so transparent glass mixes in the right colour space. Normal and roughness share one picture (AVIF).
- Exposure per reflection room: ev = clip(0.3 + 0.5 log2(1/E), 0.4 to 2.1), E = mean light of the room.
- When the camera stands still, the picture is refined by 16 frames shifted by parts of a pixel. That is supersampling, not an effect.
- The mirror image of a pane is looked up at the exact plane of the glass and drawn again for every one of the 16 refined pictures with the same shift, else its edges were torn.
- Glass and mirrors get true mirror images: the scene is drawn a second time from behind the pane, only as large as the pane is on the screen (`web/src/engine/panes.js`). Silver mirrors (toilets, lift cars) have it always, the best four glass panes when the visitor stands still and in the film. While walking, panes show the room's reflection picture, a little soft, because its sharp version smears on a pane that stands close.
- 3D plan view: the finished model cut at 2695 mm by an oblique near plane, ceilings hidden, wall tops closed by the extra collection PLANVIEW at 2690 mm, which no render and no bake sees. Wall tops are pale (`plan_top`, `plan_lid`) and carry their own light value, so that the walls read as a white drawing; the lift cars lose their ceiling with the cut. The view looks diagonally from the south-east at 52 degrees, because it shows every room and fills the picture. With the cut exactly at the height of the caps they showed torn triangles.
- Film: `web/film/` drives the same viewer picture by picture (`window.film`), every picture refined, and pipes them to ffmpeg. It is injected by the recorder and never part of the product.
- Phones load the colour pictures and light maps at half size (about 160 MB of graphics memory instead of 648 MB).
- **Draw calls:** everything with the same kind of surface is one mesh for the whole floor; one command (`WEBGL_multi_draw`) draws the pieces of it that can be seen. 517 pieces are 180 surfaces. Calls are counted the way three.js counts them.
- **What is not drawn:** pieces behind walls are found with a plan of rooms and openings (`visibility.js`). Pieces with light per corner have three levels for the distance (5.5 m and 12 m). When the visitor stands still or a film is recorded, the distances grow, so the fine levels are used further away.
- **Mirror image in the stone floor:** while walking, a coarse copy of every region without pictures is mirrored (error 13 mm, hidden by the soft stone); standing still and in the film the finished rooms are mirrored.
- **Light of the chairs** travels as one byte per point plus two for its colour, relative to the brightest point of the chair.
- **Backs of surfaces are drawn almost black.** The model consists of faces that look at a viewer. Through open joints of a few millimetres one could look at the back of a body, and because a back is not drawn, one saw the bright room behind it: bright slits. Now a back is as dark as the inside of a joint. Two dark plates under the floor and above the ceilings close the rest. `tools/check_holes.py` counts what is left: 244 of a million rays, all in joints.
- Faces behind rubber and shadow joints are not dropped (`open_faces()` in `tools/soup.py`), so a joint has a dark ground.

## Critique

- `tools/critic.py` makes the blind pairs (random order, A and B shuffled, same size and quality, no metadata) and works out the delta. Every critic gets the same text, `tools/critic_brief.txt`, and a folder outside the project.
- The critic judges browser pictures, because the walkthrough is the product. Cycles stills are handed over as well but do not count for the look delta.

## Materials by area (not on the drawing)

- Limestone: lift lobby, reception, passages, aisles. Carpet tiles: desk zones. Rugs with the drawn round corners: collab and waiting. Terrazzo slabs 1200 x 600 mm: cafeteria. Stone-look tiles: toilets.
- The drawing shows four upright fins at the booths and no back. The back stands on the north edge (as in the supplied script), so the booths turn their back to the desks and open to the collab area. The fourth fin stands in the drawn gap beside the storage (`JOINTS` in `model/plan.py`).
- The one teal wall is the north wall of the conference room, in wool felt.
- Brand wall: stone slabs 2266 x 750 mm in four courses, letters in one line at 1875 mm height. Alcove walls beside it: smoked oak panels.
- Desks: light oak tops, bronze black frames, cupboards in smoked oak. Of the 37 places 32 are in use and 5 nearly empty, in 11 different arrangements. Pedestals are 296 mm wide instead of 400, so that the chairs have room. `STOR-SE` opens only in its western half, because column 8 stands in front of the rest (so drawn).
- Stair: the lower flight got the handrail that it lacks on the drawing (40 mm, 900 above the nosings). Nothing else was added in the service rooms.
- Cabins: smoked oak panels behind the sitter. Meeting rooms: felt panels on the west wall. Cafeteria: stone splashback behind the pantry counter, smoked oak panels with the artwork on the east wall.
- Rugs: one carved line 190 mm inside the edge, deeper colour than first planned, so that they stand out from the limestone.
- Conference table: stoneware carafe and cups instead of glassware. Glass on a table shows no refraction in the browser and looked like plastic.
- Toilets: large stone-look tiles, stone vanity with two or three basins, backlit mirrors (one wide mirror for the men), cubicles in smoked oak laminate.
