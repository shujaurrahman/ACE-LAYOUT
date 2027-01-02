# Notes: decisions and why

Newest at the bottom of each section. Facts about the drawing are in `plan/ace_plan.json`, not here.

## Machine

- The brief says MacBook Air M1. This Mac is an Apple M5 (10 CPU and 8 GPU cores, 16 GB). The limits of section 7 (250 draw calls, 1.2 million triangles, 80 MB) stay as they are.
- Blender 5.3.1, Node 26.15.1, ffmpeg 9.1 and Open Image Denoise come from Homebrew. An older Node is first in the normal PATH, so start with `export PATH=/opt/homebrew/bin:$PATH`.
- **iCloud:** since 2 January 2027 the whole project folder is out of the iCloud sync, as the owner asked (Apple's property "excluded from sync" on the folder; the path did not change). Before that, with a nearly full disk, macOS turned files into placeholders while we worked (`find DIR -type f -flags +dataless` shows them) and Blender waited minutes for its textures. Placeholders must be loaded before a folder is taken out, or their content is lost. The links `build` and `web/data` to folders named `NAME.nosync` stay as they are. There is no copy in the cloud any more.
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
- View outside: replaced on 2 January, see the section "2 Jan 2027" below.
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
- **Calm picture while walking** (`web/src/engine/steady.js`, desktop only): every picture is drawn a part of a pixel beside the one before and laid over the earlier ones, which are first moved to where their things stand now. The first version was calmer at rest but worse in motion: repeated shifting made it soft, and stripes on glass fetched their past from what lies behind them. So: less past the faster something moves, much less where the past does not fit, a little sharpness back for what moves, and stripes on glass write their depth (`depth` in `material.js`). Judged with `web/tests/flicker.test.mjs` against 16-fold finer pictures. Nothing flickered because of surfaces fighting each other.
- **Change of sharpness:** the pixel ratio changes before a picture is drawn, never after it, because a change wipes the canvas and showed one empty picture.
- **Clicks go through the side of a desk or cupboard to its own drawers and doors** (`pick()` in `engine.js`). For walking such a piece is one solid, and the solid had swallowed 98 of them.
- **Tests run in Playwright's own browser**, never in the owner's Chrome: while a test had Chrome open, a click on its icon only brought the test window to the front.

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

## Publishing

- The owner allowed it on 1 January 2027: source and page go to `github.com/shujaurrahman/ACE-LAYOUT`, from there to their own Vercel account. First version pushed at 12:11. The second push follows when everything is finished (flicker cured, final light, films, stills, tests).
- Left out on purpose: the architect's PDF and its preview picture (phone numbers, e-mail), the lamp maker's raw light files, benchmark pictures. Kokuyo files were never part of it. The page asks search engines not to list it.

## Labels on the picture

- All words and buttons of the page stand on small paper-coloured labels (`.label` in `web/src/style.css`). Before, they took a light or dark colour and a soft veil from the picture behind them, eight times a second; that looked smoky and shimmered while walking. The labels never change, so the page itself is calm at every time of day.
- The room names in the view from above use the same labels. On a phone held upright the toolbar is a full-width bar at the lower edge.

## 1 Jan 2027, sun, view and clicks (for critique round 2)
- **Sun** (`model/look.json`): azimuth 120°, elevation 25°, 15 W/m² (was 137°, 27°, 6). Reason: section 4 asks for a sunlit floor about twice as bright as the shade beside it; before it was about 1.2 times. An assumption like all light.
- **The direct sun is no longer in the bake.** `tools/bake.py` takes it out of the day light (a second pass with the sun alone and no bounce), the browser adds it live: `web/src/engine/sun.js` draws one depth picture from the sun (4096 × 2048, about 8 mm), made once and again after a door has moved. So edges of sunlight are sharp on every piece and the sun shines on wood, stone and metal. The roof of that picture is the outline of the rooms at 2.69 m.
- **Outside view** (`tools/sky_make.py`): haze only far away. Replaced on 2 January.
- **Clicks** pass a chair in front of a drawer or a door and open what is behind it. All 154 moving parts can be reached.
- **Sun and bake together:** the day bake keeps the sun only after its first bounce (light path depth above 1 in the light's own nodes), and `tools/bake.py` writes `build/bake/sun.json`, which the export puts into `scene.json`. Window glass lets 1.003 of the sun's shadow rays pass in Cycles (10,755 sunlit points measured), so nothing is added for glass. The roof in the browser's sun picture is a solid block from 2.52 to 3.42 m over every room; as a thin sheet it let sun onto the walls above the window heads.
- **Stone and wood** (`tools/tune_textures.py`): slabs differ by -5.5 to +4.5 % in tone, joints are a little darker, veneers have more leaf and grain contrast; the mean colours are unchanged. Stone floor roughness .25, terrazzo .22, stone tops .18, oak .38 to .44, so that floors and tables show a soft sheen.
- **Screens:** four neutral wallpapers (`tools/art_screens.py`) instead of one. They show patterns, no data.
- **Chairs stand exactly as drawn**, all straight. The critic finds them too regular, but rule 1 forbids turning a seat to get a nicer picture.
- **Repairs after critique round 1** (model): closed voids behind panels, round columns and lift heads get a flat lid in the view from above (`VOIDS` in `model/shell.py`); skirting is matt dark metal, because its mirror image looked broken; smoked oak reflects less (`spec` .28, checked against a path-traced picture of view 02); leaves are more olive; the monitor at the reception stands lower, so the counter hides it; no vase appears twice in one picture. The two short posts in view 12 are the drawn wall stubs and stay.
- **Light maps:** the two outermost texels of each surface are smoothed after denoising (`rim` in `tools/lightmaps.py`), which cures ragged wall corners.
- **Privacy band on the glass** (`tools/glass_band.py`): a plain frosted band, z 850 to 1450, that fades out at both edges. The fine lines it had before shimmered while walking. The browser had also drawn only its upper half; the texture now repeats as it should.
- **Windows by day** mirror 40 % of the room instead of 12 % (`window` in `model/look.json`): the panes read as glass without hiding the view.
- **Pendants look switched on:** the lower edge is a glowing opal strip; cafeteria pendants 1500 lm, collaboration table lamps 95 and 150 lm.
- **Lobby:** lift jambs are brushed bronze like the portal (they looked black), the wave wall keeps more than half its depth up to both ends.
- **Honed stone** has a roughness of .16 instead of .25 (terrazzo .17): lamps and windows draw a long soft streak on it, nothing in it can be read.
- **Lens** (`web/src/engine/lens.js`): a faint glow around windows and lamps, corners 7 % darker. Only inside the rooms, not in the view from above.

## 1 Jan 2027, afternoon: clean picture (for critique round 3)

- **Nothing vanishes while walking** any more: windows are cut out of the outer walls for the visibility test, the stair door keeps its glass slit, boxes that the eye touches are always drawn (`web/tests/missing.test.mjs`).
- **Lamps with measured light files** were passed to the renderer with an energy near 1, so it took them for dim and found them with one ray in 240: bright specks on the floors. They are now told in watts, same light (`tools/office_lib.py`, `add_lamp`). The cut of rare bright hits had also cost a quarter of the reception's lamp light; lamps are now baked without that cut, daylight with a mild one.
- **Light maps:** single wild texels are spread over their neighbours before the smoothing, borders and hidden edges are filled from the visible side, backing strips behind the cafeteria panels take light per corner.
- **Sun:** edge 5 cm soft, no direct sun above the window heads (2.5 m).
- **Floor mirror** reads two texels above the contact line, so that no bright strip stands at the foot of a wall.
- **Privacy band** is one even frosted strip with cut edges. This replaces the faded band of the morning.
- **Panes:** by day windows mirror 26 %, inner panes 35 % less than bare glass, like a photograph taken with a polarising filter.
- **Left as it is on purpose:** the exit sign, the end of the brass wave, the chairs in their drawn lines (rule 1 of section 3), the two short wall pieces in the view from above (drawn wall stub `WALL_EXT-W-STUB`).
- **Film camera** stays level and shifts the lens, so walls stand upright.
- **Every room is closed:** `covered()` in `model/check.py` looks at a spot every 200 mm. No ceiling above or no floor below means FAIL.
- **Stair, lower flight:** it goes down through the lower slab into a closed well (`add_slabs`), with one plain batten under the upper half landing. The lamp is an extra, the drawing shows none.
- **Shafts and the sun:** the inner faces of closed shafts are not in the browser model. For the live sun they are solid blocks (`sun.solid` in `scene.json`).
- **Narrow wall strips** have texels of 6 mm. `calm()` in `tools/lightmaps.py` evens their grain out along the strip.
- **Outside by day** came from an 8k panorama, sunset and night from 4k. Replaced on 2 January.
- **Film recorder** stops with an error when the graphics card drops the page. Before, it went on with a frozen picture.
- **Smears in weak light:** `settle()` in `tools/lightmaps.py` splits every smoothed light map into bands from fine to coarse and keeps a band only where the baked picture moves more than its own noise. Shadows and lamp cones stay, smears go. `--raw=1` switches it off, `--just=1 --zones=NAME` looks at one zone alone (30 s).
- **Sun shadows** are filtered over 10 x 10 depth samples of about 5 mm each, weighted in a circle. Thirteen first samples decide whether a spot is fully lit or fully shaded; only edges take the rest.
- **Leaves** modelled upside down are turned over when a plant is loaded (`upward()` in `model/gltf.py`). The light of a leaf is taken on the side of its normals.
- **Round parts** get as many sides as their size needs, at most .1 mm off the true circle (`sides()` in `model/kit.py`).
- **Brightness per room** comes from the baked light, plus a small correction per room under `auto.trim` in `model/look.json`.
- **Time limit from the owner, 1 January, 17:27:** finish within 4 hours. Decision: the light calculation of 17:30 is the last full one, and there are at most two more critic rounds (4 and 5). If no stop rule of section 9 is reached by then, the owner's limit ends the rounds and the report says so.
- **Pushes:** the owner asked on 1 January to keep pushing. Every checked version goes to ACE-LAYOUT, not only the last one.
- **Outside view:** one photo panorama cut into four wide pieces. Replaced on 2 January (the landscape stood mirrored in it).
- **Veneer:** every second leaf is crown-cut (long arches), the others straight-grained. **Brand wall:** small open pores along the veins. Both in `tools/tune_textures.py`.
- **Sun highlight** on mat and satin surfaces is capped in the browser, so that a desk in the sun never burns out (`material.js`).
- **Floors** of limestone and terrazzo are polished: roughness .11 to .12, was .16 to .17. **Privacy band** covers 54 %, was 74 %.
- **Materials changed after the scene was packed:** the stills and `deliver/office.blend` read the current lines of `model/materials.json` again (`Library.refresh()`), the geometry is the same.

**Last improvement before the hand-over (1 January, 18:45).** `tools/own_cut.py` moves the veneer picture for every board and every rib, so that no two neighbours show the same grain; the web export, the stills and the hand-over file all use it. The critic's remaining wishes that were not followed: chairs turned a little (rule 1: the drawing wins), creases in the upholstery (the makers' files have none). The critic rounds went on beside the rest of the work: rounds 6 and 7 both gave 18.15 %, which is no gain over round 5 (16.68 %), so the rule of section 9 "two rounds together gain less than half a point" is reached. The owner's limit of 3 to 4 hours (set at 17:25) also holds.

**Look fixes after round 7 (1 January, 19:20), without a new light calculation.** Cloth and felt got a fine mixed weave (`tools/tune_textures.py`), the chair mesh a coarser weave that can be seen near, the ceiling a smooth near-white paint, leaves a duller skin, the frosted band the look of satin film (a strongly blurred picture of the room behind it, not a flat white), and the darkest tones are lifted a little. The camera's white balance is slightly cooler, in the browser (`toView` in `web/src/engine/shared.js`) and in the Blender stills (6150 K), because walls and ceiling looked beige. All of it is in the browser and in the stills.

**End of the critique loop (1 January, 19:30).** Round 8 came out at 27.07 %, worse than round 5 (16.68 %). Each round has a new critic who marks the photographs and our pictures afresh, so the numbers swing by several points. No ninth round was asked for: the plan allows eight, and asking again until the number looks better would be dishonest. The report gives the last round and all others.

**Reflections in glass (1 January, 19:31).** Panes are drawn again with small shifts to smooth edges. Each pane got only every fourth shift of one common series, always the same quarter of a pixel, so thin lights broke into dashes. Now every pane counts through its own evenly spread series.

**Flicker, second round (2 January, 01:50).** The owner still saw flicker. Causes found and removed:
- *Time of day* changed in jumps (up to 48 of 255 from one picture to the next): the two states are now mixed in root space, reflections fade (`engine.js #mix`, `probes.js fade`).
- *Standing, starting, stopping:* the steady picture grows on without a break, 16 shifts, new shadows come in slowly (`steady.js`).
- *Chairs* near the visitor were 1.5 times too bright (colour stored for factor 4, read with factor 6) and changed when they switched to the light copy. The woven backs were drawn twice in the light copy (`tools/export_web.py low()`).
- *Coarser copies* of blind rails, mullions and door heads took direction, light or picture place from the narrow side: `upright()` in `tools/export_web.py` gives every corner the values of the face it lies on.
- *Trails:* far things hardly move in the picture while one walks, so they counted as standing still and kept colours of a frame or leaf that had passed (`steady.js walks`). Found before it was published; `web/tests/ghost.test.mjs` looks for it from now on.
- *Thin lamps mirrored in glass* broke into dashes: brightness in the mirror images limited to 1.5, read with four reads (`shared.js finish`, `panes.js paneSoft`).
Tests: `calm` (standing, starting, stopping), `change` (time of day), `doors`, `pops` (switch of detail), `shimmer` and `ghost` (real walk), `budget` (limits of draw calls and triangles).

## 2 Jan 2027: view outside, and no more flicker (version 6)
**View outside.** A street with trees, lawn and hedges is rendered from real plant models, a photographed town stands behind it, the sky is a photographed sky (all Poly Haven, CC0, `assets/SOURCES.md`). Nothing about the real surroundings is known, so height above the street, height of the building and the street are assumptions in the plan file (`NOT_ON_DRAWING_assumed.outside`), and the town is another place. A photo taken from the site can replace it. Chain: `tools/outside_stock.py` (files), `tools/outside.py` (street in Blender), `tools/outside_mix.py` (joins street, town and sky, writes `web/data/sky/*.avif`), `tools/outside_blend.py` (the same for `office.blend`). Day, sunset and night come from the same scene. `tools/sky_make.py` and `tools/sky_web.py` are no longer part of the chain; only `read_hdr` in `sky_web.py` is still used.

**Material pictures in the wrong place.** The exporter stretched the picture of a material on thin parts (blinds, slats, felt): 311 of 3,334 square metres, 9 %. Repaired in `tools/export_web.py` (`laid()`).

**Flicker, causes found and what was done:**
- *Empty picture* in the opening and at every switch to the view from above and back (91 of 255 in one step): the outside picture is real geometry and slid in front of the floor under the slanted near plane. It now has a fixed depth there (`shared.js BEYOND_V`).
- *Brightness jump when walking on after a stop:* the eye adapted over time while the smoothing averaged more and more pictures. The exposure now hangs on the place alone (`eye.js`), so nothing changes while the visitor stands.
- *Shapes that jumped* at the change of detail: the coarse shapes take the light of the fine ones.
- *Resolution:* the automatic control changed sharpness in visible steps. The screen size is now fixed and only the drawing size glides (`pace.js`).
- *Glass:* all panes are drawn in one sorted order, and the images in glass are chosen so that they do not come and go.
- *Floor reflection* ends at the foot of the walls; before, blurred light showed along the skirtings.
- *Sky through joints:* walls and columns have a dark core, so a joint of a millimetre shows dark and never the sky.
- *Shut doors* hide what is behind them where the leaf stands, not over the whole depth of the opening (floor in the reveal was missing).
- A graphics clock in Chrome (`EXT_disjoint_timer_query_webgl2`) is misleading here unless the load is constant. Time per picture is measured with a constant load.
- **Blender, view outside:** the axes of Blender run against the plan (y = minus y). `tools/outside_blend.py` had its middle on the wrong side, so the trees stood 24 m off and were missing in the south rooms. Put right before the last stills.
- **White patches on the floor, trees in the glass of inner doors (version 6 only, found by the critic of round 9):** the world outside is drawn as large surfaces. In mirror images, whose near plane is slanted, their depth was limited at the corners only, so between the corners they came to lie before ceiling and walls. They now have one fixed depth behind everything (`web/src/engine/shared.js`, BEYOND_V), and the floor mirror counts them as far away (`mirror.js`).
New tests: `moves` (opening, view from above, jump to a room, turning, tour), `missing` (pictures with something left out), `seats`, `shapes`, `pace`.
