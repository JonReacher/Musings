# The Maker’s Mark

[Play in your browser](https://jonragland.com/makers-mark/) · WebGL 2 required. Choose Start training for the guided shift or Free Forge to try every design.

The static build is checked in alongside its source for GitHub Pages. Run `npm ci` and `bash publish.sh` to refresh the browser files before committing.

Run `npm ci`, then `bash build.sh` and `python -m http.server 3000 -d dist`. Open localhost on port 3000 in a WebGL 2 browser. Collection data lives in browser storage. Run `node test.cjs` with Chromium installed at /usr/bin/chromium and the server running.

[Design guide](docs/GAME_DESIGN.md) · [First shift and workshop review](docs/first-shift-review.md)

The opening scene is the River Gate workshop. Click stations or use WASD and E. Start at Refine, visit Smelt, then choose Forge → Tools → Nails. Keep batches for orders or sell them in Tools or Inventory. Press I to open Inventory from the yard, a station or the career forge. See chapter 11 of the guide for the playable rules. The save stays under makers-career-v2 on the current origin.

Run the simulation checks with `node_modules/.bin/esbuild mechanics.test.ts --bundle --platform=node --outfile=dist/mechanics.cjs && node dist/mechanics.cjs`. The browser test uses a fresh profile.

### Straw knight browser test

After `npm ci`, run `npm run test:trial`. The test builds the game, starts a temporary local server and runs Playwright in headless Chromium. It uses `CHROMIUM_PATH`, system Chromium at `/usr/bin/chromium`, or Playwright’s Chromium (install with `npx playwright install chromium`).

The test exercises all three keyboard, mouse and toolbar actions, checks movement and missed actions, and verifies that completed assessments survive practice and reloading. It also opens a specific piece from Inventory and checks that testing preserves the other item details and XP. It saves desktop and phone screenshots to `/tmp/trial.png` and `/tmp/knightMobile.png`.

### Forge gallery

Choose Free Forge in the header to test all five families with a separate local save under `makers-free-forge-1`. Select a part and style, then forge, inspect Stock and sell. Use Replenish to continue testing. In career play, go to the Forge station and select Open 3D forge. See chapter 16 of the guide.

Run `node atelier.test.cjs` for the gallery checks. The combined browser suite includes career, training and gallery tests.

### First-person controls

Use WASD to move, Shift to hurry, drag or press the arrow keys to look, and E to interact. Double-click the scene for mouse capture in browsers that allow it. Escape releases the mouse or closes the desk. Click a floating station label to walk to it. J opens the journal with accessible routes to all five stations. H hides labels. On touch devices, use the left stick and swipe to look.

### First shift

Choose Start training at launch or Training in the header. The eight-step lesson highlights the next action. After making ten nails, sell them on the same screen or open Inventory and select **Sell 10 nails**. Resuming with a finished batch takes you straight to the sale prompt. Missed heat treatment can be retried for free during training. The lesson has its own browser save under `makers-practice-v1`. End training to return to your career. Select Training again to resume an unfinished lesson or repeat a completed one.

Run `node fp.test.cjs` for the career test and `node training.test.cjs` for the practice shift.


### River Gate shed

The room is a timber lean-to with a view across the lane.

The locally bundled [Poly Haven CC0](https://polyhaven.com/license) textures are [Dirt Floor](https://polyhaven.com/a/dirt_floor) (diffuse and OpenGL normal), [Rough Wood](https://polyhaven.com/a/rough_wood), [Clay Plaster](https://polyhaven.com/a/clay_plaster) and [Old Stone Wall](https://polyhaven.com/a/old_stone_wall). The build copies them to dist/textures for local use.

### Village yard

First-person play begins outside the opening in the wattle fence. Hold W to enter, or select a station in the scene or journal. The yard is explorable up to its outer fence.

The additional CC0 surface textures come from Poly Haven [Brown Mud 02](https://polyhaven.com/a/brown_mud_02), [Reed Roof 04](https://polyhaven.com/a/reed_roof_04), [Sparse Grass](https://polyhaven.com/a/sparse_grass) and [Plastered Wall 03](https://polyhaven.com/a/plastered_wall_03). The distant valley panorama and oak cutout are original generated scenery. Run the yard tests with esbuild and Node in the same way as mechanics.test.ts.

### Development loop

Run `npm ci` once, then `npm run dev`. Open http://127.0.0.1:3100 and refresh after an edit. esbuild watches the TypeScript and CSS dependency graph. Restart the command after changing the HTML shell or external textures so the updated static files are copied. `npm run build` produces the one-off static build in dist. Neither command deploys to GitHub Pages.

The world entry point is interior.ts. It calls terrain.ts for the ground and village, furnishings.ts for the workshop furniture and lighting.ts for lights and final mesh assembly. Keep their call order stable to preserve seeded variation. layout.ts shares furniture positions between the room, displays and station routes. first.ts owns movement, collision and station routes. exhibits.ts owns inventory-driven models. toolGoods.ts owns Tools transactions, partNames.ts maps stable design IDs to display names, and dawn.ts supplies the sleep illustration. The generated app.js and app.css come from these modules.

Run `node tools.test.cjs` and `node training.test.cjs` with the built game served on port 3000. The simulation checks in economy.test.ts, mechanics.test.ts, heat.test.ts, practice.test.ts and yard.test.ts run through esbuild with the Node platform and CSS loader set to empty.

### River Gate graphics

Open the **?** guide, select Workshop graphics, then reload. Automatic uses baked lighting on recognized software renderers, Balanced on touch-first devices, and High on capable desktops. Performance caps resolution and bakes diffuse lighting with animated hearth highlights. Balanced uses physical materials with bump maps and a fixed reflection probe where supported. High adds a higher pixel budget and a depth-aware HDR pass for contact shadows, bloom and highlight compression. Without floating-point render targets High falls back to Balanced. The setting is local to this browser and separate from career progress.

With the built game running on port 3000, run `node graphics.test.cjs` to check the high-quality path and preference control in Chromium. The test writes a reference capture to `/tmp/river-gate-high.png`.

These captures use the same interior camera in Chromium with software WebGL. The previous build selected its baked path automatically. The second capture forces High to show the new lighting and materials. Flame animation varies between frames.

| Previous automatic rendering | Pass 1 on High |
| --- | --- |
| ![Previous River Gate workshop](docs/river-gate-before.jpg) | ![River Gate with HDR lighting](docs/river-gate-high.jpg) |

### Pass 2 · River Gate reconstruction

| View | Pass 1 | Pass 2 |
| --- | --- | --- |
| Entrance | ![Original gate](docs/pass1-gate.jpg) | ![Open doors and braced bays](docs/pass2-gate.jpg) |
| Workshop | ![Original workshop](docs/pass1-hall.jpg) | ![Workshop from the threshold](docs/pass2-hall.jpg) |
| Hearth | ![Original iron hood](docs/pass1-fire.jpg) | ![Stone firebox and arch](docs/pass2-fire.jpg) |

The workshop still occupies the original footprint. Balanced and High load a three-mesh GLB containing the stonework, earthenware and tied sacks. The iron hood stays in place while it loads and on a failed model request. Performance keeps the iron hood, simpler barrels and baked diffuse lighting, skipping the GLB, the six extra maps and the haze. Timber framing, doors, the coverlet and animated coals are shared. The daylight shafts are translucent geometry. Smoke and sparks are particles. Web Audio uses camera-relative stereo panning and distance attenuation.

#### Build and capture

From this directory, run `npm ci` and `bash publish.sh`. The repository includes all runtime assets. To regenerate the original model, run `blender -b -P workshop.py` with Blender 4.3.2 before publishing. The generator uses metres, a fixed seed, bevels and per-face texture projection. It writes `textures/workshop.glb` without Draco. Keep the three mesh names in sync with `reconstruction.ts`.

Serve `dist` on port 3000. With Chromium at /usr/bin/chromium, run `node views.cjs pass1` and `node views.cjs pass2`. The baseline needs commit `90fa80f` in local history. The script overrides initial camera values in the browser response only. Both runs use 960 × 620, High, a clean profile and hidden station labels. Animated effects vary. The console reports the mean interval in milliseconds across five animation frames per view. This short software-rendered sample is sensitive to concurrent jobs and shader compilation.

#### Asset credits

The extra maps are [Poly Haven CC0](https://polyhaven.com/license). [Rock Face 03](https://polyhaven.com/a/rock_face_03) supplies diffuse, OpenGL normal, roughness and ambient occlusion. [Rough Wood](https://polyhaven.com/a/rough_wood) supplies OpenGL normal and roughness alongside the existing wood image. To reproduce the resized maps with curl and ImageMagick, run the following from this directory.

```bash
for spec in rock_face_03:diff:rock_diff rock_face_03:nor_gl:rock_nor_gl rock_face_03:rough:rock_rough rock_face_03:ao:rock_ao rough_wood:nor_gl:wood_normal rough_wood:rough:wood_rough
do
  IFS=: read -r asset kind output <<< "$spec"
  curl -fsSL "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/$asset/${asset}_${kind}_1k.jpg" |
    convert - -resize 768x768 -strip -quality 87 "textures/$output.jpg"
done
```

Run `node assets.test.cjs` to verify the GLB structure, mesh names, texture files and bounds. The extra runtime assets total 1,824,308 bytes and the GLB has 15,300 indexed triangles. The minified bundle grew by roughly 70 KiB, including Three's glTF loader. The captures on two virtual CPUs with Chromium SwiftShader measured 2.35 s/frame at the threshold, 3.80 s/frame near the fire and 3.11 s/frame outside on High. Other browser tests shared the CPU. These measurements document the limits of forced High in software and cannot establish native GPU or mobile frame rates. Leave Automatic enabled on software renderers.

### Gallery geometry review

| Original gallery | Updated gallery |
| --- | --- |
| ![Before, including the overlapping wrap and clipped edges](docs/geometry-before.jpg) | ![After, with the same styles and views](docs/geometry-after.jpg) |

[Additional close and oblique views](docs/geometry-detail.jpg) show the short grips, single and twin axe silhouettes, polearm and mace. These are WebGL renders of the game meshes with a fixed camera. The first panel is a straight sword for comparison.

Run `node geometry.cjs /tmp/gallery.jpg` or `node geometry.cjs /tmp/detail.jpg --detail` with Chromium installed after `npm ci`. Each run checks all ten design IDs per family for finite vertices and normals, occupied part slots and grip clearance on swords and daggers. Each ID uses one matching set of accessories. The image sheet shows eight representative views per run.
