# Ghost Studio architecture

Ghost Studio is a standalone authoring page for Ghost Commander. It shares the game’s editor, mission validation, terrain sampler and playtest. The release has no additional runtime dependencies or server.

## Level CLI

[Level CLI](../level.mjs) is a Node entry point. [Recipe resolution](../headless/recipe.mjs) turns spatial references into metres, validates inputs and expands Commander's templates. [Production](../headless/produce.mjs) coordinates independent group seeds, ordered grading passes, immutable editor drafts and conflict checks. Reversible `gs` item ownership and `studioRecipe` metadata go through the existing extra-field mechanism. No prototype, script or evaluated expression belongs in the recipe.

The shared [site planner](../src/site-recipes.js) uses Studio planting, real footprints, placement and door reservations. [Terrain](../src/terrain.js) accepts a flat brush profile for graded roads and retains the original constant-height behavior without one. [Validation](../headless/validate.mjs) and [controlled walks](../headless/walk.mjs) use the actual engine. [Playwright](../headless/browser.py) injects camera controls in the QA fixture only.

The Commander build validates JSON in `ridgeline/missions/` and embeds runtime fields as a separate roster. [Selection](../../ridgeline/src/roster.js) shares the mapping between the briefing and online host. Studio builds have an empty roster. Existing local saves remain independent of the built-in array.

## Build and launch

- Run `node build.mjs --studio` in `ridgeline/` to rebuild only `ghost-studio/index.html`. The normal `npm run build` writes both release pages. HTML is generated output. Commit it with the source changes.
- [ridgeline/build.mjs](../../ridgeline/build.mjs) bundles the existing `src/main.js` entry twice. For Studio only, the esbuild `studioEditor` plugin resolves that entry’s `./editor.js` import to [Studio’s Editor](../src/editor.js), appends [studio.css](../src/studio.css) and sets `data-studio`. Both builds use Commander’s Three.js install, embedded artwork, fonts, renderer kernels, sound and licenses. QA and the game keep the original editor.
- [GhostCommander](../../ridgeline/src/main.js) checks `data-studio` at startup. Studio opens the editor directly. Its `Editor` extends [the game editor](../../ridgeline/src/editor.js) and inherits action dispatch, input, placement, validation, library management and the briefing loop. This keeps changes to standalone controls out of gameplay.

## Mission preview and deployment

`MissionPanel` opens a temporary `editableMap` and calls `configureMission`. The panel checks a changed objective once and reuses that route result during lighting edits. Moving a case, changing its scale or rotating it rederives the search point on the next validated copy. The map and 3D guides reserve the active search areas. Preview builds no undo entries. Apply commits through `MapEdits.change`, including on incomplete but repairable drafts. Cancel and Esc restore the original view.

`ridgeline/src/environment.js` validates the six portable controls and selects the authored deployment time. Returning from squad setup retains the player's choice. `landscape.js` chooses the backdrop and builds the existing fixtures. `Perspective` and `View` invalidate geometry and lighting when the map, objective, sky, horizon, fixtures or time change. Exposure and visibility use the current scene depth in `atmosphere.js`, `pixels.ts` and the GL resolve pass. No fog volume enters collision or AI.

`world.js: cleanMap` derives case IDs and search points from ordinary desks. Only validated fields reach `sim.js: Mission`, which uses Commander's original search, release, escort and extraction code. The original village remains a trusted scenario. Editable intel missions retain their own terrain, ambience and map labels. See the [file contract](GHOST_COMMANDER_REFERENCE.md) before adding runtime fields.

## Multiple operations on one map

- [OperationPanel](../src/operation-panel.js) holds an [OperationDraft](../src/operation-draft.js) with its own history for the plans and index. [Controls](../src/operation-controls.js) edit the active record. [Guides](../src/operation-guides.js) use the same area, patrol and goal keys as validation. Both map views support placement and seeded previews. Apply passes one candidate to the main history. Terrain and painting tools protect the underlying map and check the additional markers.
- [Operation format](../../ridgeline/src/operation-format.js) checks structure before any site work. [Operation layout](../../ridgeline/src/operation-layout.js) checks the classic world with all vehicles present. Separate seeded sequences choose an area and up to 20 candidate points inside it, falling back to a checked centre. Disabling an objective vehicle is always possible on foot. `deploymentWorld` returns a playable copy with the chosen posts, equipment, vehicles and weather. Keep the source for another roll.
- [Mission](../../ridgeline/src/sim.js) retains the existing teams, guard AI, orders, equipment and tick rate. [Operations](../../ridgeline/src/operation.js) activate tasks, finite arrivals and stage changes on the authoritative simulation. [Checkpoint](../../ridgeline/src/checkpoint.js) keeps one solo stage in memory and restores links among soldiers, squads and shots. It excludes terrain, mesh caches and the editor document.
- [Briefing](../../ridgeline/src/operation-picker.js), [field map](../../ridgeline/src/mapui.js), [HUD](../../ridgeline/src/hud.js) and [lobby](../../ridgeline/src/network.js) share each deployment’s plan and goal labels. The host offers a checked file and selection. A guest resolves the layout locally and receives bounded progress and unit snapshots. Unavailable units occupy fixed slots and appear only on arrival. Live fog changes reuse the existing scene in software and WebGL.
- [Iron Junction](../examples/iron-junction.json) contains the five operations, one classic rescue and one layout. See the [version 5 contract](GHOST_COMMANDER_REFERENCE.md#version-5-operations) and [player guide](../DEVELOPMENT_HANDOFF.md#play-five-operations-in-iron-junction).

## Environment packs and reusable geometry

- [Pack controls](../src/pack-controls.js) reuse the Mission preview and its edit lock. [Packs](../src/packs.js) suggests sky, visibility, backdrop, road surface and skyline for a region. Terrain, placements, time, exposure, fire policy, sound and detail stay independent. Switching packs changes no placements. Apply records one history entry. The map is rebuilt when its road style changes.
- [Theater](../../ridgeline/src/theater.js) is the shared version 4 catalogue and settings validator. The standalone palette includes the old 27 props and 38 additional kinds. Selecting a walk-in European building changes its condition by replacing only the kind on the working record. Its foundation, rotation, scale and metadata survive. [Pack controls](../src/pack-controls.js), [population](../src/population.js), stamps, brushes and the inspector all edit through the existing state.
- [Scenery](../../ridgeline/src/scenery.js) reuses Commander's tile batches, atlas and close trim batches. A private random stream per new prop or High finish preserves the placement order of older rocks and foliage. [European plans](../../ridgeline/src/europe-plan.js) generate physical wall segments, openings and furnishing positions. The same plan feeds rendering, navigation, projectiles, editor door guides and the tactical floor overlay. Tracer batches omit decorative trim and passable vegetation. Art-only foliage and sky elements add no enemy sight rules.
- [Earthworks](../../ridgeline/src/earthworks.js) applies bounded offsets on the existing two-metre triangle grid before foundations. Overlapping holes use the deepest cut, overlapping banks the highest fill. The manual grader samples the undisturbed surface. [Paving](../../ridgeline/src/paving.js) bakes centreline distances. [Field surfaces](../../ridgeline/src/field-surface.js) and the JS, Wasm and GL paths resolve the curbs after filtering. A [regional rim](../../ridgeline/src/horizon.js) sits outside the playable field.
- [Fire](../../ridgeline/src/fire.js) attaches to a scene at deployment. The visual clock drives moving sprites, smoke, embers and three light channels with static occlusion. [Window fire](../../ridgeline/src/fire-windows.js) shares sash positions with European room plans. [Embers](../../ridgeline/src/embers.js) project each fragment’s velocity onto the lens. Signed trails reuse the existing 12-float particle record and single WebGL draw.
- [Studio perspective](../src/perspective.js) starts paused at 1.75 seconds. During playback, `SceneryRenderer.foreground` caches the opaque scene in the game’s existing buffers. `relight` restores colour and depth on each tick, then draws firelight, smoke and hot fragments. Changes to the camera or scenery refresh that cache. Map, suspend and dispose stop the animation. The clock and the player’s wind stay outside history and JSON.
- Electrical blackout and the fire switch are independent. [Ambient effects](../../ridgeline/src/ambience.js) reuse the existing mix bus. Filtered wind and a distance-weighted fire loop share a maximum of two additional source nodes, including on a street with multiple fires. Regional scenery needs no external download.

## One document, two views

| Studio module | Responsibility |
| --- | --- |
| [editor.js](../src/editor.js) | Toolbar, filters, templates, inspector, shortcuts, file protections and view lifecycle. Both views use the inherited `begin`, `follow`, `finish` and `change` methods. |
| [mission-panel.js](../src/mission-panel.js) | Reversible objective, order and environment preview. Marker list, patrol endpoints, route reports and repair links. |
| [editing.js](../src/editing.js) | Groups and search terms for 65 props and the trail tool. Clones keep metadata. A patrol copy translates both endpoints in a single edit. |
| [asset-controls.js](../src/asset-controls.js), [asset-brush.js](../src/asset-brush.js) | Per-asset Place, Paint and Erase, ground-projected guides, centres swept by a stroke, and the personal asset warning. |
| [population-panel.js](../src/population-panel.js), [population.js](../src/population.js) | Biomes, region selection, deterministic scattering, route validation, Apply, Cancel and batch cleanup. |
| [sites.js](../src/sites.js), [site-guides.js](../src/site-guides.js) | Shared spatial index, graded surface, slope and doorway checks, aligned spans and inspector feedback in both views. |
| [terrain-panel.js](../src/terrain-panel.js) | Studio-only tool registration, terrain dialog, live base preview, colour legend and radius and step controls. |
| [terrain.js](../src/terrain.js) | Version upgrade, bounds checks, lossless resize and swept manual grading. |
| [perspective.js](../src/perspective.js) | Three.js camera, terrain intersection and object picking. A small `Software` subclass draws Commander’s landscape on demand with no live combat simulation. |
| [guides.js](../src/guides.js) | Projects markers, paths, bounds, selection and previews on a second canvas. The north-up overview uses `Chart.base` and estimates the view on a plane at the focus height. |
| [thumbnails.js](../src/thumbnails.js) | Replays Commander’s `populate` with a `Batch` and its inspection rasterizer. Previews share representative geometry with 3D picking. Pine and thicket reuse existing foliage artwork. |
| [files.js](../src/files.js) | Strict JSON and size checks, plus comparisons that protect stored records. |
| [Pine Hollow](../examples/pine-hollow.json), [Rimrock Pass](../examples/rimrock-pass.json), [Switchback](../examples/switchback.json), [Hillside Check](../examples/hillside-check.json) | Portable Open templates for a populated forest, generated canyon, legacy paint and automatic grounding. |

[MapEdits](../../ridgeline/src/editor-state.js) owns the document and history. Both views use metre coordinates, quarter turns and uniform scale, and share patrol and trail points. `Chart` provides the overhead map, contour cache and existing brush interaction. The camera pose, selected tool, object handles and thumbnails never enter a mission file.

`Perspective.rebuild()` uses `cleanMap`, `planInteriors` and `World` so a blocked draft remains visible for repair. `environment` and `cullEnvironment` supply the same batched scenery and visibility logic as Commander. An empty `World` with the same terrain provides ground-only `trace` queries for placement beneath scenery. Pick rays also test individual prop silhouettes or larger handles for thin props and foliage. The playtest uses Commander's precise gameplay collision.

`Perspective.framePoint` defers a marker sight check until the pick meshes exist. `frameFire` has a separate list of local sites because Commander sorts particle sources by depth every frame. The camera visits windows first, looks from inside a room toward an indoor source and cycles in author order within each group. `seekView` checks a short list of angles using the same terrain traces and pick geometry. It runs only on an explicit framing request. A manual pan releases the raised point of interest.

The renderer updates on camera or document changes. Moving the pointer normally repaints only the guides. Orbit and pan use a lower pixel budget during the drag. Switching back to Map suspends one scene. Replacing the map or starting a playtest releases the cached scene. On return from playtest the editor restores the perspective pose.

## Shared asset quality

[`asset-quality.js`](../../ridgeline/src/asset-quality.js) normalizes the `ridgeline.options.assetQuality` value to `high` or `basic`. Invalid or missing values use High. The URL parameter `?assets=basic` or `?assets=high` overrides the value for a visit. Each player and editor owns its display settings.

The two pages can be open at the same time. Saving asset quality preserves the latest options from the other tab. Saving controls or rendering preferences preserves the last explicit asset choice. A change in another tab takes effect on reload, so a live match keeps its current visuals. **Reset settings** restores High.

Versions 4 and 5 store `theater.detail` as **Pack decoration** in the mission. It selects regional population density and architectural trim. Keep that value independent of `assetQuality` for all previews, imports and co-op sessions.

**Cinder Lane** uses the same seeded stone pavement, wind, active sills and ember paths in both tiers. The paving cache distinguishes European setts from other broken roads and keys each finish by asset quality. High skips its glass overlay on burning windows and uses the street kit’s existing front rain pipe for decorated homes. In Studio, a quality switch preserves the fire clock, playback state and tour position. [The fire preview test](../test-embers.py) exercises both settings at the first and last stops.

The library, inspector, perspective and playtest pass the level into the common scenery builders. [`thumbnails.js`](../src/thumbnails.js) keeps separate preview and picking geometry for each level. The 3D environment key includes asset quality even when the draft, terrain and current population preview are unchanged. Changing quality rebuilds the view and queues thumbnails through the existing preview loop. It leaves `MapEdits`, export, brush seeds, grouping, validation, collision and co-op packets untouched.

For a new prop, keep the Basic shape and all calls to `solid()` and the mission RNG in the shared builder. Gate decorative work on `batch.high`. Use `fine()` for medium-distance trim and `detail()` for nearby fittings. Keep localized decoration deterministic. See [the High modules](../../ridgeline/src/high/) and [the placement invariants](../../ridgeline/tests/asset-quality.test.js).

## Population and individual asset brushes

1. `sitePlan(map)` caches only the latest immutable document's derived terrain, room plans and 10 m spatial cells. Build from a clean copy so room ordinals, variant doors and blended foundations match play. Index real footprints, reserved space and door approaches. During a stroke or preview, a second grid tracks additions. The next document gets a fresh plan.
2. `plantingSites` checks spacing, field edges, scaled footprints, routes used by patrols, trails, doors and markers. Scatter also checks the steepest overlapping 2 m triangle and can protect every cell touched by manual grades. The brush allows deliberate planting on a grade. Both tools leave manual grades alone. Commander derives terrain changes from walkable structures, craters and firing steps.
3. `PopulationPanel` owns the uncommitted selection and settings. `populationSteps` samples a circle or field using a private `rng`, appends ordinary props in sampling order and checks the resulting mission. It yields every 512 attempts so the panel can process Cancel or changed settings. `previewPopulation` runs the same iterator synchronously for scripted authoring. Attempts depend on the target and usable area. Sparse or steep regions can yield fewer plants. The map draws proposed centres and `Perspective` displays the full proposed scene. Input invalidates Apply immediately. Requests above 5,000 or above 100 for the walk-in block wait for **Generate preview**. Cancel discards the proposal. Apply goes through one `MapEdits.change`.
4. `assetStroke` samples paint dabs at distance intervals, keeping the preview and click identical. Erase sweeps every segment against matching centres, deduplicates indices and filters the working copy. Paint rechecks routes before changing a valid mission. A blocked draft stays editable. Both views commit once on release. No generated point enters autosave during a drag.
5. `inspectSite` shows footprint and approach issues during hand placement. `extendSpan` rejects obstructed or off-map additions to a wall, Adobe wall, fence or roadblock. Manual placement remains available for intentional overlaps. `checkMission` is authoritative for deployment.

Asset counts exclude gameplay markers and trails. `ridgeline.studioAssetWarning` stores a browser preference, initially 640 and disabled at zero. Large documents cost memory during history, validation and rendering. Keep previews and indices out of the file. The [Commander reference](GHOST_COMMANDER_REFERENCE.md) explains removable batches and compatibility with previous readers.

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

## Dense scenes

- [Performance review](../src/performance-panel.js) runs an optional [model and area scan](../src/performance.js) on demand. It counts only placeable scenery. The 54 m squares overlap at a 27 m interval, with extra samples at the boundary. Counts in different squares can include the same placement. Exact duplicates ignore extra author fields and require manual review. The 3D readout requires the same draft and a completed redraw.
- [Static scenery](../../ridgeline/src/static-surfaces.js) writes typed pages for positions, normals, colours, grain and indices. [Landscape](../../ridgeline/src/landscape.js) releases staging data by tile. Rooms retain independent draw and occlusion bounds.
- [Visibility](../../ridgeline/src/visibility.js) groups large immutable sets under 108 m bounds. Cull a whole area only if its union fails the same view test as the leaves. Preserve the stable ordering of visible meshes and the complete card order. The [sun atlas](../../ridgeline/src/sun.js) restores all indices for the full bake. Camera draws only upload the current prefix.
- [Software](../../ridgeline/src/software.js) and [the worker](../../ridgeline/src/background.js) divide cached scenery by projected bounds. The main thread owns near clipping. They can reuse the same transferred packet for a separate lighting pass after actors and hands are composited. If the second reply fails, only its unfinished rows are lit locally. Reject obsolete replies after resize or restart.
- The [Wasm kernels](../../ridgeline/src/pixels.ts) retain a scalar build alongside SIMD. [Night](../../ridgeline/src/night.js) reuses horizontal wall intervals at each receiver height. [Fire art](../../ridgeline/src/fire-art.js) bounds the occupied area of the shared sprite atlas. See [performance checks](PERFORMANCE.md) before changing these paths.

## File and game boundary

The [Commander reference](GHOST_COMMANDER_REFERENCE.md) defines the schemas, limits and call sites. Use `editableMap` for working copies, `editorJSON` for comparisons and backups, and the `editorFields` replacer for storage. Commander’s WeakMap keeps unrecognized keys on their owning records, including landform, environment, theater and nested operations, across edits, reordering and undo. A version 1 author field called `landform` blocks upgrade with a warning. Deleting a record removes its attached data. Stamp creates a fresh object. Duplicate copies its fields.

`readMission` rejects duplicate keys, unsafe numeric conversions, unsupported object kinds and unknown versions. Normalization of supplied names or coordinates requires confirmation. Studio checks the shared draft before writing, rechecks a named mission on overwrite and protects incompatible library entries. Both editors call [editor-state.js](../../ridgeline/src/editor-state.js) `exportMission` to write indented UTF-8 JSON, switching to complete compact JSON when indentation would exceed 512 KiB. A user-selected file over 512 KiB needs confirmation before reading. Storage quota failures leave the working draft available for download.

The shared editor and `world.js` accept any scenery count so both pages can open and play dense maps. `network.js` checks the guest's scenery capability before sending more than 640 items. Co-op retains its existing packet budgets. Studio-specific UI, generation and author annotations stay out of the game runtime.

`Playtest` checks routes, passes the draft to the regular briefing and calls `GhostCommander.start()`. The game validates and extracts runtime fields again. `leave()` returns to Studio. Saved missions are also available through Commander’s normal menu on the same origin. Cross-origin transfers use JSON. No special loader, executable mission data or Ghost Engine component is involved.
