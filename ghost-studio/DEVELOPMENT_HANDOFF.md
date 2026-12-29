# Ghost Studio

## Launch, paint and play

Open [Ghost Studio](https://jonragland.com/ghost-studio/) on desktop or download `ghost-studio/index.html` and open it locally. The standalone file includes the editor, game, assets and notices.

1. Choose **New**, **Open** for First Light or a local save, or **Import** for a JSON file. Startup restores the last draft or a copy of First Light.
2. Under **Paint terrain**, click or drag **Hill** (yellow), **Ridge** (orange) or **Valley** (blue). Drag along a crest or channel, or fill a wider patch for stronger relief. A new color replaces the old one. **Unpaint** removes paint and leaves objects alone. Use **[ ]** or the size controls for a 4–16 m radius. Each stroke is one undo step (**Ctrl+Z**, **Ctrl+Shift+Z** to redo).
3. Release to regenerate contours and check the height under the cursor. **Preview terrain** switches to Select and hides the colors. Pick any paint tool to see them again. Place objects as before, scrolling for Siesta Village. Drag to move, **R** to rotate, **[ ]** to resize. Finish trails and patrols and clear route warnings.
4. Choose **Playtest** and deploy to inspect the ground in 3D. Press **Esc → Back to editor** to resume editing.
5. **Save** adds a mission to the browser library. Open or reload [Ghost Commander](https://jonragland.com/ridgeline/) in the same browser and origin. Choose **Solo mission → Mission → Deploy squad**.
6. **Export** downloads portable JSON. On another device or origin use **Mission editor → Import → Save → Back** in the current Ghost Commander, then select the mission as above. Keep exports as backups. Local files can have separate browser storage.

## Automatic grounding

Place, drag, rotate or resize a prop and the editor fits it to the terrain. Painting and undo also update the fit. Select a prop to see how it sits. **Steep site** is a suggestion to check the result in Playtest. It does not prevent saving or deployment.

- Chalets, barns, chapels and huts sit level at the highest point under their footprint. A stone foundation fills the downhill gap. The inspector shows the drop across the site.
- Casas, posadas, bodegas, iglesias and tents level the ground through the doors and blend it into the surrounding hillside. Touching pads share a terrace. Move or delete a structure to reveal the underlying terrain paint.
- Vehicles pitch and roll with the terrain. The wheels adjust individually. Deep gullies can require unusually long suspension travel.
- Crates, roadblocks and intel cases tilt with the slope. Walls step down the hillside, fences follow the posts, and towers, signs and trees stay upright.

## Source and formats

- Work from `ridgeline/`. Run `npm ci` once and `npm run build` after changes. Commit both generated HTML files. `build.mjs` bundles once and writes a second page with `data-studio`. `src/main.js` starts Studio in `Editor` and Commander at the normal menu. No server or new dependency is required.
- `src/editor.js` owns the palette, input, color overlay, inspector and files. Only Studio exposes terrain painting. Both editors display and retain it. `editor-state.js` owns `MapEdits`, placement and history. `terrainBrush` fills between samples using `edgeDist` on a temporary grid and commits once on release. `Chart.fromEvent` handles zoom and pan. The 960 px canvas covers ±80 m with north along negative Z. Placements clamp to ±79 m.
- `world.js` defines `emptyMap`, `defaultMap`, `cleanMap` and `checkMission`. Version 1 JSON keeps `name`, `seed`, `items` and `roads`. Items use `{k,x,z,r,s}` with quarter turns 0–3 and scale 0.5–2. Patrols add `to:{x,z}`. Roads are arrays of point arrays. Keep one each of alpha, bravo, prisoner and extract. Limits are 640 objects, 20 enemies, 46 trails, 240 trail points and 512 KiB per import.
- Optional `terrainPaint` is exactly 6,561 characters, an 81 × 81 grid of 2 m vertices in rows from northwest to southeast, X increasing first. Only `.` (original), `h` (hill +4 m), `r` (ridge +7 m) and `v` (valley −5 m) are valid. These are maximum offsets. `paintedTerrain` blends neighboring offsets within 12 m and adds the original alpine height. Repainting never stacks. Erasing the final mark removes the field and restores the original alpine function.
- `cleanMap` exposes the derived terrain through a non-enumerable getter. The mask regenerates the original paint. `foundations.js` then levels the grid for walkable structures, even on unpainted maps. `ground.js` builds the mesh, `collision.js` sweeps the same diagonals and `World.height` supplies walking height. `cartography.js` uses `heightRows` and caches contours by terrain object. The cursor uses the chart's height. Include the mask and props in both `Editor.refresh` and `View.load` cache keys.
- `grounding.js` samples the rendered triangles and finds extrema over scaled, rotated footprints. Both `World` and `populate` derive placements from the same data. `vehicle-ground.js` fits the chassis and wheel contacts. `wall-ground.js` supplies masonry and fence heights for scenery and vaults. Grounding remains derived so version 1 maps require no conversion.
- `editableMap` keeps unsupported fields on maps, items, patrol endpoints and trail points in a WeakMap, including author metadata named `terrain`. Use `editorJSON` for files and `editorFields` for storage. Saves use `ridgeline.maps`. A second tab can replace the shared `ridgeline.editorDraft`. JSON cannot supply runtime functions, room plans or objectives. Unknown object kinds and other versions remain invalid.
- Asset format is unchanged. `types` holds original tools and `fieldTypes` adds 15 Siesta props. Studio has 27 environmental objects plus trails. `rooms.js` derives interiors in `planInteriors`, and `scenery.js` and `village.js` share `populate` and `villageProp` for visuals and collision. Signs default to ALTO, intel cases are scenery and incidental furniture stays with its parent.

## Limits and verification

Custom missions retain the 160 m alpine rescue field. Slopes remain walkable. Check tall exposed foundations and steep approaches, particularly when placing several buildings together. Siesta remains a trusted `Scenario` with separate objectives and foundation pads in `siesta.js`. Use matching Studio and Commander builds to see the same grading in both.

Run `npm test` from `ridgeline/`. After the release build run `python3 ../ghost-studio/test-browser.py` and `python3 tests/browser.py` with Playwright and Chromium. `npm run build:qa` creates the fixture for `python3 tests/editor-browser.py`, `python3 tests/editor-performance.py --frames 20` and `python3 tests/siesta-browser.py`. The initial release passed all three QA checks, including extraction and replay.

Grounding verification passed all 511 Node tests. Coverage includes clipped terrain triangles, solid foundation skirts, overlapping pads, door approaches, wheel contact, damaged vehicles, navigation and projectile hits. The Chromium release test checked the foundation drop, graded a hillside, undid the grade, placed all 27 props, saved, reopened, playtested and deployed the exported JSON in Commander with empty storage. Commander's smoke test and the QA editor, performance and Siesta browser checks also passed.
