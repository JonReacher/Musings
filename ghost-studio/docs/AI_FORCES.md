# Authoring AI & Forces

Open **AI & Forces** in the Studio palette. Each group controls where and when its own soldiers enter play. Use **Mission** or **Operations** for goals, and **Battlefield** for the Director and support. You can keep static guards or patrols on the same layout. Changing the objective preserves the force groups. Existing files without the versioned layer keep their previous deployment behavior.

## Reactive Garrison

1. Place walk-in buildings and clear the doors. Use **New garrison**, give it a unique ID and choose the sector centre and radius. You can drag the centre or the edge handle on the map and in 3D. Moving a boundary leaves the physical buildings and posts in place.
2. Choose a settlement preset and seed. **Generate posts and reserves** rolls the visible and concealed counts, distributes soldiers across usable buildings and places sentries and patrols. The same seed and scenery reproduce the choices. You can skip generation and set all assignments manually.
3. In **Posts**, place sentries and drag patrols from the start to the endpoint. Set sentry facing or precise coordinates. In **Shelters**, select buildings to check capacity and clear doors. White lines show possible exits. Enter actual soldier counts, or set the reserve total and choose **Allocate across shelters**. A zero releases the assignment.
4. Use **Timing** for the response radius, delay, soldiers per wave, interval, alert duration, cap and clearance. Preview a combat event on the map. Each assigned building tests its distance from the event, with a default of 150 m. A single sector can have quiet and active buildings at the same time. The optional Director setting uses the current reinforcement tempo.
5. Undo and redo inside the panel, cancel to discard the transaction, or apply to make a single map edit. Applying a draft with spatial errors requires confirmation. Fix the indicated positions before play or final export. Duplicate groups start disabled. Move or reassign their posts and shelters before enabling them.

A sector's cap includes its dedicated sentries and patrols. An eligible alarm queues only available defenders. Simulated shots, witnessed losses and explosions can mobilize a group. Quiet movements and suppressed shots can draw attention, and a real detection can lead to an alarm. Cosmetic events never deploy anyone. A living commander watching a door or occupying a room can force a delay. The host checks both commanders and the current approach before charging an entry. No fallback places a soldier in the street. Active sections investigate the report and use ordinary navigation, cover, contact and combat. Normal play hides the reserve total.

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

Alder Green has five visible defenders and thirteen reserves at four buildings. With seed 417 and stationary squads the first 12 seconds leave all thirteen hidden during quiet play. A single loud shot mobilizes four. The alternate operation uses the same deployment layer. `combat` takes real trigger input with ordinary loadouts and no invulnerability. It reports admissions, deferred attempts, live actors, phases, route progress, caps and ledger checks. Its success flag covers those checks. Read `status` separately for mission success or loss. `walk` stands down hostiles for route testing.

Use `forces.version` 1 and an ordered `groups` array. Each recipe group has a stable letter-led `id`, a policy and an `area` with `at` and `radius`. Positions may reference existing landmarks, sites and offsets. A garrison can specify a `preset`, or set `visible`, `patrols`, `reserve` and `auto` directly. Restrict automatic allocation to a named `site` if desired. For manual placement use `posts` with `at`, quarter-turn `r` and optional `to`, and `shelters` with `building` and `count`. A named prop can be referenced by name. The exported mission keeps a stable `forceId` on each assigned item. Inspect the resolved geometry to find generated IDs and available exits.

Use `update` for recipe edits and `edit` for direct changes to a generated result. Each group is tracked independently. Replacing a site with assigned buildings requires deliberate repair or a simultaneous `--regen forces.green` for an automatically populated group. Retained features such as trees can change the available placements. Keep the editable file with its recipe and tags. Use `--draft` to save spatial validation failures for repair. Runtime export removes author metadata and retains assignments.

See the [design](AI_FORCE_DEPLOYMENT.md), [implementation handoff](AI_FORCES_HANDOFF.md), [production guide](production.md) and [browser checks](browser.md).
