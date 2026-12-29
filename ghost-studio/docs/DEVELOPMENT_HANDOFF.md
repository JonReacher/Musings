# Ghost Studio handoff — Milestone 2

[Studio](../index.html) · [Matching Commander](../../ridgeline/index.html) · [Quick start](../DEVELOPMENT_HANDOFF.md) · [Rimrock Pass](../examples/rimrock-pass.json)

## Start here

Use the two standalone pages from the same revision. Open `ghost-studio/index.html` in a desktop browser. If local files are blocked, serve the repository on localhost with `python3 -m http.server 8000 --bind 127.0.0.1` and visit `/ghost-studio/` and `/ridgeline/` on that server. No build is required to use the checked-in pages.

- Choose **Open → Rimrock Pass**. Press **3**, click **N** and press **H** to inspect the pass. The 2 km square has 315 items, six guards including two patrols, seven trails and ten enterable structures. The rescue is concentrated in the central gorge. The graded camp, eastern hill town and outlying posts are editable.
- Try **New → Terrain → Highlands → Generate**. Choose **Paint → Cliff** or **Canyon** and drag diagonally. Compare **Off**, **Light**, **Natural** and **Strong** under **Wall smoothing**. This setting changes walls across the map. Soften a single section with **Smooth**, then start a **Flat** stroke at the intended floor height. Press **3** to inspect the blend. Use **Ctrl+Z** and **Ctrl+Shift+Z** to undo and redo individual strokes, settings or a generation.
- Choose **Playtest → Deploy squad**, then **Esc → Back to editor**. **Save** adds a playable mission to `ridgeline.maps`. Reload the matching Commander on the same origin and choose **Solo mission → Mission → Deploy squad**. The two editors share one `ridgeline.editorDraft`. Use named versions and portable backups.
- For a different site or browser, **Export** in Studio. In Commander use **Mission editor → Import → Save → Back → Solo mission**. Switchback and Hillside Check remain version 1 templates.

## Implementation decisions

The [architecture](ARCHITECTURE.md) covers Studio and the [Commander reference](GHOST_COMMANDER_REFERENCE.md) covers the file schema, world, renderer, assets and gameplay. Paths below are relative to the Musings repository.

- `ghost-studio/src/terrain-panel.js` and `terrain.js` own the generator preview, settings, upgrade, resize checks and manual grades. `configureTerrain` keeps world coordinates fixed. A smaller field must contain footprints, the extraction circle, patrols, trails and authored vertices. Discarding paint and manual heights requires a separate explicit choice.
- The 160 m default, alpine sampler and original paint remain version 1. Generating a base or using a new brush opts into version 2. `ridgeline/src/landform.js` validates a deterministic recipe and compact paint and height runs. New bases use world coordinates and a separate seed. The 2 m grid has 1,002,001 vertices on the largest field. Only authored inputs travel with the level.
- `ridgeline/src/editor-state.js` supplies `MapEdits`, `editableMap`, `editorFields` and `exportMission`. Preserve unknown data on each surviving record, including the landform. Existing version 1 author data called `landform` must be renamed in a separate copy before upgrade. Only trusted code can supply a Scenario.
- `world.js`, `foundations.js`, `ground.js` and `collision.js` in that directory share the ground triangles. Building pads follow manual edits and disappear when a building moves. Per-world spatial cells, span-based route validation, terrain tiling, camera bounds, map zoom and tactical orders scale to the playable field. Commander needs the matching runtime for version 2. The new authoring tools are Studio-only.

## Build and verify

Use Node 24, npm, Python 3, Python Playwright and Chromium. The browser tests use `/usr/bin/chromium` or the `CHROMIUM` environment variable. From the repository root run the following.

```sh
cd ridgeline
npm ci
npm run build
npm run build:qa
npm test
node --test ../ghost-studio/test-*.mjs
for test in ../ghost-studio/test-*.py; do python3 "$test" || exit 1; done
python3 tests/browser.py
python3 tests/software-browser.py
python3 tests/editor-browser.py
python3 tests/editor-performance.py --frames 20
python3 tests/siesta-browser.py
python3 tests/network-browser.py
```

Use `node build.mjs --studio` for Studio-only iteration. Commit both generated pages when changing shared code. Keep the QA fixture and local reports out of commits. Run `npm run test:browser` in `ridgeline/` for Commander's complete browser suite. For the optional native WebRTC test, run the following in that directory. This uses local peers and an isolated test install.

```sh
npm install --prefix tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0
node tests/network-live.mjs --direct
```

## Verification record

- Node 24.22.3 passed 520 Commander tests and 33 Studio tests. Coverage includes version 1 height fixtures, malformed recipes, all eight sizes, seeded regeneration, both triangle halves, edits at the edge, failed reductions and preservation of nested author data. A squad completed a 1,980 m crossing on generated hills, rescuing and escorting the prisoner. Both starts completed Switchback and Rimrock Pass on Regular with zero shots and alarms.
- `test-terrain.mjs` checks that grading levels the 8 × 14 m camp and 22 × 26 m village sites in Rimrock Pass. On the approach at Z 50, the wall rises nearly 18 m from X 4 to X 10 with Natural smoothing. Off restores the original 15.5 m step from X 6 to X 8. An extra round-trip check sampled 4,040 points across all 40 size and base combinations. Reloaded heights were identical and the maximum difference between walking and mesh heights was below 0.00001 m.
- The contour tests measure the mean absolute second difference at 2 m intervals. They cover six diagonal directions for each brush and both generated banks across 24 seeds. At 7 m above the nominal canyon bed, the mean fell from 0.455 m with Off to 0.252 m with Natural. A separate check traced the 8 m contour of a 12 m radius cliff stroke across 13 directions. Its mean fell from 0.853 m with Off to 0.131 m with Natural and 0.091 m with Strong. Off matched the previous release at every grid vertex of Rimrock Pass and three smaller wall examples.
- Chromium 156 exercised all six Studio browser suites. `test-terrain.py` generated terrain, mixed and erased features, changed wall smoothing in both panels, undid the changes, graded a site, blocked an invalid shrink, saved, reopened and edited a mission. It deployed the shared save in the release game. Fresh Commander QA profiles imported exports, checked mesh heights, sight, ground and wall impacts, and reached **Extracted** by keyboard on 224 m and 2,000 m maps. The second operation used Strong smoothing and started at X 930, Z 860.
- All 32 scripts in Commander's browser suite passed. Browser coverage across both apps included all 27 prop previews, 3D placement, templates, protected saves, author fields, First Light, the original Commander editor, a 640-item stress map, Siesta objectives and co-op controls. Commander re-exported a 45,000-sample grade twice within 512 KiB. With external requests disabled, the two release pages opened, transferred and deployed Rimrock Pass on independent local test origins.
- Direct native WebRTC transferred Rimrock Pass, reproduced sampled heights at both peers and synchronized a distant Bravo order. The two-tab UI test used an ordered queue. Managed Chromium offered no local WebRTC route and blocked direct `file://` navigation. Public matchmaking, separate home networks, physical controllers and physical GPU performance were outside these checks.
- Initial Milestone 2 timings in headless Chromium included a 513-item, 2 km canyon opening in 3D in 2.14 s with a median orbit input to next frame of 33 ms across 12 samples. A 2 km Highlands stress test with 640 items and 16 strokes opened in 3.11 s with a 54 ms median orbit over 24 samples. Median time from brush release to the next frame ranged from 229 to 309 ms across Cliff, Canyon, Smooth and Flat. Timings vary by host and concurrent browser activity.
- A separate SwiftShader check rendered native, high and enhanced WebGL views of a 2 km canyon, including a far-edge view, without GL errors. With WebGL, WebAssembly and workers disabled, Studio and Commander rendered Rimrock Pass offline. The fallback renderer test checks smooth shading between adjacent light samples on a 2 km map.

## Limits and next steps

- Fields are square. See the [quick start](../DEVELOPMENT_HANDOFF.md) for all eight sizes. A heightfield supports steep faces, ledges and gorges. It cannot represent overhangs. Sight and gunfire hit the terrain. Movement retains Commander’s walkable slopes. Check steep building entrances, vehicle suspension and foundations in 3D and Playtest.
- Rescue limits remain 640 items, 20 enemies, 46 trails and 240 trail points. The fixed 1024² mask makes trail and shadow edges softer on large fields. Use map zoom or marker jumps for precise placement. Terrain brushes work in Map. Perspective targets a desktop mouse and keyboard.
- File import allows 512 KiB of UTF-8. Co-op allows 66,000 UTF-16 code units of runtime JSON for version 1 and 165,000 for version 2. Broad manual grades can exceed these limits. Studio warns about oversized version 2 levels. Prefer generated bases and feature paint for large areas. A working backup may require reduction before import. Browser storage quotas vary.
- Continue with [Milestone 3](NEXT_SESSION_PROMPT.md) and the [roadmap](DEVELOPMENT_ROADMAP.md). First test how a small, seeded vegetation preview fits the existing item and transfer budgets. Reuse `MapEdits.change`, `World.meshGround`, `planInteriors`, `checkMission` and scenery placement. Keep authored pads, doors, trails and rescue paths clear.
