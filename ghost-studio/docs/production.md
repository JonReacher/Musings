# Level CLI reference

[Quick start](../AGENTS.md) · [AI & Forces](AI_FORCES.md) · [Studio and CLI crosswalk](STUDIO_PARITY.md) · [Example missions](../examples/production/README.md) · [Sites](sites.md) · [Validation](validation.md) · [Chromium](browser.md)

Run `node ghost-studio/level.mjs help` from the repository root with Node 24 and the existing `ridgeline` npm dependencies. The commands below omit this prefix. Native production does not launch Chrome, fetch assets, or require an account.

## Files and commands

| Command | Result |
| --- | --- |
| `catalog [topic] [key]` | Live topics include schema, templates, assets, markers, packs, sites, biomes, features, terrain, environment, operations, library, effects, triggers, presets, battlefield, forces, actions and budget. |
| `template NAME -o FILE` | Copy an example from the Studio Open list. Use a key from `catalog templates`, such as `ashbrook`. |
| `build RECIPE -o FILE` | Create and check a Commander mission. Keep this editable JSON for future updates. |
| `batch RECIPE... -o DIR` | One process, one result per recipe. Optional `--seeds 7,8` varies world seeds. `--rolls 7,8` varies operation deployments on one layout. |
| `verify FILE` | Optional clean regeneration. Compares placements, order, settings and author fields except the tracking record. Reports changed sections and exits nonzero for differences. |
| `apply FILE --actions JSON_OR_FILE [--preview \| -o NEW]` | Run an array of Studio draft operations. See `catalog actions` for available steps. Like `edit`, this preserves the original recipe. |
| `inspect FILE` | Summary. Use `--forces` for resolved groups, building IDs, doors, available staging positions, support links and capacities. Add `--kind desk --limit 3` for indices and positions or `--recipe-only` for the embedded recipe. |
| `update FILE -o NEW` | Change the embedded recipe, supply a revised `--recipe FILE`, or force `--regen sites.harbor`. |
| `edit FILE -o NEW` | Explicit edits to mission fields on versions 1–5, including hand-made files. Uses mission names such as `items.0.x` and `operations.0.level`. |
| `adopt FILE -o NEW` | Attach a recipe to a manual map. Upgrades pre-pack files with Studio defaults. Then add named props, sites or scatter via `update`. |
| `validate FILE [--limit 10] [--budget JSON_OR_FILE]` | Static compatibility, routes, space, transfer and cost checks. |
| `repair FILE --item 4 [--radius 3] [--end] -o NEW` | Try one bounded move of a blocked classic marker or patrol endpoint. |
| `combat FILE [--fire loud] [--seconds 12] [--coop] [--side 1]` | Simulate live deployment, with optional `--operation` and `--seed`. Inspect group admissions and deferrals. |
| `walk FILE [--operation 1] [--seed 42] [--coop]` | Controlled Commander simulation of one version 5 operation with threats disabled. |
| `export FILE -o NEW [--runtime]` | Validate and write portable JSON. Only `--runtime` strips all author metadata, including recipe ownership. |
| `integrate FILE --id my-level` | Explicitly add a checked runtime copy to the solo and co-op selectors. See integration below. |

Results are JSON on stdout. Exit 0 means success. Read `notes` for unfilled placement targets and `issues` for validation findings. A nonzero exit can still include successful runs in a batch. Writes require new filenames. Build, batch, update, edit, apply and repair accept `--draft` to keep a structurally readable file with failed checks. Inspect that file before deployment. All validating commands accept `--limit N` (default 4 findings) and a replacement `--budget` object or file. Override budgets only deliberately. The CLI never removes assets to meet a limit.

For build, batch, update and edit, `--patch` accepts a JSON object or filename. Object fields merge, arrays replace and null in a patch deletes a key. For example, `--patch '{"regions":{"glen":null}}'` removes glen. A `--set` value of null assigns a literal null. Repeat `--set path=value` for specific changes after the patch. Use a zero-based index to edit an existing array entry and quote arguments containing JSON or spaces. Use JSON quotes around strings that start with a digit or minus sign. Examples from the repository root use the full command.

```sh
node ghost-studio/level.mjs build ghost-studio/examples/production/recipes/crossroads.json \
  --set 'name=Orchard Watch' --set environment.time=night -o watch.json
node ghost-studio/level.mjs update watch.json --set operations.0.stages.1.goals.1.seconds=15 \
  --set sites.west.seed=24 -o watch2.json
node ghost-studio/level.mjs update watch2.json --patch '{"scatter":{"fringe":{"density":2}}}' -o watch3.json
node ghost-studio/level.mjs adopt ghost-studio/examples/switchback.json -o base.json
node ghost-studio/level.mjs update base.json \
  --patch '{"scatter":{"edge":{"at":[50,50],"radius":16,"biome":"pine","count":4}}}' -o treeline.json
```

## Edit an existing draft

Use [Studio actions](STUDIO_PARITY.md) to preview or apply the same placement tools as the graphical panels. Use `catalog actions` for names and fields. Every step runs against the previous result. A failed step prevents the transaction from being saved. `--preview` writes nothing. It returns the same validation, action results and applicable force or battlefield geometry. Keep the input file to undo a saved transaction.

```sh
node ghost-studio/level.mjs catalog features village
node ghost-studio/level.mjs catalog battlefield phases
node ghost-studio/level.mjs apply ghost-studio/examples/forces/ashbrook.json --preview --actions '[{"op":"force.probe","id":"farm","at":[-230,-210]},{"op":"operation.roll","index":1,"coop":true}]'
```

## Recipe fields

Use a UTF-8 JSON object. Unknown recipe keys and duplicate properties fail. Only `name` is required. Defaults create a classic rescue with both starting positions, a prisoner and extraction. Add opposition and cover for a combat mission.

| Key | Meaning |
| --- | --- |
| `name`, `description` | One-line name up to 32 characters. Optional 1200-character author note. Use operation `brief` for player-facing text. |
| `size`, `seed` | Square side in metres, default 224. Choose 128, 160, 192, 224, 256, 320, 512, 1000, 1500 or 2000. Seeds are integers from 0 through 4294967295, default 1. |
| `pack`, `theater` | `pack` defaults to classic. A pack supplies environment, skyline and road defaults. Override `roads` (trail, cobbles, paved, broken), `detail` (high or basic), `fire` (off, night, always), `skyline` and `ambience` (booleans) under theater. All roads use one surface. |
| `environment` | `time` day, night or dusk. Dusk is day at 68% exposure unless overridden. Commander has two light states. Set `exposure` 60–140, `visibility` 0 for normal haze or 25–500 metres, `fixtures` boolean, `sky` alpine or desert and `backdrop` pines or open. Fog affects rendering. |
| `terrain` | `base` defaults to `rolling`. Also accepts `valley`, `foothills`, `flat`, `alpine`, `highlands` and `canyon`. Optional independent `seed`, integer `relief` 50–150 and `wallSmoothing` off, light, natural or strong. Optional `range:[min,max]` within −50 to 70 metres clamps terrain before earthworks and foundations. Clipping large areas creates many sparse grade records. |
| `terrain.grassDensity`, `terrain.grassZones` | Integer 0–150, default 100, relative to the selected region. Up to 128 circles `{x,z,radius,density}` override the default in order. Omit empty lists. |
| `terrain.waterBodies` | Up to 64 shallow basins, each with `kind` (pond, lake or creek), `x`, `z`, `radius`, `level` and `seed`. Copy the records generated by Studio's Features panel or use the [terrain contract](GHOST_COMMANDER_REFERENCE.md#version-2-terrain-extension). |
| `landmarks` | Named positions. IDs start with a letter and contain up to 40 letters, digits, underscores or hyphens. |
| `regions` | Named brush strokes applied in document order. Give each `brush`, `at` or `path`, and `radius` in metres (2 to half the map side, default 16). See below. |
| `roads` | Named paths of two or more positions. Up to 46 roads and 240 points total. Straight connections, bends and grading are described below. |
| `props` | Named explicit placements such as `{"tower":{"k":"mast","at":"hill","r":1,"s":1}}`. Rotation is 0–3 quarter turns and scale is 0.5–2 for scalable assets. For a drivable jeep use `{"scout":{"k":"jeep","at":[-6,32],"r":1}}` inside `props`. Jeeps use scale 1 and face north, east, south or west for turns 0–3. You can place up to 32. Placing any jeep replaces automatic parking for both squads. Place important vehicles and story props here so site generation keeps clear. |
| `sites`, `scatter` | Ordered dictionaries of named building plans and vegetation or prop passes. See [site parameters](sites.md). An explicit seed overrides the independent seed derived from the world seed and entry name. |
| `mission` | Classic layout, enemies and release settings. Every operation file also has this playable base. |
| `operations`, `deployment` | Up to eight editable plans. Deployment chooses `index` (1 by default, 0 for classic) and `seed` (world seed by default). |
| `effects` or `studioEffects` | Compact effect placements or the full version 1 cue layer. Use one format per recipe. |
| `battlefield` | Optional Director, positions, bases, support, incidents and control objective. Works on version 4, Story and version 5 with explicit forces. |
| `forces` | Version 1. Independent groups, shared cap and stable shelter IDs. See [schema, authoring and tested examples](AI_FORCES.md). |
| `budget` | Optional maxima for `assets`, `triangles`, `boxes`, `rooms`, `bytes`, `sheetBytes`, `effectInstances` and `effectRate`. Use `coop:true` to enforce the network transfer limit. [Measurement scope](validation.md). |

### Effects and battlefield authoring

Run `catalog effects` for IDs, then `catalog effects combat.round` for modes, units, ranges and defaults. Use `catalog presets` to list the ten built-in groups and `catalog presets "Heavy Mortar Barrage"` to inspect its relative positions. `catalog battlefield` reports director settings, vehicle types, payloads, events and derived objectives. `catalog battlefield example` prints the full Ash Crossing configuration. Adjust its routes to your terrain before use.

```json
{
  "name":"Market screen",
  "landmarks":{"market":[0,0]},
  "props":{"lorry":{"k":"truck","at":[32,12]}},
  "effects":[
    {"preset":"Smoke-Covered Advance","at":"market"},
    {"id":"environment.wreck","prop":"lorry","height":0.8},
    {"id":"environment.sparks","at":[4,-3],"height":3,"trigger":{"kind":"capture","point":1}}
  ],
  "battlefield":{
    "points":[{"name":"West","x":-24,"z":0,"radius":9},{"name":"Market","x":0,"z":0,"radius":9},{"name":"East","x":24,"z":0,"radius":9}],
    "bases":[{"x":0,"z":32},{"x":0,"z":-32}],
    "preset":"frontline","squads":3,"waveSeconds":18
  }
}
```

Each compact row places one effect or stamps a whole preset at `at`. Use the location syntax below for both `at` and a path's `to`. Use `prop` alone to bind to a named entry in `props`. A global cue follows the listener. In a full `studioEffects` object, use `{"version":1,"cues":[...]}` with numeric `x`, `z`, path endpoints as objects and zero-based scenery item indices for attachments. This form also accepts a cue layer copied from a Studio export.

The 96-cue limit applies after expanding presets. Every stamp produces editable grouped cues with a distinct name. These cues are cosmetic. Use [the battlefield contract](../../ridgeline/PROJECT_INFERNO_PART2.md) for damaging shells, tactical smoke, vehicles and reinforcements. With `forces`, staged operations also support the Battlefield layer. A classic control objective leaves staged goals intact. Story retains its secondary territorial outcome. Keep the relevant mission events enabled for event-driven cues.

Use `update --set effects.1.height=1.2` on the example recipe or `edit --set studioEffects.cues.0.height=1.2` on a placed source. Apply both commands to a mission with a new output path. Recipe updates protect manual changes to each layer independently. After `adopt`, use `edit` for already imported layers. Runtime export retains both playable layers and drops the recipe.

### Locations, relief and connections

For new maps, follow the [Larkspur workflow](LARKSPUR_PASS_REPRODUCTION.md#author-a-variation) in Studio **Features** or adapt the [generator](../examples/larkspur-pass/generate.mjs). Its [Node helpers](../headless/landscape.mjs) work with editable maps across every pack.

- Use `placeFeature(map, kind, settings)` for each basin or major site. Inspect the returned items and keep the returned map. A partial fit stops the build so you can adjust the search area, seed or target.
- After laying out roads and patrols, use `map = gradeRoad(map, points)` on a steep section. Check the approaches again after grading.
- Finish with `map = plantLandscape(map, {grass, trees, shrubs, rocks})`. Supply an ordered array of grass settings and separate Features settings for the other passes. Defaults use the current biome's quantities with seeds 974, 482 and 150. Use `false` to omit an unsuitable layer. Save with `editorJSON`, then validate, walk and playtest. Keep the generator for rebuilds.

An ordinary CLI recipe records exact basin coordinates and levels. Check the site after changing relief or the seed. For example, this field has one pond and a clearing just beyond its east bank.

```json
{
  "name":"Willow Pond","size":256,"pack":"forest","seed":41,
  "terrain":{
    "base":"flat","grassDensity":115,
    "grassZones":[{"x":-25,"z":8,"radius":12,"density":0}],
    "waterBodies":[{"kind":"pond","x":-50,"z":8,"radius":11,"level":-0.32,"seed":746}]
  }
}
```

Use `[x,z]` metres from the centre. X increases east and Z south. A position can also name a landmark, site or region. A path region's anchor is its first point. Names in this shared namespace must be unique. Forward references work. Cycles fail. Positions support `{"from":"village","offset":[40,-30]}` or `{"between":["camp","farm"],"fraction":0.4,"offset":[0,15]}`. The default fraction is 0.5. For an elevated overlook, align a named raised hill and smaller flat pad with a fort beside a road.

Feature brushes are hill, ridge, valley, basin, cliff and canyon. Manual brushes are flat, smooth, raise, lower and unpaint. Use `step` in metres on raise and lower. Flat samples the first position, unless you give an absolute `elevation`. Paint large features before flattening pads. A flat core covers roughly 62% of its radius. Reversible foundations, firing steps and shell craters use Commander’s normal terrain rules.

```json
{
  "name":"The Cut", "pack":"alpine",
  "terrain":{"base":"highlands","relief":85},
  "regions":{
    "spur":{"brush":"raise","at":[48,-40],"radius":60,"step":8},
    "ledge":{"brush":"flat","at":"spur","radius":48,"elevation":22}
  },
  "sites":{"post":{"type":"pass","at":"ledge","width":58}},
  "mission":{"alpha":[5,-8],"bravo":[7,-5],"prisoner":"post","extract":[14,-15]},
  "roads":{
    "track":{"path":[[-42,74],[-10,35],[33,20],[5,-8],"post"],"grade":11,"heights":[6,9,12,17,22]},
    "branch":{"path":[[-10,35],[-72,24]],"grade":9}
  }
}
```

A road joins named or literal positions with straight segments. Add intermediate bends around obstacles. `grade` is the radius of a swept, feathered flat brush, applied after the terrain regions. It interpolates node heights sampled from the terrain or from an explicit `heights` list in metres. Check cross slopes, intersections and the route taken by AI. The navigation grid can prefer a direct path over a switchback.

### Squads and operations

Set classic `alpha`, `bravo`, `prisoner`, `extract` positions in `mission`. Set `teamRescue` or `collectIntel` booleans. The optional `initialRoe` value `free` or `return` is for compatibility with older builds. Both squads now start on Hold fire. Intel uses the first three desk props in file order. Give up to 20 `enemies` as positions or `{"at":[10,0],"to":[10,24],"r":2}` for a patrol. Use `{"at":{"from":"gate","offset":[-6,0]}}` for a relative sentry.

Each operation starts from Commander's assault, raid, cooperative, defense, sabotage or survival `template`. A template can set a time, kit, support, stages and enemy posts. Supplying stages or posts replaces that list. Use `time:"map"` and `mist:-1` to inherit the environment without randomized fog. For sabotage, reserve a truck or armor under props and put the disable location within 12 m, before site placement. Commander chooses the nearest vehicle.

- Use `name` (1–28 characters), `brief` (up to 140), `level` scout, regular or veteran, `limit` 0 or 60–3600 seconds, `time` map, day, night or random. `visibility` and `mist` accept −1 to inherit, 0 or 25–500 m. Use `catalog operations` for kit `issue`, `opposition`, `vehicles`, triggers and conditions.
- Override `alpha`, `bravo`, `exit` and `rally`. Use a position or an area such as `{"at":"gate","radius":4,"other":[-5,42]}`. Area radius is 0–40 m. Set `support` to 0 for no second pair, 1 for initial deployment, or a later stage number for their arrival.
- Up to 32 `posts` accept `at`, optional patrol `to`, facing `r`, `stage` (0 for deployment), `trigger`, `delay` 0–180 seconds, and `coop:true` for an additional two-player guard. The live `cap` is 1–20 and includes everyone present at deployment. Schedule extra posts as reserves. Use `trigger:"secure"` to start the delay when the first Secure task in that stage finishes. `interval`, `jitter` and `recovery` set pacing in seconds. Explicit `posts:[]` removes operation opposition.
- Supply 1–8 `stages` with `name`, `mode` all or any, `when` always, alarm, quiet, bonus or missed, optional visibility change and 1–4 `goals`. Each goal has `kind` secure, hold, defend, search, disable, survive or extract. Set `at`, `name`, `seconds` 1–300, `optional` and `after` as needed. Extraction uses operation `exit`. `after:1` waits for the first task in that stage. The first stage must be unconditional. Every stage needs a required task. [Worked example](../examples/production/recipes/freight.json).

#### Checkpoints

For a split assignment, place a Secure task followed by a Search task with `after:1` and `holdPoint:true`. Change the number to match the Secure task's position in the same stage. A different friendly soldier on foot must hold the cleared point throughout the search. Losing contact or allowing an enemy onto the point resets the search. A lone survivor takes three times as long. Normal prerequisites still only check completion.

Give a sign prop a `board` such as `"CP 01"` or `"RAVNA >"`. Use up to 12 capital letters, digits, spaces and arrows. The `CP ` prefix gives a sign an amber background.

See the [Karska Basin XL recipe](../examples/karska-basin-xl/recipe.json) for both rules. Co-op missions with linked searches, capture-triggered arrivals or more than 20 posts need two clients with squad operations support. Those missions have a 330,000-unit transfer ceiling. Existing missions keep their previous limits.

### Ownership, performance and integration

A version 4 or 5 mission stores recipe inputs and per-component fingerprints in `studioRecipe`, and `gs` tags on generated items. Studio preserves these as opaque author data. Commander omits them from gameplay and network transfers. Keep the actual edited mission as the input to `update`. Rebuilding from a recipe alone cannot recover manual changes.

Updates compare resolved inputs. Changing a landmark updates its dependents. Only selected or changed prop, site and scatter groups are replaced. Manual changes within a group block its regeneration, including after unrelated updates. Move or remove conflicting objects explicitly on a copy, or start from an unmodified file and reapply the intended edits. Inserting or removing walk-in buildings can change later room variants. Always check the new mission.

Roads, terrain, classic markers and operation plans each have their own ownership check. Region edits replay changed strokes and nearby dependent regions or graded roads. Check `terrainPass` for the affected keys. Changes to the base, overlapping stroke order or maps with elevation clamps can require an entire terrain pass. Use `--regen regions.green` to retry a named area. This leaves sites and scatter intact unless their resolved inputs changed. Changing forces or starts updates derived operation defaults. Revalidate after moving anything important. Explicit `--regen scatter.edge` retries one pass against current obstacles. To get a different pattern, change its seed. Validation always evaluates the complete file. It may need to sample terrain even on a lighting-only update.

If the recipe must reproduce the whole layout on its own, use `verify FILE`. This opt-in comparison runs a fresh generation at the current code revision. A changed slope, new road or relocated objective can change candidate acceptance in a fresh run, while an incremental update preserves earlier unaffected groups. A difference is not a gameplay failure. Keep the authored mission and compare the new build in a separate file. Do not replace a hand-edited mission with a new build.

Adoption retains imported terrain, scenery, road and mission data. It protects original layers and existing scenarios from generated replacements. Change these explicitly with `edit` or Studio. An adopted recipe needs its original mission as context. Never edit ownership hashes or use a runtime-only export as a regeneration source.

For large maps, use bounded planting areas, spacing and targets. Check `metrics.hotspot` before filling the entire map. The 512 KiB editor confirmation and co-op manifest limit are separate. Use small batch runs to compare seeds. Browser rendering is optional and can cost many seconds per run.

Only when asked, run `node ghost-studio/level.mjs integrate final.json --id new-campaign`. IDs start with a lowercase letter and use up to 48 lowercase letters, digits and hyphens. This validates the source, writes a new runtime JSON in `ridgeline/missions/` and builds Commander. Include that JSON and `ridgeline/index.html` in the requested delivery. The roster uses stable selections separate from browser saves. Use the campaign in **Solo mission → Mission** or the host selector. Player imports and the built-in scenarios remain available. An existing ID is protected against overwrite. To retire a campaign, remove its roster JSON and rebuild Commander.

## Territorial Supremacy

With [AI & Forces](AI_FORCES.md), use `catalog forces field` for a complete field formation recipe. Add a `battlefield.territory` control rule independently. Only active soldiers count in the circle. The three Director positions are separate from each group's own destinations. Vehicle routes use `force` to identify their group. The old `territory.sides`, `squads` and `waveSeconds` fields are dormant on explicit force maps. `apply` can import both sides of an old city or toggle a classic objective without moving the groups.

### Legacy configuration without groups

Use `node ghost-studio/level.mjs catalog battlefield territory` from the repository root. Add that example under `battlefield.territory` on a version 4 battle and adjust it to the map. See the [field guide](../../ridgeline/PROJECT_INFERNO_PART4.md#level-cli) for the force, route and timing fields. The three battlefield positions are tactical destinations. At least one must be inside the control circle. `validate` reports force and performance advisories. In the browser harness, `--interact` probes occupation of an interior position and `objective` captures the eligible positions. The staged `walk` command remains specific to version 5.

For new legacy side drafts, the editor, example catalog and recipe builder use [Cinder Lane: Inferno](../../ridgeline/missions/cinder-inferno.json) for starting strength, additional reserve, interval, wave size, active cap and vehicle replacements. The two sides can differ. Choose **Mirror** for equal forces or supply individual overrides. Check starts and routes on the destination map. The city's geometry, supporting vehicles and strike schedules stay local to the city.

The recipe record saves the defaults used to create that battle. This keeps replays of `update` and `verify` consistent even if the showcase is balanced again. Historical recipes without this record still use the previous file defaults. A direct runtime import also honors its original version 4 defaults for any omitted settings.
