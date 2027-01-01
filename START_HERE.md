# Start here

Do this on your Mac, in VS Code.

## 1. Install (once)

Open the Terminal app and paste line by line:

```bash
brew -v
```

If it says "command not found", install Homebrew first, then close and reopen Terminal:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Then:

```bash
brew install --cask blender
brew install node ffmpeg git
blender --version
node -v
```

You should see Blender 5.3 and Node v22.12 or newer. If Node still shows v20, reopen Terminal. If you use nvm, run `nvm install 24`.

Open Blender once from Applications and close it again. This clears the first-start question of macOS.

You also need Google Chrome, VS Code with the Claude Code extension (update it to the newest version), macOS 13 or newer and about 15 GB of free space. Blender MCP is not needed: Claude Code runs Blender directly.

## 2. Open the folder

Unzip the kit, for example to Documents. In VS Code: File > Open Folder > `ACE_3D_Kit`.

## 3. See the white model first (optional, 5 minutes)

In the VS Code terminal:

```bash
blender -b --factory-startup --python-exit-code 1 -P tools/build_shell.py -- plan/ace_plan.json build
open build/shell.blend
```

In Blender choose View > Cameras > Active Camera and press Space. The camera walks through the office.

## 4. Start the build

Plug in the charger and leave the lid open. Open the Claude Code panel, choose the mode Auto and the model Opus 5.6 (or Fable 5.2, if your plan includes it), and paste:

```text
/goal Read MASTER_PROMPT.md and carry out all of it, stage by stage. The goal is met only when your own output in this chat shows all of this: (1) layout_gate.py prints PASS for build/office.blend; (2) all six tests of section 10 pass; (3) the critic table shows both deltas under 2 % in two rounds in a row, or one of the other stop rules of section 9 was reached and the real numbers are printed; (4) a listing of deliver/ shows the walkthrough, office.blend, both films, 12 stills, FURNITURE.md and REPORT.md. Otherwise stop after 60 turns.
```

`/goal` makes Claude Code check itself after every turn and go on until this is true. If your panel does not know `/goal`, paste the same text without that word.

## 5. If it stops

Usage limit, restart or closed window: open the same chat, or a new one in this folder, and write:

```text
Continue from PROGRESS.md.
```

## 6. Good to add before you start

- **Kokuyo chairs:** ask your Kokuyo contact for Duora2 and ingCloud as FBX, OBJ or GLB. Put the files in `assets/official/` with "Duora2" and "ingCloud" in the file name. All 44 chairs then change by themselves. Kokuyo's website offers only SketchUp, DWG and Revit files, which Blender cannot open directly.
- **Logo and brand colour:** put them in `brand/`.
- **Ceiling heights and windows:** they are not on the drawing. Correct my assumptions in `plan/ace_plan.json` under `NOT_ON_DRAWING_assumed`.
