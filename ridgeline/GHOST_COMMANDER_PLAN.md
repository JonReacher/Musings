# Ghost Commander demo plan

Start under cover. Watch a patrol cross the road, plot a route for one pair and have the other cover the crossing. Give the signal, get a teammate to the scout and extract. A quiet rescue should still work.

**[Ghost Commander v0.7](index.html)** includes the five original builds, [squad setup](SQUAD_SETUP.md) and the [Armory](ARMORY.md). Download and open the file in a desktop browser, then deploy into **First Light**. The [controls and route guide](README.md#plan-a-route) cover the new orders. The [original opening trial](playtests/First-Light-Hidden-Approach.json) remains available as an editor example. Use the built-in mission for the two-person rescue.

## Playtest checklist

The builds below ship together in one file.

| Build | What to try | Pass condition |
|---|---|---|
| 1 · Opening | Deploy as Alpha and Bravo, then walk out | Ghost Commander fits the menu and browser tab. No roofs, steeple or guards in sight at spawn. Reach the overlook in about 8 seconds. |
| 2 · Orders | Hold both pairs, plot three stops for Pair 1, wait, then give Move Route | Only Pair 1 moves, in sequence, then holds. Both players see the same markers. |
| 3 · First contact | Fire over the low crate, then let a guard see a second target | The shot clears the low crate. The tall stack stops it. The guard visibly turns and aims before firing. |
| 4 · Ballistics | Shoot at a crossing patrol at two distances | Farther targets require more lead. Cover catches a round before it can damage someone behind it. |
| 5 · Rescue | Try alone, then with a quiet pair, then with one pair suppressing | A teammate must help free the scout. Stealth and an aggressive approach can both succeed. |
| 6 · Armory | Equip a Rifleman with a magnifier and an Engineer with a shotgun. Give them different sidearms. | Each player sees the confirmed builds. The magnifier flips, the shotgun reloads one shell at a time, and switching soldiers preserves both ammunition counts. |

## 1. Keep the old link and change the opening

Change the name in [the menu](src/menu.js), [page title](src/template.html), instructions, error messages, [project listing](../apps.html) and both READMEs. Check the longer wordmark at 1024 × 640. Keep `/ridgeline/`, storage keys, saved layouts, mission imports and invite links working. Rebuild the generated HTML from source.

Apply the trial layout to [`defaultMap()`](src/world.js) only. Alpha starts at **(−14, 63)** and Bravo at **(14, 63)**. Two groups of rocks screen the approach, with pines, brush and trails directing players around them. Keep the opening in the middle and a path around either end. Leave editor defaults and existing saves alone.

The trial passed editor import and deployment. Solo and co-op teams stayed undetected for 22 seconds on all three difficulties. The scripted Scout run reached the valley view at 8.03 seconds and extracted at 58.57 seconds. Retest after changing AI and the rescue.

## 2. Make planning and movement separate decisions

The old `addRoute()` started movement immediately. Adding one point moved a soldier 3.33 m in a second. Give each pair a six-stop `draft` alongside active `points` and its `staged` order. In [commands.js](src/commands.js), handle edits before resetting paths, interrupting a medic or changing movement.

| Order | Result |
|---|---|
| Add Waypoint | Append a reachable location to the selected draft. Keep following, holding or executing the previous order. A blocked leg or seventh stop leaves the plan intact and explains why. |
| Move Route | Recheck from the pair's current position, transfer the draft to active stops and start at stop 1. Ignore the cursor. For All Four, launch only pairs with valid drafts and report which moved. Disable when empty. |
| Move Here | Go directly to the aimed point now. Replace the active route, preserve the draft and keep the current fire rule. |
| Undo Last / Clear Draft | Remove one planned stop or all planned stops. Leave the active route alone. |
| Pause / Resume | Stop and retain remaining stops. Hold ends movement and discards remaining active stops. Regroup resumes following the leader. |
| Stand By / Execute | Stand By arms the next actual order. Staging Move Route freezes a copy. Either leader can execute staged orders together. Execute never launches an uncommitted draft. Cancel Standby clears only the staged order. |

**Quick wheel.** Use Move Here, Add Waypoint, Move Route and Hold plus the four submenus. Movement gets Regroup, Undo Last, Clear Draft, both flanks, Assault, Infiltrate and Take Cover. Move Mark Target to Engagement in place of Cycle Fire Rule. Use the vacated Coordination slot for Pause/Resume. Keep the fire-rule shortcut, saved bindings and Formation page. Offer the new default layout to returning players without overwriting custom slots.

Use [the same order IDs](src/orders.js) from the [wheel](src/wheel.js) and [map](src/mapui.js). Shift-click, Xbox X on the map and Shift + Move Here on the wheel all edit the draft. Give the map an explicit Move Route button. Preserve Xbox Y for cycling map tools and executing staged orders in the field.

Draw numbered pins on the [map](src/cartography.js) and [in the world](src/hud.js), mint for Alpha and blue for Bravo. Label the pair. Use dashed lines for drafts, solid lines for active routes and remove completed pins. Show “Pair 1 · 3 planned · Move Route” while waiting. Validate and replicate drafts, staged copies and pause state through [network.js](src/network.js), including rejoin.

**One-minute check.** Hold both pairs. Give Pair 1 stops at (−6, 60), (−0.6, 57), (−0.6, 51). Wait five seconds. No movement. Execute alone does nothing. Move Route takes Pair 1 through the gap in about seven seconds. Try it again with Undo, a full draft and a different Bravo order.

## 3. Fix the shot and show the guard's reaction

**Clear shots.** In [world.js](src/world.js), keep padded boxes for navigation. Use the existing spatial index to find possible hits, then test the actual shot segment against terrain, tighter solid shapes and exposed body regions in distance order. [The crate model](src/scenery.js) has a low half and a stacked half. Its single collision box fills the gap above the low half. Split it first. Check boulder corners, trunks, wall tops, truck gaps and roof slopes next. Leaves and brush can conceal a soldier without stopping a round.

Replace the target-centre visibility check in [`acquire()`](src/sim.js) with the exact sightline through the reticle. Share the solid geometry with AI sight, aiming and flight. Keep generous aim assistance for marking separate from damage. Check camera height during crouch transitions and recoil in [view.js](src/view.js).

**Regression shot.** Place a crate at (0, 0), player at (0.55, 4) and guard at (0.55, −4). Aim 0.98 m above the guard's feet with spread disabled. The old collision box blocked the shot at 3.275 m on the clear side. It should hit the guard. Mirror both X coordinates to −0.55 and the stacked side must stop it. Repeat with real cover and a partially exposed target in both renderers.

**Guard timing.** A first alarm already delays fire. An engaged guard switched targets, turned 53° and fired in one 30 Hz tick during testing. In `perceive`, `guardAI` and `fireAI`, separate detection, turning, aim time and repeat fire. Try a 120°/s turn limit and 0.55–0.9 s to settle on a new target on Regular. Require alignment and clear sight at release. Losing sight interrupts aim. Use shorter but nonzero delays for prepared allies and Veteran guards.

**Patrol and scan.** Vary glances while walking, pause at bends and let sentries scan their sectors. Detect from the direction the guard faces. Search the last sighting, then resume patrol. Reuse the [walk, crouch and aim poses](src/infantry.js).

## 4. Give every round flight time

Replace instant player damage and AI hit rolls with one host-simulated projectile path. Start with one rifle, 800 m/s muzzle speed and 9.81 m/s² gravity. Apply seeded aim error at launch. At each 30 Hz step, sweep from the previous position to the new one and resolve the nearest contact once. A round moves about 27 m per tick, so checking only the endpoint would skip walls. Retain current damage and friendly-fire rules for tuning.

Play sound, muzzle flash and recoil immediately. Send the actual impact and damage separately. Guests predict firing feedback only. Check that the guest receives exactly one hit confirmation. For a level shot with no spread or sight adjustment, expect 100 m in 0.125 s with 7.7 cm of drop. A target moving sideways at 4 m/s travels 0.5 m in that time. Test at 25 m and 100 m, including a thin wall and a moving target.

## 5. Make the team matter

- **Find real cover.** Use `coverSpot()` in [tactics.js](src/tactics.js). When hit or suppressed, score nearby reachable positions by protection from the threat, travel distance and room for a teammate. Crouch, briefly peek, then return fire or relocate. Reserve spots briefly and reconsider on a timer to prevent constant switching. Suppression should buy the other pair time to cross.
- **Respect orders.** Following allies may take a short protective step. Hold and Watch stay put. Move and Infiltrate keep their route and fire rules. Assault pushes through contact with weapons free and seeks cover on arrival. Explicit Take Cover and Medic orders take priority over automatic behaviour.
- **Try a two-person release in First Light.** Explain it in the briefing. Press E or A to have a nearby soldier free the scout over two seconds while the leader covers. With two human leaders, one can free the scout while the other covers. Both participants must be standing or crouched within the existing 3.35 m interaction range and in clear reach. Show “Bring a teammate to the scout” or the helper's name and progress. Allow a revive or replacement and retry. Hold Fire works throughout. Keep extraction and custom missions unchanged.

## Verification and stopping point

Baseline on `195217a` was 74 passing tests. Update [mission](tests/mission.test.js), [wheel](tests/wheel.test.js) and [network](tests/network.test.js) expectations for queued stops and delayed hits. Replace the lone stealth win with a blocked lone attempt and a successful silent rescue with one pair. Update [the benchmark](src/benchmark.js) to bring a helper and wait for release.

From `ridgeline/` with Node 24, run `npm ci` once, then `npm test` and `npm run build` for the combined release. For input and co-op changes, run `npm run build:qa`, then `python3 tests/wheel-browser.py`, `node tests/gamepad-browser.mjs` and `python3 tests/network-browser.py`. Finish with the 60-second rescue benchmark. Stop once the quiet and aggressive rescues work. Save wind, penetration, new animations, extra missions and a full visual redesign for later.
