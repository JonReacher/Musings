# Ghost Studio architecture

Ghost Studio is a standalone authoring page for Ghost Commander. The existing game already had an independent Studio launch mode, an overhead mission editor, a shared rescue format and a return path from playtest. Milestone 1 builds on those entry points. The release has no additional runtime dependencies or server.

## Build and launch

- Run `node build.mjs --studio` in `ridgeline/` to rebuild only `ghost-studio/index.html`. The normal `npm run build` writes both release pages. HTML is generated output. Commit it with the source changes.
- [ridgeline/build.mjs](../../ridgeline/build.mjs) bundles the existing `src/main.js` entry twice. For Studio only, the esbuild `studioEditor` plugin resolves that entry’s `./editor.js` import to [Studio’s Editor](../src/editor.js), appends [studio.css](../src/studio.css) and sets `data-studio`. Both builds use Commander’s Three.js install, embedded artwork, fonts, renderer kernels, sound and licenses. QA and the game keep the original editor.
- [GhostCommander](../../ridgeline/src/main.js) checks `data-studio` at startup. Studio opens the editor directly. Its `Editor` extends [the game editor](../../ridgeline/src/editor.js) and inherits action dispatch, input, placement, validation, library management and the briefing loop. This keeps changes to standalone controls out of gameplay.

## One document, two views

| Studio module | Responsibility |
| --- | --- |
| [editor.js](../src/editor.js) | Toolbar, filters, templates, inspector, shortcuts, file protections and view lifecycle. Both views use the inherited `begin`, `follow`, `finish` and `change` methods. |
| [editing.js](../src/editing.js) | Search normalization and duplication. Clones keep metadata. A patrol copy translates both endpoints in a single edit. |
| [perspective.js](../src/perspective.js) | Three.js camera, terrain intersection and object picking. A small `Software` subclass draws Commander’s landscape on demand with no live combat simulation. |
| [guides.js](../src/guides.js) | Projects markers, paths, bounds, selection and previews on a second canvas. The north-up overview uses `Chart.base` and estimates the view on a plane at the focus height. |
| [thumbnails.js](../src/thumbnails.js) | Replays Commander’s `populate` with a `Batch` and its inspection rasterizer. Previews share representative geometry with 3D picking. Pine and thicket reuse existing foliage artwork. |
| [files.js](../src/files.js) | Strict JSON and size checks, plus comparisons that protect stored records. |
| [examples/switchback.json](../examples/switchback.json) | Portable demonstration mission. The same file is bundled as an Open template. |

[MapEdits](../../ridgeline/src/editor-state.js) owns the document and history. Both views use metre coordinates, quarter turns and uniform scale, and share patrol and trail points. `Chart` provides the overhead map, contour cache and existing brush interaction. The camera pose, selected tool, object handles and thumbnails never enter a mission file.

`Perspective.rebuild()` uses `cleanMap`, `planInteriors` and `World` so a blocked draft remains visible for repair. `environment` and `cullEnvironment` supply the same batched scenery and visibility logic as Commander. An empty `World` with the same terrain provides ground-only `trace` queries for placement beneath scenery. Pick rays also test individual prop silhouettes or larger handles for thin props and foliage. The playtest uses Commander's precise gameplay collision.

The renderer updates on camera or document changes. Moving the pointer normally repaints only the guides. Orbit and pan use a lower pixel budget during the drag. Switching back to Map suspends one scene. Replacing the map or starting a playtest releases the cached scene. On return from playtest the editor restores the perspective pose.

## Grounding

`cleanMap` derives the playable terrain from the original paint and current props. [Foundations](../../ridgeline/src/foundations.js) levels walkable interiors and their door approaches. Touching pads share a terrace. Changing the footprint or removing a structure restores the original ground where the pad no longer applies.

[Grounding](../../ridgeline/src/grounding.js) samples the actual terrain triangles for asset placement and projectile sweeps. [Vehicle grounding](../../ridgeline/src/vehicle-ground.js) aligns the chassis and individual wheels. [Wall grounding](../../ridgeline/src/wall-ground.js) supplies the height of each span for scenery and vaults. These calculations also run when a mission is opened in Commander. The version 1 format and the original terrain paint are preserved.

## File and game boundary

The [Commander reference](GHOST_COMMANDER_REFERENCE.md) defines the version 1 schema, limits and call sites. Use `editableMap` for working copies, `editorJSON` for comparison and downloads, and the `editorFields` replacer for storage. Commander's WeakMap keeps unrecognized keys on their owning records across edits, reordering and undo. Deleting a record removes its attached data. Stamp creates a fresh object. Duplicate copies its fields.

`readMission` rejects duplicate keys, unsafe numeric conversions, unsupported object kinds and unknown versions. Normalization of supplied names or coordinates requires confirmation. Studio checks the shared draft before writing, rechecks a named mission on overwrite and protects incompatible library entries. Exports use indented UTF-8 JSON or compact JSON to fit 512 KiB. An oversized working backup may require external reduction before Commander can import it.

`Playtest` checks routes, passes the draft to the regular briefing and calls `GhostCommander.start()`. The game validates and extracts runtime fields again. `leave()` returns to Studio. Saved missions are also available through Commander’s normal menu on the same origin. Cross-origin transfers use JSON. No special loader, executable mission data or Ghost Engine component is involved.
