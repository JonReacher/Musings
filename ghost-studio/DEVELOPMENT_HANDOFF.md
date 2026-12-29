# Ghost Studio

[Standalone Studio](index.html) · [Matching Ghost Commander](../ridgeline/index.html) · [Rimrock Pass JSON](examples/rimrock-pass.json) · [Switchback JSON](examples/switchback.json)

Download the Studio HTML from this branch and open it in a desktop browser. It includes the editor, game and assets. Use the matching Commander build for generated maps. Older versions can still play unchanged version 1 files.

## Try the canyon

1. Choose **Open → Rimrock Pass**. This 2 km square has a winding gorge, a tent camp on the valley floor and a village on the eastern rim. The rescue takes place in the central pass. Most of the surrounding terrain is open for editing.
2. Press **3**, click **N** to face north and press **H** to hide the markers. Right-drag to orbit, middle-drag or use **WASD** to pan and scroll to zoom. Press **H** again to restore the clickable overview.
3. Press **2** to return to the map. Choose **V → Prisoner** in the right panel for a close look at the camp. Press **0** to see the whole field again. Right-drag pans a zoomed map.
4. Choose **Playtest → Deploy squad**. Follow the trail north between the rock walls. Free the prisoner between the tents with **E** and continue north past the checkpoint to extraction around the bend. Use **Esc → Back to editor** to return.

To see how much the site work changed the land, open **Terrain**, leave the settings alone and check **Clear paint and manual heights**. Choose **Generate** to inspect the original canyon with the same buildings. **Ctrl+Z** restores the graded sites. The town has a level 22 × 26 m area on a hillside that originally varied by over 12 m. The camp has a level 8 × 14 m area. Individual buildings still fit their own foundations in both versions.

## Make a map

**New** starts a 160 × 160 m rescue. Choose **Terrain** to set a square side of **128, 160, 192, 224, 512, 1,000, 1,500 or 2,000 metres**. The largest playable area is 4 km². Objects, trails and edits keep their world positions. If anything would be cut off, Studio explains what to move or clear. Resizing adds or removes ground around the centre.

Choose **Flat**, **Alpine**, **Rolling hills**, **Highlands** or **Canyon**. The last three vary with the terrain seed. On Flat and Alpine the seed varies painted rock faces. Relief scales the base and feature heights from 50% to 150%. The preview shows up to 160 m at the centre, before paint and buildings. **Generate** keeps existing marks and fixed manual heights unless you check **Clear paint and manual heights**. The separate scenery seed affects prop variations.

### Paint the land

Choose **Paint** and click or drag on the overhead map. Set the radius with the slider or **[ ]**. It ranges from 4 to 32 m on small maps and up to 96 m on maps of 512 m or more. Release to rebuild the contours. **Ctrl+Z** undoes one stroke or generation, **Ctrl+Shift+Z** redoes it. **Preview terrain** hides the colour overlay. Press **3** to inspect the result. On large maps the camera follows the last stroke unless you select an object.

| Colour | Brush | Effect |
| --- | --- | --- |
| Yellow | Hill | Rounded rise |
| Red | Ridge | Higher, steeper crest |
| Blue | Valley | Broad low ground |
| Indigo | Basin | Deeper depression |
| Orange | Cliff | Raised shelf with a steep rock face |
| Purple | Canyon | Channel with steep sides along the drag |
| Teal | Flat, Smooth, Raise, Lower | Local adjustments over the generated surface |
| White | Unpaint | Clears features and manual adjustments, keeping objects |

A new feature replaces earlier paint and manual adjustments under the brush. A cliff blocks sight and fire. Commander still lets squads walk up steep slopes. The 2 m height grid supports one elevation at each point, so it cannot form overhangs or caves.

### Smooth cliff and canyon walls

Choose **Paint → Cliff** or **Canyon**, then set **Wall smoothing**. The change applies to painted walls and the generated canyon across the whole map. You can also set it in **Terrain**. Press **3** to check the rim from the side. Use **Ctrl+Z** to undo the change.

**Natural** rounds the stair steps on diagonal strokes. It also takes effect when you open an existing terrain map, without repainting. **Light** keeps a sharper lip, **Strong** rounds it further and **Off** restores the original wall heights. The setting preserves your paint, manual heights and level sites. Use the **Smooth** brush to soften just one area. Reload the matching Commander build before playing a saved map.

### Make a camp or town site

Start with **Highlands** or an existing rough hillside. Make a few passes with **Smooth** to soften sharp changes while keeping the slope. For a level pad, choose **Flat**, start at the height you want and drag across the site in one stroke. The centre stays level and the edges blend into the hillside. Try a 12 m radius for tents or 25–40 m for a group of buildings. **Raise** and **Lower** taper towards the edge and adjust the centre by 0.25, 0.5, 1, 2 or 5 m per stroke. Check the ground height below the map and the fit of each building in 3D.

## Place objects and share

- Choose **Assets** or press **/** to search. Click the ground to place. **V** selects, drag moves, **R** rotates, **[ ]** resize and **Ctrl+D** duplicates. The inspector accepts X and Z in metres. **F** frames a selection. **?** opens the controls.
- Use **Markers** to position the starts, prisoner, extraction, guards and patrols. Finish open trails and patrols and resolve route warnings. The limit is 640 objects including markers, 20 enemies and 46 trails with 240 points in total.
- **Save** stores the named mission in this browser. Reload Commander on the same site and use **Solo mission → Mission → Deploy squad**. The shared draft can change in another tab. Keep an exported backup.
- For separate files, devices or sites, **Export** in Studio and use **Mission editor → Import → Save → Back → Solo mission** in Commander. Studio reads versions 1 and 2. Generating or using the new brushes upgrades the working copy to version 2. Undo restores the original.
- Imports are limited to **512 KiB**. Co-op needs two updated builds for version 2 and has a separate limit of **165,000 characters** of gameplay data. Studio warns when either limit is exceeded. Unpaint unnecessary manual edits or use a generated base for large areas. A backup of an oversized draft may need to be reduced before import.

## Automatic grounding

Choose **Open → Hillside Check** and press **3** to inspect the vehicles and buildings on the slope.

Place, drag, rotate or resize a prop and the editor fits it to the terrain. Painting and undo also update the fit. Select a prop to see how it sits. **Steep site** is a suggestion to check the result in Playtest. It does not prevent saving or deployment.

- Chalets, barns, chapels and huts sit level at the highest point under their footprint. A stone foundation fills the downhill gap. The inspector shows the drop across the site.
- Casas, posadas, bodegas, iglesias and tents level the ground through the doors and blend it into the surrounding hillside. Touching pads share a terrace. Move or delete a structure to reveal the underlying terrain paint.
- Vehicles pitch and roll with the terrain. The wheels adjust individually. Deep gullies can require unusually long suspension travel.
- Crates, roadblocks and intel cases tilt with the slope. Walls step down the hillside, fences follow the posts, and towers, signs and trees stay upright.

## Developer notes

Read the [current handoff](docs/DEVELOPMENT_HANDOFF.md) for build instructions, test results and limits. Continue with the [architecture](docs/ARCHITECTURE.md), [Commander reference](docs/GHOST_COMMANDER_REFERENCE.md), [roadmap](docs/DEVELOPMENT_ROADMAP.md) and [next-session prompt](docs/NEXT_SESSION_PROMPT.md).
