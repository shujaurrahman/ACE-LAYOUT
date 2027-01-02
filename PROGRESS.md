# Progress

A new session starts here: read `MASTER_PROMPT.md`, this file and `NOTES.md`, then go on with the first open stage.

| Stage | State |
|---|---|
| 0 Preflight | done. Tools run, layout delta 0.14 %, PASS |
| 1 Benchmarks and research | done. 12 benchmark pictures chosen and fixed, research, lessons, picture sources, products, `THIRD_PARTY.md` |
| 2 Finished slice (lift lobby, reception, collab, conference) | done. First blind critic: 29.25 % behind the benchmarks (`CRITIC.md`), his list of faults is worked in. Page around the viewer (`web/src/ui/`) merged |
| 3 Whole floor | done. All rooms built and dressed: 1,095 things, same-place faces 0, layout delta 0.50 %, PASS. Walking tests 1 to 3, test 5 and test 6 passed on the whole floor |
| 4 Quick bake, first complete walk | done. Quick bake 1 January 11:16, 12 views shot without console errors, walked in the real page, link and double-click starter (`deliver/walkthrough/start.command`) given to the owner |
| 5 Critique loop | closed after 8 rounds (two stop rules of section 9 reached). Layout 0.50 %. Look: last round 27.07 %, best round 16.68 %. **The target of under 2 % was missed.** All rounds in `CRITIC.md` |
| 6 Final bake, stills, film, tests, hand over | stills, `office.blend`, walkthrough, `FURNITURE.md`, `REPORT.md` done, all six tests passed, three films recorded and looked through |

## Next steps

All stages are worked through. Open questions for the owner stand in `deliver/REPORT.md` under "Please check with the client". Improvements that would bring the look nearer to photographs, in this order: real chair files (Kokuyo) with creased upholstery; plants, wood grain and screens; photographs of the real view outside.

## Commands

```
export PATH=/opt/homebrew/bin:$PATH
blender -b --factory-startup --python-exit-code 1 -P tools/build_shell.py -- plan/ace_plan.json build
blender -b --factory-startup --python-exit-code 1 -P tools/import_furniture.py -- assets/official build/furniture.blend
blender -b build/shell.blend --python-exit-code 1 -P tools/place_furniture.py -- plan/ace_plan.json build/furniture.blend build/office.blend
blender -b build/office.blend --python-exit-code 1 -P tools/measure_scene.py -- build/placed.json
python3 tools/layout_gate.py plan/ace_plan.json build/placed.json
.venv/bin/python model/make.py [module]        # geometry without Blender, with rule check
.venv/bin/python model/check.py               # all modules together
.venv/bin/python -W ignore model/pack.py
blender -b --factory-startup --python-exit-code 1 -P tools/cycles_server.py    # keeps one Blender open, works off all orders below; stop it with: touch build/queue/STOP
.venv/bin/python tools/run_blender.py office                                   # office.blend new, measured, gate
.venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/soup.py
.venv/bin/python -W ignore tools/check_coplanar.py                             # must report 0
.venv/bin/python tools/run_blender.py -- -b --factory-startup --python-exit-code 1 -P tools/check_holes.py -- --views=1 --rows=30    # list in build/holes.txt
.venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/bake.py -- --spp=32 --points=256     # final: --spp=256
/Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/lightmaps.py
.venv/bin/python -W ignore tools/web_textures.py ; .venv/bin/python -W ignore tools/export_web.py ; .venv/bin/python tools/export_plan.py
.venv/bin/python tools/run_blender.py -- -b --factory-startup --python-exit-code 1 -P tools/check_leaks.py
python3.13 (Blender's) tools/sky_make.py ; python3.13 (Blender's) tools/sky_web.py      # only if the outside changes
node web/build.mjs --serve                     # http://localhost:8090/
node web/tests/walk.test.mjs ; node web/tests/shoot.mjs OUTDIR --views=02,03
.venv/bin/python tools/cycles.py OUT.jpg --view=02_reception [--time=night --samples=48 --size=960x540]
node tools/preview.mjs OUT.png --eye=x,y,z --look=x,y,z [--mods=a,b]
.venv/bin/python tools/critic.py pairs OURDIR NEWDIR KEY.json        # blind pairs; the critic gets only NEWDIR (with BRIEF.txt), never the key
.venv/bin/python tools/critic.py score ANSWER.json KEY.json --round=1 --layout=0.24 --changed="..."     # row in CRITIC.md
node web/tests/above.test.mjs ; node web/tests/frames.test.mjs ; node web/tests/ui.test.mjs      # tests 5, 6 and 4
node web/tests/shoot.mjs OUTDIR --exposures=model/exposures.json            # 12 views, and the exposures the stills use
.venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/stills.py -- OUTDIR [--quick=1 --size=960x540 --views=01,02]
node web/film/record.mjs tour|highlight OUT.mp4 [--tall] [--samples=8] [--only=PICTURES]   # needs the server on port 8090
```

## Log

- Stage 0: Homebrew tools installed, Boss Design files (Kruze, Paloma, Orten, Trinetic) downloaded to `assets/official/`, 9 models imported, 91 seats and sofas placed, gate PASS at 0.14 %.
- 31 December, 23:24: usage limit reached, both helper workflows ended. Six of eight research parts and all slice modules were on disk. Work goes on by hand from there.
- 1 January, 04:15: slice geometry passes all rules (shell, floors, ceilings, reception, collab, conference, plants).
- 1 January, 07:30: trial bake 789 s at 32 samples, slice exported with the softer sky, film recorder about 13 pictures per second at 1080p. First critic over the five slice views started 08:00.
- 1 January, 08:35: first critic over the slice 5.79 against 8.20 = 29.25 %. Dashed joints cured in the light maps. Desks, booths, stair, cafeteria and toilets built; gate to be run with the next whole chain.
- 1 January, 09:10: cabins, head cabins and meeting rooms built; whole floor gate PASS at 0.50 %. New outside view for day, sunset and night, the same in Blender and in the browser.
- 1 January, 10:55: dark stone slabs on the outside walls, turned bodies face the right way, backs of surfaces almost black. Geometry chain: same-place faces 0, layout delta 0.50 %, PASS.
- 1 January, 11:16: light leaks 93 of 120,000 rays (566 before). Quick bake of the whole floor: 32 samples, 256 per light point, 17 minutes. Light maps 59 s, textures 39 s.
- 1 January, 11:50: first complete page with the real office (98 MB); starter for a double-click tested with three kinds of server; test 4 over the stand-in engine 111 of 111.
- 1 January, 12:00: light maps packed tighter (DWAB 90), view 12 settled, furniture list generated.
- 1 January, 12:11: first version pushed to https://github.com/shujaurrahman/ACE-LAYOUT on the owner's word (copy without the drawing PDF, raw lamp files and private references). One more push follows when everything is finished.
- 1 January, 13:10: picture jumps less: walking 0.70 to 0.44 %, standing 1.03 to 0.23 % (`web/tests/flicker.test.mjs`). Names on the picture are paper labels. Clicks reach every drawer.
- 1 January, 13:30: round 1 of the critique, 27.10 % behind (5.98 against 8.26). Since then: live sun with sharp edges, clear outside view, calmer stone, livelier wood, lids seen from above, plain privacy band, room reflected in the windows, glowing pendants.
- 1 January, 14:05: geometry chain again, same-place faces 0, layout delta 0.50 %, PASS. Light leaks and bake (32 samples) started.
- 1 January, 14:30: round 2 of the critique, 26.44 % behind (6.06 against 8.24).
- 1 January, 15:18: cause of the bright specks found (lamps told too dim to the renderer) and cured. Geometry again: layout delta 0.50 %, PASS, same-place faces 0. Bake with 128 samples started (`build/chain2.out`).
- 1 January, 16:05: bake with 128 samples done, 12 views and 40 more room pictures looked at. Found: the reception had no ceiling (a comment had cut off the line), the sun came through the closed shafts, the stair's lower flight was black.
- 1 January, 16:20: all three repaired. `model/check.py` now tests that every spot of every room has a floor and a ceiling. Geometry: layout delta 0.50 %, PASS, same-place faces 0. Bake with 128 samples started (`build/chain2.out`).
- 1 January, 17:05: critic round 3: look delta 22.80 %. Its list of faults worked through: sun shadows, veneer seam, black leaves, round parts, lobby relief, lift lining, exposure.
- 1 January, 17:30: geometry: layout delta 0.50 %, PASS, same-place faces 0. Last full light calculation started (128 samples).
- 1 January, 18:07: light calculation done (37 min). Critic round 4: look delta 18.74 %. Version 2 pushed to ACE-LAYOUT at 18:16. Flicker: moving 0.37 %, standing 0.20 % of the picture (before 0.70 and 0.39).
- 1 January, 18:27: new outside view, crown-cut veneer, pores in the stone, polished floors, lighter privacy bands, no burnt desk. Critic round 5 (the last) started.
- 1 January, 18:45: critic round 5: look delta 16.68 % (ours 6.73, benchmark 7.97). Last improvement without a new light calculation: every board and rib has its own cut of veneer (`tools/own_cut.py`), calmer grain, lighter teal cloth, calmer wall screen, sharper view, faint reflections in the windows. Next: stills, films, `office.blend`, the six tests, report, push.
- 1 January, 18:48: version 3 pushed to ACE-LAYOUT. Critic round 6: 18.15 % (ours 6.83, benchmark 8.23).
- 1 January, 19:10: critic round 7: 18.15 % (ours 6.46, benchmark 7.86). Rounds 6 and 7 together gain nothing over round 5: stop rule of section 9 reached.
- 1 January, 19:25: look fixes after round 7 (see `NOTES.md`), 12 views shot again, round 8 and the 12 final stills started. Next: films, final tests, report, push.
- 1 January, 19:28: critic round 8: 27.07 % (ours 5.86, benchmark 8.03). Eight rounds done, loop closed. The look target is missed.
- 1 January, 19:49: 12 final stills (2560 x 1440) and `deliver/office.blend` written.
- 1 January, 19:31: reflections in the glass no longer break thin lights into dashes (`web/src/engine.js`). Flicker: moving 0.37 %, standing 0.18 %.
- 1 January, 20:30: all six tests of section 10 passed on the final data, numbers in `deliver/REPORT.md`. Walkthrough packed: 75.6 MB.
- 1 January, 20:31: version 4 pushed to ACE-LAYOUT.
- 1 January, 20:34 to 20:54: films recorded picture by picture: `highlight_16x9.mp4` and `highlight_9x16.mp4` (79.5 s each), `tour_1080p.mp4` (273 s). The portrait film was recorded twice, because the reception shots cut off the company name; `web/film/shots.json` now has its own camera for the tall format.
- 1 January, 21:04: tests 1 to 3 run once more, tests 4 (phone size, without the long door check), 5 and 6 on the packed site: all pass.
- 2 January, 01:50: flicker, second round (owner still saw it). Delivered version against the new one: start of a step 5.06 % of the picture changed, now 0.000; standing 0.149 -> 0.000; stopping 2.83 -> 0.18; day/night change up to 47.9 of 255 -> 0.47; walking, pixels off by more than 8: 0.93 -> 0.63 %. Tests 5 and 6 PASS, test 4 passes in both sizes (without the long door check; the sound check failed once while three browsers ran, passes alone). Packed: 79.7 MB.
- 2 January, 12:00: **version 6** packed, 74.7 MB. New: real view outside in all three times of day, material pictures back in their place (9 % of the surface was stretched), no empty picture in the opening and at the view from above, exposure hangs on the place, resolution glides without steps, steady images in glass and floor, no sky through joints. Causes and cures: `NOTES.md`, section "2 Jan 2027".
  Measured: layout gate 0.50 % PASS; standing still and starting to walk 0.000 % of the picture changed, stopping 0.168 %; trails 0.37 / 0.73 / 0.03 %; opening, view from above, back, jump to a room, turning, tour, next stop, back to the start: no jump by day, at night and in phone quality (before: 91, 71 and 89 of 255); 800 pictures along the tour with nothing missing; at most 239 draw calls and 1.11 million triangles. Tests 1 to 3 and 5 PASS, test 4 on the packed site 32 of 32 in both sizes (without the long door check). Test 6 on the packed site PASS: 98.4 % of 15,134 pictures take 20 ms or less (mean 17.0 ms), at most 239 draw calls and 1.18 million triangles.
- 2 January, 12:10: version 6 pushed to ACE-LAYOUT. Left: score round 9, the 12 stills, `deliver/office.blend` and the three films with the new view outside, long door check, report. After that the work ends.
- 2 January, 12:37: critic round 9 on version 6: look delta 23.47 % (ours 6.11, benchmark 7.98, recognised in 11 of 12). No further rounds.
- 2 January, 12:50: **version 6.1**: the critic of round 9 had named white patches on the stone floor and trees in the glass of inner doors. Both were one mistake in the mirror images of version 6, repaired (`NOTES.md`). Six views looked at again; standing and starting to walk 0.000 %, stopping 0.167 %; camera moves as in version 6.
- 2 January, 13:00: packed 6.1: tests 1 to 3 ALL PASS, test 5 PASS, test 4: picture part PASS in both sizes, the rest see 14:18. A change of room now waits until the cover over the picture is really closed, also on a busy computer.
- 2 January, 14:05: hand-over for version 6.1. Layout gate 0.50 %, PASS. Films recorded again (two highlights of 79.5 s, tour of 273.1 s), `deliver/office.blend` written again (341 MB, all pictures inside), stills 1 to 6 new, `deliver/REPORT.md` new. Test 6 PASS: 99.6 % of 15,334 frames take 20 ms or less, with the energy saver of Chrome off. With it on (battery at 20 % or less, no charger) Chrome draws every page at 30 frames a second, also an empty one.
- Open: stills 7 to 12 are still those of 1 January with the earlier view outside. They need about 24 minutes and a charger: `.venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/stills.py -- OUTDIR --views=07,08,09,10,11,12`, then copy them to `deliver/stills/`.
- 2 January, 14:18: test 4 complete on the packed version 6.1 with the real office, in both sizes: 150 of 150 doors, lifts, drawers and cabinets open (cabinets shut again by a second click), 26 of 26 other checks (buttons, keys, 39 room list entries, 40 map places, tour), 0 console messages. Remember `--engine=real`: without it `ui.test.mjs` drives the plain stand-in engine, and such a run proves nothing about the office. Trails on 6.1: 0.33 / 0.69 / 0.015 %. All six tests of section 10 pass. Stills 07 to 12 rendered again at 14:35 with the present view outside and looked at: all 12 stills now belong to version 6.1. Nothing is left open.
