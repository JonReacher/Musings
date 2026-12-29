# Sites and vegetation

A site is a named rectangular plan for buildings, props and local cover. A scatter is Studio's **Populate** pass over a circle or the full field. Each named entry has its own seed. Use `catalog sites ruins` or `catalog biomes forest` to inspect a single preset.

## An orchard, a damaged town and a checkpoint

```json
{
  "name":"Ridge Road", "pack":"europe", "seed":803, "size":512,
  "terrain":{"base":"rolling","relief":60},
  "regions":{"green":{"brush":"flat","at":[0,0],"radius":86}},
  "sites":{
    "town":{"type":"ruins","at":"green","width":116,"depth":88},
    "farm":{"type":"farm","at":[-142,0],"width":84},
    "post":{"type":"outpost","at":[142,0],"width":72}
  },
  "roads":{"main":["farm","town","post"]},
  "scatter":{
    "wood":{"biome":"forest","at":{"between":["farm","town"],"offset":[0,-66]},"radius":52,"density":14}
  }
}
```

The default rescue markers make this a terrain and placement example. Add enemies and operations for a combat mission. A site or circular region name resolves to its centre. A path region uses its first point. The actual street follows the named road. Draw one along the site's local X axis, or set `turn:1` for a north–south street.

## Site options

| Field | Behaviour |
| --- | --- |
| `type`, `at` | Required preset and location. Use a coordinate pair, named point or relative location. |
| `width`, `depth` | Each 24–2000 m. Width defaults to 96, depth to width. Measured along local X and Z before rotation. |
| `turn` | 0–3 quarter turns clockwise on the map. Default 0. North is negative Z. |
| `seed` | Integer 0–4294967295. Omit for a repeatable seed derived from the recipe seed and entry name. |
| `density` | 0.1–2, default 1. Multiplies the building and detail targets. Building target is area × density divided by the preset’s `plot` area, rounded with a minimum of one. |
| `layout` | `street` faces a central lane, `square` leaves a plaza between frontages, `compound` adds a perimeter with openings, `dispersed` varies position and orientation. |
| `buildings` | Optional list of building asset keys. First is the preferred landmark. Other entries fill remaining lots. A single key repeats, e.g. `["warehouse"]`. Use `["church","shop","terrace","terrace"]` to favour townhouses. |
| `damage` | 0–1 probability of damaging each intact European building. Increasing it also favours ruins and rubble. Fixed keys such as `shopHit` and `churchRuin` keep their condition. |
| `story` | `quiet`, `supply` (truck and crates), `evacuation` (abandoned car and barricade) or `battle` (wrecks, cover and fire sites). Fire follows the map's theater policy. |
| `slope` | Maximum ground slope under candidates in degrees, 0–60, default 15. Studio grades walk-in floors automatically. Verify the resulting approaches. |

## Presets

| Type | Features |
| --- | --- |
| `town`, `ruins` | Church, shops, terraces and streetlamps. Ruins defaults to 0.78 damage and battle. |
| `village`, `farm` | Rural chapel and barns, or poplar rows, hedgerows and cut hay. |
| `outpost`, `fort`, `forest` | Tents and sandbags, a fortified storehouse, or a woodland relay with log piles. |
| `alpine`, `pass`, `winter` | Chalets and rock, a guarded pass with a mast, or cottages and a church. Choose the snow pack for snow. |
| `industry` | Factories, warehouses, tanks, freight rows and a loading lane. |
| `desert`, `tropical` | Adobe market square or scattered houses, palms and groves. |
| `harbor` | Beached boats and mooring posts along local north. Use the coast pack near the north edge. Water is backdrop scenery. |

Environment, time, fog, fire policy and road surface are map-wide. Presets can be mixed within one pack. Sites reserve the existing roads, doorways, patrols, spawns and objective centres. When a site is too crowded to fit an essential feature, allocate it explicitly in `props` before filling the site. Use wider level ground or a smaller site on steep slopes. A flat region roughly 1.2 times the half-diagonal is a useful starting radius. Revalidate after changing terrain or moving mission markers.

## Scatter

Use `at` and `radius` (default 32 m, maximum half the map side) or `whole:true`. Select a `biome` from the catalog. By default the region chooses the biome, with pine as a fallback. Density runs from 0 to 100 objects per 1,000 m², default 18. A positive integer `count` overrides density. Set `spacing` to 1–20 m (default 4), `slope` to 0–60° (default 28), and `cover:false` to omit optional low brush. Use `keepGrades:true` to exclude manually graded cells. By default scatter can populate sculpted terrain. Road clearances and collision checks still apply.

Sites run in recipe order, then scatter fills remaining space. Saturation can leave fewer accepted placements than requested. Adjust spacing, density or the available area after reviewing the report. On a targeted edit, unchanged groups are obstacles just like hand-placed items. Regenerate affected neighbouring groups explicitly if a replacement needs their space.
