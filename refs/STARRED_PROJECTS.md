# Two starred open projects: what they do, with numbers

- **A** = `echris6/video-to-3d-walkthrough` (MIT, commit 390f0dc): one house rebuilt from a video. Blender 5.1.1, three.js 0.180.0, one light state (morning sun).
- **B** = `alduhi0/realistic-walkthrough` (MIT, commit cc5432d): an engine that turns plans into walkable buildings. Blender 4.2, three.js, daylight and lamps baked apart.

References are `file:line` from the root of each repository at those commits. Licence texts: `refs/licences/`. If code is ported, keep the MIT notice with it.

How this was made: all documentation, scripts, shaders and tests were read. The parts of A that only copy its video (sea, boats, camera solving, picture plates) were skimmed. No code of either project was run locally.
Both live pages were opened in headless Chrome on this Mac (Apple M5, 8 GPU cores) while other programs were running.
The line references were checked with a script against these commits. No result of their own tests was reproduced.
Labels: **[measured]** = seen on this Mac. **[arithmetic]** = worked out from their numbers. **[our note]** = a suggestion, not from the projects and not tested. Everything else is their code or their own claim.

## 0. The two next to our targets

| | A | B | Our target |
|---|---|---|---|
| Triangles in the model | 2,006,779 [measured] | 81,444 [measured] | 1.2 million in view |
| Triangles per frame, mirrors included | 3.7 to 4.6 million [measured] | 44,000 to 82,000 [measured] | |
| Draw calls per frame, mirrors included | 376 to 549 [measured] | 50 to 122 [measured] | 250 |
| Light maps | 6 x 4096, 3072, 2048, 2 x 1024, half float EXR | per storey: day 1305, lamps 870, 8 bit webp | 10 zones x 2048, day and lamps |
| Light maps on disk | 39.5 MB | 0.58 MB | |
| Light maps in graphics memory | 931 MB [arithmetic] | about 30 MB [arithmetic] | see 1.7 |
| Whole download | 141 MB [measured], "about 120" claimed | 10 MB decoded [measured] | 80 MB, no file over 25 MB |
| Look | close to a photo; soft floor mirror, strong contact light | clean but game-like; chairs barely touch the floor | photo |

A is the model for the picture. B is the model for day and lamps, walking and testing. **A is about twice too heavy for our limits**, so take its methods and not its budgets.

## 1. Bake pipeline

### 1.1 Settings

| | A (`tools/bake.py`) | B (`engine/model/bake.py`) |
|---|---|---|
| Pass | DIFFUSE, direct + indirect, colour off (109-113) | the same (90, 116) |
| Samples, large surfaces | 192, preview 24 (15) | table says lamps 160, day 110 (102) |
| Factors really used | none | size x .85, samples x .45 (`engine/build.js:36`) |
| So the shipped maps have | 192 samples, up to 4096 px | **lamps 870 px / 72 samples, day 1305 px / 49 samples** (sizes confirmed on the files) |
| Samples, light per vertex | 160; **1536 for cloth, sofa, chair, lamps, close leaves** (148) | lamps 57, day 32 after the factor (123) |
| Bounces | 12, diffuse 8, transparent 24 (18) | 4, diffuse 4 (89) |
| Clamp | indirect 4 (18) | indirect 2, direct off (89) |
| Caustics, adaptive sampling | off, off (18) | caustics off (89), light tree on |
| Margin | 6 px, EXTEND (109-113) | 4 px, EXTEND (90) |
| Materials while baking | the real ones | one plain diffuse colour each, no gloss, no metal, no textures (13-20) |
| Glass while baking | lets shadow rays through (`scene/lib.py:49-56`) | left out completely (15) |
| Image | float buffer, Non-Color (97) | float buffer, Linear Rec.709 (111) |
| Time | whole chain (build, bake, pack) about 25 min, preview about 6 min, on an M5 Pro (`docs/GUIDE.md:193-194`, `README.md:66`) | 5 to 15 min per storey without a graphics card |

B gets even walls from only 49 to 72 samples: the denoiser is followed by an edge-aware filter inside each surface (1.6). On the live page they still look a little cloudy. A spends its samples on close, soft objects, where light per vertex shows every speckle.

### 1.2 Geometry before the bake: most dark lines are made here

- **Never build a surface that lies behind another one.** Its texels bake black and bleed into the visible part.
  - The ceiling follows the inside outline of the room, 1 mm into the walls. "Parts of the slab above the walls are black in the light map and drew a dark hairline along every wall" (A `scene/house.py:37-39`, outside soffit 150-151).
  - B cuts every wall side into runs, one per room in front of it. Parts inside another wall are never built, two walls in one line share one face, wall ends are built too (B `engine/model/geo.py:154-202`).
  - Long walls are one solid "so corners carry no seams" (A `scene/house.py:22-25`). A worktop is one slab with a cut-out, "four boards showed their joints" (106-111).
- **Large flat slabs keep sharp corners.** Rounded ones "leave soft wedges of false light" (A `docs/GUIDE.md:199`). Bevels of 2 to 5 mm belong on furniture and edges.
- **Remove faces no visitor can see.** A casts rays from every reachable eye position (1.1 m grid, 1.38 m high) to points on every face (A `tools/bake.py:39-69`). Test it from places off the tour as well (`docs/GUIDE.md:202`).
- **Dark metal is a non-metal in the bake and in the viewer.** A's black metal is colour 17181a, roughness .38, metallic 0; bronze is 1d1a18, roughness .35, metallic 0 (A `scene/house.py:8-17`). Then it takes the baked light instead of going black. Bright steel stays metallic 1 with roughness .28.

### 1.3 Light map UVs

- A joins the objects of a group, then `smart_project(angle_limit=radians(62), island_margin=4./W, area_weight=0., correct_aspect=False)`, and stretches the result to fill the square (A `tools/bake.py:84-87`). Quick, but it needs the repairs of 1.6.
- B gives **every flat surface its own upright rectangle** and packs them with uniform texels per metre (B `engine/model/build.py:8-45`): `GAP=14 # free space between two surfaces in the light picture: smaller, and the light of one bleeds onto the edge of the next` (7).
  - 14 px are counted at 2048. In B's maps that leaves 8.9 px (day) and 6.0 px (lamps) [arithmetic]. **If lamps get a smaller map with the same UVs, count the gap at the smaller size.**
  - Rectangles are inset by half a texel: `(X+(GAP+1)/2+t*(w-GAP-1))/N`.
  - Density weights: walls .8, floor 1, carpet 1.5, ceiling .6 (B `engine/model/scene.py:277-281`, `geo.py:200`).
- Upright rectangles have a second gain: edge-aware filters and hole filling can work per surface, and joints never step like stairs. [our note] Our walls, floors and ceilings are flat polygons, so B's way fits them better than `smart_project`.

### 1.4 DAY and LAMPS (B)

Two full bakes of the same UV layout (B `engine/model/bake.py:104-108`):

```python
if layer=='lamp':
    for l in lights_for(n): add_light(l,lc)
so.hide_render=layer!='day'; bg.inputs[1].default_value=1.5 if layer=='day' else (.0 )
```

- LAMPS = all lamps, no sun, black world. DAY = sun + sky, no lamps. Light adds up linearly, so any mix is correct.
- Sun 11, angle .9 degrees, colour (1,.87,.70). Sky strength 1.5, from (.95,.92,.86) at the horizon to (.42,.60,.95) (92-95). A: sun 7, angle .6 degrees, sky .11 (`scene/build.py:14-20`).
- Lamps vary slowly, so their map may be 2/3 of the day map in each direction. Only DAY has hard sun edges.
- **Gain per room without a new render:** the lamp light of one room is multiplied at export (B `engine/model/export.py:31-33`). The room is found from the point 12 cm in front of the surface. A gain above about 3 shows the noise (B `references/light.md:17`).
- Rooms marked `dark` get no daylight (export.py:49).

### 1.5 Denoising

A, Blender 5 API (A `tools/bake.py:89-96, 119`). B's version is written for Blender 4.2 (`scene.node_tree`, `CompositorNodeComposite`). As far as I know both are gone in Blender 5; not tried here, because only the lead starts Blender.

```python
dn = bpy.data.scenes.new('DN'); ng = bpy.data.node_groups.new('DN', 'CompositorNodeTree')
dn.compositing_node_group = ng
ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
# 3 x CompositorNodeImage -> CompositorNodeDenoise (Image, Albedo, Normal), HDR=True, Prefilter='Accurate' -> NodeGroupOutput
bpy.ops.render.render(write_still=True, scene='DN')   # half float EXR
```

- **Trick: the "albedo" guide is a random flat colour per UV island** (`bmesh_linked_uv_islands`, baked as EMIT with 1 sample, 102-107). The denoiser then does not blur across islands. The normal guide has 4 samples in object space, converted with `*2-1` (114).
- **B fills holes before the denoiser** (`engine/model/denoise.py`):
  - `hidden()` (6-9): a texel is hidden when its LAMP value is under 1e-4 and at least 5 of its 9 neighbours are black too; the mask grows by 1 px. The mask is found in the lamp map and used for both maps.
  - `fill()` (10-22): those texels get the light of their own surface, spread from the lit neighbours, "so the blur cannot spread black stains". Skipped if under 10% of the surface is lit.
  - Then 6 rounds of filling empty texels between islands, "so the denoiser does not darken island borders" (27-33).
- [our note] We use the light map filter of Open Image Denoise. As far as I know it takes no albedo or normal guide, so A's island trick does not work there. Then the filling is what keeps borders clean, or each surface is denoised on its own. Check this in its documentation.

### 1.6 After the bake

- A `tools/lmfix.py`: strips thinner than about 9 px (bevels, rims) are averaged, but only with pixels of the same island: weight `clip((9-thick)/4,0,1)`, radius 4 (14-19). The border is then rebuilt from the nearest valid texel up to 6 px out (`distance_transform_edt(~m, return_indices=True)`, 20).
- B `tidy()` (`engine/model/export.py:38-57`): joint bilateral filter on the logarithm of the light, inside one surface only. Radius 6, sigma 3.2 px, range sigma .24 for lamps and .20 for day, `L=log(mean+.03)`.
- B, ceilings: blurred with sigma 5 when p95 < 4 x median (44-46). Daylight on ceilings is cut at p80 x 1.15 against sun leaks (50-51).
- A `tools/roomlight.py:40`: a 128 x 128 gain map per large surface corrects the broad light towards the reference: `(clip(T,-1.48,1.48)/3+.502)*255` with random dither, read back as `exp2((tex-.502)*3.)`. A cheap way to correct a whole wall without a new bake.

### 1.7 File format, range, banding

| | A | B |
|---|---|---|
| Format | half float EXR, **DWAB quality 92** (`tools/pack.py:15`) | 8 bit webp, quality 93 |
| Coding | linear, no range | `sqrt(clip(light/r,0,1))` (`export.py:14-15`) |
| Range | none needed | per map: `r=min(percentile(max(rgb),99.7)*1.15+1e-4,14)` (74-75) |
| Against banding | half float | random dither before rounding: `e=e+(rng.random(e.shape)-.5)/255*.8` |
| Bytes per pixel on disk | .34 [arithmetic] | day .16, lamps .06 [arithmetic] |
| Error | under 0.5% at the median (`docs/GUIDE.md:195`) | one step is 2/code: 5% at code 40 [arithmetic] |
| Mipmaps | none, linear filter (`app/load.js:79`) | none, linear filter (`app.js:111-112`) |

- One bright sun patch raises `r` for the whole map, and dim walls lose steps. The 99.7 percentile and the dither exist for that reason.
- Both use `NoColorSpace`. A sets `flipY=true` for its EXR files and UV channel 1. B turns the picture in `createImageBitmap(..., {imageOrientation:'flipY', colorSpaceConversion:'none', premultiplyAlpha:'none'})` (`app.js:14`). Without the last two options the browser may change the values.
- **Graphics memory for 10 zones x 2048 x 2 states [arithmetic]:** RGBA half float 671 MB; with lamps at 1365 px 485 MB; RGBA 8 bit 336 MB; 8 bit with small lamp maps 242 MB. A's own 931 MB is for one state only.
- [our note] Another way to 336 MB, but without 8 bit steps: RGB9_E5, a shared-exponent format with 4 bytes per pixel. three.js r180 knows it (`RGBFormat` + `UnsignedInt5999Type`, found in A's copy). One step is about .2 to .4%. The EXR loader does not write it, so the maps must be packed beforehand or while loading. Not tested.
- Disk for the same 20 maps at their rates [arithmetic]: about 28 MB as DWAB, about 9 MB as webp.

### 1.8 Mixing in the shader (B `engine/web/app.js:27-51`, replaces `#include <lights_fragment_maps>`)

```glsl
vec3 eD=texture2D(tDay,vLm).rgb,eL=texture2D(tLamp,vLm).rgb;   // or vertex colours for furniture
eD*=eD*rD;  eL*=eL*rL*vec3(.96,1.,1.08);                       // undo the square root, times the range
vec3 nightSky=vec3(.30,.42,.75)*dot(eD,vec3(.3333));
vec3 eAll=mix(eD*kD,nightSky*.022,night)+eL*kL+vec3(1.,.96,.9)*fill;
irradiance+=eAll*PI;
```

- **The factor PI:** Blender's DIFFUSE bake without colour is light divided by pi. A writes `lightMapIntensity: Math.PI` (`app/load.js:99`), B `irradiance+=eAll*PI`. Same thing. Forgetting it makes the room 3.14 times too dark.
- Diffuse light from the reflection probe is switched off, else it counts twice: A `getIBLIrradiance` returns 0 (`app/load.js:28`), B never adds it.
- Night keeps **2.2% of the daylight, tinted blue**. That saves a third bake. `kD` is set per storey (1.4 and 1.8), fill is .05 inside and 0 outside (131).
- Change between day and night: 1.1 per second. Exposure inside 1.05, outside .42 by day and 1.3 by night, eased (192-196).
- **B's lamps stay fully on by day.** On its live page the upper wall of the hall has a mean luma of 161.2 by day and 159.1 by night, a difference of 1.3% [measured]. Only the window panes tell the time. [our note] Turn the lamps down in the day state, otherwise our day button will seem to do nothing.
- Normal maps act on baked light. A: `irradiance *= clamp(1.+1.15*(dot(pn,L)-dot(gn,L)),.45,1.6)` with one fixed direction (`app/load.js:50-54`). B: `clamp(1.+dot(dn,upV)*1.1+dot(dn,viewDir)*.5,.35,1.8)`. Without this, plaster and fluting look flat.

### 1.9 Symptoms, causes, repairs

| Seen | Cause | Repair | Where |
|---|---|---|---|
| Dark hairline between wall and ceiling | ceiling runs over the wall | build it only to the inside outline | A `scene/house.py:37-39` |
| Black stains on walls after denoising | points behind cornices, lamps, cupboards | fill from the same surface first | B `denoise.py:6-22` |
| Dark borders of islands | empty texels blurred in | fill 6 px before, rebuild 6 px after | B `denoise.py:27-33`, A `lmfix.py:20` |
| Bright line along a corner | light of the neighbour in the map | gap of 14 px at 2048 | B `build.py:7` |
| Black thin edges, bevels, switch plates | island thinner than 9 px | average inside the island, light per vertex, or a constant colour | A `lmfix.py:14-19`, `scene/house.py:206-217`, `app/surfaces.js:231-234` |
| Hairline at slab joints | texel on the joint reads the gap | replace outliers by their neighbours | A `tools/shade.py:26-29` |
| Thin bright line at floor or ceiling | gap between wall and floor polygon | close the gap | B `references/light.md:21-29` |
| Slits where walls of different thickness meet | wall end has no face | build the ends | B `known-mistakes.md` no. 16 |
| Grey thin boxes | light per vertex averaged round the corner | separate faces | A `docs/GUIDE.md:200` |
| Black tiles after a partial bake | shapes changed in other groups too | bake all groups that changed | A `docs/GUIDE.md:201` |
| Rough light stays | a fast render counted as finished | store the quality per part | B `known-mistakes.md` no. 19, `build.js:32-38` |

## 2. Chairs, props, plants, doors

- **Both store light per vertex** for everything that is not a large flat surface. Neither uses a grid of light probes.
- A stores the finished colour (light x texture colour, no gloss) as a float vector `_rad`, shown by an unlit material (A `tools/bake.py:124-170`, `app/load.js:92-97`). B stores light without colour per face corner, so the texture stays sharp (B `bake.py:122-127`). [our note] For two light states B's way is right: two light colours per vertex and one texture.
- **The proxy trick of B** (`bake.py:44-56`): the light is baked on a copy whose corners are pulled towards the middle of the face and lifted: `P=P+d/l*np.minimum(l*.3,.11)+n*.0025`. That is 30% of the way, at most 11 cm, 2.5 mm off the face. No sample point then sits inside the part next to it.
- Faces longer than .75 m are divided so that the light has enough points (B `geo.py:39-60`). A redraws soft shapes with vertices 11 to 13 mm apart (`even`, `scene/furniture.py:83-87`; chair 401-410) and avoids crowded poles on round cushions (`quilt`, 88-97).
- Repairs after the bake (B `export.py`): `heal()` replaces corners darker than 12% of the brightest corner of their face (17-22). `weld()` averages corners at the same place on the same plane, so divided faces shade smoothly (23-27).
- A smooths light along mesh edges: 3 passes for fine parts, 12 for sheer cloth. Objects with `Sofa` in the name get many samples and little smoothing, "which keeps the folds" (`furniture.py:259`).
- "Light per vertex: no light map border can cross the round edges" (`furniture.py:217`). Round and soft things belong here, not in a light map.
- Seams of upholstery are extra mesh columns 1.6, 3.2, 5.2, 8, 12, 17 and 23 mm from the seam, so a 4 mm fold stays crisp (186-195).
- Baked light has no gloss. A adds a small probe reflection per material (.04 to .55) for leaves and porcelain (`app/surfaces.js:513-514`).
- **Plants (A):** real leaves, no cut-out pictures, merged to one mesh per plant and material. Every leaf faces the visitor's side, because one vertex stores one colour (`scene/plants.py:1-3`). A `tone` attribute multiplies the colour for veins, age and dry tips.
  - Fig: 5 leaf outlines, 3 leaf materials (364416, 2f3c12, 3f4a1b), light passing through .17 to .37, roughness .36 to .38 (18, 99-120). Stalks leave the stem "at uneven steps, never as a comb" (160).
  - Budgets from the brief: fig 45,000 faces, snake plant 4,000, trailing plant 12,000 (`prompts/05`).
- **Moving doors (B):** the leaf is built at the origin with the hinge at x 0, 44 to 46 mm thick, 10 mm above the floor (`scene.py:59-83`). Width = opening - 7.5 cm, height = opening - 3.5 cm. The light on the leaf is baked once, **shut**, and stays on it while it turns. The wall behind an open leaf keeps the light of the shut state. Baking both states, as we plan, is better than either project.
- A puts a dark brush seal .5 to 12 mm under each leaf: "the leaf stands on it instead of floating" (`scene/house.py:67-68`), and a 3 mm shadow gap at the wall base (44).
- Both draw door contact shade by calculation where needed: `1-.36*exp(-d/.024)-.34*exp(-d/.15)` with d = distance to the door in metres (A `app/surfaces.js:182-184`).

## 3. The softly mirroring floor (A only; B's floor has roughness .24, `engine/materials.json:13`, and only the room probe)

**1. Mirror picture** (`app/reflection.js`, 69 lines, can be ported as it is). The camera is reflected at the floor plane (34-44). An oblique near plane with a bias of .003 cuts off everything below (47-54). Target: half float, no multisampling, **with mipmaps** (soft reflections read a coarser level, 9) and **with a depth texture** (10). Nothing is drawn when the floor's box is outside the view (29-33).

**2. Size.** Floor .2 of the drawing width (.28 for stills), island top .4 (`app/surfaces.js:6`). On the live page that is 768 x 432 px for a 3840 px picture [measured width, arithmetic].

**3. Blur that grows with distance** (`app/surfaces.js:175-181`, shortened):

```glsl
float F=.04+.96*pow(1.-V.y,5.), d=length(cameraPosition-vW), r=0.;
// 5 depth taps (centre, x +-.012, y +-.02): world position of the mirrored thing -> r = mean distance to the floor point, at most 30 m
float w=.050*r/(r+d)+.0012, lod=clamp(log2(w*605.*.55),0.,5.5);      // 605 = width of the mirror picture in px
// 14 taps on a golden angle spiral (2.39996), stretched 2.9 times upwards, every tap cut at 3.2
k=u+vec2(cos(a),sin(a)*2.9)*sqrt(f)*w;  m+=min(textureLod(gTex,k,lod).rgb,vec3(3.2));
float R=min(F*1.45,.46);
outgoingLight=outgoingLight*(1.10-.55*R)+m*R*(1.+.16*cl);            // cl = slow cloud noise, also shifts the lookup a little
```

"What touches the floor shows clearly, what is far off melts." The guide calls it "the best single addition of the last hour" (`docs/GUIDE.md:292`).

**4. Cost.** 19 texture reads per floor pixel plus one more drawing of the scene. The mirrors are why A draws 3.7 to 4.6 million triangles from a model of 2.0 million [measured].
Tricks: one mirror per frame in turn, the floor every second frame (`surfaces.js:543`); lists of things to leave out (533-541); things below the mirror's height are not drawn.

**5. Pitfalls**
- Hide the floor itself and all glass reflection sheets in the mirror pass. Keep the tint of the panes (527).
- The number 605 belongs to their picture width. Use `drawing width x scale`, or the blur changes with the window size.
- Without the cut at 3.2, lamps and sun patches make sparkling dots.
- When the mirror is refreshed every second frame, keep the matrix of that frame with the picture. The class does this by itself (`matU` is written only in `update`).
- Darken the floor's own light where the mirror is strong (`1.10-.55*R`), otherwise the floor glows.
- Without a mirror picture, fall back to the probe x 1.5 (181).
- Joints are drawn in the shader and fade with distance: `j=(1.-smoothstep(.0014,.0014+px,min(g.x,g.y)))*min(1.,.0032/px)` with `px=max(length(fwidth(P))*.7,.0004)`; the strength changes a little along the joint (171-173). No flicker, no geometry, no texture size limit.
- Every slab differs: tone +-2.6%, hue +-1%, own texture offset and rotation from `floor(P/slab)` (21-24).

[our note] All our stone floors lie in one plane, so one mirror pass serves lift lobby, reception and passages. Skip it when no stone is in view (desk zones, cabins with carpet). With a limit of 1.2 million triangles the mirror pass needs its own simple list: walls, ceiling lights, glass frames, doors and large furniture, without small props. Our stone is honed and A's floor is smoother, so begin below their strength (`F*1.45`, at most .46).

## 4. Probes, glass, tone mapping, matching

**Probes**
- B: one per room, cube 128 px, half float, 1.5 m high in the middle of the room (or at a set place), near .1, far 120. Stored per room **and per day/night**. `scene.environment` changes with the room (`app.js:163-170, 188`).
- A: two probes (inside, terrace) of 512 px, corrected to the room box, blended at the glass line (`app/main.js:30-41`, `app/load.js:29-36`).
- **Capture twice:** the second pass already contains the first, "so metal sees metal lit and not black". Both do this. Black steel and lift mirrors were a real fault (`known-mistakes.md` no. 6).
- B captures when you enter a room, which is 12 drawings of the scene at once. [our note] Do it while loading.
- **Reflections must obey the baked light,** or dark corners shine. A: `occ=mix(.22,1.,smoothstep(.0,.22,light))` for non-metals (`load.js:59-60`). B: probe x `clamp(light/.35, .08, 1.25)`, with .5 instead of .08 for steel (`app.js:45-52`).

**Glass**
- A, two passes on the same pane (`app/surfaces.js:524-528`): first multiply with a tint (.50,.85,.80), then add only the reflection (colour 0, roughness .05, probe). Render order 20 and 21, `depthWrite:false`, both sides. Its tint looks clearly cyan on the live page [measured by eye]; ours should be nearly neutral.
- Large panes seen from outside: a cube of 1024 px taken with the glass hidden, reflection `F*1.6+.24` (`main.js:42-45`, `surfaces.js:261-277`).
- Drinking glasses: added light only, with a bright edge `.35+1.4*r*r` (529-532).
- B: one plain sheet, colour bfd4dd, opacity .1, no reflection (`app.js:86`). Looks empty.
- Wall mirrors (B `app.js:60-81`): only the nearest within 7 m is drawn, at most 720 px high; the others show a flat colour. The near plane is cut at the glass.

**Tone mapping and matching**
- A has its own curve that can be reversed (`app/tone.js`). `sceneFrom(srgb)` returns the scene value that appears as exactly that colour. Used for the picture outside the windows. [our note] We need the same for AgX wherever a colour must arrive exactly: logo, screens, art, view outside. Or draw these after tone mapping.
- B uses ACES in the browser and AgX in its Blender copy (`app.js:248`, `bake.py:130-139`). It never compares the two. **Neither project proves that Blender and browser match.** A matches to its video, with exposure by position (`main.js:49`), a gain map (1.6) and gains per material.
- Chain of A (`app/post.js`): linear half float scene, temporal antialiasing, bloom (threshold 3, strength .05), highlight knee, gain, vignette, grain, exposure, curve, sRGB. The antialiasing pass uses 8 jittered positions (`main.js:69`), a clip of 2 sigma, blend .06 to .7 (213-253) and sharpening of .35 afterwards (285).
- A keeps the ratio of sunlit floor to shade at 2.3, with the shade cooler.
- Grain of amplitude .015 in the dark half also hides banding on walls (203-209).

## 5. Walking

**Collision**
- B: walls are line segments with half thickness, cut at every opening with a sill up to 30 cm. Furniture is a list of boxes. The body is a circle of .27 m, pushed out in up to 3 rounds (`app.js:154-158`, segments from `geo.py:215-223`).

```js
const u=clamp(((p.x-a)*dx+(p.z-b)*dz)/L,0,1),ex=p.x-a-u*dx,ez=p.z-b-u*dz,r=Math.hypot(ex,ez),m=R+t;
if(r<m&&r>1e-5){p.x+=ex/r*(m-r);p.z+=ez/r*(m-r);hit=true}
```

- **Sliding** comes from pushing out, plus `step()`, which tries `[X,Z]`, then `[X,z]`, then `[x,Z]` (160-162). A place outside every room, or a step over 30 cm, is refused. Tests call the same `step`.
- A: allowed ground is a union of 10 rectangles minus 11 boxes and 8 discs, 12 directions, radius .2 m (`app/walk.js:7-10, 51`).
- Speed: A 1.35 m/s, running 3.2, turning 92 degrees/s (18). B 1.9 m/s, running 3.4 (174-179). Speed is eased with `1-exp(-dt*10)`. The view has **no** delay.

**Doors (B `app.js:180-181`)**: they open by themselves within 2.15 m of the door centre (sliding doors 1.9 m), eased `1-exp(-dt*4)`, to 83 degrees. **Leaves never collide.** Nobody can get stuck, but a shut door does not stop you either; it is always open by the time you arrive.

**Click to walk (B `engine/web/move.js`)**
1. A grid of 15 cm per level stores the distance to the nearest wall or furniture, at most .75 m (3-12).
2. A* with 8 neighbours. Cells under .30 m clearance are closed. Cost `(diagonal?1.414:1)*(1+Math.max(0,.65-c)*5)` keeps the route off the walls (16-26).
3. The route is straightened: the farthest point that can be seen with .32 m clearance, checked every 7 cm (15, 26).
4. Following: a point counts as reached at .16 m, the last at .09 m. Gives up after 1.6 s without progress. Slows down for sharp turns. Any key takes over (28-37).
5. The click: the ray is followed over the plan in 8 cm steps. **A ray that passes within .62 m of a door leads through the door** to a point behind it (41-51). A click on a wall goes to the nearest free cell in front of it (58).
- A drag is more than 7 px of movement, less is a click (`app.js:235-242`). A: 6 px and 600 ms (`walk.js:49`).
- A's click-to-walk goes in a straight line and stops at the first obstacle (35-41).
- [our note] With .30 m clearance and 15 cm cells, a passage must be about .75 m wide to be found for certain [arithmetic]. For our body of .225 m take .25 m clearance and 10 cm cells: then .60 m is enough.

**Tour:** B: list of stops `{at, look, pitch, say, s, sit, lift}`, walked with the same path finder at 1.75 m/s; any input ends it (80-84). A: a smooth curve at 60 poses per second from `plan.json` (`tools/plan.py:7-14`).

**Phone (B):** one pointer code for mouse and touch with `setPointerCapture`; .0035 rad per px with the mouse, .005 by touch (235-242). Arrow pad on the screen writes the same `keys` as the keyboard (`move.js:90`). Panels become sheets at the bottom under 640 px. Field of view 78 in portrait, 66 otherwise. Neither project was tested on real phones (B `dev/status.md:25-28`, A `README.md:83-86`).

**The test of "every reachable 10 cm"** (B `engine/tests/everywhere.js`, 19 lines)
1. It runs inside the delivered page and uses the visitor's own `step()`, not a copy.
2. Flood fill from the entrance. A spot is known by `round(x/.1)|round(z/.1)|round(y/.3)`, but the exact position is kept, so nothing snaps to the grid.
3. From every new spot, 12 directions, 2 sub-steps of 6.5 cm each.
4. It reports height jumps over .31 m, spots outside every room, and **rooms never entered**. Lifts and rooms marked closed are excused. It stops at 900,000 spots and says so.
- Three more tests: pairs that must connect or must not (`routes.js`), 60 random walks per level with fixed seeds that must end within .4 m (`walks.js`), and every button. After each jump on the plan, 4 keys prove that you are not stuck (`buttons.js:17`).
- They open the **finished file** in headless Chrome with software rendering, so the graphics chip stays free: `--headless=new --use-angle=swiftshader --enable-unsafe-swiftshader` (`build.js:70-83`).
- A does the same on a 6 cm grid with 15 named goals and checks that the film path is clear (`tools/path_test.mjs`).
- [our note] Neither test covers "never through a shut door or glass". Add it: with all doors forced shut, the flood fill must stay in one room.

## 6. The critic loop (A)

- Scores by round: 6.2, 7.0, 7.5, 7.9, (none), 8.3, 8.4, 8.6, 8.7, 8.8. Movement 7.4 to 8.1 (`docs/GUIDE.md:234-248`).
- "At 8.8 out of 10 the house still looked like a video game to the person it was made for. More objects did not fix that. Light and camera did" (284).

**Helped, biggest first** (286-293): 1. sun and shade kept apart, sunlit floor 2.3 times the shade and the shade cooler; 2. exposure for the room, windows burn out a little; 3. a small warm spill of bright light over edges; 4. calm walls, plaster only visible from close up; 5. light that fades into corners; 6. the floor mirror; 7. uneven real things: wood grain, velvet, leaves that do not all face you.

**Did nothing or was rejected** (295-299): lens blur ("just looked low resolution"), extra contact shadows (flickered while walking; the code is still there, switched off, `app/post.js:74-94, 405`), sway and delay of the view, strong glow, colour fringes, dark corners.

**Called computer-made by critics:** torn seams on soft objects; flat light on furniture; too dim when looking back; repeated brick-like patterns; smoky stone veins; black oven glass; a curtain that looks like frosted plastic because its folds were only drawn; torn light on a wall; sunlit floor too bright; a wrong edge on the sun patch; a nearly black indoor tree; weak wood grain in 4K. Still weak at the end: smooth sofa and cushions without creases, cut-out leaves, a printed-looking rug (507-515).

**Blind test:** 22 single pictures, real and computer-made mixed, same size and encoder. Both critics found every computer picture. Lesson: do it early and look at cropped edges first (268-272).

**Rules for critics** (274-280, `prompts/07`, `prompts/08`, `prompts/12`)
- Always a new agent. No code, no notes, no excuses. Demand measured claims (sampled colours).
- "The issue list matters more than the score": picture, region, what gives it away, a concrete fix. 8 to 14 issues, plus a list of what must not break.
- Real errors (holes, floating things, black patches, flicker) count more than small differences in brightness. Views off the tour count too.
- One specialist per area and round: crop 2 to 3 times, name the one thing that gives it away most, fix it, take the picture again, keep it only if it is really better (`prompts/09`).
- What cost the most time (357-369): polishing before the owner had walked through it, clever effects, trusting stills, the blind test at the end, simple versions of close objects.

## 7. Performance

**Live pages on this Mac [measured]** (headless Chrome with Metal, other programs running, so read the times as upper limits)

| | A `app/?bench`, 3 places of the tour | B |
|---|---|---|
| Ready after | 63.9 s and 191.7 s (two visits, 141 MB, 93 files) | 53.2 s for only 10 MB in 38 files |
| Drawn size | 3840 x 2160 in a window of 1280 x 720 | 1280 x 760 |
| Time per frame, forced to finish | 22.3 / 28.2 / 31.3 ms | not measured |
| Screen rhythm, median / p99 | 16.7/33.4, 33.3/33.5, 33.3/50.0 ms | 16.7 / 16.8 ms |
| Draw calls | 541 / 549 / 376 | outside 122, rooms 50 and 60 |
| Triangles | 3.67 / 4.60 / 3.93 million | outside 81,970, rooms 43,880 and 45,024 |
| Shader programs | 269 | 46 |

A claims 120 pictures per second on an M5 Pro with 1 to 3 late frames in 100, and about 8 s to open (`docs/GUIDE.md:333-351`). On this M5 at 4K it does not reach that.

- A always draws 3840 px wide unless it is too slow: `clamp(3840/innerWidth, devicePixelRatio, 4)` (`main.js:15`). Their own advice: "Do not draw 4K for a 3K screen."
- B loads one file after another: 10 MB took 53 s. Its older version already had the answer, asking for all files at once, because "one after another took minutes on a slow line" (`docs/mosque/app.js:10-12`).
- Model of A: 220 meshes, 346 drawing parts, 204 materials, 1.56 million vertices, 96.9 MB raw, 61.1 MB gzip. Positions rounded to 1/32768 m, normals to 1/2048 (`tools/pack.py:20`), unpacked with `DecompressionStream` (`load.js:69-73`).
- B: positions as Uint16 in the box of the part, normals Int8, light UVs Uint16, light per vertex as 8 bit square root, gzip 9 (`export.py:96-105`). One mesh per material and part; doors are own groups. Only the current storey is drawn (185-186).
- Step-down in A (`main.js:79-85`): two bad stretches of 240 frames (72 slow ones each) change from 120 to a steady 60; it tries again after 30 s.
- Step-down in B (`app.js:203-207`): median of 45 frames; over 34 ms the pixel ratio x .87 (at least .62), under 18.5 ms x 1.07 (at most 1.6, 14 raises).
- "Measure the rhythm, not the average": a mix of 17 and 25 ms felt slow although the average was fine. `tools/rate.py` first measures the empty page, then counts late frames per metre walked.
- "Never render or test in the background while the owner is walking": a forgotten test browser halved the speed.
- Upload light maps during loading with `renderer.initTexture(t)` (`load.js:79`), otherwise the first look at a room stutters.

## 8. Traps

1. **Random numbers shift.** Adding one shelf changed every later random value, so everything had to be rendered again (B `known-mistakes.md` no. 11). A still burns 184 random numbers in one place to keep later textures in position (`furniture.py:434`). Use one generator per object, seeded with its name.
2. **The exit code of Blender says nothing.** B reads the text: `if(/Traceback|^STOP/m.test(t)||!ok.test(t))die(...)`; every script must print its own OK word (`build.js:26-28`).
3. **Stale parts.** B stores a fingerprint of geometry, UVs, furniture and lamps per part (`fingerprint.py:8-14`), renders only what changed, and stops the export when something was changed but not rendered (`export.py:58-59`).
4. **Fast quality that looks finished.** Store the quality per part; a cut-off render must be found and repeated (`build.js:32-38`). "Rough light is spotty by nature, so do not chase spots in it" (B `AGENTS.md:77`).
5. **Testing the wrong file.** Everything passed in development while the delivered file was broken (no. 4).
6. **Testing rooms instead of ways.** Random tours missed a fall through the floor for days (no. 3).
7. **Joining objects for the bake breaks light linking by object name** (A `scene/build.py:40`).
8. **Doors that differ from the plan** were first seen by the owner. "Compare door by door" (no. 9 and 10).
9. **"Too dark. What looks moody to a designer looks gloomy to the owner"** (no. 13). Start with linear lights for even light, then add spots and wall lights. "Only spots give a cave with bright circles." Corridors, toilets, stairs and lift cabs usually end up too dark (`references/light.md:7`).
10. **Keyboard and captured mouse are for gamers** (no. 12): click to walk, arrows on the screen, a help card. On B's live page that card covers the middle of the first view until you press OK [measured by eye].
11. **Single white pixels:** guard every power of a difference in shaders with `max(..., 0.)` (A `prompts/09`).
12. **Detail finer than a pixel crawls.** A fades every fine pattern with `fwidth` before it gets smaller than a pixel, and unsharp masking is limited to .85 to 1.15 against black halos (`post.js:186-189`).
13. **Tiles in the wrong size** destroy the illusion faster than a plain colour (B `AGENTS.md:62`). Imported textures: a seam value over about 2 is a visible grid; DirectX normal maps need the green channel turned round (`import_texture.py:16-28`).
14. **Two GPU jobs at once.** A uses a lock folder with the process number and a check for dead owners (`tools/gpu.sh`), and a second lock with two places for browser pictures (`tools/cap.sh`).
15. **The root page of A's site drops the query string.** Open `app/?bench` directly.

## 9. What neither project solves for us

- Shut doors and glass doors that really stop the visitor.
- A sunset state. B has day and night only. The sun's direction is fixed in the DAY bake, so sunset can only be a tint and a level. [our note] If it must be convincing, bake the sun apart from the sky.
- A proven match between Cycles and the browser with the same view transform.
- Instances: A and B store light per vertex for every copy, so 60 equal chairs cost 60 times the vertex light. [our note] Share position, normal and UV buffers, and keep only the light in a separate buffer per chair.
- Safari, real phones, computers with little graphics memory.

## 10. Worth porting (MIT, keep the notice)

| What | Where | Lines |
|---|---|---|
| Reach test | B `engine/tests/everywhere.js` | 19 |
| Path finder with straightening | B `engine/web/move.js:3-26` | 24 |
| Collision and sliding | B `engine/web/app.js:154-162` | 9 |
| Hole and border filling before denoising | B `engine/model/denoise.py:6-33` | 28 |
| Edge-aware filter per surface | B `engine/model/export.py:38-57` | 20 |
| Pulled-in proxy, heal, weld | B `bake.py:44-56`, `export.py:17-27` | 24 |
| Denoiser group for Blender 5 with island guide | A `tools/bake.py:89-119` | 31 |
| Thin strips and border repair | A `tools/lmfix.py` | 24 |
| Mirror class | A `app/reflection.js` | 69 |
| Floor shader and joints | A `app/surfaces.js:171-181` | 11 |
| GPU lock | A `tools/gpu.sh` | 6 |
