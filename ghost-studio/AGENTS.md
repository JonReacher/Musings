# Create a Ghost Commander level

Work from the **repository root**. Use Level CLI with Node 24. Run `npm --prefix ridgeline ci` once if dependencies are absent. Use the Larkspur workflow below for new maps in every pack. A JSON recipe can specify exact sites, routes and operations. Keep the source, validated editable mission and selected captures together. Use a new output path for each revision.

## AI & Forces design direction

Before planning or implementing changes to AI force deployment, reinforcement behavior, related map authoring or headless feature parity, read [AI & Forces — shared design guide](docs/AI_FORCE_DEPLOYMENT.md). Reactive Garrison and Territorial Warfare must be composable on the same map and independent of objectives. New graphical authoring features require equivalent Level CLI support and shared validation. The owner intends to remake all maps later: prioritize reusable tools and compatibility over a wholesale legacy map retrofit. The guide describes target behavior, not features already implemented.

## New maps

Follow the [Larkspur reproduction guide](docs/LARKSPUR_PASS_REPRODUCTION.md#author-a-variation) and [working generator](examples/larkspur-pass/generate.mjs). Reuse the method across biomes. Choose the terrain and density for the mission. Existing maps, including Canal Village, inherit the shared art and renderer without rebuilding their layouts.

1. Start a fresh editable map. Record the map and terrain seeds, reserve both starts and objectives, apply the pack with High detail and survey gentle ground (≤ 12°). Keep the pack's identity. For the reference valley use 320 m, relief 87%, grass 115%, day, exposure 100% and 240 m visibility.
2. Use Studio **Features** or [the shared Node helpers](headless/landscape.mjs). Place water and major sites on surveyed ground before planting. Record each search area and seed. Inspect actual placements, entrances and any shortfalls.
3. Finish streets, approaches, objectives and patrols. Grade steep sections only. Set local grass zones, then plant trees, shrubs and rocks as separate seeded passes. Keep the editable export with its `studioScatter` tags and the generator or recipe.
4. Validate and walk the mission with Level CLI. Check spawn, streets, water and long sightlines in Chromium at fixed cameras with Enhanced WebGL2 and High assets. Compare draw counts and triangles at the same settings. Use **P → Save stats** on target hardware for FPS.

## Level CLI

```sh
ghost_level() { node ghost-studio/level.mjs "$@"; }
ghost_level help
ghost_level catalog sites
ghost_level catalog schema operations
ghost_level catalog assets warehouse
ghost_level catalog packs europe
ghost_level catalog biomes forest
ghost_level catalog terrain
ghost_level catalog operations
```

Save a recipe as `road.json`. This is a complete example.

```json
{
  "name":"Old Road","pack":"europe","seed":83,"size":224,
  "terrain":{"base":"rolling","relief":65},
  "regions":{"green":{"brush":"flat","at":[0,0],"radius":70}},
  "roads":{"main":[[0,100],"green",[0,-98]]},
  "sites":{"town":{"type":"ruins","at":"green","width":94,"depth":74,"turn":1}},
  "scatter":{"west":{"biome":"forest","at":[-70,16],"radius":35,"density":14}},
  "environment":{"time":"dusk","visibility":300},
  "mission":{"alpha":[-2,77],"bravo":[3,77],"prisoner":"green","extract":[0,-80],"enemies":[[0,-23],[2,18]]},
  "operations":[{"template":"raid","time":"map","mist":-1,"name":"Recover the ledger"}],
  "budget":{"assets":800,"coop":true}
}
```

```sh
ghost_level build road.json -o old.json
ghost_level update old.json --set sites.town.damage=0.6 --set operations.0.level=veteran -o revised.json
ghost_level validate revised.json --limit 5
ghost_level walk revised.json --coop
ghost_level export revised.json -o final.json
```

- JSON results include costs and issue locations. Builds, updates and edits validate automatically. Errors exit nonzero. Use `--draft` to retain a failing candidate. `ghost_level repair draft.json --item 0 --radius 4 -o moved.json` proposes one blocked classic marker move. Review the change. Fix the recipe for repeatable builds.
- Positions are [x,z] metres from centre, north −Z. Refer to a site, region or landmark by name, `{"from":"town","offset":[24,0]}` or `{"between":["a","b"]}`. Use a graded pad for steep streets. Roads share a single theater surface. Dusk uses reduced daylight exposure.
- Sites include town, ruins, village, farm, outpost, fort, forest, alpine, pass, industry, desert, winter, tropical and harbor. Use `ghost_level catalog sites fort` for parameters. Use `ghost_level catalog budget` for enforceable limits. Keep `coop:true` for shared missions. Reduce density or split a hot area if needed.
- For a three-stage co-op example read [crossroads.json](examples/production/recipes/crossroads.json). Also see [mountain roads](examples/production/recipes/summit.json) and [sabotage](examples/production/recipes/freight.json). Copy and change a recipe with `--set path=value` or `--patch file.json`. Use `--patch '{"sites":{"town":null}}'` to delete a named entry. Array indices start at 0. Commander scenario 0 is classic.
- `ghost_level batch a.json b.json -o output` builds together. Add `--seeds 3,4` for new worlds or `--rolls 3,4` to reuse scenery for different deployments.
- `ghost_level inspect old.json --recipe-only` retrieves source. `update` accepts `--recipe new.json` or `--regen sites.town`. It refuses conflicting manual edits. Keep the Studio export, then target a different group or use `ghost_level edit old.json --set items.0.x=-4 -o manual.json`. Use `adopt input.json -o tracked.json` before adding procedural groups to a hand-built file. Keep author metadata unless making an explicit `export --runtime` copy.

Use `ghost_level verify revised.json` when the recipe must reproduce the whole file independently. Targeted edits keep unaffected placements. Fresh generation on changed ground can make different placement decisions. Keep the editable mission if they differ.

## Check in Chromium before delivery

```sh
npm --prefix ridgeline run build:qa
python3 ghost-studio/headless/browser.py final.json --coop --interact --out shots --views aerial,spawn,objective-1,street,map
```

For a two-profile transfer, deployment and input check, run `node ridgeline/tests/check-mission-coop.mjs final.json`. It uses an ordered in-memory channel. Reuse the QA build until game code changes. Omit capture options for smoke only. Add `--time both` or `--camera lane,0,2,35,0,1,0`. Inspect the PNGs. Static checks, controlled walks with threats disabled and short browser tests do not prove combat balance or network play.

**Only when requested**, run `ghost_level integrate final.json --id old-road`. Commit the new `ridgeline/missions/` JSON and rebuilt Commander HTML. Example levels stay out of the roster.

Read just the relevant reference for [recipe fields and errors](docs/production.md), [sites](docs/sites.md), [validation](docs/validation.md), [browser setup](docs/browser.md) or [code maintenance](docs/DEVELOPMENT_HANDOFF.md).
