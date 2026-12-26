# Inside the River Gate workshop

**26 December 2026 · Compared with [`b8cf464`](https://github.com/JonReacher/Musings/tree/b8cf464/by-the-sword)**

The smith still works on packed earth under a low timber roof. From the yard, follow the horseshoe sign to the brightest point in the shed. The open lane lights the scale and ledger. On the opposite side, a candle picks out supper and the guild notice. The anvil catches the window and fire on different edges as you walk around it.

## Same camera, stock and hour

The first four pairs show **Performance at 07:00** with five swords and five daggers. The last pair shows **High at 21:10**. Open a picture to see the original drawing size.

| View | Before | After |
| --- | --- | --- |
| Gate | ![Original hanging sign and open doors](entry-before.webp) | ![Carved horseshoe, ring pulls, thatch and a lit doorway](entry-after.webp) |
| Hearth | ![Open fire under an iron hood](bench-before.webp) | ![Glowing coals in the brick throat, window shadows, bound anvil stump](bench-after.webp) |
| Trade | ![Original trade table at the lane](trade-before.webp) | ![Balance, silver, open ledger, quill and candles](trade-after.webp) |
| Display | ![Original rack and cot](stock-before.webp) | ![Lit blades, leather keepers and a folded wool blanket](stock-after.webp) |
| Night | ![Earlier High view of the fireplace](late-before.webp) | ![Warm stone, dark rafters and blue light through the open wall](late-after.webp) |

These are WebP copies of the WebGL canvas with the interface hidden. Both builds use the same view at eye height 1.59 m, a 56° vertical field of view and YXZ rotation. Fire, sparks and smoke move between frames. For visual comparison the camera harness set the drawing buffers to 1089 × 559 for Performance and 1280 × 658 for High. The timing runs below use the game's own resolution choices.

| Camera | x, z in metres | Yaw, pitch in radians | Performance calls before → after | Performance triangles before → after |
| --- | --- | --- | ---: | ---: |
| Gate | −1.48, 10.43 | −0.202, −0.058 | 267 → 83 | 845,223 → 186,456 |
| Hearth | 0, 3.35 | 0, −0.13 | 66 → 38 | 159,817 → 115,580 |
| Anvil | −1.72, 1.85 | 0.014, −0.35 | 57 → 37 | 159,799 → 115,540 |
| Trade | 3.28, −2.18 | 0, −0.38 | 38 → 30 | 159,763 → 111,130 |
| Display | 1.02, 2.12 | −1.79, −0.12 | 198 → 59 | 780,661 → 157,790 |
| Supper | −3.2, 0.55 | 1.56, −0.24 | 40 → 14 | 144,935 → 52,234 |
| Practice | −3.7, 8.12 | 0, −0.18 | 98 → 51 | 212,179 → 140,132 |

## How the detail fits

- [The floor](../../floor-light.ts) shares one 1024 × 1024 texture across contact shadows, projected window bars and pools of lamplight. [A small 3D texture](../../ambient-field.ts) darkens recesses in the fixed architecture. The room builds it once on entry. Two levels of detail give narrow seams and wider shadows with two texture reads per shaded fragment. Daylight follows the saved time while the fire and lamps stay warm.
- [The workshop](../../workshop-tools.ts) batches fittings by material. [The atlas](../../workshop-atlas.ts) shares printing, bark and fabric details. [Performance lighting](../../lighting.ts) bakes the contributions of static lights, retaining live lights near the straw knight. The [brick throat and iron hood](../../hearth.ts) stay in place until the optional masonry model loads successfully. If an image fails, [neutral surface colours and flat normal maps](../../surfaces.ts) keep the shapes legible.
- [The yard](../../workshop-view.ts) can be skipped from inside a closed corner. When only a window is visible, it limits landscape drawing to the opening. Near a doorway or during a crossing it keeps the full view.
- [The rack](../../rack-geometry.ts) uses simpler display geometry built from the player's design. The Forge, detailed inspection and trials retain their full models. [Practice debris](../../trialModels.ts) shares two instanced draws per burst.
- [Resolution](../../graphics-scale.ts) starts at a ceiling of 610,000 pixels on Performance. Automatic uses the same starting point for recognized integrated graphics or an undisclosed GPU. Slow movement frames can lower it to 470,000 and 360,000. After sustained spare time it steps back up. Automatic can use 850,000 and 1,100,000 if the screen allows. A menu, pause, loss of focus or idle interval clears the samples. Timed work and practice never change this budget. Explicit Balanced and High keep their own limits.
- [Hammer, heat and grind](../../workshop-ui.css) dim the underlying design with a static gradient. A full-screen blur was expensive even while the hidden workshop submitted zero frames. The timing windows and input rules are unchanged.

## Performance measurements

**The 30 fps laptop check is open.** This machine has no physical graphics adapter. These local timings measure WebGL 2 through ANGLE SwiftShader on the CPU. The draw counts and submitted triangles describe scene workload. Neither the software frame rate nor the reduction in geometry predicts a specific laptop frame rate.

## Returning from the map

I opened the regional map, checked the Woolford contact in Gifts & letters, returned, asked the master for advice and closed the conversation. I repeated this ten times per build at 1280 × 720 with reduced motion, sound off, the same ten weapons and a 07:00 start. These runs checked resources separately from the frame timings.

| On return | Original, first → tenth | Revised, first → tenth |
| --- | ---: | ---: |
| Workshop renderers | 1 → 1 | 1 → 1 |
| Registered geometries | 158 → 158 | 76 → 76 |
| Registered textures | 31 → 31 | 27 → 27 |
| Distinct geometry buffers, bytes | 17,689,070 → 17,689,070 | 14,199,900 → 14,199,900 |
| DOM listeners after collection | 112 → 112 | 112 → 112 |
| DOM nodes after collection | 413 → 413 | 405 → 405 |
| JavaScript heap after collection, MB | 19.91 → 20.37 | 14.73 → 15.23 |

There were no duplicate workshop draws per animation frame or draws under the map or conversation during observation. The clock still read 07:00. Geometry bytes count distinct backing buffers in the scene, including hidden models and instance attributes. The figures exclude textures and driver memory. Ten visits cannot rule out slower growth.

## Test a laptop

From the `by-the-sword` directory with Node, npm, Bash and an installed browser, run

```sh
npm ci
npm run bench:workshop
```

The [benchmark](../../performance.cjs) builds and serves the game temporarily on loopback. It opens a fresh browser profile, loads the same muted test career in Performance, then runs once cold and three times warm. It uses the system Chromium on Linux when available, Edge on Windows or Chrome. Set `CHROMIUM_PATH` to override the executable. Keep the tab visible and focused. Check that the reported renderer is the integrated GPU. A software or unidentified renderer cannot confirm the target.

1. Record the revision, CPU, GPU, memory, OS, browser and power mode. Use the same 1280 × 720 CSS viewport and device pixel ratio 1 for both builds. Record every drawing buffer size in the report.
2. Read `activeRoute` for the four walks from the gate to Trade, Forge, Display and back to Forge. The [target](../CAMPAIGN_ROADMAP.md#performance-check) is at least 95% of active intervals at or below 1000/30 ms. Keep the percentile, longest interval and number over 50 ms for each run. The average alone can hide a hitch.
3. Check the hammer, heat and grind callback timings separately, along with all three scores, stamina, time and covered draws. The fixed input trace checks scoring consistency. It cannot measure physical input latency.
4. For the earlier build, serve a frozen copy of its `dist` on another local port and point the **same** benchmark to it with `MAKERS_URL=http://127.0.0.1:3001 npm run bench:workshop`. Both versions use the current Forge. Leave `LEGACY_FORGE` unset. Reverse the order on a second pass.
