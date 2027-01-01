# ACE-LAYOUT

3D walkthrough of an office floor, built from the floor plan. It runs in the browser.

**Work in progress.** 3D concept. Finishes, lighting, ceiling heights and windows are proposals.

## Open it

```
cd site
python3 -m http.server 8000
```

Then open http://localhost:8000/ in Chrome, Edge or Safari on a computer with graphics acceleration switched on.

## What is here

| Folder | Content |
|---|---|
| `site/` | The finished web page. `vercel.json` serves this folder, nothing has to be built. |
| `plan/` | The floor plan as numbers (`ace_plan.json`). All sizes and positions come from it. |
| `model/` | The 3D model, written as Python. |
| `tools/` | Blender, light and export steps, and the check of the model against the plan. |
| `web/` | Source of the browser viewer, its tests and the film recorder. |

Not included: the original drawing (PDF) and the makers' own furniture and light files. Sources and licences are listed in `THIRD_PARTY.md`.
