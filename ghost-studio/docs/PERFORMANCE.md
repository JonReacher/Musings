# Battlefield performance checks

For the current [Basic and High asset comparison](../../ridgeline/PERFORMANCE.md#basic-and-high-assets), see the Commander audit. It covers adaptive play, fixed-resolution runs, regional scenery and WebGL draw counts. The results below document the earlier performance work and the original mission layouts used as references.

## Baseline and targets

The starting point is the Milestone 5 merge `ce92591d790be66b1a86fb6069b55bf249281d43`. Both standalone pages were verified against the live site. The QA fixture rebuilt in a detached checkout was byte-identical to the one used for regression tests. No gameplay or renderer changes preceded the baseline.

The first fixed-workload run used the High · Fast software path with its scenery worker, 960 × 540 physical pixels, 40 warm-up frames and 300 measured frames per scene. These are uncapped frame costs on a shared Linux host with four CPU cores of quota. A display, input device or vertical sync can limit delivered frame rate further.

| Scenario | Mission records | Actors | Average FPS | 1% low FPS | Mean ms | p95 ms | p99 ms | First draw with assets, s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 3,057 | 26 | 45.27 | 23.80 | 22.09 | 27.89 | 36.86 | 3.05 |
| Belfry Crossing, day | 550 | 16 | 42.21 | 9.94 | 23.69 | 30.28 | 42.63 | 1.74 |
| Belfry Crossing, night | 550 | 16 | 18.94 | 7.00 | 52.79 | 72.76 | 97.16 | 5.66 |
| Crossfire | 4,236 | 31 | 34.26 | 6.08 | 29.19 | 39.99 | 84.69 | 5.55 |

Separate Chromium CPU profiles and instrumentation in the single-threaded software path identified three priorities.

- Night lighting, fire light and fire sprites took 13.2, 12.7 and 6.2 ms per frame respectively on the approach to the church. The night bake spent most of its time on static occluders. Aim to save at least 6 ms from the night mean and a quarter of its cold start time.
- Most frames ran a simulation step in under a millisecond. The first detailed line-of-sight or shot queries were expensive. Step 224 took 180 ms by day and 138 ms at night. Crossfire's first step took 263 ms. Aim to keep these individual steps below one 33 ms simulation interval, retaining all perception and collision checks.
- In the first 144 frames, background meshes took 27.2 ms per forest frame, 26.1 ms in town and 22.9 ms in battle without the worker. In town 18.3 ms went to static objects. Ground took 10.7 ms in the forest and 11.4 ms in battle. Prioritize avoidable work on hidden surfaces and memory during scene construction. Seek at least 2 ms off a typical 22–29 ms daytime frame or comparable improvements in consistency and loading.

## Results

The arrows in this section run from Milestone 5 to Milestone 6. Chromium 156.0.8078.79 on Linux x64, Intel Xeon Platinum 8573C with a quota of four CPU cores. The two QA builds came from `ce92591` and `c910581`. Each result below uses identical scenarios, inputs, timing rules and quality. Each worker figure is the median of the corresponding statistic in five runs per build. The first reference preceded all changes. Four more pairs alternated the build order on the same host.

| Route | Average FPS | 1% low FPS | Mean ms | p95 ms | p99 ms | Slowest step ms |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 40.62 → 42.57 | 12.85 → 14.80 | 24.62 → 23.49 | 34.85 → 29.84 | 49.47 → 58.51 | 18.29 → 1.40 |
| Belfry by day | 42.21 → 47.91 | 8.45 → 14.81 | 23.69 → 20.87 | 30.27 → 28.13 | 54.60 → 41.23 | 122.04 → 0.88 |
| Belfry at night | 18.85 → 26.42 | 6.11 → 9.53 | 53.06 → 37.85 | 74.17 → 53.26 | 115.78 → 70.08 | 137.55 → 1.66 |
| Crossfire | 32.59 → 40.46 | 6.08 → 13.55 | 30.69 → 24.71 | 39.98 → 32.02 | 71.06 → 60.43 | 262.53 → 3.83 |

Average FPS varied across trials. The ranges were Timber Line 34.9–45.3 → 38.9–48.6, Belfry by day 39.2–46.6 → 45.2–51.8, Belfry at night 18.4–19.3 → 25.2–27.6, Crossfire 29.0–35.2 → 36.4–49.4. Treat narrow differences as inconclusive. The 1% low for a 300-frame run depends on just three frames.

The night route saved 15.21 ms per frame and 53% on the initial load. Daytime town and battle frames saved 2.82 and 5.97 ms on average. Forest frames saved 1.12 ms, short of the 2 ms target. The forest reached its first draw 22% sooner and improved at the 95th percentile, though the 99th percentile worsened. Daytime town loading increased by 50 ms.

Across five worker runs the specific simulation stalls identified at baseline all fell below 2 ms. These were the first detailed sight or impact checks in town and Crossfire and the first A* search at frame 121 in the forest. One of the 6,000 measured game steps still exceeded 33 ms, at frame 85 of Crossfire run five (48.06 ms). No pacing or AI rates changed. The slowest game step column excludes rendering.

### Loading, CPU and memory

| Route | Setup s | Assets ready s | First draw s | Restart ms | Main CPU ms/frame | All CPU ms/frame |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 1.39 → 0.93 | 1.47 → 1.03 | 2.24 → 1.74 | 42.3 → 29.9 | 24.7 → 23.2 | 44.9 → 42.8 |
| Belfry by day | 1.04 → 1.03 | 1.10 → 1.08 | 1.74 → 1.79 | 16.1 → 12.6 | 24.0 → 20.9 | 44.9 → 38.4 |
| Belfry at night | 4.14 → 1.44 | 4.20 → 1.52 | 5.61 → 2.63 | 16.5 → 11.9 | 53.3 → 35.4 | 76.0 → 64.2 |
| Crossfire | 4.13 → 3.13 | 4.19 → 3.23 | 5.33 → 3.76 | 366.6 → 137.9 | 29.9 → 25.3 | 54.5 → 45.8 |

Setup, asset readiness and first draw are cumulative from deployment. A restart builds fresh mission state for an unchanged scene. CPU time includes work from multiple threads and can exceed elapsed time.

| Route | V8 heap MiB | Backing stores MiB | Renderer RSS MiB | Worker Wasm MiB | Draws/frame | Triangles/frame |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 34.4 → 38.2 | 154.0 → 159.6 | 903 → 736 | 69.1 → 69.1 | 202.9 → 202.6 | 246,834 → 246,425 |
| Belfry by day | 26.3 → 29.7 | 135.7 → 139.9 | 744 → 663 | 68.1 → 68.1 | 86.3 → 86.3 | 224,393 → 224,300 |
| Belfry at night | 27.4 → 33.7 | 172.0 → 176.1 | 807 → 788 | 68.3 → 100.3 | 86.4 → 86.3 | 225,816 → 225,690 |
| Crossfire | 557.4 → 64.1 | 525.7 → 374.1 | 1,556 → 1,000 | 67.9 → 67.6 | 233.9 → 233.9 | 390,709 → 390,709 |

Heap, backing store and renderer RSS are snapshots immediately before the measured route. Worker Wasm is linear memory after the run. These quantities overlap. Resident memory includes browser allocations and can change after collection. The worker counts each submitted mesh once. The split location varies with thread timing and can affect the counts for newly encountered meshes. The comparisons below also cover a fixed single-threaded path.

On Crossfire the median renderer RSS dropped by 557 MiB. There are tradeoffs on smaller scenes. The game prepares exact collision earlier, keeping some extra buffers and objects alive before the first sight check. Night lighting uses 32 MiB more worker memory on the town route. Setup GC fell on all four traced routes. Gameplay GC improved most on Crossfire and changed little on the other three.

### Single-threaded software and diagnostics

| Route | Average FPS | 1% low FPS | p95 ms | Draws/frame | Triangles/frame |
| --- |  ---: | ---: | ---: | ---: | ---: |
| Timber Line | 32.62 → 39.00 | 10.22 → 11.21 | 41.0 → 32.5 | 201.1 → 201.1 | 244,230 → 244,230 |
| Belfry by day | 34.22 → 40.89 | 6.94 → 15.63 | 35.9 → 31.8 | 84.0 → 84.0 | 220,857 → 220,857 |
| Belfry at night | 18.33 → 21.54 | 8.04 → 10.04 | 69.6 → 63.2 | 84.0 → 84.0 | 222,233 → 222,233 |
| Crossfire | 29.62 → 39.13 | 5.79 → 13.88 | 41.0 → 31.5 | 233.8 → 233.8 | 390,553 → 390,553 |

All four single-threaded routes gained in median FPS, 1% low and p95 with the same geometry counts. On the first night run alone, the 1% low went from 8.46 to 7.27 FPS. The next two candidate runs reached 10.04 and 11.50 FPS. Examine the distribution before drawing a conclusion from any one replay.

The 300-frame results use the median of three single-threaded runs per build. The following 144-frame diagnostics ran once per build. Only the diagnostics collect traces. JavaScript and Wasm costs are sampled times per frame. GC columns show total collection times in each measured phase. The 144-frame route misses the first long town sight check at frame 224, so use the full-length route to judge that stall.

| Route | JS ms/frame | Wasm ms/frame | Setup GC ms | Play GC ms | Play GC events |
| --- |  ---: | ---: | ---: | ---: | ---: |
| Timber Line | 4.64 → 3.88 | 31.27 → 24.10 | 219.5 → 70.4 | 13.6 → 17.3 | 7 → 8 |
| Belfry by day | 2.95 → 2.99 | 29.57 → 23.58 | 131.5 → 84.4 | 20.2 → 20.4 | 8 → 15 |
| Belfry at night | 4.52 → 4.36 | 61.02 → 49.62 | 124.7 → 60.8 | 15.5 → 16.0 | 8 → 16 |
| Crossfire | 8.57 → 6.53 | 27.96 → 23.59 | 920.1 → 147.7 | 111.0 → 15.4 | 12 → 9 |

The probes below measure ms per frame within gameplay. They include nested calls. Traces include height, sight or projectile tests. Movement uses the existing padded obstacles.

| Route | Squad AI | Guard AI | Move | Trace | Ground | Static props |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 0.376 → 0.106 | 0.083 → 0.077 | 0.039 → 0.042 | 0.005 → 0.006 | 10.70 → 6.35 | 9.16 → 7.58 |
| Belfry by day | 0.150 → 0.118 | 0.047 → 0.050 | 0.048 → 0.038 | 0.006 → 0.006 | 6.53 → 3.69 | 18.33 → 15.54 |
| Belfry at night | 0.174 → 0.127 | 0.060 → 0.058 | 0.032 → 0.039 | 0.011 → 0.007 | 6.38 → 3.81 | 17.70 → 17.06 |
| Crossfire | 0.284 → 0.305 | 0.212 → 0.178 | 0.027 → 0.030 | 2.133 → 0.255 | 11.35 → 7.55 | 8.24 → 7.61 |

On the burning town approach the isolated costs in ms per frame were 13.21 → 9.29 for moonlight, 12.72 → 9.81 for firelight and 6.22 → 5.16 for the fire sprites. The worker path can share the first two passes after compositing the foreground.

### WebGL under emulation

These figures use the median of three separate 120-frame runs per version under ANGLE SwiftShader. A timer query estimates time inside the emulated graphics pipeline. The frame measurements also include the synchronizing readback. Neither is a hardware GPU test.

| Route | Average FPS | 1% low FPS | p95 ms | GPU timer median ms | Draws/frame | Triangles/frame |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 3.046 → 3.156 | 1.48 → 1.65 | 489.7 → 472.6 | 286.2 → 289.8 | 198.2 → 197.6 | 270,139 → 265,343 |
| Belfry by day | 1.731 → 1.733 | 1.13 → 1.10 | 743.6 → 779.4 | 542.7 → 554.2 | 96.1 → 96.1 | 280,959 → 280,959 |
| Belfry at night | 1.531 → 1.469 | 0.99 → 1.00 | 830.3 → 870.7 | 635.1 → 635.5 | 98.1 → 98.1 | 283,318 → 283,318 |
| Crossfire | 2.847 → 3.015 | 1.45 → 1.54 | 531.8 → 532.4 | 306.5 → 293.5 | 222.1 → 220.5 | 433,024 → 419,712 |

| Route | Queries/run | p95 GPU timer ms | Geometries | Textures | Renderer RSS MiB | GPU process RSS MiB |
| --- |  ---: | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 19 → 19 | 428.3 → 353.3 | 869 → 869 | 17 → 17 | 717 → 532 | 383 → 383 |
| Belfry by day | 19 → 19 | 635.0 → 652.5 | 256 → 256 | 18 → 18 | 628 → 462 | 376 → 378 |
| Belfry at night | 19 → 19 | 730.1 → 855.0 | 258 → 258 | 22 → 22 | 668 → 488 | 406 → 406 |
| Crossfire | 19 → 19 | 419.9 → 440.2 | 4,716 → 4,716 | 16 → 16 | 1,325 → 780 | 575 → 573 |

The browser supplied texture and geometry counts and process resident memory. Geometry and texture counts come from the end of the route. Process memory is measured just before the route. The timer samples a subset of frames. Dedicated GPU memory was unavailable. Use the non-SwiftShader command on a hardware host to measure that driver. The physical Xbox Edge and laptop checks still require those devices.

WebGL under emulation gained 3.6% on the forest and 5.9% on the large battle. The town stayed within 0.2% by day and **lost 4.0% at night**. In that night case mean time waiting for synchronized readback went from 644 to 672 ms per frame. Median GPU timer samples stayed near 635 ms, but p95 rose. Individual M6 runs spanned 1.388–1.542 FPS against 1.511–1.534 FPS on M5. No disjoint samples were reported. This run forced WebGL. The ordinary automatic renderer avoids recognized emulated drivers. Check this case on a physical GPU before drawing a hardware conclusion.

### WebGL submissions

The following measurements use a separate WebGL replay. Chromium counted uploads at the WebGL 2 API throughout the same 120-frame routes, after warm-up. We verified the images and game state again with those counters active. Index data chooses which vertices make up the triangles. Other vertex data includes moving people, equipment and effects. The totals below describe bytes submitted by the game. They cannot establish physical bus traffic or dedicated GPU memory use.

| Route | Index MB | Vertex MB | Buffer updates | Draws | useProgram calls |
| --- | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 18.61 → 6.91 | 29.93 → 29.93 | 1,442 → 1,442 | 23,788 → 23,714 | 1,696 → 1,696 |
| Belfry by day | 2.43 → 0.97 | 30.92 → 30.92 | 2,030 → 2,030 | 11,532 → 11,532 | 1,683 → 1,683 |
| Belfry at night | 2.43 → 0.97 | 33.01 → 33.01 | 2,150 → 2,150 | 11,772 → 11,772 | 1,923 → 1,923 |
| Crossfire | 29.32 → 5.67 | 106.73 → 106.73 | 4,615 → 4,615 | 26,650 → 26,455 | 1,713 → 1,713 |

The visible index prefix reduced index uploads by 63% in the forest, 60% in town and 81% in battle. Vertex uploads and the number of buffer updates stayed the same. In the town, the two versions submitted the same number of draws and shader changes. The saved 1.47 MB of index data across the entire approach is small compared with the cost of drawing and waiting for the emulated driver.

## Reproduce the runs

Use Node 24 and Chromium. Run from `ridgeline/` with the dependencies installed by `npm ci`. Set `CHROMIUM` to the executable if Chromium is elsewhere. The profile runner loads only the local QA build. It writes its results under ignored `reports/` folders.

```sh
npm run build:qa
node tests/profile-battlefields.mjs --backend worker --assets basic --out reports/gameplay
node tests/profile-battlefields.mjs --backend worker --assets high --out reports/high
node tests/profile-battlefields.mjs --backend cpu --out reports/single
node tests/profile-battlefields.mjs --backend cpu --diagnose --frames 144 --warmup 30 --out reports/traces
node tests/profile-battlefields.mjs --backend gpu --swiftshader --frames 120 --warmup 12 --out reports/webgl
```

The original Milestone 6 results use what is now **Basic**. Use `--assets basic` on both builds when comparing against an older release. The default is now `--assets high`. Compare the timing summaries across tiers with the same pack settings. Their images differ by design. The [asset measurements](../../ridgeline/PERFORMANCE.md#basic-and-high-assets) include adaptive resolution and fixed-size runs.

To compare revisions, build the QA page in each checkout. Use the same profile script in this checkout with `--file /absolute/path/to/other/ridgeline/tests/fixture.html` and another output directory for the reference. Add `--compare reports/reference` to the matching candidate command. The runner compares the scenario and input digest, final state, sampled camera, unit positions, health, ammo, alert and full RGBA checksums every 12 frames. Run one benchmark at a time on the same machine. Use `--repeat 3` for repeated runs, `--scenes town,fire` for a subset and `--backend js` to exercise the non-Wasm fallback.

On Node 24.2 or newer, [compare repeated runs](../../ridgeline/tests/compare-battlefields.mjs) with `node tests/compare-battlefields.mjs reports/reference reports/gameplay`. Use the same `--repeat` value on both builds. For interleaved trials, append more pairs of before and after folders. The command checks inputs, host, driver, captured frames and game state against the first reference before printing Markdown tables of medians. Keep the same fixture for all runs on each side.

For a separate set of lossless images add `--pictures 12,84,156,228,300` to both 300-frame commands. Use the resulting PNG files for direct comparisons. Capturing images can affect later frame times through allocation and collection. Keep these replays separate from the timing sample. The software and WebGL captures use the same scene buffer as the checksums and omit the separate HUD. Choose multiples of 12 or the final frame.

- [Scenarios](../../ridgeline/tests/battlefield-scenarios.mjs) load Timber Line and Belfry Crossing as authored. Day and night use identical town data. Crossfire is a deterministic two-kilometre test map with both squads, 20 hostiles, moving patrols, gunfire, cover and surrounding forest. Both leaders issue ordinary inputs in a local cooperative simulation. Transport is tested separately over WebRTC.
- [Runner](../../ridgeline/tests/profile-battlefields.mjs) launches a fresh Chromium process per scenario. [In-page probes](../../ridgeline/tests/profile-page.mjs) drive the normal update, simulation, draw, worker completion and HUD. One tick per frame at 30 Hz keeps all builds on the same path even on a slow host. Warm-up ends with a mission restart, keeping the static scene and resetting soldiers, orders and combat. The camera moves throughout. No adaptive resolution. Regular difficulty, 67° field of view, default squad, zero wind and muted audio. Software uses four reported logical processors for the worker run and two for the single-thread run. The selected graphics quality, physical pixel count and live mission status are checked during the route.
- FPS is 1,000 divided by mean frame time in ms. The 1% low uses the mean of the slowest 1%, rounded up to a whole frame. Percentiles use nearest rank. Deployment begins after page initialization. First draw includes map validation, construction, asset readiness and a complete render. Script-to-browser transfer of the HTML, checksums, screenshots, disk output and controlled pauses between batches are outside the frame measurements.
- The raw reports include frame times, step and render costs, draw counters, submitted triangles, particles, browser process and main-thread CPU times, V8 heap and backing stores, Linux RSS by browser process type and Wasm memory. RSS can include shared and uncollected allocations. Neither process memory nor texture counts measure dedicated VRAM. Diagnostic runs add method timings, Chromium garbage-collection events and V8 CPU sampling for JavaScript and Wasm, with separate deployment and gameplay profiles. Nested measurements overlap. Open the `.cpuprofile` files in DevTools. Use uninstrumented runs to compare throughput.
- WebGL tests use a one-pixel readback after each frame to include queued work. Disjoint timer queries sample the draw independently when available. SwiftShader is a software implementation of WebGL. These figures cannot predict a physical GPU's throughput. On a GPU host omit `--swiftshader` and check the reported driver. For a real-time check, the original release benchmark remains available with `npm run benchmark -- --quality native --backend cpu --lock`.

## Changes to the game

- **Deployment.** The marker and route checks return a validated world. Play reuses its grid. The exact impact and sight geometry is built with reusable scratch arrays before the first shot. Unchanged restarts reuse these static groups. This moves work into loading and can cost memory on an empty route where the player never shoots. A changed layout builds new groups.
- **Navigation.** Each 1,024-cell page of A* search scratch occupies 10 KiB. One short detour around a cabin on the 2 km terrain touched 23 pages, or 235,520 bytes. The old work arrays occupied 68,000,000 bytes. Both versions also keep a walk mask and, when needed, connected areas and a frontier. A search that explores the whole map can still grow substantially.
- **Scenery.** Bounded typed pages replace growing lists of boxed values while building scenery. The final geometry keeps its precision, colours, order, material data and normals. The 2 km scene had 4,494 static meshes, 3,779,868 vertices and 190,064,904 bytes of finished attribute and index buffers in both builds. Three alternating component trials reduced median static assembly from 2.54 to 1.77 seconds. Separate Node process peak resident memory was 938 versus 507 MB. These component trials exclude the rest of the game.
- **Visibility and transfers.** The existing frustum and wall tests reject whole 108 m areas when possible. Interior batches retain their own bounds. The main thread and worker split at a projected plane, reuse the scene packet and skip fully hidden meshes. Near-plane clipping remains local. WebGL excludes offscreen terrain tiles, sends the visible prefix of reordered foliage indices and restores the full permutation for static sun shadows.
- **Light and surfaces.** Reuse horizontal wall intervals for all five lighting heights. The software worker can process the upper rows of light and fire after foreground compositing. It caches a second copy of the light fields. A timeout leaves those rows for local completion. The portable Wasm and JavaScript paths still work without a worker. The SIMD path handles four terrain samples together, retaining both colour truncations, road profiles and cliff flags. Transparent sprite margins are skipped using a table derived from the original atlas.
- **Studio.** The optional review uses overlapping 54 m squares and flat-ground samples for each kind of prop. The estimates follow the local asset tier, including near fittings and the corresponding foliage layers. They exclude alternate distant meshes. The last rendered 3D frame shows the actual work for that camera. The base colour and relief sheets occupy 11.25 MiB before mipmaps. High retains them and adds 9 MiB of developed colour and 4 MiB of painted details. These figures exclude browser and renderer copies. Export preserves placements, source metadata and pack decoration. The local tier, visibility, navigation, exact collision and light caches stay out of mission JSON.

## Fidelity and recovery

- In 96 timed routes over 23,232 measured frames, all 968 sampled candidate images and game states matched the original, as did the final states. Each sample covers the whole scene buffer, separate from the HUD. In an independent replay, 20 full PNG pairs matched byte for byte. Decoding all 40 files reproduced their raw pixel checksums.

- Across both renderers the 72 Milestone 5 regional screenshots matched byte for byte. They cover nine maps, Basic and High detail, day and night. A separate comparison checked 48 complete frames and actor states against Milestone 3 on First Light, Pine Hollow, Siesta and Rimrock Pass. The four performance routes also matched at 1920 × 1080 with the software worker. Checks of odd viewport sizes and JavaScript fallback covered additional projection and scanline boundaries.
- In one Chromium tab, four cycles through all four routes with a restart on each produced 32 matching captures, one worker per active scene and none after disposal. After garbage collection, backing store sizes for each route were unchanged from the second to the fourth cycle. This is a bounded check. Wasm memory can stay at its high-water mark for the renderer's lifetime.
- If the worker takes over 250 ms to reply, the existing timeout can leave that scene running on the main thread. This happened once during concurrent stress testing. The same test passed in all 16 loads without that contention. Deliberately dropping replies during forest and burning-town scenery draws still gave matching captures. The next map started a new worker. `tests/fire-browser.mjs` also drops a reply in the second, lighting pass and compares the resulting buffer.
- In 1,250 camera poses per scene, the visible mesh lists and ordered foliage matched on Timber Line, Belfry Crossing and Crossfire. On the 2 km map the number of bounding-box tests fell from 9,893,750 to 2,143,032. Requested foliage index transfers fell from 97.7 to 5.4 MB over that route. Drivers can merge transfers or choose to copy a whole buffer.

## Options considered

- [Three.js](https://github.com/mrdoob/three.js) ([MIT](https://github.com/mrdoob/three.js/blob/dev/LICENSE)) already batches static objects with shared materials and uses instancing for effects and contact shadows. Buildings have individual damage, furnishings, lighting and terrain fit. Retaining the existing tile and room batches addresses the measured CPU allocation cost without adding a separate instancing pipeline.
- [meshoptimizer](https://github.com/zeux/meshoptimizer) ([MIT](https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md)) and [glTF Transform](https://github.com/donmccurdy/glTF-Transform) ([MIT](https://github.com/donmccurdy/glTF-Transform/blob/main/LICENSE.md)) would be relevant to an imported mesh pipeline. These environments are constructed procedurally. Reordering faces would also affect tied depth values, material lookup and the software rasterizer.
- [KTX-Software](https://github.com/KhronosGroup/KTX-Software) ([generally Apache 2.0 with third-party exceptions](https://github.com/KhronosGroup/KTX-Software/blob/main/LICENSE.md)) and [Basis Universal](https://github.com/BinomialLLC/basis_universal) ([Apache 2.0](https://github.com/BinomialLLC/basis_universal/blob/master/LICENSE)) would require new compressed inputs and decoding for the CPU renderer. Existing photographs, shared atlases and mip chains remain in place.
- [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) ([MIT](https://github.com/gkjohnson/three-mesh-bvh/blob/master/LICENSE)) can accelerate general triangle queries. Here the first long query was building the world. Existing spatial cells, exact boxes, triangle groups and the new coarse bounds cover the measured cases. Ordinary movement and perception were inexpensive between spikes. AI cadence, physics and population remain unchanged.
- [Spector.js](https://github.com/BabylonJS/Spector.js) ([MIT](https://github.com/BabylonJS/Spector.js/blob/master/LICENSE.txt)) would help investigate a specific GPU command stream. Browser CPU profiles, GC traces, renderer counters, driver information and disjoint timer queries provided the needed evidence here. A hardware device check is still useful. No new dependencies, WebGPU requirement, shader variant, background server or streaming boundary were introduced.

## Milestone 7 regression check

The comparison uses the Milestone 6 merge `d21b238` and the operations implementation `c552189`. A fresh cloud session changed the host conditions, including absolute frame times. Compare only columns in the same table. Both QA versions ran in Chromium 156 with High · Fast software, 960 × 540 pixels, 40 warm-up and 300 measured frames. The four original inputs and maps stayed unchanged. Each worker run exposed four logical processors. The single-thread check used the same output settings with the scenery worker off.

Each arrow shows average FPS from Milestone 6 to 7. For full runs each side is the median of three complete runs with alternating build order. The second and third comparisons kept both browsers open and alternated the first build every 12 frames. In the third column both ran on the same logical CPU in turn.

| Route | Full runs, worker | Interleaved, worker | Interleaved, one CPU |
| --- | ---: | ---: | ---: |
| Timber Line | 23.41 → 16.06 | 25.14 → 20.87 | 30.18 → 29.98 |
| Belfry by day | 20.97 → 18.54 | 21.27 → 21.04 | 36.44 → 35.69 |
| Belfry at night | 12.80 → 9.88 | 13.04 → 12.24 | 20.17 → 20.40 |
| Crossfire | 20.84 → 19.57 | 22.18 → 16.37 | 27.61 → 29.91 |

Across 12,000 timed frames, all 500 paired checks of full-frame checksums, actors, camera and mission state matched. Worker rates were lower in all four medians. They also varied widely on a shared host. For example, the same new nighttime build ran at 9.5–15.2 FPS and the unchanged forest baseline at 15.4–24.9 FPS. The single-CPU comparison ranged from 2.1% slower to 8.3% faster. Mean simulation times with one CPU stayed below 0.85 ms. A repeat on target hardware is warranted before attributing a worker throughput change to the update.

### Recheck on the release build

A second test compared `d21b238` with `13888d2` after the route validation fix. Both clients used the same pair of logical CPUs. One client ran 12 frames at a time. Each block reversed the order. Each scene ran twice with a fresh browser for each build, reversing which build went first on the second run. The table shows the midpoint for each statistic. CPU time covers all Chromium processes during the timed blocks, including the worker.

| Route | FPS | 1% low FPS | p95 ms | CPU ms per frame | Simulation ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 26.50 → 27.48 | 11.26 → 10.85 | 53.97 → 55.06 | 54.83 → 54.08 | 0.256 → 0.293 |
| Belfry by day | 28.16 → 27.95 | 10.43 → 7.84 | 53.39 → 50.44 | 52.42 → 52.98 | 0.319 → 0.349 |
| Belfry at night | 14.62 → 14.61 | 6.47 → 5.96 | 96.09 → 96.36 | 97.20 → 97.73 | 0.427 → 0.411 |
| Crossfire | 21.45 → 21.61 | 6.06 → 5.06 | 79.71 → 71.97 | 66.08 → 67.37 | 1.124 → 1.194 |

All 200 image and state comparisons matched over 4,800 additional frames. Average rates were within 4% of the previous build and total CPU times within 2%. The slowest 1% of frames still ran more slowly on all four routes. Here that statistic uses only three frames per trial. Linux reported 48–56% steal time on one logical CPU and 7–14% on the other.

Two further nighttime attempts reverted to local rendering and were excluded from the worker table. In one, the older build lost its worker after a 350 ms frame and used it for 39% of the run. The newer build used it for 99.7%. All 25 sampled images and states in that pair matched. Use the worker counters and check the slow frames when repeating these tests.

### Two deployments on Iron Junction

From `ridgeline/`, run `node tests/profile-battlefields.mjs --backend worker --scenes ledger,blackout --out reports/operations`. Both routes use Paper Trail on the same 834-record map. The player moves 32 m, starts the desk search, scans the street and heads towards the warehouse. Both reached stage two and 80 m visibility by frame 240. The worker contributed on 299 of 300 frames in each run.

| Deployment | Slots including reserves | FPS | 1% low FPS | Mean frame ms | Mean simulation ms | p95 ms | First draw s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Day, solo, seed 42 | 9 | 20.12 | 7.77 | 49.69 | 0.38 | 85.89 | 4.87 |
| Night, two squads, seed 0 | 16 | 9.77 | 5.46 | 102.41 | 0.67 | 137.61 | 8.01 |

These are single runs of different workloads. The second includes a simulated partner, 173 fixtures and 19 fires. It averaged 392 projected particles and 336,444 submitted triangles. Rendering took 98.96 ms on average. A busy burning junction can still run slowly on a CPU. The timing test excludes network transport. The native WebRTC check covers actual control and state exchange separately.
