# Battlefield performance checks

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

## Reproduce the runs

Use Node 24 and Chromium. Run from `ridgeline/` with the dependencies installed by `npm ci`. Set `CHROMIUM` to the executable if Chromium is elsewhere. The profile runner loads only the local QA build. It writes its results under ignored `reports/` folders.

```sh
npm run build:qa
node tests/profile-battlefields.mjs --backend worker --out reports/gameplay
node tests/profile-battlefields.mjs --backend cpu --out reports/single
node tests/profile-battlefields.mjs --backend cpu --diagnose --frames 144 --warmup 30 --out reports/traces
node tests/profile-battlefields.mjs --backend gpu --swiftshader --frames 120 --warmup 12 --out reports/webgl
```

To compare revisions, build the QA page in each checkout. Use the same profile script in this checkout with `--file /absolute/path/to/other/ridgeline/tests/fixture.html` and another output directory for the reference. Add `--compare reports/reference` to the matching candidate command. The runner compares the scenario and input digest, final state, sampled camera, unit positions, health, ammo, alert and full RGBA checksums every 12 frames. Run one benchmark at a time on the same machine. Use `--repeat 3` for repeated runs, `--scenes town,fire` for a subset and `--backend js` to exercise the non-Wasm fallback.

- [Scenarios](../../ridgeline/tests/battlefield-scenarios.mjs) load Timber Line and Belfry Crossing as authored. Day and night use identical town data. Crossfire is a deterministic two-kilometre test map with both squads, 20 hostiles, moving patrols, gunfire, cover and surrounding forest. Both leaders issue ordinary inputs in a local cooperative simulation. Transport is tested separately over WebRTC.
- [Runner](../../ridgeline/tests/profile-battlefields.mjs) launches a fresh Chromium process per scenario. [In-page probes](../../ridgeline/tests/profile-page.mjs) drive the normal update, simulation, draw, worker completion and HUD. One tick per frame at 30 Hz keeps all builds on the same path even on a slow host. Warm-up ends with a mission restart, keeping the static scene and resetting soldiers, orders and combat. The camera moves throughout. No adaptive resolution. Regular difficulty, 67° field of view, default squad, zero wind and muted audio. Software uses four reported logical processors for the worker run and two for the single-thread run. The selected graphics quality, physical pixel count and live mission status are checked during the route.
- FPS is 1,000 divided by mean frame time in ms. The 1% low uses the mean of the slowest 1%, rounded up to a whole frame. Percentiles use nearest rank. Deployment begins after page initialization. First draw includes map validation, construction, asset readiness and a complete render. Script-to-browser transfer of the HTML, checksums, screenshots, disk output and controlled pauses between batches are outside the frame measurements.
- The raw reports include frame times, step and render costs, draw counters, submitted triangles, particles, browser process and main-thread CPU times, V8 heap and backing stores, Linux RSS by browser process type and Wasm memory. RSS can include shared and uncollected allocations. Neither process memory nor texture counts measure dedicated VRAM. Diagnostic runs add method timings, Chromium garbage-collection events and V8 CPU sampling for JavaScript and Wasm, with separate deployment and gameplay profiles. Nested measurements overlap. Open the `.cpuprofile` files in DevTools. Use uninstrumented runs to compare throughput.
- WebGL tests use a one-pixel readback after each frame to include queued work. Disjoint timer queries sample the draw independently when available. SwiftShader is a software implementation of WebGL. These figures cannot predict a physical GPU's throughput. On a GPU host omit `--swiftshader` and check the reported driver. For a real-time check, the original release benchmark remains available with `npm run benchmark -- --quality native --backend cpu --lock`.
