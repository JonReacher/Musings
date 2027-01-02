# AI & Forces verification

January 2, 2027. Run from the repository root with Node 24, Python Playwright and Chromium. The [handoff](AI_FORCES_HANDOFF.md) records the integration audit and milestone results. The [authoring guide](AI_FORCES.md) has the three reproducible maps and [Studio parity](STUDIO_PARITY.md) covers graphical and Level CLI equivalents.

## Repeat the checks

Install once with `npm --prefix ridgeline ci`. Rebuild the two standalone pages together and regenerate the local instrumented Commander fixture after source changes. Set `CHROMIUM` if the browser is outside `/usr/bin/chromium`. For an interactive display run `HEADED=1 FORCE_SHOTS=studio-shots python3 ghost-studio/test-forces.py`. The same script passed in a full Chromium window on a virtual display and in headless Chromium.

```sh
node --test ridgeline/tests/force-*.test.js ghost-studio/test-forces.mjs
npm --prefix ridgeline test
node --test ghost-studio/test-*.mjs
npm --prefix ridgeline run build
npm --prefix ridgeline run build:qa
python3 ghost-studio/test-forces.py
python3 ghost-studio/test-headless-browser.py
node ridgeline/tests/force-coop-browser.mjs
node ridgeline/tests/force-visibility-browser.mjs
node ridgeline/tests/territory-browser.mjs
node ridgeline/tests/territory-report-browser.mjs
node ridgeline/tests/story-browser.mjs
python3 ghost-studio/test-deployment.py
```

Use a new output directory for each set of captures.

```sh
node ghost-studio/level.mjs verify ghost-studio/examples/forces/ashbrook.json
node ghost-studio/level.mjs combat ghost-studio/examples/forces/ashbrook.json --coop --seconds 15 --fire quiet
node ghost-studio/level.mjs combat ghost-studio/examples/forces/ashbrook.json --coop --seconds 15 --fire loud
python3 ghost-studio/headless/browser.py ghost-studio/examples/forces/ashbrook.json --coop --webgl --fire loud --seconds 15 --frames 3 --out shots --views spawn,street,map
```

### Authoring, combat and objectives

The complete Node runs passed 1,050 Commander and 300 Studio tests. All 28 Studio browser scripts passed, including the isolated roster build, draft protection, compact layouts, 3D placement, day and night rescue, operations, effects, asset brushes, terrain, foliage and the performance review. The roster test works in a disposable copy and verifies that ordinary builds do not need the example library.

- Rebuilt the mixed example in the CLI. In Studio, edited only the orchard interval from 4 to 11 s, exercised undo, redo, named save and reload, then exported and deployed it in Commander. A parallel CLI edit matched the complete editable file and the quiet and loud results. The reverse test started with graphical authoring, exported both policies and edited the result through the CLI. Checked preset generation, cancel, attachment repair, conversion and operation switching. After removing the control rule with Battlefield still enabled, the briefing showed the rescue. Changing from Classic control to a staged search also changed the controls help.
- The combat checks use actual inputs, normal damage and AI. The separate controlled walks stand down the opposition to exercise routes. In Alder Green, 12 seconds of quiet play left 13 concealed, a loud shot left nine. In Ashbrook at 15 seconds, quiet and suppressed probes preserved both local reserves. The loud shot mobilized the village alone. The two formations retained 21 and 24 under both conditions.
- The two selections on all three templates ran with threats enabled in solo and co-op under quiet, suppressed and loud inputs. All 36 short probes passed. The browser now restarts after its timing pan so the camera frame count cannot change the fight. With a real loud shot on tick seven the CLI and Commander agreed on all 11 Ashbrook arrivals through 15 seconds, including group IDs, slots, times and positions. Peak active AI was 34.
- Slate Junction sent its first wave through two southern gates at 15.03 and 15.13 seconds. At seed 719 with both players stationary, the enemy held the classic objective for 90 seconds and won at 105.30 seconds. Both commanders still had full health. The same formations remained in play through 120 seconds of the staged search.
- Covered observed and unobserved losses, locality, blocked doors, occupied approaches, jammed and reopened routes, depletion, map and group caps, dedicated sentries, section membership, player orders, Director pacing and vehicle credit ownership. The fixture with a watched rally proves an independent delayed guard can still arrive.
- Classic rescue and intel, a control objective, staged operations and Story use the same portable layer. Three solo replays of one Story checkpoint matched positions, balances, random streams and diagnostic events. A co-op Story test exercised the separate battle result, later arrivals, fresh guest, soldier switch and joint extraction.

### Visibility and co-op

The first infantry screen could miss a partial shoulder between rays through openings. Repeated the search with more probes and a margin inside solid cover. On Ashbrook, two exploratory sweeps found zero exposed samples among 731 and 2,647 accepted observer/entry pairs respectively. The committed test preserves three failures from development and checks 960 seeded candidate poses with independent, unpadded offsets. Sight tests run only on attempts and consider both commanders regardless of facing. Neither moving vehicles nor smoke can make a site eligible.

The independent WebGL test points the camera at each new arrival and draws the same tick with the soldier present, waiting, then present again. On Enhanced High, two village interiors at 44 and 95 m from Alpha and two gate entries at 133 and 134 m from Bravo produced zero changed pixels each. Removing visible squadmates at 5 m changed 24,229 and 10,749 pixels. This checks those specific rendered sightlines. It does not exhaust all camera positions on other maps.

A separate Slate Junction check found two views where a tank hull was hidden and the tip of its antenna was visible. At 8× zoom the two views changed 72 and 30 pixels. The support check now projects the whole vehicle, including its turret, antenna, gun or rotors, on the near side of its entry. It uses the same ground slope as the model and skips spans already covered by a solid part. Both exposed angles defer with no debit. At two screened angles, 148 and 145 m away, the tanks changed zero pixels. Each vehicle used one credit on the next valid retry. The Studio test uses the same combat probe as the CLI to check a delayed first sortie visible only to Bravo. Neither waiting nor a first sortie consumes a replacement.

An exploratory sweep on the same map used seed 535 and 13,000 observer draws around each tank, 32–164 m from its origin. After rejecting blocked positions and the outer 18 m, 23,069 observations remained. The earlier check accepted 51 views with a clear ray to a sampled mesh vertex. The revised check accepted 2,013 concealed views with zero such rays. The committed tests retain both exposed angles and the two concealed controls. This sample does not cover all player positions or user layouts.

The browser lobby test moves Bravo's start so only Bravo observes all 98 candidate positions at the southern gates from beyond the clearance radius. The test checks activation, waiting flags, positions, stable ownership, suspension, a third browser profile resuming the game, and restart. Across 215 state packets, four village soldiers and two northern soldiers deployed while two southern soldiers waited without spending reserves. The browser test uses an ordered in-memory link. The following separate native tests use real local WebRTC data channels and no public broker.

```sh
npm install --prefix ridgeline/tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0 ws@8 https-proxy-agent@9
node ridgeline/tests/network-live.mjs --direct --forces
node ridgeline/tests/network-live.mjs --direct --story
node ridgeline/tests/network-live.mjs --direct --cinder
node ridgeline/tests/network-live.mjs --direct
```

At 100 active AI the WebRTC test disconnects with two field waves pending, welcomes a fresh peer, checks the original host ledger and both rosters, continues the fight and restarts from the initial state. Guests receive ordinary validated actor snapshots. Hidden budgets and diagnostics stay on the host. This verifies direct local networking. NAT traversal and internet latency were outside the test.

## Reproducing the measurements

```sh
node ridgeline/tests/territory-profile.mjs --seconds 120 --seed 7 --cpu
node ridgeline/tests/force-profile.mjs --seconds 120
node ridgeline/tests/force-profile.mjs --seconds 600
node ridgeline/tests/profile-battlefields.mjs --backend worker --assets high --scenes ashbrook,pressure,crossing --frames 300 --warmup 40 --pictures 12,108,192,300 --repeat 3 --out reports/mixed
node ridgeline/tests/profile-terrain-webgl.mjs --frames 140 --sweep 12 --out reports/terrain
```

### Simulation and state packets

Node 24.22.3. Both commanders withdraw down separate lines and crouch after the opening shot. A stationary team under fire can lose in under 30 seconds. The pressure copy retains the same terrain, routes and posts while increasing the formations to 32 starters each and accelerating arrivals. It uses the full 112 fixed AI slots. The host steps at 30 Hz, serializes every second tick and checks replica acceptance, health, waiting flags, ownership and the 15,900-character packet limit. Timings include all gameplay. The codec is measured separately.

| 120 s, seed 923 | Peak AI | Step p95 | Arrival ticks | Arrival p95 | Encode / decode p95 | Largest state |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ashbrook | 43 | 0.258 ms | 53 | 0.653 ms | 0.097 / 0.269 ms | 4,426 |
| Pressure | 100 | 0.405 ms | 159 | 0.530 ms | 0.119 / 0.279 ms | 7,039 |

Each trial accepted 1,800 snapshots. In the pressure trial at least two groups queued on 3,012 ticks. The slowest arrival took 1.59 ms across both runs. The slowest overall tick took 22.56 ms. Both ten-minute runs finished live with 9,000 snapshots each. The orchard still had six reserves in each and both friendly field pools were empty. The hostile field pools had three and 137 left respectively. Ledgers, active limits and replica comparisons held throughout.

### Rendered combat

Chromium 156.0.8078.79. The software worker used High assets at a fixed 960 × 540. Each row covers three 300-frame runs after 40 warmup frames and a restart. Sampled poses and pixels matched between repeats. FPS is the median of the three runs. Frame and step percentiles pool individual frames. Arrival measurements include a frame only if at least one actor entered. The extra crossing camera moves Alpha to the field while Bravo fires in the village. Up to 55 AI passed range and camera frustum checks there. Terrain and buildings can still occlude them.

| View | Peak AI | FPS | Frame p95 | Step p95 | Arrival frames | Arrival frame p95 | Arrival step p95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Village | 32 | 58.47 | 21.28 ms | 0.71 ms | 24 | 22.39 ms | 1.60 ms |
| Village under pressure | 100 | 57.78 | 22.59 ms | 1.20 ms | 51 | 27.91 ms | 1.85 ms |
| Crossing under pressure | 100 | 56.75 | 23.91 ms | 1.41 ms | 51 | 27.89 ms | 2.57 ms |

The slowest crossing arrival frame took 36.76 ms with a 6.38 ms simulation step. All three routes had occasional frames over 50 ms. Results measure this Cloud machine and backend. For real display performance use [P → Save stats on the target device](PERFORMANCE.md#full-quality-webgl-playtests).

### Comparison to main before the overhaul

- Cinder Lane at seed 7 matched the [original trajectory digest](AI_FORCES_HANDOFF.md#1-shared-contract), shots, losses, control counts and remaining reserves after 3,600 ticks. Host wall p95 changed from 0.750 to 0.743 ms. The shipped map and roster are unchanged.
- Compared QA fixtures against `5f52fc6` using High assets and the same worker, size and warmup as above. Used 84 frames for `battle` because the stationary test squad can lose at frame 86. Used 300 frames for `forest,town,fire,ledger,blackout,larkspur,nightfall`. Three paired runs per build matched game state and sampled frame buffers on all 546 comparisons. On the first comparison Blackout slowed from 40.06 to 36.36 FPS. Repeated with the final fixture alternating build order on four routes. All 246 further samples matched. Medians below include the variability in both directions.
- Compared the final QA fixture and pre-change fixture at Enhanced WebGL 2 High, SwiftShader, 1920 × 974 with adaptive resolution off. All ten fixed PNGs matched byte for byte. The 120 moving captures matched submission counts, poses and buffer traffic. Larkspur averaged 45 calls and 418,141 triangles, First Light averaged 56 and 453,038. The p95 JavaScript preparation time changed from 0.5 to 0.4 ms for Larkspur and 0.3 to 0.4 ms for First Light. First Light measured 0.3 ms on #150. This excludes GPU work.

| Repeat, three paired trials | Mean FPS before / after | Frame p95 before / after | Slowest simulation step before / after |
| --- | ---: | ---: | ---: |
| Battle | 50.36 / 52.90 | 26.29 / 24.80 ms | 2.17 / 1.95 ms |
| Blackout | 38.02 / 37.89 | 34.03 / 34.16 ms | 2.28 / 2.15 ms |
| Nightfall | 59.95 / 60.18 | 22.64 / 22.50 ms | 0.65 / 0.66 ms |
| Town | 76.98 / 73.69 | 16.22 / 17.23 ms | 7.01 / 1.17 ms |

Use the same driver with `--file` pointing at each QA fixture. Give each run its own directory, then pass alternating before and after directories to `node ridgeline/tests/compare-battlefields.mjs`. Keep the settings and commands identical for each pair. See [performance checks](PERFORMANCE.md).
