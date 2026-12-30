# Project Inferno

## Part 2 — independent warfare

The playable reference is [Ash Crossing](https://jonragland.com/ridgeline/?mission=inferno). Use **Solo mission** or **Online co-op**. The ordinary three-case intel mission controls completion. Losing the independent Rangers does not fail the mission. The host alone runs AI, movement, damage and territory changes. Each restart draws a fresh battle seed. A test can pass `battleSeed` to `new Mission(map, options)`.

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
