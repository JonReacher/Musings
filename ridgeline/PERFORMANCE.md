# Ghost Commander performance audit

For the fixed-input forest, urban, burning night and two-squad trials, see [Battlefield performance checks](../ghost-studio/docs/PERFORMANCE.md). They use the same portable mission format and a separate QA fixture. The built-in test below remains available in the release.

The built-in v0.7 benchmark runs the same First Light rescue with five M4A1s on every device. Saved role and Armory preferences have no effect on this route. To check a custom lineup in a mission, deploy it in the editor playtest and use **Save stats** in the field menu.

## Full-quality WebGL playtests

The [Larkspur Pass and First Light comparison](../ghost-studio/docs/PERFORMANCE.md#full-quality-webgl-playtests) measures graphics work at 1920 × 974, Enhanced, High assets and fixed resolution. It includes the moving squad, operator shadows, scoping and the ordinary indexed path on drivers without `WEBGL_multi_draw`. The [QA script](tests/profile-terrain-webgl.mjs) records both images and transfers. Use a real playtest to measure a device's frame rate.

Editor playtest exports now use `ridgeline-playtest-2`. The summary and each approximately two-second window retain the existing frame interval, CPU, resolution and workload fields. The extra fields help locate stalls.

| Field | Interpretation |
| --- | --- |
| `simulationMs`, `hudMs` | CPU wall time for fixed simulation steps and for drawing the overlay and battle status. A frame can have zero fixed steps. |
| `renderSubmitMs` | Wall time spent preparing and submitting the view. Driver waits can appear here. |
| `gpuFrameMs` | Valid elapsed-query sample count, median and p95 for the 3D commands. The browser can withhold timings. Missing samples leave both values null. |
| `shadowTriangles`, `scopedFrames` | Triangles in the moving character depth pass, already included in the frame total, and frames looking through a magnifying weapon sight. |
| `windows[].camera` | The middle frame's position in world metres, heading, pitch and vertical field of view. Moving units and the rest of the trajectory are absent. |

The CPU and GPU can work concurrently. Use `frameIntervalMs` for the experienced interval. Adding the component medians would double-count overlapping work. For playback consistency check `rendererSubmissions` and both extremes of `internalResolution`, especially after a fallback.

## Basic and High assets

Choose **Asset quality** separately from **Render quality**. On a laptop, start with High assets, High · Fast rendering and adaptive resolution. Use **Settings → Camera views → Assets** to compare the models from a fixed pose. Run **60 s benchmark** with each set to compare motion. If turns feel slow or adaptive resolution is losing too much detail, try Basic. The same maps and saves work in both modes.

High shares one 1024 × 1024 sheet for glass, painted trim, plants, signs, fabric and vehicle fittings. The six software mip levels together use about 5.33 MiB. The scenery worker uses spare space in its existing memory. Basic leaves the sheet out of the scene.

Fine trim drops out as its projected size falls. Rocks, cacti, palms, banana groves and reed beds switch to simpler meshes at a distance. High draws fir trunks in 54 m groups so a busy forest needs fewer draw calls. Roots and low branches stay in 13.5 m groups for close views. Magnification brings detail back. Nearby soldiers carry extra fittings on their existing joints. The two more distant rigs keep the original triangle counts. On a trail, High smooths the light and wheel tracks while keeping the grain of the ground texture.

For repeatable runs, use the same build, alternate the order and close other busy tabs. The second command fixes the pixel count so that adaptation cannot conceal the difference in work per frame. Repeat each with `--assets high`. The JSON includes the selected assets, render preset, actual resolutions, timing windows, scene buffer estimates and mission result. When comparing a Studio mission, keep its **Pack decoration**, time and weather fixed.

```sh
npm run benchmark -- --backend cpu --quality native --assets basic
npm run benchmark -- --backend cpu --quality native --assets basic --lock --width 960 --height 540
```

### Moving squads

The three tables below record the earlier Milestone 6 comparison, before the European street update and the changes to fir and smoke rendering. The commands also support Iron Junction in the current build.

Use Node 24 and Chromium from the `ridgeline` directory. Set `CHROMIUM` to the browser executable if needed. The [paired replay](tests/compare-asset-motion.mjs) uses the same [scenarios and commands](tests/battlefield-scenarios.mjs) as the fixed-resolution tests. Use `--scenes ledger,blackout,forest,town,fire,battle` to include both Iron Junction routes. Each pair starts a fresh browser for each asset set. The next pair runs in reverse order.

```sh
npm run build:qa
npm run benchmark:assets -- --scenes town,fire --repeat 2
```

The reports in `reports/asset-motion/` include frame intervals, internal resolution, worker use and the final simulation state. The replay checks that the state matches across both tiers and every repetition. Rebuild the QA page after changing the game.

In the table below the normal browser frame loop runs a ten-second route with High · Fast and adaptive resolution. Chromium 156 used WebAssembly SIMD, a scenery worker and a 1920 × 1080 window. The browser reported four cores on a shared Linux host with a four-core quota. After 40 warm-up frames each mission restarted at 896 × 504. Both tiers received identical commands for 300 simulation ticks, even when multiple ticks shared a frame.

| Mission | Basic FPS | High FPS | Basic P95 | High P95 |
| --- | ---: | ---: | ---: | ---: |
| Timber Line | 37.1 | 35.1 | 48.4 ms | 51.1 ms |
| Belfry Crossing, day | 36.4 | 30.7 | 45.3 ms | 57.7 ms |
| Belfry Crossing, night | 26.1 | 24.0 | 59.7 ms | 65.2 ms |
| Crossfire | 34.4 | 29.3 | 45.7 ms | 55.1 ms |

Each value averages six runs per setting. P95 is the interval within which 95% of frames finished. Host load varied considerably. For example, Basic ranged from 25.9 to 45.9 FPS on Timber Line. Night fires were the heaviest workload. Even with adaptive resolution, both settings averaged below 30 FPS there. These numbers describe this test host. Use the in-game benchmark on your own laptop before choosing a preset.

### Regional scenery

These measurements isolate scenery cost on the nine [Studio starters](../ghost-studio/examples/). In each mission the camera followed the same sweep on both tiers, with **Pack decoration** set to High. Chromium 156 ran the High · Fast software renderer at 960 × 540 on a shared Linux host with a four-core CPU quota. The simulation was paused and the first-person weapon hidden. Each tier drew 12 warm-up frames and 84 timed frames per view, alternating in groups of six. All timed draws used the worker. Times exclude simulation and display.

| Mission | Objects | Basic median | High median | Basic P95 | High P95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Belfry Crossing | 550 | 19.00 ms | 20.35 ms | 36.9 ms | 34.0 ms |
| Fallow Mill | 314 | 14.55 ms | 17.60 ms | 18.6 ms | 22.0 ms |
| Last Tram | 297 | 26.25 ms | 24.15 ms | 56.3 ms | 38.3 ms |
| Foundry Row | 259 | 12.45 ms | 13.25 ms | 16.9 ms | 18.7 ms |
| Timber Line | 3,057 | 20.80 ms | 21.60 ms | 29.5 ms | 33.4 ms |
| Green Hollow | 674 | 24.90 ms | 20.40 ms | 30.4 ms | 26.0 ms |
| North Quay | 185 | 8.65 ms | 8.60 ms | 11.5 ms | 12.5 ms |
| High Divide | 577 | 12.60 ms | 13.25 ms | 16.8 ms | 17.4 ms |
| Salt Yard | 388 | 9.70 ms | 11.90 ms | 13.1 ms | 14.0 ms |

The median of the nine paired differences was 0.8 ms more per draw on High. The starting view in Green Hollow drew 155,632 triangles on High and 329,196 on Basic. The cost of extra materials and smaller groups varies with the view. Fallow Mill drew fewer triangles on High and still took about 3 ms longer.

### WebGL scene complexity

The [battlefield replay](../ghost-studio/docs/PERFORMANCE.md#reproduce-the-runs) counted WebGL work at 960 × 540 on High · Fast. Each route used 12 warm-ups and 120 frames with fixed inputs. Counts include the passes submitted by the renderer. Chromium used SwiftShader for visual verification. A physical GPU is needed to measure hardware frame rates.

| Mission | Basic draws per frame | High draws per frame | Basic triangles per frame | High triangles per frame |
| --- | ---: | ---: | ---: | ---: |
| Timber Line | 198 | 465 | 265,343 | 244,558 |
| Belfry Crossing, day | 96 | 150 | 280,959 | 254,033 |
| Belfry Crossing, night | 98 | 152 | 283,318 | 256,846 |
| Crossfire | 220 | 383 | 419,712 | 396,394 |

High used one additional texture per scene. Separate batches let the renderer drop fine fittings and substitute simpler plant shapes at a distance. These routes submitted fewer triangles and more draw calls with High. Draw overhead can still cost time, particularly in a forest. The tower clock and stained glass stay in the main building mesh so they remain visible from the far side of a street.

The 40 sampled Basic frames matched the colour checksums and actor states from Milestone 6 (`d21b238`). High changed the images and kept the same simulation results. All 12 full PNG pairs from frames 12, 60 and 120 were also compared against the earlier build.

## Enhanced at 1080p

Open `?profile=high` and `?profile=enhanced` in turn on the same display and browser. Go fullscreen and run **60 s benchmark** from each menu. Keep the tab visible, alternate the order across runs and check the saved JSON. For a valid fixed 1080p result all measured frames must use WebGL 2 and the minimum and maximum buffer sizes must both be 1920 × 1080. Exclude runs with a renderer switch or a hidden tab. Compare moving or aiming, the slowest ten seconds, and P95 frame intervals as well as the average. At 60 Hz each refresh is about 16.67 ms.

The benchmark and editor playtests sample WebGL draws with the same asynchronous timer used by GPU diagnostics. `gpuFrameMs` describes only measured 3D submissions, excluding the HUD and browser presentation. Browsers may withhold timing. Null fields mean there were no valid samples. The camera comparison, ordinary missions outside the editor and Software draws start no timing queries.

For an automated run, use `npm run benchmark -- --backend gpu --lock --quality enhanced --require-webgl-1080p`. The check saves the report first, then rejects any renderer fallback or resolution change. Inspect the adapter name too. A browser may implement WebGL in software.

Enhanced keeps High's geometry, vegetation distance, 4096 × 2048 shadow atlas and pass count. The final pass samples the existing depth attachment for local contact shadows and uses the sunlight atlas for forward scattering. It handles the weapon and world projections independently. Stationary tent filtering uses four bilinear depth comparisons. The edge filter takes five colour reads in flat regions and up to thirteen at edges. Terrain and material shaders use the existing texture arrays. No previous-frame buffers, jitter, supersampling or automatic resolution changes are needed for the fixed trial.

Run `npm run build:qa`, then `python3 tests/enhanced-browser.py` to check the full-size programs, comparison, fallback and saved preferences. `node tests/resolve-browser.mjs` compares line coverage over subpixel motion to exact pixel areas. The edge filter uses the existing colour alpha channel to identify leaves and grass. This keeps their supporting planes out of the contact filter and lets them receive stronger smoothing than the rifle sight. Terrain uses its baked occlusion.

To compare fixed 1080p views within the same build, run the following after the QA build.

```sh
python3 tests/compare-views.py tests/fixture.html --backend gpu --reference-quality high --quality enhanced --views overlook,detail,valley,sight,5,15,25,45 --pan
```

Before the field character update, in Chromium with SwiftShader, both presets drew 90 calls and 151,695 triangles in the valley. Across eight views, Enhanced reduced the RMS second difference of luminance by 7.8% on average, with reductions from 1.4% to 15.0% per view. The test pans in eight frames at 0.24 pixels per step near the centre, excluding the weapon and borders. This measures one indicator of shimmer. Texture detail and contrast also affect the result. The stopped clock cannot measure frame rate.

## Isolating WebGL failures

Open `?diagnostics=1` and select **Run GPU diagnostics**. Opening the screen alone does no WebGL work. The diagnostic canvas is independent of the mission canvas. It requests a high-performance WebGL 2 context with the browser's performance check enabled. After a refusal, the optional fixed-mode test can retry without that check. Both paths reject known emulated adapters. A generic renderer label can conceal the actual model.

| Pass | Drawing buffer | What changes |
| --- | --- | --- |
| Cube | 640 × 360, 1280 × 720, 1920 × 1080 | One draw and 12 triangles at three pixel counts |
| Valley | 1280 × 720 | Add terrain and sky, structures and rocks, foliage, sun shadows, then the edge filter |
| Full scene | 1280 × 720, 1920 × 1080 | Add units, contact shadows and first-person weapon with the High · Fast preset |
| High | 1920 × 1080 | Compare the full High preset at the same resolution |
| Enhanced | 1920 × 1080 | Repeat High's sweep with the enhanced material, lighting and edge shaders |

Each pass warms up for at least 500 ms and three frames, then measures two seconds of frame intervals. Setup and the first draw are reported separately. The camera repeats the same sweep without gameplay simulation or HUD work. CPU submission time includes preparing and issuing draws. GPU samples come only from asynchronous `EXT_disjoint_timer_query_webgl2` queries. Every sixth measured frame is eligible, up to four queries can be pending, and disjoint results are discarded. A missing value is reported as `null`. The largest 720p change uses GPU medians when every matched pass has at least three samples, otherwise it compares frame intervals. Presentation limits can hide GPU cost.

The test skips a 1080p pass when its predecessor was skipped, ran below 24 FPS, had P95 over 75 ms or had a measured interval of at least 250 ms. It stops after two consecutive 250 ms gaps, five consecutive 100 ms gaps, a five-second warm-up gap or a two-second measured gap. Leaving the foreground stops the test. A watchdog detects missing callbacks once the browser lets JavaScript run again.

The game keeps depth comparisons and terrain texture reads out of vertex shaders for ANGLE compatibility. It checks link failures, context loss and drawing errors when new programs first draw. Fixed WebGL tolerates individual slow frames but switches to Software after three consecutive intervals of at least 750 ms or four seconds of intervals of at least 100 ms, counting at most one second per interval. When JavaScript survives, the mission, inputs and HUD continue on a replacement canvas.

A launch marker protects the first 120 WebGL draws. A clean exit releases it. A failed launch or serious WebGL error can keep future missions on Software until **Allow WebGL again** is selected. No preference is rewritten. Diagnostics save stage checkpoints separately so an interrupted test can be inspected after reload. Storage restrictions can prevent recovery across visits. A browser process crash cannot preserve a live in-memory mission.

The browser regression suite uses faults injected into the packaged build and a QA-only run of the real shader programs with small buffers and a controlled clock. Those checks verify behaviour. Use the unmodified packaged build on the target device for performance measurements.

## Field characters with v0.6 squad setup

The 27 December 2026 follow-up compares **squad setup → squad setup with field characters**. Both builds include the graphics updates in #88 and #89. The test used the packaged game files from `23e1f54` (#90) and `5ad1262` with a 1920 × 1080 viewport. These 12 runs are separate from the 22 runs against the original graphics update below.

| Test | Average FPS | Moving or aiming FPS | Slowest 10 s FPS | Frame p95, ms | Median pixels |
| --- | ---: | ---: | ---: | ---: | ---: |
| High · Fast, adaptive | 49.79 → 50.50 | 47.93 → 48.73 | 46.13 → 48.26 | 28.5 → 29.4 | 1,115,136 → 1,016,064 |
| High · Fast, fixed 1920 × 1080 | 36.67 → 35.38 | 33.61 → 32.84 | 31.92 → 31.25 | 40.8 → 43.4 | 2,073,600 → 2,073,600 |
| Balanced, Automatic, adaptive | 56.69 → 56.66 | 54.40 → 54.50 | 54.41 → 54.35 | 25.1 → 25.1 | 400,363 → 379,302 |

With the new characters, average FPS on adaptive High · Fast was 1.4% higher. The mean of the two median pixel counts was 8.9% lower. At fixed 1080p, average FPS was 3.5% lower and the slowest ten-second window across both character runs averaged 30.99 FPS. None of the 12 runs had a one-second stall.

Balanced averaged 56.66 FPS with the new characters and 56.69 FPS on #90. The mean of the two median pixel counts was 5.3% lower with the new characters. Each build recorded one 16.8 ms and one 33.3 ms 95th-percentile frame interval. The table shows the mean of those two readings.

All 12 runs rescued the scout at 31.00 seconds and extracted at 58.57 seconds. Each software setting used two fresh browsers per build, reversing the order on the second pass. These measurements use the same host, Chromium version, WebAssembly SIMD renderer and calculation method as the graphics comparison. To reproduce them, substitute the v0.6 revisions above in the commands below.

## Field characters on the merged graphics update

Each pair shows **graphics update → field characters**. The 27 December 2026 comparison used the packaged `ridgeline/index.html` from `8967f28` (#89, including #88) and `82413e7`. Both ran the built-in 60-second First Light rescue at Scout difficulty in Chromium 156 on the same Linux host with a four-core CPU quota. The viewport was 1920 × 1080 except for the 1920 × 974 laptop test. Both builds used device scale 1, a 67° field of view and head motion.

| Test | Average FPS | Moving or aiming FPS | Slowest 10 s FPS | Frame p95, ms | Median pixels |
| --- | ---: | ---: | ---: | ---: | ---: |
| High · Fast, adaptive | 50.30 → 50.46 | 48.21 → 48.52 | 45.85 → 47.47 | 28.8 → 29.0 | 1,065,600 → 1,166,976 |
| High · Fast, fixed 1920 × 1080 | 37.85 → 35.42 | 34.88 → 32.89 | 33.21 → 31.65 | 39.4 → 42.9 | 2,073,600 → 2,073,600 |
| High · Fast, fixed 1920 × 974 | 38.95 → 38.40 | 35.95 → 35.61 | 35.29 → 34.42 | 39.1 → 39.1 | 1,870,080 → 1,870,080 |
| Balanced, Automatic, adaptive | 57.03 → 56.55 | 54.71 → 54.55 | 53.85 → 53.60 | 16.8 → 33.3 | 420,936 → 375,380 |
| High · Fast, adaptive, 2× CPU slowdown | 39.95 → 38.44 | 38.55 → 37.21 | 37.23 → 33.23 | 35.3 → 39.1 | 451,584 → 451,584 |
| High · Fast, fixed, emulated WebGL 2 | 1.75 → 1.66 | 1.75 → 1.66 | 1.40 → 1.37 | 800.0 → 916.6 | 2,073,600 → 2,073,600 |

On High · Fast with adaptive software rendering, the 0.16 FPS difference was smaller than the variation between passes. The mean of the two median pixel counts rose 9.5% on the new build. With adaptive resolution off, average FPS fell 6.4% at 1080p and 1.4% at the original 1920 × 974 laptop viewport. The slowest ten-second window in either fixed 1080p run with the new characters averaged 31.02 FPS.

On Balanced, both builds had a median of 59.88 FPS and a 99th-percentile frame interval of 33.4 ms in each run. The 95th percentile shifted from 16.8 ms to 33.3 ms with the new characters, while the median CPU time remained within 0.1 ms of the earlier build.

Under a 2× CPU slowdown, the first ten seconds were the slowest part of both character runs, averaging 32.33 and 34.12 FPS. All 20 WebAssembly runs averaged at least 30 FPS in every ten-second window. None had a one-second stall.

Every run used a fresh Chromium process and at least four seconds of warmup. Software results average two runs per build with the order reversed on the second pass. The table shows the mean of each metric, including each run’s median pixel count and lowest ten-second frame rate. Automatic chose WebAssembly SIMD for Balanced. All other software tests explicitly selected the software renderer. The forced WebGL test used one run per build on SwiftShader, which cannot predict performance on a physical GPU. All 22 runs rescued the scout at 31.00 s and extracted at 58.57 s with the tab visible throughout.

At fixed 1080p, the median draw count changed from 47.0 to 49.5. Estimated texture storage changed from 46.7 to 54.7 MiB and the geometry buffers from 18.9 to 20.1 MiB. The packaged game grew from 4.69 to 5.88 MiB. The downloadable GLB includes animation clips that the game omits because it animates the rig directly.

To repeat a pair from `ridgeline/`, use `git show 8967f28:ridgeline/index.html > /tmp/graphics.html` and `git show 82413e7:ridgeline/index.html > /tmp/operators.html`. Run `npm run benchmark -- --file /tmp/graphics.html --folder reports/graphics --quality native --backend cpu`, then use the second file and a separate output folder. Add `--lock` for fixed 1080p, `--lock --height 974` for the laptop viewport or `--cpu-throttle 2` for the slowdown. Use `--quality medium --backend auto` for Balanced or `--quality native --backend gpu --lock` for the WebGL check.

## Testing motion on laptops that stall in WebGL

The regular game defaults to **Enhanced** and **WebGL 2** with **Adaptive resolution** off and **Show performance** on. To skip the initial WebGL probe, open [the laptop profile](index.html?profile=laptop). It uses **High · Fast** and **Software** with adaptive resolution and the performance display enabled for one session.

Use **F3** while playing, or run the 60-second benchmark from Settings. Look at the moving or aiming rate, the slowest ten seconds, and the median resolution. Each includes the cost of waiting for software rendering to finish. A stationary camera can reuse the scenery, so its frame rate can be higher.

The reference laptop's Automatic run switched to WebAssembly 3.05 seconds into the timed route. It averaged 32.81 FPS, with 21.11 FPS in the slowest ten seconds and two gaps of at least one second. Its 451,584 median pixels equal 896 × 504 at 16:9. The last frame was 819 × 461. The new adaptive software preset starts at that median area and changes it in small steps based on redraws. It ignores cached scenery when deciding how much detail to add. It normally protects 832 × 468 pixels and allows a lower emergency budget under sustained overload. Dimensions here assume a 16:9 viewport large enough for the chosen budget.

High · Fast uses one extra worker on browsers with WebAssembly SIMD and at least four reported logical processors. Each frame uses one camera pose. The worker draws upper scenery rows while the main thread draws the lower rows and foreground. A depth comparison combines those parts before the existing edge filter and HUD. The split adjusts to the measured cost of each part. The worker keeps its own texture and mesh data.

If the browser blocks workers or a reply takes longer than 250 ms, the main thread draws the whole frame. A worker that replies within the next second can rejoin on a subsequent frame. The renderer discards the late image. If the worker stays silent or misses a second deadline, the renderer terminates it and continues on the main thread. If WebAssembly itself is unavailable, adaptive JavaScript rendering starts at 512 × 288.

### High · Fast measurements

Each row below is a 60-second rescue in Chromium 156 on the same Linux host, at 1920 × 1080, device scale 1, Software and adaptive resolution. The earlier build is `aee9ec3`. The first two rows use Chromium’s 2× CPU slowdown. The remaining rows restrict Chromium to two virtual CPUs without slowing them down. Chromium reported two logical processors in that test. In the last row the test harness changed only the reported count to four to exercise the worker with the same two CPUs available.

| Test | Build | Average FPS | Moving or aiming FPS | Slowest 10 s FPS | Median pixels |
|---|---|---:|---:|---:|---:|
| 2× slowdown | Earlier | 37.02 | — | 30.75 | 249,084 |
| 2× slowdown | Laptop | 40.29 | 38.69 | 37.26 | 451,584 |
| Two CPUs | Earlier | 42.77 | — | 37.20 | 921,600 |
| Two CPUs | Laptop, single thread | 44.69 | 41.16 | 39.90 | 921,600 |
| Two CPUs | Laptop, worker active | 50.55 | 48.05 | 49.35 | 921,600 |

There were no one-second gaps in these runs. Under the 2× slowdown the new build ranged from 832 × 468 to 1024 × 576, with a 35.5 ms p95 interval. The worker’s WebAssembly heap was 62.3 MiB at the end, in addition to the main heap. The new report measures motion between completed submissions. With the worker active the game samples time at loop entry because a pending draw can delay the next update beyond its animation timestamp. CPU slowdown and affinity tests help compare builds on one machine. Scheduling, memory bandwidth, thermal limits and browser behaviour can differ on a laptop.

To repeat the stress test, use `npm run build` then `npm run benchmark -- --quality native --backend cpu --cpu-throttle 2`. Add `--no-worker` to isolate the single-threaded path. Remove `--cpu-throttle 2` for normal speed. Choose a separate `--folder` for each build.

For the two-CPU test on Linux, run `taskset --cpu-list 0,1 npm run benchmark -- --quality native --backend cpu` with two available CPU IDs. Append `--reported-cores 4` to enable the worker under the same restriction. That option changes only the value returned by `navigator.hardwareConcurrency`.

The browser regression tests compare colour and depth from both paths at identical poses and exercise worker denial, timeout and restart. A separate comparison against `aee9ec3` at fixed 960 × 540 Balanced software quality gave essentially unchanged mean flicker scores across 14 slow pans (9.765 before and 9.756 after). The largest mean absolute difference in the still views was 0.00006 in 8-bit RGB units.

## Fixed-resolution comparison

To test the same worker at full resolution, start with `?profile=laptop` and turn off **Adaptive resolution** before deploying. Leave **Software** selected. In two further runs on the same host, with no CPU throttling or affinity restrictions, the image stayed at 1920 × 974 throughout. Use `npm run benchmark -- --width 1920 --height 974 --quality native --backend cpu --lock`.

| High · Fast, Software | Average FPS | Slowest 10 s FPS | Median CPU | Frames over 50 ms |
|---|---:|---:|---:|---:|
| Earlier (`aee9ec3`) | 31.38 | 26.06 | 32.5 ms | 105 |
| Laptop | 40.19 | 35.80 | 24.5 ms | 11 |

The new build averaged 37.00 FPS moving or aiming and 55.09 FPS still. Software results cannot predict the speed of a forced WebGL run.

### Earlier full-resolution tests

Use **High · Fast** with **Automatic** and **Adaptive resolution** off, or open the game with `?profile=native`. On a 1920 × 974 browser viewport at device scale 1, both renderers draw 1,870,080 pixels. The usual 1920 × 1080 pixel ceiling also applies on larger screens. Fixed WebGL uses the more tolerant stall thresholds described above.

High · Fast keeps the five-sample edge filter and texture mipmaps in WebGL. It uses a 3072 × 1536 sun atlas with one hardware-filtered shadow lookup, simpler matte lighting, fewer ground texture samples and a 32 m grass range. High retains its 4096 × 2048 atlas, five shadow lookups and 46 m grass range. Both draw opaque weapon surfaces first and blend the lens, dot and muzzle flash after the world. Grass blades now fade out as complete cards. Software uses the existing WebAssembly edge filter and checks only the depth tiles touched by candidate faces. The full-resolution tile table adds 128 KiB.

Press **F3** and compare movement and aiming with standing still. The software renderer can reuse scenery when the view stays still. The overlay counts long gaps as well as short frames. Pausing or hiding the tab breaks the timing interval. The route report gives the observed duration, including any overshoot on its final frame. CPU time measures submission work and excludes the wait for the next frame. A driver name ending in “or similar” cannot identify a physical GPU reliably.

Run `npm run benchmark -- --width 1920 --height 974 --quality native --backend auto --lock` for a full-resolution comparison. Check the reported renderer and pixel count as well as frame rate.

These development runs used the same 60-second rescue on a shared Linux host running Chromium at 1920 × 974 with adaptation off. This machine has SwiftShader for WebGL. It cannot measure performance on an Intel or Radeon GPU. Every run kept the same 1,870,080 pixels. The previous build is `3394136`.

| Preset | Renderer | Average FPS | Slowest 10 s FPS | Frame time p95 |
|---|---|---:|---:|---:|
| Previous High | Forced WebGL 2 | 1.19 | 1.02 | 1116.6 ms |
| High, two runs | Forced WebGL 2 | 1.04, 1.33 | 0.81, 1.15 | 1333.3, 966.6 ms |
| High · Fast | Forced WebGL 2 | 1.63 | 1.24 | 883.4 ms |
| Previous High with software pixel ceiling raised for this test | WebAssembly SIMD | 29.34 | 24.36 | 50.1 ms |
| High · Fast | Automatic, selected WebAssembly SIMD | 30.64 | 25.20 | 50.1 ms |

The main gain on this host came from avoiding emulated WebGL. The automatic run still had 106 frames over 50 ms. The previous software test raised only the ceiling to allow a like-for-like comparison. A separate controlled test forced a stall after deployment and checked for a centred sight dot, a return to the default depth range, and a 1920 × 974 image on both sides of the switch.

## Testing graphics and performance together

The Balanced ceilings are unchanged from both the original game and the graphics update. WebGL can draw up to 921,600 pixels and software up to 518,400 before rounding to the window aspect ratio. A run can include both. The final resolution alone says little about the time spent at each size.

The benchmark now distinguishes a fallback at startup, one inherited from an earlier deployment, and a switch during warm-up or the timed route. The report includes the original WebGL driver when available. In the saved JSON, `rendererSubmissions` counts the draws and median pixels for each renderer in the whole run and in each ten-second window. The frame interval comes from the preceding animation timestamp, so the first interval on the new renderer can include a wait for the previous one.

- Adaptive WebGL tries fewer pixels after repeated late frames. If the browser identifies a non-emulated adapter, it allows two extra frames to recover from severe upload stalls. A masked driver still has the short escape path. When switching to software, adaptive High · Fast starts at the area described above. Other adaptive presets start at 85% of their software width and height. Fixed resolution, explicit renderer selection and context-loss recovery remain available.
- Software rendering skips hidden terrain cells and uses conservative 8 × 8 depth tiles to reject scenery behind solid cover. Faces contained in one mip level reuse that choice. The lighting pass bakes slope exposure, stone colour and lantern spill. Nearby boulders interpolate light across each textured face. The optic gets a soft upper reflection while its centre remains clear.
- WebGL skips invisible soil texture samples and uses point sampling for the existing five pixel-centred filter taps. The anti-aliasing pass, foliage mipmaps and full-resolution HUD remain enabled on Balanced.

### Comparison with the previous builds

Each row is one 60-second run of the packaged game on the same Linux host, using Chromium 156 at 1816 × 890, device scale 1 and Balanced quality. Selecting Software kept the renderer on WebAssembly SIMD for the full route. These runs show the effect of the changes on this host. Laptop thermals, browser scheduling and GPU drivers can change the result.

| Build | Resolution | Average FPS | Slowest 10 s FPS | Frame time p95 | Median CPU | Median pixels |
|---|---|---:|---:|---:|---:|---:|
| Main (`6be0079`) | Adaptive | 56.95 | 54.10 | 33.2 ms | 12.6 ms | 331,669 |
| Graphics (`5beb6d2`) | Adaptive | 57.00 | 53.61 | 16.8 ms | 12.2 ms | 438,944 |
| This branch | Adaptive | 57.50 | 55.00 | 16.8 ms | 13.1 ms | 462,672 |
| Graphics (`5beb6d2`) | 1028 × 504 | 54.12 | 51.20 | 33.3 ms | 14.6 ms | 518,112 |
| This branch | 1028 × 504 | 56.75 | 54.10 | 33.3 ms | 13.6 ms | 518,112 |

At fixed resolution, the median triangle count fell from 98,382 to 85,057. With adaptive resolution the new build drew 5.4% more pixels at the median than the graphics build, with similar frame rates. Small differences can vary between runs.

In a separate Automatic run, `--mask-driver` hid the SwiftShader name to exercise stall recovery. This build switched to WebAssembly 2.45 seconds into warm-up. All 3,472 measured frames used software. It averaged 57.85 FPS with 56.30 FPS in the slowest ten seconds and a median of 458,358 pixels. The graphics build in the same scenario averaged 56.52 FPS with 55.50 FPS in the slowest ten seconds and a median of 410,835 pixels. This scenario exercises the transition on an emulated driver. A switch during the timed route could give a different result.

At a fixed 960 × 540, the mean software flicker score across 14 slow pans was 17.28 on main, 9.79 on the graphics branch and 9.77 here. The three builds used the same poses and turn speed. In WebGL at 1280 × 720, the graphics branch and this branch both scored 4.49. SwiftShader ran the WebGL image checks, so these tests cannot predict hardware GPU frame rates. The test below describes the measure and its limits.

To reproduce the software runs, use `npm run benchmark -- --backend cpu --width 1816 --height 890` in each build. Append `--lock` for the fixed run. Use the same window dimensions and keep the browser in front when testing manually.

## Graphics refinement

The graphics update keeps the same pixel budgets, adaptive settings and full-resolution HUD. In Balanced and High, the WebGL edge filter uses five samples per pixel, down from up to seven. Performance still skips that pass. Both renderers blend thin cables based on how much of a pixel they cover and use alpha-weighted mipmaps for foliage. Wider metal highlights and 572 fewer triangles on the rifle reduce glints on the sight and rail.

WebGL draws foliage groups from back to front. Within 48 metres, it also orders the pines in each visible group and draws the broader face of each tree first. This keeps bright sky from showing through overlapping branches. The order is cached, and the whole canopy still uses one draw call. The software renderer draws opaque foliage near to far to skip hidden pixels.

The build bakes ambient occlusion into a spare byte of each uniform vertex in the packaged model. This brings out folds, seams and equipment in shadow. The game applies that shading once when it prepares each team palette, leaving identification patches unchanged. The original model stays intact.

The software renderer precomputes texture levels and lighting, then chooses detail based on zoom and render size. The sight dot uses pixel coverage to keep its center visible at odd resolutions. WebAssembly filters the finished world image using two rows of existing scratch space. Its SIMD and scalar paths share the same rules. The JavaScript compatibility path uses the browser's canvas to prepare foliage levels and skips the full-frame filter.

The extra foliage and terrain mip levels reserve 467 KiB more in WebAssembly. Building mipmaps for walls and roofs reuses space inside the existing surface textures. The JavaScript fallback uses about 1.75 MiB for its smaller foliage images when WebAssembly is unavailable. The standalone HTML grew by 39,738 bytes (0.8%).

### Slow turns

These measurements compare the same poses against `b4fdd5a` in Chromium 156 at fixed Balanced quality. Each cell shows the original and updated values. Lower values indicate steadier edges.

| View | WebGL 1280 × 720 | WebAssembly 960 × 540 |
|---|---:|---:|
| Overlook | 4.77 → 2.90 | 15.31 → 9.25 |
| Chapel door | 6.34 → 5.87 | 14.82 → 9.50 |
| Valley | 5.01 → 3.99 | 16.81 → 9.12 |
| First Light, 5 s | 4.43 → 3.58 | 14.11 → 8.33 |
| First Light, 10 s | 5.06 → 4.12 | 16.92 → 9.26 |
| First Light, 15 s | 4.70 → 4.17 | 14.67 → 8.16 |
| First Light, 20 s | 5.74 → 5.09 | 18.20 → 9.63 |
| First Light, 25 s | 6.82 → 6.13 | 19.20 → 11.41 |
| First Light, 30 s | 3.26 → 3.19 | 12.30 → 6.12 |
| First Light, 35 s | 7.39 → 6.24 | 20.91 → 12.38 |
| First Light, 40 s | 7.08 → 5.49 | 21.96 → 12.30 |
| First Light, 45 s | 5.51 → 3.81 | 18.59 → 10.33 |
| First Light, 50 s | 6.36 → 4.35 | 20.23 → 11.42 |
| First Light, 55 s | 4.87 → 3.91 | 17.89 → 9.82 |

The camera turns by 0.24 pixels per frame at screen center for eight frames with the simulation clock paused. The test measures the root mean square of the second frame difference in 8-bit luminance, excluding the weapon and image borders. Averaging the percentage reduction in each of the 14 views gives 18.5% less measured flicker in WebGL and 43.4% less in WebAssembly. The measure also responds to changes in contrast, so check the paired PNGs for lost detail.

Build `tests/fixture.html` in a separate checkout of `b4fdd5a` using `npm ci` and `npm run build:qa`. Then run these commands here to save the comparisons under `reports/views/`.

```sh
npm run build:qa
python3 tests/compare-views.py /path/to/reference/tests/fixture.html --backend gpu --pan
python3 tests/compare-views.py /path/to/reference/tests/fixture.html --backend cpu --pan
```

### First Light rescue

We timed the standalone game against `b4fdd5a` on a CPU-only Linux host in headless Chromium 156 at 1920 × 1080, device scale 1. For each setting we ran the original, the update twice, then the original again. Each trial used a fresh browser and the same 60-second route with movement, combat, rescue and extraction. All eight runs reached extraction without a tab interruption.

Each cell compares the two-run averages. Render time is the median time spent preparing and drawing a frame. Frame p95 is the 95th percentile of frame intervals. Lower times are better.

| Balanced quality | Average FPS | Render time | Frame p95 |
|---|---:|---:|---:|
| Automatic, adaptive | 39.8 → 41.2 | 15.00 → 14.35 ms | 50.00 → 49.95 ms |
| Software, fixed 960 × 540 | 29.5 → 33.4 | 24.38 → 21.80 ms | 66.65 → 50.05 ms |

Automatic selected the WebAssembly SIMD renderer. The two adaptive runs had median pixel counts of 199,325 and 190,896 in the original. The update rendered 230,400 pixels at the median in both runs, 18% more than the average of the two original medians. The slowest ten-second window in the update averaged 27.16 FPS at fixed resolution and 36.08 FPS with adaptation enabled.

Startup varied with machine load. Across the four fresh browser launches for each version, time from deployment to the first draw averaged 1.72 seconds in the original and 1.81 seconds in the update. A separate check with eight fresh tabs per version in one browser gave medians of 1.23 and 1.20 seconds respectively. That check used the fixed Software preset with audio muted.

These are short runs on a shared machine. Results will vary with hardware and load. WebGL image comparisons used SwiftShader. A physical GPU and the target laptop were unavailable for timing.

To repeat one run of each setting, use the following commands in both checkouts. Run them one at a time.

```sh
npm run build
npm run benchmark
npm run benchmark -- --backend cpu --lock
```

## Earlier performance audit

### Findings

The worst slowdown came from running WebGL on a CPU driver when the browser hid its identity. Forcing WebGL 2 at 720p on this machine averaged 1.66 FPS. Browsers that exposed the driver name already selected software rendering. The results below separate those two cases.

Representative real-time runs during optimization used the original Musings release at `d734d05` and optimized builds on the same CPU-only Linux host, Chromium 156 with SwiftShader, 1920 × 1080 viewport, device scale 1. The 60-second First Light route includes motion, combat, rescue and extraction. The 20-second editor tests use continuous movement after a four-second warm-up. Times at p95 are the 95th percentile of frame intervals.

| Scenario | Original average FPS | Updated average FPS | Original p95 | Updated p95 |
|---|---:|---:|---:|---:|
| Balanced, hidden driver name | 2.17 | 45.67 | 816.7 ms | 33.4 ms |
| Balanced, driver identified | 38.56 | 45.56 | 50.0 ms | 33.4 ms |
| Performance, driver identified | — | 53.17 | — | 33.3 ms |
| Editor, scattered scenery | 29.10 | 44.23 | 53.8 ms | 34.1 ms |
| Editor, 138 buildings | 25.86 | 42.07 | 62.4 ms | 34.7 ms |

The Balanced run with the driver identified had a 59.88 FPS median and averaged 36.5 FPS in its slowest ten seconds, up from 24.7. A 60 FPS average remains a target. Individual frames can exceed 33.3 ms. Concurrent heavy workloads also caused dips below 30 FPS. Physical GPU performance still needs measurement on the target machine.

### What changed

- **Renderer selection.** Automatic checks for emulation and watches real frame intervals. Repeated severe WebGL stalls or context loss can transfer a running mission to software with the camera, controls and simulation intact. The fixed WebGL setting also retains emergency recovery.
- **Rendering.** Group static geometry spatially, reject obscured scenery and off-camera shadows, order foliage for early depth rejection and reuse light calculations. Software rendering uses vectorized WebAssembly when supported, with scalar WebAssembly and JavaScript fallbacks. It reuses texture data and avoids shading pixels behind the weapon.
- **Image quality.** Existing artwork, material textures, lighting and preset ceilings remain. Automatic scaling changes world resolution independently of the HUD. Balanced software normally ranges from 640 × 360 to 960 × 540 at 16∶9. Sustained pressure can reduce this to 480 × 270, or 384 × 216 without WebAssembly. At smaller sizes, distant actors use simpler meshes. Tiny trim can disappear.
- **Editor.** Coalesce redundant repaints while retaining input events. Reuse contours and a single scene for unchanged playtests. The dense village restarted in 33.7 ms versus 886 ms and redeployed in 17.4 ms versus 1,041 ms. A changed trail invalidates the scene and leaving for the main menu frees it. First deployment still pays for world construction.
- **Simulation.** Index trails and obstacles, reuse navigation storage and plan initial patrols during setup. In five Node runs on the 640-object co-op scenario, median validation fell from 16.1 to 1.1 ms and 1,800 simulation ticks from 853 to 525 ms. Setup increased from 2.4 to 11.1 ms as work moved out of the first tick. Simulation still advances at 30 Hz with interpolation between ticks.

### Verification

Both editor missions contain 640 objects, 20 guards and 240 trail points. The browser tests check editor input, saving, changing a draft, restarting, co-op, controls, renderer recovery and successful extraction. Pause an editor playtest and select **Save stats** to locate slow sections in your own mission.

We compared 14 matched poses per renderer at fixed Balanced resolution. The highest mean absolute RGB difference across a view was 0.36 out of 255 or less at 960 × 540 in software and 1.66 at 1280 × 720 in WebGL. These comparisons isolate rendering changes. Adaptive resolution can introduce additional softness during play.

Run from this directory with Node 24, Python 3, Python Playwright, Pillow and Chromium installed. Set the CHROMIUM environment variable if the binary is outside /usr/bin/chromium. Run performance tests individually with the tab in front.

```sh
npm ci
npm test
npm run test:browser
npm run benchmark -- --repeat 3 --min-fps 30
npm run benchmark -- --mask-driver --min-fps 30
npm run benchmark -- --quality low
python3 tests/playtest-browser.py --map scatter --min-fps 30
python3 tests/playtest-browser.py --map village --min-fps 30
python3 tests/editor-performance.py --frames 120
node tests/benchmark-simulation.mjs
```

The route gate checks both overall FPS and each ten-second window. The playtest gate checks its full moving average over the run. For image comparisons, build a separate reference fixture from the restored client at `b1f6bfa` using `npm ci` and `npm run build:qa`. Its production build matched the original HTML byte for byte. Run `python3 tests/compare-views.py /path/to/reference/tests/fixture.html --backend cpu` and repeat with `--backend gpu`.
