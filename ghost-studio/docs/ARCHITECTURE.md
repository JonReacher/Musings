# Ghost Studio architecture

Ghost Studio is a standalone authoring page for Ghost Commander. It shares the game’s editor, mission validation, terrain sampler and playtest. The release has no additional runtime dependencies or server.

## Build and launch

- Run `node build.mjs --studio` in `ridgeline/` to rebuild only `ghost-studio/index.html`. The normal `npm run build` writes both release pages. HTML is generated output. Commit it with the source changes.
- [ridgeline/build.mjs](../../ridgeline/build.mjs) bundles the existing `src/main.js` entry twice. For Studio only, the esbuild `studioEditor` plugin resolves that entry’s `./editor.js` import to [Studio’s Editor](../src/editor.js), appends [studio.css](../src/studio.css) and sets `data-studio`. Both builds use Commander’s Three.js install, embedded artwork, fonts, renderer kernels, sound and licenses. QA and the game keep the original editor.
- [GhostCommander](../../ridgeline/src/main.js) checks `data-studio` at startup. Studio opens the editor directly. Its `Editor` extends [the game editor](../../ridgeline/src/editor.js) and inherits action dispatch, input, placement, validation, library management and the briefing loop. This keeps changes to standalone controls out of gameplay.

## One document, two views

| Studio module | Responsibility |
| --- | --- |
| [editor.js](../src/editor.js) | Toolbar, filters, templates, inspector, shortcuts, file protections and view lifecycle. Both views use the inherited `begin`, `follow`, `finish` and `change` methods. |
| [editing.js](../src/editing.js) | Search normalization and duplication. Clones keep metadata. A patrol copy translates both endpoints in a single edit. |
| [terrain-panel.js](../src/terrain-panel.js) | Studio-only tool registration, terrain dialog, live base preview, colour legend and radius and step controls. |
| [terrain.js](../src/terrain.js) | Version upgrade, bounds checks, lossless resize and swept manual grading. |
| [perspective.js](../src/perspective.js) | Three.js camera, terrain intersection and object picking. A small `Software` subclass draws Commander’s landscape on demand with no live combat simulation. |
| [guides.js](../src/guides.js) | Projects markers, paths, bounds, selection and previews on a second canvas. The north-up overview uses `Chart.base` and estimates the view on a plane at the focus height. |
| [thumbnails.js](../src/thumbnails.js) | Replays Commander’s `populate` with a `Batch` and its inspection rasterizer. Previews share representative geometry with 3D picking. Pine and thicket reuse existing foliage artwork. |
| [files.js](../src/files.js) | Strict JSON and size checks, plus comparisons that protect stored records. |
| [Rimrock Pass](../examples/rimrock-pass.json), [Switchback](../examples/switchback.json), [Hillside Check](../examples/hillside-check.json) | Portable missions bundled as Open templates. They cover generated terrain, legacy paint and automatic grounding. |

[MapEdits](../../ridgeline/src/editor-state.js) owns the document and history. Both views use metre coordinates, quarter turns and uniform scale, and share patrol and trail points. `Chart` provides the overhead map, contour cache and existing brush interaction. The camera pose, selected tool, object handles and thumbnails never enter a mission file.

`Perspective.rebuild()` uses `cleanMap`, `planInteriors` and `World` so a blocked draft remains visible for repair. `environment` and `cullEnvironment` supply the same batched scenery and visibility logic as Commander. An empty `World` with the same terrain provides ground-only `trace` queries for placement beneath scenery. Pick rays also test individual prop silhouettes or larger handles for thin props and foliage. The playtest uses Commander's precise gameplay collision.

The renderer updates on camera or document changes. Moving the pointer normally repaints only the guides. Orbit and pan use a lower pixel budget during the drag. Switching back to Map suspends one scene. Replacing the map or starting a playtest releases the cached scene. On return from playtest the editor restores the perspective pose.

## Assisted terrain

1. `terrainDialog` samples the central 160 m or the whole smaller map with [landform.js](../../ridgeline/src/landform.js) `baseHeight`. The preview omits paint, grades and props. `configureTerrain` validates a working copy, checks footprints, endpoints and trail points on shrink, then translates vertex indices about the same origin. Dropping marks requires the explicit clear option. No failed resize enters history.
2. `terrainBrush` keeps the 2 m feature grid in a temporary byte array. The overlay updates only swept row intervals while the pointer moves. `sculptBrush` takes the closest pass of the stroke over each vertex, so doubling back never applies a second lift. Flat samples the first point, Smooth averages nearby ground and Raise or Lower changes the height by a tapered amount. Store manual results as absolute centimetres. Feature replacement erases local manual overrides. Unpaint clears both layers.
3. `cleanMap` validates inputs and exposes a non-enumerable terrain getter. `generatedTerrain` samples an analytic or seeded base, adds rounded shoulders and steep faces, applies relief, clamps and overlays manual heights. Its caches hold one base grid and one derived ground. The history and saved library hold recipes. A manual grade remains at its authored elevation through a base or seed change.
4. Building pads are applied last. The [foundation solver](../../ridgeline/src/foundations.js) shares terrace calculations between the placement preview and the full ground. A hover checks only participating pad vertices. Removing a building exposes the previous work. Smoothing samples the underlying surface, keeping temporary foundations out of the grade.
5. Committing a stroke refreshes the chart and rechecks paths. Terrain settings and paint enter `Editor.refresh`, `Perspective.rebuild` and `View.load` invalidation. Entering 3D on a large map follows the end of a terrain stroke or frames the selected item. Picking a brush in 3D brings the map to the current focus.

### Cliff and canyon walls

`wallField` filters the signed cliff and canyon mask along both grid axes with a normalized binomial kernel. A steep transition converts coverage to height, leaving broad shelves and channel floors at full relief. Edge samples extend to the limit of the kernel. For a generated canyon, `baseHeight` varies the face width, ledge width and small-scale roughness around the same channel. The base cache includes the smoothing setting for canyons. Manual heights and building pads still take precedence.

The chart uses centred differences for lighting and checks for actual contour crossings. `ground.js: exposedRock` interpolates the root mean square of adjacent grades before choosing how much stone to show. WebGL uses interpolated normals. Both software renderers cross two texture projections to avoid streaking on oblique faces. All paths use the same ground triangles for sight, impacts and movement.

### Large maps

[Cartography](../../ridgeline/src/cartography.js) keeps a 960 px overview. At 512 m and up, the editor and tactical map reuse that relief during motion, then resample the visible square when settled. A chart viewport supplies the same transform for overlays and input. `World` sizes its spatial index to the map, labels connected regions by horizontal spans and allocates A* working arrays on demand.

[Ground](../../ridgeline/src/ground.js) splits large generated surfaces into 128 m tiles with shared edge heights and normals. Both raster paths cull tiles. Rock uses the existing boulder photograph projected up steep faces. On large maps, `pixels.ts` in WebAssembly and `software.js` in the JavaScript fallback filter the fixed 1024² lighting and trail mask while keeping the surface grain at its original world scale. Terrain size and the arid appearance of Siesta are independent.

## Grounding

`cleanMap` derives the playable terrain from the base, paint, manual heights and current props. Foundations level walkable interiors and their door approaches. Touching pads share a terrace.

[Grounding](../../ridgeline/src/grounding.js) samples the actual terrain triangles for asset placement and projectile sweeps. [Vehicle grounding](../../ridgeline/src/vehicle-ground.js) aligns the chassis and individual wheels. [Wall grounding](../../ridgeline/src/wall-ground.js) supplies the height of each span for scenery and vaults. These calculations also run when a mission is opened in Commander. The version 1 format and the original terrain paint are preserved.

## File and game boundary

The [Commander reference](GHOST_COMMANDER_REFERENCE.md) defines both schemas, limits and call sites. Use `editableMap` for working copies, `editorJSON` for comparisons and backups, and the `editorFields` replacer for storage. Commander’s WeakMap keeps unrecognized keys on their owning records, including the version 2 landform, across edits, reordering and undo. A version 1 author field called `landform` blocks upgrade with a warning. Deleting a record removes its attached data. Stamp creates a fresh object. Duplicate copies its fields.

`readMission` rejects duplicate keys, unsafe numeric conversions, unsupported object kinds and unknown versions. Normalization of supplied names or coordinates requires confirmation. Studio checks the shared draft before writing, rechecks a named mission on overwrite and protects incompatible library entries. Both editors call [editor-state.js](../../ridgeline/src/editor-state.js) `exportMission` to write indented UTF-8 JSON, falling back to compact JSON to fit 512 KiB. An oversized working backup may require external reduction before Commander can import it.

`Playtest` checks routes, passes the draft to the regular briefing and calls `GhostCommander.start()`. The game validates and extracts runtime fields again. `leave()` returns to Studio. Saved missions are also available through Commander’s normal menu on the same origin. Cross-origin transfers use JSON. No special loader, executable mission data or Ghost Engine component is involved.
