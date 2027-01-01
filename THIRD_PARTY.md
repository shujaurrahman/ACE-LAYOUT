# Third-party material

What in this project was made by others, and what each licence asks for. Nothing of this has been published. Full list of textures, plants, props and skies with links: `assets/SOURCES.md`.

## Shipped inside the walkthrough

| What | Made by | Licence | What it asks for |
|---|---|---|---|
| three.js, release 188 | three.js authors | MIT | Notice below stays with the program |
| Jost (letters on the wall, text of the viewer) | The Jost Project Authors, https://github.com/indestructible-type | SIL Open Font License 1.1 | Licence text stays with the font: `web/src/fonts/OFL-Jost.txt`. The font may not be sold on its own |
| Surface pictures, plants, skies | Poly Haven, ambientCG | CC0 | Nothing. Named in `assets/SOURCES.md` out of courtesy |
| Chair and sofa models (Kruze, Paloma, Orten, Trinetic) | Boss Design | The maker's own files, see "Open point" | See "Open point" |

The colour table for the view transform (AgX) was made by sending a colour chart through Blender's own view. No table file of others is included.

## Used for the work, not shipped

| What | Made by | Note |
|---|---|---|
| Light files of downlights, wall washers and linear lights (`assets/ies/`) | iGuzzini | The maker gives no licence text. They were only used to calculate light in Blender. The raw files stay out of anything public |
| meshoptimizer (the copy inside the three.js package, used by `tools/simplify.mjs`) | Arseny Kapoulkine, https://github.com/zeux/meshoptimizer | MIT. It works out the lighter levels of chairs and furniture on this Mac. None of its code is in the walkthrough |
| Blender, Open Image Denoise, ffmpeg, Node, esbuild, Playwright | their authors | Programs only. Pictures and files made with them are free of their licences |
| Benchmark photographs (`refs/private/`) | their photographers | Private comparison only. Git ignores the folder. Nothing was copied from them |

## Read, no code taken

Both are under the MIT licence (`refs/licences/`). They were read for methods and measured numbers; the code of this viewer was written new.

- video-to-3d-walkthrough, Copyright (c) 2026 echris6, https://github.com/echris6/video-to-3d-walkthrough
- realistic-walkthrough, Copyright (c) 2026 Abdulraheem Alduhi, https://github.com/alduhi0/realistic-walkthrough

## Open point before anything goes public

- **Boss Design models.** The files are offered for free download on the product pages. We found no terms for them there, and the page https://www.bossdesign.com/terms-and-conditions/ did not open on 1 January 2027. Ask Boss Design for permission before the walkthrough is put on a public address, because a browser copy contains the chair geometry.
- **Kokuyo CAD files** are not in this project. Kokuyo's terms allow them only for studying a product before buying.

## Notice: three.js

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
