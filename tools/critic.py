"""Blind comparison for the critique loop (section 9 of the master prompt).
.venv/bin/python tools/critic.py pairs OURDIR OUTDIR KEY.json [--views=01,02]   12 pairs in random order, A and B shuffled, no names, no metadata
.venv/bin/python tools/critic.py score ANSWER.json KEY.json [--round=1 --layout=0.24 --changed="…"]   look delta; with --round a row goes into CRITIC.md
The key stays outside the folder the critic sees. The weights and the benchmark pictures never change."""
import io, json, os, random, re, sys, time
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); WEIGHT = dict(light=.25, materials=.15, furniture=.15, design=.15, edges=.10, glass=.10, life=.05, real=.05)
args = [a for a in sys.argv[1:] if not a.startswith("--")]; opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--"))

def clean(path, to): # same size, same quality, no metadata: nothing but the picture itself may tell them apart
    im = Image.open(path).convert("RGB"); w, h = im.size; k = max(1600 / w, 900 / h); im = im.resize((round(w * k), round(h * k)), Image.LANCZOS); x, y = (im.width - 1600) // 2, (im.height - 900) // 2; im.crop((x, y, x + 1600, y + 900)).save(to, quality=93, subsampling=0)

def pairs(ours, out, key):
    assert not os.path.abspath(key).startswith(os.path.abspath(out) + os.sep), "the key must lie outside the folder of the critic"
    bench = {f[6:8]: os.path.join(ROOT, "refs/private", f) for f in sorted(os.listdir(os.path.join(ROOT, "refs/private"))) if re.match(r"bench_\d\d_.*\.jpg$", f)}; mine = {f[:2]: os.path.join(ours, f) for f in sorted(os.listdir(ours)) if re.match(r"\d\d_.*\.(jpg|png)$", f)}
    views = opt["views"].split(",") if "views" in opt else sorted(bench); missing = [v for v in views if v not in mine or v not in bench]; assert not missing, f"no picture for {missing}"
    dice = random.SystemRandom(); dice.shuffle(views); os.makedirs(out, exist_ok=True); assert not os.listdir(out), "the folder must be empty"; note = {}
    for i, v in enumerate(views, 1):
        flip = dice.random() < .5; note[str(i)] = dict(view=v, ours="B" if flip else "A"); clean(mine[v], f"{out}/pair_{i:02}_{'B' if flip else 'A'}.jpg"); clean(bench[v], f"{out}/pair_{i:02}_{'A' if flip else 'B'}.jpg")
    open(f"{out}/BRIEF.txt", "w").write(open(os.path.join(ROOT, "tools/critic_brief.txt")).read())
    for f in os.listdir(out): os.utime(os.path.join(out, f), (1.79e9, 1.79e9))
    json.dump(note, open(key, "w")); print("PAIRS OK", len(views), "->", out)

def score(answer, key):
    a, k = json.load(open(answer)), json.load(open(key)); rows = []; a = {str(p["pair"]): p for p in a["pairs"]}; assert set(a) == set(k), (sorted(a), sorted(k))
    for i, n in k.items():
        s = {side: sum(WEIGHT[c] * float(a[i][side]["scores"][c]) for c in WEIGHT) for side in "AB"}; o = s[n["ours"]]; b = s["A" if n["ours"] == "B" else "B"]; rows.append((n["view"], o, b, max(0, (b - o) / b) * 100, a[i].get("computer_made"), n["ours"]))
    rows.sort(); mean = sum(r[3] for r in rows) / len(rows); raw = sum((r[2] - r[1]) / r[2] for r in rows) / len(rows) * 100
    for v, o, b, d, guess, ours in rows: print(f"view {v}: ours {o:.2f}, benchmark {b:.2f}, delta {d:.1f} %, critic took {guess} for the computer picture ({'right' if guess == ours else 'wrong' if guess in ('A', 'B') else 'open'})")
    seen = sum(r[4] == r[5] for r in rows); part = {c: (sum(float(a[i][n['ours']]['scores'][c]) for i, n in k.items()) / len(k), sum(float(a[i]['A' if n['ours'] == 'B' else 'B']['scores'][c]) for i, n in k.items()) / len(k)) for c in WEIGHT}
    print("by subject, ours / benchmark:", ", ".join(f"{c} {x:.1f}/{y:.1f}" for c, (x, y) in part.items())); ours = sum(r[1] for r in rows) / len(rows); theirs = sum(r[2] for r in rows) / len(rows)
    print(f"LOOK DELTA {mean:.2f} %   (ours {ours:.2f}, benchmark {theirs:.2f}, without the rule 'better counts as 0': {raw:.2f} %; computer picture recognised {seen} of {len(rows)})")
    if "round" in opt:
        p = os.path.join(ROOT, "CRITIC.md"); t = open(p).read() if os.path.exists(p) else "# Critique rounds\n\nA new critic every round, blind pairs in random order (`tools/critic.py`). Layout delta from `tools/layout_gate.py`. Look delta = (benchmark - ours) / benchmark, mean of the views, a better view counts as 0.\n\n| Round | Layout delta | Look delta | Ours | Benchmark | Recognised | What changed before this round |\n|---|---|---|---|---|---|---|\n"
        t = t.rstrip("\n") + f"\n| {opt['round']} | {opt.get('layout', '?')} % | {mean:.2f} % | {ours:.2f} | {theirs:.2f} | {seen} of {len(rows)} | {opt.get('changed', '')} |\n"; open(p, "w").write(t)

{"pairs": pairs, "score": score}[args[0]](*args[1:])
