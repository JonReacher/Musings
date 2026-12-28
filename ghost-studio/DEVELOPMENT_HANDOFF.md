# Ghost Studio

## Launch, paint and play

Open [Ghost Studio](https://jonragland.com/ghost-studio/) on desktop or download `ghost-studio/index.html` and open it locally. The standalone file includes the editor, game, assets and notices.

1. Choose **New**, **Open** for First Light or a local save, or **Import** for a JSON file. Startup restores the last draft or a copy of First Light.
2. Under **Paint terrain**, click or drag **Hill** (yellow), **Ridge** (orange) or **Valley** (blue). Drag along a crest or channel, or fill a wider patch for stronger relief. A new color replaces the old one. **Unpaint** removes paint and leaves objects alone. Use **[ ]** or the size controls for a 4–16 m radius. Each stroke is one undo step (**Ctrl+Z**, **Ctrl+Shift+Z** to redo).
3. Release to regenerate contours and check the height under the cursor. **Preview terrain** switches to Select and hides the colors. Pick any paint tool to see them again. Place objects as before, scrolling for Siesta Village. Drag to move, **R** to rotate, **[ ]** to resize. Finish trails and patrols and clear route warnings.
4. Choose **Playtest** and deploy to inspect the ground in 3D. Press **Esc → Back to editor** to resume editing.
5. **Save** adds a mission to the browser library. Open or reload [Ghost Commander](https://jonragland.com/ridgeline/) in the same browser and origin. Choose **Solo mission → Mission → Deploy squad**.
6. **Export** downloads portable JSON. On another device or origin use **Mission editor → Import → Save → Back** in the current Ghost Commander, then select the mission as above. Keep exports as backups. Local files can have separate browser storage.

## Source and formats

- Work from `ridgeline/`. Run `npm ci` once and `npm run build` after changes. Commit both generated HTML files. `build.mjs` bundles once and writes a second page with `data-studio`. `src/main.js` starts Studio in `Editor` and Commander at the normal menu. No server or new dependency is required.
- `src/editor.js` owns the palette, input, color overlay, inspector and files. Only Studio exposes terrain painting. Both editors display and retain it. `editor-state.js` owns `MapEdits`, placement and history. `terrainBrush` fills between samples using `edgeDist` on a temporary grid and commits once on release. `Chart.fromEvent` handles zoom and pan. The 960 px canvas covers ±80 m with north along negative Z. Placements clamp to ±79 m.
- `world.js` defines `emptyMap`, `defaultMap`, `cleanMap` and `checkMission`. Version 1 JSON keeps `name`, `seed`, `items` and `roads`. Items use `{k,x,z,r,s}` with quarter turns 0–3 and scale 0.5–2. Patrols add `to:{x,z}`. Roads are arrays of point arrays. Keep one each of alpha, bravo, prisoner and extract. Limits are 640 objects, 20 enemies, 46 trails, 240 trail points and 512 KiB per import.
- Optional `terrainPaint` is exactly 6,561 characters, an 81 × 81 grid of 2 m vertices in rows from northwest to southeast, X increasing first. Only `.` (original), `h` (hill +4 m), `r` (ridge +7 m) and `v` (valley −5 m) are valid. These are maximum offsets. `paintedTerrain` blends neighboring offsets within 12 m and adds the original alpine height. Repainting never stacks. Erasing the final mark removes the field and restores the original alpine function.
- `cleanMap` exposes the derived terrain through a non-enumerable getter. The mask alone regenerates the same float grid on load. Keep this math stable for saved maps. `gridHeight` shares Siesta's triangle interpolation with painted terrain. `ground.js` builds the mesh, `collision.js` sweeps the same diagonals and `World.height` supplies simulation and scenery. `cartography.js` uses `heightRows` and caches contours by terrain object. The cursor uses the chart's height. Include the mask in both `Editor.refresh` and `View.load` cache keys.
- `editableMap` keeps unsupported fields on maps, items, patrol endpoints and trail points in a WeakMap, including author metadata named `terrain`. Use `editorJSON` for files and `editorFields` for storage. Saves use `ridgeline.maps`. A second tab can replace the shared `ridgeline.editorDraft`. JSON cannot supply runtime functions, room plans or objectives. Unknown object kinds and other versions remain invalid.
- Asset format is unchanged. `types` holds original tools and `fieldTypes` adds 15 Siesta props. Studio has 27 environmental objects plus trails. `rooms.js` derives interiors in `planInteriors`, and `scenery.js` and `village.js` share `populate` and `villageProp` for visuals and collision. Signs default to ALTO, intel cases are scenery and incidental furniture stays with its parent.

## Limits and verification

Custom missions retain the 160 m alpine rescue field. Slopes remain walkable and large buildings may intersect steep banks. Prefer broad, gentle sites for structures. Siesta remains a trusted `Scenario` with separate objectives and foundation pads in `siesta.js`. Older game builds ignore paint and may reject village props.

Run `npm test` from `ridgeline/`. After the release build run `python3 ../ghost-studio/test-browser.py` and `python3 tests/browser.py` with Playwright and Chromium. `npm run build:qa` creates the fixture for `python3 tests/editor-browser.py`, `python3 tests/editor-performance.py --frames 20` and `python3 tests/siesta-browser.py`. The initial release passed all three QA checks, including extraction and replay.

Terrain release verification passed all 495 Node tests, including invalid masks, history, metadata and a moving player checked against mesh raycasts and projectile hits. The Chromium release test painted at zoom, replaced and erased features, checked preview and cursor height, placed all 27 props, saved, reopened, playtested and deployed the exported JSON in Commander with empty storage. Commander's original smoke test and the QA editor and Siesta browser tests also passed.
