# Ghost Studio — Milestone 2 session prompt

Work in the JonReacher/Musings repository. Build **Milestone 2, assisted terrain generation**, for Ghost Studio, the standalone browser-based, no-code level creator exclusively for Ghost Commander. Finish with a usable, tested, documented release and stop there.

## Read before investigating

1. Check the branch, working tree, recent commits and applicable repository instructions. Preserve other work.
2. Read `ghost-studio/docs/DEVELOPMENT_HANDOFF.md`, `ARCHITECTURE.md`, `GHOST_COMMANDER_REFERENCE.md` and `DEVELOPMENT_ROADMAP.md` in that directory. Read `ghost-studio/DEVELOPMENT_HANDOFF.md` for the user workflow. Verify assumptions at the specific call sites below. Reuse this research.
3. Run the documented baseline tests. Use agents for focused independent work. Develop in usable, tested commits. Include a matching standalone HTML build in each functional checkpoint so an interruption leaves a working editor.

## Starting point and constraints

Milestone 1 ships `ghost-studio/index.html` with a shared overhead editor, a 3D perspective editor, searchable previews for 27 Commander props, trails, required rescue markers, guards, patrols, transforms, history, protected local saves, JSON import/export, and full playtesting. Open → Switchback loads `ghost-studio/examples/switchback.json`. The starter and practice levels must remain playable.

Use the existing dependency set and shared modules. Keep Ghost Commander playable throughout. Make only isolated, backward-compatible runtime changes needed for new terrain. Keep the page self-contained. No Ghost Engine, new models, textures, characters, weapons, paid services, AI services, general engine redesign or universal map format. Preserve unknown AI-authored JSON on every surviving record. Warn before a lossy conversion. Never execute text from a level or authorize an imported Scenario.

## Required result

- Let authors configure playable map dimensions within explicit, tested bounds. Show sizes in metres. Keep the existing 160 × 160 m default. Prevent silent clipping or deletion of markers, paths, props or metadata during resizing. Describe any supported dimension restrictions.
- Provide a clear color legend and overhead geographical feature painting for **flat terrain, rolling hills, steep hills, cliffs or escarpments, valleys and depressions**. Support brush size, replacing and clearing features, and reviewing the generated surface in both views.
- Produce deterministic procedural relief from authored features and controls. A level must reopen and play with the same heights. Include basic manual terrain editing and undo/redo, with one history entry per stroke. Preserve placed objects and recalculate ground placement, contours, route checks and camera picking.
- Keep rendered terrain, walking height, projectile and sight collision, navigation extents, editor boundaries, object placement and mission loading consistent. Verify the result in the actual game. A heightfield can encode a steep face. Avoid unsupported overhangs or claims about new traversal rules.

## Existing implementation to extend

- `ridgeline/build.mjs` substitutes `ghost-studio/src/editor.js` for the main editor import in the Studio bundle. The standalone class extends `ridgeline/src/editor.js`. Keep the controls Studio-specific where possible. Inspect `ghost-studio/src/{perspective,guides,files,editing}.js` and `src/studio.css` under Studio. Guard new fields in import, autosave, backup and export. Update `Perspective.rebuild`, camera bounds, the overview and the numeric inspector when dimensions change.
- `ridgeline/src/world.js` defines `BOUND=80`, `alpine`, `height`, `heightRows`, `paintedTerrain`, `gridHeight`, `cleanMap`, `World`, `Navigation` and `checkMission`. Coordinates are metres, north is −Z. The scenery seed currently leaves alpine height unchanged.
- Version 1 already supports optional `terrainPaint`, exactly 81 × 81 characters, one 2 m vertex per cell, starting northwest with X increasing first. Codes `. h r v` mean original, hill, ridge and valley. The offsets +4, +7 and −5 m blend over 12 m on top of the original alpine surface. This is existing functionality. Preserve its exact results, including terrain-free maps, and retain its non-enumerable derived terrain getter.
- `ridgeline/src/editor-state.js` owns `terrainBrush`, `MapEdits`, `editableMap`, `editorJSON` and `editorFields`. Custom keys named `terrain`, `plan`, `intel` and others already round-trip via a WeakMap. Choose a validated, explicitly versioned opt-in extension that cannot silently claim an author field. Preserve old export compatibility for old maps. Avoid silent fallback to alpine on an incompatible reader. Store compact inputs where deterministic regeneration is sufficient.
- Audit fixed dimensions in `editor-state.js` (`cursorAt`, `gridName`), `editor.js` (`pixel`, map zoom and brush overlay), `cartography.js` (`Chart`, `contours`), `ground.js` (`groundMask`, `makeTerrain`), `landscape.js`, `visibility.js`, `world.js` (8 m spatial cells, 88 × 88 total) and `network.js`. The current editor clamps centres to ±79 m. Trails can extend to ±96 m. The alpine texture span is 196 m. Dimensions affect the grid, culling, distant skirt, placement and network validation.
- Keep the same triangle diagonal as `gridHeight` and `collision.js: groundHit`. Studio casts against a ground-only `World`. Check vertex and sub-cell heights. Existing slopes alone do not block navigation. Preserve `siesta.js` and its trusted 672 m `Scenario` separately. Its `prepareTerrain` is a reference for sampling.
- Extend all terrain identity and invalidation keys, including `Editor.refresh`, `Perspective.rebuild` and `View.load`. Keep brush previews lightweight and rebuild expensive scenery on commit. Check the 512 KiB file limit, browser quotas and separate co-op manifest allowance of 12 chunks of 5,500 characters for runtime data.

Start with data validation, deterministic samples and old-map fixtures. Next prove one generated surface through editor → JSON → Commander → movement and collision. Then complete the dimension controls, feature set, manual tools and UI. Prefer existing grid math. [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) and [THREE.Terrain](https://github.com/IceCreamYou/THREE.Terrain) are optional MIT references discussed in the Commander reference. Justify any new dependency before adoption.

## Acceptance and delivery

- Demonstrate at least two supported map sizes, every feature, mixed strokes, erasure, manual correction, undo/redo and edge edits. Verify failed resizes are atomic. Confirm repeated generation, saving, closing, reopening, editing and re-exporting preserve terrain and nested author metadata.
- Add automated tests for old painted and unpainted maps, input bounds, malformed terrain, dimensions, determinism, mesh/collision agreement on both triangle halves, and valid spawn and route checks. Run the existing Commander and Studio tests in the handoff plus the new coverage.
- In Chromium build a new mission, inspect it overhead and in 3D, export and import into Commander with clean storage, deploy and complete a rescue. Check props and terrain collision, existing First Light, Switchback and Siesta, and measure performance on a dense map. Verify co-op transfer or clearly document any remaining transport limits. Report any unperformed test and why.
- Save an example and update the user guide, architecture, reference, handoff and roadmap. Replace this file with a self-contained **Milestone 3** prompt reflecting the delivered code. Commit the working source, tests and generated release, integrate into main, and verify publication. Report launch instructions, changes, evidence and limits.

Stop after Milestone 2. Defer biome generation, population or scattering, infrastructure expansion, erosion, real-world imports, new roads, parametric buildings, lighting, fog, weather, mission scripting, new mission types, new navigation or physics systems and performance dashboards.
