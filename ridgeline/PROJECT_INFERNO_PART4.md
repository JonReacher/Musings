# Project Inferno · Part 4

[Commander](https://jonragland.com/ridgeline/?mission=cinder-inferno) · [Original Cinder Lane](https://jonragland.com/ridgeline/?mission=cinder-lane) · [Studio](https://jonragland.com/ghost-studio/)

The baseline is main `b080476` after [PR 117](https://github.com/JonReacher/Musings/pull/117). Part 4 builds on [combat and sound](PROJECT_INFERNO.md), [the host simulation](PROJECT_INFERNO_PART2.md) and [Studio](PROJECT_INFERNO_PART3.md). Use Node 24, run `npm ci` under ridgeline, then `npm run build:qa` for tests and `npm run build` to regenerate both release pages. Keep the map and game code in the same release.

## Play the current battle

Open **Cinder Lane: Inferno** in solo or choose it as the host in Online co-op. Both commanders need the current release. Alpha and Bravo each lead a five-person squad. They are included in friendly starting strength. The rest of the army acts independently.

- Hold twice the opposing infantry strength inside the 98 m circle for two uninterrupted minutes. At 40 against 20 the clock runs. At 40 against 21 it resets. Vehicles provide fire support. Presence on foot determines control.
- From Alpha, walk roughly 30 m north onto the South Battery roof. The slope leads to the overlook at (0, 60). Press **Tab** or **View** to locate Church Row, Market and Machine Works. The named positions are landmarks, and the ring is the scoring area.
- Watch for green friendly tracers and red enemy tracers from infantry and mounted guns. Reinforcements carry the same colors. Press **I** or **X + Y** without LT to change your own load. The [field controls](README.md#field-controls-and-settings) cover aiming, bipods, leaning and grenades.
- Both armies deploy Riflemen, Recon, Engineers and Support. Expect bursts from Support and longer sight lines from Recon. Crossing squads try to wait while you aim or fire. Watch the ground around downed allies, as a follow-up hit ends a rescue.
- Your squad starts on **Hold fire** and returns fire when attacked. **Q** or **LB** opens orders. Hold part of the line with one pair and send the other to reinforce an exposed approach. A soldier covering a gate from outside the circle contributes only after entering it.
- Independent sections run to their assigned streets in pairs. Enemies can open fire on exposed troops at 250 ft (76.2 m). Rangers generally close to 100 ft before firing, except for Recon and soldiers returning fire. On contact, look for one pair crossing while the other crouches and fires. They use nearby cover, step out to shoot and duck back under pressure. Once a pair secures a position, the other can move up.
- Both factions start with 40 soldiers and can field up to 44 each. Up to six more can arrive every 18 seconds. The first 40 cost no reserve. A blocked entry costs nothing. The timer keeps running on the tactical map and during a co-op field menu. Pausing solo freezes it.
- Reinforcements approach from behind the bases at Z = ±156 m. In Night Register they start farther out at the southern farms and northern fuel park. On territorial maps with a radius greater than 48 m, keep entrances screened from both commanders. If every entrance is exposed, the wave waits for the next interval.
- Read the final chart alongside the ledger. A side can win while the other still has soldiers in reserve if its opponents cannot reach the ring in time.

For another map, open **Mission → Objective → Territorial Supremacy** in [Ghost Studio](https://jonragland.com/ghost-studio/). See [authoring and validation](#author-another-territorial-supremacy-mission) for placement, presets, the Level CLI and transfer checks. The milestone notes below describe successive builds, including earlier rescue and balance experiments.

## Milestone 1 · inferno/cinder-lane-map

### Expanded city

[Inferno](https://jonragland.com/ridgeline/?mission=cinder-inferno) covers 320 × 320 m, four times [Cinder Lane’s](https://jonragland.com/ridgeline/?mission=cinder-lane) area. Both open independently in Studio and Commander. Street names below refer to the layout in [the editable v4 file](missions/cinder-inferno.json).

The milestone 1 deployment was a night rescue. Cross South Battery, find the scout in the northern freight hall and escort them beyond the town. The damaged shops, street lamps and burning cars lead from the southern approaches to an east–west market street at Z = 0. Pass through the church district on the west, the machine works on the east or cut between them through the square. **Bunker rooftop** in Studio raises a walkable concrete roof on the shared terrain. All three sealed bunkers have a 5 m roof and four sloped approaches. Walk north from Alpha toward (0, 60) for the longest sightline. The flanking roofs at (−56, 16) and (56, −16) overlook the western and eastern approaches. Ordinary tenement roofs remain inaccessible.

Keep the four north–south armoured lanes at X = ±24 and ±72 open. Each clears 2.1 m on both sides between Z = ±145. Both assembly grounds at (0, ±130) connect to (−48, 0), (0, 0), (48, 0) and all roofs. These suit a 100 m control radius centred on the market.

Level CLI validation with the co-op budget returned no errors or warnings. 1,041 scenery records, 64 walk-in buildings, 208 doors, 17 fires and 26 burning windows. Estimated 1,506,430 triangles and 53,510 of 165,000 transfer units. The three checks in `tests/cinder-city.test.js` exercise export/import, area, approaches, terrain cover and walking over South Battery. Separate 30 Hz input runs with guards disabled won via both Alpha and Bravo. A solo live rush won after 59.5 simulation seconds with the squad neutralizing eight guards. Leaving Alpha behind and charging with Bravo alone failed to complete the two-person rescue. These checks establish routes and opportunity, not balance.

### Validation

The release playthrough in Chromium tested both links, walking, a Hold order, tactical map, pause, restart and exit. The QA fixture exercised the scout interaction and rendered the street, aerial, insertion, map and southern overlook views. Two browser profiles transferred the mission in ten chunks and confirmed a Bravo input. This uses an in-memory channel. The Commander regression run passed 826 tests and flagged a stale 64-asset expectation. The corrected suite exercises the new High-detail rooftop, all four asset tests passed on rerun. Three additional city tests passed. Repeat with `node tests/cinder-browser.mjs`, `--original`, `--live`, `node tests/check-mission-coop.mjs missions/cinder-inferno.json` and `node tests/cinder-profile.mjs`.

Measurements use 100 completed frames at the authored night spawn with software rendering and Basic assets in a 1280 × 720 window. The original mission averaged 21.19 FPS, p95 86.3 ms, median 19 draw calls, 203 MiB sampled JS heap and 4.72 s to first draw. This shared CPU varies with load. The separate native 1080p High inspection on the new map during concurrent builds averaged 800 ms per draw over eight turning frames. Hardware GPU performance remains unmeasured.

Inferno in the same 100-frame test averaged 26.67 FPS with p95 82.7 ms, median 26 calls, 311 MiB sampled heap, and 9.28 s to first draw. Adaptive rendering ended at 576 × 324 compared with 480 × 270 on Cinder Lane. These are different camera views and resolutions. The next step is the reusable mission rule, followed by finite attrition.

## Milestone 2 · inferno/territorial-supremacy

[Expanded city PR 118](https://github.com/JonReacher/Musings/pull/118) merged at `1b66246`. Both public pages matched the release files. The new rule can be used on any version 4 battlefield. The city retained its rescue objective through milestone 5.

Add `"territory":{"x":0,"z":0,"radius":28,"ratio":2,"hold":120,"minimum":1}` to the battlefield in Ash Crossing, for example. Coordinates and radius are metres. Ratio must exceed one. A minimum of one, ratio of two and continuous hold of 120 mission seconds are the defaults. The entire ring must fit the map and include a reachable tactical point. Classic rescue and case markers remain editable but are dormant during this deployment. Omit territory to restore the former objectives.

The three positions direct local movement. Only the circle determines victory. A soldier on its boundary qualifies. A sole occupying faction still has to meet the minimum and complete the hold. The host samples the canonical actor table after damage, treatment and movement. It skips unspawned, incapacitated, embarked or dead actors. A transfer starts a new hold, losing the ratio resets it, and an empty zone earns no time. A wipe of Alpha alone does not decide the result. Solo pause stops the simulation. A connected player's field menu leaves the shared clock running, while disconnect suspension stops it for both.

The matched co-op capability carries absolute totals, leader and hold time. Guests never count interpolated poses or apply awards. The 108 network tests included malformed snapshots, duplicate packets, termination, restart and rejoin. The UI tests check the ring and tactical cursor. `node tests/territory-browser.mjs` in ridgeline loads South Hill from a normal browser save, issues Hold, opens the chart, pauses during a six-second hold, wins and restarts. Both QA and release passed. To repeat core tests, run `node --test tests/territory*.test.js tests/inferno-network.test.js`. The next branch adds finite forces. This first rule-only release disables automatic infantry recycling and shows zero reserves.

## Milestone 3 · inferno/attrition-reinforcements

[Territorial rules PR 119](https://github.com/JonReacher/Musings/pull/119) merged at `27d735c`. Both deployed pages matched the checked builds. The following entries show the original file defaults. They still apply when loading older raw missions. New Studio missions use the settings documented in milestone 9. Two independent `sides` are always in friendly, enemy order.

```json
{
  "timeLimit":0, "resolution":"draw",
  "sides":[
    {"start":40,"cap":50,"reserve":150,"interval":45,"wave":10,
     "starts":[{"x":0,"z":32}],"spawns":[{"x":0,"z":32}],"route":[],
     "vehicles":true,"replacements":4},
    {}
  ]
}
```

Each omitted list of starts or gates inherits the corresponding base. Use one to eight starting positions, one to eight gates outside the ring, and up to twelve waypoints shared by that faction. The host tries physical positions around clear gates. A blocked opening retries. A missed wave waits for the next scheduled opportunity. The AI can bypass a stalled waypoint but earns no control until it actually enters the ring.

The five Alpha and, in co-op, five Bravo soldiers come out of friendly starting strength. Reserve at least ten friendly seats for compatibility. The other starting troops and replacements use stable slots up to each cap. A wounded player retains a slot until death. No free player replacements are issued. Each successful deployment after opening debits one reserve soldier. Only active actors consume AI work. The director, carriers and incidents cannot bypass the clock. Carriers provide covering fire. The engine has no embarkable passenger simulation. Each support route has one initial deployment and all subsequent sorties spend a faction replacement, including helicopter returns.

A zero limit means no deadline. Set `timeLimit` in whole seconds and choose `draw` or `majority`. Majority compares eligible infantry inside at expiry. Ties draw. A completed hold takes priority on the same tick. Mutual elimination with no reserves and no pending opening forces draws immediately. Elimination on one side alone does not win the mission.

In Chromium the three-person South Hill reserve fell to one and then zero in two waves. A two-profile QA deployment agreed at 40 soldiers and 150 reserves per side, acknowledged Bravo input and fit 110 actor slots. A 96-second host/replica run accepted 1,440 snapshots (7,792 characters at peak). The focused tests cover full and partial waves, blocked gates, revive eligibility, vehicle budgets, timeouts, transfer and restart. Run `node --test tests/territory*.test.js tests/inferno-network.test.js` in ridgeline. Continue with the AI comparison before releasing the city configuration.

## Milestone 4 · inferno/territorial-ai-balance

[Finite forces PR 120](https://github.com/JonReacher/Musings/pull/120) merged at `db90228`. Territorial units choose reachable posts inside the ring around multiple tactical anchors, respecting firing lanes and leaving space for armor. Depleted sections regroup. The defending force holds useful cover while challengers redirect and make a final push. Late pressure changes orders and director pacing. Both field armies use the same rifles, roles, target selection, lane checks, burst dispersion, suppression and blast rules. The player keeps their chosen squad. Arrival rates and damage never depend on the scoreboard.

### Controlled comparison

Use `node tests/territory-trials.mjs --rounds 8 --jobs 2` and `node tests/territory-trials.mjs --modes ai --rounds 16 --seed 9 --jobs 2`. The test fixture pairs cover, armor, guns and batteries on a small district with 16 starting soldiers, 16 reserves each, 20 active slots and a 30-second hold. It returns player seats to the starting muster for AI-only trials. The other profiles retain the same kits and a stationary lead who does not shoot. The harness issues actual squad commands.

| Profile | Friendly wins | Enemy wins | Draws | Mean seconds | Mean squad kills | Mean squad dead |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AI only | 11 | 12 | 1 | 85.5 | — | — |
| Hold fire at spawn | 0 | 8 | 0 | 71.9 | 0 | 1.25 |
| Charge while holding fire | 0 | 8 | 0 | 66.0 | 0 | 4.25 |
| Advance to the middle | 6 | 2 | 0 | 85.1 | 9 | 4.25 |
| Assault on two flanks, crouch and send aid | 8 | 0 | 0 | 45.8 | 17 | 1 |

Across 24 AI-only seeds the friendly and hostile armies averaged 24.50 / 25.79 deaths, 14.12 / 14.29 reserves used, 5.62 / 4.50 standing at finish and 17.65 / 18.48 total seconds of superiority. Both armies contested the circle for 46.3 s on average. They lost 2.04 / 1.96 vehicles and suffered 2.29 / 3.54 vehicle downs and 1.83 / 2.04 barrage downs. No rounds hit the five-minute observation cutoff. The eight paired command samples indicate that preserving an active squad can change the outcome. They cannot establish a precise win probability or the pacing of a larger map.

Thirty-four focused tests passed including an unassisted firefight, symmetric combat rules, ammo and pressure transitions. Chromium completed South Hill with the new AI. Next integrate the Studio panel and profile the full city separately.

## Milestone 5 · inferno/studio-territorial-supremacy

[AI and balance PR 121](https://github.com/JonReacher/Musings/pull/121) merged at `1d75cbb`.

### Author another Territorial Supremacy mission

Open **Mission → Objective → Territorial Supremacy**. Review the route check and victory conditions, then choose **Apply & edit battlefield**. For a fresh draft or an existing battle, **Battlefield → Territorial Supremacy** reaches the same controls directly. This upgrades a classic file to version 4 on Apply. A version 5 staged operation needs a separate classic copy. Rescue, extraction, case and guard markers remain in the file for later use. Alpha and Bravo still enter from the squad markers.

- **Control zone** shows the scoring circle in Map and 3D. Drag the center or resize with the square handle at the eastern edge. Enter precise coordinates and a radius in metres in the inspector. Set ratio, continuous hold, minimum occupation and a time limit in seconds. Zero disables the limit. Majority counts infantry in the circle at expiry and draws on a tie.
- **Friendly** and **Enemy** each have a starting force, active cap, extra reserve, wave size, interval, vehicle switch and shared replacement count. Friendly includes player squads and requires at least ten starting places. Mirror copies force settings to the opposite side while keeping its own pins and routes.
- **Place a pin → Add**, then click on the map. Deployment circles place the initial independent infantry, diamonds mark reinforcement gates, and numbered waypoints set a shared approach sequence for that side. Select coincident pins from the list. Drag, Move or type coordinates. Dashed lines show the intended sequence. The simulation computes walking paths at runtime. Gates must be outside the scoring circle. Keep a reachable **Position** inside the circle, even if the center falls on a building.
- **Director** controls contact, lull, rally and surge pacing. Each side's wave settings and reserves stay in force through all phases. Use **Support**, **Barrages** and **Events** for vehicles, damaging strikes, smoke and scripted incidents. Use the existing **Effects Library** for visual and audio cues.
- An invalid setup disables Apply and Save. Red crosses identify failed checks with a known location. Advisories cover high infantry caps, heavy reinforcement or vehicle demands, unused support, a minimum the side cannot field, a ratio possible only in an empty opposing zone and time limits shorter than the hold. Asymmetric missions remain valid.
- **My battlefield presets** saves a named copy of the battle layer in this browser. Load it on another map and recheck placements. Apply commits a single history step. Playtest, export and import use the same Commander rules. Switching back to rescue or intel drops the territorial rules while retaining the battle layer. Disable warfare removes that layer.

### Level CLI

Use `node ghost-studio/level.mjs catalog battlefield territory` for a complete example, and `catalog schema territory` or `catalog schema sides` for field names. Set `battlefield.territory` alongside the three points, two bases, squads, waveSeconds and optional support schedules in a version 4 recipe. A minimal addition is `{"x":0,"z":0,"radius":28}`. Omitted sides inherit the bases for their initial deployment and reinforcement entrances. A supplied `sides` array contains friendly then enemy. Use `starts` and `spawns` lists of one to eight positions and a `route` of zero to twelve waypoints. Each position uses `{"x":0,"z":32}` in metres. Set `start`, `reserve`, `wave`, `interval`, `cap`, `vehicles` and `replacements` independently. The zone accepts `ratio`, `hold`, `minimum`, `timeLimit` and `resolution` (`draw` or `majority`). Use `update` on a recipe or `edit` on a placed source, e.g. `--set battlefield.territory.sides.1.reserve=125`. Validation reports force totals and caps in `metrics.territory`, samples routes to positions inside the circle and checks both solo and co-op deployment. Inspect warnings for obstructed openings or excessive load.

### Checks

`node --test --test-concurrency=1 ghost-studio/test-battle-*.mjs` passed all 13 tests. `python3 ghost-studio/test-territory.py` authors Battery Road and exercises cancellation, resize, move, undo, asymmetric reserves, invalid reinforcement gates, presets, 3D, export and Playtest, then imports that JSON in a fresh Commander profile. The complete integrated release requires both HTML pages rebuilt. `STUDIO_ONLY=1` restricts the script to Studio. Tests in that mode verified the authored force counts and loaded the in-game HUD.

The integrated Chromium run passed. Battery Road deployed in a fresh Commander profile after the Studio round trip with the two independent reserves intact. The browser inspection tool now probes real occupancy instead of searching for a classic interaction. The next milestone configures the large city with these same fields.

## Milestone 6 · inferno/battle-configuration

[Studio PR 122](https://github.com/JonReacher/Musings/pull/122) merged at `46a8424`. Both public responses matched. The previous Battlefield and Mission browser exercises passed with longer waits under concurrent builds.

### Hold the market

The city now opens as Territorial Supremacy. The earlier rescue layout is preserved in the milestone 1 commit. The 98 m ring covers Church Row, Market and Machine Works. Each faction opens with 40 soldiers in total. Each can field up to 44, including the friendly player squads. Three entry lanes per side start outside the circle at Z = ±132 m. Every 18 seconds, up to six replacements can walk in. The city uses 290 additional friendly and 240 additional enemy soldiers during this tuning pass. The larger friendly reserve offsets the heavier casualties observed on the southern approaches. The 2 to 1 rule, continuous 120 seconds, minimum one soldier and disabled time limit are unchanged.

Each side has two tank routes, two APC routes, a helicopter pass and a machine gun. Each has 18 follow-on support deployments. APCs provide fire support. The engine has no boardable personnel transport. Two mortar areas and one artillery area share the schedule with smoke, flares and distant fire. Nine incidents and the Inferno director vary the pressure. The existing Studio effects system supplies 39 cues, including delayed and damage-triggered activity. The authored lighting is night throughout, as the engine chooses a lighting state at deployment.

In a large zone, one pair covers the deeper approaches while the other pair advances near the named position. They rotate every 67 seconds on new orders. Each goal still needs a valid route, separation and clearance from armour lanes. Both sides use the same logic. The final phase has no extra damage, free soldiers or delay on a valid hold.

### Validation and tuning

- The first tightly clustered city battles could end in under five minutes. With deeper defence, five reinforcements every 28 seconds and 150 reserves, seeds 47–49 ended after 686, 755 and 926 seconds without any player squads. Two enemy wins, one friendly win. The duration missed the new minimum target in two rounds.
- In the QA browser with that earlier stock, the commander climbed South Battery and stood at (0,60) through 310 seconds with 60 HP and no shots fired. The armies fired 2,479 and 2,286 rounds, suffered 53 losses each, and received 11 waves apiece. The run recorded 50 mortar impacts, 34 artillery impacts, 18 lost support units including emplacements and all nine incident types. Sampled peaks included 88 infantry, nine live support units, 48 voices, 46 tracer lines, 768 particles, four lights, 64 scars and 180 plume instances. This exercise stepped every simulation tick with a rendered sample each half second. It does not measure real-time FPS.
- The two-profile co-op exercise exposed a 24-second heartbeat that expired when either renderer built a large city. During territorial launch or restart, allow up to 120 seconds for the other peer after the local scene is ready. Resume normal disconnection detection during live play. The paired test uses the real protocol over a local ordered channel.
- Repeat with `node tests/check-mission-coop.mjs missions/cinder-inferno.json`, `node tests/cinder-roof.mjs` and `node tests/territory-trials.mjs --map missions/cinder-inferno.json --rounds 15 --jobs 3 --modes ai --seconds 2700 --seed 101` under ridgeline. The AI harness removes player leaders and substitutes independent soldiers from the opening allotment. An idle player still affects decisions and counts in the ring. Trial support losses include emplacements.
- With the 18-second interval, 240 friendly and 255 enemy reserves, seeds 47–58 lasted 18:19 to 23:17 and averaged 20:01. All twelve finished by continuous hold. Eleven enemy wins (91.7%) exceeded the requested 60–70% range. The next sample uses fresh seeds and changes only the finite reserves.
- In the revised city the first three seeds, 101–103, ended after 1,397, 1,573 and 1,110 seconds with two enemy wins. The longer sample continues during integration. All 48 focused checks passed, including a live climb and descent and a slow-loading heartbeat test. Two Chromium profiles exchanged 12 chunks and 98 actor slots, acknowledged a Bravo input and agreed on 40 inside per side with 290 and 240 reserves. Solo release checks covered walking, orders, map, pause, restart and exit. Level validation found zero errors and nine advisories for high support density, active infantry and coincident effect peaks.

## Milestone 7 · inferno/battle-report

[City battle PR 123](https://github.com/JonReacher/Musings/pull/123) merged at `037eefe`. Both deployed pages matched. The balance goal was subsequently revised to 70–80% enemy victories when no player squad is present, with at least 15 minutes of fighting. The first six AI-only trials at 290 / 240 split three wins apiece, lasting 18:30 to 26:13. Testing the next force allocation against the original set of twelve full-city seeds keeps the comparison reproducible.

### What decided the battle

The host counts time contested, empty, below minimum and under each side’s superiority, plus the number of countdowns started. The report explains the hold, elimination or time-limit result. The chart uses up to 65 real count samples including the opening and final tick. It halves the previous history when full and doubles the sampling interval. Totals use every tick, even when a short reversal falls between samples.

Both commanders see the infantry ledger, surviving force and reserves. Killed infantry equal all deployed less active and still-revivable casualties. Mobile vehicle totals exclude stationary machine guns. Each squad gets its own kills, dead and wounded. Presence is elapsed time with at least one eligible member inside the circle. Two members inside for the same second contribute one second. Kill credit requires a tracked attacker.

Only the completed sample series travels on the wire. It is part of the validated terminal snapshot so a late Bravo sees the same chart without replaying events. Territorial compatibility advances to revision 3. Both clients need the same build. Restart discards the previous report. Legacy missions retain the original results screen.

### Validation

The isolated implementation passed 136 focused tests, including a maximum-roster packet. After city integration 37 report, territorial and network tests passed. Two separate Chromium profiles agreed on a time-limit draw, both squad rows, chart and totals. Layout checks include 960, 390 and 320 pixel widths. Repeat `node tests/territory-report-browser.mjs` with the QA build and `node tests/territory-browser.mjs` with the release. The latter scenario is South Hill, an independent authored mission that finishes a short friendly hold.

## Milestone 8 · inferno/performance-optimization

[Battle report PR 124](https://github.com/JonReacher/Musings/pull/124) merged at `d025a04`. The performance work targets navigation, terrain traces and repeated reinforcement routes. The 61 integration checks cover corner clearance as hulls move, collision across terrain edges, alternative gates after a new obstacle, finite attrition, reports and co-op. Earlier focused runs also covered related simulation mechanics.

### Work retained from the previous parts

Commander already batches repeated meshes, selects model detail by distance, pools effects and vehicle salvos, and prioritizes audible sources. The city uses those paths. Dynamic lighting, trace and particle counts are bounded. The director, existing frame budget and distance-based perception handle load variation. Spatial cells narrow the candidate list for perception. A distant soldier still walks a real route, can take real damage and is scored at the same fixed step as a nearby player. There is no aggregate or simulated score for a distant platoon. The two reserve values are numbers. The renderer and network reuse slots up to the active cap, independent of the reserve size.

The scene releases environment resources, lights, effects, meshes and the current simulation on return to the main menu. It can retain the lightweight view wrapper for the next deployment. Repeated play must reset the report, squad, audio, reserves and transient scene state.

### Host simulation and pathfinding

All Inferno measurements below used an earlier M6 configuration. Both armies started with 40 infantry, 150 reserves and a cap of 44. Waves admitted up to five soldiers every 28 seconds at three entrances per side, with no intermediate waypoints. Each side had 18 vehicle replacements. The radius was 98 m, with a 2 to 1 ratio, a 120-second hold, minimum occupancy of one and no mission time limit. The map SHA-256 prefix was `17d4e1e4ca`, or `a85e00f114` after whitespace compaction. Later tuning can change both the battle outcome and the timing distribution.

Run `node tests/territory-profile.mjs --seconds 300 --seed 7 --cpu` from `ridgeline/` under Node 24.6 or newer. The script advances the real host at 30 Hz, with a default solo squad and no player input. It times initial deployment and static collision preparation separately. It measures navigation calls during play, counts active units every tick and samples the JS heap once a second. Independent timing of the territorial counter uses 64 repetitions on scratch counters each second, outside the measured step. A wave tick is a full step that admitted at least one reinforcement. A second faction arriving on that tick does not create a second timing sample.

The first five minutes use the M4 simulation at `793fff1` with the configured M6 city, then the same code and data with the M8 simulation changes. The figures below are host-thread CPU milliseconds recorded by Node 24.22.3. System accounting can round individual short samples to zero.

| 300 seconds, battle seed 7 | Before | After |
| --- | ---: | ---: |
| Host tick mean / p95 / p99 | 2.69 / 8.44 / 19.13 | 1.89 / 6.86 / 12.56 |
| Reinforcement tick median / mean / p95 | 30.01 / 31.13 / 39.98 | 14.20 / 20.89 / 44.09 |
| Route searches | 4,463 | 4,412 |
| Route search mean / p95 | 0.98 / 4.90 | 0.80 / 4.55 |
| Total time in navigation | 4,376 | 3,549 |
| Territorial recount mean / p95 | 0.009 / 0.050 | 0.008 / 0.049 |
| Peak sampled JS heap in MiB | 76.1 | 77.8 |

Both runs recorded 9,000 ticks and 10 reinforcement ticks. The wave p95 is the single slowest sample and increased in this run. Elapsed time for the measured loops went from 59.6 to 67.9 seconds while Chromium and other jobs shared the machine. These measurements describe one trajectory and cannot establish a repeatable frame rate gain.

Active infantry averaged 43.7 and peaked at 84. Live support units, including mounted guns, averaged 6.4 and peaked at 9. Both runs ended the sample with 15 friendly and 23 hostile infantry in the circle and 100 / 101 reserves. The once-per-second digest of positions, health, ammunition, vehicle states, battle events counted by the simulation, control and reserves matched. The two input files used for this comparison were byte-identical. Subsequent whitespace compaction of the mission changes the file hash and the input-seeded digest.

Each successful entry route can serve later waves after a fresh check of every segment. A blocked path triggers a new search. The moving hull overlay masks blocked steps and diagonal corners at each changed footprint, eliminating repeated neighborhood checks for distant A* nodes. Shots reject off-segment geometry early and skip terrain intersections only where every crossed cell lies below the ray. The full triangle test remains active at map boundaries or whenever a terrain hit is possible. Infantry, vehicle behavior, casualty resolution and territorial counting still use the same simulation rules.

A second comparison put the two revisions on one thread, alternating which simulation stepped first on each of 9,000 ticks. This reduced the effect of changes in background load. The same map and seed produced matching sampled trajectories again. Host wall time moved from 1.25 to 1.11 ms mean and 4.09 to 3.75 ms p95. The ten wave ticks moved from 18.68 to 8.03 ms mean and 40.41 to 18.39 ms p95. Total wall time in routing moved from 2.49 to 2.16 seconds. The slowest overall tick rose from 129 to 145 ms.

### Full host run and earlier missions

The longer run used `--seconds 1800 --seed 7 --cpu` and stopped at the actual result after 734.8 seconds and 22,044 ticks. The enemy won with 42 infantry inside against 11. The friendly and enemy reserves stood at 20 and 24. Both earlier comparison missions used `--seconds 120` with the same default squad. Select them with `--map ../ghost-studio/examples/cinder-lane.json` and `--map ../ghost-studio/examples/inferno/ember-square.json`. The table compares workloads of different sizes on one engine revision.

| Mission | Peak living fighters / support units | Host setup CPU ms | Host tick wall ms, median / mean / p95 | Peak sampled heap MiB |
| --- | ---: | ---: | ---: | ---: |
| Cinder Lane | 12 / 0 | 819 | 0.022 / 0.21 / 0.49 | 39.3 |
| Ember Square | 37 / 7 | 630 | 0.185 / 1.67 / 8.59 | 47.0 |
| Cinder Lane: Inferno | 84 / 9 | 1,305 | 0.529 / 2.98 / 10.39 | 74.5 |

The full battle averaged 43.2 infantry and 5.0 live support units. The 9,330 route searches took 0.194 ms median and 5.72 ms p95 by wall clock. Territorial recounts took 0.006 ms median and 0.057 ms p95. The 26 reinforcement ticks took 13.35 ms median and 58.54 ms p95. Overall tick p99 was 32.74 ms with a 694 ms outlier. The p95 reinforcement spike exceeded a 30 Hz step. Host timing includes scheduling delays on the shared machine. These runs exclude rendering, audio, transport and player input. Heap figures include the measuring script and exclude GPU memory.

The integrated release passed the Cinder solo briefing, Hold, walk, tactical map, pause, restart and exit sequence. Recheck frame times with `node tests/cinder-profile.mjs` in a quiet browser session. Profile the final force settings separately from the earlier controlled before/after comparison.

## Milestone 9 · inferno/final-polish

[Performance PR 125](https://github.com/JonReacher/Musings/pull/125) merged at `659145e`. Commander and Studio matched the published builds. The [milestone PRs](https://github.com/JonReacher/Musings/pulls?q=is%3Apr+is%3Amerged+head%3Ainferno%2F) follow the six Part 3 releases. To resume, fetch main, check the city JSON against the force table below, install the locked dependencies with Node 24 under ridgeline and regenerate both builds. After each change, test solo, both co-op profiles and a fresh Studio mission. Keep the built-in rescue available.

### Current force settings

| Setting | Friendly | Enemy |
| --- | ---: | ---: |
| Opening infantry | 40 | 40 |
| Additional reserves | 270 | 255 |
| Maximum total infantry | 310 | 295 |
| Active cap | 44 | 44 |
| Maximum wave | 6 | 6 |
| Interval | 18 s | 18 s |
| Follow-on support deployments | 18 | 18 |

The current target is 70–80% enemy victories without player squads, with at least 15 minutes before a decision. Enemy vehicles inflicted substantially more casualties among the southern infantry in early trials. Its extra 15 soldiers help sustain a counterattack. These are published, finite forces. The host never checks who is winning to change a reserve, weapon or victory condition. The mission awards a valid hold immediately, even if a particularly decisive battle ends sooner than 15 minutes.

Opening strength, reserves, interval, wave, cap and support replacements now come from the shipped city when creating a new territorial mission in Studio, the Level CLI catalog or a new recipe. The radius and positions depend on the destination map. The editor still supports mirroring and independently adjusting either force. A saved mission retains its explicit settings. The reader retains prior defaults for old, sparse version 4 files. New recipe histories preserve a copy of their original defaults for later updates or verification.

The briefing identifies both sides' opening numbers, reserves, wave schedule and cap. The co-op lobby names the opening reserve for each side. The pause menu reports current numbers. The chart identifies the tactical positions used in incident messages. Night briefings retain the map, order and optics controls.

### Final integration checks

- The Studio battle suite passed all 15 checks. `python3 ghost-studio/test-territory.py` verified the new default values, then built and exported an asymmetric mission, imported it in a fresh Commander profile and deployed it. The city file passed static checks with zero errors and nine load advisories. These cover the 88 infantry slots, each side’s support and possible simultaneous peaks for six effect pools. Bursts, pressure rings, flashes, aircraft effects, site lights and craters can reach their display caps.
- In `node tests/cinder-rounds.mjs` the release candidate responded to mouse fire, movement through the Gamepad API, keyboard pause and three restarts. Four post-GC JavaScript heaps measured 32, 32, 33 and 33 MiB. On exit, the environment, effects, simulation and cue player were cleared and the heap fell to 17 MiB. This measurement excludes graphics buffers and native allocations. The separate simulated Xbox exercise passed a classic rescue, orders, identification, optics, sprint, switching, recon routes and reconnect.
- The two-profile co-op check exchanged 65,007 transfer units in 12 chunks and agreed on 40 / 40 inside, 270 / 255 reserves, 18 / 18 vehicle replacements and all 98 actor slots. Bravo’s crouch input was acknowledged. These are independent Chromium profiles with an ordered local channel. Internet latency, relay availability and physical controllers remain unmeasured.
- In the final seed 47 rooftop exercise, the commander climbed the southern slope and stayed at 60 HP through 310.43 mission seconds with zero shots. Independent infantry fired 2,235 / 2,320 rounds and lost 47 / 54 soldiers. Their 15 / 16 waves left 219 / 200 in reserve. The host recorded 45 mortar impacts, 36 artillery impacts, six flares, 12 smoke impacts, 19 support losses including fixed guns and all nine incident types. At the last sample, 42 / 36 counted in the ring and the city was contested. The sampled peaks were 88 infantry, nine support units, 48 voices, 48 traces, 768 particles, four lights, 64 scars and 180 plumes. These are functional sound and rendering checks. They cannot establish perceived audio quality on headphones or performance on a hardware GPU.
- Both release entry points passed the Chromium briefing, order, walk, tactical map, pause, restart and exit sequence. The test reads the selected mission header. Reading the whole panel had initially misclassified the original rescue because the mission selector also contains the new title. The original rescue keeps its combat strip hidden and the new city displays the territorial strip.
- All 864 Commander tests passed under Node 24. The three focused briefing and chart checks also passed with the latest lobby wording. Both standalone HTML files were rebuilt with the repository's standard build. To repeat the large suite, use `npm --prefix ridgeline test`. From the repository root, run `node --test ghost-studio/test-battle-*.mjs` and `python3 ghost-studio/test-territory.py`. From ridgeline, use `node tests/cinder-browser.mjs --live` to compare both served HTML responses byte for byte against the local build before exercising the city. Add `--original` for the original rescue.

### Full-city AI trials

The enemy won 14 of 20 (70%). The first 12 battles reused seeds 47–58, with 10 enemy wins. The second eight used seeds 101–108, with 4 enemy wins. Both batches used the same city and simulation. All 20 ended by a real hold. None ended before 15 minutes. The observed range was 19:06 to 26:13, mean 21:48 and median 21:40. This is a sample from one authored map and difficulty. No minimum duration or win probability is programmed into the engine.

The AI-only fixture removes the commander and squad and fills their five opening places with independent infantry. Each army fields 40 autonomous infantry at the start with no reserve debit. No player command or player shot was recorded. The district experiments in milestone 4 separately compare squad policies. An idle squad can occupy ground, draw fire and affect nearby AI perception, so those results stay separate.

| Mean per full-city battle | Friendly / enemy |
| --- | ---: |
| Infantry deployed | 301.7 / 276.8 |
| Infantry killed | 290.1 / 245.9 |
| Reinforcements used | 261.7 / 236.8 |
| Reserves left | 8.3 / 18.2 |
| Active at the end | 11.6 / 30.9 |
| Inside at the end | 11.6 / 30.6 |
| Seconds with superiority | 36.1 / 86.2 |
| Countdown starts | 0.3 / 1.1 |
| Support losses including mounted guns | 13.8 / 13.2 |
| Infantry downed by vehicles or mounted guns | 60.7 / 24.9 |
| Infantry downed by bombardment | 11.2 / 12.2 |

The zone was contested for a mean 19:46. Mortar and artillery impacts averaged 199.3 and 138.6 respectively. The trial harness assigns support hits from the ordered event stream. The player-facing report counts only mobile vehicle losses.

| Seed | Winner | Time | Inside at finish | Reserves left |
| ---: | --- | ---: | ---: | ---: |
| 47 | Enemy | 20:47 | 0 / 43 | 0 / 61 |
| 48 | Enemy | 19:54 | 0 / 44 | 0 / 43 |
| 49 | Enemy | 21:26 | 3 / 43 | 0 / 39 |
| 50 | Enemy | 21:44 | 0 / 42 | 0 / 28 |
| 51 | Enemy | 21:25 | 2 / 42 | 0 / 63 |
| 52 | Friendly | 26:13 | 10 / 0 | 0 / 0 |
| 53 | Enemy | 21:02 | 0 / 44 | 0 / 19 |
| 54 | Friendly | 23:21 | 44 / 0 | 8 / 0 |
| 55 | Enemy | 22:22 | 0 / 44 | 0 / 6 |
| 56 | Enemy | 20:37 | 1 / 44 | 0 / 22 |
| 57 | Enemy | 22:23 | 0 / 43 | 0 / 2 |
| 58 | Enemy | 21:37 | 0 / 43 | 0 / 29 |
| 101 | Enemy | 22:02 | 0 / 44 | 0 / 9 |
| 102 | Enemy | 22:40 | 0 / 44 | 0 / 20 |
| 103 | Friendly | 19:06 | 44 / 2 | 60 / 0 |
| 104 | Friendly | 20:40 | 40 / 0 | 14 / 0 |
| 105 | Enemy | 22:11 | 0 / 44 | 0 / 13 |
| 106 | Friendly | 21:12 | 44 / 1 | 56 / 0 |
| 107 | Friendly | 22:46 | 43 / 2 | 28 / 0 |
| 108 | Enemy | 22:40 | 0 / 44 | 0 / 10 |

Run from `ridgeline/` with Node 24. A still-live round at the observation cutoff is recorded as live. The mission itself has no time limit.

```sh
node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 47 --rounds 12 --jobs 3 --seconds 2700
node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 101 --rounds 8 --jobs 4 --seconds 2700
```

### Final frame samples

Both QA runs used a 1280 × 720 Chromium window, the software renderer, Basic assets, Low quality and the existing adaptive scale. These are 100 completed frames looking forward from each insertion point with the other simulations stopped. Resolution is the final internal buffer. Frame and memory comparisons depend on the view and machine.

| Mission | Mean FPS | Frame p95 / p99 | First draw | Median calls | Active infantry / support | Sampled JS heap | Resolution |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original Cinder Lane | 27.10 | 66.2 / 90.4 ms | 6.50 s | 19 | 12 / 0 | 202 MiB | 480 × 270 |
| Cinder Lane: Inferno | 25.43 | 84.9 / 129.7 ms | 7.98 s | 81 | 80 / 6 | 326 MiB | 522 × 294 |

A stress run sharing all four CPU cores with multiple simulation workers and other browser tests dropped to 7.04 and 3.09 FPS respectively. The larger battle is sensitive to contention. The sampled heap here includes buffers and allocations pending collection. The restart check above uses the DevTools protocol’s collected heap figure, which excludes backing stores.

A separate 900-frame city run crossed the first reinforcement window. It covered 30.47 simulation seconds at 29.53 FPS, with p95 of 56.4 ms and p99 of 96.2 ms. The median was 131 calls. At the final frame, 87 infantry and eight active support units were present, the internal buffer was 480 × 270 and the sampled JS heap was 348 MiB. Reproduce with `FRAMES=900 node tests/cinder-profile.mjs missions/cinder-inferno.json` after the QA build.
