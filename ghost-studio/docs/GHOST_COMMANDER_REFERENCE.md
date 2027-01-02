# Ghost Commander reference

Source paths refer to [`ridgeline/src/`](../../ridgeline/src/). The standalone build substitutes [`ghost-studio/src/editor.js`](../src/editor.js), a subclass of Commander’s editor. See [Architecture](ARCHITECTURE.md) for Studio controls and rendering.

## From draft to playable mission

- `main.js` starts `GhostCommander`. The `data-studio` page opens the editor directly. Commander exposes **Mission editor** from its menu. `GhostCommander.reloadMaps()` prepends the built-in **First Light** to the validated local library. `menu.js` supplies `briefing()`, `mapOptions()` and `drawBrief()`.
- `editor.js` owns the shared `Editor` palette, inspector, input and file actions. `controls.js` forwards keys and gamepad input. `cartography.js` draws the 960 px overhead `Chart`. `Chart.fromEvent()` uses the transformed canvas rectangle for picking. The editor supports 1–3× zoom on small maps, right or middle drag to pan, 1 m snapping, arrow nudges, rotation and resizing. Fields of 512 m or more get a resampled viewport with a zoom ceiling of 3 × side / 160, reaching 37.5× on the 2 km field. The 8 × 8 grid scales with the bound. In play use Z or RT to cycle tactical zoom, up to 24× on the largest maps.
- `editor-state.js` implements `hit`, `place`, `move`, `remove`, `addTrail` and `insertBend`. Required markers move in place. `MapEdits.change()` validates a working copy and records up to 50 undo steps. A drag or brush stroke commits once. `mapStatus()` reports route errors with a point when available. Finish pending trails and patrols before saving, exporting or testing.
- `ui.js` uses origin-local browser storage. `ridgeline.editorDraft` holds one working map and `ridgeline.maps` holds the saved array. Another tab can change these keys. Across origins, export JSON and use **Mission editor → Import → Save → Back → Solo mission** in Commander. Reload an already-open Commander tab to refresh the library.
- Playtest passes the draft to the normal briefing. `GhostCommander.start()` calls `deploymentWorld()`, gives its validated world and map to `Mission` and loads `View`. The editor calls `checkMission()` for the same validation without retaining the world. `leave()` returns to the editor. The simulation runs at 30 Hz independently of drawing.

## AI & Forces

The optional [force layer](AI_FORCES.md) is independent of the objective. Pass `{forceDebug:true}` to `Mission` for an in-memory trace. `forces/deployment.js` owns the admission queue and per-group ledgers. `forces/garrison.js` schedules local defenders. `forces/territorial.js` supplies opening positions, rear gates and ordered approaches to the existing section planner. Independent `forces/strength.js` totals keep field reserves separate from concealed budgets. Dedicated posts use the guard and patrol loop, while mobilized soldiers occupy fixed sections in `inferno/front.js`. Only the authoritative simulation advances the queues. The versioned capability is required for both clients on a force map. No actor is created for each undeployed reserve.

For [graphical and headless editing](STUDIO_PARITY.md), use `editorJSON` to retain recipe ownership and custom fields. UI and CLI revisions run through the same editor reader. `MapEdits` reconciles attached cues by identity after scenery changes. On explicit-force maps both clients derive wave cue transitions from actual infantry slots. Inactive slots never trigger a wave. The cue system cannot request an admission or raise an alarm.

## Portable JSON contract

[`world.js`](../../ridgeline/src/world.js) defines `emptyMap()`, `defaultMap()`, `cleanMap()` and `checkMission()`. Both editors export complete maps. `editor-state.js: fileWarning` is 512 KiB in UTF-8. Larger local files prompt before reading and use compact JSON on export. Co-op has a separate allowance below.

| Field | Version 1 behavior |
| --- | --- |
| `version`, `items`, `roads` | Numeric `1` and two arrays are required. Scenery count is unrestricted. Guards and patrols together have 20 simulation slots. |
| `name`, `seed` | Name is trimmed to 32 characters, defaulting to `New operation`. Seed is coerced to unsigned 32 bits. Missing seed becomes 0. New maps use 443. |
| Item `{k,x,z,r,s}` | Known kind, coordinates in metres within ±79, integer quarter turns 0–3, uniform scale 0.5–2. Coordinates and scale round to hundredths. X increases east, Z south. Y comes from terrain. |
| Markers | Exactly one each of `alpha`, `bravo`, `prisoner`, `extract`. Optional `guard` and `patrol`. Each patrol requires `to: {x,z}` within ±79. |
| `roads` | Up to 46 polylines of two or more `{x,z}` points, 240 points total. Imported points may extend to ±96. `road` is a tool, never an item. |
| Optional gameplay fields | `teamRescue: true` requires a helper for the two-second release. `initialRoe: "return"` selects return fire on older builds. The current game starts both squads on Hold fire. |
| Optional terrain | `terrainPaint` encodes the existing brush mask described below. |

Use `editableMap()` for editing, `exportMission()` for portable files, `editorJSON()` for full backups and the `editorFields` replacer for storage. A WeakMap preserves extra fields on the map, landform, environment, theater, items, patrol destinations and trail points. Mutate the matching draft object to keep its metadata. Plain JSON serialization of a cleaned map omits these extras. Author fields such as `terrain`, `intel` and `plan` cannot supply executable terrain, objectives or collision. Unknown item kinds and versions fail validation.

### Project Inferno

The optional [`studioEffects` layer](../../ridgeline/PROJECT_INFERNO_PART3.md) works on versions 1–5. Its own version is 1. Each mission can hold up to 96 cues. Validate through [`cleanStudioEffects`](../../ridgeline/src/studio-cues.js). A cue's `item` references the scenery index before deployment filtering. Use `MapEdits` for moves and deletions so attached origins follow their props. [`CuePlayer`](../../ridgeline/src/cue-player.js) handles presentation and timing locally. Its transient state stays out of exports.

The optional [`battlefield` object](../../ridgeline/PROJECT_INFERNO_PART2.md) supports version 4, Story and version 5 staged missions with an explicit `forces` layer. It controls the classic territorial rule, barrages, incidents and pacing. A Story operation can retain its secondary city outcome. Ordinary stages retain their own goals. With `forces`, each formation supplies its own starting strength, wave schedule, gates and support budget. Check ground routes with `checkMission()` after applying a layout.

### Version 5 operations

[Iron Junction](../examples/iron-junction.json) is a complete editable example. Keep one version 4 layout and all classic markers. Add `operations` with 1–8 plans and `deployment` with integer `index` (0 for Classic, otherwise one-based) and `seed` (0–4294967295). Scenery still uses the separate map seed. See [the factories and choices](../../ridgeline/src/operation-plan.js), [schema](../../ridgeline/src/operation-format.js) and [placement rules](../../ridgeline/src/operation-layout.js). The factories are useful for generating ordinary JSON outside Studio.

| Part | Contents and limits |
| --- | --- |
| Operation | `name` (1–28 characters), optional one-line `brief` (up to 140), `template`, `level`, `limit` (0 or 60–3600 s). The template seeds the editor. Runtime behavior comes from the fields. |
| Conditions | `time` is `map`, `day`, `night` or `random`. `visibility` is −1 for the map value, 0 for normal haze or 25–500 m. `mist` is a second choice, disabled at −1. |
| Forces | `issue`, `opposition`, `vehicles`, `support` (0 off, 1 at deployment, otherwise a stage), `cap` (1–20 live), `interval` (2–90 s), `jitter` (0–60 s), `recovery` (0–90 s). Uniform slot counts preserve unit IDs. |
| Area | `{x,z,radius}` in metres, optional `other` with the same three fields. Centres use two decimals. Radius is 0–40 whole metres. Use areas for `alpha`, `bravo`, `exit`, `rally` and every patrol, post and task. |
| `posts` | 0–20 entries. `at`, `to` (null or a patrol endpoint), facing `r`, `stage` (0 or one-based), `trigger` (`start`, `alarm`, `bonus`), `delay` (0–180 s) and Boolean `coop` for extra two-player positions. |
| `stages` | 1–8 entries with `name`, `mode` (`all` or `any`), `when` (`always`, `alarm`, `quiet`, `bonus` or `missed`), `visibility` and 1–4 `goals`. Stage 1 always starts. −1 keeps current visibility. |
| Goal | `name`, `kind`, `at`, `seconds` (1–300), Boolean `optional` and `after` (0 immediately or one earlier goal number). Kinds are `hold`, `secure`, `defend`, `search`, `disable`, `survive` and `extract`. Extraction uses `exit`. Survival can be completed anywhere. |

The two starts must be at least 3 m apart. Initial enemies must clear every leader by 16 m and each other by 1.4 m. Patrols travel at least 1 m. Separate parallel location tasks by 5 m. Neither a compulsory bonus nor a forward dependency is valid. A disable marker needs a nearby stationary vehicle. Every selected target remains available even when the vehicle setting would remove it. Timed deployments budget a conservative walk and interaction time in addition to the requested minimum.

### Version 4 regional missions

[Example file](../examples/belfry-crossing.json) · [Shared definitions](../../ridgeline/src/theater.js)

Version 4 inherits version 3, including the required environment and optional terrain, and requires a `theater` record. Earlier versions ignore author metadata of this name during play. `editor-state.js: configureTheater` checks for collisions before upgrading the working copy. Adding a new prop without selecting a pack chooses the original valley, High detail, dirt trails, night fires, no distant fires and ambient sound enabled.

| Serialized key | Options |
| --- | --- |
| `region` | `classic`, `europe`, `country`, `forest`, `alpine`, `snow`, `desert`, `industry`, `tropical`, `coast` |
| `detail` | `basic` or `high`, independent of display resolution and the player's graphics settings |
| `roads` | `trail`, `cobbles`, `broken`, `paved`. Paved and stone surfaces use a 5.6 m carriageway and 1.2 m each side. |
| `fire` | `off`, `night` or `always`, evaluated against the actual deployment time |
| `skyline`, `ambience` | Booleans for distant burning buildings and environmental sound |

`fire.js`, `fire-art.js`, `fire-raster.js`, `fire-gl.js` and `pixels.ts` share site data and the procedurally painted atlas. Fire is cosmetic, with flickering local light and sound. Electrical fixtures use the existing `night.js` path. The original recordings crossfade with region-dependent gains and shelter filters. Wind, sea and fire noise enter the same master bus.

### Version 3 mission and environment

See [Lantern Pass](../examples/lantern-pass.json) and [Relay Station](../examples/relay-station.json). Keep the marker, item and trail layout. With a `landform`, use the version 2 terrain rules. Without it, use the original version 1 heights and paint. A numeric `version` of `3` requires the following `environment` object. This example shows all defaults.

```json
{"time":"day","fixtures":true,"visibility":0,"sky":"alpine","backdrop":"pines","exposure":100}
```

- `environment.js: cleanEnvironment` accepts day or night, a Boolean for automatic lighting, whole visibility metres (0, or 25–500), alpine or desert sky, pines or open horizon and an integer exposure percentage (60–140). Extra keys survive editor round trips. Old files with a custom `environment`, `collectIntel` or unrelated `landform` stay on their original version. `editor-state.js: configureMission` refuses to claim those names.
- Optional Boolean `collectIntel` activates the three-file mission when true. `world.js: caseSite` derives A–C in file order from the first three `desk` props. Local +Z is the front. Offset from centre is `0.55 × s + 1.5` metres, rotated by `r`. Search points must be clear, reachable from both starts and extraction and over 6.7 m apart. The rescue marker stays in the document and is inactive. A blocked draft can be opened. `checkMission` gates deployment.
- The derived `intel` list and a desk's derived `code` are non-enumerable. Same-named author notes remain in editor JSON. `intel.js` runs the three-second search, teammate and guard checks, Recon orders and shared progress. The nearest outstanding file guides a leader. After the third file, a leader must hold extraction for 1.5 seconds.

### Version 2 terrain extension

Version 2 requires the same rescue records, with numeric `version` set to `2` and a validated `landform`. [Rimrock Pass](../examples/rimrock-pass.json) is an importable example. Use [landform.js](../../ridgeline/src/landform.js) for the accepted values and generation math.

| Input | Contract |
| --- | --- |
| `landform.size` | Square side in metres. Allowed values are 128, 160, 192, 224, 256, 320, 512, 1000, 1500 and 2000. `bound = size / 2`. Centres and patrol endpoints lie within ±(bound − 1). Imported or numerically edited trail points may reach ±(bound + 16). A shrink requires the entire trail inside the new field. |
| `landform.base` | One of `valley`, `foothills`, `alpine`, `flat`, `rolling`, `highlands` and `canyon`. |
| `landform.seed` | Integer from 0 through 4294967295. Controls the seeded bases, painted rock variation and moisture used for grass and planting. The top-level scenery seed is separate. |
| `landform.relief` | Integer percentage from 50 through 150. Applied to base and feature offsets before manual edits. |
| Optional `landform.grassDensity` | Integer from 0 through 150. Defaults to 100% of native cover. A field at zero can still have grass in local circles. |
| Optional `landform.grassZones` | 1–128 records `{x,z,radius,density}` in metres. Centre coordinates inside ±bound, radius 1 through bound, density an integer 0–150. Each circle replaces the density of earlier layers in the inner 80% and blends over the outer 20%. |
| Optional `landform.waterBodies` | 1–64 records `{kind,x,z,radius,level,seed}`. Kind is `pond`, `lake` or `creek`. Radius is an integer 7–48 m. Level is a finite elevation from −49 through 69 m. Seed is an unsigned 32-bit integer. A creek's approximate length is twice the radius. |
| Optional `landform.wallSmoothing` | One of `off`, `light`, `natural` or `strong`. Omission selects `natural` on new and existing maps. Applies to painted cliffs and canyons and the generated canyon banks. Use `off` to reproduce the original wall heights. |
| Optional `terrainPaint` | Sorted, non-overlapping runs `[start, length, code]`, with positive integer length. Unmarked cells are implicit. Codes `h r v` retain the original lifts. `b` forms a −10 m basin. `c` and `y` form a +3 or −3 m shoulder and a seeded rock face of about 13 m upwards or downwards. The smoothing setting controls the transition across the edge. |
| Optional `landform.edits` | Sorted runs `[start, cm, cm, …]` of absolute integer heights from −5000 to 7000 cm. Each run holds at least one height. Coalesce contiguous edits. Omit empty layers. |

Water centres are in metres. Allow `waterReach(r) = ceil(max(1.14r, 0.86r + 6)) + 9` m to each field edge. Separate centres by at least the sum of their reaches. Apply each carved bed after relief and before the manual height runs. The water surface clips to the resulting triangles. A later grade can raise a crossing above the water. Walkers and wheels use the actual bed. See [water.js](../../ridgeline/src/water.js).

Paint and manual heights use the same zero-based vertex index. Each row contains `bound + 1` vertices at 2 m spacing. Start in the northwest and increase X before Z. A vertex has index `(z + bound) / 2 * (bound + 1) + (x + bound) / 2`. The 2 km field has 1,002,001 vertices. Bounds, types, lengths and overlaps are validated before expanding runs. Height grids, camera state and generated rooms stay out of JSON.

Version 1 missions remain in their original format when using assets, Populate, Hill, Ridge, Valley and Unpaint. Generating a base or using a version 2 terrain brush opts into version 2. If an old author field already uses `landform`, Studio asks for it to be renamed in a separate copy before upgrading. It never interprets the old field as a recipe. Use the corresponding Commander build to open version 2 files.

## Terrain, collision and routes

- `world.js` retains the version 1 fixed 160 × 160 m alpine field (`BOUND = 80`, texture span 196 m). `height(x,z)` is analytic and independent of the scenery seed. `ground.js: makeTerrain()` samples it on a 2 m Three.js plane grid and stretches the distant backdrop beyond ±92 m, or ±104 m with graded foundations. Walking on untouched alpine terrain uses analytic heights. Shots and props use the mesh triangles.
- On version 1, `terrainBrush()` writes an 81 × 81 grid of 6,561 characters from the northwest corner, X increasing fastest. Each 2 m vertex is original (`.`), hill (`h`, +4 m), ridge (`r`, +7 m) or valley (`v`, −5 m). These are maximum offsets. `paintedTerrain()` blends over 12 m and adds alpine heights. Marks replace each other. Clearing the last mark removes the field. `cleanMap()` exposes derived terrain through a non-enumerable getter. Legacy saves retain the original accumulation order and float precision.
- `gridHeight()` follows the mesh diagonal, as does `collision.js: groundHit()`. `World.height` feeds scenery, movement and `combat.js: base()`. `heightRows()` speeds up contours. `cartography.js: contours()` and `ground.js: slopeLight()` cache by terrain identity. `Editor.refresh()` and `View.load()` include both the recipe and paint in their cache keys. Generated surfaces sample the same 2 m triangles for walking, sight, shooting, placement and rendering. The playable margin extends another 24 m at full mesh resolution for props and foundations. Only the backdrop stretches.
- `World.blocked()` checks padded horizontal footprints in 8 m spatial cells. `spatialGrid()` allocates at least 88 cells per side and grows to 256 on the 2 km map. `World.move()` slides by axis in steps up to 0.25 m. Pine trunks block movement. Thickets provide concealment. `vaultPath()` checks low walls and fences. Slopes alone never block movement. Closed buildings sit above solid skirts. Walkable structures share the graded ground used for door approaches and floors.
- `Navigation` uses a 1 m grid with 0.4 m obstacle padding, connected regions, eight-way A* without diagonal corner cutting, and `roomLink()` for narrow interiors. `checkMission()` validates open markers, patrol paths and routes from both starts and extraction to the prisoner. Trails have no special path cost. Search scratch grows by 10 KiB per visited 1,024-cell page. Directions are filled on demand. Signed run IDs distinguish queued and closed nodes. A one-byte reverse direction reconstructs the original route.
- For sight and bullets, `World.trace()` with heights calls `collision.js: surfaceTrace()`. `makeSurfaces()` replays seeded `populate()` to capture boxes and triangles. A scratch builder emits one independent body per tile request, including separate interiors. `View.load()` prepares these groups before the first tick. Unchanged restarts can reuse them. Preserve item order and random consumption so rocks, buildings and vehicles match rendered geometry.

## Squad jeeps

The `jeep` item stores a parking position and quarter turn with `s: 1`. A map can contain up to 32. The first placed jeep disables automatic parking for both squads. Each deployment creates a fresh fleet in item order and reserves its hulls before positioning followers. Studio previews use the same chassis, wheels and ground alignment as the live vehicle. In play, moving hulls handle navigation and shot blocking. Starting positions leave no static collision, geometry or baked ground shadow. The sabotage objective still uses trucks and carriers.

Maps with a placed jeep require the guest to advertise both `jeeps: 1` and `placedJeeps: 1`. Other maps keep the existing co-op compatibility path.

## Scenery and environment

`world.js: fieldTypes` defines labels and dimensions. `size()` scales and swaps width and depth on odd turns. The library has 66 placeable environmental kinds. The first two rows also work on versions 1–3.

| Source | Kinds |
| --- | --- |
| `scenery.js: populate()` | `cabin`, `barn`, `chapel`, `shed`, `wall`, `fence`, `crate`, `truck`, `armor`, `jeep`, `fir`, `rock`, `bush` |
| `village.js: villageProp()` | `casa`, `posada`, `bodega`, `iglesia`, `tent`, `kiosk`, `fountain`, `mast`, `kiln`, `barrier`, `desk`, `cactus`, `palm`, `adobe`, `sign` |
| `europe.js: europeBuilding()` | `terrace`, `shop`, `church`, `factory`, `warehouse` each use the suffixes `Hit` and `Ruin` for damage. All fifteen are walk-in ground floors. |
| `street-props.js: streetProp()` | `sandbags`, `rubble`, `wreck`, `hedgehog`, `wire`, `lampPost`, `crater`, `redoubt`, `casemate`, `blaze` |
| `regional-props.js: regionalProp()` | `poplar`, `oak`, `logPile`, `hay`, `hedge`, `scree`, `gabion`, `tank`, `cargo`, `banana`, `reeds`, `boat`, `bollard` |

On v4 and v5 maps, **Pack decoration** set to High adds the regional fittings from `finish.js` to original placements. Both asset tiers respect this mission setting. New props use the original metre scale, quarter turns and 0.5–2 scaling. Trunks and cover are solid. Reeds, banana groves and hedges use their rotated footprint for crouch concealment. Earthworks change actual walkable ground. At unit scale a `casemate` is a sealed bunker with a 20 m square base and an 8 m square roof five metres above the centre. Place on flat ground at even coordinates for a level roof. All four sloped sides offer access. A fire site does not stop movement or fire. Boats and civilian wrecks are static cover. The original truck and carrier keep their damage rules.

`rooms.js: planInteriors()` derives doors, furniture and collision for the first five village kinds and all European building variants. `interiors.js` renders the fittings. Alpine buildings are solid. Signs default to ALTO. Intel cases are decorative in rescues. Grass, automatic road poles, cables, automatic lights and furnishings belong to scenery or parent objects.

- [`ridgeline/build.mjs`](../../ridgeline/build.mjs) embeds code, media and notices. [Asset credits](../../ridgeline/assets/CREDITS.txt) identify the sources. `landscape.js: preload()` loads `alps.webp`, `fir.webp`, `grass.webp` and arid variants. `surfaces.js: materials()` unpacks `surfaces.webp` and `relief.webp` into texture arrays. `groundMask()` bakes trail coverage, shading and contact occlusion at 1024².
- `environment()` in [landscape.js](../../ridgeline/src/landscape.js) groups the Basic meshes into 27 m tiles. High keeps that size for rocks, cacti and agave. Streets, palms, banana plants, reeds and other scenery use 13.5 m groups so a single nearby object brings fewer detailed models into view. High groups persistent fir trunks into 54 m tiles while keeping roots and low branches in the smaller groups. Room meshes and fine trim are culled separately. [The High artwork](../../ridgeline/src/high/) uses the same placement functions. See [Shared asset quality](ARCHITECTURE.md#shared-asset-quality).
- `foliage()` uses crossed cards. On Studio maps [meadow.js](../../ridgeline/src/meadow.js) streams up to 36 patches of 20 m each, including on 2 km fields. Siesta keeps its separate bunchgrass layout. Large generated terrain tiles have 128 m sides, with smaller edge tiles. High also splits Siesta’s ground into 48 m tiles. Steep faces use the existing rock photo in both WebGL and software. `visibility.js` handles occlusion, card ordering, distance culling and terrain indexing for both renderers. `field-actors.js: createShadows()` uses instancing for soldiers’ shadows. See [dense scenes](ARCHITECTURE.md#dense-scenes) for the WebGL scenery pages, ridge checks and moving character depth pass.
- Day is the legacy default. `environment.js: deploymentNight` selects the version 3 default on entry. Players and co-op hosts can override it. `main.js` passes the result to `Mission` and `network.js` carries it to guests. Studio’s 3D view previews the authored settings. A blackout disables automatic fixtures while retaining night illumination and player optics.
- `sun.js: bakeSun()` caches directional shadows. `light.js` handles distance haze and the sky is a camera-centered panorama with terrain and pines beyond play. At night, `landscape.js` builds `NightLights` for fixtures. See `night-gl.js` for WebGL, `moonlight.js` and `software.js` for CPU rendering, and `vision.js` for player-controlled night vision and thermal optics. Sky choice is independent of soil and sound. Changing the distant tree belt leaves inside scenery and its random stream intact. Time of day stays fixed. Pond, lake and creek surfaces meet the carved terrain. WebGL animates the ripples. Software ripples and fountains are static. Water has no currents or buoyancy.
- `fog.js` chooses uniform map haze across all terrain types. Explicit deployment weather, stage weather and Inferno keep the animated layer. The editor, software renderer and WebGL use the same choice.
- `atmosphere.js: cameraAir` adds a depth filter after ordinary haze and lighting. Its transmission is `(1 + (sqrt(20) − 1) × (forwardDistance / visibility)²)⁻²`. Zero visibility skips extra fog. Glare uses source distance. The GL resolve, software composite and WASM kernels apply exposure before night vision and leave thermal and AI perception alone.
- `sound.js: Sound.ambience()` crossfades forest and Siesta loops with shelter filtering in Siesta. Host wind settings feed `scope.js: windFor()` and projectile flight separately from map JSON.

### Environmental population in Studio

- [`population.js`](../src/population.js) uses a separate `rng` for five original mixes, nine regional mixes and a walk-in block. It appends ordinary scenery records. A low thicket is a `bush` at scale 0.50–0.67, with a manual shortcut for 0.55. It still supplies concealment. Ambient grass remains part of `foliage()`. Append order preserves earlier seeded variants. As with hand edits, removing an earlier prop can change the visual variation of later props.
- `sitePlan` in [`sites.js`](../src/sites.js) derives the actual door variants in file order. Clearance includes crowns, tilted cargo and vehicle extents, a 3 m foundation margin and a 5 m outward lane with 0.4 m on either side of a doorway. A proposed walkable building in a brush reserves 5 m on every side. Hand placement guides show approaches steeper than 25°. `slopeDegrees` tests the two triangles of each intersected cell independently.
- `plantingSites` checks minimum centre distance and a 0.4 m gap between reserved rectangles. Half-widths around starts, prisoner, extraction and enemies are 7, 3, 5.5 and 2 m respectively. Patrols keep a further 2 m from the candidate radius. Dirt paths keep 2.2 m and surfaced roads keep 4.2 m. The final map must pass `mapStatus` to apply a scatter. Paint preserves valid routes. A type-specific erase uses `edgeDist` against centres along the stroke, independent of rotation or scale.
- The editor stores `studioScatter: {v:1, batch, biome, placed:[k,x,z,r,s]}` only on new scatter items, via `editorFields`. The first unused positive batch number distinguishes passes. `populationBatch` requires a recognized biome, exact tag shape and original transform with no other author fields. A moved, turned, resized or annotated member stays during batch cleanup. Restoring the exact original record makes it eligible again. The editor shows a count before removal. The tag carries no privileges and is absent from gameplay and co-op JSON. The seed and panel settings are unnecessary to reproduce the saved placement.

## Mission boundaries

`sim.js: Mission` spawns Alpha in solo and adds Bravo in co-op. In a classic mission each leader faces the prisoner or first active case and gets four allies in solo or two in co-op, placed around the start using `World.safe()`. The two order slots control pairs in solo and individual soldiers in co-op. Guards face `r × 90°` clockwise from north. Patrols initially face their destination. To win a rescue, keep a live leader and the freed prisoner within 4.8 m of extraction for 1.5 seconds. **First Light** enables team rescue. `practice.js` derives **Four Pines** and **Motor Pool** from it. **Sierra Seca** uses the Armory range.

`siesta.js: siestaMap()` builds a trusted 672 m square `Scenario` with graded foundations in `prepareTerrain()` and three objectives in `intel.js`. Only trusted code can provide a Scenario. No JSON format grants those privileges. `practice.js` builds editable Four Pines and Motor Pool missions from the original. The shooting range depends on trusted Armory code.

`network.js` sends `landform: 2`, `landscape: 1`, `population: 1`, `environment: 1`, `fog: 1`, `theater: 1`, `squadOps: 2` and `operations: 1` among the guest capabilities. Hosts require the matching terrain revision for generated maps, environment support from version 3, theater support from version 4, operations support from version 5 and scenery capability above `LEGACY_ITEMS` (640 total items, including markers). Require `landscape: 1` for Valley, Foothills and water on any base to keep both players on the same ground. Visual grass changes alone do not require it. `Online.receiveMap()` rebuilds Siesta by versioned key and validates ordinary maps.

Version 1 and Siesta retain 12 chunks of 5,500 UTF-16 code units each. Versions 2–5 permit 30 chunks (165,000 units). The receiver requires a matching manifest and mission version. `ghost-studio/src/files.js: sharingNotice` checks compact gameplay JSON, excluding all extra author fields. This co-op allowance is independent of the personal asset warning, local file confirmation and browser storage quota.

## Environmental art review

The upstream baseline included night support in `3c1915d`, the alpine and Siesta kits and the shared `Village` material atlas. The Milestone 5 pass used the existing environment library. Daylight masonry and ember references arrived after the initial merge. The follow-up uses both references in Belfry Crossing and Cinder Lane. The original geometry supplied Basic proportions. High uses the existing batched trim and built-in materials. No source image is embedded in the game.

- European `broken` roads use the same seeded paving in both renderers. `street-wear.js` adds exposed brick, soot, rain pipes, rafters and stones seated on the rubble mesh. It runs on the High trim batch, outside collision and the navigation grid.
- `fire.js` resolves fire over the hood of a wreck against its actual transform. `fire-windows.js` finds a European damaged shop or terrace at a site of scale ≥ 0.9. `burningSills` assigns up to two nearest sashes without duplicating flames or lights at an already lit opening. Each anchor has the same flicker channel as its parent.
- `embers.js` derives the position and tangent from time, the site’s phase and wind. `STREAK` uses particle index 62 without sampling an extra texture. Signed X and Y lengths replace half-extents and the radius replaces the additive flag. Test `fire-raster.js`, `pixels.ts` and `fire-gl.js` together. Thermal omits long trails. Night vision tints them green. Projection and fading never use simulation randomness.
- Fire sites budget up to 110 particles on High and 44 on Basic, plus 24 per distant column. `particleLimit` supplies the same figures to Studio’s review. Counts include particles that may end up outside the camera or behind a wall.

- [Khronos glTF Lantern](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Lantern) has a verified CC0 dedication and is useful as a portable prop reference. A glTF mesh would still need conversion to the shared surface, impact, lighting and software-rendering paths. The existing lantern fittings already support these paths.
- [Sponza](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Sponza) demonstrates a textured masonry interior and lighting. It is a fixed architectural scene under the CryEngine Limited License Agreement. It lacks Commander's editable building plans. No files were imported from either resource. Use the existing batched parts and authored room plans.

## Optional resources for later milestones

Neither library is needed or integrated. Prefer the existing grid and collision code.

- [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) ([MIT](https://github.com/Auburn/FastNoiseLite/blob/master/LICENSE)) offers JS/TS 2D noise and fractal sampling. Consider only if later presets need more variation. It supplies samples, leaving blending, serialization and playback compatibility to the game.
- [THREE.Terrain](https://github.com/IceCreamYou/THREE.Terrain) ([MIT](https://github.com/IceCreamYou/THREE.Terrain/blob/gh-pages/LICENSE.txt)) offers seeded generators, smoothing and mesh creation. Its Three.js r160+ requirement includes Commander’s r180. Use as a reference. A separate terrain mesh would bypass Commander’s materials, triangle tests and software path.
