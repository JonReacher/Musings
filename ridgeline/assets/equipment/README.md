# Ghost Commander equipment library

Open any GLB directly in a glTF 2.0 viewer or 3D editor. These are original game meshes. The proportions, mounting points, lens sizes and surface details suit the game's camera and character poses. Dimensions in the manifests describe the artwork.

## Contents

- **equipment.json** lists the 53 assembled models. Look up an ID for the filename, display name, triangle counts, bounds and grip poses. Each firearm also records its issue build and compatible part IDs.
- **attachments.json** lists each standalone optic, muzzle device, foregrip, bipod, rail device and ammunition model. Each entry includes the IDs of compatible platforms. A magazine or belt is listed per platform because its pose and shape can differ.
- **attachments/** contains the detached pieces, centred for inspection. Use the named nodes in the assembled GLBs for the mounted positions. Irons and integral parts are built into the issue setup. Finish options are applied in game.
- The root GLBs use the issue configuration. Each file includes the solid equipment and its marker objects. The character, gloves, projected reticles, lens reflections, firing effects and game animation are separate.

The source catalog in `src/arsenal.js` defines gameplay and compatibility. Run `npm ci` once with Node 24 in the game folder containing `package.json`, then run `npm run export:equipment` to create `reports/equipment/` and `reports/Ghost-Commander-Equipment.zip`. The exporter reimports every GLB and checks the triangle counts and wrist transforms. Run `npm run export:catalog` for the visual sheets. Those use the in-game studio renderer.

## Asset quality

The original export commands still produce **Basic**. Add `--high` before any other options to use the same High finishes as the Armory. They retain the same geometry, named mounts, grip poses and moving parts.

```sh
npm run export:equipment -- --high
npm run export:catalog -- --high
npm run export:equipment -- --high --build carbine optic=g33 finish=woodland
```

High exports use `reports/equipment-high/`, `reports/Ghost-Commander-Equipment-High.zip`, `reports/builds-high/` and separate `-High.jpg` sheets. Both versions can be kept together.

## Export a configured build

To get one assembled model with your own fittings, use the same command with `--build`. The examples below show how to list the models, inspect the Mk 18’s choices and export a complete preview. Run them from the game’s source folder.

```sh
npm run export:equipment -- --list
npm run export:equipment -- --list mk18
npm run export:equipment -- --build mk18 preset=patrol finish=desert
```

Use a model ID or an existing `buildKey` from the JSON file. The tool starts with that build, applies an optional preset, then applies any settings for `optic`, `muzzle`, `under`, `rail`, `feed` or `finish`. The Armory’s compatibility rules also apply here. The exporter rejects unknown choices and repeated slot names.

Look in `reports/builds/` for the GLB and a JSON description with the same name. The filename records the final configuration. Running the same build again replaces that pair and leaves the main equipment archive intact. The file includes the fitted parts and the wrist markers. Woodland and Desert builds embed a PNG of the selected pattern with UVs for the painted surfaces.

These configured GLBs are for use in a 3D editor. To select the same setup in a mission, equip the parts in the Armory. The game’s optional override importer expects the untextured issue files described below.

## Model IDs

Filenames use the exact lower-case ID plus `.glb`.

| Collection | IDs in roster order |
| --- | --- |
| Rifleman | `carbine` (M4A1), `mk18`, `hk416`, `m16`, `scar`, `m7`, `bren`, `aug` |
| Support | `lmg` (M249 Para), `m240`, `mk46`, `mk48`, `m27`, `m250`, `mg5`, `negev` |
| Recon | `sniper` (Mk 13 Mod 7), `mk22`, `l115`, `mk12`, `m110`, `mk20`, `ebr`, `m107` |
| All four Engineer kits | `pdw` (MP7A2), `mp5`, `sd`, `ump`, `p90`, `apc`, `m1014`, `rattler` |
| Sidearms | `m17`, `g19` (Mk 27 Mod 2), `m9`, `mk23`, `five`, `p226` |
| Enemy patrol | `ak47`, `ak74`, `aks`, `rpk`, `pkm`, `svd` |
| Specialist equipment | `rocket` (M136 AT4), `heavyrocket` (M3 MAAWS), `grenade` (M32A1 MGL), `mine` (M86 PDM) |
| Support equipment | `medkit`, `ammo`, `scanner` |
| Bayonets | `knife` (OKC-3S), `6kh5` (patrol) |

## Editing a reference

1. Keep the original pivot, scale and sightline. Use metres and glTF's right-handed, Y-up coordinates. Shoulder weapons face −Z. Keep the sight open along X = 0, Y = 0. Handheld equipment faces +Z with its origin near the centre. The blade extends along +Y from the hilt. The mine rotates face up when placed.
2. Preserve any moving groups. Edit the optional grip markers to suit the new silhouette. Export static triangles to one self-contained, uncompressed GLB with the original name. Apply instances and omit animation tracks, armatures, morph targets, cameras, lights and textures.
3. Use opaque material base colours, baked vertex colours or both. The supplied files carry roughness and metalness per vertex in `_SURFACE`. The importer falls back to the material's properties when that attribute is absent.
4. Place only the replacement root GLBs in `assets/equipment/`. Run `npm test` and `npm run build`. Rebuilding embeds the replacement in the standalone `index.html`. Move the replacement outside that directory and build again to restore the generated version.
5. Open **Squad setup → Armory** and inspect the issue build. In **Motor Pool**, check the grip, sight, reload, weapon switch and melee animation with each renderer. Check the wrist through a complete reload and the mine after placement.

An override replaces the assembled issue mesh in the close views. Customised builds and field characters continue to use the modular geometry in `src/weapons/` and `src/weapon-models.js`. Edit those builders to change every configuration. The first-person moving feed cover, belt motion and flip mechanism use the native modular meshes. Keep source IDs stable for saved squads and co-op.

## Animation groups and wrist markers

Names are case sensitive. The importer bakes transforms into the resting pose. Meshes below each recognised group share its movement. The remaining visible geometry merges into the body.

| Node | Purpose |
| --- | --- |
| `Magazine` | Moving ammunition, including the separate belt box or shell |
| `Slide` | Reciprocating pistol assembly, including a mounted optic |
| `Bolt` | Precision rifle action |
| `Cylinder` | Rotating M32A1 drum |
| `GripRight` | Trigger hand, knife hand or right palm |
| `GripLeft` | Support hand or left palm |
| `GripReload` | Support hand as it takes the magazine |

Grip markers are optional, uniquely named empty leaf objects. Translate each marker to the centre of the grasp and rotate it to adjust the wrist. Leave its scale at one. You may parent `GripReload` to `Magazine`. The build reads the marker in the resting pose and the hand follows the moving magazine once. Omitted markers retain their native poses. The manifest stores each pose as XYZ position followed by an XYZW quaternion.
