# Ghost Studio

For Project Inferno, choose **Open → Ember Square → Playtest** to enter a burning avenue under shellfire. See the [Effects and Battlefield guide](../ridgeline/PROJECT_INFERNO_PART3.md) and [three playable examples with recipes](examples/inferno/README.md).

[Standalone Studio](index.html) · [Matching Ghost Commander](../ridgeline/index.html) · [Iron Junction](examples/iron-junction.json) · [Belfry Crossing](examples/belfry-crossing.json) · [Cinder Lane](examples/cinder-lane.json) · [Lantern Pass](examples/lantern-pass.json) · [Relay Station](examples/relay-station.json) · [Pine Hollow JSON](examples/pine-hollow.json) · [Rimrock Pass JSON](examples/rimrock-pass.json) · [Switchback JSON](examples/switchback.json)

Download the Studio HTML and open it in a desktop browser. It includes the editor, game and assets. Use the matching Commander build for operations, scenery packs, environment settings, intel missions, generated terrain, missions with more than 640 objects or files over 512 KiB.

If your browser blocks local HTML, run `python3 -m http.server 8000 --bind 127.0.0.1` from the folder containing both apps. Open [Studio](http://127.0.0.1:8000/ghost-studio/) and [Commander](http://127.0.0.1:8000/ridgeline/) on that computer. For an offline download, extract the entire ZIP first.

## Create or revise a mission from a recipe

See the [Level CLI quick start](AGENTS.md) and [three production examples](examples/production/README.md). Open the **mission** JSON in Studio. Use the editor normally and export a separate copy after changes. Level CLI can update unaffected groups on that copy. Keep the authoring file and recipe together. A runtime-only export loses the tracking data.

## Play five operations in Iron Junction

Choose **Open**, type **Iron Junction**, press **Enter** and choose **Playtest**. In the briefing, select a scenario, enter a mission seed and press **Enter** to preview it. **Roll** chooses a new seed. Both choices are for this deployment. Set a permanent default in **Operations**.

For a first run, leave **Paper Trail** on **42**. Deploy, face north and walk straight up the street with **W**. Stop at A, press **E** once and stay near the dispatch desk for three seconds. Go through the front door of the warehouse, hold the floor for five seconds and leave by the opposite door. Stay inside the northern pickup zone for two seconds. **Tab** shows the map. Press **Esc** to restart, retry a solo stage, roll a seed or return to the editor. Stage retries restore that moment’s squad, timer, weather, arrivals, damage and ammunition. Leaving the run discards its checkpoint.

| Scenario | Another way to play |
| --- | --- |
| Paper Trail | Try seed **0** for a night insertion with a different desk and patrols. Visit the purple bonus marker at the west aid station before the desk to bypass the warehouse fight. |
| Anchor Watch | Set up inside the warehouse. The second pair arrives for the counterattack. Keep control for 48 seconds, then take either gate. |
| Cold Iron | Find the marked carrier. Fire a suitable rocket or approach the marker, press **E** and wait six seconds. Detection adds a survival stage before pickup. |
| Twin Signals | Search the church and secure the factory. Partners can split these tasks. Meet in the warehouse, start the transmitter and hold it. Taking the yard lookout early avoids a later sabotage task. Extract together. |
| Last Freight | On Veteran, keep a small team alive for 95 seconds or cross town to call for help at the market. |
| Classic | Escort the prisoner from the warehouse with the original rescue rules. The seed applies only to operations. |

## Make another scenario

1. Open **Operations** on a playable map. Choose a template or duplicate an operation. **Rules** sets its name, short briefing, difficulty, time limit, time of day and fog. Zero seconds leaves the mission untimed. A timed route that would be too short gets a longer budget in the briefing.
2. Choose **Starts & exit** or a task. Press **Place** in Map or 3D and click a clear centre. Drag outward for a radius of up to 40 m. Radius 0 fixes the point. **Alternate** adds a second area for the seed to choose from. Drag markers to adjust them. Press **Frame** to centre the selected one.
3. **Forces** sets the loadout, second pair, vehicles, enemy mix and population. **Enemies** adds individual posts or patrols. Set deployment or a stage, delay and trigger. A **2P** post only appears in a two-player match. Incoming guards wait if their approach is occupied, directly exposed at short range or the live cap is full. Each post arrives once.
4. Choose a stage and add tasks. **All** requires every non-bonus task. **Any** offers alternate ways to advance. A task can unlock after an earlier task. Finish a bonus before the stage ends. Later stages can check detection or any earlier bonus and change the fog. Visibility **−1** keeps current conditions, **0** restores normal haze and **25–500** sets visibility in metres. Fog affects the view only.
5. A squadmate can secure, hold or defend a point. **Secure** needs the zone clear of guards, **Hold** needs a friendly present and **Defend** accumulates uncontested time. After occupation, ten seconds of exclusive enemy control loses a required defense or resets a bonus or alternate defense. Leaders perform searches and sabotage. For **Disable vehicle**, mark a walkable spot within 12 m of the target. The nearest truck or carrier stays in the field even when other vehicles vary. Vehicles remain stationary.
6. Compare **Edit areas** with **This seed**. **Co-op** previews Bravo and extra posts. Use **Locate** to fix an invalid marker. Keep both the classic mission and every scenario playable. **Apply** records the operation changes in one step. **Cancel** discards them. Save or export the whole map.
7. To play with a friend, save in Studio, load the same library in Commander and host **Online co-op**. If the two apps have separate storage, import and save the exported JSON in Commander first. The host selects the scenario, difficulty and seed. Reconfirm readiness after changes. Both players share objectives. All standing leaders must gather for extraction. The host can replay the same seed.

## Play one town by day and night

Choose **Open**, type **Belfry** and press **Enter**. Select **Playtest → Deploy squad**. Move north with **W** past the abandoned car. Follow the street through the main doors of the church. Wait for a teammate beside the prisoner, press **E** and cover the release for two seconds. Continue through the rear door and stay with the prisoner in the green extraction circle for 1.5 seconds.

Return to the editor, choose **Playtest** again and set **Time of day → Night** in the briefing. The same streets now have burning ruins, glowing interiors, moving embers and a lit skyline. This override leaves the authored daylight default intact. To make night the default, change the time in **Mission** or **Packs** and press **Apply**.

### Watch the embers in Studio

1. Choose **Open → Cinder Lane**. Press **3** for the perspective view.
2. Choose **Find fire → Play fire**. Watch hot fragments lift above the market windows. Use **H** to hide the markers.
3. Select **Pause fire**. Orbit with the right mouse button or zoom with the wheel to inspect a trail against the smoke. The same moment stays frozen.
4. Select the numbered fire button to move to the next blaze. On this map the sixth view faces the burning car and the eighth goes inside the factory. Press **0** to reset the camera. Switching to **Map** stops playback.

**Find fire** cycles through local fires, starting with buildings that have burning windows. It leaves the selected item and map unchanged. Use **Play fire** with any active fire or a burning skyline, including in **Packs → Preview in 3D** before you apply a change. Hover over the playback control to check the wind. Change **Wind speed** and **Blowing toward** in the game settings to compare directions. Calm air still lets sparks ride the updraft. These are player settings. Your exported map keeps the fire locations and conditions. The host supplies the wind in co-op.

In **Playtest**, look slightly up and to the right from the starting point. Go east along the street past the smoking car. Stop just inside the freight shed by the prisoner, wait for a teammate and press **E**. After the release, continue east through the shed to the extraction circle. Try **Day** in the next briefing. Cinder Lane uses **Always** so the car still burns.

## Place drivable jeeps

For an example, select **Open**, search for **jeeps** and choose **Ash Crossing District - Jeeps**. Two jeeps are beside the squad starts and a third is at Quarry Gate. Choose **The Parish Circuit** in Playtest for a tour without enemies.

Choose **Assets → Vehicles & cargo → Jeep** or search for **jeep**. Click on the map or in 3D to park one. Use **R** to turn the hood a quarter turn. Leave space beside the vehicle for boarding and a clear stretch ahead to drive away. In **Playtest**, stand beside a jeep and press **E** to drive. Press **E** again to get out.

Each jeep seats a driver and four squadmates. You can place up to 32 at their fixed size. Placing the first jeep replaces automatic parking at both squad starts. Remove all placed jeeps to restore automatic parking. Use the updated Commander for exported missions and on both ends of co-op.

## Build with the environment packs

1. Choose **Packs**. A region suggests ground colours, vegetation, distant scenery, roads, fog and ambient sounds. Choose **Basic** or **High** under **Pack decoration**. This controls the regional trim and vegetation density saved in the mission. Try **Preview in 3D** and frame a marker to get closer. **Cancel** discards the preview. **Apply** changes the look without adding objects or replacing your terrain. Use **Mission** to adjust fog, sky, automatic lights or exposure.
2. Draw a **Trail** to lay out the streets. The selected road surface applies to every trail. For a block with sidewalks, allow 4 m on each side of the centre line plus space for awnings and door approaches.
3. Under **Assets**, search **European** to find walk-in townhouses, shops, churches, brick factories, warehouses and street props. Place a building and press **V** to select it. **Condition** switches between intact, damaged and ruined at the same position. Arrows show the doorways. Test the floor plan and cover in play. Only ground floors are walkable.
4. Place **Fire site** in a roof opening, behind rubble or alongside a wall. Scale it to adjust the flames. Set it to burn at night, always or never in **Packs**. **Distant fires** uses the same switch. **Automatic night lights** operates separately. Ambient sound includes the regional background and fire. Sparks and smoke affect the view. They do not hurt units or block AI sight.
   - In the European region, put a site at scale **0.9** or larger just inside a **damaged** shop or townhouse. Fires reach up to two windows on the nearest surviving wall. Set the fire policy to **Night** for a quiet daylight version.
   - Put a small fire site over the hood of an abandoned car. It follows the slope of the vehicle. Use a separate site for each vehicle or room.
5. Use **Shell crater** to lower ground, **Raised firing step** to gain elevation and **Sandbag wall** for cover. Move or delete the step or crater to expose the original ground. Building pads take priority. Crouch in hedges, banana groves or reeds to conceal the squad.
6. Open **Populate**. Pick a recipe independently of the region. For a second layout, start a 224 m flat map, draw two intersecting streets and choose **Walk-in town block → Whole map → Target count 10**. Try different seeds. Apply a second pass of **European street debris** in one neighbourhood. Use **3** to inspect sites and hand-place fires. **Ctrl+Z** reverts one batch.

### Editable examples

Every row is a complete mission. Search by name or region in **Open**. The links download individual mission files for import.

| Map | What to try |
| --- | --- |
| [Belfry Crossing](examples/belfry-crossing.json) | Cross a damaged European town. Try a side entrance with a partner. |
| [Cinder Lane](examples/cinder-lane.json) | Frame the burning market at night, then escort the prisoner through the freight shed. |
| [Fallow Mill](examples/fallow-mill.json) | Pass through the orchard and approach a farmyard along a hedge. |
| [Timber Line](examples/timber-line.json) | Cross a 512 m forest with 20 sentries and patrols. Allow extra time to load. |
| [High Divide](examples/high-divide.json) | Use the rocks to cover a mountain camp rescue. |
| [Last Tram](examples/last-tram.json) | Follow cobbles through the snow. Switch to night to see the burning townhouse. |
| [Salt Yard](examples/salt-yard.json) | Search three cases on the northbound track through an arid post. Step just past each case so a teammate can approach. |
| [Foundry Row](examples/foundry-row.json) | Rescue a prisoner inside the central factory and leave through the loading bay. |
| [Green Hollow](examples/green-hollow.json) | Use the palms and banana groves around the tropical camp. |
| [North Quay](examples/north-quay.json) | Reach the beached boats and look north across the water. The water is scenery beyond the boundary. |

## Play the mission tutorials

**Open → Lantern Pass → Playtest → Deploy squad** starts a night rescue. Follow the lit path north. Wait for one of your soldiers beside the scout, then press **E** and stay near the scout for two seconds. Lead the scout north and stay together in the green circle for 1.5 seconds. **O** cycles through night vision, thermal and normal sight. **Esc → Back to editor** returns to the draft.

**Open → Relay Station** starts in daylight. Follow the central road north with your team. Press **E** by each gold case and cover a teammate for three seconds. A watching guard can interrupt a search. Use **Tab** for the tactical map and **Z** to zoom. You can also send a pair to a case with a final **Recon point**. Collect all three files in any order, then stay in the green circle for 1.5 seconds.

## Set the objective and conditions

1. Choose **Mission**. Select **Rescue · Solo release**, **Rescue · Team release** or **Collect intel**. Solo release allows one soldier to free the prisoner. A team release or search can use an AI teammate in single player. Both squads deploy on **Return fire**. Change fire orders in the field. The legacy selector applies to older game releases.
2. Choose **Day** or **Night**. With **Automatic night lights** on, supported buildings, roads and checkpoints light up after dark. Turn this off for a blackout. Set **Exposure** from 60 to 140%. Choose a **Sky** and a wooded or open **Horizon** independently of the terrain.
3. Under **Environment → Fog**, try **Light** (220 m), **Medium** (120 m) or **Dense** (65 m). Enter any whole distance from 25 to 500 m in **Visibility** for finer control. Shorter distances give thicker fog. The selected distance targets 95% contrast loss, with local variation as mist drifts over the terrain. **Off** (0) keeps the usual haze. Fog leaves AI sight and thermal optics unchanged.
   Battlefield missions use orange fog that catches the flicker of nearby fires. The same tint appears in scenes with an always-burning skyline and an enabled structure fire, burning wreck or secondary explosion cue. Try **Ember Square** at night.
4. Choose **Preview in 3D**, then select a marker on the right to frame it. Zoom in with the wheel and choose **Play fog** or **Play effects** if fires are active too. **Reset** restores environmental defaults. **Cancel** discards the preview. **Apply** saves all settings in one undo step. In Playtest or Commander, leave **Fog** set to **Mission** to follow the map and any operation weather changes. A solo player or co-op host can choose a preset for the entire deployment without editing the map.
5. **Apply** before placing objects. Select a marker or a patrol endpoint on the right to find and move it. Alpha starts solo. Bravo joins in co-op. Keep both approaches clear. If a route fails, use **Locate**, move the pin or obstruction and check it again. An incomplete draft can be repaired before saving, exporting or testing.
6. For intel, search the asset library for **Intel case**. Place three. The first three in the file become A, B and C. Rotating a case moves its gold search point. Leave 1.5 m clear in front, room for two soldiers and more than 6.7 m between search points. Extra cases are scenery. Deleting an active case can promote a later one. The prisoner marker stays in the file for switching back to rescue.

If a case tilts into its own approach on a hill, try rotating it. If that fails, move to flatter ground or use **Flat** to level a pad for the case and its search team. Near the boundary, turn the search point inward.

**Open** also offers editable versions of the Four Pines and Motor Pool practice maps. The full Siesta Village operation and Sierra Seca range run in Commander.

## Compare Basic and High

Choose **Asset quality** below **Operations**. **High** is the default and includes detailed buildings, interiors, vehicles, plants, props and surface finishes. **Basic** keeps the original assets and uses less memory on dense maps.

Each player can choose their own quality level for the same pack. Switch levels with **3D** open to compare the same view. All 66 library thumbnails update, and the next playtest uses that level. Camera position, selection, undo history and mission data stay intact. The 2D plan uses the same symbols and footprints for both levels.

For a close comparison, open **Cinder Lane → 3D → Find fire**. Pause the fire and switch **Asset quality**. Look at the brick edges, shutters, street surface and smoke around the upper windows. The flames stay at the same moment, and the numbered button advances to the next fire in either setting.

Commander uses **Settings → Display → Asset quality**. Both pages read the preference on startup when served from the same origin. With downloaded files, browser storage can be separate. For a temporary comparison, use [Basic](index.html?assets=basic) or [High](index.html?assets=high).

## Review a busy area

Open **Belfry Crossing**, choose **Mission → Night**, apply, then click **Performance** beside the asset count below the view. On narrow screens choose **Review** or click the asset count. Finish a stroke, patrol or preview first.

1. Compare the selection or camera centre with the busy 54 m squares. Pick an area and choose **Frame on map** or **Frame in 3D**.
2. In 3D, look along a street or through an open door. Let the image settle and reopen **Performance**. Compare the last frame's triangles, draws and particles with the other views. The whole-map collision and light totals give context.
3. Use **Select extra** to inspect identical placements. Check any custom fields before moving or removing one. Repeated trees in different positions are expected. If a planted area is too crowded, try distributing the same count over a wider patch.
4. Check entrances, firelight and smoke in **Playtest**. Open the pause menu and choose **Save stats** for a report with the squad active. Export from either the review or the usual toolbar.

Whole-model estimates use samples on level ground at the selected **Asset quality**. For a direct comparison, keep the same view, change the quality and reopen **Performance** after the redraw. A camera may see several squares or just one room. The sheet figures cover shared images before mipmaps. Light maps, terrain, people, browser buffers and the rest of the artwork use additional memory. **Warn at** remains a personal reminder.

The matching game uses the faster loading, visibility and lighting paths automatically, including on older maps. Export keeps the editable mission and all placements. No extra preparation or quality changes are necessary.

## Try Pine Hollow

Choose **Open → Pine Hollow** for an editable rescue on a 192 m hillside. Press **3** to orbit with the right mouse button and **2** to return to the map. Choose **Playtest → Deploy squad**. Walk north along the main trail, press **E** beside the prisoner inside the canvas tent and continue through the opposite door to the green extraction zone. Wait for the prisoner to join you. **Esc → Back to editor** returns to the draft.

## Paint or erase one asset type

1. Choose **Assets**, then a thumbnail such as **Pine**. The right panel offers **Place**, **Paint** and **Erase** for each of the 66 environmental assets. This works on the map and in 3D.
2. Choose **Paint**. Set **Radius** and minimum centre **Spacing** in metres. The size buttons change the asset itself. For low ground cover choose **Thicket → Low ground cover · 55%**. Green dots preview placements. The brush leaves space for other objects, trails, patrols, doors and mission markers. Use **Place** for precise manual placement.
3. Choose **Erase** on the right to remove only the chosen type. Red crosses mark centres inside the brush. All sizes and rotations of that type match, including hand-placed and scattered objects. Other kinds, trails and markers stay. **Erase one** on the left is the general single-object tool.
4. Click or drag. Release to commit the entire stroke, or press **Esc** during the drag to cancel it. In brush mode, **X** switches Paint and Erase and **[ ]** adjust the radius. **Ctrl+Z** undoes one stroke. **Ctrl+Shift+Z** redoes it. Choosing another asset returns to Place.

The count under the view covers environmental assets only. Change **Warn at** to set a personal warning in this browser. The default is **640** and **0** switches it off. Reaching it turns the count amber. You can continue placing, painting and scattering. Very dense scenes can slow drawing or exhaust memory. Export a backup before large passes.

## Populate an area

1. Choose **Populate** and try **Pine forest**, **Rocky scrub**, **Desert wash**, **Palm grove** or **Low ground cover**. The ten additional mixes include buildings, industry, coastal scenery, vegetation and battlefield cover. Low thickets conceal crouching soldiers. Background grass stays automatic.
2. Click the map to move the circle, drag from its centre to set the radius, enter X and Z, or choose **Whole map**. **F** frames the area. Choose a scatter seed to reproduce a layout on the same starting map.
3. Set density per 1,000 m² or enter a **Target count**. Moving the density slider returns to automatic counts. Above 5,000 requested objects or 100 walk-in buildings, choose **Generate preview** when ready. You can cancel or change settings while Studio looks for sites. Spacing, asset footprints, maximum slope and protected areas can reduce the number that fit. Turn off **Avoid manual grades** to allow planting on hand-shaped terrain.
4. Check the proposed mix, total and route status. Press **3** to inspect the actual scenery and **2** to adjust the circle. **Cancel** discards it. **Apply** adds all proposed objects in one undo step.
5. To remove a batch later, use **V**, select an unchanged member and choose **Remove batch**. Confirm the count. Items with a changed transform or extra author notes stay. Use the asset eraser for a smaller area.

On a 2 km square, the default density requests 72,000 plants across the whole field. For a first pass, try **Target count → 1500** and use smaller circles or the brush near the route. If you see **Temporary draft**, download the working draft before closing the tab. A valid mission also has **Export**.

## Try the canyon

1. Choose **Open → Rimrock Pass**. This 2 km square has a winding gorge, a tent camp on the valley floor and a village on the eastern rim. The rescue takes place in the central pass. Most of the surrounding terrain is open for editing.
2. Press **3**, click **N** to face north and press **H** to hide the markers. Right-drag to orbit, middle-drag or use **WASD** to pan and scroll to zoom. Press **H** again to restore the clickable overview.
3. Press **2** to return to the map. Choose **V → Prisoner** in the right panel for a close look at the camp. Press **0** to see the whole field again. Right-drag pans a zoomed map.
4. Choose **Playtest → Deploy squad**. Follow the trail north between the rock walls. Free the prisoner between the tents with **E** and continue north past the checkpoint to extraction around the bend. Use **Esc → Back to editor** to return.

To see how much the site work changed the land, open **Terrain**, leave the settings alone and check **Clear paint and manual heights**. Choose **Generate** to inspect the original canyon with the same buildings. **Ctrl+Z** restores the graded sites. The town has a level 22 × 26 m area on a hillside that originally varied by over 12 m. The camp has a level 8 × 14 m area. Individual buildings still fit their own foundations in both versions.

## Make a map

**New** starts a 160 × 160 m rescue. Choose **Terrain** to set a square side of **128, 160, 192, 224, 320, 512, 1,000, 1,500 or 2,000 metres**. The largest playable area is 4 km². Objects, trails and edits keep their world positions. If anything would be cut off, Studio explains what to move or clear. Resizing adds or removes ground around the centre.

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
- For separate files, devices or sites, **Export** in Studio and use **Mission editor → Import → Save → Back → Solo mission** in Commander. Studio reads versions 1–5. Editing existing props retains the version. Generating terrain on a version 1 map upgrades it to version 2. A custom environment or intel objective upgrades the working copy to version 3. Applying a pack or placing any of the 38 new assets upgrades older maps to version 4. Adding the first operation upgrades to version 5. Removing the last leaves version 4. Undo restores the original. Rename conflicting custom fields in a separate copy before upgrading.
- Both editors export complete JSON. For files over **512 KiB**, confirm **Open file** before import. If browser storage fills, keep the exported file. In either editor, **Playtest → Deploy squad** plays a valid draft directly, even when it is too large to save in the browser.
- Co-op has a separate transfer allowance of 66,000 UTF-16 code units for version 1 and 165,000 for versions 2–5, counting compact gameplay data. Studio warns if a mission exceeds it. Use fewer objects or manual terrain edits to share online. Keep both players on matching builds.

## Automatic grounding

Choose **Open → Hillside Check** and press **3** to inspect the vehicles and buildings on the slope.

Place, drag, rotate or resize a prop and the editor fits it to the terrain. Painting and undo also update the fit. Select a prop to see how it sits. **Steep site** is a suggestion to check the result in Playtest. It does not prevent saving or deployment.

- Chalets, barns, chapels and huts sit level at the highest point under their footprint. A stone foundation fills the downhill gap. The inspector shows the drop across the site.
- Casas, posadas, bodegas, iglesias and tents level the ground through the doors and blend it into the surrounding hillside. Touching pads share a terrace. Move or delete a structure to reveal the underlying terrain paint.
- Vehicles pitch and roll with the terrain. The wheels adjust individually. Deep gullies can require unusually long suspension travel.
- Crates, roadblocks and intel cases tilt with the slope. Walls step down the hillside, fences follow the posts, and towers, signs and trees stay upright.

## Developer notes

See the [battlefield measurements](docs/PERFORMANCE.md) for the fixed routes and the limits of the tests. Read the [current handoff](docs/DEVELOPMENT_HANDOFF.md) for build instructions, test results and limits. Continue with the [architecture](docs/ARCHITECTURE.md), [Commander reference](docs/GHOST_COMMANDER_REFERENCE.md), [roadmap](docs/DEVELOPMENT_ROADMAP.md) and [next-session prompt](docs/NEXT_SESSION_PROMPT.md).
