# Reproducing Larkspur Pass in Ghost Studio

**Full forest valley · 320 m · 843 scenery assets · Enhanced · WebGL 2 · High artwork**

This is the recipe for the version that averaged **55.62 FPS at a fixed 1920 × 1080** in the follow-up laptop playtest. It keeps the original trees, grass, water, shadows, settlements and nine guards. Use the full mission for comparisons. The Light edition is a separate design option.

[Open the full valley in Studio](https://jonragland.com/ghost-studio/?mission=larkspur-pass&profile=enhanced&assets=high) · [Illustrated field guide](../guide/index.html) · [Full mission](../examples/larkspur-pass/larkspur-pass.json) · [Generator](../examples/larkspur-pass/generate.mjs) · [Matching Commander](../../ridgeline/index.html?profile=enhanced&assets=high)

![The south shore of Larkspur Pass, with the village beyond the water and forest on the valley walls](../examples/larkspur-pass/lake.jpg)

### Using the live release

**Open the valley.** The direct Studio link opens the full map in 3D the first time. It keeps a separate draft under `ridgeline.editorDraft.larkspur-pass`. The ordinary Studio draft and Karska Basin XL have separate keys. Opening the same link again restores your edits. For a fresh reference, export your changes first, then choose **Open → Larkspur Pass** or import [the full JSON](../examples/larkspur-pass/larkspur-pass.json). The editor links to the [field guide](../guide/index.html) from Help and from the Larkspur row in Open.

**Take it into Commander.** Save a named copy in Studio. Open or reload [Commander](https://jonragland.com/ridgeline/?profile=enhanced&assets=high) on the same origin, in the same browser profile. Select the saved mission in solo play or host it in co-op. On another device, import the JSON through **Mission editor → Import → Save**. Use current builds on both ends. The host transfers the full mission in 12 chunks and checks terrain, water and squad command compatibility.

**Use the current controls.** Solo keeps a leader and two pairs. Co-op gives Alpha and Bravo three people each, a leader and two individually selectable soldiers. Both squads start on **Hold fire**. Use **Q** for the four orders and **Tab** to plan up to six waypoints. Select one soldier in co-op, add a waypoint and start **Move route**. The other soldier should keep their orders. See the [squad controls](../../ridgeline/README.md#controls) and [controller guide](../../ridgeline/XBOX_COMMANDS.md). For the current automated rescue under fire, set **Squad skill range** to **100 m** under **Squad orders**, then issue **Weapons free**. This is a walkthrough setting. The game still defaults to 100 feet (30.48 m).

**Match the landscape.** Leave fog on the map setting. At 240 m, Larkspur uses the playtested uniform distance haze, including in the Studio preview. All terrain types now use this default and skip animated mist sampling. An explicit weather override or an Inferno scene can still use moving mist. Neither changes the saved heights, water or ecology. The full and Light mission files have the same bytes as the playtested versions.

**Choose the right comparison.** The 55.62 FPS laptop result, standalone HTML digests and 29-page PDF describe the optimized reference at `3577d51`. The live release adds newer controls, co-op and a different roster. Use the Git instructions below for the historical application bytes. Use the current branch for live play and integration checks. This build bakes the muted daylight colors into shared assets. The ten archived views show the earlier artwork. The verifier checks the baked images, original poses and exact submission counts. First Light now skips hidden triangles at the overlook. All Larkspur counts stay the same. A new laptop run is needed to measure FPS on the integrated release.

**Verify the integrated build.** In a current checkout with Node 24 and Chromium, run the following from the repository root. Use a clean worktree because the build replaces both release pages. The [live verification script](larkspur-pass/verify-live.mjs) checks the two missions, all 14 studies, the ten WebGL views on each draw path, every moving submission and six lossless ground captures. It prints the temporary capture directory before starting. Keep the entire directory to investigate a difference.

```sh
npm --prefix ridgeline ci
npm --prefix ridgeline run build
npm --prefix ridgeline run build:qa
export CHROMIUM=/usr/bin/chromium
node ghost-studio/docs/larkspur-pass/verify-live.mjs
```

Use Chromium 156.0.8078.79 with SwiftShader for the pinned hashes. Check the browser version and graphics backend before interpreting a different hash as a terrain change. To recheck existing files without rendering again, pass `--compare` followed by the capture directory. For the browser workflow, install [Python Playwright](browser.md) and run `python3 ghost-studio/test-larkspur-link.py`. For a two-profile handoff run `node ridgeline/tests/check-mission-coop.mjs ghost-studio/examples/larkspur-pass/larkspur-pass.json`.

| Goal | Start here | Evidence of success |
| --- | --- | --- |
| Play or edit the same world | [Open the reference](#open-the-reference) | Two roads, three bodies of water, 856 item records |
| Recover the exact files | [Rebuild from source](#rebuild-from-source) | Identical mission bytes and release checksums |
| Recreate the layout or design a new valley | [Follow the recipe](#follow-the-recipe), [Author a variation](#author-a-variation) and [Repeat the terrain studies](#repeat-the-terrain-studies) | Known sites, clear entrances, traversable rescue route |
| Preserve the look and speed in a port | [How the landscape works](#how-the-landscape-works) and [How the renderer saves work](#how-the-renderer-saves-work) | Matching camera poses and images, lower submission cost |
| Check a change | [Verify the mission](#verify-the-mission), [Compare the renderers](#compare-the-renderers) and [Repeat the laptop trial](#repeat-the-laptop-trial) | Passing tests, matched scenes and frame intervals from a real device |
| Diagnose a mismatch | [Troubleshooting](#troubleshooting) | Isolate the first stage that differs |

**What can be reproduced exactly?** The saved map, its procedural reconstruction and both standalone pages have byte-level references below. A seed alone cannot recover this map. The generator also supplies starting markers, placement seeds, feature order, roads, grading and vegetation passes. Frame times depend on the machine and the view. The two laptop runs are observations, while the controlled comparison repeats camera and actor positions.

## Open the reference

1. Keep `ghost-studio/` and `ridgeline/` side by side. The built pages contain the assets and run locally without an account or build tools. Open [Studio](../index.html?profile=enhanced&assets=high) from the extracted files. For a local web address, run the following from the folder containing both directories, then open [the full-quality trial](http://127.0.0.1:8000/ghost-studio/?profile=enhanced&assets=high).

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

2. Save any current draft elsewhere. Choose **Open → Larkspur Pass**, or import [larkspur-pass.json](../examples/larkspur-pass/larkspur-pass.json) explicitly. A personal copy can have the same name. Press **2** for the map or **3** for the 3D view. Export a separate JSON file before changing browser, origin or workstation. A saved browser draft will not travel with a link.
3. Choose **Playtest** in Studio and **Playtest** again in the briefing. Follow the lakeside dirt road north through the village. Bring a squadmate to the scout in the east tent, press **E**, then escort the scout north to extraction. **Tab** shows the map. For a frame-time report, pause during live play and use **P → Save stats** before finishing.
4. For standalone play, import the same full JSON into the [matching Commander's editor](../../ridgeline/index.html?profile=enhanced&assets=high). Larkspur is a Studio example. There is no need to add it to the Commander campaign roster.

### Three independent quality settings

| Control | Reference | Why it matters |
| --- | --- | --- |
| Mission pack | `theater.region = forest`, `detail = high`, `roads = trail` | Determines habitat, site art and ground treatment. Saved with the map. |
| Runtime trial | `?profile=enhanced` | Requests Enhanced, GPU rendering, adaptive resolution off and an FPS counter. Confirm the actual API in the report. |
| Runtime artwork | `&assets=high` | Requests High geometry and artwork independently of the preset. |

The trial overrides in [main.js](../../ridgeline/src/main.js) preserve saved graphics preferences. Use the full query string on every launch. Both laptop reports call the preset **Enhanced**. For the follow-up result, match a 1536 × 864 CSS viewport at device pixel ratio 1.25 and check that **every** submitted frame used 1920 × 1080 WebGL 2.

## Rebuild from source

Use a clean, disposable directory. The release build writes both tracked HTML files and `npm ci` replaces the dependency directory. Keep edits and playtest reports outside it. Commands below use Bash on Linux. Keep the same shell and working directory so `OUT` and `OLD` survive between blocks.

**One-command check for the companion archive.** From the extracted folder, run `bash verify.sh` with Node and npm installed. It verifies the manifest, builds in a temporary copy, compares both missions and both release pages, rebuilds both QA fixtures and runs the focused Node tests. Use `bash verify.sh --render` for the additional browser, image and profile checks. That option also needs Chromium, Python Playwright and Pillow. The script prints the result directory. The procedures below give the equivalent steps for a manual rebuild.

| Revision | What it contains |
| --- | --- |
| `0b646d5849fd9f23f37981e418777a371f4ae6f3` | Original terrain release with this same full mission. Use for the slower reference renderer. |
| `3577d5159a17c399b43365327de55b61fe79451d` | Full-quality optimized Studio and Commander. This is the game source to recover. |

The guide was added after these revisions. Keep a copy open while working in the pinned revision. A branch name may move or lack these commits entirely. If the two objects are unavailable, use the companion rebuild archive.

### Select one source

**Git checkout.** From the repository root, create a detached working tree. The original directory stays untouched.

```sh
set -euo pipefail
OUT="$(mktemp -d)"
OLD=0b646d5849fd9f23f37981e418777a371f4ae6f3
NEW=3577d5159a17c399b43365327de55b61fe79451d
git worktree add --detach "$OUT/current" "$NEW"
cd "$OUT/current"
printf 'Checks and copies in %s\n' "$OUT"
```

**Companion archive.** Extract the archive first. From its root, verify all packaged files before rebuilding. Keep the untouched ZIP as the master copy. It contains the same game files, this guide, a snapshot of the old renderer source and the locked Linux x64 npm packages.

```sh
set -euo pipefail
OUT="$(mktemp -d)"
sha256sum --quiet -c SHA256SUMS
printf 'Checks and copies in %s\n' "$OUT"
```

### Install and build

The recorded toolchain was Linux x64, Node **24.22.3**, npm **11.19.1**, Python **3.12.14** and Chromium **156.0.8078.79**. Use Node 24 with `import.meta.main` support. The lockfile pins Three **0.180.0**, esbuild **0.25.12**, AssemblyScript **0.28.21** and JS Playwright **1.62.1**. The optional Python browser suite used Python Playwright **1.62.0**. Node and npm suffice for rebuilding the pages. Chromium and the browser drivers are required for browser checks.

```sh
node --version
npm --version
if [[ -d offline-npm && "$(uname -sm)" == "Linux x86_64" ]]; then
  export npm_config_cache="$OUT/npm-cache" npm_config_offline=true
  cp -R offline-npm "$npm_config_cache"
fi
npm --prefix ridgeline ci --no-audit --no-fund
npm --prefix ridgeline run build
npm --prefix ridgeline run build:qa
```

In a Git checkout or on another platform, allow access to the npm registry or provide a populated cache. Use the locked dependency tree. The regular build produces both standalone pages. The QA build produces `ridgeline/tests/fixture.html` for browser instrumentation. Keep that fixture private and out of releases.

### Regenerate and compare

```sh
EX=ghost-studio/examples/larkspur-pass
node "$EX/generate.mjs" > "$OUT/full.json"
node "$EX/generate.mjs" --light > "$OUT/light.json"
cmp "$OUT/full.json" "$EX/larkspur-pass.json"
cmp "$OUT/light.json" "$EX/larkspur-pass-light.json"
node ghost-studio/level.mjs validate "$OUT/full.json" --limit 5
node ghost-studio/level.mjs validate "$OUT/light.json" --limit 5
```

Both `cmp` calls should be silent. The generator writes compact `editorJSON` directly to stdout. Whitespace, line endings, a final newline or a reordered object can break byte identity. Run this independent check in the pinned reference worktree. The current generator shares its placement and grading helpers with new builds and still produces both original mission files byte for byte. It catches a coordinated change to both the generator and its example.

```sh
sha256sum -c - <<'SUMS'
2032ee3134a8903599d1ccd048e8fc077f33bb88012b09becff300734845fc9b  ghost-studio/examples/larkspur-pass/generate.mjs
372ed6ff9c21cf9d9bd6aa9e38392c74a1933b3e91a32edf7e470b10f342739d  ghost-studio/examples/larkspur-pass/larkspur-pass.json
6ced3fa688bd7f447a563c530745a3cc66440becc7fcfd235ed188c9447b00a4  ghost-studio/examples/larkspur-pass/larkspur-pass-light.json
7aed8c06c8f5c2bff44da46d3bd4b916e2db4c24ddc60c6cd433b79e184db0ed  ridgeline/package-lock.json
caa5de80a47c4738c0b5e4dda8a3aabfc91950691a2c2abad738969049f64d85  ghost-studio/index.html
ea80aabb9d4210e8be8b7617f4f7d01838a56878b4ac1b178aecbe26882a9c36  ridgeline/index.html
045a495d6994e12abc9f3fd5f5afa81f64b6bc2096e0700bc762d5938e0629cb  ridgeline/tests/fixture.html
SUMS
```

All seven lines should report `OK`. This map uses the executable [generate.mjs](../examples/larkspur-pass/generate.mjs) and the editor's actual Features API. The general Level CLI validates the result. Its recipe commands `update` and `verify` apply to other levels with embedded CLI recipes.

## Follow the recipe

Distances and heights are in metres. Coordinates are `(x, z)`, with east toward positive x and north toward negative z. The centre is `(0, 0)`. Both axes span −160 to +160. Ground vertices sit at 2 m intervals, giving **161 × 161 vertices**. Array indices below start at zero. The editor labels grass circles from one.

![Plan of Larkspur Pass with six resolved sites, two roads, tree and building centres, grass circles and two-metre contours](larkspur-pass-plan.svg)

### 1. Set the initial state

Wrap `emptyMap()` and the overrides below in `editableMap`. Keep the initial item order. Both seed fields matter because the map and landform can be edited separately.

```json
{
  "version": 4, "name": "Larkspur Pass", "seed": 443,
  "landform": {
    "base": "valley", "size": 320, "seed": 443,
    "relief": 87, "grassDensity": 115
  },
  "theater": {
    "region": "forest", "detail": "high", "roads": "trail",
    "fire": "night", "skyline": false, "ambience": true
  },
  "environment": {
    "time": "day", "fixtures": true, "visibility": 240,
    "sky": "alpine", "backdrop": "pines", "exposure": 100
  }
}
```

This block describes settings only. In the starting `items` array call `item` for Alpha `(-14, 109)`, Bravo `(-7, 109)`, prisoner `(140, -100)` and extraction `(7, -146)`, in that order. These temporary reservations affect which footprints can fit. Using the final rescue coordinates here can change the first successful survey and everything downstream.

### 2. Survey the water and settlements

For each row call `previewFeatures(map, {...featureSettings(map, kind), ...overrides})` from [features.js](../src/features.js). Set `whole:false` and `count:1`. Leave `build`, `replant` and `links` true. The search circle and actual water radius are separate inputs. Use fixed `waterRadius` for the three water passes. Leave it unset for buildings. Feed each returned `result.map` to the **next** row. Stop on `result.error` or `result.found !== settings.count`, even if some placements look good.

| Pass | Placement seed | Search centre | Search radius | Fixed water radius | Resolved centre | Water level or pad height | Shape or layout seed |
| --- | ---: | --- | ---: | ---: | --- | ---: | ---: |
| 1 · Lake | 632 | (−9, 48) | 27 | 21 | (−12, 50) | 2.20 | 2805299472 |
| 2 · Camp | 858 | (0, −105) | 29 | — | (0, −106) | 3.78 | 456270557 |
| 3 · Village | 358 | (−5, −26) | 42 | — | (0, −32) | 4.69 | 1899657392 |
| 4 · Creek | 403 | (130, −27) | 35 | 17 | (130, −26) | 5.33 | 3400549242 |
| 5 · Pond | 671 | (−102, −42) | 92 | 9 | (−134, −52) | 16.56 | 398508133 |
| 6 · Town | 521 | (119, 84) | 57 | — | (120, 82) | 8.43 | 4027903097 |

Use the left-hand seed for the placement control. The right-hand seed is an **output** after search and ranking. The creek's UI may show a length. The API value above is its radius. Keep the items returned by the camp pass for the scout placement.

| Site | Local width × depth | Quarter-turns | Edge blend | Items added | Cumulative edited vertices |
| --- | --- | ---: | ---: | ---: | ---: |
| Tent compound | 32 × 28 | 1 | 8 | 10 | 571 |
| Compact village | 44 × 38 | 1 | 12 | 11 | 1,702 |
| Hill town | 78 × 54 | 3 | 12 | 27 | 3,843 |

The layouts come from [site-recipes.js](../src/site-recipes.js). The camp uses an outpost compound with tent candidates. The other two insert streets. The village falls back to the compact layout. For this terrain [street linking](../src/site-links.js) adds no cross-valley connector. Keep the two roads independent. No vegetation has been generated yet, so these placements move no cover.

### 3. Complete the two roads

Extend each two-node street at both ends. The lists below are the final ordered points. Keep the existing street once in each list. Reversal changes the route traversal in the regression test.

**Main road, 22 nodes.** The original village street occupies indices 7 and 8.

```text
[(3,-160), (5,-145), (2,-133), (0,-122), (0,-91), (-2,-80),
 (-2,-68), (0,-54), (0,-10), (2,0), (6,12), (10,23), (13,38),
 (16,54), (15,66), (10,76), (2,86), (-6,93), (-9,104), (-4,125),
 (0,145), (0,160)]
```

**High road, 10 nodes.** The original town street occupies indices 5 and 6.

```text
[(158,-42), (150,-13), (143,6), (127,22), (120,34),
 (120,43), (120,121), (120,132), (126,144), (131,160)]
```

### 4. Place the rescue and opposition

Move the initial four records in place. Then append the six guards and three patrols in the listed order. Wrap the result in `editableMap` again so subsequent grading and planting see the new world.

| Role | Coordinates |
| --- | --- |
| Alpha and Bravo | (3, 65) and (11, 74) |
| Scout | `camp[0]`, the east tent at (9.51, −105) |
| Extraction | (6, −142) |
| Guards, rotation 0 | (−6, −16), (7, −36), (0, −54), (3, −84), (−4, −109), (7, −124) |
| Patrols, start → destination | (2, −9) → (0, −44), (1, −113) → (0, −90), (121, 63) → (120, 96) |

### 5. Ease only the steep road sections

Use [terrain.js](../src/terrain.js) to grade the main road nodes with `8 < z < 110`, capping samples at **5.35 m**. Apply and refresh the map. Grade the high road nodes with `z > 116` using the default **70 m** cap. Do not flatten the entire road.

For each selected line, sample `y[i] = min(cap, terrain.height(x[i], z[i]))` before changing any point. Keep both endpoints. Smooth each interior point once with `0.25 × y[i−1] + 0.5 × y[i] + 0.25 × y[i+1]` using the original samples. The brush follows this interpolated centreline.

```js
const profile = roadProfile(map, line, heights)
const brush = sculptBrush(map, 'f', 9, line[0], 1, profile, .73)
for (const p of line.slice(1)) brush.stroke(p)
brush.apply(map)
map = editableMap(map)
```

After the second grade, `landform.edits` holds **181 runs covering 4,492 vertices**. Each run starts with a flattened vertex index followed by absolute heights in centimetres. Count heights with `sum(run.length − 1)`. Omitting this layer loses the settlement pads and the roadwork even if the seed matches.

### 6. Set grass, then plant three independent batches

| Pass | Scope | Seed | Value | Result |
| --- | --- | ---: | ---: | --- |
| Grass 1 | Circle (0, −106), radius 14 | — | 0% | Bare tent yard |
| Grass 2 | Circle (−22, 72), radius 20 | — | 150% | Deep meadow on the lakeshore |
| Trees | Whole map | 974 | 422 | 285 firs, 62 oaks, 75 poplars |
| Shrubs | Whole map | 482 | 290 | 290 bushes |
| Rocks | Whole map | 150 | 83 | 83 rocks |

Pass grass density through `count`. A successful bare circle has `found === 0` and still returns a changed map. Retain the global 115%. Later circles take precedence and blend through their outer fifth. Save the full map with `editorJSON` and keep the `studioScatter` tags. Those tags preserve the ability to remove or regenerate each unchanged batch.

**Reconcile the counts.** The three site passes contribute 48 props including four poplars. The planting passes add 795. That gives **843 scenery assets**, including **426 trees**. Add four mission markers, six guards and three patrols to reach **856 item records**. Grass and water add no item records. The 640-asset reminder is a personal authoring budget. The full mission remains valid.

![Close grass, surface variation and the forest at the lakeside meadow](../examples/larkspur-pass/meadow.jpg)

### Optional Light edition

Start from the completed full version, after rocks. Replace generated shrubs across the whole map with 70 using seed **443**. Change global grass to **75%**, and edit the existing second circle (`zone:1`) to **100%**. The camp stays bare. Name the copy `Larkspur Pass - Light`. This removes 220 items while preserving the trees, rocks, manual grades, patrols, roads and water. Generating fewer shrubs before the rock pass can change where the rocks fit. The recorded 55.62 FPS run used the full file.

## Author a variation

Use this workflow for new maps in every pack. Adapt the site plan and planting density to the biome. The baked palette and shared renderer apply to existing maps, including Canal Village, without moving their roads or objects. For the recorded coordinates, start with the exported mission or run the generator. Dragging an approximate search circle changes the candidates.

1. Choose **New → Terrain → Mountain valley**. Enter size 320 m, seed 443 and relief 87%. Turn on **Highlight slopes ≤ 12°** to see promising benches, then **Generate**. The small preview estimates the base terrain before water, pads or buildings. Choose **Packs → Temperate forest → Apply** and confirm High detail and trail roads.
2. Place water and major sites before planting. In **Features**, choose the feature type and **Quantity**, then **Whole map** or **Circle**. Drag the search region or enter its numbers. Use a placement seed to change the layout while holding the landform constant. Choose **Auto fit** to permit smaller water features, or hold a size. The reference creek's radius 17 appears as **≈ 34 m**. The transition to a bank can extend beyond the search circle.
3. Use **Next** and **Frame** to inspect proposals. Press **F** to frame the search area. Compare **Show original** and **Show preview** at the same camera position. Inspect any shortfall or moved plants. **Apply** commits one undo step, **Cancel** discards the proposal and **Ctrl+Z** reverses an applied pass. If the count falls short, enlarge the search, choose a gentler site or lower the target.
4. For a camp, village or town, clear **Include buildings** to reserve only a level site. **Connect nearby roads** attempts a safe link when available. Complete the roads, patrols and approaches before planting. Keep **Move generated cover** on if a later site may transplant untouched Features plants. Clear it to reserve every existing placement.
5. In **Trees** or **Shrubs**, inspect **Habitat**. In **Grass**, use **Growth map**. The coarse overlay estimates suitability. The final pass checks exact footprints and routes. Inspect the result from eye level in **3D** and check **Performance** at the same position before and after a change.

### Paint a buildable clearing

Use **Paint → Flat**. Pick **Camp · 24 m** for a 12 m radius with an 8 m shoulder, or **Village · 60 m** for a 30 m radius with a 14 m shoulder. The labels give diameters. For a town start with a radius of at least 40 m. These hand-painted presets are distinct from the rectangular pads chosen automatically in the recipe.

- **First point** samples the ground under the initial click. **Local average** balances cut and fill. **Fixed height** lets multiple strokes meet at one height, −50 to 70 m in 0.01 m steps.
- Click for a disk or drag a continuous plateau. One target height applies to the whole stroke. The level area extends one grid diagonal (about 2.83 m) beyond the requested radius so the supporting triangles stay flat. The dashed shoulder blends into the hillside. Choose 4, 8, 14, 22 or 32 m. A wider blend usually eases a sharp entrance.
- Select **Preview camp here**, **Preview village here** or **Preview town here**. Verify that the building entries meet the ground, that the road joins smoothly and that the squad can cross both edges. A pad can be level and still have an obstructed doorway.
- For a bare yard use **Features → Grass → Circle → Bare**. **Native** restores the biome's 100% and **Lush** reaches 150%. Change or remove existing circles by number. Grading and grass density are independent.

![Studio preview of a proposed camp on the graded terrain](../examples/larkspur-pass/studio.jpg)

### Change the biome without losing authored objects

Apply another **Packs** region. Grass updates immediately. Use **Features → Trees → Replace generated trees** for existing stands, then do the shrub and rock passes separately. Each preview starts in additive mode. Replacement uses the original batch and the object's centre in the selected area. A cactus can belong to different passes. Matching by species would remove the wrong objects. Moved, resized, annotated, attached and hand-placed props stay protected. To clear a generated layer, press **V**, select an untouched member and choose **Remove batch**. Keep an editable export before doing either.

## How the landscape works

### Height, pads and water share one surface

[Terrain noise](../../ridgeline/src/terrain-noise.js) uses seeded gradient noise in world metres. Crop or extend the field around its origin without stretching the wavelengths. The valley warps x and z using 121, 76 and 31 m components **before** folding the ridge field. A 66 m spine, 27 m spurs and 10 and 5 m detail shape the flanks. The floor follows two bends at 118 and 45 m. The outer 169 m tributary field opens the secondary valley. Preserve these sampling functions and their seed offsets when porting.

[Landform](../../ridgeline/src/landform.js) and [foundations](../../ridgeline/src/foundations.js) apply the layers in this order.

1. Sample the base and painted landforms. Apply relief and clamp elevations.
2. Carve the saved water beds. Overlay the saved manual centimetre heights. A later grade can fill part of a basin.
3. Apply building foundations last. Removing a building should expose the underlying grade. Use the same triangle split for walking, collision, projectiles, sight, navigation, the map and the 3D surface. A different diagonal can leave a shoreline or entrance floating.

[Water](../../ridgeline/src/water.js) stores kind, centre, radius, absolute level and shape seed. A creek follows a winding course at one level. Nominal maximum depth is 0.44 m for a creek and 0.62 m for a pond or lake. A raised lip blends back into unchanged terrain. Clip each ground triangle against both the water plane and the basin. Units follow the shallow bed. Grass and water provide no physical cover.

Each radius is 7–48 m. Reserve `ceil(max(1.14r, 0.86r + 6)) + 9` metres from the centre for the banks. Reserve this reach inside the map and separate the basins by at least the sum of their reaches. A map supports 64 basins and 128 grass circles. To free a painted-over basin's reserved ground, uncheck it under **Terrain → Water features** and choose **Generate**. Reinspect every shore after a seed or relief change because saved water levels and manual grades remain absolute.

### Why the same input lands in the same place

The [Features search](../src/features.js) seeds `rng` with `placementSeed ^ 0xf367ac9b`. Keep candidate order, draw order, rejection tests and rounding unchanged. The editor can yield for cancellation between candidates without consuming extra random values.

- **Sites.** Test existing level runs for reusable pads first. All supporting vertices must agree within 0.006 m. Try `420 + 120 × target` samples per pass, snapping centres to the 2 m grid. Full layouts precede compact ones. Fixed water sizes get one pass. Automatic sizes can try 100%, 80% and 60% subject to the minimum radius.
- **Survey.** Sample 5 × 5 points over the actual footprint, following the course for a creek. For sites, start with height standard deviation plus 0.17 times relief across the sample. For water add `0.08 × mean − 0.61 × (rim mean − centre height)`. This favours low basins with a higher rim. Use mean height for a pad and mean minus 0.38 m for water, limited to −49 through 69 m for water. Round to centimetres.
- **Selection.** Reject steep or conflicting candidates before ranking. Add a seeded jitter of up to 0.68, 0.57 per displaced item, 2.5 per fallback pass and 0.075 per metre from the requested circle centre. Pick lower scores first. Reserve clearance for prior sites, doors, roads, order lines, markers, patrols and water. A transplant failure leaves the old map intact.
- **Planting.** [Population](../src/population.js) protects approaches, roads, prior grades and props. After the first success, 73% of proposals cluster near an accepted item, 5–19 m away for trees or 2–9 m for other passes. Check habitat before species, orientation, size and fit. Cap attempts at `min(120000, 160 × count + 200)`. Tree, shrub and rock slope limits are 33°, 37° and 48°. In forest the minimum centre spacings are 3.4, 1.8 and 2.6 m respectively. Canopies can require additional clearance.

### Biome rules

[Ecology](../../ridgeline/src/ecology.js) is shared by vegetation placement, the habitat preview and grass. Read weights as relative probabilities before rejection. The grade parameter is rise divided by run. The timberline controls a gradual fade. These are independent of the final hard placement limits.

| Region key | Inland tree weights | Tree spacing, m | Grade | Timberline, m | Fertility |
| --- | --- | ---: | ---: | ---: | ---: |
| `forest` | fir 6, oak 3, poplar 1 | 3.4 | 0.85 | 47 | 1.00 |
| `classic` | fir 8, oak 2 | 3.9 | 0.78 | 44 | 0.78 |
| `europe` | poplar 6, oak 4 | 5.6 | 0.55 | 36 | 0.55 |
| `country` | oak 6, poplar 4 | 5.3 | 0.61 | 37 | 0.92 |
| `alpine` | fir | 4.3 | 0.88 | 28 | 0.70 |
| `snow` | fir | 5.9 | 0.68 | 23 | 0.35 |
| `desert` | cactus | 7.2 | 0.53 | 40 | 0.24 |
| `industry` | poplar 7, oak 3 | 6.4 | 0.48 | 34 | 0.37 |
| `tropical` | palm | 3.1 | 0.82 | 49 | 1.00 |
| `coast` | palm | 5.4 | 0.60 | 29 | 0.50 |

Moisture combines 28, 8 and 2.6 m noise with weights 0.48, 0.29 and 0.17 around a base of 0.5. Add 0.47 within the 5 m bank zone and subtract 0.26 times grade. Reject wet locations within the 0.6 m water margin. Slope, altitude and fertility shape the remaining chances of a grove or grass. The bank mix in forest is poplar 4 to oak 1, and reeds 7 to bush 3. Desert banks favour palms. Snow suppresses reeds. A weighted choice does not guarantee any species count.

### Keep close ground from repeating

![The village street and transitions from the road to vegetation and hillsides](../examples/larkspur-pass/village.jpg)

- In [ground.js](../../ridgeline/src/ground.js), mix two rotated, differently scaled WebGL ground projections. Use world coordinates, opposite warp offsets, the moisture mask and dry-soil blend. Keep slopes, stone and disturbed soil distinct. Preserve the separate street treatment so kerbs and joints stay aligned.
- In [field-surface.js](../../ridgeline/src/field-surface.js) and [pixels.ts](../../ridgeline/src/pixels.ts), maintain the prelit 1024² field and 512² grain page. Warp and rotate the sampling coordinates in both JavaScript and WebAssembly, including SIMD. Increasing texture size alone leaves the periodic pattern.
- In [sun.js](../../ridgeline/src/sun.js), offset **terrain casters only** by factor 1.9 and units 2 in the static shadow bake. Low-angle self-shadowing can create equally spaced lines even on flat colour. Applying that offset to buildings and plants would weaken contact shadows.
- In [water-reflection.js](../../ridgeline/src/water-reflection.js), Enhanced with High artwork uses three local horizon samples baked from terrain and fixed scenery. The water shader can show nearby reflections without rendering the scene again. Software uses static ripples.
- Inspect open grass near the shore, the margin of the road and the hill behind the village at walking height. Turn slowly, then check a grazing angle and a low sun. Look for square repeats, parallel stripes, flickering edges, plant movement as a cell reloads, and misaligned road seams.

## How the renderer saves work

The optimization keeps the full mission and its visual settings. The expensive work was repeatedly sending detailed moving bodies and submitting many smaller batches. Preserve the following behaviours together. The [renderer architecture](ARCHITECTURE.md) and [measured performance record](PERFORMANCE.md#full-quality-webgl-playtests) provide additional context.

| Change | What to implement | What must stay true |
| --- | --- | --- |
| Pose detailed characters on the GPU | [pose-gl.js](../../ridgeline/src/pose-gl.js), [infantry.js](../../ridgeline/src/infantry.js). Keep the original vertices and normals. Send 31 joints × 3 affine rows as 93 `vec4` values. Rigid parts use one joint, seams can use two. Update only the small blink ranges. | Refresh the palette on every actor and shadow proxy, even for shared materials. Include the bolt and both bipod hinges. Keep the CPU path usable for software. |
| Group scenery by material and distance | [scenery-gl.js](../../ridgeline/src/scenery-gl.js). Use Three `BatchedMesh` pages up to 1,048,576 vertices. Keep near and distant pages separate. Groups under eight meshes stay plain. | Preserve per-tile visibility, ordering and distance switches. Use `WEBGL_multi_draw` where present and indexed draws otherwise. Keep CPU tile views and local indices for recovery. |
| Submit visible ground | [visibility.js](../../ridgeline/src/visibility.js). For one terrain mesh, test 12 × 12 cell blocks and compact visible index runs only when visibility changes. Larger fields test whole tiles, including the smaller Canal Village district tiles. Both paths now use the same ridge test. | Keep the source indices, original triangles and complete near scenery for the sun bake. A camera-dependent shadow bake produces missing shadows. |
| Skip terrain-hidden scenery | [ridge.js](../../ridgeline/src/ridge.js). A continuous row or column of the actual height grid must cover the entire projected box. Pad the cached proof for 0.125 m of eye travel on each axis. | Recheck on camera movement. Disable the shortcut when the near plane could cut through the ground. Draw uncertain objects. Never infer that an entire house is hidden from one ray to its centre. |
| Stream only occupied grass | [meadow.js](../../ridgeline/src/meadow.js), [regions.js](../../ridgeline/src/regions.js). Recycle 6 × 6 slots of 20 m cells. Seed from map and cell coordinates. Each tuft uses two crossed cards. Set the draw range and attribute update ranges to the populated part. | Keep the 46 m WebGL range and 28 m software cap. Preserve the worker layout and blade positions on camera returns. Studio reserves 150% for live edits. Gameplay reserves the actual saved peak. |
| Preserve light and shadows | [actor-shadows.js](../../ridgeline/src/actor-shadows.js), [sun.js](../../ridgeline/src/sun.js). Use posed geometry in both passes. Enhanced selects up to four nearest visible level-zero actors within 16 m. | Keep the 1152 × 864 moving shadow target and 4096 × 2048 static atlas, subject to device limits. Verify shadows at the tent door, on slopes and with the squad close. |
| Avoid work behind opaque optics | [optic.js](../../ridgeline/src/optic.js), [view.js](../../ridgeline/src/view.js), [hud.js](../../ridgeline/src/hud.js). Bound the visible glass with a padded scissor rectangle during suitable daytime views. | Leave shadows complete. Skip clipping at night or during active combat light waves. Restore edges on menu, map and scope transitions. Check the composite with the HUD visible. |

For the forest, `fieldCover` supplies a budget of 19,300 and scale 1.05. With High assets, High pack detail and the lush circle, the per-slot capacity is `ceil(20 × 20 × 1.5 × 19300 / 12100) = 958` candidates. Habitat and clearance reject many of them. A small dense circle can raise reserved capacity across all slots. Sending every unused buffer tail wastes bandwidth.

Do not trade away the map to establish a speedup. Keep actor detail, draw distances, water, foliage, resolution, lighting, shadows and simulation fixed first. The Light file, Basic artwork and adaptive resolution answer different questions. Compare each separately if needed.

## Verify the mission

Run after [rebuilding](#rebuild-from-source). The [browser setup notes](browser.md) cover installing Chromium and Python Playwright. For the browser scripts set `CHROMIUM` to the installed executable. The sample assumes system Chromium on Linux.

```sh
node --test ghost-studio/test-larkspur.mjs
node --test ridgeline/tests/terrain-gl.test.js ridgeline/tests/operator.test.js \
  ridgeline/tests/diagnostic-timing.test.js ridgeline/tests/benchmark.test.js
node ghost-studio/check-features.mjs
export CHROMIUM=/usr/bin/chromium
python3 ghost-studio/test-features.py
node ridgeline/tests/check-mission-coop.mjs "$OUT/full.json"
node ridgeline/tests/terrain-render-browser.mjs
node ridgeline/tests/ground-regions-browser.mjs
```

### Checkpoints

| Static validation | Full | Light |
| --- | ---: | ---: |
| Errors and warnings | 0 and 0 | 0 and 0 |
| Editable JSON bytes | 133,415 | 102,754 |
| Transfer units out of 165,000 | 62,991 | 52,064 |
| Scenery assets / total records | 843 / 856 | 623 / 636 |
| Static triangle estimate | 445,940 | 418,220 |
| Doors / rooms | 19 / 8 | 19 / 8 |
| Friendly actors, solo / co-op, optimized reference | 5 / 10 | 5 / 10 |
| Friendly actors, solo / co-op, integrated release | 5 / 6 | 5 / 6 |
| Hostile actors | 9 | 9 |

The triangle estimator sums static models. A WebGL frame counts submitted geometry for that camera, including terrain, characters and moving shadows. The two counts can differ substantially.

- [Larkspur tests](../test-larkspur.mjs) cover two structural checks and eight rescue walks. Expect 10 passes, intact approaches and patrol paths. On Regular at 30 simulation steps per second, follow road 0 in reverse for nodes with `−91 ≤ z ≤ 66`. Walk to (0, −105), then (8.35, −105). Wait 60 ticks, interact with the scout, wait 60 ticks, return through (0, −105), (0, −122), (2, −133) and reach (6, −142). Allow 150 ticks. Both starts win by day and night, on a clear route and under fire with the squad shooting.
- The four focused Commander test files give 38 passes on the pinned revision. The feature sweep exercised 120 maps, 1,080 passes, 1,639 relocations and 30 replacement runs. The large-field check reached 64 basins and 128 circles on a 2 km map. The editor browser test checks painted sites, preview, replacement, undo, export and matching Commander deployment.
- The full co-op smoke test transferred 12 chunks between two isolated profiles, deployed and acknowledged input. It uses an ordered in-memory channel. Real internet latency and combat balance still require playtesting.
- [Terrain rendering](../../ridgeline/tests/terrain-render-browser.mjs) checks a separate High valley scene, the two draw paths, optics and software recovery. The pinned run submitted 427,645 triangles on both paths with 47 versus 140 calls. Keep these figures separate from the Enhanced shore shot below.
- [Ground regions](../../ridgeline/tests/ground-regions-browser.mjs) measures three-pixel luminance differences in a 640 × 360 overhead view across shifts of 40–248 pixels. The earlier six-metre repeat peaked near 200 pixels. The terrain work reduced peak Wasm correlation from 0.898 to 0.037 with RMS contrast 4.57 to 4.62. JavaScript went from 0.483 to 0.033. WebGL already measured low and the rerun gave 0.039. Both renderer releases in this guide already contain the terrain changes.

For a broader release check, run `node --test ghost-studio/test-*.mjs` and `npm --prefix ridgeline test`. The pinned source passed 261 Studio and 1,012 Commander tests. Follow [Build and verify](DEVELOPMENT_HANDOFF.md#build-and-verify) for the remaining suites. Review changes to the example and its expected values together.

## Compare the renderers

### Build the original beside the current one

Use the same `OUT` and working directory as in [Rebuild from source](#rebuild-from-source). In a worktree, check out the old release separately. In the archive, copy the shared build inputs and substitute the preserved old `ridgeline/src` only in the scratch copy. The packaging scripts, lockfile, assets and mission are identical for this comparison. Confirm the resulting QA fixture before timing anything.

```sh
if [[ -d reference/ridgeline/src ]]; then
  mkdir -p "$OUT/original"
  tar --exclude=ridgeline/src --exclude=ridgeline/node_modules \
      --exclude=ridgeline/tests/fixture.html -cf - ghost-studio ridgeline |
    tar -xf - -C "$OUT/original"
  cp -R reference/ridgeline/src "$OUT/original/ridgeline/src"
else
  git worktree add --detach "$OUT/original" "$OLD"
fi
npm --prefix "$OUT/original/ridgeline" ci --no-audit --no-fund
npm --prefix "$OUT/original/ridgeline" run build:qa
BASE="$OUT/original/ridgeline/tests/fixture.html"
printf '%s  %s\n' d6029be66b571057163ef06823f375814cdbdbf6ab1886ff96c1574a1b311cf7 \
  "$BASE" | sha256sum -c -
```

### Run the same driver three times

Use the **optimized revision's** [profile-terrain-webgl.mjs](../../ridgeline/tests/profile-terrain-webgl.mjs) for all three invocations. The driver launches headless Chromium with SwiftShader and a 1536 × 779 CSS viewport at 1.25 device scale. The rendered image is **1920 × 974**. It uses Enhanced and High with adaptive resolution and the camera motion setting off. The driver moves the player and squad along repeatable paths. It starts four squadmates at these offsets in metres (right, forward) relative to the player's heading, in order. Use (−1.7, 3.4), (1.5, 4.6), (−2.1, 7.1) and (2.2, 8.7). `--frames 140` times JavaScript preparation per view with drawing disabled. `--sweep 12` separately draws 12 moving frames per view including the first frame after each jump. The third run compares stills with multi-draw hidden.

```sh
DRIVER=ridgeline/tests/profile-terrain-webgl.mjs
node "$DRIVER" --file "$BASE" --frames 140 --sweep 12 --out "$OUT/webgl-before"
node "$DRIVER" --file ridgeline/tests/fixture.html --frames 140 --sweep 12 \
  --out "$OUT/webgl-after"
node "$DRIVER" --file ridgeline/tests/fixture.html --frames 140 --no-multi \
  --out "$OUT/webgl-indexed"
```

Each output contains `profile.json` and ten warmed PNG views. The companion archive stores the two sets of reference PNGs and all three profiles in `reference/webgl-*`. The indexed images matched the updated ones exactly, so only one copy of those images is needed. No laptop captures are needed to run this comparison.

### Check the same views

The table gives the player's starting x, z and heading clockwise from north. Start at zero pitch. Compare the sampled camera and actor poses in the profiles after the scripted movement. Calls are shown as original, optimized with multi-draw and optimized using indexed draws. The pixel column counts pixels with at least one unequal RGB channel between the original and optimized versions.

| View | x, z, heading | Calls, original / optimized / indexed | Triangles, original → optimized | Changed pixels |
| --- | --- | --- | --- | ---: |
| Shore | 3, 65, 0° | 223 / 47 / 168 | 546,057 → 439,333 | 1 |
| Village | −8, −4, 4° | 173 / 48 / 146 | 518,419 → 430,121 | 185 |
| Ridge | −54, −64, 48° | 152 / 42 / 139 | 501,775 → 424,909 | 5 |
| East approach | −27, −96, 72° | 154 / 45 / 123 | 506,459 → 410,461 | 92 |
| Tent | 8.51, −104.25, 350° | 88 / 44 / 87 | 512,317 → 427,151 | 2 |
| Doorway | 8.51, −104.25, 210° | 124 / 41 / 93 | 524,259 → 292,355 | 0 |
| Extraction | 6, −142, 214° | 264 / 49 / 205 | 597,939 → 499,463 | 115 |
| First Light overlook | 0, 70, 0° | 184 / 56 / 184 | 462,103 → 453,599 | 0 |
| First Light chapel | −12, 31, 12° | 162 / 53 / 162 | 470,985 → 457,345 | 197 |
| First Light road | −19, −48, 207° | 162 / 56 / 162 | 462,513 → 448,633 | 18 |

All 10 views had matching sampled poses. The two optimized draw paths agreed on every RGB pixel. The largest old-to-new difference was 197 out of 1,870,080 pixels, about 0.011% of one image. Small differences are possible when moving joint arithmetic to a shader. A new band of missing foliage, a silhouette change or a disappearing shadow warrants inspection even when the count is small. Different GPU drivers can produce different rasterization.

### Check moving work

| Mean per moving frame | Larkspur Pass, 84 frames | First Light, 36 frames |
| --- | ---: | ---: |
| Draw calls | 169.6 → 44.6 | 169.4 → 55.6 |
| Triangles | 523,877 → 418,141 | 466,022 → 453,831 |
| `bufferData` bytes | 219 → 0 | 6,384 → 6,384 |
| `bufferSubData` bytes | 2,948,965 → 172,332 | 2,876,454 → 116,559 |
| `uniform4fv` bytes | 96 → 17,557 | 96 → 27,512 |
| Reduction across those three byte counters | 93.6% | 94.8% |

On Larkspur, draw calls fell about 74% and submitted triangles about 20%. The higher uniform traffic is the joint data replacing far larger transfers of transformed vertices. These counters omit texture uploads, other uniforms and driver copies. The preparation loop excludes command submission and GPU time. **Do not convert these figures into expected laptop FPS.** Software performance is a separate result. The earlier 960 × 540 High worker comparison gave overlapping daytime runs with medians of 58.64 and 55.14 FPS on this map.

### Verify the profiles and pixels

The driver rounds `moving.average` to whole numbers. Calculate fractional means from `moving.frames`. This script requires Python 3 and Pillow for the image checks. It compares the fresh outputs above. It expects multi-draw on the first two runs, as in the recorded Chromium setup.

```sh
python3 - "$OUT" <<'PY'
import json, statistics, sys
from pathlib import Path
from PIL import Image, ImageChops

root = Path(sys.argv[1])
dirs = [root / ('webgl-' + tag) for tag in ('before', 'after', 'indexed')]
reports = [json.loads((d / 'profile.json').read_text()) for d in dirs]
for name, count in [('larkspur', 84), ('first', 36)]:
    a, b, c = [r['scenes'][name] for r in reports]
    assert [s['multi'] for s in (a, b, c)] == [True, True, False]
    assert all((s['width'], s['height']) == (1920, 974) for s in (a, b, c))
    assert a['poses'] == b['poses'] == c['poses']
    assert a['moving']['poses'] == b['moving']['poses']
    for scene in (a, b):
        frames = scene['moving']['frames']
        assert len(frames) == count
        for key in scene['moving']['average']:
            print(name, key, round(statistics.mean(f[key] for f in frames), 1))
    assert a['views'].keys() == b['views'].keys() == c['views'].keys()
    for view in a['views']:
        assert b['views'][view]['triangles'] == c['views'][view]['triangles']
        file = name + '-' + view + '.png'
        old, new, indexed = [Image.open(d / file).convert('RGB') for d in dirs]
        assert old.size == new.size == indexed.size == (1920, 974)
        assert ImageChops.difference(new, indexed).getbbox() is None
        red, green, blue = ImageChops.difference(old, new).split()
        mask = ImageChops.lighter(red, ImageChops.lighter(green, blue))
        changed = mask.width * mask.height - mask.histogram()[0]
        print(file, changed, 'changed pixels')
PY
```

## Repeat the laptop trial

### Record the same workload

1. Use the full JSON on the optimized page with `?profile=enhanced&assets=high`. For a new comparison choose daylight, one loadout and one difficulty and record them. Use the same browser version, power mode, display, zoom, refresh rate and foreground window for both runs. Keep the laptop plugged in and let it warm up. Record the actual GPU rather than relying solely on a browser label.
2. Match **1536 × 864 CSS pixels, DPR 1.25, fixed 1920 × 1080** for the follow-up. Use WebGL 2 on real hardware. A SwiftShader run is useful for regression images. It does not measure the laptop GPU.
3. Reach the western ridge before starting the comparison minute. Aim toward camp, descend to the tents, go inside the east tent, leave with the squad, turn southeast back toward the camp and head north to extraction. Include the turn even if the frame rate drops. The table below gives approximate camera locations from the successful minute. For the deterministic mission walk use [the separate test route](#checkpoints).
4. Pause with **P** and select **Save stats** while still in play. [The recorder](../../ridgeline/src/benchmark.js) keeps the most recent 60 seconds or 3,600 completed active frames, whichever limit arrives first. Menus and pauses are excluded. Save each report separately. At high frame rates a report may cover less than one minute.
5. Verify `mission`, `objects = 856`, `guards = 9`, `trailNodes = 32`, `preset = Enhanced`, `assetQuality = high` and `adaptive = false`. Inspect `rendererSubmissions` for a mid-run fallback and `internalResolution.min`, `max` and `final` for scaling. Confirm the intended resolution throughout.
6. For a new before/after comparison, run both builds on the same device at the same resolution. Alternate order over several pairs and retain the middle result and spread. Check First Light separately for a regression in a familiar mission. The original “50+ FPS” on a built-in mission was a recollection. There is no paired First Light laptop recording here.

### The two recorded Larkspur results

Both exports report the full map, Enhanced, WebGL 2, High assets and fixed resolution. The table preserves the measured values needed to identify the successful run without requiring either upload.

| Metric | Earlier run, `ridgeline-playtest-1` | Follow-up, `ridgeline-playtest-2` |
| --- | ---: | ---: |
| CSS viewport at DPR 1.25 | 1536 × 779 | 1536 × 864 |
| Internal image throughout | 1920 × 974 | 1920 × 1080 |
| WebGL 2 frames / seconds | 1,184 / 60.039 | 3,338 / 60.010 |
| **Average FPS** | **19.72** | **55.62** |
| Median FPS | 21.28 | 59.17 |
| Median / p95 / p99 interval, ms | 47 / 102 / 116 | 16.9 / 23.5 / 29.5 |
| Worst interval, ms | 139 | 69 |
| Frames over 34 ms | 694 | 13 |
| Frames over 50 ms | 571 (48.2%) | 1 (0.03%) |
| Windows averaging at least 50 FPS | 0 of 30 | 28 of 30 |
| Median CPU / render submission, ms | 20 / 8 | 2.7 / 1.7 |
| Median draw calls / triangles | 117 / 206,655 | 33 / 137,533 |
| GPU timing samples | Unavailable | 555 |
| Median / p95 GPU time, ms | Unavailable | 13.51 / 17.79 |

The follow-up rendered about **10.9% more pixels**. The earlier ANGLE label was “Radeon R9 200 Series … or similar” and the later one was “AMD Radeon Pro WX4150”, both using Direct3D 11. These strings cannot establish whether the physical device changed. Routes, camera angles and viewports differed. The measured averages rose by a factor of 2.82 across these captures. Only the controlled views isolate the rendering work. The reports cannot reconstruct exact inputs, loadout, time of day, power state or driver state.

### Revisit the demanding moments

The follow-up minute included 3,178 moving or aiming frames over 57.297 seconds, averaging **55.47 FPS**. Each row describes an approximately two-second window. Subtract the first window's `startSecond` from each later one. The reported camera is a midpoint sample. Use these landmarks to repeat the route by hand. The report does not retain individual inputs.

| Seconds into sample | Camera x, z | Heading | Window FPS | What to reproduce |
| ---: | --- | ---: | ---: | --- |
| 0.00 | −38.87, −60.35 | 33.1° | 56.23 | Aim from the western slope, vertical field of view about 34° |
| 18.08 | −31.52, −68.42 | 37.6° | 51.77 | Look across the slope toward the pass |
| 34.15 | −20.44, −79.41 | 14.4° | 59.55 | Descend toward camp with a wider view |
| 40.19 | −4.13, −104.77 | 91.1° | 52.81 | Cross the yard toward the east tent |
| 42.21 | 8.99, −105.28 | 100.0° | 55.42 | Enter the scout's tent |
| 44.23 | 6.22, −105.36 | 26.3° | 58.03 | Check the doorway transition and the isolated 69 ms interval |
| 52.26 | −2.19, −115.09 | 134.4° | **43.21** | Turn back toward camp, pitch −5.5°, vertical field of view 66.98° |
| 54.28 | −0.01, −124.10 | 0.8° | 60.03 | Face north again |
| 58.31 | 8.16, −142.15 | 258.7° | **49.41** | Look west near extraction, final partial window |

**What felt smoother.** A 50 FPS average corresponds to 20 ms per frame. The follow-up exceeded that average goal. Its p95 was 23.5 ms, so some frames still took longer. The most useful stress case is the turn at 52.26 s. Its median draw submitted 534,023 triangles including 159,844 moving-shadow triangles. The next north-facing window fell to 54,193 triangles. Revisit the high-load direction before declaring a later change successful. A single fast shoreline screenshot misses that workload.

### Read the timings correctly

`averageFPS` is completed frames divided by elapsed active time. `medianFPS` is 1,000 divided by the median frame interval in milliseconds. p95 and p99 are nearest-rank frame intervals. Compare average, tail intervals and slow-frame counts together.

The follow-up reported medians of 0.1 ms simulation, 0.7 ms HUD and 1.7 ms submission. CPU submission is the time spent issuing commands. It does not measure how long the GPU takes to finish. [GPU timing](../../ridgeline/src/diagnostic-timing.js) uses `EXT_disjoint_timer_query_webgl2` when available, tries every sixth frame and permits four outstanding queries. Missing or disjoint results remain unavailable. The samples exclude the HUD and browser composition. CPU and GPU work can overlap, so adding their medians does not predict the frame interval.

## Troubleshooting

| Symptom | First check | Recovery |
| --- | --- | --- |
| Blank generated file | Node version, working directory, `import.meta.main` | Use the recorded Node release and run from the parent of both projects. Check stderr and file size before importing. |
| Right terrain, wrong buildings | Temporary mission markers, fixed radii and feature order | Compare resolved centres and seeds from the first pass onward. Return to the last matching draft. |
| Right sites, wrong tree count | Separate site trees from batch 1 | Expect 422 planted trees plus four site poplars. Compare the three batch tags before replacing anything. |
| Road floats, pond disappears or a door blocks | Road node order, absolute edits, foundations and water levels | Recover the 181 grade runs. Reinspect the grade after a terrain change. Test the rescue walk and patrols. |
| Ground repeats or shows parallel bars | Check both a flat-lit view and a low sun | Check grain projection on the active backend, then the terrain-only shadow offset. Inspect road joints separately. |
| Many calls but the image matches | `WEBGL_multi_draw` availability | Compare to the indexed column before blaming scene density. Confirm actual renderer and matching triangle counts. |
| Good average, hitch when turning | Slowest two-second windows, moving shadows, GPU samples | Repeat the southeast look back with squadmates close. Compare frame intervals, occupied grass uploads and actor count at the same pose. |
| FPS rises but detail looks different | Internal dimensions, pack detail, asset tier and actual file | Restore fixed Enhanced, High artwork and the full 133,415-byte mission. Verify visibility and light settings. |
| Page checksum differs | Release revision, Node, npm lock, source assets and generated target | Rebuild in an empty working copy. Compare the original release files before changing any expected hash. Keep the QA fixture separate. |

### Keep the result recoverable

Keep the generator, both editable JSON files, the two matching pages, the source trees, the dependency lock and this document together. The companion archive also contains `SHA256SUMS`, the pre-optimization renderer source, controlled profiles, paired screenshots and a reduced table of playtest windows. Run the manifest check on a fresh extraction. Diagnostics, reports and source archives belong outside the playable web root.

For the next iteration, start from a copy. Save any hand-edited export before rerunning the generator. Record the intentional difference, new seed or coordinates, matching page revisions, validation report, visual comparisons and repeated device measurements. Preserve this baseline even when a later design improves on it.

## Repeat the terrain studies

### Paint the Timberline hillside

These four editable stages isolate the flat brush, site fitting and tree placement. The companion archive keeps them under `reference/studies/`. Its `verify-studies.mjs` reconstructs all four from settings, then checks every byte against the saved JSON. `bash verify.sh` runs it in the temporary build.

1. **Natural ridge** · `stage-base.json`. Start a mission called `Timberline` using Mountain valley at 320 m, seed 443 and **100% relief**. Apply Temperate forest. Use the same theater and environment as Larkspur except visibility 224. Start with no roads, water or grass overrides. Put Alpha at (−9, 56), Bravo at (12, 56), the scout at (2, −14) and extraction at (−27, 45).
2. **Level ground** · `stage-level.json`. Choose **Paint → Flat → Village** with **First point**. Click once at (86, 72). For exact coordinates call `levelBrush(map, 30, {x:86,z:72}, {mode:'start',blend:14})`. Apply the brush and refresh with `editableMap`. Expect **16.67 m** on the plateau, with 47 runs storing 1,733 edited heights.
3. **Village** · `stage-village.json`. Use **Preview village here**. Set count 1 and placement seed 443 inside the 30 m circle at (86, 72). Keep buildings enabled. Apply. The 44 m street runs from (64, 72) to (108, 72). Check the chapel, two terraces and barn, ten site items in total. The stored grade stays unchanged.
4. **Forest** · `stage-forest.json`. Apply Trees over the whole map, quantity 200, seed 443. The new batch adds 137 firs, 44 oaks and 19 poplars. Count the two site poplars separately. There are now 214 item records.

The four 1280 × 720 Enhanced views use the same camera at (35, 109), 23 m above the local ground, looking at (86, 72), 1 m above its ground. Check the height and road before comparing plant positions.

### Compare ten Lakeside biomes

Start each pack from a fresh copy of full Larkspur. Retain the four final mission markers. Remove all other items and roads. Replace the landform with a 320 m valley, seed 443, relief 87 and only the first saved water body, the lake. Omit edits, local circles and the global density override.

Apply `packPreset(base, key)`, name the map `Lakeside · ` followed by the region name and normalize with `editableMap`. Use a circle at (−12, 50) with radius 74. Make three passes in order, each using the new map's `featureSettings` quantity. Use seed 974 for trees, 482 for shrubs and 150 for rocks. All packs placed 24 rocks.

| Region key | Trees | Shrubs | Records |
| --- | ---: | ---: | ---: |
| classic | 96 | 120 | 244 |
| europe | 47 | 85 | 160 |
| country | 52 | 142 | 222 |
| forest | 126 | 154 | 308 |
| alpine | 79 | 108 | 215 |
| snow | 42 | 54 | 124 |
| desert | 28 | 37 | 93 |
| industry | 36 | 57 | 121 |
| tropical | 152 | 154 | 334 |
| coast | 50 | 77 | 155 |

Each `reference/studies/<key>.json` has a matching bank and hill view. The 1280 × 720 Enhanced bank camera is at (−11, 69), height 1.72, looking at (−7, 38), height 1.65. The hill camera is at (19, 80), height 8, looking at (−24, 28), height 1. Heights are offsets above the respective ground positions. Keep the bank and skyline in view when comparing packs.

### Test the ground for repetition

This comparison isolates the earlier surface redesign. Both renderers in the ten-view performance test already include the improved ground. The kit retains the older ground as image references. Compare against the lossless PNGs for measurements and the JPEGs for visual inspection.

Use `emptyMap()` with version 4, default environment plus open backdrop, default theater plus forest and a flat 320 m landform with seed 511 and relief 100. Freeze the simulation. Hide the weapon and grass tufts. Set the viewport to 1152 × 864, vertical field of view 67°, high assets, motion off, adaptive resolution off. Use x 54.91, z 41.71, yaw and roll zero. Take one view straight down from y 10, then one at y 1.72 pitched down 0.56 radians. Repeat for Enhanced, Native and software.

From the extracted kit run `bash verify.sh --render`. The script writes six PNGs under `ground/` in the results directory. The [study commands](#run-the-studies-from-a-checkout) cover the optional measurement and the equivalent steps from source.

**Measurement.** Convert the overhead PNG to 8-bit grayscale with Pillow, then cast to 32-bit float. Subtract a 6 px Gaussian blur from a 0.68 px blur. Compute the full autocorrelation by FFT convolution with the reversed image. Divide each lag by its overlap area times mean squared filtered intensity. Keep distances 40–410 px and nonnegative vertical shifts. Report the maximum and offset.

**Software result.** The older ground peaked at **0.917** with a (0, 400) px repeat. The updated ground peaked at **0.047** at (121, 261) px. This score measures repeating translations on this flat sample. Inspect low-angle shadow bands, seams and steep ground visually. A weak correlation alone cannot rule them out.

### Run the studies from a checkout

Start in the repository root that contains **this guide and its three companion scripts**. They were added after the two game revisions. For a detached checkout of the optimized revision, copy `ghost-studio/docs/larkspur-pass/` into the same relative location first. Follow [Install and build](#install-and-build) in a disposable copy. Confirm the release checksums. The archive's `bash verify.sh --render` runs the map and image steps automatically.

**Recover all 14 maps.** Only Node and the installed project dependencies are needed for this step. Running [verify-studies.mjs](larkspur-pass/verify-studies.mjs) without an argument checks in memory. Pass a new directory to export all the JSON files after every saved checksum matches. The program refuses to reuse an existing directory.

```sh
set -euo pipefail
STUDY=ghost-studio/docs/larkspur-pass
TRIAL="$(mktemp -d)"
printf 'New study files in %s\n' "$TRIAL"
node "$STUDY/verify-studies.mjs" "$TRIAL/maps"
```

Choose **Import** in Studio and select `stage-level.json` to continue from the graded clearing or `forest.json` to inspect the lakeside grove. The stage names refer to Timberline, while the region keys refer to Lakeside. Keep any changes in a separate export.

**Recapture the ground.** Keep the same shell. [capture-ground.mjs](larkspur-pass/capture-ground.mjs) uses the instrumented QA page, the locked JavaScript Playwright package and Chromium with SwiftShader. It checks the actual backend, image size, field of view and hidden grass and weapon. Expect six PNG files. These are visual checks. Use a physical device to measure gameplay speed.

```sh
export CHROMIUM=/usr/bin/chromium
node "$STUDY/capture-ground.mjs" "$TRIAL/ground"
```

**Score a fresh overhead.** [measure-ground.py](larkspur-pass/measure-ground.py) needs Pillow, NumPy and SciPy. The recorded versions were 13.0.0, 2.3.5 and 1.17.0 respectively. For a separate Python environment on Linux, use the following in the same shell with access to the Python package index.

```sh
python3 -m venv "$TRIAL/venv"
"$TRIAL/venv/bin/python" -m pip install \
  Pillow==13.0.0 numpy==2.3.5 scipy==1.17.0
"$TRIAL/venv/bin/python" "$STUDY/measure-ground.py" \
  "$TRIAL/ground/cpu-top.png"
```

In the archive, omit the PNG argument to score both saved software overheads. Keep the originals untouched. If a result differs, first verify the camera, dimensions, backend and source file before investigating the surface shader.

[Author guide](../DEVELOPMENT_HANDOFF.md) · [Example notes](../examples/larkspur-pass/README.md) · [Architecture](ARCHITECTURE.md) · [Studio performance](PERFORMANCE.md) · [Commander performance](../../ridgeline/PERFORMANCE.md) · [Maintenance handoff](DEVELOPMENT_HANDOFF.md)
