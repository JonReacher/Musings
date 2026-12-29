# Ghost Studio

[Standalone Studio](index.html) · [Matching Ghost Commander](../ridgeline/index.html) · [Lantern Pass](examples/lantern-pass.json) · [Relay Station](examples/relay-station.json) · [Pine Hollow JSON](examples/pine-hollow.json) · [Rimrock Pass JSON](examples/rimrock-pass.json) · [Switchback JSON](examples/switchback.json)

Download the Studio HTML and open it in a desktop browser. It includes the editor, game and assets. Use the matching Commander build for environment settings, intel missions, generated terrain, missions with more than 640 objects or files over 512 KiB.

If your browser blocks local HTML, run `python3 -m http.server 8000 --bind 127.0.0.1` from the folder containing both apps. Open [Studio](http://127.0.0.1:8000/ghost-studio/) and [Commander](http://127.0.0.1:8000/ridgeline/) on that computer. For an offline download, extract the entire ZIP first.

## Play the new missions

**Open → Lantern Pass → Playtest → Deploy squad** starts a night rescue. Follow the lit path north. Wait for one of your soldiers beside the scout, then press **E** and stay near the scout for two seconds. Lead the scout north and stay together in the green circle for 1.5 seconds. **O** cycles through night vision, thermal and normal sight. **Esc → Back to editor** returns to the draft.

**Open → Relay Station** starts in daylight. Follow the central road north with your team. Press **E** by each gold case and cover a teammate for three seconds. A watching guard can interrupt a search. Use **Tab** for the tactical map and **Z** to zoom. You can also send a pair to a case with a final **Recon point**. Collect all three files in any order, then stay in the green circle for 1.5 seconds.

## Set the objective and conditions

1. Choose **Mission**. Select **Rescue · Solo release**, **Rescue · Team release** or **Collect intel**. Solo release allows one soldier to free the prisoner. A team release or search can use an AI teammate in single player. Set the initial fire orders. **Return fire** helps the squad stay quiet.
2. Choose **Day** or **Night**. With **Automatic night lights** on, supported buildings, roads and checkpoints light up after dark. Turn this off for a blackout. Set **Exposure** from 60 to 140%. **Visibility** accepts 0 for the usual haze or a whole distance from 25 to 500 m. Fog removes 95% of remaining contrast at that distance. These settings leave AI sight and thermal optics alone. Choose a **Sky** and a wooded or open **Horizon** independently of the terrain.
3. **Preview in 3D**, then select a marker on the right to frame it. Use the wheel to get closer in fog. **Reset** restores environmental defaults. **Cancel** discards the preview. **Apply** changes all settings in one undo step. A player or co-op host can still choose the time at deployment.
4. **Apply** before placing objects. Select a marker or a patrol endpoint on the right to find and move it. Alpha starts solo. Bravo joins in co-op. Keep both approaches clear. If a route fails, use **Locate**, move the pin or obstruction and check it again. An incomplete draft can be repaired before saving, exporting or testing.
5. For intel, search the asset library for **Intel case**. Place three. The first three in the file become A, B and C. Rotating a case moves its gold search point. Leave 1.5 m clear in front, room for two soldiers and more than 6.7 m between search points. Extra cases are scenery. Deleting an active case can promote a later one. The prisoner marker stays in the file for switching back to rescue.

If a case tilts into its own approach on a hill, try rotating it. If that fails, move to flatter ground or use **Flat** to level a pad for the case and its search team. Near the boundary, turn the search point inward.

**Open** also offers editable versions of the Four Pines and Motor Pool practice maps. The full Siesta Village operation and Sierra Seca range run in Commander.

## Compare Basic and High

Choose **Asset quality** below **Mission**. **High** is the default and includes detailed buildings, interiors, vehicles, plants, props and surface finishes. **Basic** keeps the original assets and uses less memory on dense maps.

Switch levels with **3D** open to compare the same view. All 27 library thumbnails update, and the next playtest uses that level. Camera position, selection, undo history and mission data stay intact. The 2D plan uses the same symbols and footprints for both levels.

Commander uses **Settings → Display → Asset quality**. Both pages read the preference on startup when served from the same origin. With downloaded files, browser storage can be separate. For a temporary comparison, use [Basic](index.html?assets=basic) or [High](index.html?assets=high).

## Try Pine Hollow

Choose **Open → Pine Hollow** for an editable rescue on a 192 m hillside. Press **3** to orbit with the right mouse button and **2** to return to the map. Choose **Playtest → Deploy squad**. Walk north along the main trail, press **E** beside the prisoner inside the canvas tent and continue through the opposite door to the green extraction zone. Wait for the prisoner to join you. **Esc → Back to editor** returns to the draft.

## Paint or erase one asset type

1. Choose **Assets**, then a thumbnail such as **Pine**. The right panel offers **Place**, **Paint** and **Erase** for each of the 27 environmental assets. This works on the map and in 3D.
2. Choose **Paint**. Set **Radius** and minimum centre **Spacing** in metres. The size buttons change the asset itself. For low ground cover choose **Thicket → Low ground cover · 55%**. Green dots preview placements. The brush leaves space for other objects, trails, patrols, doors and mission markers. Use **Place** for precise manual placement.
3. Choose **Erase** on the right to remove only the chosen type. Red crosses mark centres inside the brush. All sizes and rotations of that type match, including hand-placed and scattered objects. Other kinds, trails and markers stay. **Erase one** on the left is the general single-object tool.
4. Click or drag. Release to commit the entire stroke, or press **Esc** during the drag to cancel it. In brush mode, **X** switches Paint and Erase and **[ ]** adjust the radius. **Ctrl+Z** undoes one stroke. **Ctrl+Shift+Z** redoes it. Choosing another asset returns to Place.

The count under the view covers environmental assets only. Change **Warn at** to set a personal warning in this browser. The default is **640** and **0** switches it off. Reaching it turns the count amber. You can continue placing, painting and scattering. Very dense scenes can slow drawing or exhaust memory. Export a backup before large passes.

## Populate an area

1. Choose **Populate** and try **Pine forest**, **Rocky scrub**, **Desert wash**, **Palm grove** or **Low ground cover**. These mixes use existing Commander assets. Low thickets conceal crouching soldiers. Background grass stays automatic.
2. Click the map to move the circle, drag from its centre to set the radius, enter X and Z, or choose **Whole map**. **F** frames the area. Choose a scatter seed to reproduce a layout on the same starting map.
3. Set density per 1,000 m² or enter a **Target count**. Moving the density slider returns to automatic counts. Above 5,000 requested plants, choose **Generate preview** when ready. You can cancel or change settings while Studio looks for sites. Spacing, asset footprints, maximum slope and protected areas can reduce the number that fit. Turn off **Avoid manual grades** to allow planting on hand-shaped terrain.
4. Check the proposed mix, total and route status. Press **3** to inspect the actual scenery and **2** to adjust the circle. **Cancel** discards it. **Apply** adds all the proposed plants in one undo step.
5. To remove a batch later, use **V**, select an unchanged member and choose **Remove batch**. Confirm the count. Items with a changed transform or extra author notes stay. Use the asset eraser for a smaller area.

On a 2 km square, the default density requests 72,000 plants across the whole field. For a first pass, try **Target count → 1500** and use smaller circles or the brush near the route. If you see **Temporary draft**, download the working draft before closing the tab. A valid mission also has **Export**.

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
- Use **Markers** to position both starts, the prisoner, extraction, guards and patrols. Finish open trails and patrols and resolve route warnings. A rescue supports 20 enemies and 46 trails with 240 points in total.
- Use **Stamp** for more copies with the same scale and rotation. Select a wall, fence or roadblock and use **Extend** to add an aligned span. Check red overlaps and blocked doors, amber slopes over 25° and the five-metre approach arrows in either view.
- **Save** stores the named mission in this browser. Reload Commander on the same site and use **Solo mission → Mission → Deploy squad**. The shared draft can change in another tab. Keep an exported backup.
- For separate files, devices or sites, **Export** in Studio and use **Mission editor → Import → Save → Back → Solo mission** in Commander. Studio reads versions 1–3. Scenery edits retain the version. Generating terrain on a version 1 map upgrades it to version 2. A custom environment or intel objective upgrades the working copy to version 3. Undo restores the original. Rename conflicting custom fields in a separate copy before upgrading.
- Both editors export complete JSON. For files over **512 KiB**, confirm **Open file** before import. If browser storage fills, keep the exported file. In either editor, **Playtest → Deploy squad** plays a valid draft directly, even when it is too large to save in the browser.
- Co-op has a separate transfer allowance of 66,000 UTF-16 code units for version 1 and 165,000 for versions 2 and 3, counting compact gameplay data. Studio warns if a mission exceeds it. Use fewer objects or manual terrain edits to share online. Keep both players on matching builds.

## Automatic grounding

Choose **Open → Hillside Check** and press **3** to inspect the vehicles and buildings on the slope.

Place, drag, rotate or resize a prop and the editor fits it to the terrain. Painting and undo also update the fit. Select a prop to see how it sits. **Steep site** is a suggestion to check the result in Playtest. It does not prevent saving or deployment.

- Chalets, barns, chapels and huts sit level at the highest point under their footprint. A stone foundation fills the downhill gap. The inspector shows the drop across the site.
- Casas, posadas, bodegas, iglesias and tents level the ground through the doors and blend it into the surrounding hillside. Touching pads share a terrace. Move or delete a structure to reveal the underlying terrain paint.
- Vehicles pitch and roll with the terrain. The wheels adjust individually. Deep gullies can require unusually long suspension travel.
- Crates, roadblocks and intel cases tilt with the slope. Walls step down the hillside, fences follow the posts, and towers, signs and trees stay upright.

## Developer notes

Read the [current handoff](docs/DEVELOPMENT_HANDOFF.md) for build instructions, test results and limits. Continue with the [architecture](docs/ARCHITECTURE.md), [Commander reference](docs/GHOST_COMMANDER_REFERENCE.md), [roadmap](docs/DEVELOPMENT_ROADMAP.md) and [next-session prompt](docs/NEXT_SESSION_PROMPT.md).
