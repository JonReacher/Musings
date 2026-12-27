# GhostEngine development history

Develop new features in Ghost Commander. Fix shared systems directly in
GhostEngine. When a feature proves useful beyond the game, move the reusable
part here and have the game import it.

## Next review

**Last reviewed Ghost Commander commit** [`d0d6d318`](https://github.com/JonReacher/Musings/commit/d0d6d3187caeab3f9ff026a31cb412f13aa5d179)
from [PR #93](https://github.com/JonReacher/Musings/pull/93).

Run these commands from the repository root. The first line identifies the
last reviewed game revision. The log includes direct commits as well as merges.

```sh
reviewed=d0d6d3187caeab3f9ff026a31cb412f13aa5d179
git fetch origin main
tip=$(git rev-parse origin/main)
git log --first-parent --oneline "$reviewed..$tip" -- ridgeline/ GhostEngine/
git diff --stat "$reviewed" "$tip" -- ridgeline/ GhostEngine/ ':(exclude)ridgeline/index.html'
```

Inspect the source changes behind each PR. The foundation changes below are
already accounted for if their merge appears in the log. For new work, record
what moved into the engine, what stayed in the game and what would make a
deferred feature worth revisiting.

Add the newest entry first, with the date, engine version, reviewed PRs or
commits, decisions and verification results. After a complete review, update
both the checkpoint link and `reviewed` to the last commit covered, even if
nothing moved. A review of selected PRs should leave any gaps open.

## 2026-12-27 · v0.1.0 · Dashboard and test scenes

Built the [standalone dashboard](index.html) on the foundation from
[`776f8fb`](https://github.com/JonReacher/Musings/commit/776f8fb78b510d807e7633fdf38c01c4b74e305f).
This change adds a second consumer of the public API. The shared engine and
Ghost Commander are unchanged. The game review checkpoint remains at PR #93.

- The dashboard uses shared graphics profiles, pixel limits, frame budgeting,
  recovery, timing and statistics. It has separate browser storage keys.
- Keep the inspector, procedural terrain, sky, landmarks, software rasterizer,
  WebGL draws and flyby in [the dashboard](dashboard/src/). The landscape uses
  a flat triangle list. Ghost Commander's indexed terrain and character shaders
  remain specific to that game.
- Use the [comparison steps](README.md#compare-two-profiles) to test a profile
  change. Verify the game separately before promoting a dashboard result to a
  new default. The benchmark schema identifies the workload and report format.

### Dashboard verification

The dashboard's 15 unit tests and Chromium suite passed, including a fixed 720p
run, a 1080p buffer check, forced WebGL loss and retry, restricted browser
capabilities, JSON export and local history. The suite observed no external
requests. WebGL used SwiftShader. Physical GPU performance needs a local run.
All 373 existing tests passed, including the 29 engine tests, and Ghost
Commander's checked-in HTML matched a fresh build byte for byte.

## 2026-12-27 · v0.1.0 · Graphics foundation

Ghost Commander v0.6 became the first consumer of the local
[`ghostengine` package](package.json) in
[`71cbb5b`](https://github.com/JonReacher/Musings/commit/71cbb5b102409612f5fbc1c3fc04234ccb85069e).
The game still builds into a single offline HTML file. The laptop profile
keeps High · Fast software rendering, adaptive resolution and the FPS display.

| Shared in GhostEngine | Kept in Ghost Commander |
| --- | --- |
| [Graphics profiles, pixel budgets and frame pacing](src/performance.js) | Saved preferences, the HUD and [operator detail distances](../ridgeline/src/operator-detail.js) |
| [WebGL options and emulation detection](src/webgl.js) | Renderer creation, scene data and switching canvases during a mission |
| [Recovery after interrupted launches and rendering failures](src/recovery.js) | The game's storage key, page lifecycle and retry controls |
| [GPU timing and sample statistics](src/gpu-timing.js) | Diagnostic scenes, the First Light rescue route and reporting UI |

### What to revisit

- **Visibility.** If another outdoor scene needs spatial culling, test the
  [terrain index](../ridgeline/src/visibility.js) with a different terrain grid.
  Keep the valley's scenery layout in the game.
- **Lighting and edge filtering.** Revisit the [final pass](../ridgeline/src/resolve.js)
  when a second camera setup can exercise it without the rifle and hand projection.
- **Character animation.** Revisit [motion blending](../ridgeline/src/motion.js)
  when a second character rig needs it. Weapon handling, combat timing and
  rescue actions belong to Ghost Commander.

### Verification

All 373 tests passed, including 29 engine tests. The browser suite passed.
All 24 fixed 1080p images matched the reference byte for byte across High · Fast
software, High WebGL and Enhanced WebGL. All six timed rescues finished.
At 896 × 504, average FPS changed from 28.83 to 28.93 and the P95 frame
interval rose from 56.2 to 60.1 ms. The timing runs used software rendering.
WebGL image checks used SwiftShader. Physical GPU timing remains unverified
for this extraction.

See the [comparison commands and measurements](../ridgeline/PERFORMANCE.md#ghostengine-baseline)
and [build checks](README.md#develop-alongside-ghost-commander).
