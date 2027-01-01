# three.js facts for the baked-light viewer

Everything here was read in the source of three 0.188.0 or measured on 2026-12-31 in Chrome 159 (ANGLE Metal) on this Mac (Apple M5, 8 GPU cores, on battery, other jobs running at the same time). No phone was available: every phone statement is an estimate and marked as one.
Runnable pages: `web/lab/`. Start one with `node web/lab/run.mjs "05_box_probe.html?view=sheet&clean" --shot=out.png` (needs `PW_DIR` or `web/node_modules/playwright`), or `node web/lab/serve.mjs 5180` and open it.

"Code" below means one step of the 8 bit display value (0 to 255).

## 0. Decisions

| Topic | Decision | Number behind it |
|---|---|---|
| Renderer | `WebGLRenderer` of three 0.188.0, inline tone mapping straight to the canvas with MSAA | two lightmaps + box probe: 0.5 to 0.6 ms at 1600x900 |
| Bake unit | Cycles "diffuse without colour" is irradiance / pi, so multiply by pi | expected 0.4000, got 0.3941 (rest is energy given to the reflection) |
| Lightmaps | EXR half, DWAA level 45, decoded in 4 workers to RGB9E5, linear filter | 0.93 MB and 16 MB GPU per 2048 map, 20 maps in 1.8 s, no visible bands |
| Day and lamps | two maps, mixed in the shader, tints as uniforms | second map costs 0.06 ms at 1600x900 |
| Chairs | RGB9E5 array texture, texel = slot * vertices + id, attribute `_ID` when a packer touches the mesh | 75 x 8,000 vertices: 4.6 MB, +0.25 to 0.4 ms |
| Reflections | one PMREM probe per room, box projected, scaled by the baked light | error on the floor 18.6 codes without, 8.3 with |
| Stone floors | planar mirror at half size, blurred by roughness and height | error 11.0 to 4.6 codes at roughness .2, cost .11 ms + .2 ms |
| Glass | own slab shader with probe reflection, blend line found by tone mapping twice | 2.9 to 7.3 codes from exact, usual opacity 12 to 28 |
| View transform | AgX as a 3D table made from Blender's own | 0.47 codes rms, three's AgX 7.8 to 10.3 |
| Dither | own triangular noise, +-1 code | widest band 44 px to 2 px |
| Leaves | real outlines for big leaves, cards with corrected alpha to coverage for fine foliage | three's own alpha to coverage loses 14 % of the leaves at 5 m |
| Visibility | hiding by walls solved in the plan for every frame (`lib/plan-visibility.js`) | tour: draw calls 72 to 21, triangles 468,000 to 65,000 (median), nothing visible missing at 258 poses |
| Measuring | read-back batches to compare, animation frame statistics for the acceptance test, charger plugged in | timer query 5 to 60 times too high; 30 Hz limit on low battery |
| Film | pixels of every picture straight into ffmpeg, `record.mjs --mode=raw` | 55 pictures per second at 1920x1080 with x264 crf 14, the full tour in about 2.5 minutes plus drawing time |

## 1. Version and light map units

- npm `latest` is three 0.188.0 (REVISION '188', 2026-12-21). `web/package.json` already has it.
- `lightMap` is added as irradiance: `irradiance += texture2D( lightMap, vLightMapUv ).rgb * lightMapIntensity`, then the diffuse part is `irradiance * albedo / PI * ( 1 - specular energy )`.
- Cycles "diffuse, direct + indirect, without colour" stores irradiance / pi. Plain three therefore needs `lightMapIntensity = Math.PI`. In our own patch the factor pi is in the shader and `lightMapIntensity` stays 1.
- `texture.channel = 1` reads `uv1` (glTF TEXCOORD_1), measured. `flipY = false` for glTF.
- Test for the bake: a closed white furnace (all surfaces emission 1.0) must give 1.0 in the map.
- MeshStandardMaterial takes the energy of the reflection away from the diffuse light. Factor at view angle 0 / 45 / 60 / 75 / 85 degrees:

| roughness | 0 | 45 | 60 | 75 | 85 |
|---|---|---|---|---|---|
| 0.1 | .960 | .958 | .929 | .743 | .371 |
| 0.3 | .960 | .957 | .929 | .797 | .639 |
| 0.5 | .963 | .960 | .943 | .889 | .821 |
| 0.8 | .977 | .974 | .967 | .949 | .920 |
| 1.0 | .985 | .982 | .977 | .963 | .940 |

  A room probe gives this energy back as reflection. A baked material without any probe looks too dark at flat angles.

## 2. HDR lightmaps, 2048 x 2048

Synthetic atlas, 90 % used, highest value 13.75. "wall" = a perfectly smooth quarter, error in codes without dithering. GPU MB is computed from the format. A real bake has more detail, so its files will be larger.

| format | file MB | GPU MB | decode ms | upload ms | rel. RMSE % | p99.9 % | max code | wall rms / max / largest step |
|---|---|---|---|---|---|---|---|---|
| EXR DWAA 45 to RGBA16F | 0.93 | 32 | 252 worker | 8.2 | 0.143 | 0.71 | 1.32 | .049 / .194 / .291 |
| **EXR DWAA 45 to RGB9E5** | **0.93** | **16** | **278 worker** | **5.8** | **0.171** | **0.75** | **1.38** | **.072 / .282 / .452** |
| DWAA 20 | 1.28 | 16 | 279 | 3.3 | 0.139 | 0.51 | 0.95 | .070 / .295 / .414 |
| DWAA 100 | 0.66 | 16 | 272 | 3.4 | 0.227 | 1.05 | 1.80 | .077 / .334 / .450 |
| DWAA 200 | 0.50 | 16 | 256 | 3.5 | 0.314 | 1.47 | 2.83 | .089 / .390 / .527 |
| DWAB 45 | 0.85 | 16 | 234 | 3.3 | 0.171 | 0.75 | 1.38 | .072 / .282 / .452 |
| ZIP | 5.98 | 16 | 197 | 3.4 | 0.092 | 0.22 | 0.23 | .053 / .151 / .228 |
| PIZ | 7.43 | 16 | 280 | 4.5 | 0.092 | 0.22 | 0.23 | .053 / .151 / .228 |
| KTX2 UASTC HDR 4x4 as ASTC HDR | 2.18 | 4 | 5.6 | 3.9 | 0.296 | 2.91 | 6.59 | .062 / .433 / .584 |
| the same as BC6H (desktop GPUs) | 2.18 | 4 | 33 | 3.2 | 0.355 | 3.62 | 8.16 | .069 / .349 / .465 |
| the same without GPU format, RGBA16F | 2.18 | 32 | 58 | 7.6 | 0.296 | 2.91 | 6.59 | .062 / .433 / .584 |
| KTX2 ASTC HDR 6x6 q100 | 0.76 | 1.8 | 2.4 | 2.2 | 0.451 | 4.24 | 9.61 | .060 / .328 / .507 |
| KTX2 6x6 intermediate | 1.29 | - | fails in KTX2Loader r188 | | | | | |
| UltraHDR JPEG, UltraHDRLoader | 0.93 | 32 | 172 main thread | 8.3 | 4.28 | 8.15 | 10.4 | 3.15 / 6.09 / 2.94, bands |
| gain map, own shader, q95 | 0.93 | 32 | 11 | 40 | 0.91 | 3.7 | 4.5 | .340 / 2.18 / 3.01, bands |

20 maps DWAA 45 with 4 workers: 1.81 s in all.

- **Take EXR DWAA 45 to RGB9E5.** Works on every WebGL2 device, filters linearly, best quality per MB. `EXRLoader` r188 decodes DWAA and DWAB, but gives only half or float: the packing to RGB9E5 is in `lib/exr-worker.js` (`UnsignedInt5999Type`, `RGBFormat`).
- 20 maps of 2048 are 320 MB on the GPU, of 1024 only 80 MB. Give phones a 1024 set (estimate: 320 MB is too much for many phones).
- Second choice when GPU memory is the limit: KTX2 UASTC HDR 4x4 (80 MB GPU for 20 maps, 44 MB to download). ASTC HDR 6x6 is smaller still, but needs a GPU with ASTC HDR and fails on most desktop PCs.
- Rejected: gain maps (visible bands on white walls, wrong values).
- **Row order trap.** `EXRLoader` returns the bottom row first (Blender's v). glTF `uv1` is (u, 1 - v) and wants the top row first. The worker turns the rows (`rows: 'top'`). basisu files already have the top row first.
- Encoder: `basisu` 3.0 from Homebrew `basis_universal` (not installed on the system). `basisu -uastc_hdr_4x4 -effort 3 -linear map.exr -output_file map.ktx2`, 2.9 s per map. There is no Homebrew formula for KTX-Software (`toktx`) or for the ARM astc encoder.

```js
import { LightmapLoader } from './lib/lightmap-loader.js';
const lm = new LightmapLoader( 4 );             // four workers
const day = await lm.load( 'zone1_day.exr' );   // DataTexture, RGB9E5, LinearFilter, channel 1, flipY false
```

esbuild does not bundle the worker by itself: give `lib/exr-worker.js` its own entry point. `decode()` was measured, `load()` itself has not run yet.

## 3. Two lightmaps in one MeshStandardMaterial

`lib/baked-material.js` is one `onBeforeCompile` for all baked surfaces. Use:

```js
import { bake, setLight, LIGHT } from './lib/baked-material.js';
bake( material, { day, lamps, room } );                                   // walls, furniture
bake( floorMaterial, { day, lamps, room, mirror } );                      // stone floor
bake( chairMaterial, { vertex: { texture, count: 8000, id: true }, room } ); // chairs
setLight( 0.5, 2, [ 1, .8, .6 ], [ 1, .9, .7 ] );                          // day, lamps, tint of day, tint of lamps
```

Measured (float read-back, albedo .8): day .5 with tint (1, .8, .6) + lamps 2 with tint (1, .9, .7) gives (.671, .474, .277), expected (.672, .474, .277). One map 0.141 ms, two maps 0.199 ms at 1600x900.

Traps found:

1. **Ambient light counts twice.** As soon as a material has a PMREM env map, three adds `getIBLIrradiance( normal )` to the diffuse light, on top of the lightmap. Env map of radiance 1 lifts 0.394 to 1.197. The patch removes this part for baked surfaces and keeps the reflection.
2. **Anchors must be single lines.** The build of three strips comments and empty lines from the shader chunks. The patch checks every anchor and throws a clear error if three changed.
3. **`onBeforeCompile` is not called again** when a material goes back to a combination of defines it had before: three takes the cached program and keeps the uniforms of the last combination (wrong probe box, wrong map). `bake()` therefore calls `material.dispose()` when a material is baked a second time.
4. `material.dithering` also adds its noise to render targets (probes, mirror). The patch has its own dither with a switch, see 8.
5. Old patches for `textureCubeUV` / `ENVMAP_TYPE_CUBE_UV` are dead: since r186 to r188 PMREM is a real cube map with GGX mips (`ENVMAP_TYPE_PMREM`, `ENVMAP_MAX_LOD`).

## 4. Baked light per instance and vertex

75 instances of a mesh with 8,000 vertices and 15,522 triangles. That is 1.16 M triangles, nearly the whole budget of 1.2 M: chairs need fewer triangles or a second level of detail.

- `gl_VertexID` is the index value for indexed geometry (8,000 of 8,000 right, also with a draw range) .
- After meshopt `reorderMesh` a texture in the old order is wrong for 7,997 of 8,000 vertices. gltfpack 1.3.0 reorders as well, even with `-noq`. It drops an attribute called `_BAKEID` but keeps **`_ID`**, which arrives in three as attribute `_id`. With it the light is right after packing.
- Rule: write the integer attribute `_ID` = vertex number at bake time and use it (`id: true`, copied to `bakeId`). Only if nothing touches the mesh after the bake, `gl_VertexID` is enough.
- `gl_InstanceID` changes when instances are sorted or culled: then give the slot as an instanced attribute `bakeSlot` (`slot: true`).
- Texture: `DataArrayTexture` 2048 x 293 x 2 layers (day, lamps), RGB9E5, `texelFetch`: 4.6 MB for both states. Packing in JS 22 ms.

| 75 chairs, 1600x900, MSAA | wall ms |
|---|---|
| no baked light | 0.995 |
| RGB9E5 | 1.235 |
| RGBA16F | 1.373 |
| RGB9E5 with id attribute | 1.373 |
| `LightProbeGridWebGL` of three (14 x 4 x 7 probes) | 1.822, its own capture 463 ms |

`LightProbeGridWebGL` has another problem: it lights every lit material in the scene, so lightmapped walls would get the light twice.

## 5. One reflection probe per room

`lib/room-probes.js` takes six pictures of the baked scene from the middle of the room (`CubeCamera`, half float, no tone mapping) and filters them with `PMREMGenerator.fromCubemap( cube, existingTarget )`.

```js
const probes = new RoomProbes( renderer, scene, rooms, { size: 256 } );   // rooms: [ { name, min, max, position } ]
bake( material, { day, lamps, room: rooms[ i ] } );
probes.captureAll( 2 );                                                    // second round: rooms see each other's reflections
// when the light changes
setLight( day, lamps ); probes.invalidate();
// every frame: one room per call, the visitor's room first
probes.update( currentRoom );
```

- Box projection: `boxProject()` in the patch, right before the texture fetch in `getIBLRadiance`. The point is clamped into the box (door reveals lie outside), the lobe gets narrower for near walls.
- Error against a path traced picture (960x540, floor roughness .3): floor 18.6 codes without projection, 9.2 with, 8.3 with projection and scaling by the baked light. The rest is the missing mirror picture of the furniture, see 6.

| cube size | six views | prefilter | together, busy GPU | one capture alone, blocking | PMREM face | MB per room |
|---|---|---|---|---|---|---|
| 128 | 0.7 ms | 4.5 ms | 9.6 ms | 12 ms | 256 | 4 |
| 256 | 0.4 ms | 8.5 ms | 9.4 ms | 12 ms | 256 | 4 |
| 512 | 0.7 ms | 9.1 ms | 10.6 ms | 35 ms | 512 | 16 |

- **128 brings nothing:** `PMREMGenerator` has a smallest size of 256 and scales smaller cubes up. Take 256.
- The prefilter is the cost, not the six views. One room per frame is right on this Mac. Never capture all rooms in one frame.
- During a slow change of the light: capture at the start and the end, and refresh only the visitor's room in between.
- Merging: merge per **room and material**, not per lightmap zone and material. A zone is only a texture reference, so a room can use the maps of its zone. One material clone per room shares the program.
- If meshes must stay merged over several rooms: `RoomProbes( ..., { array: true } )` copies the probes into one octahedral array and the vertex attribute `room` picks the layer (`bake( material, { roomArray: probes.array } )`). Same error (8.3 codes), about +0.1 ms per frame at 1600x900.

## 6. Soft mirror for honed stone floors

`lib/planar-mirror.js` draws the scene once more from below the floor (camera reflected at y = height, oblique near plane at the floor), at half size, half float, no MSAA. A second small pass writes the **height of every mirrored point into alpha** and three builds mip levels. The floor material blurs the picture by roughness and by that height: sharp at the foot of a wall, soft at the ceiling. three applies Fresnel, because the mirror simply replaces the probe radiance.

```js
const mirror = new FloorMirror( { height: 0, scale: .5, layer: 1 } );   // layer 1 = all that may be seen in the floor
mirror.floors = floorMeshes.map( m => new THREE.Box3().setFromObject( m ) );   // nothing is drawn when no floor is in view
bake( floorMaterial, { day, lamps, room, mirror, mirrorTaps: 1 } );
// every frame, before renderer.render()
mirror.update( renderer, scene, camera );
```

Floor error against the path traced picture, in codes, rms / bias:

| roughness | probe only | mirror, 7 look-ups along the lobe (taps 3) | taps 1 | taps 0 (one look-up, round) | quarter size | full size |
|---|---|---|---|---|---|---|
| .2 | 11.0 / 2.7 | 4.6 / .1 | 4.6 / .2 | 5.0 / .2 | 4.9 / .3 | 4.6 / .2 |
| .3 | 8.7 / 1.7 | 6.0 / .5 | 5.8 / .5 | 6.0 / .6 | 6.3 / .7 | 5.9 / .5 |
| .45 | 6.4 / .1 | 5.7 / -.8 | 5.7 / -.9 | 5.4 / -.4 | 5.9 / -.5 | 5.6 / -.9 |

The reference has 160 samples per pixel, so part of the rest is its own noise. The width of the lobe (`MIRROR_LOBE` 1.1) was fitted against the reference at three roughness values.

| cost at 1600x900, small test scene | wall ms | MB |
|---|---|---|
| mirror picture, quarter size 400x224 | .09 | 1.9 |
| **half size 800x448** | **.11** | **7.7** |
| half size with 4x MSAA | .35 | 24 |
| full size | .38 | 31 |
| main pass, floor with probe only | .52 | |
| main pass, taps 0 | .56 | |
| main pass, taps 1 | .72 | |
| main pass, taps 3 | 1.07 | |

- **Decision:** half size, no MSAA, taps 1 on the desktop, taps 0 on phones, taps 3 only for the film.
- In the real office the mirror is a second geometry pass: every draw call and triangle in its layer counts twice. Keep chairs, walls, lights and glass frames in layer 1; leave out floors, plants with many leaves, small things on desks.
- One mirror works for all floors at the same height. `every: 2` updates it every second frame and keeps picture and matrix together (not checked in motion).
- **Objects that stand on the floor need an underside.** The mirror looks from below: with open bottoms a bright gap appears at the feet of tables and cabinets. A dark cap that is only in layer 1 is enough.
- three's own `Reflector` is a sharp mirror and not usable for honed stone.

## 7. Thin glass without a transmission pass

`lib/glass.js`. One pane is one flat quad. The shader has the full slab formula (Fresnel n = 1.52, all inner bounces, slightly green body), the reflection comes sharp from the box projected probe of the room in front of the pane.

```js
const pane = new THREE.Mesh( panes, glassMaterial( { front: roomA, back: roomB } ) );      // front = room on the side of the normal
const win  = new THREE.Mesh( panes, glassMaterial( { front: roomA, outside: { value: skyColour } } ) );
const edge = bake( glassEdgeMaterial(), { room: roomA } );                                  // 12 mm strips around the pane
```

- **Why not `opacity`:** tone mapping happens inside the materials, so the canvas holds display values, and light added there is wrong. Calculated over 180 cases: alpha-over 30 codes rms, screen blend 20 codes rms.
- What the shader does instead: it looks up what is behind the pane in the probe of the room behind, tone maps "with glass" and "without glass" at half and at double that brightness, and gives the blend unit the straight line through both (`ONE, ONE_MINUS_SRC_ALPHA`). In linear targets (probe, mirror) the same line is exact.
- Error on the glass against linear blending in a float buffer, codes rms: camera towards the dark room 2.9 (usual `opacity .1` material 27.8, no glass 31.9), camera towards the windows 7.3 (usual 11.9). In the second picture part of the difference is the reference itself, see the note on MSAA in 8.
- Cost, panes over a large part of the picture at 1600x900: +0.20 ms (usual transparent standard material +0.14 ms).
- Merge the panes of one wall into one mesh. Panes that overlap in view (door leaf in front of a wall) must be separate meshes, three sorts them by distance.
- The body and edge colours are chosen by eye, not from a data sheet.
- A 256 probe gives a slightly soft reflection of lamps in the glass. If a hero glass wall needs it sharper, capture that room at 512 (16 MB, 35 ms for one blocking capture).

## 8. View transform and dither

**three's AgX is not Blender's AgX.** Blender 5.3 uses a table (`AgX_Base_sRGB.cube`: E-Gamut, log2, own inset and outset, partial hue restore, display power 2.4). three has the polynomial version from Filament with display power 2.2 and is brighter in the mid tones. Calculated from both sources, checked in the browser on 44 colours.

| grey, scene linear | .01 | .02 | .05 | .1 | .18 | .3 | .5 | 1 | 2 | 4 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Blender AgX | 18.5 | 31.9 | 57.9 | 86.8 | 117.6 | 145.4 | 169.6 | 196.6 | 217.2 | 233.0 | 254.6 |
| three AgX | 17.9 | 36.7 | 70.1 | 100.3 | 127.6 | 151.5 | 174.4 | 201.9 | 223.7 | 238.7 | 254.5 |

| material colour | Blender AgX | three AgX |
|---|---|---|
| plaster .78 .76 .72 | 188 187 185 | 193 191 190 |
| limestone .56 .52 .46 | 175 171 166 | 179 176 171 |
| oak .27 .17 .10 | 140 113 88 | 147 124 103 |
| teal .02 .13 .13 | 32 99 100 | 53 113 113 |
| bronze .05 .042 .035 | 57 52 46 | 70 63 56 |

| variant | rms in codes over palette and exposures | largest |
|---|---|---|
| three `AgXToneMapping` | 7.8 to 10.3 | 41 |
| the same with exposure x 0.785 (-0.35 EV), the best single offset | 4.0 to 4.8 | 32 |
| three's formula with display power 2.4 | 4.2 | 33 |
| own refit of the formula, 26 numbers | 2.6 | 25 |
| **3D table 57 x 57 x 57, `lib/view-transform.js`** | **0.3 calculated, 0.47 measured on the canvas** | **2 measured, 5 calculated** |
| 3D table 41 (269 KB) / 33 (140 KB) | 0.43 / 0.73 | 9 |
| Khronos PBR Neutral, three against Blender | 0.7 | 5.7 |

```js
await installAgX( renderer, 'agx_57.bin' );   // before the first material is compiled
renderer.toneMappingExposure = 2 ** ev;       // ev = view_settings.exposure in Blender
```

- The table costs nothing: main pass 0.259 ms with it, 0.283 ms with three's AgX, 1600x900.
- File: 741 KB, 286 KB with gzip. Made by `make_view_lut.py` from the installed Blender (look "None"; another look would be calculated into the table).
- **Licence open:** neither the repository named in Blender's `config.ocio` nor the original AgX repository states a licence for the table, and the `ocio-license.txt` it mentions is not in the app. If that is a problem, render a colour chart through Blender's own view and build the table from that picture, or use Khronos PBR Neutral, which fits without any table.
- The table works only with tone mapping inside the materials (three's default). The output pass of `outputBufferType: HalfFloatType` is GLSL 1 and fails to compile with a 3D texture.
- **Keep three's default output** (tone mapping in the materials, straight to the MSAA canvas). MSAA then averages display values and mullions in front of a bright sky stay clean. With a float buffer and tone mapping at the end the sky eats the thin frames (seen in the glass test).

**Dither.** Wall with a slow gradient, 1600 px wide:

| | widest band | error of the local mean | noise |
|---|---|---|---|
| nothing | 44 px | .29 codes | 0 |
| three `material.dithering` | 4 px | .04 | .41 |
| own, triangular +-1 code, in `bake()` | 2 px | .04 | .50 |

Use the own one: it has a switch (`LIGHT.uDither`), and three's version also writes its noise into probes and mirrors. Materials that do not go through `bake()` can use `dithering: true`, but only if they are not in the probe or mirror layer.

## 9. Leaves with 4x MSAA

`09_leaves_a2c.html`. Truth is the mean of 64 pictures with shifted sub pixels. 420 leaves of 140 x 60 mm in one plant, 40 degree lens, 540 px high. Error in codes rms over the pixels with leaves / sum of leaf cover against the truth.

| | 2 m | 5 m | 10 m | 12 plants, 5,040 leaves, 1600x900 |
|---|---|---|---|---|
| `alphaTest: .5` | 12.8 / 1.00 | 18.6 / 1.01 | 22.7 / 1.04 | .287 ms |
| three `alphaToCoverage` + `alphaTest` | 21.2 / **.95** | 33.2 / **.86** | 41.6 / **.75** | |
| **`alphaToCoverage` with the centred formula** | **7.1 / 1.00** | **11.5 / 1.00** | **16.2 / 1.01** | **.286 ms** |
| the same + mips that keep the cover | 7.1 / 1.00 | 11.4 / 1.00 | 17.5 / .98 | |
| `alphaHash` | 21.0 / 1.00 | 28.7 / 1.01 | 33.5 / 1.02 | .536 ms |
| **real leaf outline, 26 triangles** | **6.4 / 1.00** | **8.1 / 1.00** | **11.1 / 1.02** | **.529 ms, 131,040 triangles** |

- three's own alpha to coverage makes every leaf half a pixel smaller at the edge, because its ramp starts at `alphaTest` and does not lie around it. A plant loses 14 % of its leaves at 5 m and 25 % at 10 m. Repair:

```js
material.alphaTest = .5; material.alphaToCoverage = true;          // needs the MSAA canvas
material.onBeforeCompile = shader => {
	const a = 'diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );';
	const c = THREE.ShaderChunk.alphatest_fragment;
	if ( ! c.includes( a ) ) throw new Error( 'alphatest_fragment differs from r188' );
	shader.fragmentShader = shader.fragmentShader.replace( '#include <alphatest_fragment>', () => c.replace( a,
		'diffuseColor.a = clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), 1e-4 ) + 0.5, 0.0, 1.0 );' ) );
};
```

- **Decision:** plants with big leaves near the visitor get real leaf outlines (count their triangles against the 1.2 M). Fine foliage gets cards with alpha to coverage and the formula above. No `alphaHash` (noise, twice the time).
- Weak point of alpha to coverage, seen in the picture: where many leaves overlap, thin light seams show the background, because two leaves with the same coverage use the same samples. Real outlines and alpha test do not have this.
- Fill the colour of the leaf texture beyond the outline, otherwise a light rim appears.
- `bake()` sets its own `onBeforeCompile`: for baked leaves this replacement has to go into the same function (not built).
- Leave plants out of the floor mirror layer.

## 10. Visibility and measuring

### What to draw

`10_visibility_timing.html` uses the real `plan/ace_plan.json` and the real path `build/tour_camera.json` (every 30th of 7,723 poses, 84 degrees, 1600x900) with proxy meshes: 40 rooms and zones, one mesh per room and material (250 meshes), 89 chairs in 10 instanced models with 5,808 triangles each, 894,000 triangles in all. The triangle numbers of the proxies are assumptions, the draw calls depend on the final merging.

| along the tour | draw calls median / p95 / max | triangles median / p95 / max | chairs drawn median / p95 / max |
|---|---|---|---|
| three's frustum test alone | 72 / 169 / 221 | 468,000 / 654,000 / 823,000 | 89 always |
| **`lib/plan-visibility.js` + frustum test** | **21 / 78 / 110** | **65,000 / 302,000 / 364,000** | **5 / 26 / 30** |
| really visible (one colour per object, 1600x900) | 11 / 54 / 85 | | 3 / 9 / 12 |

**Decision:** no stored visibility sets. All walls reach the ceiling, so hiding is a 2D question and can be solved for the exact camera position in every frame: a ring of 2,048 directions gets the distance to the nearest opaque wall, an object is drawn when any part of its footprint is nearer. Glass and open doors do not hide, shut timber and fire doors do. Checked against the picture with one colour per object at 258 poses: **nothing visible was left out** (with walls grown by 10 mm there were 6 cases, up to 342 pixels: keep `grow` at 1 mm).

```js
import { PlanVisibility, footprint } from './lib/plan-visibility.js';
const vis = new PlanVisibility( [ ...walls, ...columns, ...shutDoors ] );       // [ x0, z0, x1, z1 ] in metres, from ace_plan.json: x / 1000, y / 1000
const items = meshes.map( m => ( { object: m, rects: m.userData.rects || [ footprint( m ) ] } ) ); // rects: footprints of the single things in a merged mesh, exported from Blender
// every frame, before mirror.update() and renderer.render()
vis.look( camera ).apply( items );
for ( const c of chairs ) vis.instances( c.mesh, c.rects );                      // moves visible instances to the front, sets count, keeps bakeSlot for the baked light
```

- A merged mesh needs the footprints of its parts, otherwise its bounding box covers half the floor and it is always drawn. Footprints must be measured on the final model.
- Walls with windows count as opaque: no window of this plan looks into another part of the office.
- three's own test does nothing for the chairs: an `InstancedMesh` is culled only as a whole.
- The mirror pass looks in the same directions, so one `look()` serves both passes. While a probe is captured, call `vis.look( null, x, z )` for the full circle.
- Cost with 4,096 directions: 0.06 ms for the ring, 0.35 ms together with 250 meshes and 89 chairs, on the CPU of this Mac (2,048 directions: about half, not measured). With these light proxies the frame does not get faster on this Mac (0.86 ms without, 1.00 ms with, 4,096 directions); the gain is for the real model, for the second pass of the mirror and for phones.

### Measuring

`10b_frame_times.html`, one full-screen shader with three loads, 1600x900, no MSAA:

| load | read-back batches | timer query in the running loop, median / min | timer query while the GPU is busy, median | animation frame interval p50 / p95 |
|---|---|---|---|---|
| light | **0.08 ms** | 1.84 / 0.41 | 11 | 33.3 / 33.3 |
| middle | **2.1 ms** | 13.1 / 12.1 | 242 | 33.3 / 33.3 |
| heavy | **5.9 ms** | 71 / 35 | 344 | 33.3 / 50 |

- **Trap: this run was made with 5 % battery and Chrome gave only 30 animation frames per second, even for the 0.08 ms load** (macOS low power mode was off; most likely Chrome's own energy saver, not proven). The test "95 % of the frames within 20 ms" can only pass with the charger plugged in. A pixel ratio that only looks at the interval would go down to the minimum for nothing (it did: 1.5, 1.05, 0.75).
- `EXT_disjoint_timer_query_webgl2` exists here, but its values were 5 to 60 times too high and never flagged as disjoint: they contain waiting time and the low clock of an idle GPU. Do not judge by it. Compare variants with batches of 40 frames closed by a 1 pixel `readPixels` from the target that was written last (`measure()` in `lib/lab.js`, minimum of 7 batches).
- What the visitor gets: `FrameStats` in `lib/frame-stats.js` (p50, p95, share within 20 ms). The interval shows missed frames, not the reserve.
- `AutoPixelRatio` in the same file takes the period of the screen from the loading screen (`screenPeriod()`) and takes a step back that did not help. **This second version was written after the finding above and has not run through its test yet** (`10b_frame_times.html?quick`; the first try hit the time limit because the load was too heavy, the load is lowered now).
- Counters: `renderer.info.autoReset = false`, `renderer.info.reset()` once at the start of the frame, then `info.render.calls` and `info.render.triangles` hold the sum of probe, mirror and main pass. A full-screen pass counts as one call.

## 11. Recording a film picture by picture

`11_record.html` + `record.mjs`. The page offers `window.film = { draw( i ), run( mode, from, to, url ), W, H, FPS }`; picture `i` depends on `i / 30` only, never on the clock. 1920x1080, 60 pictures (30 for PNG and JPEG, 24 for the screenshots), headless Chrome, light test scene (246,000 triangles). The drawing time of the real scene comes on top.

| way | pictures per second | 257 s of film (7,710 pictures) | size of 60 pictures |
|---|---|---|---|
| **pixels straight into ffmpeg, x264 crf 14 medium** | **55** | **2.4 min** | 1.3 MB |
| pixels straight into ffmpeg, `h264_videotoolbox` 80 Mbit/s | 87 | 1.5 min | 12.6 MB |
| `canvas.toBlob` PNG files | 30 | 4.3 min | 77 MB |
| `canvas.toBlob` JPEG .95 files | 33 | 3.9 min | 11.5 MB |
| WebCodecs H.264, 80 Mbit/s asked | 119 | 1.1 min | 12.3 MB |
| Playwright `page.screenshot` | 6 | 21.6 min | 20 MB per 24 |

- Two complete runs in two browsers gave the same SHA-256 over all 60 raw pictures: the recording is deterministic.
- **Decision:** `node web/lab/record.mjs "11_record.html" --mode=raw --from=0 --to=7710 --out=DIR`. No picture files, no quality loss before the encoder, colours tagged bt709 limited range. PNG only where a cutting program needs single pictures.
- Send the pixels as a `Blob`. The same bytes as a `Uint8Array` body needed 280 ms per picture (3.5 pictures per second). Take the type off image Blobs, otherwise Chrome asks first with an OPTIONS request.
- ffmpeg prints "Truncating packet of size 8294400 to 65536" once at the start. Harmless: 60 of 60 pictures arrive and fit the PNG files (42.3 dB with x264 crf 14, 50.1 dB with 80 Mbit/s, both with the dither noise in the picture).
- `readPixels` gives the bottom row first, `record.mjs` turns it with `vflip`.
- For the film use what the live viewer cannot afford: pixel ratio 2 with a smaller picture made by ffmpeg, mirror taps 3, probes captured for the exact light, `AutoPixelRatio` off, all textures loaded before picture 0.
- Vertical film: open the page with `?w=1080&h=1920` (tested with 10 pictures, 41 per second).
- WebCodecs is the fastest way and its colours are right (picture 10 against the PNG: 0.79 codes rms, x264 crf 14: 1.14). It has no constant quality mode in this test and needs `ffmpeg -framerate 30 -f h264 -i film.h264 -c copy film.mp4` afterwards.

## 12. Not done, not tested

- No phone was available. Every phone statement is an estimate.
- `LightmapLoader.load()` and the second version of `AutoPixelRatio` have not run. `FloorMirror` with `every: 2` and its test "is a floor in view" were not checked in motion.
- `RoomProbes` does not switch the floor mirror off while it captures: set `mirror.uniforms.uMirrorInfo.value.z = 0` before and 1 after, otherwise the probe sees the mirror picture of the last visitor position (seen in the code, not built).
- Leaves with baked light: the corrected alpha to coverage is not in `bake()` yet.
- `03_two_lightmaps.html` and `04_instanced_irradiance.html` were not run again after the last changes to `lib/`.
