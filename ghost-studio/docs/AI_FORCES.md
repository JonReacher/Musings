# Authoring AI & Forces

For a working example choose **Open → AI & Forces → Ashbrook**. Open **AI & Forces** in the Studio palette. Each group controls where and when its own soldiers enter play. Use **Mission** or **Operations** for goals, and **Battlefield** for the Director and support. You can keep static guards or patrols on the same layout. Changing the objective preserves the force groups. Existing files without the versioned layer keep their previous deployment behavior.

## Reactive Garrison

1. Place walk-in buildings and clear the doors. Use **+ Garrison**, give it a unique ID and choose the sector centre and radius. You can drag the centre or the edge handle on the map and in 3D. Moving a boundary leaves the physical buildings and posts in place.
2. Choose a settlement preset and seed. **Generate posts and reserves** rolls the visible and concealed counts, distributes soldiers across usable buildings and places sentries and patrols. The same seed and scenery reproduce the choices. You can skip generation and set all assignments manually.
3. In **Posts**, place sentries and drag patrols from the start to the endpoint. Set sentry facing or precise coordinates. In **Shelters**, select buildings to check capacity and clear doors. White lines show possible exits. Enter actual soldier counts, or set the reserve total and choose **Allocate across shelters**. A zero releases the assignment.
4. Use **Timing** for the response radius, delay, soldiers per wave, interval, alert duration, cap and clearance. Preview a combat event on the map. Each assigned building tests its distance from the event, with a default of 150 m. A single sector can have quiet and active buildings at the same time. The optional Director setting uses the current reinforcement tempo.
5. Select a warning with an affected group or position to return to that location. Undo and redo inside the panel, cancel to discard the transaction, or apply to make a single map edit. Applying a draft with spatial errors requires confirmation. Fix the indicated positions before play or final export. Duplicate groups start disabled. Move or reassign their posts and shelters before enabling them.

A sector's cap includes its dedicated sentries and patrols. An eligible alarm queues only available defenders. Simulated shots, witnessed losses and explosions can mobilize a group. Quiet movements and suppressed shots can draw attention, and a real detection can lead to an alarm. Cosmetic events never deploy anyone. A living commander watching a door or occupying a room can force a delay. The host checks both commanders and the current approach before charging an entry. Allow solid cover around the whole soldier. Glass, trim, smoke and moving vehicles are unreliable concealment and the entry check ignores them. No fallback places a soldier in the street.

Reserves estimate the direction and range of incoming fire. They leave through available doors, spread out and walk between search points up to 36 m from the estimated position, within their sector. After the alert expires they patrol the area. They avoid stopping within 6 m of recent squad kills for 35 seconds. A casualty at an entrance also delays use of that entrance for nine seconds. Sentries and patrols keep their assignments. Normal play hides the reserve total.

### Enemy response

Under **Mission → Firefight tuning**, **Reassess silence** controls when listeners review a quiet lane after the last shot. **Area fire** limits how long a designated soldier may suppress a report. The defaults are 5 and 3.5 seconds. These settings apply to enemy posts, patrols and sections. The existing garrison timing, response distance, cap and concealment checks still govern entry. A local call can update an active shelter’s search bearing. A quiet shot alone leaves reserves dormant.

Use the same fields in a recipe or edit an existing layout with Level CLI. See [Enemy response](../../ridgeline/ENEMY_RESPONSE.md) for the test scenarios.

```sh
node ghost-studio/level.mjs catalog firefight
node ghost-studio/level.mjs edit ghost-studio/examples/forces/ashbrook.json --set firefight.silenceSeconds=4 --set firefight.suppressSeconds=3 -o ashbrook-response.json
```

## Territorial Warfare

1. Choose **+ Formation**. The first suggested formation is friendly and the second hostile. Pick a faction, stable ID and name. The fighting area encloses the destinations. The outer gold ring marks the minimum setback for rear gates. A white ring shows the separate control objective, if present.
2. In **Timing**, set starting soldiers, active cap, additional reserve, wave size and seconds between waves. A fresh formation starts with 8 soldiers, a cap of 12 and 24 more in the ledger, 3 per 18 seconds. **Mirror balance** copies the selected formation's counts, pacing, distances and vehicle budget into the current one. It keeps both sets of pins and ownership separate. Only one friendly formation may count the player squads in its strength and cap. Use that option when recreating a city roster.
3. In **Routes**, place assembly points (A), rear gates (G), optional ordered waypoints (W) and destinations (D). Select or drag a marker to refine it. Use **Earlier** and **Later** to reorder waypoints. Drag the radius handle on a gate or destination. Place at least one assembly, gate and destination per formation, even when an initial or reserve count is zero. The camera can see beyond the fighting area. A long covered approach keeps arrivals reliable.
4. In **Support**, allow vehicles, set replacement credits and associate routes with this group. Add the routes in **Battlefield → Support**. A route has one owner of the same faction. Supply an explicit ID if that faction has multiple formations. Each route has one first sortie. All later sorties, including returning carriers, cost one replacement. Setback and concealment apply to every arrival after time zero. Keep the entire vehicle out of sight, including its barrel, antenna or rotor tips. A visible flight path can remain unavailable for the whole round. A forward machine gun can be an opening-only position.
5. For a control objective, choose **Battlefield → Territorial Supremacy**. Set ratio, hold, minimum, timeout and resolution there. **Use mission goals** returns to rescue or intel with the groups intact. Staged missions use their own goals. A Story mission can still use its existing secondary territorial outcome. A Director preset is optional. Participating formations may wait through a lull. Rallies and carriers cannot buy extra infantry.

Starting actors may be visible. Later infantry use validated exterior gates, even when an opening seat was occupied by someone else. Both commanders must be clear of the entry and unable to see it, including when looking away. A blocked gate, route, destination or full cap delays arrival. Soldiers walk from their gate through the waypoints. Existing sections pick tactical positions and use ordinary cover, contact and navigation logic. The map cap applies to active AI across groups and authored guards. Fixed squad and civilian seats are separate.

### Existing battlefields

Maps without `forces` retain their stored settings and legacy deployment paths. **Import both sides** copies the current territorial sides into explicit formations, preserving all counts, schedules, support budgets, assembly positions, entry centres and routes. It derives a separate fighting area from the battlefield points, links vehicles and keeps the original control rule. Inspect the new gate radii and setback warnings before play. The new safety checks can delay arrivals that a legacy battle would allow. The original sides remain in the file for compatibility. Only the explicit groups authorize replacements while the layer is present. A layer with no groups permits static opposition only.

### Player approaches

At deployment both games check the opening positions of each squad against enemy posts, patrol endpoints, assembly points and vehicles. Exposed starts can shift to reachable ground beyond rifle range or behind solid cover. If a tight layout offers no suitable alternative, the authored start stays in place. Playable copies can also gain rocks on bare approaches. Some lanes stay open for long shots. These changes leave editor markers and exported layouts intact.

## Level CLI

Use Node 24 from the repository root. Install dependencies once with `npm --prefix ridgeline ci`. Choose unused output names.

```sh
node ghost-studio/level.mjs catalog forces
node ghost-studio/level.mjs catalog schema garrison
node ghost-studio/level.mjs build ghost-studio/examples/forces/recipes/alder-green.json -o green.json
node ghost-studio/level.mjs inspect green.json --forces
node ghost-studio/level.mjs verify green.json
node ghost-studio/level.mjs update green.json --set forces.groups.0.interval=9 -o slower.json
node ghost-studio/level.mjs edit slower.json --set forces.groups.0.posts.0.x=-42 -o moved.json
node ghost-studio/level.mjs validate slower.json
node ghost-studio/level.mjs walk green.json --operation 1 --coop
node ghost-studio/level.mjs combat green.json --seconds 12 --fire quiet
node ghost-studio/level.mjs combat green.json --seconds 12 --fire loud
node ghost-studio/level.mjs combat green.json --operation 1 --seed 417 --coop --side 1 --fire loud --seconds 12
node ghost-studio/level.mjs export slower.json --runtime -o play.json
```

[Alder Green](../examples/forces/alder-green.json) covers 1 km². From the southern insertion, approach the village through the trees or across the open east pasture. Four camps flank the route. The north road leads to a quiet extraction point about 909 m from Alpha. The village has five posted defenders and thirteen reserves across four buildings. The four camps bring the total to nineteen posted defenders and thirty-nine reserves in classic and staged play.

With seed 417, even a loud shot at insertion leaves every group quiet. For a controlled comparison, place Alpha at (−19, 121) and Bravo at (−13, 117) in a copy of the mission and its operation. One loud shot there mobilizes four village reserves within twelve seconds.

`combat` takes real trigger input with ordinary loadouts and no invulnerability. It reports admissions, deferred attempts, live actors, phases, route progress, caps and ledger checks. Its success flag covers those checks. Read `status` separately for mission success or loss. `walk` stands down hostiles for route testing.

Use `forces.version` 1 and an ordered `groups` array. Each recipe group has a stable letter-led `id`, a policy and an `area` with `at` and `radius`. Positions may reference existing landmarks, sites and offsets. A garrison can specify a `preset`, or set `visible`, `patrols`, `reserve` and `auto` directly. Restrict automatic allocation to a named `site` if desired. For manual placement use `posts` with `at`, quarter-turn `r` and optional `to`, and `shelters` with `building` and `count`. A named prop can be referenced by name. The exported mission keeps a stable `forceId` on each assigned item. Inspect the resolved geometry to find generated IDs and available exits.

Use `update` for recipe edits and `edit` for direct changes to a generated result. Each group is tracked independently. Replacing a site with assigned buildings requires deliberate repair or a simultaneous `--regen forces.green` for an automatically populated group. Retained features such as trees can change the available placements. Keep the editable file with its recipe and tags. Use `--draft` to save spatial validation failures for repair. Runtime export removes author metadata and retains assignments.

To assign a specific building use the item index from `inspect --forces`, then `{"op":"force.shelter","id":"watch","index":4,"count":3}` in an action array. Change the reserve total separately. Use `force.probe` with a loud event position to check which assigned buildings can hear it. A preview can show geometry and hearing. Actual occupancy and concealment are checked again when someone deploys. See [all actions and examples](STUDIO_PARITY.md).

See the [design](AI_FORCE_DEPLOYMENT.md), [implementation handoff](AI_FORCES_HANDOFF.md), [release checks](AI_FORCES_VERIFICATION.md), [production guide](production.md) and [browser checks](browser.md).

### Field and mixed examples

```sh
node ghost-studio/level.mjs catalog forces territorial
node ghost-studio/level.mjs catalog actions
node ghost-studio/level.mjs build ghost-studio/examples/forces/recipes/slate-junction.json -o junction.json
node ghost-studio/level.mjs apply junction.json --actions '[{"op":"force.mirror","id":"south","target":"north"},{"op":"battlefield.control","enabled":false}]' -o rescue.json
node ghost-studio/level.mjs apply ridgeline/missions/cinder-inferno.json --actions '[{"op":"force.import"}]' -o converted.json
node ghost-studio/level.mjs build ghost-studio/examples/forces/recipes/ashbrook.json -o brook.json
node ghost-studio/level.mjs verify brook.json
node ghost-studio/level.mjs inspect brook.json --forces
node ghost-studio/level.mjs update brook.json --set forces.groups.2.reserve=21 -o shorter.json
node ghost-studio/level.mjs apply shorter.json --actions '[{"op":"force.edit","id":"farm","changes":{"interval":7}}]' -o revised.json
node ghost-studio/level.mjs combat brook.json --coop --seconds 15 --fire quiet
node ghost-studio/level.mjs combat brook.json --coop --seconds 15 --fire loud
node ghost-studio/level.mjs walk brook.json --operation 1 --coop
node ghost-studio/level.mjs export revised.json --runtime -o field.json
```

[Slate Junction](../examples/forces/slate-junction.json) ([recipe](../examples/forces/recipes/slate-junction.json), [street](../examples/forces/slate-junction.jpg)) has two formations with separate schedules and two tank routes. The field radius is 68 m, the control radius 61 m. The classic goal requires at least four occupying soldiers and a two-to-one advantage for 90 s. Operation 1 keeps the same formations and Director during a staged search.

[Ashbrook](../examples/forces/ashbrook.json) ([recipe](../examples/forces/recipes/ashbrook.json), [village](../examples/forces/ashbrook.jpg)) starts as a rescue. The west road passes two independent garrisons and static guards. In the east, timed formations contest a fortified crossing without a Director. By 15 s in co-op at seed 923, quiet and suppressed probes preserve 12 village and 6 orchard reserves. A loud shot alerts the village. Both columns still have 21 and 24 remaining. The shared cap of 44 intentionally falls below the possible demand of 49. A queue warning is expected.

The recipes record terrain, site extents, slope limits and seeds for separate planting passes. Water sites came from Studio Features on the unplanted roads and terrain. Slate used a 40 m search around (−116, 62) with seed 352 and radius 28. Ashbrook used 40 m around (−92, 92) and (−33, −30) with seeds 771 and 772 and radii 14 and 30. The recipes store the resolved positions, water levels and basin seeds directly.
