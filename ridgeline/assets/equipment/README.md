# Ghost Commander equipment models

These are editable, unrigged reference meshes. Open the individual GLBs in a 3D editor. The included `equipment.json` lists the dimensions, triangle counts and equipment IDs. No hands or soldier geometry are baked into these models.

## Replace an item

1. From the `ridgeline` directory, run `npm ci` once with Node 24. Run `npm run export:equipment` to regenerate the original references in `reports/equipment/` and a ZIP in `reports/`. This never overwrites your source assets.
2. Keep the reference pivot, scale, sightline and grip position. Export a replacement as a binary glTF 2.0 file under the matching name below.
3. Place **only the replacements** in `ridgeline/assets/equipment/`. Run `npm run build` from `ridgeline/` and open the new `index.html`. The build includes the replacements for offline play. Move a file out of that directory and rebuild to restore the procedural model.
4. Check the model in **Squad setup**, then choose **Motor Pool · Kit practice**. Check aim, reload, movement, switching and the software renderer. The knife is visible during a silent takedown. A mine also appears on the ground after placement.

| Filename | In game | Role |
| --- | --- | --- |
| `carbine.glb` | A7 Carbine | Rifleman |
| `lmg.glb` | M58 Sentinel | Support |
| `sniper.glb` | S90 Alpine | Recon |
| `pdw.glb` | K12 Compact | All Engineers |
| `rocket.glb` | AT launcher | Engineer, Anti-vehicle |
| `heavyrocket.glb` | Heavy AT launcher | Engineer, Anti-armor |
| `grenade.glb` | Grenade launcher | Engineer, Grenadier |
| `mine.glb` | Proximity mine | Engineer, Mines |
| `medkit.glb` | Field dressing | Rifleman |
| `ammo.glb` | Ammo pack | Support |
| `scanner.glb` | Spotting scope | Recon |
| `knife.glb` | Field knife | All soldiers |

## Model contract

- Use metres and glTF's right-handed, Y-up coordinates. Shoulder weapons point along −Z. Their sightline runs along X = 0, Y = 0. Keep the optic open and aligned. The game adds hands, lens, aiming dot, scope overlay, muzzle flash and camera motion.
- Handheld equipment faces +Z, with its origin near the center. The knife handle sits at the origin and its blade extends up +Y. Model the mine face toward +Z. Placement rotates that face upward.
- Export static triangles in one self-contained, uncompressed GLB. Apply instances. Omit skeletons, animation tracks, morph targets, lights, cameras and textures. Use opaque glTF material base colors and/or baked vertex colors. Both renderers use the same color and surface attributes. The supplied references retain per-vertex roughness and metalness in an optional `_SURFACE` attribute. Otherwise the converter reads those properties from the material.
- Name the moving ammunition mesh or its parent **Magazine** on any of the four primaries. Its transform is baked into the reference pose. The game moves this part during reload. Leave it unnamed for a fixed magazine.
- `src/weapon-models.js` defines the procedural shapes, muzzle Z offsets, sight type and handheld poses. `src/models.js` controls the first-person attachment and reload. `src/kits.js` owns the gameplay parameters. Keep the IDs stable for saved squads and multiplayer.
- The existing soldier model, animation data and third-person rifle are unchanged. Future body attachments belong in `src/infantry.js` and `src/rig.js`. The GLBs in this pack are independent of that rig.
