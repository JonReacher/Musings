# Ghost Studio roadmap

## Milestone 1 — Standalone editor foundation · Complete

- Reused Commander’s map editor, mission rules, assets, history, storage, import and playtest.
- Added a 3D editing view, searchable previews for all 27 environmental props, exact transforms, duplication and marker jumps. Retained the existing overhead paint tools and trails.
- Verified portable JSON, preservation of extra author fields, gameplay and collision. [Switchback](../examples/switchback.json) is the reference demo. See the [handoff](DEVELOPMENT_HANDOFF.md) for evidence.

## Milestone 2 — Assisted terrain generation · Complete

- Studio now offers ten square sizes from 128 m through 2 km. The default remains 160 m. Resizing checks existing content and preserves world positions.
- The original Alpine, flat, rolling, highland and canyon bases have deterministic controls. Added cliff, canyon and basin features, adjustable wall smoothing, site flattening, local smoothing, raising, lowering and reversible erasure.
- Version 2 terrain travels with the rescue mission. Both views and Commander use the same generated surface. Existing version 1 heights and files are preserved. [Rimrock Pass](../examples/rimrock-pass.json) demonstrates the 2 km workflow.

## Milestone 3 — Environmental population · Complete

- Six searchable groups, doorway and slope guides, overlap checks and aligned extensions for existing walls, fences and roadblocks.
- Five seeded vegetation and ground cover presets with area, density or count, spacing, slope and grade protection. Preview in Map or 3D, cancel, apply in one step or remove the unchanged members of a batch.
- Paint and erase one selected asset type at a time in either view. Set a personal warning in place of a scenery count limit. Matching Commander builds can import large local files with confirmation.
- [Pine Hollow](../examples/pine-hollow.json) demonstrates a rescue through a forest camp. The [quick start](../DEVELOPMENT_HANDOFF.md) covers the controls, sharing and storage considerations.

## Milestone 4 — Environment and mission configuration · Complete

- Solo and team release, three intel cases, initial fire orders, marker and patrol navigation, live route checks and repair links.
- Default time of day, automatic night fixtures, exposure, visibility in metres and independent sky and horizon. Preview, apply, reset and undo. Version 3 preserves both previous terrain formats and the co-op host override.
- Play [Lantern Pass](../examples/lantern-pass.json) for a night rescue and [Relay Station](../examples/relay-station.json) for team searches and extraction.

## Milestone 5 — Expanded biomes and environmental library · Complete

- [Belfry Crossing](../examples/belfry-crossing.json) uses a single daylight layout with a burning night state. All five building families support three damage states. The library has 64 scenery types, including the original 27.
- Packs, 15 population recipes, reversible craters and firing steps, road surfaces, regional ambience, fire and distant scenery work with the existing editor. [Ten editable regional examples](../DEVELOPMENT_HANDOFF.md) cover town, rural, forest, alpine, winter, desert, industrial, tropical and coastal play.
- [Cinder Lane](../examples/cinder-lane.json) adds an eastbound rescue with burning shop windows and a wreck. The reference pass also covers worn stone roads, wind-driven embers, flickering smoke and a pausable Studio preview.

## Milestone 6 — High-density performance · Complete

- [Four fixed routes](PERFORMANCE.md) cover dense forest, town, burning night and large two-squad combat. Measured work informed changes to scenery construction, lighting, terrain sampling, visibility, sight and navigation.
- **Performance** in Studio compares local cost, locates duplicates and reads frame counters. Ordinary export preserves the map and all detail. The matching Commander uses the optimized paths automatically.

## Milestone 7 — Dynamic missions · Complete

- [Iron Junction](../examples/iron-junction.json) shares one street plan across five operations and a classic rescue. Six templates, constrained spawn regions, reproducible seeds, conditional stages, paced arrivals and shared objectives are available on other playable maps.
- [Authoring and play](../DEVELOPMENT_HANDOFF.md) cover editing, both previews, loadouts, the solo retry point, host selection and returning to Classic. See the [handoff](DEVELOPMENT_HANDOFF.md) and [maintenance prompt](NEXT_SESSION_PROMPT.md) for verification and follow-up.

## Milestone 8 — AI-assisted level production · Implemented

- [Level CLI](../AGENTS.md) provides seeded recipes, relative references, shared Studio terrain and scatter, graded connections, fourteen configurable [site recipes](sites.md), classic missions and version 5 operations.
- [Batch and incremental authoring](production.md) tracks generated groups, detects hand edits, handles manual imports and protects existing outputs. Requested releases get an independent Commander picker entry.
- [Validation](validation.md) covers authoring, geometry, routes, solo and co-op starts, cost budgets and a targeted marker repair. Controlled walks and [real Chromium checks](browser.md) separately exercise the simulation, editor and renderer.
- [Acceptance missions](../examples/production/README.md) include recipes, editable exports, captured views, timings and limitations. Their layouts remain examples. Future performance comparisons should include a target-device pass and combat under representative network conditions.

## Terrain and biome tools · Implemented

- [Terrain and painting](../DEVELOPMENT_HANDOFF.md#shape-a-valley-and-fill-it-with-life) add Foothills, Mountain valley, a shaded preview, gentle slope highlighting and a level brush with a blended edge.
- **Features** previews trees, shrubs, rocks, grass, camps, villages, towns, ponds, lakes and creeks. The habitat and grass overlays reflect local conditions in all ten biomes.
- [Larkspur Pass](../examples/larkspur-pass/README.md) includes a complete rescue and a second copy with lighter undergrowth. [Performance checks](PERFORMANCE.md#terrain-vegetation-and-water) cover the six established routes and the new lakeshore by day and night.
