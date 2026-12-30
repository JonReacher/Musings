# Ghost Commander and Ghost Studio model library

Both games include the Basic and High assets. The optional export gathers one quality level into a ZIP for use in a glTF 2.0 editor. Each GLB contains its textures. Use vertex colours (`COLOR_0`) when importing.

Start with the six illustrated sheets in **Catalog**. **Index.csv** lists each model by display name, game ID, group, filename and triangle count. It also includes the file size and SHA-256 digest.

## Scenery

The 65 models show one arrangement of each placeable prop at its nearest detail level. Seed 443 supplies a repeatable example on flat ground. The street kit uses the European palette and full pack decoration. The shell crater, firing step and bunker roof include the reshaped ground. Fire sites show the extinguished pit. The placement point is the origin. Foundations, roots and fence posts can extend below zero.

Use the exterior, trim, fittings and interior groups to isolate parts. The casa, posada, bodega, iglesia and tent include rooms. The five European buildings each include a furnished interior in the intact, damaged and ruined versions. **Scenery/scenery.json** gives each model’s width, height and depth in metres, its minimum XYZ corner, mesh count, triangle count and interior flag.

The GLBs use standard materials. The exporter bakes the surface shading into portable textures and separates painted panels by motif. The deployed game adjusts objects to the terrain, varies decoration with the map seed and applies its own lighting, reflections, damage, vision effects and distance cuts. The game’s map files refer to prop IDs and placements.

## Characters

The seven rigs cover Alpha, Bravo, an alpine guard, three Siesta uniforms and the rescued scout. The characters face −Z with +Y up. The six armed examples each have 13 clips. The scout has four. Choose an animation in your editor to play it. Live aiming, recoil and weapon swaps run in the game.

**Characters/characters.json** records the example loadouts, 28-joint skeleton size, clip lengths and track counts. Character triangle counts cover the skinned geometry. Animation props such as the binoculars have separate meshes. **Characters/Previews** shows the idle poses.

## Equipment

**Equipment** holds 53 complete items and **Equipment/attachments** holds 147 detached parts. See **Equipment/README.md** and the JSON catalogs for mounting markers, units, build options and compatible combinations. Dimensions describe the game models.

## Rebuild

Use Node 24 and Chromium. Run the commands from the `ridgeline` directory of the Musings checkout. Set `CHROMIUM` to the browser executable if needed. The tool uses the project’s Playwright installation for WebGL previews. It also runs the equipment and catalog exporters.

```sh
npm ci
npm run export:library
npm run export:library -- --high
```

The first export creates `reports/Ghost-Commander-Basic-Assets.zip`. The second creates `reports/Ghost-Commander-High-Assets.zip`. New exports replace the corresponding generated files in `reports/`. The game pages and saved maps stay untouched.

Each ZIP includes the library scripts under **tools** for reference. They depend on the source game, its operator file, textures, equipment exporters and installed packages. Run the command in the checkout.

The exporter reopens the scenery models and checks the rigs through all motion clips before making the sheets. It checks every GLB against its catalog entry. When adding a placeable type, include it in the scenery sheet groups in `tools/library/sheets.mjs`. See `assets/CREDITS.txt` in the game directory or `CREDITS.txt` in the ZIP for the material and anatomy sources.
