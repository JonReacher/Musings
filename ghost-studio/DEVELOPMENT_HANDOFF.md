# Ghost Studio

## Launch and play

Open [Ghost Studio](https://jonragland.com/ghost-studio/) on desktop or download `ghost-studio/index.html` and open the file locally. It contains the editor, game, assets and notices.

1. Choose **New**, **Open** for the original First Light or a local save, or **Import** for a JSON file. The editor starts on the last draft or a copy of First Light.
2. Pick a tool and click the map. Scroll the palette for Siesta Village. Drag to move, use **R** to rotate, **[ ]** to resize, and **Ctrl+Z** to undo. Finish trails and patrols and clear any route warnings.
3. **Playtest** opens the briefing. Start the playtest, then press **Esc → Back to editor** to resume editing.
4. **Save** adds a mission to the browser library. Open or reload [Ghost Commander](https://jonragland.com/ridgeline/) in the same browser and origin, then choose **Solo mission → Mission → Deploy squad**.
5. **Export** downloads portable JSON. On another device or origin use **Mission editor → Import → Save → Back** in the current Ghost Commander, then select the mission as above. Keep exports as backups. Local files may have separate browser storage.

## Source and formats

- From `ridgeline/`, run `npm ci` once and `npm run build` after edits. Commit both generated HTML files. `build.mjs` bundles the same code once and writes a second page with `data-studio`. `src/main.js` starts that page in `Editor` and retains the normal game menu elsewhere. No server or new dependency is required.
- `src/editor.js` owns the palette, input, validation feedback and file actions. `editor-state.js` owns `MapEdits`, placement and undo/redo. `cartography.js` draws the shared `Chart`. Saves use `ridgeline.maps` and the shared autosave uses `ridgeline.editorDraft`. A second tab can replace the draft.
- `world.js` defines `emptyMap`, `defaultMap`, `cleanMap` and `checkMission`. Version 1 JSON contains `name`, `seed`, `items` and `roads`. Items use `{k,x,z,r,s}` with quarter turns 0–3 and scale 0.5–2. Patrols add `to:{x,z}`. Roads are arrays of point arrays. Keep one each of alpha, bravo, prisoner and extract. Limits are 640 objects, 20 enemies, 46 trails, 240 trail points and 512 KiB per import.
- `editableMap` keeps unsupported fields on maps, items, patrol endpoints and trail points in a WeakMap. Use `editorJSON` for files and `editorFields` for storage. This preserves authoring data through edits without letting JSON set runtime terrain, rooms or goals. Unknown object kinds and other format versions remain invalid.
- `types` holds the original tools. `fieldTypes` adds 15 Siesta props. Studio exposes all 27 environmental objects plus trails. The game accepts those IDs and reuses `rooms.js` (`planInteriors`), `scenery.js` (`populate`) and `village.js` (`villageProp`) for rendering and collision. Plans are derived at validation, absent from files. Signs default to ALTO and intel cases are scenery. Furniture and incidental dressing belong to their parent systems. Older game builds reject village props.

## Verification

From `ridgeline/`, `npm test` passed all 493 tests, including metadata retention, room geometry, navigation and co-op. After `npm run build`, `python3 ../ghost-studio/test-browser.py` passed in Chromium with Python Playwright. It placed all 27 props, saved and reopened a level, playtested it, verified extra JSON fields and deployed the export in Ghost Commander with empty storage.

The original game smoke test (`tests/browser.py`) passed. After `npm run build:qa`, `tests/editor-browser.py`, `tests/editor-performance.py --frames 20` and `tests/siesta-browser.py` passed, including Siesta extraction and replay.

## Terrain notes

Custom rescue maps use the fixed 160 m alpine field, north along negative Z. The editor maps ±80 m to 960 pixels and clamps placements to ±79 m. Steep slopes can intersect buildings. `world.js` supplies `alpine.height` and `heightRows`. `Chart` caches contours by terrain object. `ground.js` builds the surface, `collision.js` samples triangles and `World` supplies heights to simulation. Siesta is a trusted `Scenario` with its own sampled relief and pads in `siesta.js`. Its objectives and terrain are outside version 1. No terrain painting or new generation was implemented.

## Prompt for the next Codex session

> In JonReacher/Musings, read ghost-studio/DEVELOPMENT_HANDOFF.md and start from the shared editor in ridgeline/src/editor.js and editor-state.js. Implement only the next Ghost Studio milestone, assisted terrain generation using colored geographical feature painting. Reuse the existing canvas transforms, brush handling, MapEdits history and JSON workflow. Let the user paint and erase labeled features with distinct colors, preview deterministic terrain and undo changes. Keep unpainted version 1 maps unchanged and preserve unknown fields. Use bounded, validated data for any new terrain input. Follow the terrain notes above so contours, cursor height, rendering, movement and collision agree after export and reimport. Keep Ghost Engine untouched, minimize Ghost Commander changes and avoid new missions, vegetation scattering or a UI redesign. Rebuild both pages and extend the existing tests, including ghost-studio/test-browser.py, to verify a painted level in Ghost Commander. Update this handoff.
