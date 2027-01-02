# Cover, concealment and fire

A trunk stops fire. A bush can hide movement while a shot already in flight passes through. Thin metal can hide a position while still allowing blind fire. A window can have a solid sill, a clear opening and a pane in the same frame.

## What changed

The original engine already traced the generated boxes, triangles, moving hulls and terrain, separately from walking footprints. It swept moving body parts and used remaining speed to compute small-arms damage. The gaps were a single sight line, a brush check at the target, an exception for Canal Village tin, shots starting under the eye, and mounted guns checking victims near the endpoint. The new channels reuse that geometry and the existing damage model.

- **Sight** uses `World.contrast(a,b,ya,yb,source,target)`. Heights are absolute. Solid occluders, terrain and smoke return zero. Glass and foliage multiply remaining contrast. Ellipsoids represent shrubs and crowns, with a rectangular core for hedges. Distance inside each volume matters. `World.concealed(unit)` checks local torso overlap for the concealment indicator. It cannot award ballistic protection.
- **Ballistic cover** uses `World.protected(a,b,ya,yb,source)`. Only a hard stop between the endpoints counts. The general-purpose trace still contacts weak surfaces for physical interactions. Cover selection tests the lane to a crouching soldier.
- **Acquisition** uses [targetConfidence](src/exposure.js) after range and field-of-view checks. In the open this takes one ray. A blocked commander can give a weaker head or shoulder glimpse. Apply the distance threshold to the reduced signal. Low contrast slows recognition and settling, lowers priority and coarsens the last reported position. Losing the signal interrupts aimed fire. A section can still suppress its last reported location.
- **Exposure** uses `assessExposure(world, shooter, target)` at discharge or on demand. The chest accounts for 24%, head 16%, shoulders 13% each, abdomen 18% and legs 16%. Samples follow stance, lean and lift. Each needs a clear bore path and an optical signal for aimed fire. The result includes `exposure`, complementary `cover`, `confidence` (weighted visible signal), `concealment` within the reachable area and a preferred `mark` or null. Confidence scales the accurate portion of the aim distribution. An actual hit still uses normal damage.
- **Flight** starts at the bore offset and checks the path to the muzzle (56 cm, or 29 cm for a sidearm). If obstructed, the round starts at the bore so its first sweep resolves the obstruction. The range keeps its calibrated firing line. [Ballistics](src/ballistics.js) sorts crossings before the nearest body or hard surface and applies remaining speed to damage and subsequent flight. Mounted machine guns resolve the first body and scale their fixed hit damage by retained speed. Tank splash remains separate.

## Material profiles

[Combat materials](src/combat-materials.js) are gameplay tuning values. The engine models successive surface crossings, without simulating fracture or measuring real material thickness. A speed factor of 0.80 retains 80% of the incoming speed. Foliage factors apply per metre. Other factors apply per crossing.

| Profile | Sight retained | Speed retained | Automatic examples |
| --- | ---: | ---: | --- |
| solid | 0 | 0 | masonry, concrete, substantial timber, trunks, rocks and unknown solids |
| glass | 0.72 | 0.90 | glass parts |
| sheet | 0 | 0.80 | Canal Village sheet metal |
| board | 0 | 0.65 | thin fence rails |
| canvas | 0 | 0.96 | tent fabric |
| sparse | 0.67 | 1 | tree crowns, reeds, banana plants |
| brush | 0.31 | 1 | bushes |
| dense | 0.13 | 1 | hedges |

The default follows individual parts. A decorative window backed by masonry still has masonry behind it. Terrain always stops rounds. Foliage bounds stay independent of optional render detail.

## Studio and Level CLI

Select an asset and choose **Combat** in the Inspector. **Automatic** removes the optional `combatMaterial` item field. Overrides apply to the object's shell, leaving separate furnishings, movement and appearance unchanged. Shrubs and hedges accept vegetation profiles. Solid props accept surface profiles. Existing maps need no migration. Hosts require a compatible guest for missions with overrides.

From the repository root with Node 24, this example changes a wall and bush in a separate copy of Alder Green.

```sh
node ghost-studio/level.mjs catalog assets wall
node ghost-studio/level.mjs apply ridgeline/missions/alder-green.json \
  --actions '[{"op":"asset.material","index":6,"material":"sheet"},{"op":"asset.material","index":252,"material":"dense"},{"op":"asset.inspect","index":6}]' \
  -o variant.json
```

Use `asset.inspect` for allowed profiles and their values. Supply `material` on `asset.place` or use `asset.material` with `auto` to reset an existing item. Indices refer to the current editable revision.

## Cost and regression checks

Foliage shares the static cell traversal and a visit stamp prevents duplicate attenuation across cells. Ballistic queries skip the foliage lists. The six-point test costs at most twelve traces and runs on a firing attempt. Routine scans retain the battle's spatial candidate index and staggered scheduling. Blocked infantry retry after a short delay.

```sh
node --test ridgeline/tests/cover.test.js ridgeline/tests/inferno-gunplay.test.js ghost-studio/test-combat-materials.mjs
node ridgeline/tests/territory-profile.mjs --seconds 120 --seed 7
```

The [seeded engagement test](tests/cover.test.js) tracks for 12 seconds before sampling 800 shots per position. With [progressive aim](GUNPLAY.md#firefight-tuning) at 20 m it recorded 446 hits in the open, 228 at 66% exposure and 3 at 16% exposure. Moving a wall beside or behind the target preserved the open result exactly. These rates depend on range, stance, equipment and the firing angle.
