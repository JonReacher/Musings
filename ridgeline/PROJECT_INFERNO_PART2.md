# Project Inferno

## Part 2 — combined arms and the battlefield director

The playable reference is [Ash Crossing](https://jonragland.com/ridgeline/?mission=inferno). Use **Solo mission** or **Online co-op**. The ordinary three-case intel mission controls completion. Losing the independent Rangers does not fail the mission. The host alone runs AI, movement, damage and territory changes. Each restart draws a fresh battle seed. A test can pass `battleSeed` to `new Mission(map, options)`.

### Release history

All six milestones merged into main. Each public deployment passed a Chromium playthrough before the next feature branch started. The final game and Studio pages were verified against [the release commit](https://github.com/JonReacher/Musings/commit/2ab4a82c7e6277bcc3af063b0ee5abf28f14a965).

| Milestone | Pull request | Merge commit |
| --- | --- | --- |
| Independent infantry | [103](https://github.com/JonReacher/Musings/pull/103) | `9c81a24` |
| Combined arms | [106](https://github.com/JonReacher/Musings/pull/106) | `5123ad6` |
| Artillery and mortars | [107](https://github.com/JonReacher/Musings/pull/107) | `e23ab3c` |
| Battlefield director | [108](https://github.com/JonReacher/Musings/pull/108) | `4cc44b2` |
| Dynamic battlefield | [109](https://github.com/JonReacher/Musings/pull/109) | `b8dec7e` |
| Combat effects integration | [110](https://github.com/JonReacher/Musings/pull/110) | `2ab4a82` |

### Deployment verification

The final suite passed all 813 tests with zero skips. Both public HTML responses matched the checked-in files byte for byte. [Ghost Studio](https://jonragland.com/ghost-studio/) opened in the editor. The public Motor Pool playthrough disabled a truck, observed the destruction and delayed pressure sounds in order, fired, moved and paused.

In [solo Frontline](https://jonragland.com/ridgeline/?mission=inferno), a loss and a timed East Gate assignment appeared without firing. Hold, walk, the tactical map, pause, restart and a new deployment into First Light all passed. Two profiles using the public client and a local relay mailbox selected [Inferno](https://jonragland.com/ridgeline/?mission=inferno&intensity=inferno). They started with 24 fighters per side and agreed on West Gate, 21 surviving Rangers and 23 hostiles when the objective appeared. The Bravo hold order reached the host.

To repeat the public checks after a release, run these in the game directory with Chromium and Playwright available. The first command also compares the Studio response. Each uses the downloaded HTML in the browser.

```sh
node tests/inferno-browser.mjs --live
WATCH_TASK=1 node tests/inferno-front-browser.mjs 'https://jonragland.com/ridgeline/?mission=inferno&build=2ab4a82c7'
WATCH_TASK=1 INTENSITY=inferno node tests/inferno-front-browser.mjs 'https://jonragland.com/ridgeline/?mission=inferno&build=2ab4a82c7' --coop
```

### Studio and engine contract

A version 4 mission opts in with a top-level `battlefield` object. Start with an existing valid rescue or three-case intel map. File coordinates are in metres with north along −Z. Place every centre on walkable ground reachable from Alpha. The authoring tool can validate a candidate with `checkMission` before export. Use `deploymentWorld` to validate and construct the live world. Versions 1–3 and staged version 5 operations keep their own rules. No runtime state belongs in saved JSON.

```json
{
  "points": [
    {"name":"West Gate","x":-24,"z":0,"radius":9},
    {"name":"Market","x":0,"z":0,"radius":9},
    {"name":"East Gate","x":24,"z":0,"radius":9}
  ],
  "bases": [{"x":0,"z":32},{"x":0,"z":-32}],
  "squads":3,
  "waveSeconds":18
}
```

Exactly three points have 1–18 character names and integer radii of 4–30 m. Bases are in friendly, hostile order. Each faction has 1–8 squads of four, including reserves. Wave intervals are 6–180 whole seconds, varied by ±25%. Empty slots must cool down for six seconds. A team pushed off every position can send a second section. Avoid placing a base next to the other team's insertion or beside a primary objective. The engine checks routes but the designer controls sight lines.

`src/inferno/front.js` exposes `reinforce(sim,f,start?,preferred?)` to host-side triggers. It returns the number deployed, possibly zero. A preferred point is a zero-based index. `sim.battlefield` contains teams, groups, points, stats and a private seeded draw function. Point owner −1 means unclaimed. Faction 0 means friendly and 1 hostile. Pressure ranges from −1 (hostile control) to +1 (friendly). A numerical advantage moves it every half second. The original owner holds until the other side completes a capture.

`Mission.emit('battle', {event,time,...fields})` enters the transient simulation event queue. Consumers read it alongside existing shot, impact, pass, damage and reload events before the next drain. Coordinates are world metres and time is in simulation seconds. The event name is separate from the engine event type.

| Event | Additional fields |
| --- | --- |
| infantry.wave | f, point, count, x, z |
| infantry.loss | f, unit, x, z |
| position.taken | f, previous, point, x, z |

Battle units have fixed IDs, `battle:true` and side 4 (Ranger) or 2 (hostile). Only the two player squads are commandable. The renderer reuses the existing allied uniform, actor pool and distance levels. The lobby negotiates Inferno support before offering the built-in scenario key or custom JSON. A replica receives unit poses and validated owner/pressure pairs. Oversize battlefield state uses bounded deflate inside the existing packet limit. Durable state travels in snapshots. Do not grant commands or damage on receipt of a presentation event.

### Validation and performance

From `ridgeline/`, run `npm ci`, `npm test`, `npm run build:qa`, `npm run build`, `node tests/inferno-front-browser.mjs` and `node tests/inferno-front-browser.mjs release`. The build regenerates both release pages. The browser script also accepts the deployed URL, checks the exact response bytes and runs that response in Chromium. Use `node tests/inferno-profile.mjs` for three 120-second hands-off rounds at each of two infantry budgets. Measure rendering separately on target devices.

The 30 Hz engine retains normal ballistics. Five perception decisions, three navigation requests from movement and one shelter search can start per tick. A sparse 48 m cell index limits target searches. Distant squads sample less often. Pairs alternate movement and cover fire. Defense, retreat, replenishment and regrouping depend on contacts, suppression, ammunition and local strength. Projectile storage already compacts in place. Profile before adding a pool for short-lived rifle rounds.

### Milestone log

1. **Independent infantry** on `inferno/infantry-warfare`, based on main `0d40f85`. In six unattended rounds the leader fired zero shots and survived. At 24 independent fighters the Rangers held all points in seed 7 and lost all in 12 and 41. Mean host step took 0.37–1.47 ms and p95 took 0.62–4.39 ms. At 64 fighters, mean was 0.53–1.13 ms and p95 was 1.40–4.47 ms. Peak active rifle rounds reached six. Measurements include concurrent builds in the four-core Cloud environment. CPU Chromium at 1280×720 fell to about 10 FPS with a 480×270 internal surface. These simulation numbers cannot predict GPU frame rates. Keep the default at 24 for now. The first regression run passed 697 tests. The legacy objectives also passed an input-driven walkthrough with the battle layer disabled.
2. Recheck main for Part 1 at each merge. Rebuild generated pages on the combined source if both sessions change them.

### Milestone 2 — combined arms

[Infantry PR 103](https://github.com/JonReacher/Musings/pull/103) merged as `9c81a24`. The public release matched the checked-in bytes and passed Chromium observation, controls, restart and return to First Light. The `inferno/combined-arms` branch started there and incorporated [Part 1 PR 102](https://github.com/JonReacher/Musings/pull/102), main `3fce035`. See the [combat effects catalog and measurements](PROJECT_INFERNO.md).

Add a `vehicles` array of up to 12 records to the battle object. One example is
`{"kind":"tank","f":1,"from":{"x":-12,"z":-37},"to":{"x":-12,"z":-7},"delay":0,"respawn":32}`.
Use `tank`, `apc`, `heli` or `mg`. Both points are required, at least four metres apart. MG uses the second point as its facing direction. Ground routes need a straight cleared road with room for the nose and tail beyond both endpoints. Helicopters follow a low pass. Delay is 0–600 seconds and replacement or redeployment is 12–600 seconds. Keep positions separate from infantry insertion. The reference map uses two of each type. APCs unload into available squad slots, then withdraw. Host logic in `motor.js` recycles up to 32 projectiles. Hull checks use the oriented body and exclude the gun barrel and rotor disk. There is no free-roaming vehicle path planner. Infantry route around hulls and wrecks.

`vehicle.arrival`, `vehicle.unload` (count), `vehicle.fire` (end), `vehicle.hit` and `vehicle.loss` (silent) include the zero-based vehicle index, faction and world x/y/z. Fire, hit and loss cues reach Bravo. The Inferno revision 2 snapshot adds bounded pose, health and activation slots. A silent loss accompanies an existing launcher blast. The adapter in `presentation.js` uses the Part 1 muzzle, round and blast triggers, directional feedback and the existing weapon mixer. Mounted guns use the existing support weapon voice. Player launchers share the original equipment flight path and blast cover checks. No new effect library or asset downloads are required.

At 24 infantry across the same 120-second seeds, host steps averaged 0.29–0.46 ms with p95 0.86–0.97 ms in the initial motor profile. APCs delivered 4–6 replacements and 10–11 vehicles or mounts were disabled per run. Tests include overhead flight, moving targets, launcher preview and impact, blocked paths, reconnect, packet validation and replicated effects. Browser co-op runs the relay client against two isolated local mailboxes. Direct WebRTC requires UDP unavailable in this managed Chromium profile.

The integration build includes Part 1 PRs 104 and 105 (`7e318b0`). Existing cannon audio consumes fire directly. Both tank targeting and infantry check the shared smoke field, while rounds still use physical traces. The Part 1 host records, limits and replicates persistent smoke, fire and crash plumes. Do not replay the launcher explosion a second time.

### Milestone 3 — mortars, artillery and screening fire

[Combined-arms PR 106](https://github.com/JonReacher/Musings/pull/106) merged as `5123ad6`. The deployed game matched the release and both Chromium peers observed the same opening losses. The test now leaves a preselected lobby mission alone to avoid cancelling Ready. The artillery branch `inferno/artillery-mortars` starts from this merge.

An optional `battlefield.barrages` array holds up to eight circular regions. For example, add the following record to fire four mortars after ten seconds and repeat about 43 seconds after the last shot.

```json
{"kind":"mortar","x":-19,"z":1,"spread":10,"radius":5,"delay":10,"interval":43,
 "rounds":4,"spacingMs":1100,"duration":9,"cosmetic":false}
```

| Field | Meaning |
| --- | --- |
| kind | mortar, artillery, smoke, flare or distant |
| x, z, spread | Centre in world metres, dispersion radius 0–100 m |
| radius | Payload radius 1–12 m or 1–40 m for illumination |
| delay, interval | 0–3600 s each. Interval zero plays once. Repeats vary by ±15%. |
| rounds, spacingMs | 1–12 shots, 300–6000 ms between launches |
| duration | 1–20 s for craters, smoke or illumination |
| cosmetic | Boolean. Distant always runs as background activity. |

The host may call `callBarrage(sim, region)` from `src/inferno/barrage.js` to start an idle battery early. It returns false on a missing region, active salvo or finished mission. Each region has its own seeded stream. Up to two launches per tick and sixteen shells in flight share a pool. The `barrage.incoming` and `barrage.impact` cues include region index, kind, x/y/z at impact, radius, cosmetic and remaining seconds (0.7 or 0). The existing ordnance mixer and environmental sites supply incoming warnings, echoes, pressure, smoke and illumination. Decorative smoke and flares use local previews. They never enter authoritative sight tests.

Ground bursts sample open locations away from starts, extraction and the prisoner. Invalid strikes are skipped. Walls protect units and player squads receive reduced damage. A crater reduces walking speed by 32% without stacking or changing the ground mesh. The last twelve live craters replicate with expiry times in the revision 3 snapshot. No permanent terrain edits are saved. Run the longer browser observation with `LONG_BATTLE=1 node tests/inferno-front-browser.mjs`, or add `--coop` for the two-profile relay test.

All 291 focused tests passed. Six 120-second no-input runs produced 12 mortar impacts, six artillery strikes, four smoke deployments, two or three flares and ten distant reports each. At 24/64 fighters the host step p95 ranges were 0.40–0.83/0.83–1.09 ms. The enemy held a majority at the end of these six samples. The next director pass should evaluate recovery windows. In Chromium the leader had fired zero shots after the first smoke impact, with both armies, all four support types and four mortar impacts observed.

### Milestone 4 — battlefield director

[Artillery PR 107](https://github.com/JonReacher/Musings/pull/107) merged as `e23ab3c`. Chromium ran the published HTML after an exact match with the release build. Independent combat, orders, movement, tactical map, pause, restart and a subsequent First Light deployment passed. Branch `inferno/battlefield-director` starts here.

Studio may set `battlefield.preset` to one of the values below. Omit the property to run authored schedules at their original rates without automatic lulls. The Ash Crossing briefing and host lobby can select a preset. For example [open Inferno intensity](https://jonragland.com/ridgeline/?mission=inferno&intensity=inferno). Other mission types keep their current briefing and rules.

| Preset | Opening infantry on Ash Crossing | Contact / lull / rally / surge in seconds | Rate multiplier |
| --- | ---: | --- | ---: |
| restrained | 16 | 28 / 24 / 15 / 17 | 0.65 |
| frontline | 24 | 36 / 17 / 11 / 26 | 1 |
| inferno | 48 | 39 / 13 / 9 / 34 | 1.42 |

The preset never raises a custom map's squad or vehicle limit. The built-in Inferno selection uses six sections per faction. Durations vary by up to 30% above these minima from an independent seeded stream. Opening contact gives way to a repeating lull, rally and surge. Casualties, critical health, a search or an extraction can bring the lull forward, with a 42 s cooldown. During a lull, surviving sections break contact and replenish at their base, local defenders can still return fire, and projectiles already in flight finish normally. Rally prioritizes the losing side. Surge can order a fresh salvo and accelerate vehicle replacement.

Host code calls `startDirector(sim)` and `advanceDirector(sim)` from the mission lifecycle. Read `sim.battlefield.director` for phase, until (mission seconds) and multipliers from 0 to 2. The channel keys are `infantry` (active fraction), `armor` (fire and replacement cadence), `reinforcements`, `artillery`, `events`, `ambient`, `environment` (smoke and illumination scale) and `audio` (background mix). User volume, warnings and accessibility settings retain priority. Subscribe to battle cues `director.phase` with phase and until, and `director.relief` with faction f, point index and position. Revision 4 co-op mirrors phase, deadline and channels. Non-default presets use a validated map transfer, and changing intensity cancels Ready.

319 focused tests passed. The extreme preset ran from contact through the retreat and rally to an offensive in Chromium, with all three positions under hostile control and zero player shots. Two profiles on the release build also agreed on eight starting troops per side when the host selected Restrained. Across six 120-second simulations, the Rangers held two or three positions at 24 fighters and all three at 64. The host step p95 ranges were 0.68–0.89 and 1.99–2.10 ms respectively during concurrent builds. These samples show that one outcome can dominate particular seeds. They do not establish faction balance.

### Milestone 5 — events and evolving objectives

[Director PR 108](https://github.com/JonReacher/Musings/pull/108) merged at `4cc44b2`. The published game matched the local build. Hostile losses, orders, movement, tactical map, restart and a subsequent classic deployment passed in Chromium. Branch `inferno/dynamic-battlefield` starts from this revision.

Opt in to the event schedule and secondary goals with a nonempty `battlefield.events` array of up to 24 records. This example chooses a flank from actual contact for smoke and requests a single counterattack at the middle position.

```json
[
  {"kind":"smoke","delay":7,"interval":65},
  {"kind":"counterattack","point":1,"delay":22,"interval":0}
]
```

Each rule takes a kind, optional zero-based point (0–2), delay and interval (integer seconds 0–3600). Zero interval fires once. The host checks eligible rules twice per second in order of due time. Records without a point try available positions in seeded order. A failed condition yields to the next rule. A successful one incurs a shared cooldown of at least six seconds, then repeats with ±15% variation at the director's event rate. Use `triggerIncident(sim, index)` from `src/inferno/incidents.js` to request a rule early. It returns a boolean, respects the shared cooldown and never overrides a lull, active search, extraction or unavailable unit.

| kind | Required state and effect |
| --- | --- |
| breakthrough | Extend an enemy tank's clear lane six metres beyond the front for this vehicle life. Keep clear of spawns, cases, hostages and extraction. |
| overrun | Dispatch relief to a formerly friendly position after a real hostile capture. |
| emergency | Fill vacancies and commit a section where the enemy has a numerical advantage. |
| crash | An active helicopter near the position must have clear ground away from players. Uses existing fall, wreck and fire. |
| barrage | Start an idle gameplay artillery battery whose region overlaps the objective. |
| convoy | Pair a friendly APC with a tank on nearby lanes. At least one must be a new arrival. |
| counterattack | Redirect a live enemy section against neutral or friendly ground and try to reinforce it. |
| outage | At night trip the existing lighting circuit within 22 m for 30 s. Rejoining guests see the remaining duration. |
| smoke | Put shared, wind-driven sight cover over an occupied area for 14 s. |
| resupply | Open a delivery where allies have used reserve ammunition and hostiles lack control. |
| contested | Bring defenders to a friendly point occupied by both sides. |

Observe host battle events `incident.<kind>` and `objective.started`, `objective.secured`, `objective.lost`. All include kind, point, x, y, z and time. Revision 5 snapshots carry nullable `incident` (kind, point, until), `outage` (point, until) and `task` (kind, point, cause, progress, status, until). Clocks are absolute mission seconds. Cause is a rule kind or `front`, progress is 0–1, status is active, secured or lost. The HUD and tactical map consume these on both clients.

Only one assignment is active at once. Capture, advance and recover require five continuous seconds of friendly control with defenders present and at least parity. Defend needs twelve seconds and fails on loss of the point. Respond and resupply need a living player-squad member in the marked area for three seconds. Assignments last up to 36 seconds, followed by a four-second result. Success restores primary reserves locally and advances the next wave check. The original mission still decides victory or defeat. Events stop during extraction. Existing missions without the array do not gain objectives.

334 focused regressions plus the new full mission test passed. The latter walks seed 2 through all three cases and extraction with the battlefield enabled, two assignments completed, one missed and zero leader shots. Twelve exploratory 180 s rounds included complete holds by both sides, split ownership, reversals and all eleven event types. Rangers won more often. Across the final six 120 s samples p95 host steps ranged from 0.45–1.61 ms at 24 fighters and 1.42–1.74 ms at 64. Chromium verified the live HUD, map and orders. Two release profiles got the same initial assignment and the QA profiles also agreed on the exact deadline. Set `WATCH_TASK=1` for this browser check.

### Milestone 6 — combat effects integration

[Dynamic battlefield PR 109](https://github.com/JonReacher/Musings/pull/109) merged as `b8dec7e`. The public response matched the release. Chromium observed a loss and an active capture assignment, then passed the control, restart and First Light checks. The final integration branch `inferno/combined-arms-integration` starts at this merge. It uses the existing [Part 1](PROJECT_INFERNO.md) combat, audio and environmental systems from PRs [102](https://github.com/JonReacher/Musings/pull/102), [104](https://github.com/JonReacher/Musings/pull/104) and [105](https://github.com/JonReacher/Musings/pull/105).

#### Shared cue contract

| Host event | Listener behavior |
| --- | --- |
| vehicle.fire | Muzzle at the projected barrel. A tank uses cannon audio and a tracer immediately. Other weapons use the mounted gun report and wait for contact to draw the tracer. |
| vehicle.round | A single non-cannon trajectory from start to x/y/z. Only solid contacts use the material response, surface debris, glass or fixture interaction. Hit denotes a character hit. Both false denotes a miss. |
| vehicle.hit | Cannon detonation or a helicopter hitting the ground. A lethal cannon contact sends the loss instead. |
| vehicle.loss | A single blast, pressure and wreck response. Ignore silent losses when an ordinary launcher blast already supplies feedback. An airborne loss defers the wreck and persistent smoke until ground contact. |
| barrage.incoming and barrage.impact | Localized warning, existing blast feedback and impact sounds for gameplay fire. Shared host sites for smoke and illumination. Distant and decorative bursts have separate local cues. |

All vehicle events include the reporting vehicle index, f, time and origin x/y/z. Fire includes end. A round carries start, solid, hit and optional material and normal. Both start and end are three-dimensional points. Surface materials are wood, glass, stone, metal and dirt. The optional outward normal is a three-number array. For hits, vehicle identifies the shooter. Optional `sourceMobile` identifies the actual contact hull, including a falling aircraft's own slot. Impact and blast notifications from ordinary weapons can also carry this index. It is separate from the static scenery index.

Sound and pressure traces skip only the identified acoustic source. A wall or another hull still blocks them. Mobile metal hits use transient debris without a fixed world decal. The authoritative check traces the original aim segment again at arrival to catch a moving interceptor. No extra soldier, damage command or synthetic network shot is created. Calls to `presentBattle(view,weapons,event)` dispatch into the Part 1 catalog. For Studio previews use the catalog's own non-gameplay trigger functions. The snapshot remains revision 5. Older revision 5 peers can miss the new transient contacts. Refresh both players to hear and see the same set of cues. Busy relay channels can drop transients while snapshots continue to carry persistent state.

#### Integration checks

Run the following from the game directory after installing dependencies.

```sh
npm test
npm run build:qa
node tests/inferno-combined-browser.mjs
node tests/inferno-combined-browser.mjs --gpu
node tests/battle-audio-browser.mjs
node tests/inferno-environment-browser.mjs
node tests/inferno-coop-browser.mjs
node tests/network-operations-browser.mjs
node tests/gamepad-browser.mjs
node tests/inferno-profile.mjs --armor
npm run build
WATCH_TASK=1 INTENSITY=inferno node tests/inferno-front-browser.mjs release --coop
node tests/inferno-browser.mjs --release
```

The combined browser check samples every tenth tick during a live night battle and drains the actual host cue queue. In software and WebGL via SwiftShader, the player fired zero shots. All 37 and 53 solid mounted gun contacts respectively produced individual impact responses. Both runs rendered tracers, muzzle lights, smoke, burning wrecks and impact marks, with directional pressure and active cannon, artillery and mortar audio. The Web Audio check verified stereo output and restoration of hearing. The Cinder Lane peers agreed on wind, fire, smoke, broken glass and local power. The controller test now traverses one full Settings list, including the added hearing toggle, before checking dead zone adjustment. The simulated Xbox rescue, recon, optics, reconnect and movement checks passed. Two Chromium profiles also launched an operation, resumed with a fresh guest and tested the 48-fighter Inferno deployment in the release build.

#### Performance and remaining checks

Nine final hands-off rounds at 30 Hz lasted 120 seconds each. Each configuration produced both an all-friendly and an all-hostile finish. All nine leaders remained in a live mission with zero shots.

| Independent infantry / tanks | Mean host step, ms | p95 host step, ms |
| --- | ---: | ---: |
| 24 / 2, Frontline | 0.27–0.58 | 0.76–1.52 |
| 64 / 2, custom Frontline | 0.65–0.74 | 1.76–2.07 |
| 64 / 4, custom Inferno | 0.83–1.25 | 1.87–2.59 |

The extra tank pair uses two clear approaches on the east road in the `--armor` test only. The profile also includes the standard carriers, helicopters, guns and barrages. With simultaneous builds, browsers and regression tests the four-tank p95 rose to 7.40–12.46 ms. The normal profile times exclude rendering, audio and transport. The engine reuses shell records, bounds active salvos and preserves full rifle collision semantics even when distant AI decisions are less frequent. The four-tank runs peaked at six live rifle rounds. No evidence from these runs justifies a second rifle projectile allocator or raising the published mission's default troop count.

A 100-fighter battle, hardware GPU frame rate, physical headset and controller output, direct WebRTC and real internet latency remain unverified. The in-memory mailbox tests exercise the real relay client without the external relay service. Check late joins with current settings on the eventual large map before expanding the cap. Studio can consume the version 4 file and event contracts now. The dedicated authoring panel is outside this release.
