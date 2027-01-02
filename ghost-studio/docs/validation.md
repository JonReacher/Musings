# Static validation and targeted repairs

Run from the repository root. Use the JSON `issues` array for corrections and `metrics` for measurements.

```sh
node ghost-studio/level.mjs validate ghost-studio/examples/iron-junction.json --limit 8
node ghost-studio/level.mjs validate level.json --budget '{"assets":2000,"triangles":1800000,"coop":true}'
node ghost-studio/level.mjs repair blocked.json --item 0 --radius 3 -o moved.json
node ghost-studio/level.mjs validate moved.json
```

The CLI checks a generated mission against its embedded recipe budget. An explicit `--budget` object or JSON file replaces those limits. An error gives a nonzero exit. Builds and edits are checked before saving. Use `--draft` to save an invalid candidate for inspection. Always choose a new destination.

## Editor previews

`node ghost-studio/level.mjs apply ghost-studio/examples/forces/ashbrook.json --preview --actions '[{"op":"map.cost","at":[20,0]},{"op":"effect.inspect"}]'` runs the same static checks as a saved edit. Read each step in `results`. A disabled or unavailable trigger can be inspected before play. `effect.trigger` warns about enabled cues with no current source. An intentionally unused cue may stay in a draft.

Feature and population actions reject partial results unless `allowPartial:true` is supplied. Review the actual count and proposed items in the error's `result` object. Zero matches still fails. A missing shelter on a disabled group warns until the group is enabled, when it blocks deployment. The [authoring guide](STUDIO_PARITY.md) lists each placement and survey command.

## AI & Forces

`node ghost-studio/level.mjs inspect ghost-studio/examples/forces/alder-green.json --forces` lists the same doors, allocations, capacities and AI budgets as the panel. Errors include unknown IDs, duplicate assignments, conflicting posts, unwalkable routes and shortfalls. A warning on combined peak demand means a wave may need to queue. Disabled groups do not claim actors. See [authoring](AI_FORCES.md) for revision and repair examples.

For formations, `inspect --forces` lists standing positions for each assembly and gate and the indices of support routes. Validation checks destinations against the fighting area, complete staging disks against the setback, every marker against the walking grid, opening seats, faction and support ownership. A `force.queue` warning means potential demand exceeds the shared cap, as in [Ashbrook](../examples/forces/ashbrook.json). An opening roster above the cap is an error. A gate visible from a commander start or an exposed support replacement can be delayed in play.

Static checks cannot predict a moving vehicle or a commander watching a doorway. Use `node ghost-studio/level.mjs combat ghost-studio/examples/forces/alder-green.json --coop --fire loud --seconds 12` for live host checks. Compare the automatically recorded admissions with `--fire quiet` or `--fire suppressed`. Alder Green starts beyond earshot of its camps. Expect zero admissions at insertion. For a positive test, use the [village approach](AI_FORCES.md#level-cli). Visible entry points can also delay admissions. Inspect `deferred`, `groups`, `events` and the mission status.

## Reading the report

- `ok` means zero errors in this static scan. `errors`, `warnings` and `info` are counts. The most severe issues come first. Increase `--limit` if `omitted` is positive. `ms` covers the scan, excluding Node startup and file I/O.
- Each issue has `severity`, `code`, `location`, `cause` and `fix`. Item, road, segment and door indices start at zero. Operation numbers start at one, with zero for classic. Map coordinates are metres, north toward negative Z. Operation marker IDs match Studio. For example `g1-0` is goal A in stage 2.
- **Errors** include unsafe JSON, invalid file or operation structure, missing objectives, failed Commander route or marker checks, deployment failures and explicit budget violations. Studio import and Commander layout checks stop at the first failure. Recheck after each correction.
- **Warnings** flag overlaps, insufficient clearance, steep grades, pressure on rendering or transfer limits, and values Studio would normalize. Deliberate obstructions and joined cover can be valid. Inspect the location before changing anything.
- **Information** includes Studio's large-file prompt above 512 KiB.

## Scope

The matching Studio reader checks mission versions 1–5, numeric precision, duplicate keys, terrain and asset data. Commander builds the actual world with all vehicles, rooms, walls, furnishings and graded foundations. Its mission and operation validators check the classic rescue or three active intel cases, both starts, patrols, extraction, stage prerequisites, required tasks, vehicle targets, alternate positions and connections. The selected deployment and seed are initialized once solo and once with Bravo. `soloSpawn` and `coopSpawn` count active friendly and enemy units before simulation. Future arrivals and unselected variations need their own runtime checks.

The scan uses Studio's footprint index, approach geometry, triangle slopes and Commander collision queries. Doors get a five-metre walking-line check. Warnings start above 25° on approaches or 30° around markers. Road segments use the centerline, a 36 cm walking margin and grade samples at most one metre apart. A rise over 60% triggers a road warning. The scan samples a representative Alpha route through required tasks in order, flagging grades over 100%. The pathfinder allows steep terrain and may choose a shortcut across a cliff even when a good road exists. Actual players may skip conditional stages or choose another route.

Grounding checks use the renderer's rigid-base fit, body tilt, wheel travel and foundation skirt diagnostics. Upright tanks and hedgehogs use the terrain range under their footprint with a 35 cm tolerance at unit scale. These estimates can miss visual gaps or flag conservative bounds. Confirm questionable intersections, entry clearance and terrain in a [Chromium review](browser.md). Static validation never advances gameplay, connects peers or proves a mission winnable.

## Budgets and estimates

Use nonnegative integer maxima for `assets` (scenery), `triangles` (whole models), `boxes` (collision), `rooms` (walk-in buildings), `bytes` (UTF-8 file size) and `sheetBytes` (shared surface sheets). The Studio performance review samples High models on flat ground and reuses samples between runs. It also reports fire sites, authored-condition lamp estimates and the heaviest of its selected 54 m squares in `hotspot`. Above ten million estimated triangles in total or one million in a reviewed square, check loading, memory and frame costs. These are advisory thresholds. Actual visible triangles depend on viewpoint and culling. Sheets exclude mipmaps, light maps, terrain and browser copies. See [the performance audit](PERFORMANCE.md).

`metrics.coop` checks the current network transfer ceiling only. `transferUnits` measures compact runtime JSON, excluding author fields, in UTF-16 code units. Compare to `transferLimit`. A transfer overflow is a warning by default. Set `"coop":true` in the budget to make it an error. Multiplayer still requires compatible builds and a live network test.

## Repair policy

`repair` moves a single obstructed classic Alpha, Bravo, prisoner, extraction, guard or patrol marker using Commander's nearby safe-point search. The default radius is 4 m, with a maximum of 18 m. For a patrol, use `--end` to select its endpoint explicitly. If the start is clear, the command automatically checks its endpoint. Review `change.from` and `change.to`. The command refuses unobstructed markers, lossy imports and unsafe proposals. It preserves scenery, metadata and operation-specific markers. Like a graphical move, the correction counts as a manual edit. Update the source recipe separately for reproducible regeneration or use `update` directly to correct the recipe.

For a failed stage dependency, move or replace the goal in the operation recipe. For a blocked door or road, adjust the affected site, prop or bend. The validator never deletes content or lowers quality to reach a budget.

The synchronous Node API in [validate.mjs](../headless/validate.mjs) exports `validate(mission, {budget, limit})` and `repair(mission, {item, end, radius})`. Both accept JSON text or a Studio map. Pass exact text for file byte counts and duplicate-key checks. Object inputs use compact `editorJSON`. Supply the budget explicitly to the API. Repair returns a fresh `{map, change}` or throws. Validate the result before saving it with `editorJSON`.

## Scale check

Three successive API scans per file on a shared Linux host, Node 24.22.3, with other regression work running. Times include parsing and validation. The same Node process retained terrain and model caches between calls.

| Input | Side (m) | Scenery count | Pass 1 (ms) | Pass 2 (ms) | Pass 3 (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Timber Line | 512 | 3,033 | 627 | 370 | 233 |
| Rimrock Pass | 2,000 | 305 | 1,852 | 258 | 130 |
| Iron Junction | 224 | 826 | 702 | 205 | 240 |
| Synthetic pine grid | 2,000 | 71,975 | 4,547 | 2,109 | 1,604 |

The stress input used a rolling version 2 map at seed 0 and 100% relief, the first 72,000 unit-scale pines of a 269-column grid over 1,900 m, rounded metre coordinates and a 10 m clearance around classic markers. It triggered memory and co-op transfer warnings. The Node process reached 602 MiB resident after all twelve scans. In a separate three-pass run, live V8 heap after explicit garbage collection remained 37 MiB each time. These diagnostics apply to offline validation only. Browser memory and frame rates require independent measurements.

## Controlled operation walks

```sh
node ghost-studio/level.mjs walk ghost-studio/examples/production/missions/freight.json
node ghost-studio/level.mjs walk ghost-studio/examples/production/missions/crossroads.json --operation 2 --seed 42 --coop
```

After static checks, run `node ghost-studio/level.mjs walk FILE [--operation N] [--seed N] [--coop]` to exercise one version 5 operation without a browser. The operation index is one-based. It defaults to the saved selection, or 1 if Classic is selected. The unsigned 32-bit seed defaults to the saved deployment seed. These options apply only to this run.

Commander deploys normally. The test disables hostile units and future hostile arrivals, leaves friendly AI active and follows the navigation grid using ordinary player inputs at 30 simulation steps per second. For Story operations with territory, the walk also removes battlefield support vehicles and barrages while keeping the parked jeeps. Leaders alternate tasks in co-op and both walk to extraction. The game handles searches, vehicle sabotage, capture and defense timers, survival, prerequisite unlocks, conditionals and victory. The driver prioritizes active bonus goals, then the first available required goal. An Any stage can end while another task is in progress.

The JSON report uses `mode:"controlled"` and `threats:"disabled"`. Look for `ok:true` and `reason:"won"`. `reached` lists completed goals in file order, `seconds` measures simulated time and `ms` measures elapsed execution. On failure, inspect `reason`, `error` and any `blocked` coordinates or waypoint. The driver stops on a stalled approach, a missed interaction, a task that fails to complete after its timer, one simulated hour or 60 seconds elapsed during stepping. An interrupted walk warrants inspection. A human may find a different route.

Each run covers one branch and seed. With threats disabled, alarm-dependent stages usually stay inactive. A completed walk gives no assurance of combat balance, hostile reinforcement timing, visual quality or live peer connectivity. Use a [browser smoke test](browser.md) for the rendering and input surfaces. For API use, pass a Studio map from `readMission` to `walk(map, {index, seed, coop})` in [walk.mjs](../headless/walk.mjs).

### Effects budgets

On a map with effects or a battlefield, `metrics.effects` reports first-activation density over a 27 m radius, overlap estimates, per-pool capacity and pressure warnings. `budget.effectInstances` limits the total instances in one activation of every enabled, nonzero-chance effect, including scatter and path copies. `budget.effectRate` limits the expected repeat requests per second before variation and culling. Events assume each cooldown is met. Both limits use nonnegative whole numbers. One-shots still count toward the instance limit. Battery salvos contribute to the pool estimates. Measure device performance in Playtest. See [Project Inferno](../../ridgeline/PROJECT_INFERNO_PART3.md).
