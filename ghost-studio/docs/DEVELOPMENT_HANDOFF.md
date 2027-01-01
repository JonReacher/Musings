# Ghost Studio handoff — Terrain and procedural features

[Studio](../index.html) · [Commander](../../ridgeline/index.html) · [Author guide](../DEVELOPMENT_HANDOFF.md) · [Roadmap](DEVELOPMENT_ROADMAP.md) · [Measurements](PERFORMANCE.md) · [Maintenance prompt](NEXT_SESSION_PROMPT.md)

## Terrain and procedural features

For the exact Larkspur baseline, use the [reproduction guide](LARKSPUR_PASS_REPRODUCTION.md). It pins both renderer revisions, the generator inputs, original checksums, camera comparisons and measured laptop results.

Start with the [author guide](../DEVELOPMENT_HANDOFF.md#shape-a-valley-and-fill-it-with-life) or [Larkspur Pass](../examples/larkspur-pass/README.md). Keep the [shared renderer and file contract](ARCHITECTURE.md#assisted-terrain) in sync across the two standalone releases.

- `ridgeline/src/terrain-noise.js` evaluates Foothills and Mountain valley at fixed world coordinates. The two-metre triangle grid is shared by the editor, movement, projectiles and water. Preserve legacy elevation functions and the order of base, landform paint, basins and manual grades.
- `ghost-studio/src/terrain.js` owns the swept level brush and grading. `feature-panel.js` shares the cancellable preview and one-step Apply with Populate. `features.js` works against the unchanged draft, protecting authored objects, approaches and patrols. `site-links.js` attempts short road connections. The example generator uses those same placement functions.
- `ridgeline/src/ecology.js` defines regional tree mixes, spacing, exposure, moisture and grass. `meadow.js` streams visible patches into reusable geometry. Keep scalar, SIMD, JavaScript and worker rendering in sync when changing texture coordinates or draw ranges. The editor can change grass density in place while comparing the original draft.
- `water.js` clips the surface to the final terrain. `water-surface.js` and `water-reflection.js` supply shallow edges, ripples and optional shore reflections. Creeks are shallow level pools. Water adds no separate collision plane, currents or swimming. Older peers must advertise support for maps with new landforms or basins.

## Level production

Start each new map with the [Larkspur workflow](../AGENTS.md#new-maps). The [shared helpers](../headless/landscape.mjs) use the same Features previews as Studio, grade selected road sections and retain independent planting batches. Existing missions keep their original layouts. The shared WebGL renderer tests the actual 2 m grid for both single meshes and tiled fields, including Canal Village. Keep complete geometry for shadows and software rendering. [CLI and recipe reference](production.md) · [Site presets](sites.md) · [Static checks and controlled walks](validation.md) · [Chromium QA](browser.md) · [Acceptance data and reusable prompt](../examples/production/README.md).

The source of truth for authored layouts is the user's latest editable JSON plus the recipe kept in its author fields. An independent rebuild reproduces generated content at the same implementation revision. Keep GUI changes by running update on the manual export. A runtime export or integrated copy deliberately drops those fields.

Level CLI uses Studio and Commander modules from source. Rebuild both release pages after changes to shared code. Rebuild the ignored QA fixture for runtime tests. Changes limited to recipes and Node coordination need no HTML rebuild. Only explicitly selected campaigns belong in `ridgeline/missions/`. The demo files stay separate. A production build embeds validated campaigns in Commander, leaving the editor library independent.

New checks include `test-production.mjs` for the CLI, revision and export guards, `test-sites.mjs`, `test-validation.mjs`, and `test-production-operations.mjs` for controlled Commander runs. The Python suite includes `test-headless-browser.py` and `test-roster.py`. The latter builds a temporary release with a synthetic campaign and a same-name browser save. Allow time for native-resolution software rendering.

Known limits include the two lighting states, one road finish, ordered terrain edits and conservative slope/overlap diagnostics. Controlled walks skip hostile combat. A browser host smoke run does not involve a remote guest. Use `node ridgeline/tests/check-mission-coop.mjs MISSION` for an isolated host and guest transfer. Run the two-browser operation regression for packet and reconnect changes.

## Launch and share

Use both checked-in HTML files from the same revision. Each contains all its assets. Open `ghost-studio/index.html` in a desktop browser. If local HTML is blocked, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Visit [Studio](http://127.0.0.1:8000/ghost-studio/) and [Commander](http://127.0.0.1:8000/ridgeline/).

- **Open → Iron Junction → Playtest**. Select **Paper Trail** and use seed **42**. Walk north to A. Press **E** and stay by the desk for three seconds. Hold the warehouse floor for five seconds. Continue north through the back door to the pickup. Try seed **0** at night or run the west bonus first. **Operations** in Studio changes the defaults. A briefing choice lasts for that deployment.
- **Open → Belfry Crossing → Playtest → Deploy squad**. Go north through the ruined town into the church. Release the scout with a teammate and extract beyond the north door. Return to the editor and repeat at night by changing the deployment time. Open **Packs** to try a different region or detail level.
- **Open → Cinder Lane**. Press **3**, then choose **Find fire → Play fire**. Use **H** to hide the markers. The numbered button visits the other fires. Look up on the right in Playtest. Stay on the eastbound road, release the prisoner in the freight shed and escort them to the east. Switch the briefing to Day to see the burning car in daylight.
- **Open → Lantern Pass → Playtest → Deploy squad** starts a rescue at night. Walk north, use **E** with an AI helper beside the scout, stay for two seconds and escort the scout north. **Open → Relay Station** has three cases along the central road. Use **E** with a teammate for three seconds at each, then extract. **Esc → Back to editor** returns to the draft.
- Use **Mission** to preview the objective, fire orders, lighting, visibility, sky and distant scenery. Frame a marker in 3D. **Apply** records one undo step. **Locate** finds a blocked marker. The [guide](../DEVELOPMENT_HANDOFF.md) covers both examples, custom author fields, brushes, terrain and scatter.
- **Performance** at the asset count compares 54 m areas, lists coincident placements and reads the last completed 3D frame. Frame a busy area, wait for redraw and reopen the review. The estimate and the measured frame answer different questions. Use Playtest and **Save stats** to include active squads.
- **Save** stores a named map in `ridgeline.maps`. Reload Commander on the same origin and choose **Solo mission → Mission → Deploy squad**. Both apps use `ridgeline.editorDraft`. To move across devices, sites or browser profiles, **Export** and use **Mission editor → Import → Save → Back → Solo mission** in Commander.
- **Asset quality** below **Operations** switches between original Basic artwork and High. To compare in Commander, open **Settings → Camera views** and toggle **Assets**. Saved mission files are identical across quality levels.

## Decisions and entry points

Read the [architecture](ARCHITECTURE.md) and [Commander reference](GHOST_COMMANDER_REFERENCE.md) before changing the file contract. Paths below are repository-relative.

- `ghost-studio/src/editor.js` extends `ridgeline/src/editor.js`. `mission-panel.js` previews a validated working copy in the existing chart and `perspective.js`. `guides.js` and `sites.js` use the same active case points. `population.js` and `asset-brush.js` emit editable props. Keep room and item order stable.
- `ridgeline/src/editor-state.js` owns `MapEdits.change`, `configureMission`, `editableMap` and `editorFields`. Use these and `exportMission` to preserve unrecognized fields. `ghost-studio/src/files.js` protects drafts, libraries and transfers. Never serialize trusted Scenarios or accept executable data.
- `world.js` accepts versions 1–5. Rescue options and fire orders alone keep legacy versions. Version 3 requires `environment` and supports `collectIntel`. `landform.js: hasLandform` distinguishes generated terrain from the original 160 m alpine ground even on v3. Older custom fields with newly reserved names block conversion. Preserve that behavior.
- `caseSite` derives search markers from three ordinary desks, leaving unknown author fields on the source records. `checkMission` checks clearance, separation and paths. `sim.js` reuses the team release and `intel.js` search. The original village keeps its own plans, tactical labels and audio. `menu.js`, `cartography.js`, `mapui.js` and `hud.js` describe authored objectives without assuming a village layout.
- `environment.js`, `main.js` and `network.js` preserve deployment choices and negotiate support. `landscape.js`, `view.js` and `surfaces.js` separate panorama, distant trees and fixtures from ground and collision. `atmosphere.js`, `resolve.js`, `night-gl.js`, `moonlight.js`, `software.js` and `pixels.ts` use scene depth for fog and exposure. AI, ballistics and thermal optics remain unchanged. No new dependency.

## Environment packs

- Version 4 requires `environment` and `theater`, with optional generated terrain. The 38 new objects require v4. `ridgeline/src/theater.js`, `world.js`, `editor-state.js: configureTheater` and `network.js` validate, convert and negotiate the same data. Preserve custom notes and keep authored damage stages when changing time.
- `ghost-studio/src/packs.js` defines all ten pack presets, including the original valley. `pack-controls.js`, the asset brush and `population.js` produce ordinary items. The 15 scatter recipes leave every addition editable. The starter maps in `ghost-studio/examples/` need no scripting.
- Use the 80% Larkspur daylight palette for new art. Match leaf shade, midtone and tip to `regionalFoliage` in `ridgeline/src/regions.js`. Keep dry grass distinct from green crowns. Use `groundTones` for the terrain preview and regional surfaces. All ten packs, including the original valley, use the green channel of their terrain texture for grain. Bake color into the artwork and material values for both detail levels. Mission files carry no grading setting.
- `ridgeline/src/europe-plan.js` defines shared footprints and openings. `europe.js`, `europe-interiors.js`, `europe-roofs.js`, `street-props.js`, `regional-props.js`, `scenery.js` and `finish.js` build both levels of detail in existing static batches. Use `earthworks.js` for crater and firing step heights. Ground, doorway, navigation and projectile clearance must agree.
- `regions.js`, `field-surface.js`, `paving.js`, `horizon.js` and `landscape.js` cover surfaces, roads, foliage and distant scenery. `fire.js` and `fire-art.js` share one set of emitters across `fire-gl.js` and `fire-raster.js`. `ambience.js` mixes procedural noise with the existing sound system. The first town used the repository’s high-detail environments. The follow-up applies both references. No external models or dependencies were added.
- [Cinder Lane](../examples/cinder-lane.json) has 393 records, 32 walk-in buildings, 99 clear entrances and nine fires on a 160 m field. It uses the **Always** fire setting. Belfry Crossing uses **Night**. The same map handles both times in each case.
- [Street detail](../../ridgeline/src/street-wear.js) reuses the rubble core and the close trim batch. [Window fire](../../ridgeline/src/fire-windows.js) reads the surviving sash coordinates from the same room plan as the renderer. [Embers](../../ridgeline/src/embers.js) uses the saved wind, the visual clock and a private random stream. Check the [renderer notes](GHOST_COMMANDER_REFERENCE.md#environmental-art-review) before changing particle records.
- [Perspective](../src/perspective.js) can find, play or freeze fire. `frameFire` visits the burning upper floors first. `seekView` uses the existing 3D pick targets to avoid obstructed angles for fires and mission markers. It cannot guarantee a clear view of a source buried in solid geometry. A still camera reuses the opaque colour and depth buffers during playback. The animation starts paused. `test-embers.py` exercises playback, the wind label, overlays, uncommitted settings, blackout, compact screens and suspension. `test-belfry.mjs` and `test-belfry.py` exercise both towns. Use `ridgeline/tests/embers.test.js`, `pixels.test.js` and `fire-browser.mjs` together for sensor, depth and renderer parity.

## Operations on a shared map

- [Iron Junction](../examples/iron-junction.json) has 834 records, 51 walk-in buildings and one 224 m street plan shared by Paper Trail, Anchor Watch, Cold Iron, Twin Signals, Last Freight and the Classic rescue. The [author guide](../DEVELOPMENT_HANDOFF.md) explains the alternate goals and how to add an operation to another map.
- `ghost-studio/src/operation-panel.js` owns the editing session. `operation-draft.js` preserves unsupported fields, `operation-controls.js` builds the forms and `operation-guides.js` draws the same markers on the map and in perspective. Validate the whole working copy before applying it through `configureOperations`. Reordering and deleting tasks can change prerequisites.
- `ridgeline/src/operation-plan.js` supplies six templates. `operation-format.js` validates the optional v5 data. `operation-layout.js` checks both leaders, alternates, patrols, interaction points, parked targets and routes. `world.js: deploymentWorld` produces a temporary v4 layout with a non-enumerable operation plan. Keep the original v5 file for saves, replay and network transfer. Classic uses index 0.
- `operation-picker.js` handles selection in both briefings. `operation.js` runs the current objectives and finite arrivals. `checkpoint.js` keeps one in-memory solo retry point. `operation-ui.js`, `mapui.js` and `hud.js` read the current state. `view.js` updates visibility when a stage changes. Waiting slots retain their IDs across the simulation, rendering, commands and network snapshots.
- `network.js` requires `operations: 1` for v5. The host sends the selected seed, scenario and validated map. Guests resolve the same plan and receive compact host updates. Changing the selection invalidates readiness. See the [data contract](GHOST_COMMANDER_REFERENCE.md) and `ridgeline/tests/network-operations-browser.mjs` before changing it.

## Performance

- [Full-quality WebGL checks](PERFORMANCE.md#full-quality-webgl-playtests) use the full Larkspur Pass and the built-in First Light. Keep the High artwork, vegetation, fixed resolution and squad placement the same across comparisons. For a field run use **Playtest** twice, then **P → Save stats**. [Commander timing fields](../../ridgeline/PERFORMANCE.md#full-quality-webgl-playtests) cover the last minute of active play.
- `ridgeline/src/scenery-gl.js` packs world-space scenery tiles into pages for WebGL. Keep each tile's visibility and detail selection independent. Near and distant pages are separate so that the static sun bake takes the complete near meshes. Preserve local indices when sharing the packed vertex arrays. Software recovery restores the ordinary tiles.
- `visibility.js` retains full terrain indices for the sun bake and software path. Single-mesh WebGL terrain sends visible index runs when the set changes. `ridge.js` only rejects a tile when an unbroken row or column of the two-metre grid covers the entire projected box. The cache includes eye movement of 0.125 m on each axis. Keep the near plane test and fall back to drawing when in doubt.
- `pose-gl.js` feeds the same joint transforms to the colour and depth shaders. Face shaping and blinks remain local to each actor. Include both joints in the bounds of a blended vertex. A solid wall can hide a body, while its independent shadow can still cross a doorway. `infantry.js` recreates the CPU meshes on recovery without restarting the animation.
- `optic.js` and `hud.js` share the lens dimensions. The padded WebGL scissor only applies while the opaque overlay is present. `view.js` restores full coverage for menus, captures, lights at night and blast distortion. Test the final composite and the first frame after pausing.

- The reference is the Milestone 5 merge `ce92591`. The four-route QA harness landed first in `e999583`. `ridgeline/tests/compare-battlefields.mjs` checks and combines matching trial folders with Node 24.2 or later. The combined implementation and release pages are in `c910581`. See the [measurements](PERFORMANCE.md) for repeatable commands, absolute frame costs, storage tradeoffs and device limits.
- Studio uses `src/performance-panel.js` and `src/performance.js`. The scan uses the same model builders as the game and stores no results in the map. The runtime improvements work on ordinary imports, saved maps, co-op and local playtests without a format change.
- Commander builds a validated `World` once per deployment. The scene cache in `view.js` owns exact geometry for sight and projectiles. Include every layout-affecting setting in the scene key. Never retain unit state or per-search data across a deployment.
- For geometry changes, read `static-surfaces.js`, `visibility.js` and `sun.js` together. Preserve ordering, all shadow casters and near-plane handling. For light passes, keep the worker, local SIMD, portable Wasm, JavaScript and WebGL paths in agreement. Depth, colour and stale-job handling have dedicated tests.

## Build and verify

Use Node 24, npm, Python 3, Python Playwright and Chromium. Browser tests use `/usr/bin/chromium` or `CHROMIUM`. From the repository root run these commands sequentially.

```sh
cd ridgeline
npm ci
npm run build
npm run build:qa
npm test
node --test ../ghost-studio/test-*.mjs
node ../ghost-studio/check-regions.mjs
node ../ghost-studio/check-features.mjs
node ../ghost-studio/check-operations.mjs
for test in ../ghost-studio/test-*.py; do python3 "$test" || exit 1; done
npm run test:browser
```

With the corresponding Playwright browsers installed, repeat the terrain workflow in other engines. The optional `FIREFOX` and `WEBKIT` variables can point to the matching Playwright executables.

```sh
python3 ../ghost-studio/test-features.py --browser firefox
python3 ../ghost-studio/test-features.py --browser webkit
```

Use `node build.mjs --studio` for Studio-only iteration. Commit matching release pages with source. Keep QA fixtures and local reports out of Git. For the optional native local WebRTC check, run these commands in `ridgeline/`.

```sh
npm install --prefix tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0
node tests/network-live.mjs --direct --play
```

Pass `--direct` alone for a shorter lobby and replay check. Adding `--play` steers both squads with ordinary commands through each Iron Junction objective. This test uses local peers. It does not measure latency, NAT traversal or a public matchmaking service.

## Verification record

### Larkspur with the updated squad controls

Use [the integrated guide](LARKSPUR_PASS_REPRODUCTION.md#using-the-live-release) and the [interactive comparisons](../guide/index.html). The Studio URL `?mission=larkspur-pass&profile=enhanced&assets=high` uses an isolated draft. Keep the full JSON, generator, terrain and water, steady 240 m haze and the High artwork. The historical optimized build is `3577d51`. The newer controls, squad fire rules and co-op path come from `5dcba42`. Rebuild both packaged pages from the integrated sources.

The live squad tests exercise a leader with four allies in solo, and two leaders with two individually controlled allies each in co-op. A guest can plan and start a route for just one soldier. An ordered two-profile browser test and a direct WebRTC deployment both transferred Larkspur. Use `node ridgeline/tests/network-live.mjs --direct` with the optional native dependency for the latter. The 100 m skill setting and Weapons free apply to automated Larkspur rescue walks only. The default remains Hold fire and 100 feet.

The integrated Node suites cover 269 Studio and 1,018 Commander tests. Compare all ten warmed images and six ground probes against the reference before accepting an environmental change. Use `python3 ghost-studio/test-larkspur-link.py` after a release build to check the field guide, isolated drafts and the saved map in Commander.

### Full-quality WebGL update at `3577d51`

The checks covered 1,012 Commander and 261 Studio model tests. [The terrain browser check](../../ridgeline/tests/terrain-render-browser.mjs) exercises multi-draw, its indexed fallback, the second sun bake, operator shadows, scopes, binoculars, playtest diagnostics and a mid-mission switch to software. Both WebGL paths produced the same ten test images at 1920 × 974. See the [field comparison](PERFORMANCE.md#full-quality-webgl-playtests) for the differences against the original release.

The Chromium suite covered 25 Studio and 50 Commander browser checks. WebKit 26.5 also passed the Studio feature workflow and four WebGL views of the valley at 800 × 450. The latter changed at most 54 of 360,000 pixels against the original on that engine. The offline archive opened directly from disk in WebKit. Firefox could not start its content process in this environment for this update.

The local direct WebRTC run transferred the Larkspur terrain, local grass and water beds and acknowledged a shared rally point in the lake. Both peers completed and replayed all five Iron Junction operations. Rebuilding the standalone apps produced byte-identical copies of both the packaged and the published HTML files.

The release pages exported `ridgeline-playtest-2` from both the full Larkspur Pass and First Light. Confirm that a missing GPU timing has zero samples and null durations. Playtest data stays on the player's device until exported. Keep private reports out of fixtures and releases.

### Terrain and procedural features

The original terrain release (`0b646d5`) passed 1,003 Commander and 261 Studio model tests. The region sweep covered 639 pack and terrain combinations, 15,975 placements and 63,900 terrain and collision checks. The operations sweep checked 1,586 deployments and 82,562 routes across 102 map and template pairs.

[`check-features.mjs`](../check-features.mjs) applies nine consecutive features in three orders on both new landforms, across all ten biomes and two field sizes. It checks suggested quantities, opens each export again and checks paths, three water bodies, retained object counts and generated scenery clear of the water. These 120 maps cover 1,080 applications and 1,639 relocations. On a different field an exact target can be impossible. Keep the preview's shortfall message and area controls.

The same check changes the pack of an already developed valley ten times. Replacing the three planting layers each time gave 1,936 placements, including 27 along banks. The other 61 objects, roads, height edits and water stayed intact. The [full and lighter versions](../examples/larkspur-pass/README.md) have the same 422 trees and patrols. The full example also passed the complete rescue from both starts on Regular by day and night with all nine enemies present. These are scripted routes with squadmates returning fire. Human difficulty and match balance still require playtesting.

A final 2 km tropical field combines 850 trees, two camps, two towns, 64 basins at the maximum radius and 128 local grass circles. Its export reopened identically. The sweep checks the depth of all 126,326 water triangles against the playable terrain and verifies the limits on both layers. Two Commander profiles also transferred this field over the local ordered channel in 14 chunks, deployed and acknowledged input.

All 25 Studio and 49 Commander browser checks passed. [`test-features.py`](../test-features.py) covers grading, replacing a biome, moving and removing grass circles, water, preview, undo and Commander import. This workflow passed in Chromium 156, Firefox 153 and WebKit 26.5 on Linux. The Cinder Lane keyboard test now repeats an interrupted release only after a confirmed squad revive. Both releases retain the existing difficulty and camera defaults.

[Larkspur Pass](../examples/larkspur-pass/README.md) is a version 4 Studio example. Rebuild it with the supplied generator when its recipe or placement rules change. Both variants passed day and night browser deployment. Two Commander profiles transferred the full map in 12 chunks and Light in 10, confirmed identical mission data and acknowledged player input. The full map also passed native direct WebRTC, including matching ground heights across all three basins and both grass circles and a shared rally point in the lake. Both peers completed the five Iron Junction operations and replayed each seed. Use the [performance checks](PERFORMANCE.md) for desktop motion and frame costs.

### Shared asset quality

The combined build with European towns and Cinder Lane (`017ed89`) passed 687 Commander and 127 Studio model tests. The map checks covered 369 terrain and pack combinations, 9,225 placements, 36,900 terrain and collision checks, 1,586 deployments and 82,562 route checks across 102 map and template pairs.

On Cinder Lane, all 21 Basic captures matched `017ed89` byte for byte. These compare seven views and times in each of WebAssembly, JavaScript and WebGL with SwiftShader. High changed the artwork while keeping all projected particle data, eight burning windows, nine fire sites and unit positions identical. Studio kept its fire tour position across quality changes during playback and at both ends of the paused tour.

Both peers completed all five Iron Junction operations and replayed the same seed using direct WebRTC. A High host and Basic guest also passed mission transfer, deployment, handoff, restart and debrief. The two pages shared the saved preference without changing the mission or overwriting unrelated settings in a second tab.

#### Earlier checks against Milestone 6

- For the shared asset update, all 323 Basic PNG captures matched Milestone 6 at `d21b238` byte for byte. High produced a different image in every view. These covered 64 Studio thumbnails, 18 Studio 3D views, 64 individual scenery renders, 26 character, gear and range views, and 151 mission views, including 12 during moving WebGL replays. The 200 Basic equipment and attachment GLBs also matched their previous exports.
- The 18 editor views covered First Light and all 17 templates. Switching tiers preserved the draft and zoom on every map. The mission views included 72 comparisons across all nine regional starters, both pack decoration levels, day and night, and software and WebGL using SwiftShader. These also checked starting positions, fire sites and fixture counts.
- The shared builds passed 650 Commander and 113 Studio model tests, 39 Commander and 15 Studio browser scripts, and the region checker across 369 regional pack and terrain combinations. This included 9,225 generated objects and 36,900 terrain and collision checks.
- A native WebRTC test ran a High host and a Basic guest through a mission transfer, deployment, squad handoff, restart and extraction. Both kept their own tier. See [browser measurements](../../ridgeline/PERFORMANCE.md#basic-and-high-assets) for the performance tradeoffs.
- Each optional [model library](../../ridgeline/tools/library/README.md) passed glTF validation for all 271 GLBs. The equipment uses different material groups in High. Comparing triangles by mounting frame confirmed identical positions and normals for 1,264,612 triangles, with all 148 grip markers preserved. The seven character skeletons, bind matrices and 82 animation clips matched across tiers.
- `python3 ghost-studio/test-assets.py` exercises the two built pages together. It compares all 64 thumbnails, swaps a live perspective both ways, checks history and draft isolation, and verifies that temporary Commander comparisons preserve saved preferences. The [asset quality notes](ARCHITECTURE.md#shared-asset-quality) describe where to add future variants.

### European town update

- The Commander build at `727d616` passed 660 model tests and the isolated pixel suite passed 40 checks. Studio passed 126 model tests after the framing update in `f7dffd4`. The HTML SHA-256 prefixes are `e4b7bb5b35eb` for Commander and `9e39e05d632e` for Studio. Mission versions and the co-op protocol are unchanged from Milestone 7.
- In Chromium, **Find fire** framed all 46 local fires on five maps. In Chromium 156, Firefox 153 and WebKit 26.5 the nine Cinder Lane views were distinct. Cycling back reproduced the first paused frame. Playback, pause and reload preserved the selected wind and did not change the exported map. Tests covered calm air and 7 mph to the east and west.
- The current Commander renderer reproduced 72 full frames from Milestone 3 (`0e08454`). Six missions ran three frames each by day and night in software and WebGL via SwiftShader at 640 × 360. All sampled camera and unit states matched. At both detail levels, 24 frames from the first ember update (`daac68e`) also matched the faster renderer on the same input files.
- Cinder Lane passed four simulated rescues, using both start positions by day and at night. A separate count in Belfry Crossing replayed the same frame with each projected spark removed in turn. Of 478 projections, 225 changed the final image. The [lighting measurements](PERFORMANCE.md#european-town-and-ember-update) distinguish the cost of the added art from the renderer changes.
- A larger Iron Junction sweep used 1,024 seeds per operation in solo and co-op. All 10,240 deployments and 575,488 route checks passed. Each operation produced 1,024 distinct combinations of posts, patrol endpoints and arrival times. The sweep checks valid layouts, leaving combat outcomes to the live tests.
- Ten additional files set different operation and seed defaults. In Chromium, each imported into Studio, matched the corresponding Commander briefing chart, deployed and returned with the draft unchanged.
- Two WebKit 26.5 browser contexts exchanged manual invites on one machine with a temporary loopback STUN service. The game used its own ordered WebRTC channel. Both clients completed a Cinder Lane night rescue with Alpha and Bravo freeing the scout together. The guest received the host’s 7 mph westward wind.
- WebKit also passed all five lobby selections, seed changes, readiness reset, deployment and rejoin. WebKit sometimes logged a data-channel send error when the guest left. The host kept the mission. On Paper Trail seed 42 a new guest resumed at the same position with the search complete, and both players finished the operation. The separate Chromium lobby test used native Node WebRTC peers through a test adapter. Neither helper ships with the game. Separate devices and public connectivity remain unverified.

### Milestone 7

- The Milestone 7 candidate `13888d2` passed 654 Commander and 121 Studio model tests, all 15 Studio and 42 Commander browser scripts and the direct WebRTC suite with `--play`. The legacy editor test exceeded its five-second fixture load deadline on the first pass. It passed unchanged in isolation and the remaining nine scripts passed on resumption.
- The region sweep passed 369 terrain and pack combinations, 9,225 generated objects and 36,900 ground and collision checks. The mission sweep passed 96 map and template pairs, 1,568 deployments and 81,902 route checks, including 128 seeds per Iron Junction scenario. Each scenario produced 128 distinct post and arrival layouts.
- Both Iron Junction and Belfry Crossing exported unchanged, imported into a clean Commander profile, deployed at night and paused. The five scenarios were selectable after import. Firefox 153 and WebKit 26.5 opened the extracted files directly. Managed Chromium 156 blocks local files here, so it used the same bytes on an isolated test origin. External page requests were blocked.
- Milestone 7 added `ridgeline/tests/operation.test.js`, `operation-ui.test.js` and the matching browser scripts. Checks include interrupted searches, two independent actions, timed defense and defeat, alternate victories, checkpoints with active projectiles, reserve units, weather changes, actor handoff, keyboard movement, same-seed replay and narrow displays. Studio’s `test-operations.mjs` and `test-operations.py` check editing, map and 3D placement, metadata, transfer and play.
- A separate simulation exercise supplied ordinary movement, interaction and soldier-switch inputs on Iron Junction. Both direct Paper Trail approaches, six bonus routes and eight alternate Last Freight exits succeeded. Six of ten solo template runs and nineteen of twenty two-squad attempts finished. Combat eliminated the team in the remaining five, including one Veteran co-op run. The exercise checked routes with fixed commands. The results cannot predict player win rates.
- Native local WebRTC covered a simultaneous search and vehicle sabotage, co-op reinforcement, handoff, disconnect, replacement, shared extraction and same-seed restart. Separate sessions exchanged controls, reached victory on both peers and replayed the same seed in all five Iron Junction operations. They took 40, 69, 59, 93 and 95 seconds of simulation time in menu order. Browser tests use an ordered local transport. The large snapshot test used 10,644 of the 15,900 permitted characters.
- A generated narrow-alley case could leave a random start separated from a stage by a corner without a navigation cell. `operation-layout.js` now tests the start against every candidate destination and the patrol against its endpoint. A timed route can budget a walk back through its starting junction. The regression preserves the failing seeds in `tests/operation.test.js`.
- [Performance checks](PERFORMANCE.md#milestone-7-regression-check) include the four existing routes and two new Paper Trail deployments. Use the same renderer throughout a comparison.

### Milestone 6

- Milestone 6 passed 625 Commander and 112 Studio model checks, 39 Commander and 14 Studio browser scripts and the direct WebRTC suite. `test-performance.mjs` and `test-performance.py` cover the optional review, including the camera, overlapping placements, undo and export. In a separate replay, 17 scenarios matched all 300 simulation steps and 42,500 sight and impact queries against Milestone 5. Another 5,000 navigation routes matched exactly, including 3,900 detours.
- A separate 120-frame WebGL submission check measured index data at the API. Over the whole route Timber Line fell from 18.61 to 6.91 MB, both town runs from 2.43 to 0.97 MB and Crossfire from 29.32 to 5.67 MB. See [WebGL submissions](PERFORMANCE.md#webgl-submissions) for vertex data, draws and how to interpret the results.
- Milestone 6 matched all 72 original Milestone 5 regional screenshots byte for byte (nine regions, Basic and High, day and night, software and SwiftShader). The 48 older Milestone 3 checks below also passed. The Studio performance, regional packs and timed rescues passed on Chromium 156, Firefox 153 and WebKit 26.5.
- The Milestone 6 visibility pass matched the submitted lists on 3,750 camera poses. The four performance routes matched 500 worker captures across five paired runs, plus 300 single-thread, 48 diagnostic and 120 WebGL samples. Extra comparisons included the full 1920 × 1080 output on every route, odd-size worker and single-thread output and the JavaScript fallback.

### Milestones 4 and 5

- Milestone 4 merged at `1acb44c` after 576 Commander and 80 Studio model tests, 37 Commander browser scripts and ten Studio browser scripts. Both keyboard objectives, full team WebRTC extractions, all 40 terrain size and base combinations and exported mission transfers passed. Keep the embedded worker URL alive through acknowledgment or cancellation. Immediate release fails in WebKit on disk and HTTPS. See `ridgeline/tests/background.test.js`.
- Milestone 5 merged at `ce92591` and passed 606 Commander and 107 Studio model tests. All 39 Commander and 13 Studio browser scripts passed in Chromium, including the original editor, co-op, Siesta, controller and graphics recovery suites. The pack, catalogue and town rescue suites also passed on Firefox 153 and WebKit 26.5. Headless Firefox used a private PulseAudio output because the host lacks a sound device.
- `ghost-studio/test-belfry.mjs`, `test-regional-doors.mjs` and `test-regions.mjs` check routes for both teams, passage in both directions through 207 entrances in 68 rooms and full mission completions on all nine maps. Basic and High detail share gameplay geometry. The building tests include rotation, scaling, fire through openings and clearance.
- `node ghost-studio/check-regions.mjs` tests all nine packs on the original ground and every combination of eight sizes and five generated bases. The 369 maps passed with 9,225 scattered props and 36,900 comparisons of ground height, collision and concealment across Basic and High. The check also covers metadata, undo, redo, scatter removal and access from both starts.
- `test-catalog.py` checks all 64 thumbnails and places all 64 objects through the release UI. It switches to 3D, exports, imports into a clean Commander profile and deploys at night.
- `test-packs.py` drives regional previews, ruin stages, a second town, scatter, history, save, export and all nine starter drafts. `test-belfry.py` imports the town into Commander, deploys the same map twice and uses keyboard movement and interaction to extract by day and at night. Its sound assertions need a working browser audio output.
- `ridgeline/tests/network-live.mjs --direct` exercises host and guest rescue, intelligence collection and the new day and night streets. `network.test.js` rejects mismatched v4 capabilities. Timber Line uses 3,057 records including 20 opponents on a 512 m map and transferred in full between local peers.
- `ridgeline/tests/ground-regions-browser.mjs` and `fire-browser.mjs` compare actual frames on JavaScript, Wasm and SwiftShader WebGL. The comparisons include worker splits, changes of scene, quality, thermal optics, coast, road surfaces and earthworks. The same Belfry Crossing layout gives 124 automatic fixtures and 16 local fires at night. A single High hedge now has two end panels, keeping the foliage indices in complete groups of four.
- Additional release checks loaded all 72 map, detail, time and renderer combinations in Chromium software and WebGL. WebKit exported and launched Belfry Crossing at night from disk. Firefox did the same with Timber Line. With external requests blocked, Chromium saved the town in Studio and deployed it from the Commander library using one origin.
- Against Milestone 3 at `0e08454`, all 48 sampled frames matched exactly on the same host. The comparison used the whole 640 × 360 buffer at deployment and after two movement inputs, on First Light, Pine Hollow, Siesta and Rimrock Pass at both times of day in software and SwiftShader WebGL. Unit positions, headings, health and alert values matched too.

## Limits and next steps

- Cases A–C follow file order. Moving an earlier desk moves its case. Deleting it can promote another. Active cases require more than 6.7 m between search points. The retained prisoner marker becomes active again on rescue. The original Siesta operation and Sierra Seca range rely on trusted code. Editable practice maps reuse their rescue data.
- A sky selection leaves the ground, audio and gameplay alone. Visibility is visual and can change by stage. Time of day is set at deployment. Playtest steep entrances and approach routes. A valid nav path cannot guarantee a specific squad formation or stealth outcome.
- Scenery has no hard local limit. Start with small patches or 1,500 additions on a 2 km map. Large previews can take time and exceed storage quota. Export backups. Files over 512 KiB require confirmation. Co-op budgets are 66,000 UTF-16 units for v1 and 165,000 for v2–5. Both peers need matching capabilities. Guard and patrol slots total 20. Physical controllers, physical GPUs, Xbox Edge, matchmaking and distinct home networks have not been verified here.
- Only ground floors are walkable. Roofs and upper storeys contribute to silhouettes and shot blocking. Placed jeeps are drivable. Trucks and armored carriers are static. The sea is outside the northern boundary. Fire changes light, appearance and sound without damaging people or buildings. Turning off electrical fixtures leaves independent fires available.
- Operation seeds reproduce the selected layout, conditions, equipment and scheduled arrivals. Live combat, blocked arrivals and player decisions can change the outcome. Solo retry restores the latest stage in the current run. There are no saved checkpoints across sessions or mid-stage rewinds for online partners.
- The assigned roadmap ends here. Follow the [maintenance prompt](NEXT_SESSION_PROMPT.md) for later changes. Keep the fixed routes unchanged for performance and image comparisons.
