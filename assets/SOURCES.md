# Sources of the free assets (textures, plants, props, skies)

Date of download: 2026-12-31. <!-- written by scripts of task cc0 --> This list covers only `textures/`, `plants/`, `props/` and `hdri/`. The folders `official/`, `ies/` and `fonts/` are not part of it.

## Licence

- **Poly Haven**: all HDRIs, textures and 3D models are CC0. Read on 2026-12-31 at https://polyhaven.com/license . The example renders, logos and texts of the site are not CC0 and are not used here.
- **ambientCG**: all assets are CC0 1.0 Universal. Read on 2026-12-31 at https://docs.ambientcg.com/license/ .
- CC0 asks for no credit. The makers are named here all the same.
- Poly Haven files matched the MD5 sums of its API, ambientCG packages matched the size given by its API.
- These are free look materials. They are not samples of the real products that will be bought. Those are chosen separately.

## Textures

Folder `textures/<name>/`: `color`, `normal` (OpenGL, green up), `rough`, some with `disp` or `opacity`. `*_src.jpg` is the untouched original of a map that was changed. Machine-readable list with all values: `textures/textures.json`.
Size = width x height of one repeat in metres. "Published" = given by the site, "estimate" = the site gives no size.

| Name | Choice | Site, asset | Link | Licence | Size (m) | Where the size comes from | Average sRGB of color.jpg | Changed by us |
|---|---|---|---|---|---|---|---|---|
| `oak_smoked` | recommended | Poly Haven, grey_lati_veneer (Jenelle van Heerden) | https://polyhaven.com/a/grey_lati_veneer | CC0 | 1x1 | published by the site | 80,61,48 `#503d30` | color: retoned to sRGB 80,61,48, contrast x1.25 |
| `oak_smoked_b` | second choice | Poly Haven, european_walnut_veneer_05 (Jenelle van Heerden) | https://polyhaven.com/a/european_walnut_veneer_05 | CC0 | 1x1 | published by the site | 87,68,56 `#574438` | color: retoned to sRGB 87,68,56 |
| `oak_smoked_c` | third choice, rustic, 0.7 m repeat visible | ambientCG, Wood077 | https://ambientcg.com/a/Wood077 | CC0 | 0.7x0.7 | published by the site | 69,49,35 `#453123` | nothing |
| `oak_light` | recommended | Poly Haven, oak_veneer_02 (Jenelle van Heerden) | https://polyhaven.com/a/oak_veneer_02 | CC0 | 1x1 | published by the site | 201,174,145 `#c9ae91` | color: retoned to sRGB 201,174,145, chroma x0.85 |
| `oak_light_b` | second choice, greyer, clearer grain | Poly Haven, ash_veneer (Jenelle van Heerden) | https://polyhaven.com/a/ash_veneer | CC0 | 1x1 | published by the site | 172,149,125 `#ac957d` | nothing |
| `oak_light_c` | third choice | Poly Haven, oak_veneer_04 (Jenelle van Heerden) | https://polyhaven.com/a/oak_veneer_04 | CC0 | 1x1 | published by the site | 201,174,145 `#c9ae91` | color: retoned to sRGB 201,174,145, chroma x0.85 |
| `limestone` | recommended | ambientCG, Marble026 | https://ambientcg.com/a/Marble026 | CC0 | 1.2x1.2 | estimate, the site gives no size | 212,201,185 `#d4c9b9` | color: yellow taken out (chroma x0.45), retoned to sRGB 212,201,185, slow patches and dark calcite spots softened; rough: polished map remapped to honed 0.36 to 0.50 |
| `limestone_b` | second choice, almost plain | ambientCG, Marble015 | https://ambientcg.com/a/Marble015 | CC0 | 1.2x1.2 | estimate, the site gives no size | 216,205,187 `#d8cdbb` | rough: polished map remapped to honed 0.36 to 0.50 |
| `limestone_c` | third choice, thin veins look like hair cracks | ambientCG, Marble018 | https://ambientcg.com/a/Marble018 | CC0 | 1.2x1.2 | estimate, the site gives no size | 205,197,186 `#cdc5ba` | color: retoned to sRGB 205,197,186, chroma x0.5, contrast x0.6; rough: remapped to honed 0.38 to 0.52 |
| `stone_slab` | recommended | ambientCG, Travertine009 | https://ambientcg.com/a/Travertine009 | CC0 | 2.4x2.4 | used at twice the published 1.20 m, otherwise the bands repeat on a 2.7 m wall | 220,207,188 `#dccfbc` | color: retoned to sRGB 220,207,188, chroma x0.55; rough: polished map remapped to honed 0.36 to 0.46, scuff marks smoothed out along the bands |
| `stone_slab_b` | second choice, light and cloudy, do not mirror | ambientCG, Marble004 | https://ambientcg.com/a/Marble004 | CC0 | 2.4x2.4 | estimate, the site gives no size | 231,222,212 `#e7ded4` | rough: polished map remapped to honed 0.34 to 0.48 |
| `stone_slab_c` | third choice, blotchy | ambientCG, Marble014 | https://ambientcg.com/a/Marble014 | CC0 | 2.4x2.4 | estimate, the site gives no size | 214,203,187 `#d6cbbb` | color: retoned to sRGB 214,203,187, chroma x0.6, contrast x0.7; rough: polished map remapped to honed 0.34 to 0.48 |
| `stone_tile` | toilet walls and floor, joints modelled | ambientCG, Marble024 | https://ambientcg.com/a/Marble024 | CC0 | 1.2x1.2 | estimate, the site gives no size | 158,151,141 `#9e978d` | color: retoned to sRGB 158,151,142, chroma x0.6, contrast x0.8; rough: polished map remapped to matt 0.42 to 0.56, clouds flattened |
| `terrazzo` | recommended | ambientCG, Terrazzo012 | https://ambientcg.com/a/Terrazzo012 | CC0 | 0.6x0.6 | estimate, the site gives no size | 208,200,189 `#d0c8bd` | color: chroma x0.5, the red, white and black chips held back, retoned to sRGB 208,200,189 |
| `terrazzo_b` | second choice, white with dark green and black chips, restless | ambientCG, Terrazzo013 | https://ambientcg.com/a/Terrazzo013 | CC0 | 0.6x0.6 | estimate, the site gives no size | 219,214,208 `#dbd6d0` | nothing |
| `carpet_a` | darker of the two close greys | Poly Haven, dirty_carpet (Rohit Seervi) | https://polyhaven.com/a/dirty_carpet | CC0 | 0.25x0.25 | published 0.60 m (loops about 8 mm); used at 0.25 m so that the loops are about 3.3 mm like office loop pile | 86,85,83 `#565553` | color: brown and the yellow accent yarns turned into one neutral grey, sRGB 86,85,83 |
| `carpet_b` | lighter of the two close greys; normal, rough and disp are the same files as in carpet_a | Poly Haven, dirty_carpet (Rohit Seervi) | https://polyhaven.com/a/dirty_carpet | CC0 | 0.25x0.25 | published 0.60 m (loops about 8 mm); used at 0.25 m so that the loops are about 3.3 mm like office loop pile | 97,96,93 `#61605d` | color: same as carpet_a, a little lighter: sRGB 98,96,93, contrast x0.95 |
| `felt` | baffles, booths, acoustic walls | ambientCG, Fabric034 | https://ambientcg.com/a/Fabric034 | CC0 | 0.3x0.3 | estimate, the site gives no size | 150,147,140 `#96938c` | color: violet cast out, clouds flattened, contrast x0.5, retoned to sRGB 150,147,141; extra `color_teal.jpg` (average sRGB 24,80,87) |
| `wool_fabric` | recommended upholstery | Poly Haven, poly_wool_herringbone (colormass, Rico Cilliers) | https://polyhaven.com/a/poly_wool_herringbone | CC0 | 0.27x0.276 | published by the site | 122,118,114 `#7a7672` | nothing |
| `wool_fabric_b` | second choice, flat charcoal weave | ambientCG, Fabric063 | https://ambientcg.com/a/Fabric063 | CC0 | 0.4x0.4 | published by the site | 69,68,65 `#454441` | color: olive cast out, retoned to sRGB 70,68,65 |
| `weave_grey` | linen-like mid grey weave, chair seats, pin boards | ambientCG, Fabric030 | https://ambientcg.com/a/Fabric030 | CC0 | 0.4x0.4 | estimate, the site gives no size | 96,95,95 `#605f5f` | nothing |
| `boucle` | recommended, lounge seats | Poly Haven, curly_teddy_natural (colormass, Rico Cilliers) | https://polyhaven.com/a/curly_teddy_natural | CC0 | 0.336x0.331 | published by the site | 214,204,189 `#d6ccbd` | color: peach cast out, retoned to sRGB 214,204,189 |
| `boucle_b` | second choice, looped woven weave | ambientCG, Fabric045 | https://ambientcg.com/a/Fabric045 | CC0 | 0.4x0.4 | estimate, the site gives no size | 206,199,188 `#cec7bc` | color: retoned to sRGB 206,199,188, chroma x0.5 |
| `fabric_teal` | accent: cushions, booth seats | Poly Haven, scuba_suede (colormass, Rico Cilliers) | https://polyhaven.com/a/scuba_suede | CC0 | 0.285x0.279 | published by the site | 24,80,87 `#185057` | color: darkened to sRGB 24,80,87 |
| `leather` | head cabins; the colour map is practically flat, any tone works by one colour factor | ambientCG, Leather037 | https://ambientcg.com/a/Leather037 | CC0 | 0.15x0.15 | estimate, the site gives no size | 74,57,48 `#4a3930` | color: red-brown retoned to dark brown sRGB 74,58,48 |
| `rug` | recommended, light wool rug | ambientCG, Carpet016 | https://ambientcg.com/a/Carpet016 | CC0 | 1.7x1.7 | published by the site | 190,182,168 `#beb6a8` | color: yellow cast out, retoned to sRGB 190,182,168, dark specks softened |
| `rug_b` | dark twisted pile | ambientCG, Carpet012 | https://ambientcg.com/a/Carpet012 | CC0 | 0.6x0.6 | estimate, the site gives no size | 96,92,87 `#605c57` | color: navy retoned to warm grey sRGB 96,92,87, clouds flattened; extra `color_teal.jpg` (average sRGB 37,74,79) |
| `plaster` | recommended, walls and gypsum ceilings | Poly Haven, white_stucco (Amal Kumar) | https://polyhaven.com/a/white_stucco | CC0 | 2x2 | published by the site | 233,228,222 `#e9e4de` | color: retoned to warm white sRGB 233,229,222, contrast x0.35 |
| `plaster_b` | second choice, woodchip-like paint structure | ambientCG, Wallpaper002A | https://ambientcg.com/a/Wallpaper002A | CC0 | 1x1 | estimate, the site gives no size | 233,228,222 `#e9e4de` | color: retoned to warm white sRGB 233,229,222, contrast x0.5 |
| `ceiling_tile` | only for store, server and service rooms | ambientCG, OfficeCeiling001 | https://ambientcg.com/a/OfficeCeiling001 | CC0 | 3.6x3.6 | published 3.85 m; 6 x 6 panels, so 3.6 m gives the 600 mm grid | 244,244,244 `#f4f4f4` | nothing |
| `brushed_metal` | lift fronts, handles, trims; color_src.jpg is the original brushed steel | ambientCG, Metal009 | https://ambientcg.com/a/Metal009 | CC0 | 0.5x0.5 | estimate, the site gives no size | 83,73,63 `#53493f` | color: silver retoned to dark bronze sRGB 84,73,63, faint smudges evened out; rough: smudges taken out, only the brushing streaks kept, mean 0.42; `normal_hair_fine.jpg` and `rough_hair_fine.jpg`: same pictures with the wide streaks taken out, for lift doors and steel |
| `mesh_fabric` | chair back mesh; ambientCG and Poly Haven have no usable office chair mesh | own work, drawn by a script, nothing downloaded | - | own work | 0.026x0.026 | own drawing, exact | 41,42,44 `#292a2c` | - |

## Plants

All from Poly Haven, glTF with 2K textures, CC0. Folder `plants/<name>/`: `<name>.gltf` holds all variants, `<name>_<variant>.gltf` one variant with the stem base at 0,0,0 (Y up, metres). Changed by us: the separate leaf alpha map was merged into the colour map (RGBA PNG, alpha mode MASK 0.5, double-sided), and single-variant files were made. Shapes and colours are unchanged. Sizes measured in our files: width x height x depth.

| Name | Asset (makers) | Link | Variant: triangles, size (m) | Leaf alpha |
|---|---|---|---|---|
| `pachira_tall` | pachira_aquatica_01 (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/pachira_aquatica_01 | a: 23,167, 0.74x1.30x0.65; b: 5,091, 0.50x0.73x0.61; c: 20,551, 0.97x1.15x0.92; d: 28,105, 1.05x1.90x1.00 | yes |
| `syngonium_medium` | potted_plant_02 (Rico Cilliers) | https://polyhaven.com/a/potted_plant_02 | leaves: 10,692, 0.70x0.63x0.64; potted: 69,806, 0.70x0.84x0.66 | yes |
| `calathea_low` | calathea_orbifolia_01 (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/calathea_orbifolia_01 | a: 5,904, 0.60x0.42x0.53; b: 3,446, 0.35x0.30x0.44; c: 3,542, 0.38x0.28x0.38; d: 1,802, 0.23x0.13x0.16; e: 1,994, 0.21x0.15x0.25 | yes |
| `anthurium_low` | anthurium_botany_01 (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/anthurium_botany_01 | a: 15,808, 0.90x0.50x1.14; b: 15,544, 0.76x0.47x0.57; c: 9,072, 0.60x0.36x0.66; d: 10,360, 0.48x0.30x0.35; e: 7,664, 0.32x0.16x0.29; f: 8,704, 0.31x0.14x0.28 | yes |
| `fern_low` | fern_02 (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/fern_02 | a: 784, 0.55x0.29x0.61; b: 2,384, 0.99x0.43x0.89; c: 2,248, 0.87x0.35x0.77; d: 816, 0.57x0.21x0.59 | yes |
| `haworthia_desk` | potted_plant_04 (James Ray Cock) | https://polyhaven.com/a/potted_plant_04 | whole: 8,929, 0.17x0.27x0.18 | no, solid geometry with pot |

## Props

All from Poly Haven, glTF with 2K textures, CC0. Shapes are unchanged. The untouched original of every changed map is kept beside it as `*_src.jpg`. Sizes measured in our files: width x height x depth.

| Name | Asset (makers) | Link | Triangles | Size (m) | Changed by us |
|---|---|---|---|---|---|
| `vase_bottle` | ceramic_vase_01 (James Ray Cock) | https://polyhaven.com/a/ceramic_vase_01 | 10,296 | 0.204x0.400x0.204 | bar-code sticker under the foot painted out |
| `vase_shoulder` | ceramic_vase_02 (James Ray Cock) | https://polyhaven.com/a/ceramic_vase_02 | 11,128 | 0.218x0.309x0.218 | nothing |
| `vase_square` | ceramic_vase_03 (James Ray Cock) | https://polyhaven.com/a/ceramic_vase_03 | 11,136 | 0.112x0.414x0.112 | pink cast and red clay edges taken back to warm white |
| `jug_handle` | ceramic_vase_04 (James Ray Cock) | https://polyhaven.com/a/ceramic_vase_04 | 9,000 | 0.181x0.342x0.181 | bar-code sticker under the foot painted out |
| `bowl_wood` | wooden_bowl_02 (Kuutti Siitonen) | https://polyhaven.com/a/wooden_bowl_02 | 4,666 | 0.131x0.073x0.125 | orange varnish taken back to a dark walnut brown |
| `tray_board` | wooden_cutting_board (Kuutti Siitonen) | https://polyhaven.com/a/wooden_cutting_board | 3,520 | 0.450x0.041x0.247 | orange acacia taken back to smoked oak brown |
| `desk_lamp` | desk_lamp_arm_01 (Yann Kervran, Kuutti Siitonen) | https://polyhaven.com/a/desk_lamp_arm_01 | 24,102 | 0.202x0.893x0.614 | orange worn paint -> clean bronze-black, inner shade clean warm white, bulb print and wattage sticker removed |
| `wall_clock` | wall_clock (PierreB3D) | https://polyhaven.com/a/wall_clock | 3,658 | 0.320x0.320x0.047 | lettering on the dial painted out, frame blue -> dark bronze metal, red hand -> black, glass without transmission extension |

## Skies

All from Poly Haven, CC0, Radiance .hdr, each in 2K (2048x1024) and 4K (4096x2048), files unchanged, only renamed. A sky has no size in metres. Pure sky files: no buildings, the lower half is a blurred mirror of the sky and must be covered. Values: `hdri/hdri.json`.

| Name | Asset (makers) | Link | Use | Brightest point above the horizon |
|---|---|---|---|---|
| `outside_4k.hdr` | fort_schanskop_morning (Dimitrios Savva, Jarod Guest) | https://polyhaven.com/a/fort_schanskop_morning | no longer used since 2 January 2027 (see "View outside"); was the view out of the windows: a photographed hill view with trees, haze and a far city. `outside_8k.hdr` is the same picture with twice the detail, for the day. `tools/sky_make.py` lays it round the building and makes `assets/sky/day.exr`, `sunset.exr`, `night.exr` from it and the two skies below | not needed |
| `day_soft_2k.hdr`, `day_soft_4k.hdr` | kloofendal_misty_morning_puresky (Greg Zaal) | https://polyhaven.com/a/kloofendal_misty_morning_puresky | daylight without a visible sun, soft and bright; best plain backplate behind the windows | 43.6 deg |
| `day_hazy_sun_2k.hdr`, `day_hazy_sun_4k.hdr` | kloofendal_28d_misty_puresky (Greg Zaal, Jenelle van Heerden) | https://polyhaven.com/a/kloofendal_28d_misty_puresky | hazy daylight with a soft sun; elevation close to a winter morning sun | 28.5 deg |
| `day_sun_2k.hdr`, `day_sun_4k.hdr` | qwantani_mid_morning_puresky (Greg Zaal, Jarod Guest) | https://polyhaven.com/a/qwantani_mid_morning_puresky | pale blue daylight with a real sun, for direct light with clear shadows | 40.1 deg |
| `sunset_low_sun_2k.hdr`, `sunset_low_sun_4k.hdr` | syferfontein_6d_clear_puresky (Greg Zaal, Jarod Guest) | https://polyhaven.com/a/syferfontein_6d_clear_puresky | low warm sun, clear sky | 5.8 deg |
| `early_night_2k.hdr`, `early_night_4k.hdr` | syferfontein_0d_clear_puresky (Greg Zaal, Jarod Guest) | https://polyhaven.com/a/syferfontein_0d_clear_puresky | early night: sun at the horizon line, deep blue with a thin orange band | 3.3 deg |

## View outside (since 2 January 2027)

Folder `outside.nosync/` (not in the repository, about 650 MB). All from Poly Haven, CC0, read at https://polyhaven.com/license . **The town is a photograph of another city (Portland) and stands in for the real surroundings, which are not known.** `tools/outside.py` renders the garden, `tools/outside_mix.py` puts the three layers together.

| File | Asset (makers) | Link | Use |
|---|---|---|---|
| `portland_8k.hdr` | portland_landing_pad (Philip Modin) | https://polyhaven.com/a/portland_landing_pad | town, far trees and hills behind the garden; the lower half with the landing pad is covered by the garden |
| `sky_day_4k.hdr` | kloofendal_38d_partly_cloudy_puresky (Greg Zaal, Jarod Guest) | https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky | light and sky over the garden by day |
| `sky_dusk_4k.hdr` | qwantani_dusk_2_puresky (Greg Zaal, Jarod Guest) | https://polyhaven.com/a/qwantani_dusk_2_puresky | sky in the evening and at night |
| `jacaranda_tree` | Jacaranda Tree (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/jacaranda_tree | trees |
| `island_tree_02` | Island Tree 02 (Rob Tuytel, Rico Cilliers) | https://polyhaven.com/a/island_tree_02 | trees |
| `shrub_02` | Shrub 02 (Rico Cilliers) | https://polyhaven.com/a/shrub_02 | shrubs |
| `searsia_lucida` | Searsia Lucida (James Ray Cock, Jenelle van Heerden) | https://polyhaven.com/a/searsia_lucida | hedge |
| `covered_car` | Covered Car (MP) | https://polyhaven.com/a/covered_car | parked cars under covers, no brand to be seen |
| `asphalt_04` | Asphalt 04 (Jenelle van Heerden, Sergej Majboroda) | https://polyhaven.com/a/asphalt_04 | drive and street |
| `leafy_grass` | Leafy Grass (Charlotte Baglioni) | https://polyhaven.com/a/leafy_grass | grass |
| `concrete_pavers_02` | Concrete Pavers 02 (Amal Kumar) | https://polyhaven.com/a/concrete_pavers_02 | path |
| `concrete_pavement` | Concrete Pavement (Charlotte Baglioni) | https://polyhaven.com/a/concrete_pavement | kerbs and parking |
