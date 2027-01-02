# Runtime checks and visual review

The optional browser command uses the standalone Studio editor and Ghost Commander's QA build. Both pages run in isolated Chromium profiles. Playwright serves their bundled HTML from disk and blocks other requests. It never writes to your drafts or mission roster.

Run from the repository root with Python 3, Python Playwright and Chromium. The executable comes from `CHROMIUM`, then `chromium` on PATH, then Playwright's installation.

```sh
# If missing, install in your Python environment.
python3 -m pip install playwright
# Only needed if there is no local Chromium installation.
python3 -m playwright install chromium

npm --prefix ridgeline ci
npm --prefix ridgeline run build:qa
# After changing editor code also rebuild Studio.
npm --prefix ridgeline run build -- --studio
```

Rebuild the ignored QA fixture after changing Commander. Reuse it across missions and seed changes.

For the [AI & Forces](AI_FORCES.md) release-page round trip, build both pages with `npm --prefix ridgeline run build`, then run `python3 ghost-studio/test-forces.py`. Use `FORCE_SHOTS=/tmp/force-panels python3 ghost-studio/test-forces.py` for panel captures. This uses Playwright on the actual controls and download paths, including a fresh Ashbrook recipe, edits in both directions, save and reload, objective changes and solo deployment. It compares quiet and loud fixed-seed host runs separately. Use the two-profile check below for guest input.

```sh
file=ghost-studio/examples/iron-junction.json
python3 ghost-studio/headless/browser.py "$file"
python3 ghost-studio/headless/browser.py "$file" --coop --interact --operation 1 --seed 42 \
  --out review --views map,aerial,spawn,objective,street
python3 ghost-studio/headless/browser.py "$file" --game-only --time both --out comparison \
  --views spawn --camera crossing,0,7,34,0,1,18
```

| Argument | Meaning |
|---|---|
| `MISSION` | Exported JSON mission. The default smoke run checks Studio import, a reversible rename, undo and export equality, followed by Commander gameplay. |
| `--game-only` | Skip the Studio round trip for repeated captures. |
| `--out DIR` | Write PNGs. Omit for a smoke test without screenshots. Use separate directories for separate missions and seeds. Matching filenames are replaced. |
| `--views LIST` | Comma-separated subset of `map,aerial,spawn,objective,street`. All by default with `--out`. Use `objective-1` etc. to request individual objectives or `none` for custom cameras only. |
| `--camera NAME,X,Y,Z,TX,TY,TZ` | Extra view looking from X,Y,Z toward TX,TY,TZ. Both heights are metres above local ground. Repeat for multiple views. Names allow letters, digits, hyphen and underscore. |
| `--time authored\|day\|night\|both` | Default uses the mission or selected operation's resolved time. Both runs the authored deployment first and then forces the opposite lighting on an in-memory replay with the same seed. Overrides do not modify the mission. |
| `--operation N`, `--seed N` | Version 5 operation index, 1-based, or 0 for Classic. Override its unsigned 32-bit mission seed only with an operation selected. |
| `--coop` | Deploy two squads in the host simulation. This does not connect a second browser or test networking. |
| `--frames N` | Time 1–600 gameplay frames during a small pan at spawn. Default 8. Longer runs can encounter actual combat. |
| `--interact` | After captures, position the leader and any required helper at an active objective in the disposable simulation. Exercise the real interaction or zone trigger for one tick. A contested area is reported separately. |

The reported time and PNG prefix are Commander’s resolved day or night state. The dusk recipe preset therefore appears as day with reduced exposure.

The tactical map is the in-game command canvas at its original 960 × 960. World captures use Commander's software renderer at native 1920 × 1080, High assets and fixed resolution. Spawn includes the first-person weapon. The other perspectives move a temporary camera and use a 1× unobstructed lens. Objective views include required, location-based tasks across potential stages, including extraction. They show the initial scene. Street selection favors open road segments near scenery and falls back to an objective approach. Check for occlusion, poor sightlines and unwanted intersections. Reuse the returned `pose` numbers with `--camera` to refine a view.

A successful exit prints one JSON object with `ok:true`. Each run records time, overrides, unit counts, render backend, spawn terrain and scenery triangle counts, deployment and first-ready time in milliseconds, mean and p95 frame milliseconds, draw calls, triangles and main rasterizer Wasm memory in MiB. Frame samples cover simulation, rendering and HUD work after the first frame. The QA harness advances by fixed 1/30-second steps. These short samples vary with machine load and do not predict real-time FPS or total memory use. A failed import, render, requested interaction or JavaScript error exits nonzero with a JSON error. Run native validation first to localize mission problems.

A smoke pass does not establish full mission completion, balance or traversal. Use `python3 ghost-studio/test-headless-browser.py` to exercise this workflow after changes.

## Two-profile co-op check

For a shared mission, run the separate lobby check from the repository root after `build:qa`. It uses Ridgeline's Node Playwright dependency and Chromium at `$CHROMIUM` or `/usr/bin/chromium`. No screenshots or Python setup are required.

```sh
node ridgeline/tests/check-mission-coop.mjs ghost-studio/examples/production/missions/crossroads.json
```

Only Alpha starts with the mission in its library. Bravo joins from a clean profile. The harness supplies the lobby identities and a local, ordered message channel. Both sides use Commander's approval, chunked map transfer, validation, Ready and launch flow with High assets. The check compares the received mission with the validated source, verifies the authored operation index and seed, then compares actor positions and objective state before and after Bravo sends a crouch input. It runs two host ticks, checks the acknowledgment and fails on JavaScript errors.

The single JSON result includes `chunks`, `transferUnits` in UTF-16 code units, operation and seed, actor and objective counts and `inputAcknowledged`. Failure returns `ok:false` and a nonzero exit. This checks the game's co-op protocol locally. It does not exercise WebRTC connectivity, matchmaking, network latency or mission completion. Use the Python command for rendered views and frame timings.

## Deployment checks

```sh
python3 ghost-studio/headless/browser.py ghost-studio/examples/forces/alder-green.json --webgl --coop --fire loud --seconds 12 --frames 3 --out alder-shots --views spawn,aerial,street --camera bank,-27,2,42,-46,1,62 --camera orchard,-122,6,258,-160,1,220 --camera exit,14,3,-395,21,1,-453
python3 ghost-studio/test-forces.py
```

Use `--webgl` to require Enhanced WebGL2 with High assets. Check the reported driver. A software GPU such as SwiftShader validates rendering and geometry but cannot measure laptop frame rates. WebGL frame times here measure submission only. Without this flag the existing native CPU profile and its terrain and scenery counts are retained.

For [AI & Forces](AI_FORCES.md), `--fire quiet`, `--fire suppressed` or `--fire loud` runs the live host before taking pictures. After the camera pan, combat starts with a fresh deployment. As in `level.mjs combat`, Alpha makes one real trigger press on the seventh tick for either firing probe. Changing `--frames` leaves the combat inputs and admission times unchanged. Select the same operation, seed and time of day for comparisons. The optional interaction probe runs afterward. Check `combat.trace`, group totals, peak AI, draws and triangles. Simulated ticks between samples are independent of wall time. For real two-profile exchange use `node ridgeline/tests/check-mission-coop.mjs ghost-studio/examples/forces/alder-green.json`.

For the combined encounter, run both scripts against [Ashbrook](../examples/forces/ashbrook.json). Operation 0 is the classic rescue. Operation 1 reuses the formations during a staged search. The second script uses separate browser profiles with an ordered in-memory connection.

```sh
python3 ghost-studio/headless/browser.py ghost-studio/examples/forces/ashbrook.json --operation 0 --webgl --coop --fire loud --seconds 12 --frames 3 --out brook-shots --views spawn,aerial,street,map --camera west,-155,2,82,-154,1,48
node ridgeline/tests/check-mission-coop.mjs ghost-studio/examples/forces/ashbrook.json
```
