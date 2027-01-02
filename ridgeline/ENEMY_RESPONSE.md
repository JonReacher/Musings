# Enemy response to contact

Phase 4 builds on the Phase 3 stance, wounds and per-target aim model. The host runs [the response logic](src/response.js) inside existing guard and section updates. The guest receives the resulting poses and combat events. No new packet fields or mission version are required. Both clients should use the rebuilt files for missions with new [firefight overrides](GUNPLAY.md#authoring).

## What soldiers know

| Evidence | Memory and action |
| --- | --- |
| Audible shot | A listener estimates a point. A nearby follow-up refines the fix. A distant bearing or an expired track starts over. The error decreases with the square root of the shot count down to 1.15 m. |
| Confirmed sighting | Normal perception supplies the target. Only visible tracking can build aim. The soldier retains a timestamped copy of the sighting at the precision allowed by contrast. |
| Lost contact | The live engagement stops. A fresh last sighting may support a short burst. A report can guide search, cover and area fire without identifying a target. |
| Near pass | Incoming direction guides the cover check. The estimated range for this reaction is 24 m. The ordinary suppression setting still controls the pin. |

[Hearing](src/investigation.js) uses its own rewindable random stream. The sensor samples a discharge once per listener. Tactical decisions use the resulting point and count. The model keeps one dominant acoustic track per listener, so simultaneous shooters close together may be grouped. Changing position silently cannot drag a report along. Suppressed weapons use their reduced noise radius. Ambient effects never create a combat report.

## How the group acts

A first sound starts a defensive reaction on the next movement tick. This lets the initiating round cross the first flight segment before anyone ducks. Heavy pressure permits prone movement where the body fits. The existing cover cycle handles dashes, ducking, peeking and returning to cover under fire. A guard moving to safety or ducking pauses preparation of a prisoner execution.

After three fresh reports, on losing a recent sighting, or after the configured silence, the first eligible listener briefs its section or nearby posts within 22 m of the same force. Recipients cannot relay the report as another sound. A support gunner or available rifle can cover one mobile soldier. A patrol or section member may move 5 m laterally under cover fire or take a 7 m oblique step during silence. Movement checks both sides, rejects blocked routes and recent losses and expires after four seconds. Sentries retain their posts. Reports expire as orders, and a materially changed bearing can interrupt the plan. No decision uses the opponent’s health or ammunition.

The covering weapon has a finite window, then a pause before another assignment. Each round uses the normal turn, settle, range, ammunition and flight rules. A hard obstruction or friendly crossing the lane prevents discharge. Quiet sound alone cannot authorize area fire. The response complements the existing alternating pairs on a long approach. Field orders estimate opposition from recent section sightings. Actual occupation still determines control and victory.

## Cover and deployment costs

- Enemy cover selection reads the cached world cells around the soldier and examines at most 16 nearby obstacles, with five candidate directions each. It favors a protected position already occupied, checks shoulders and crouched height, rejects reserved spots and requires a clear dash. The search does no route planning. Ordinary steering retains the route.
- The host allows two static guard cover searches and one battlefield cover search per tick. Field perception retains its five-unit budget and three route requests per tick for advancement. Cover gets a fresh protection check on a changed bearing or roughly once a second at perception time.
- [Garrison calls](src/forces/garrison.js) refresh only already alerted shelters in the same pool. Activation still uses the normal request, cap, admission, concealment and door checks. Territorial formations retain timed waves. Legacy support carriers, Story slots and the Director retain their existing responsibilities. Recycled field seats clear individual tactical memory.

## Reproduce the checks

Run from the repository root with Node 24 and the normal Commander dependencies.

```sh
node --test ridgeline/tests/response.test.js ridgeline/tests/force-{field,garrison}.test.js ghost-studio/test-firefight.mjs
node ridgeline/tests/force-profile.mjs --seconds 45
npm --prefix ridgeline run build:qa
node ridgeline/tests/force-coop-browser.mjs
node ridgeline/tests/force-visibility-browser.mjs
npm --prefix ridgeline run build
python3 ghost-studio/test-mission.py
```

The controlled tests cover open terrain, a stand of trees, village shelters and an urban corner. Fog isolates the hearing and cover checks. Other cases exercise live ammunition, role separation, concealed movement, prone recovery, blocked lanes, silent reports and host snapshot correction. Ash Crossing tests use live armies. The exported effects scenario uses seed 3 for a friendly capture followed by an enemy takeover of Market.

On this Cloud machine the 45-second Ashbrook co-op simulation at seed 923 measured the following host step times. Each row covers 1,350 ticks. Baseline is Phase 3 at `9978b33`. The updated build includes the later rescue-window change. The fights diverge, and a single run measures neither rendering speed nor a fixed cost per soldier.

| Scenario | Baseline median / p95 | Updated median / p95 | Largest updated state |
| --- | ---: | ---: | ---: |
| Ashbrook, cap 44 | 0.26 / 0.65 ms | 0.27 / 0.60 ms | 4,463 characters |
| Pressure, cap 100 | 0.72 / 1.11 ms | 0.89 / 1.65 ms | 7,061 characters |

The pressure run reached the cap and recorded 748 friendly and 806 enemy section shots. The browser co-op harness uses separate profiles and ordered in-memory transport. It checks suspension, reconnect and restart. It does not measure Internet latency.

Extending both profiles to 120 seconds kept both missions live. The 100-actor scenario averaged 94 active AI, with 2,387 friendly and 2,555 enemy section shots and 63 and 61 section losses respectively. In a separate 12-second Level CLI co-op comparison on Ashbrook at seed 923, quiet play admitted zero Green reserves and one loud shot admitted four. Bridge and Ridge each admitted two in both runs.

The Chromium entry check saw zero changed pixels at two covered interior arrivals from Alpha and two rear-gate admissions from Bravo. The visible controls changed pixels in both views. The same check distinguished two visible vehicle fragments from two fully screened vehicles.
