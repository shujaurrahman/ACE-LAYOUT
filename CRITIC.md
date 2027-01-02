# Critique

Every round a new helper gets the pictures as blind pairs (`tools/critic.py`, `tools/critic_brief.txt`), without knowing which is ours. The builder never scores. Scores 0 to 10, weights as in section 9 of `MASTER_PROMPT.md`.

## Before round 1: the slice only (1 January, five of twelve views, trial bake with 32 samples)

Not a round: it was made to find the worst mistakes early.

| View | Ours | Benchmark | Delta |
|---|---|---|---|
| 01 lift lobby | 5.48 | 7.60 | 28.0 % |
| 02 reception | 6.20 | 8.67 | 28.5 % |
| 04 collab | 5.10 | 8.20 | 37.8 % |
| 05 conference from the door | 5.78 | 7.53 | 23.3 % |
| 06 conference from the TV side | 6.40 | 8.97 | 28.7 % |
| **Mean** | **5.79** | **8.20** | **29.25 %** |

By subject, ours against benchmark: light 6.3 / 8.2, materials 5.7 / 8.4, furniture 5.9 / 8.0, design level 7.0 / 7.9, edges 4.7 / 8.6, glass 4.7 / 8.4, signs of life 5.5 / 6.4, not computer-made 4.2 / 9.6. The critic recognised the computer picture in 5 of 5 pairs.

What gave it away most often, and what is done about it:

| Cause | Seen in | Cure |
|---|---|---|
| Diamond blotches on the roller blinds | 02 04 05 06 | light per corner on large flat cloth |
| Torn, smeared mirror images of chairs in the glass | 04 05 06 | mirror image must show the full chairs |
| Thin joints and slits break into dashes, light specks at joints | 01 02 04 | more pictures at rest, close the real gaps |
| Downlights look switched off | 01 04 05 06 | lit lens |
| Windows show white haze with hard blocks | 02 04 05 06 | a soft, readable view |
| Milky carafe and glasses | 05 06 | other objects or real glass |
| Broken sofa end, lamp in a block, cut stone top, blank monitor | 01 02 04 | geometry |
| Smeared slats and fluted fronts, smudged stone and carpet | all | final bake, light on slats, more depth in the materials |
| 1 | 0.50 % | 27.10 % | 5.98 | 8.26 | 11 of 12 | first complete set: final geometry, light bake with 128 samples, new browser viewer |
| 2 | 0.50 % | 26.44 % | 6.06 | 8.24 | 11 of 12 | live sun, clear windows with the room in the panes, plain frosted band, sheen on stone, lens glow, repaired seams; trial light bake with 32 samples |
| 3 | 0.50 % | 22.80 % | 6.24 | 8.04 | 11 of 12 | live sun, clear landscape, reception ceiling, 128-sample light, smears taken out, closed stair well |
| 4 | 0.50 % | 18.74 % | 6.77 | 8.26 | 11 of 12 | new light calculation with finer contact shadows; sun shadows without steps; leaves turned up; rounder parts; veneer without seam; softer sun, brightness per room; new picture on the wall screens |
| 5 | 0.50 % | 16.68 % | 6.73 | 7.97 | 11 of 12 | New outside view on all sides, crown-cut veneer, open pores in the stone, polished floors, lighter privacy bands, cap on the sun highlight |
| 6 | 0.50 % | 18.15 % | 6.83 | 8.23 | 11 of 12 | own cut of veneer for every board and rib, calmer grain, lighter booths, calmer wall screen, sharper view, faint window reflections (state of the hand-over) |
| 7 | 0.50 % | 18.15 % | 6.46 | 7.86 | 11 of 12 | woven mix in cloth and felt, calmer desk polish and window reflections, lifted blacks, brighter view outside, own cut for the brand wall's slabs |
| 8 | 0.50 % | 27.07 % | 5.86 | 8.03 | 11 of 12 | whiter walls, smooth ceiling paint, satin film on the glass, duller leaves, visible weave on the chair mesh, lifted blacks |
| 9 | 0.50 % | 23.47 % | 6.11 | 7.98 | 11 of 12 | real view outside in three times of day, repaired material pictures, exposure by place, steady picture |

Round 9 judged version 6 before the repair of the floor reflection (version 6.1); it was not repeated. Its critic reported that it was not fully blind: project notes and commit titles loaded into its session, and the lettering in two pictures, name the ACE office.
