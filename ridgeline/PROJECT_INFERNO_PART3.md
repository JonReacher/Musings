# Project Inferno · Ghost Studio

[Open Studio](https://jonragland.com/ghost-studio/) · [Commander](https://jonragland.com/ridgeline/) · [Effects contract](PROJECT_INFERNO.md) · [Battlefield contract](PROJECT_INFERNO_PART2.md)

## 1. Browse and audition

Choose **Effects** above Asset quality. Type a material, effect or use in the search box, or choose a category. Select a thumbnail and change the values beside it. **Preview** runs the actual Commander effect in a separate night street or plays a sound through a separate Web Audio listener. Short flashes repeat so you can see them. Long visual previews stop after nine seconds. **Stop**, another effect or switching tabs stops playback. Closing the library releases the stage. Local volume and hearing preferences apply. Wind is the editor's current setting. Preview changes stay out of history and mission files.

| Category | Available cues |
| --- | --- |
| Combat | Explosion, tracer with optional impact, muzzle flash |
| Environment | Building and vehicle fires with plumes and embers, sparks, power outage, glass shards, secondary explosion |
| Atmosphere | Drifting smoke, dust, illumination flare |
| Audio | Distant artillery, mortar whistle, tank cannon, snap, echo, falling debris, flyover, tracks, blast ringing |

[The registry adapter](src/studio-effects.js) checks IDs against [the shared catalog](src/effect-catalog.js), supplies field definitions, bounds and defaults and converts headings clockwise from north into radians or normals. Add a row and bind its supported fields to a real trigger. The shelf, search and controls read those definitions. The small seeded illustrations identify the cue. Use [the stage](../ghost-studio/src/effect-preview.js) to judge the actual result. The launch trail needs a live owner. Actor dialogue, sky flashes, sirens and structural creaks have no independent placement hook. Mission lighting, fog and regional ambience retain their existing Mission and Packs controls.

From the repository root use Node 24, `npm --prefix ridgeline ci` and `npm --prefix ridgeline run build`. Run `node --test ghost-studio/test-effect-catalog.mjs` and `python3 ghost-studio/test-effects.py` with Chromium installed. Keep both release pages in sync.

## 2. Place a layer

**Effects → Place on map** carries the preview settings into Map or 3D. **Edit layer** opens existing placements. Pick a type and placement, then click or drag in the scene. Dragging the Place button from the shelf drops a source with default geometry. Drag a pin or a path end to move it. Check several rows for a shared move, batch change, copy, enable/disable or deletion. Undo and redo use the same history as scenery. Hide pins affects the guides only. Changes autosave. Use Done to return to scenery or Playtest to deploy.

| Mode | Operation |
| --- | --- |
| Point | Click to set the origin. Height is metres above terrain. |
| Area | Drag out a radius. Each activation scatters 1–12 instances uniformly within the disk and clamps them to the map. |
| Directional | Drag to aim, clockwise from north. Tracer length also follows the drag. |
| Path | Drag a segment. Instances include the two endpoints, or the midpoint for a single instance. |
| Global | Add a source at the listener's current location on each activation. |
| Attached | Click scenery. The origin follows its centre through edits. Set height and heading separately. Removing the prop leaves a point at the last location. |

The optional `studioEffects` object has `version: 1` and up to 96 `cues` on missions v1–5. Example source for a smoke bank below. See [the bounded format](src/studio-cues.js) for placement keys and [the player](src/cue-player.js) for scheduling.

```json
{"id":"environment.smoke","mode":"area","x":10,"z":-12,"count":3,"spread":6,"height":0,"duration":6,"interval":9,"chance":90,"jitter":20}
```

`delay`, `interval` and `until` are seconds on the round clock. Zero repeat fires once. Zero stop time means no deadline for new activations. Active particles finish their own lifetimes. Variation postpones each repeat by up to the chosen percent of its period. Chance applies to the whole activation. `time` filters by deployment lighting. Player and mission RNG stay independent. Late entry skips old bursts and recovers remaining time on persistent local fire, smoke or power cues. Cosmetic placements cannot damage units or obstruct AI vision. Color, hearing falloff and occlusion are properties of the underlying material and mixer. Only parameters that reach the runtime are exposed.

Run `node --test ghost-studio/test-effect*.mjs ridgeline/tests/cue-player.test.js`, `python3 ghost-studio/test-effect-placement.py` and, after `npm --prefix ridgeline run build:qa`, `node ridgeline/tests/studio-cues-browser.mjs`.

## 3. Activate and reuse

In **Edit layer**, choose a preset and **Place preset**, then click its first origin. Every member stays editable. The ten starting points are Burning City Block, Active Urban Firefight, Heavy Mortar Barrage, Distant Battlefield, Armored Engagement, Industrial Fire, Nighttime Offensive, Smoke-Covered Advance, Battlefield Aftermath and Inferno. These are cosmetic. For example Heavy Mortar Barrage synchronizes three whistles, impacts, reports, dust and smoke. Nighttime Offensive needs a night deployment.

Check the desired rows, type a name and choose **Group**. **Select group** on any member restores the selection. Change or clear membership using Group or Ungroup. **Save preset** stores the selected configuration in this browser's `ridgeline.effectPresets`. Save again under the same name to update a copy. Confirm replacement or removal by pressing the same button twice. A stamp receives its own name and uses relative coordinates. Attached sources become points in reusable copies. Map exports carry placed groups and all their settings. To reuse one in another browser, open the exported map, select the group and save it there.

**Activation** offers scheduled cues or an event. Start and stop gate eligible events in round seconds. Zero cooldown permits one attempt. A later attempt requires a new event after the chosen cooldown and any random variation. Chance applies per attempt. One frame can combine several incoming reports into one activation per cue.

| Optional `trigger.kind` | When it runs |
| --- | --- |
| `enter` | The local player crosses into the white ring, or starts inside. `radius` is 1–100 m around a fixed origin. |
| `alarm` | A guard raises the alarm. |
| `capture`, `loss` | Rangers take or lose any territory or an optional `point` numbered 0–2. |
| `wave`, `destroyed`, `impact` | An infantry wave arrives, a vehicle is disabled or a battery round lands. |
| `threshold` | The director's artillery multiplier reaches or crosses `threshold` (0.1–2) from below, including opening contact. |

Unavailable triggers remain dormant on imported maps. Use compatible battlefield settings to enable them. Guest capture and reinforcement detection can use changes between snapshots. A client can miss transient events during congestion or while away. These local cues never award a capture, fire a projectile or grant reinforcements.

## 4. Direct a battle

Start with **Open → Ash Crossing → Battlefield** to inspect a populated example. For a new layout, use a valid classic rescue or three-case mission, then **Battlefield → Enable warfare**. Studio proposes three reachable positions and two reinforcement bases. Drag a pin, use Move or type coordinates. Review sight lines, lanes and the distance to player spawns. Frame a selection in 3D and return to Map for the larger layout. Undo and redo apply within this panel. Apply validates with Commander and records a single map edit. Cancel discards the working copy.

- **Director** supports manual timing, Restrained, Frontline and Inferno. The table uses the runtime's own phase calculations for contact, lull, rally and surge. Configure one to eight squads of four per side and the base wave interval. Independent controls for audio, environment and phase multipliers do not exist in Part 2's map format. The linked table shows the actual values. Player settings still apply.
- **Support** places tanks, APCs, helicopters and stationary machine guns. New ground routes search for a straight clear approach. The square marker is the destination or gun aim. Adjust faction, delay and replacement cadence.
- **Barrages** provides mortars, artillery, smoke, illumination flares and distant fire. Use Cosmetic only for local spectacle. Live fire can cause damage or temporary slowing, and gameplay smoke blocks sight. Distant is always decorative. Set spread, radius, timing, salvo size and spacing where applicable.
- **Events** schedules eleven conditional incidents and enables the director's evolving assignments. For example, overlap a gameplay artillery region with a point for a strike, or give the convoy a friendly APC and tank. An incident requires its runtime conditions. These assignments are secondary to the mission.
- **My battlefield presets** saves a named copy of pacing, positions, forces and schedules in `ridgeline.battlePresets`. Loading replaces the draft layout and checks routes on the destination. Save a modified layout under the same name to update it. Confirm removal or replacement with a second click.

Applying a battlefield upgrades v1–3 classic layouts to v4. Staged v5 operations and independent warfare are mutually exclusive in Commander. Make a separate classic copy for a battle. Effects work on both. All saved combat configuration uses the [existing version 4 contract](PROJECT_INFERNO_PART2.md). Run `node --test ghost-studio/test-battle-*.mjs` and `python3 ghost-studio/test-battlefield.py` after building.

## 5. Preview and budget

Use **Playtest** on the layer or the main bar. Deploy, walk through the scene, then press Esc and return to the editor. The isolated street in the library helps judge one cue. Playtest adds other effects, weather, the player's sound and visual settings, occlusion and live combat. Close the library to release its scene, or stop the clip to clear its transient pools and any audio context. Playtest discards the cue scheduler on leave. The engine can retain static scenery for the return trip.

The selected cue shows its estimated load. Open **Performance** below the map for totals, the busiest sampled 27 m radius, occupancy per pool and the list of individual costs. The [estimator](../ghost-studio/src/effect-cost.js) counts enabled sources with nonzero chance. Instance count includes path and area copies. Repeats per second use base timing and probability. An event can be much rarer than its cooldown allows. Active totals assume overlapping lifetimes, with separate day and night peaks for pool warnings. Barrages add a salvo to the relevant pools. The estimate excludes unpredictable AI activity, distance culling and machine speed. Monitor the real frame time during combat.

Stagger simultaneous starts to fit 24 requests per rendered frame. Other ready sources get priority on the next frame. Local smoke has six sites and only two persistent lights can contribute together. Space out repeats and disable unnecessary layers before reducing world detail. Warnings are advisory. For automated limits set `budget.effectInstances` or `budget.effectRate` to a whole-number maximum. Validation reports `metrics.effects` for maps with authored cues or warfare.

See [Level CLI](../ghost-studio/docs/production.md) for recipes. From the repository root, inspect `node ghost-studio/level.mjs catalog effects combat.round`, `catalog presets` and `catalog battlefield example`. A compact `effects` list uses named anchors, paths, prop attachments and preset stamps. A raw `studioEffects` object accepts the portable representation. Supply either form. Keep the recipe and editable JSON for later updates. Use `export --runtime` to strip author notes.

Regression commands include `python3 ghost-studio/test-effect-runtime.py` and `node ridgeline/tests/studio-effects-coop-browser.mjs`. Chromium returned from two playtests of an overloaded layer with the original draft intact. Three isolated Commander profiles tested transfer, local entry, restart, a replacement guest, remaining site lifetimes and disposal. They use an ordered in-memory transport. Use the same release on both sides. Older clients may omit the cosmetic layer.
