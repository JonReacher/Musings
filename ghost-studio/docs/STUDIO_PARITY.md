# Studio and Level CLI authoring guide

Use Node 24 from the repository root. Install the existing dependencies once with `npm --prefix ridgeline ci`. The [production reference](production.md) covers recipes, revisions and budgets. This page maps the graphical tools to the same authoring operations on disk.

## A revision from start to finish

Use a fresh directory for each run. Files are never overwritten. `--preview` runs the transaction and validation in memory. Omit it and pass `-o` to keep one new revision. You can pass the same JSON array as a filename to `--actions`. Actions use the indices in the result of the preceding step.

```sh
node ghost-studio/level.mjs catalog templates
node ghost-studio/level.mjs template ashbrook -o brook-original.json
node ghost-studio/level.mjs inspect brook-original.json --forces
node ghost-studio/level.mjs apply brook-original.json --preview --actions '[{"op":"force.probe","id":"farm","at":[-230,-210]}]'
node ghost-studio/level.mjs apply brook-original.json --actions '[{"op":"force.edit","id":"farm","changes":{"interval":11}}]' -o brook-edited.json
node ghost-studio/level.mjs validate brook-edited.json --budget '{"coop":true}'
node ghost-studio/level.mjs combat brook-edited.json --seconds 15 --coop --fire loud
node ghost-studio/level.mjs walk brook-edited.json --operation 1 --coop
node ghost-studio/level.mjs export brook-edited.json --runtime -o brook-play.json
```

This revision intentionally changes one group. To make the recipe itself reproduce that change, use `update brook-original.json --set forces.groups.1.interval=11 -o brook-recipe.json` and `verify brook-recipe.json` instead. `edit` and `apply` keep the original provenance, so `verify` will identify manual differences. `update` refuses to overwrite manual changes to a regenerated group. Use `--regen forces.farm` for one group or `--regen forces` for all recipe groups. A changed prop can keep its own stable ID. Replacing an attached generated site requires deliberate repair or simultaneous regeneration of the affected automatic allocation.

## Authoring crosswalk

Run `node ghost-studio/level.mjs catalog actions` for supported parameters. Use `catalog actions force.edit` for a single action. The action names below belong in `op`. Use the named recipe fields in `build` or `update`, and the full portable field paths in `edit --set` or `edit --patch`. Indices start at zero except Commander operation numbers, which start at one with Classic at zero. Map positions use metres from the centre, north along negative Z.

| Studio tool | Level CLI equivalent |
| --- | --- |
| New, Open, examples, Save, named copies and history | `build` from a recipe, `template` from the same Open list, or supply any saved mission. Preserve the source and name each new revision with `-o`. Returning to an earlier file undoes the transaction. Discard a preview to cancel. `adopt` lets a hand-authored file accept new recipe groups. |
| Library, search, inspect and frame | `catalog assets [query]`, `catalog markers`, `inspect --kind` and `asset.inspect`. Get the exact footprint, conflicts, door approaches, slope risk, batch and force owners for an item. Use a browser camera at those coordinates to inspect a view. |
| Place, move, duplicate, erase and extend | `asset.place`, `asset.move`, `asset.duplicate`, `asset.remove`, `asset.extend`. Use `to` for a patrol and `end:true` to move its endpoint. Set `items.N.r` (quarter turns), `items.N.s` (scale), and other inspector fields with `edit`. Required markers move in place. A copy never inherits a shelter ID. |
| Combat material | Use `asset.material` with `index` and `material`, or set `material` on `asset.place`. `asset.inspect` lists [available profiles](../../ridgeline/COMBAT_COVER.md) and their sight and speed factors. Use `auto` to restore per-part defaults. |
| Paint and erase scenery | `asset.brush` accepts one or more points in `path`, a `kind`, radius, spacing, rotation `r`, scale `s`, `snap` and paint or erase `mode`. The same editor stroke interpolates between points. Erasing an attached prop converts its cue to a fixed point. A lost shelter remains a flagged reference. |
| Roads | Recipe `roads`, or `road.draw` with `path` and an optional existing `line`. Use `fromStart:true` to extend backwards. `road.bend` inserts before a node. `road.move` and `road.remove` operate on a node. Omit the node to remove a line. |
| Terrain, slopes, paint, water removal | `catalog terrain`, recipe `terrain` and `regions`, or `terrain.setup`, `terrain.brush`, `terrain.grade`, `terrain.limit` and `terrain.survey`. Setup accepts `settings`, `clear` and `removeWater` indices. Flat uses `mode` start, average or fixed with a metre `fixed` value. Survey returns actual grade, height, habitat, local grass, cut and protected ground. |
| Features, flat pads and grass zones | `catalog features [kind]` and `feature.place`. Choose trees, shrubs, rocks, pond, lake, creek, camp, village, town or grass. Use `whole:false` and `x,z,radius` for a circle, including one on a hand-graded pad. Use `build:false` for empty sites, `links` for roads and `replant` for generated cover. `replace:true` regrows only untouched vegetation. For grass use density in `count`, including zero. Set `zone` to edit an existing circle or combine it with `eraseZone:true`. |
| Populate and remove batch | `catalog biomes [name]`, recipe `scatter`, `population.add` and `population.remove` by unchanged item index. Only unchanged generated members are removed. Both Populate and Features report target, actual count, moves and shortfalls where applicable. If some fit, explicitly set `allowPartial:true` on the action to keep a short batch. |
| Mission, weather, time, pack and fire | `catalog environment`, `catalog packs`, `catalog schema mission` and `map.pack`. Set `environment`, `theater`, objectives, markers and static guards through recipe or direct edits. A pack changes appearance and preserves placements. `battlefield.control` toggles the classic control objective independently of explicit groups. |
| Mission → Firefight tuning | Use `catalog firefight` for units, bounds and defaults. Use the top-level `firefight` object in a recipe or `edit mission.json --set firefight.ramp=6 -o tuned.json`. Empty Studio fields inherit the defaults. The same panel sets [wound thresholds, bleed time, treatment and penalties](../../ridgeline/GUNPLAY.md#authoring). For example, add `--set firefight.bleedSeconds=35` to allow 35 seconds for one serious wound. |
| Operations, templates, starts and enemies | `catalog operations`, `catalog schema operations`, `operation.add`, `operation.duplicate`, `operation.remove`, `operation.select` and `operation.post`. Use `edit` for exact zones, alternates, support stages, co-op and trigger fields. `operation.roll` resolves an index, seed and co-op flag without changing the saved selection. |
| Stages, goals and prerequisites | `operation.stage` and `operation.goal` accept `action` add, remove, earlier or later. Goals also support kind. Shared reorder helpers adjust stage arrivals and prerequisite positions. Use `edit` for timing, optional status, checkpoints and text. |
| AI & Forces | [Group guide](AI_FORCES.md), `catalog forces`, `inspect --forces` and recipe `forces.groups`. Use `force.add`, `force.duplicate`, `force.edit`, `force.delete` and `force.cap`. Change pins using portable coordinates in a group patch, or address one coordinate directly with `edit`. `force.generate`, `force.posts`, `force.allocate`, `force.shelter` and `force.probe` use Studio placement or hearing previews. `force.import`, `force.assign` and `force.mirror` convert existing sides, link a vehicle or copy balance. |
| Director, support and control | `catalog battlefield`, including `phases` from the live Director. Use `battlefield.enable`, `battlefield.control`, `battlefield.add`, `battlefield.preset`, `battlefield.load`, `battlefield.mirror` for legacy sides and `battlefield.disable`. Use the portable `battlefield` object to adjust points, bases, vehicles, barrages, events and goals. Disabling Battlefield removes its support routes. Explicit groups stay in place. |
| Effects library, triggers, placement and costs | `catalog library`, `catalog effects [id]`, `catalog triggers`, `catalog presets` and `effect.inspect`. Use recipe `effects` or `effect.add` with a portable cue. Use `mode:"attached"` with a scenery item index on the editable map, or reference a named prop in a recipe. The Inspector reports unavailable triggers, individual costs and total load. |
| Group, mute, duplicate, move, remove and save presets | `effect.edit` applies common `changes` to `indices` or a named `group`. Set `disabled:true` to mute. Set group or trigger to null to remove it. `effect.move` uses `by:[dx,dz]`. `effect.duplicate`, `effect.remove`, `effect.preset` and `effect.stamp` operate on the same records. Pass a built-in name or a saved preset object. Both preset exporters put the portable value in `results[N].preset`. |
| Cost review, personal warning and playtest | `map.cost` at an optional location and Basic or High quality, `validate` with an optional asset or geometry budget, `walk` for a controlled staged route, `combat` for normal AI and fire, and [browser QA](browser.md) for fixed cameras, live geometry and real inputs. |

## Examples of action files

Use the same inputs for preview and production. This sequence starts with a plain field and places two surveyed villages, a pond and a seeded tree batch.

```sh
printf '%s\n' '{"name":"Hill","size":224,"seed":30,"terrain":{"base":"flat"},"pack":"europe"}' > hill-recipe.json
node ghost-studio/level.mjs build hill-recipe.json -o hill.json
cat > landscape.json <<'JSON'
[
  {"op":"feature.place","kind":"pond","options":{"size":320,"waterRadius":11,"seed":45}},
  {"op":"feature.place","kind":"village","options":{"count":2,"seed":54,"build":true,"links":true}},
  {"op":"feature.place","kind":"trees","options":{"count":22,"seed":27}},
  {"op":"terrain.survey","path":[[0,0],[40,20]]},
  {"op":"map.cost","at":[0,0],"quality":"high"}
]
JSON
node ghost-studio/level.mjs apply hill.json --actions landscape.json --preview
node ghost-studio/level.mjs apply hill.json --actions landscape.json -o planted.json
node ghost-studio/level.mjs apply planted.json --actions '[{"op":"operation.add","template":"raid"},{"op":"operation.roll","coop":true}]' --preview
```

All authorable properties travel through the same validated editor and mission readers. Browser storage, selected tabs, camera pose, keyboard shortcuts, playback and local rendering settings are session controls. The CLI works with files, explicit coordinates, costs, diagnostics and named camera captures. No pointer replay, stored credentials or live page is required for authoring.

The parity audit added the shared library, terrain and planting previews, brush strokes, batch cleanup, linked operation and effect edits, support and preset operations, and live combat checks. See [automated comparisons](../test-authoring.mjs) and the [release-page test](../test-forces.py).
