# Ghost Commander performance audit

For a demo, use **Automatic**, **Balanced** and **Adaptive resolution**. If the machine still struggles, try **Performance**. Press **F3** to inspect the active renderer, frame rate and internal resolution.

## Findings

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

## What changed

- **Renderer selection.** Automatic checks for emulation and watches real frame intervals. Repeated severe WebGL stalls or context loss can transfer a running mission to software with the camera, controls and simulation intact. Forcing WebGL 2 with adaptation off bypasses this protection.
- **Rendering.** Group static geometry spatially, reject obscured scenery and off-camera shadows, order foliage for early depth rejection and reuse light calculations. Software rendering uses vectorized WebAssembly when supported, with scalar WebAssembly and JavaScript fallbacks. It reuses texture data and avoids shading pixels behind the weapon.
- **Image quality.** Existing artwork, material textures, lighting and preset ceilings remain. Automatic scaling changes world resolution independently of the HUD. Balanced software normally ranges from 640 × 360 to 960 × 540 at 16∶9. Sustained pressure can reduce this to 480 × 270, or 384 × 216 without WebAssembly. At smaller sizes, distant actors use simpler meshes. Tiny trim can disappear.
- **Editor.** Coalesce redundant repaints while retaining input events. Reuse contours and a single scene for unchanged playtests. The dense village restarted in 33.7 ms versus 886 ms and redeployed in 17.4 ms versus 1,041 ms. A changed trail invalidates the scene and leaving for the main menu frees it. First deployment still pays for world construction.
- **Simulation.** Index trails and obstacles, reuse navigation storage and plan initial patrols during setup. In five Node runs on the 640-object co-op scenario, median validation fell from 16.1 to 1.1 ms and 1,800 simulation ticks from 853 to 525 ms. Setup increased from 2.4 to 11.1 ms as work moved out of the first tick. Simulation still advances at 30 Hz with interpolation between ticks.

## Verification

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
