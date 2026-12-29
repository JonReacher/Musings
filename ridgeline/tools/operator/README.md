# Ghost Commander character assets

The GLB carries a display carbine for standalone character viewers. In the game, `src/field-weapons.js` replaces its rigid weapon and magazine with the selected Armory configuration at three detail levels. The loaded weapon follows the wrist, magazine and action bones. A sidearm rides in the holster or the slung primary follows the pack at the two closer levels. Patrols carry their assigned weapons.

Use **Weapon** in the inspector to check the roster with a different firearm. The separate [equipment guide](../../assets/equipment/README.md) describes the editable weapon GLBs and first-person grip markers.

The shipped [GLB](../../assets/alpine-soldier.glb) is the source for both the playable single-file game and external character viewers. The regular Node build reads the checked-in GLB. It does not require Python or fetch any models.

## Rebuild the GLB

Run these commands from `ridgeline/` in a checkout containing the sibling `browser-game-character/` folder. The authoring tools were tested with Node 24, CPython 3.12 and the pinned Linux x86-64 wheels.

```sh
npm ci
python3 -m venv /tmp/ghost-operator
/tmp/ghost-operator/bin/python -m pip install -r tools/operator/requirements.txt
/tmp/ghost-operator/bin/python tools/operator/build.py
npm test
npm run build
```

The exporter reads the CC0 head and skin from [the repository's base human](../../../browser-game-character/browser-game-character.glb). It generates clothing, equipment, hands, cloth patterns and insignia locally. It then calls Node to sample the same controller used in a mission. Regenerate the GLB when changing the character meshes or controller so external viewers see the updated movement. For a quick iteration, pass `--samples 16 --output /tmp/operator.glb`. The default samples 80 short rays per vertex for contact occlusion.

## Inspect the asset

Use a glTF 2.0 viewer. Coordinates are metres, +Y up and −Z forward. Both scenes open in an idle pose. Each scene has its own skeleton and high-detail mesh. The two reduced meshes are linked with `MSFT_lod`. Viewers without this extension display the full mesh.

| Scene | Available clips |
| --- | --- |
| Operator | Idle, Walk, Run, Crouch, Creep, Aim, Low aim, Down, Reload, Vault, Melee, Optics, Medic |
| Scout | Scout idle, Scout waiting, Scout walk, Scout run |

Select the scene matching the clip. In Three.js use `gltf.scenes[0]` for the operator and `gltf.scenes[1]` for the scout. Give that scene to the animation mixer so it also finds the hand-held objects. Walk cycles play in place. The game supplies terrain, translation, obstacle clearance and elevation during a vault. The external viewer shows the body motion on a level reference plane. In a mission the solver also responds to slope, stride length, direction of travel, action interruption and aim elevation. The gameplay simulation controls collision, sight height, projectiles, shot times and interaction progress.

## Check the game renderers

For interactive review, run `npm run build:inspector` and open `tests/inspector.html`. The viewer starts with a crouched rifleman on First Light. Use the roster, action and camera controls to check the silhouette, face, equipment and transitions. Walk and sprint play in place. **Vault** crosses a fence on First Light, turns and crosses back on the same route. Use **Pause** to inspect a pose, **1×** to cycle through playback speeds and **Rotate** to orbit the character. While paused, press **Step** or the period key to advance 1/60 of a second. The arrow keys change the angle by 15 degrees and **H** toggles the controls. Append `?backend=cpu` or `?backend=gpu` to request a specific renderer. The viewer uses High quality and a fixed lens for close inspection. It is excluded from the game bundle.

Install Python Playwright and Pillow for captures. Set `CHROMIUM` if Chromium is outside `/usr/bin/chromium`. The QA build exposes a local test harness and the shipped build omits it.

```sh
npm run build:qa
python3 tests/character-browser.py --backend gpu --poses idle,crouch,low,creep --angles 0,42,90,180 --elevation 10 --field
python3 tests/character-browser.py --backend cpu --quality native --poses idle,crouch,low,creep --angles 0,42,90,180 --elevation 10 --field
python3 tests/character-browser.py --folder reports/portraits --teams alpha,bravo,guard,scout --poses idle --angles 0,45,90 --crop head
python3 tests/character-browser.py --folder reports/handoffs --backend gpu --angles 35,90,-55 --poses reload,melee,optics,medic,vault --phase .5
npm run test:browser
```

The capture tool stops the game clock, poses one unit, checks its bounds and saves individual PNGs, a contact sheet and a JSON summary in the selected folder. Omit `--field` for a neutral backdrop. Use `--phase` from 0 to 1 to inspect stride or action progress, and `--lod 1` or `--lod 2` to inspect the reduced meshes. The inspection lens is independent of the gameplay field of view. Measure frame rates on the packaged route described in [the performance audit](../../PERFORMANCE.md).

### Check the standing proportions

Choose **Ready** in the inspector. To compare the front, profile and back at the same elevation, run the following after `npm run build:qa`.

```sh
python3 tests/character-browser.py --backend gpu --poses idle --angles 0,90,180 --elevation 8 --width 720 --height 1380
```

The front-view check in `tests/motion.test.js` measures from the helmet crown to the average of both soles. The helmet spans about 12% of this height, the elbows 39% and the belt 19%. The inseam starts about 55% down the figure, the knees sit around 72% and the exposed boots account for about 14%. The check uses the posed vertices at all three detail levels and excludes the weapon from the arm span.

## Asset and renderer contract

- `uniform.py`, `head.py`, `equipment.py`, `carbine.py` and `props.py` build the geometry. `mesh.py` assigns material channels, generates normals, shades edges and packs at most two normalized byte weights per vertex. Rigid vertices use a fast path in `src/rig.js`.
- The first 22 bones follow the field rig's joint order. The left and right upper arms measure 310 mm, the forearms 272 mm, the thighs 475 mm and the shins 443 mm. The wrist, eye and foot anchors stay aligned with the grips, sights and ground contacts. The weapon, removable magazine, two kneecaps and two elbow pads follow. The hinge helpers use the midpoint of the adjacent joint rotations, so a hard guard retains its shape on a bent limb.
- `textiles.py` packs a 1024 × 1024 JPEG into four tiles for camouflage, portrait, insignia and canvas. The game splits the tiles and creates two additional camouflage dyes. This gives each page its own mip chain. Each triangle uses one page in both renderers.
- Every detail level has adjacent body and equipment primitives. They share one index buffer after decoding. The first six meshes are the operator and scout levels in order. Named rigid accessories follow. `_KIT` stores the dye channel, a spare exposure byte, roughness, and a final byte combining three page bits with five metalness bits. The build's second lighting pass writes the exposure byte in place.
- `motion.mjs` samples `src/motion.js` and `build.py` converts the resulting skin matrices into parent-local glTF tracks. `pack-uniform.mjs` leaves those clips in the downloadable asset and drops them from the embedded copy. The game poses each character directly. The packer uses Meshoptimizer to create a second close-range index stream for software rendering. It retains the original bind positions and protects eyes, patch edges and garment boundaries.
- WebGL uses 42,598 / 5,460 / 1,096 triangles for the equipped body and 25,120 / 3,594 / 740 for the scout. The software renderer uses 16,158 and 9,922 triangles for the respective near meshes. Separate handheld props and effects add draws as needed. If Automatic switches from WebGL to software mid-mission, it exchanges the near buffers and keeps each actor's pose, equipment and stride.
- Before compression the build separates geometry streams into byte planes and stores the difference between adjacent entries. This reversible step applies only to the embedded game and inspector. Browsers with raw deflate support can unpack the model and prepare the texture pages in the menu. Immediate deployment and older browsers use the bundled decoder.
- WebGL renders the nearest characters into a directional depth map. Above the Performance preset, WebAssembly projects each nearby actor’s smallest mesh into a 64 × 128 shadow mask. A small grid follows the slope, and the silhouette fades to the ordinary contact shadow at nine metres. Both renderers place a separate contact patch under the supporting part of each boot.
- When the renderer selects a detail level, it considers vertical resolution, lens angle, preset and the previous level. Aiming through optics restores detail at range. Positions and normals are writable per actor. Shared geometry data, dyes and texture pages are reused across the roster. Facial variations and blink state follow the unit ID.
