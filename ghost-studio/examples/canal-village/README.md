# Canal Village

Open **Canal Village** in Ghost Studio under **Open → Environment packs**, or open `Canal-Village.html` in a desktop browser. Select **Playtest**, choose a **Scenario** on the briefing screen and select **Playtest** again. Use WASD and the mouse to move and look around. Press E to start a search and stay near the objective until it finishes. Esc pauses the game.

![The south approach and the lanes beyond it](overview.jpg)

## From the jungle to the north clearing

Both squads insert in the south woods. Follow the dirt trail north as it bends right around the rocks. The covered walkway at the tree line leads into South Steps. The extraction clearing is about 470 m north of insertion, beyond the Red Cut. Look for the dirt trail leading away from the paving. The route through the village depends on the scenario.

| Scenario | Assignment |
| --- | --- |
| **1 · Paper Trail** (default) | Find the ledger at South Steps, search the long hall in the old village and recover the radio codes before heading north. |
| **2 · East Bank Blackout** | Retrieve the watch list at the Kilns, hold Tin Row for the transmission and search the dock office. Press O to cycle night vision, thermal and normal sight. |
| **3 · West Bank Sweep** | Look for the boat register at Ropewalk, clear the hall at Blue Bend and retrieve the manifests in the northern yards. |
| **0 · Classic** | Explore without opposition, free the prisoner in the original village and escort them through the maze to extraction. |

[Field map](map.jpg) · [Skyline](skyline.jpg) · [Insertion](spawn.jpg) · [South gate](gate.jpg) · [Timber doorway](doorway.jpg) · [Footbridge](canal.jpg) · [Raised street](steps.jpg) · [Old village](old.jpg) · [Way out](exit.jpg) · [Studio](studio.jpg)

The 512 × 512 m map has a roughly 378 × 383 m settlement with eight named quarters around the original centre. The outer lanes weave between 691 timber houses, 293 corner shops, 48 halls and 72 covered stalls. Try cutting through a house when the next street is watched. The 19 raised walks have ramps at both ends and cross streets underneath. The new canals have 90 bridges and 111 ramps out of the water. The character ducks under low planks automatically. Face the bank and use **Vault** (Space by default) where there is a clear landing.

Sheet metal blocks movement and sight. Bullets pass through it in either direction, losing 20% of their speed per sheet. Timber walls and plank decks still stop rounds. Squad pathfinding uses a single level at each location and favours bridge decks. Companions may take a different route when you wade or climb.

## Settings and drafts

The standalone briefing defaults to **Smooth**, which tries hardware rendering and adjusts internal resolution. **Low power** reduces the pixel budget. **My settings** uses the preferences saved in the pause menu. Switching presets leaves those preferences intact. This large scene is demanding at full resolution on the software renderer.

The standalone keeps the existing `canalVillage` browser storage keys, separate from the main Studio. Reuse the same browser profile and location for local settings and edits. Untouched 128 m and 256 m starter drafts open on the new map. If a custom draft is still open, save it before selecting **Open → Environment packs → Canal Village**. `original.json` and `previous.json` identify those two unmodified starters. Older edited drafts keep their footprint. The 256 m version still uses the legacy scenery from `districts.json`.

## Editing and rebuilding

Use the accompanying Studio build. The mission JSON references the bundled site. Jungle props, terrain brushes, routes, mission markers and operations are editable in Studio. The buildings and canals form a fixed site. Keep the settlement floor at its original grade. Edit `settlement.py` to change streets, waterways, crossings and building placement, and `kit.py` for the source mesh cuts and navigation masks. `core.py` repairs the original centre and provides the street grades.

Run from the repository root with Node 24 and install dependencies once with `npm --prefix ridgeline ci`. The prepared assets are included. To regenerate them, run the following command with NumPy, Pillow and the original GLB. The source hash is checked before reading the mesh indices.

```sh
site=ghost-studio/examples/canal-village
python3 -B "$site/bake.py" /path/to/slum_area_village_lowpoly.glb
```

One source unit is 0.84 m. The bake rebuilds `site.json`, `atlas.webp` and `settlement.json` under `ridgeline/assets/canal-village/`. The old `districts.py` generator is unused by the new site.

Studio and Commander use [village-framing.js](../../../ridgeline/src/village-framing.js) to fit timber to exposed panel edges and openings after the cuts. The trim is visual. Player movement and shots still use the underlying triangles, so the doorway clearances stay the same. [canal-village.js](../../../ridgeline/src/canal-village.js) identifies tin separately from boards on the shared texture atlas.

To revise the mission, edit `recipe.json`, build to a fresh path with `node ghost-studio/level.mjs build "$site/recipe.json" -o village-revision.json` and review the result before replacing the template.

```sh
site=ghost-studio/examples/canal-village
mission="$site/canal-village.json"
node ghost-studio/level.mjs verify "$mission"
node ghost-studio/level.mjs validate "$mission"
node --test ghost-studio/test-canal-village.mjs ridgeline/tests/village-traversal.test.js ridgeline/tests/visibility.test.js
for op in 1 2 3
do
  node ghost-studio/level.mjs walk "$mission" --operation "$op"
  node ghost-studio/level.mjs walk "$mission" --operation "$op" --coop
done
node ridgeline/tests/check-mission-coop.mjs "$mission"
npm --prefix ridgeline run build
node "$site/standalone.mjs" Canal-Village.html
npm --prefix ridgeline run build:qa
python3 -B ghost-studio/headless/browser.py "$mission" --operation 1 --coop --interact --out village-shots --views map,aerial,spawn,objective-1,street
```

The controlled walks disable hostiles to test objectives and extraction. The two-profile test uses an ordered in-memory channel. Test combat difficulty and live network play separately.

## Source

[Slum Area Village Lowpoly](https://sketchfab.com/3d-models/slum-area-village-lowpoly-b6877a2e54b844c5b96bc5eab80f2512) by [00amza](https://sketchfab.com/00amza), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include scale, alignment, restored roofs and walls, cut doorways, continuous paving, ramps, canal banks, reuse and rearrangement of meshes and textures, collision, navigation and map outlines.
