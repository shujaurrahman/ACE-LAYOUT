# How the viewer is put together

Three parts, each in its own files under `web/src/`. They only talk through what is written here.

| Part | Files | Does |
|---|---|---|
| Engine | `engine.js` and its helpers in `engine/` | loads the model, draws it: light, materials, reflections, glass, sky, doors, plan view, stills |
| Pilot | `walk.js`, `pilot.js`, `tour.js`, `input.js` | everything that moves the camera or the visitor, all input on the canvas, opens doors near the visitor |
| Interface | `index.html`, `style.css`, `ui/*.js`, `main.js` | everything in the page around the canvas: loading, opening, buttons, map, room list, room name, sound, help |

`main.js` joins them. `engine-mock.js` is a stand-in for the engine with the same interface: plain boxes from `plan.json`. Choose it with `?engine=mock`. It exists so that pilot and interface can be written and tested before the real engine is ready.

Plain JavaScript modules, no framework, no TypeScript. `three` is the only library. Nothing is loaded from the internet. `node web/build.mjs` bundles to `web/dist/`; `node web/build.mjs --serve` builds, watches and serves `http://localhost:8090/`.

## Units and angles

Metres, three.js axes: `x` east, `y` up, `z` south. Plan point = `(x, z)`.
`yaw` 0 looks east, grows counter-clockwise seen from above (north = π/2). `pitch` below 0 looks down. Looking direction = `(cos yaw · cos pitch, sin pitch, −sin yaw · cos pitch)`. For a three.js camera with rotation order `YXZ`: `rotation.y = yaw − π/2`, `rotation.x = pitch`.
A pose is `{ x, y, z, yaw, pitch }`, `y` = eye height.

## Data: `data/plan.json`

Made by `tools/export_plan.py`. Fields:

- `eye` 1.6, `speed` 1.35, `radius` 0.225, `fov` 84 (degrees **across** the picture), `start` `[x, z, yaw]`, `bounds` `[x0, z0, x1, z1]`, `outline` ring, `note` (the line that must be shown in the viewer)
- `rooms` `[{ id, name, unnamed, ring [[x, z]…], ceil, label [x, z], enter [x, z, yaw], doors [ids] }]`: the 21 rooms. `name` is the name on the drawing; `unnamed: true` = the drawing gives none, the name is ours
- `areas` `[{ id, name, rect [x0, z0, x1, z1], ceil, label, enter }]`: open floor zones, **smallest first**. A point belongs to the room whose ring contains it, else to the first area whose rect contains it
- `solids` `[{ id, kind, ring, y0, y1 }]`: what a body cannot pass. `kind`: wall, column, shaft, glass, stair, furniture, seat. Rings may touch and overlap
- `doors` `[{ id, kind 'glass'|'double'|'timber'|'fire', leads, opening [x0, z0, x1, z1], rest 1 open | 0 shut, rooms [a, b], leaves [{ name, hinge [x, z], shut [dx, dz], open [dx, dz], w, t, h }] }]`: `shut` and `open` are the directions of the leaf from the hinge. The leaf turns 90° between them. Shut, its thickness `t` lies on the side away from `open`; open, towards `shut`
- `lifts` `[{ id, opening, car [x0, z0, x1, z1], rest 0 }]`: two leaves slide apart
- `tour` `{ file, fps 30, frames, stops [{ name, frame, room, look [x, y, z], hold }] }`; the file holds `frames` × 4 little-endian float32: `x, z, yaw, pitch`; yaw runs on without jumps. `frame` counts from 1 and marks the end of the stop's hold
- `map` `{ file, small, width, height, rect [x0, z0, x1, z1] }`: the real drawing as a picture and the piece of plan it covers

## Engine

```js
import { Office } from './engine.js';
const office = new Office(canvas, { data: 'data/', quality: 'auto' });   // quality: 'auto' | 'phone' | 'desktop' | 'film'
await office.load(({ loaded, total, step }) => {});                       // bytes and a short text
office.plan                    // plan.json
office.data                    // the folder given above; the pilot loads `tour.file` from it
office.camera                  // THREE.PerspectiveCamera, rotation order YXZ. Only the pilot writes to it
office.fovAcross(84)           // sets the angle across the picture; on tall screens limited so that the picture does not become a fisheye
office.resize()                // call when the canvas changes size
office.render(dt)              // draws one frame, eases doors and light. Call once per frame, after pilot.update(dt)
office.setTime('day' | 'sunset' | 'night', seconds = 1.2)
office.time                    // current name
office.movers                  // [{ id, kind: 'door' | 'lift' | 'drawer' | 'cabinet', room, name, at [x, y, z], open 0…1, target 0…1 }]
office.move(id, target)        // starts to open (1) or shut (0); the engine eases `open`. Pairs move together
office.pick(ndcX, ndcY)        // null or { point {x, y, z}, normal, floor: bool, mover: id | null, room: id | null }
office.setPlanView(on)         // 3D plan view: cut below the ceiling, calm light background
office.setGrow(t)              // opening: 0 = the drawing lies flat, 1 = the finished office
office.setVisitor(x, z)        // where the visitor stands: chooses reflections, exposure and what must be drawn
office.stats                   // { calls, triangles, ms, ratio }
office.on(name, fn)            // 'mover' ({ id, kind, opening: bool }) when one starts to move
```

## How a picture is drawn

- **Pieces.** `data.js` joins all pieces with the same form, material and light map to one mesh (`office.joins`). `office.items` keeps the single pieces with their `rects`; for every picture `#show()` writes the ranges that can be seen into the mesh, and one `WEBGL_multi_draw` command draws them (a loop if the browser lacks it). Glass stays pane by pane and is drawn back to front.
- **What can be seen** is worked out by `PlanVisibility` from rooms and openings. The level of a piece follows from the nearest part in view: 5.5 and 12 m, times `near` of the quality (desktop 1, film 99, phone .5), times 2.5 when the picture stands still. Chairs change at 4.5 and 10 m.
- **Layers:** MAIN 0 the picture, ECHO 1 coarse copies for the floor's mirror image while moving, PROBE 2 reflection pictures of the rooms, PANE 3 mirror images in glass, FULL 4 the floor's mirror image when still and in the film.
- **Backs:** `material.js` draws the back of every solid body nearly black (`BODY`). Leaves, cloth and glass have two real sides.
- **Closures:** `#closures()` makes a dark plate under the floor (open at the stair, with a tray below it) and a dark lid above the ceilings (`office.lid`, hidden in the plan view).
- **Plan view:** everything above `CUT` (2.695 m) is cut off by an oblique near plane; `office.covers` are the wall tops at 2.690 m.

Fields for tests: `office.settled`, `office.still.n`, `office.fixed = true` (always walking quality), `office.ev`, `office.joins`, `office.items`, `office.panes`, `office.covers`, `office.lid`.

## Pilot

```js
import { Pilot } from './pilot.js';
const pilot = new Pilot(office, canvas);
pilot.update(dt)               // once per frame, before office.render(dt): moves the camera, opens doors near by
pilot.mode                     // 'opening' | 'walk' | 'tour' | 'plan'
pilot.pose                     // { x, y, z, yaw, pitch } of the visitor (in plan view: where the visitor will return to)
pilot.room                     // { id, name } where the visitor is
pilot.startOpening()           // 8 s: drawing flat, walls grow, camera drops into the lift lobby
pilot.skipOpening()
pilot.goTo(roomId)             // jump to a room's `enter` place (the interface fades the picture)
pilot.walkTo(x, z)             // walk there around the furniture; false = no way there, or a flight, a fade or the plan view is on
pilot.turnRound(); pilot.home()
pilot.setPlanView(on)          // orbit camera over the whole floor: turn, tilt, zoom, move; a click on a room flies down into it
pilot.tour                     // { playing, direction 1 | −1, speed .5 … 2, frame, frames, stop (index), stops }
pilot.playTour({ direction, speed, from /* frame */ }); pilot.pauseTour(); pilot.nextStop(); pilot.prevStop(); pilot.setTourSpeed(v); pilot.seekTour(frame)
pilot.leaveTour(); pilot.returnToTour()   // back to the place where it was left
pilot.enabled                  // false while a panel covers the picture
pilot.on(name, fn)
```

Events: `mode` (name), `room` ({ id, name }), `tour` (the tour object, on every change of state or stop), `step` (one footstep; `{ floor: 'stone' | 'carpet' | 'terrazzo' | 'tile', foot: 'left' | 'right', pace: m/s }`), `target` ({ x, z } | null: marker for click-to-walk), `stick` ({ active, x, y, dx, dy }: left thumb on a phone; `x`, `y` = middle of the stick in px on the canvas, `dx`, `dy` −1…1), `door` ({ id, kind, opening }: door, lift, drawer or cabinet), `fade` ({ on, ms }: cover the picture within `ms` (`on: true`) or show it again (`on: false`); the pilot sends it by itself when it has to jump: far tour stops, back to the tour or the entrance from far away, skipping the opening. Before a `goTo` from a button the interface fades by itself).

`walk.js` has no three.js and no DOM in it, it also runs in Node:

```js
export function buildWorld(plan) {}                       // solids, doors, lifts → segments and a grid
export class Walker { step(pose, dx, dz, doors) {} path(from, to, doors) {} reach(from, doors, cell = .1) {} clearance(x, z, doors) {} }
```

`doors` = `{ id: open 0…1 }`, missing = as at rest. `new Walker(buildWorld(plan))`. `step` → `{ x, z, hit }`, `path` → `[{ x, z }, …]` or null (ends at the nearest free place on the same side of the walls when nobody can stand at `to`), `reach` → `{ has(x, z), places, seen, … }`, `clearance` → metres, below 0 inside a solid.

## Interface

`new Interface(office, pilot)` in `ui/`. It listens to the events above and calls the methods above, nothing else. `window.app = { office, pilot, ui }` for the tests.
Every button has an `id` and an `aria-label`; the tests press them by id.

Keys: the pilot takes only the walking keys on `window`, W A S D, arrows, Shift, Q and R, and leaves them alone while the focus is in a text field or a dialog, the arrows also in a slider. During the opening a walking key, Space, Enter, Escape or a click on the picture skips it. All other keys belong to the interface, which then calls the pilot: M plan, O 3D plan view, T tour, Space, B, P, N and + − inside the tour, 1 2 3 day, sunset, night, V sound, H help, F full screen, Esc.
