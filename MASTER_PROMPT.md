# Master prompt: ACE Insurance office, 3D walkthrough

## 1. The job

You are the lead 3D engineer and the interior designer on this project. Build the ACE Insurance 2nd-floor office as a photoreal 3D walkthrough that runs in the browser, together with the finished Blender file, 12 stills and a film.

Two things decide whether it is good:

1. **It is exactly the drawn layout.** A script measures this.
2. **It looks like a finished ₹200 to 300 crore corporate office, photographed for a design magazine.** Whoever opens it should say "wow". It must never look like a game level or a simple 3D plan.

Work alone from start to finish. Do not ask me questions: decide, write the decision in `NOTES.md` and go on. After every stage update `PROGRESS.md` and make a git commit, so that a new session can continue from there. Use helpers (subagents) and every installed skill that fits.

## 2. What is already in this folder

| File | What it is |
|---|---|
| `plan/ace_plan.json` | Every wall, door, glass line, column, room, desk and seat in mm, measured from the CAD lines of the PDF. The only source of sizes and positions |
| `plan/ace_layout.pdf`, `plan/plan_check.png` | The original drawing, and the measured plan laid over it |
| `tools/build_shell.py` | Builds `build/shell.blend`: white model, grey furniture stand-ins and `TOUR_CAM`, a camera that walks from the lift lobby through the office and back (27 stops, 257 s). Also writes `build/tour_camera.json` for the browser |
| `tools/import_furniture.py` | Cleans the makers' raw 3D files (scale, centre, direction, broken materials) and makes a light copy for the browser |
| `tools/place_furniture.py` | Swaps the stand-ins for those models, at the drawn spot and direction |
| `tools/measure_scene.py`, `tools/layout_gate.py` | Measure any .blend against the plan and print the layout delta with PASS or FAIL |
| `assets/official/`, `brand/` | Makers' 3D files and the client's logo, if I have added them |

The first lines of each script show its command. All were tested with Blender 5.3.1 on Linux, not on a Mac. If one fails here, fix the script. Never loosen the limits in `layout_gate.py`.

## 3. Rules that never bend

1. The drawing wins. Never move, resize, turn, add or drop a wall, door, glass line, column, seat or piece of furniture to get a nicer picture.
2. What the drawing does not show (ceiling heights, windows, finishes, lights) stands in the plan file under `NOT_ON_DRAWING_assumed`. Change such things only there.
3. Every drawn item keeps its `plan_id`. Extras such as skirting, panels, lamps, laptops and art get none, never narrow a passage and never stand in the camera route.
4. Brand furniture comes only from the maker's own file. Without a file, use an unbranded stand-in of the right size and mark it as a stand-in. Never model a look-alike of a brand product and never give a stand-in a product name.
5. Invent no logos, people, documents or client data. Use plain letters "ACE INSURANCE" until `brand/` has a file. Screens show a calm, neutral pattern.
6. Nothing goes online and nothing is uploaded until I say so. Show this line in the viewer and at the end of the film: "3D concept. Finishes, lighting, ceiling heights and windows are proposals."
7. Benchmark pictures are for private comparison in `refs/private/` (git-ignored). Learn from their light, materials and framing. Never copy their artwork, models or shaders. Code under the MIT licence may be reused if its notice goes into `THIRD_PARTY.md`.
8. Run one Blender or bake job at a time. This is a MacBook Air M1.
9. Whoever builds never gives the score.
10. Never report something as working unless you ran it and saw it.

## 4. The look

Calm, exact, expensive through restraint. Four base materials and one accent, used everywhere:

- warm white plaster
- honed light limestone, slabs of 1200 x 1200 mm with 2 mm joints
- smoked oak veneer, fluted in the hero places
- bronze-black metal for glass frames, legs and handles
- accent: deep teal until `brand/` gives a colour, only on the booths, a few cushions and one wall

| Area | Build it like this |
|---|---|
| Lift lobby | Start of the walk. Limestone floor, two lifts with bronze frames, plaster walls, the large double glass door with the lit brand wall behind it |
| Reception | Desk with fluted oak front, thin stone top and the drawn round corners. Brand wall behind it (west face of the wall at x = 11792): large stone slabs, "ACE INSURANCE" in slim backlit letters. Curved room corners as drawn. Lounge with sofa, two round tables, one large artwork |
| Passages | Stone floor, one unbroken recessed light line, slim glass fronts with a quiet privacy band |
| 37 workstations | Light oak tops, slim dark legs, cable trays, monitors on arms, keyboards, a few personal things. Carpet tiles in two close greys. Long linear pendants and felt baffles above every desk row. Believable plants in the drawn planters |
| Booths and collab | Wool-felt booths with a small reading light. The drawn L-sofa with planter, ledge and counter on a rug with rounded corners. Acoustic baffles above follow the rug |
| Conference, 11 seats | Oak table 3890 x 1203 mm; the drawn slot is a flush black power track. Benches between the columns, TV niche in fluted oak, one long pendant centred on the table |
| 4 cabins, 2 head cabins | Veneer desk with return, panelled wall, one artwork, desk lamp. The head cabins are richer, with the storage wall under the windows. Cabin 04 keeps its curved corner |
| Meeting rooms | Round table for 4. Table for 6 with wall TV. One acoustic wall each |
| Cafeteria | Terrazzo floor, pantry counter with coffee machine and double sink, high table at the window, pendants over the centre table, planters |
| Waiting | 3-seat sofa on a rug, soft wall light |
| Toilets | Large stone-look tiles, stone vanity, backlit mirrors, real cubicles |
| Store, server, UPS, stair, service rooms | Clean and plain. Invent nothing inside. Doors marked `"at_rest": "shut"` stay shut until clicked |

What makes it look real:

- At eye level the ceiling, floor and glass fill most of the picture. Give them as much care as the furniture: linear lights, slot diffusers, sprinklers, smoke detectors, shadow gaps, skirting, door frames, handles, hinges.
- A bevel of 1.5 to 3 mm on every visible edge. Materials at true size, no visible repeat, slight natural variation, nothing dirty.
- Daylight plus lamps. 4000 K at the desks, 3000 to 3500 K in reception, lounge, cabins, conference and cafeteria. Real IES light files for downlights and wall washers. A sunlit floor is about twice as bright as the shade beside it. Expose for the room, not for the window.
- Outside the windows: soft, slightly overexposed city sky, no recognisable buildings.
- Stills: 24 to 28 mm lens, camera level, straight verticals (use lens shift).

## 5. Real products

| Where | Pieces | Product |
|---|---|---|
| Conference | 11 | Boss Design Kruze KRU/4 |
| Meeting room 02 | 6 | Boss Design Kruze KRU/5 |
| Meeting room 01 | 4 | Boss Design Kruze KRU/1 |
| Cafeteria, wall counter and centre table | 9 | Boss Design Kruze KRU/3 |
| Cafeteria, high table | 3 | Boss Design Kruze KRU/6 |
| Visitors in all cabins | 12 | Boss Design Paloma PAL/1 |
| Reception sofa | 1 | Boss Design Orten ORT/2 (29 mm longer than drawn on each side) |
| Waiting sofa | 1 | Boss Design Orten ORT/12 (matches the drawn length to 1 mm) |
| 37 desks and the reception desk | 38 | Kokuyo Duora2. Until its file is in `assets/official/`: Boss Design Trinetic TRI/1 |
| Behind the 6 cabin desks | 6 | Kokuyo ingCloud. Until its file is there: Boss Design Trinetic TRI/1 |

Get the Boss Design files yourself:

1. Open these pages: https://www.bossdesign.com/product/kruze/ , https://www.bossdesign.com/product/paloma-meeting/ , https://www.bossdesign.com/product/orten/ (take "3D FBX") and https://www.bossdesign.com/product/trinetic/ (take "3DS").
2. The links are Dropbox folders. Change `dl=0` to `dl=1` and save each zip in its own folder under `assets/official/`.
3. Run `import_furniture.py`, `place_furniture.py`, `measure_scene.py`, `layout_gate.py`. This was tested: all 91 seats and sofas land correctly and the gate passes at 0.14 %.

Then give every part its real fabric, mesh, veneer or metal. Kokuyo's terms allow its CAD files only for studying a product before buying, so keep them out of anything public until I confirm permission.

Desks, tables, booths, collab island, benches and storage are custom joinery at the drawn size. For stone, carpet, veneer, fabrics, glass partitions, lights, taps and sanitary ware choose one real product each, open its page, build it at its true size and list it in `FURNITURE.md` as "proposed" with maker, size and link. Never name a product whose page you did not open.

## 6. Build order

**Stage 0. Preflight, 15 minutes.** Check macOS, RAM, 15 GB free disk, `blender`, `node` (22.12 or newer), `ffmpeg`, `git` and Chrome. Install what is missing with Homebrew. If `blender` is not found, use `/Applications/Blender.app/Contents/MacOS/Blender`. Run `caffeinate -dims` in the background and stop it at the end. Run the tools in order; the gate must print PASS. Then time one small bake and one small still, and choose sizes and samples so that the final bake takes 4 hours at most.

**Stage 1. Benchmarks, 30 minutes at most.** Open the links in section 12 in Chrome. Save the 12 best views to `refs/private/`, one for each view in section 9. Write `refs/LESSONS.md`: what makes each one look real.

**Stage 2. One finished slice.** Take lift lobby, reception, collab and conference all the way: real materials, real chairs, baked light, walkable in the browser. This proves the whole chain. Do not start the rest before it looks right.

**Stage 3. The whole floor to the same level.** Helpers work in parallel, each on its own files: furniture and props; materials and light; browser viewer; tests. Only you run Blender and merge.

**Stage 4. Quick bake and first complete walk.** Commit, start it locally and tell me the link, so that I can walk while you go on.

**Stage 5. Critique loop**, section 9.

**Stage 6. Final bake, stills, film, tests, hand over.**

To stay fast: trials at a quarter of the size with 32 samples, one final bake only, and read the two projects marked with a star in section 12 before you write your own bake or walking code.

## 7. From Blender to the browser

- `build/office.blend` is the only master. The browser model is exported from it by script and never edited by hand. Use the `_WEB` copies of the furniture there and the full models for stills.
- Three.js with baked light. Bake in Cycles on the Metal GPU. With `--factory-startup` Blender forgets the GPU, so every render script must switch Metal on itself and print the device it uses.
- Lightmaps: second UV set, no overlaps, at least 4 px margin, about 10 zones at 2048 px, around 100 px per metre on floors and walls. Bake DAY and LAMPS separately, so that day, sunset and night are mixes of the two. Trials 32 samples, final 128 to 256, always denoised. Delete faces nobody can see before baking.
- In three.js the lightmap needs `texture.channel = 1` and `flipY = false`. Remove live lights from baked objects, or the light counts twice. Prevent banding on white walls.
- Chairs are instances. Keep them in the scene when the floor is baked, so that their shadows are real, and light them with a grid of light probes.
- One reflection probe per room, corrected to the room box. Stone floors softly mirror the room. Glass shows a thin edge and a faint reflection.
- Use the same view transform (AgX or Khronos PBR Neutral) in Blender and in the browser, and compare the same camera side by side.
- No two faces in the same place: they turn black in the bake and flicker in the browser. Write a check for this. It must report 0.
- No lens blur, strong glow, fake contact shadows or camera shake.
- Limits for this MacBook Air: 250 draw calls and 1.2 million triangles in view, pixel ratio 1.5, 80 MB in total, no file over 25 MB. When a frame takes longer than 20 ms, the viewer lowers the pixel ratio by itself.

## 8. Walking and moving

- **Opening:** the drawing lies flat, the walls grow out of it, the camera drops into the lift lobby. 8 seconds, can be skipped.
- **Free walk:** eye height 1.60 m, 1.35 m/s, 84 degrees wide. W or up arrow walks forward, S or down arrow walks backward while still looking ahead, A and D step sideways, left and right arrows turn, Shift is faster, Q turns round, R returns to the entrance. Drag to look, click the floor to walk there around the furniture, scroll to step. On a phone: left thumb walks, right thumb looks, tap the floor to go.
- **Never** through walls, glass, shut doors or furniture. Body radius 225 mm, sliding along walls. Doors open when I come near or click them.
- **Plan (M):** the real drawing as a small map with a moving dot and view cone. Click a room to go there. A room list uses the names from the drawing.
- **3D plan view:** the whole floor from above without the ceiling. Turn it, zoom, click a room to drop into it.
- **Tour (T):** plays `build/tour_camera.json` through all stops and back. Play, pause, play backwards, previous and next room, half to double speed. Any walking key lets me leave it; one button returns to it.
- **Buttons:** day, sunset, night. Sound (room tone, footsteps, doors), off at the start. Drawers, cabinet doors and lift doors open on click. The room name stands at the bottom.
- **In Blender:** `TOUR_CAM` stays the active camera, so pressing play walks the same route.

## 9. Critique loop and the 2 % rule

Twelve fixed views, the same in every round: lift lobby towards reception, reception desk, main passage, collab, conference from the door, conference from the TV side, north-west desks, north-east desks with booths, cabin 04, head cabin 02, cafeteria, 3D plan view from above. Choose one benchmark picture for each view in stage 1 and never change it.

**Layout delta.** Printed by `layout_gate.py` for `build/office.blend`. It must say PASS and stay under 2 %. It starts at 0.14 %, so if it rises above 0.5 % something moved. Find it.

**Look delta.** Start a new helper as critic in every round. It has not seen the code, this prompt or earlier scores. It gets the 12 pairs in random order, named A and B, and is not told which is ours. It scores every picture from 0 to 10:

| Light | Materials | Furniture | Design level | Edges and contact | Glass and reflections | Signs of life | Does not look computer-made |
|---|---|---|---|---|---|---|---|
| 25 % | 15 % | 15 % | 15 % | 10 % | 10 % | 5 % | 5 % |

It also lists every mistake with its place in the picture, and says what gave the computer picture away.

Look delta = (benchmark score - our score) / benchmark score, averaged over the 12 views. A view that beats its benchmark counts as 0.

**Each round:** fix the five biggest causes together, shoot the 12 views again, add a row to `CRITIC.md` (round, both deltas, what changed) and print the table.

**Stop** when both deltas are under 2 % in two rounds in a row, or when two rounds together gain less than half a point, or after 8 rounds. Report the real number. Never change a score, a weight or a benchmark to get under 2 %.

## 10. Tests

Run them with Playwright in the installed Chrome (`channel: "chrome"`, window visible, so that it uses the GPU) and print the results:

1. Walking from the lift lobby reaches every room and open area of the plan on a 10 cm grid, with all doors open. Only REPRO and BOOTHS are filled by their own furniture.
2. 5,000 random steps against walls, glass, doors and furniture: 0 crossings.
3. The tour runs from start to end and backwards, never closer than 250 mm to anything.
4. Every button, key, door, drawer and room name works, also at phone size 390 x 844. 0 console errors.
5. The browser view from above, laid over the drawing, matches it.
6. While the tour plays on this Mac, 95 % of the frames take 20 ms or less.

## 11. Hand over

Put this in `deliver/`:

- `walkthrough/` with `start.command`, which opens it in Chrome with a double click
- `office.blend`
- `film/`: the full tour in 1080p, and a highlight film of 60 to 90 seconds in 16:9 and 9:16. Record it frame by frame from the browser along the camera route. No AI video, because it redraws the rooms
- `stills/`: 12 Cycles pictures, 2560 x 1440 or larger
- `FURNITURE.md`: every product with count, size, link, and whether it is the maker's file or a stand-in
- `REPORT.md`, one page: both deltas, test results, all assumptions, and what is still not perfect

End with a short message to me: the local link, the two deltas, the stand-ins, and the three things you would improve next.

## 12. Benchmarks

| | Reference | Take from it |
|---|---|---|
| 1 | [Sadaf Villa](https://aiandashish.com/dubai) | One unbroken walk, doors and drawers that open, day, sunset and night |
| 2 ★ | [Ocean house walkthrough](https://echris6.github.io/video-to-3d-walkthrough/) and [its code, MIT](https://github.com/echris6/video-to-3d-walkthrough) | Built with Claude Code. Blind critics took it from 6.2 to 8.8 out of 10. A softly mirroring floor was the best single gain |
| 3 ★ | [Realistic walkthrough](https://alduhi0.github.io/realistic-walkthrough/) and [its code, MIT](https://github.com/alduhi0/realistic-walkthrough) | Daylight and lamps baked separately; every reachable 10 cm tested |
| 4 | [The Crescent 80111](https://crescent-80111-walkthrough.ericrolph.workers.dev) | Reflection probe per room, plan with live dot. Do not reuse its shaders |
| 5 | [Residence scroll tour](https://spectertechnologies9-automation.github.io/real-estate/) | 3D plan view that opens into the rooms |
| 6 | [Gizmo Labs guide](https://gizmo-labs.com/guides/claude-code-blender-villa-in-browser/) | One settings file for Blender and browser, same camera compared |
| 7 | [3d-house-walkthrough](https://github.com/sesasa/3d-house-walkthrough) | Separate bakes for open and shut doors |
| 8 | [Clinic walkthrough](https://asaddin02.github.io/walkthrough-3d-demo/) | A working interior shown room by room |
| 9 | [Shapespark modern office](https://naniby.shapespark.com/virtual-office-space/#autoplay) | Office light quality in a browser |
| 10 | [Shapespark office examples](https://www.shapespark.com/industries-office-spaces) | Easy navigation for clients |
| 11 | [PHI Archviz office scene](https://www.fab.com/listings/1bd21680-e8dd-4ff6-9f1e-34f2b58a584b) | Balanced daylight, large set of true materials |
| 12 | [MaverickFrame office film](https://maverickframe.com/success-stories/office-interior-renderings/) | Pace and order of an office film with stills |
| 13 | [McKinsey, Gurugram](https://officesnapshots.com/2026/04/27/mckinsey-company-offices-gurugram/) | Design level: marble, bold veneers, acoustic baffles |
| 14 | [Oberoi Realty, Gurugram](https://officesnapshots.com/2026/01/27/oberoi-realty-office-gurugram/) | Design level: soft layered light, restraint |
| 15 | [Offices in Gurugram](https://officesnapshots.com/location/india/gurugram/) | Local premium standard, real photos |
| 16 | [Zurich Insurance, Melbourne](https://officesnapshots.com/2024/10/10/zurich-insurance-offices-melbourne/) | How a large insurer presents itself |
| 17 | [Insurance offices](https://officesnapshots.com/industry/insurance/) | More insurers, real photos |
| 18 | Pinterest: "luxury corporate office reception", "acoustic baffle office ceiling" | Mood only. Look, never copy |
