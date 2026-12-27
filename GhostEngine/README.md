# GhostEngine

GhostEngine is the shared graphics and performance code for browser games in this repository.
[Ghost Commander](../ridgeline/) is the first game using it. The starting point is the
[live game at d0d6d318](https://github.com/JonReacher/Musings/commit/d0d6d3187caeab3f9ff026a31cb412f13aa5d179).

See the [development history](DEVELOPMENT_HISTORY.md) for the last Ghost Commander
review, what moved into the engine and where to resume the next review.

## Open the dashboard

Download [`GhostEngine/index.html`](index.html) and open the saved file in a current
desktop browser. The file includes the test scenes, fonts, icons, JavaScript and
WebAssembly. There is no network dependency. If your browser blocks local HTML,
run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open
[the local dashboard](http://127.0.0.1:8000/GhostEngine/).

The dashboard starts on the **Laptop** profile. Use the scene menu to switch between
Alpine Lookout, Windward Pass and Signal Peak. Drag to orbit, scroll or pinch to
zoom, and press **R** to reset the camera. The inspector controls lighting, fog,
trees, wireframe, orbit, renderer and resolution policy. Press **?** for shortcuts.
The **System** page shows the active renderer, resolution budget and recovery state.

### Compare two profiles

1. Choose a scene and profile. Select **Run benchmark** and pick a duration
   and render target. A two-second warm-up precedes the timed camera route.
2. Keep the tab visible and leave the window size unchanged until the report
   appears. Resizing the viewport, losing WebGL or hiding the tab cancels the run.
3. Return to the dashboard and change the profile. Repeat with the same scene,
   lighting, density settings, wireframe mode, duration and render target.
   The report compares the result with the most recent compatible earlier run.
4. Use **Benchmarks** to select another report, reload its settings or export JSON.
   The browser keeps up to 25 completed reports locally. With storage blocked,
   export before closing the tab. The dashboard uses its own storage keys.

**Current viewport** uses the scene's CSS size and the device pixel ratio.
**720p** and **1080p** request a consistent 16:9 buffer across window sizes.
The active quality limit and adaptive resolution still apply. To compare fixed
1920 × 1080 workloads, turn off adaptive resolution and use High · Fast in
software or High or Enhanced in WebGL. Check the renderer and rendered size
in the report before comparing FPS.

Average FPS is the frame count divided by measured seconds. P95 is the frame
interval at the 95th percentile. Lower P95 means smoother delivery of the slower
frames. CPU render time covers scene updates and rendering or submission on the
main thread. GPU timings cover sampled WebGL scene draws when available. A dash
means no valid GPU measurement. Stationary software views cache terrain and
depth. The moving benchmark measures the cost of drawing new views.

The dashboard exercises GhostEngine with its own 3D scenes and renderers.
Ghost Commander's [First Light benchmark](../ridgeline/PERFORMANCE.md) measures
the actual game, including its characters, simulation and effects.

## Use it in a game

From a sibling game directory, run `npm install ../GhostEngine`. This adds a local
`file:../GhostEngine` dependency. For an existing checkout, run `npm ci` in the game.
The package has no runtime dependencies. Its [public exports](src/index.js) can also be
imported directly from the browser as ES modules.

```js
import {FrameBudget, graphicsProfile, GraphicsRecovery} from 'ghostengine'

const settings = graphicsProfile('laptop')
const budget = new FrameBudget()
const recovery = new GraphicsRecovery('my-game.webgl-recovery')
```

Each call to `graphicsProfile` returns fresh settings. An unknown name returns `null`.
Choose a profile the game can render. Ghost Commander owns the WebGL and software
renderers, their shaders, scene data, character detail and game-specific benchmarks.

| Profile | Requested quality | Renderer | Resolution |
| --- | --- | --- | --- |
| `laptop` | High · Fast | Software | Adaptive, starts at the 896 × 504 pixel budget with WebAssembly |
| `native` | High · Fast | Automatic | Fixed |
| `high` | High | WebGL 2 | Fixed |
| `enhanced` | Enhanced | WebGL 2 | Fixed |

### Integrate the render loop

- **Sizing.** Resolve the requested quality with `effectiveQuality(quality, software)`.
  Enhanced falls back to High · Fast in software, leaving the player's preference intact.
  Use the effective quality to select a ceiling from `pixels.webgl` or `pixels.software`.
  Call `budget.configure(settings, software, hasWasm)` before the first draw.
  `renderScale(cssWidth, cssHeight, devicePixelRatio, ceiling, budget.factor)` returns
  the scale for the world buffer. Keep the HUD at display resolution.
- **Frame pacing.** Keep one budget per view. Call
  `budget.sample(elapsedSeconds, drawMs, settings, software, hasWasm, reusedScene)`
  once per frame. The result requests a switch to software when true. The game performs
  the switch and calls `budget.reset()`. Use `resetClock()` after a pause.
  See [the game's view](../ridgeline/src/view.js) for how it keeps the simulation alive.
- **Recovery.** Give each game a unique storage key. Call `begin()` before WebGL
  startup and inspect `reason` before requesting a context. Count successful draws
  with `presented()`, report failures with `fail(reason)`, and call `end()` on
  clean exit. Reserve `retry()` for an explicit retry. The game owns the page
  lifecycle and any recovery UI.
- **Measurement.** `GpuTimer` samples WebGL draws asynchronously. Unsupported
  counters yield no GPU measurement. The game supplies the stages, camera and
  workload. See [the diagnostic run](../ridgeline/src/diagnostic-run.js).

## Develop alongside Ghost Commander

Keep shared fixes here and game rules in the game. Importing GhostEngine must work
without a DOM, graphics context, browser storage or game assets. Run `npm test` in
this directory with Node 24 for the engine tests alone.

The [dashboard source](dashboard/src/) is a separate development package.
Run these commands from `GhostEngine/dashboard/` with Node 24. Install Chromium
with `npx playwright install chromium` if needed or set `CHROMIUM_PATH` to a local
Chromium executable.

```sh
npm ci
npm run build
npm run check:build
npm test
npm run test:browser
```

After changing the dashboard or shared engine code, include the rebuilt
`GhostEngine/index.html`. The browser suite reads that file, intercepts its
navigation in memory, and fails on external requests. Keep
[`raster.ts`](dashboard/src/raster.ts) compatible with both AssemblyScript and
JavaScript. The two memory adapters provide the platform-specific operations.
When the scene generator, route or result format changes, bump the benchmark
schema in [`metrics.js`](dashboard/src/metrics.js) to keep comparisons meaningful.

For changes that affect the game, run these commands from `ridgeline/` after `npm ci`.

```sh
npm test
npm run check:build
```

The first command runs both suites. The second rebuilds in memory and fails if the
standalone HTML differs. After an intentional change, run `npm run build`, verify
again and include the updated `index.html` in the same change. An already downloaded
game keeps the engine version embedded at build time.

For rendering changes, run `npm run test:browser` and use the
[performance audit](../ridgeline/PERFORMANCE.md) to compare identical views and
the 60-second rescue on the same hardware. Record the effective renderer and
resolution alongside frame times. A fallback cannot validate fixed 1080p WebGL.
