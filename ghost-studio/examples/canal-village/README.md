# Canal Village

Open **Canal Village** in Ghost Studio under **Open → Environment packs**, or launch the packaged **Canal-Village.html** to start directly in the 3D editor. Choose **Playtest** in the toolbar and **Playtest** again on the briefing screen. Use WASD to walk and the mouse to look around. Esc returns to the pause menu.

The standalone briefing defaults to **Smooth**. It tries hardware rendering and adjusts the internal resolution as you move. On slower devices, choose **Low power** to reduce the pixel budget further. **My settings** restores the render settings from the pause menu. The graphics choice is local to this browser and leaves the map unchanged.

The daylight map covers 256 × 256 m, four times the original 128 × 128 m area. The same four mission markers keep the centre playable as a short rescue. Alpha starts on the raised southern street. There are no guards or parked jeeps.

## Exploring the districts

- **West** has a striped lighthouse overlooking a tidal inlet. Follow the piers past fishing boats and blue workshops. The sloping shore and timber slipways lead back to dry land.
- **North** has a market with stalls, flags, parasols and an open arch beneath the clock.
- **East** has a gantry crane, freight sheds and a water tower. Take either ramp up the rail bridge or walk below it along the tracks.
- **South** has a painted court, stepped seating, a palm plaza and a roofed bandstand.

Follow the board ramps into and out of the canals. The character ducks automatically under low planks. Face a ledge and use **Vault** (Space by default) for a clear landing. A narrow opening still needs enough space for the character. The continuous timber fence marks the edge of the level.

## Scale and editing

One source unit is 0.84 m. A 1.14-unit drum stands 96 cm tall and a 2.94-unit doorway is 2.47 m high. The central model spans about 87 × 85 m. The outer areas use new street layouts, buildings and landmarks. They share the original material sheets and a few small props. The map uses a fixed site. Add or edit normal Studio props and markers around it. Its individual buildings are part of the site. Keep the original terrain under the site.

Player clearance, climbing and foot placement use the model triangles. Squad pathfinding uses a simplified, single-level grid. The squad can take a different route when you climb. Shots use the actual geometry.

The mission JSON selects the bundled site by name. Use the accompanying Studio or Commander build. Older versions lack the extra districts. The packaged editor updates an untouched starter draft and restores personal edits on reload. To start fresh, save any edits and reopen **Canal Village** under **Environment packs**. The 128 m original is kept in `original.json` for identifying unmodified drafts.

## Rebuild

Run from the repository root with Node 24. Install dependencies once with `npm --prefix ridgeline ci`. The prepared site data is included in `ridgeline/assets/canal-village/`. Only to regenerate that data, run `python3 ghost-studio/examples/canal-village/bake.py /path/to/slum_area_village_lowpoly.glb` with NumPy and Pillow. The conversion targets the supplied GLB and calls `districts.py` to build the surrounding streets.

```sh
site=ghost-studio/examples/canal-village
node ghost-studio/level.mjs verify "$site/canal-village.json"
node ghost-studio/level.mjs validate "$site/canal-village.json"
node --test ghost-studio/test-canal-village.mjs
npm --prefix ridgeline run build
node "$site/standalone.mjs" Canal-Village.html
npm --prefix ridgeline run build:qa
python3 ghost-studio/headless/browser.py "$site/canal-village.json" --coop --interact --out village-shots --views map,spawn,objective,street
```

For a new revision use `node ghost-studio/level.mjs build "$site/recipe.json" -o village-revision.json` and check the output before replacing the template.

## Source

[Slum Area Village Lowpoly](https://sketchfab.com/3d-models/slum-area-village-lowpoly-b6877a2e54b844c5b96bc5eab80f2512) by [00amza](https://sketchfab.com/00amza), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include scale, alignment, cut doorways, new ramps, bank panels, texture reuse, new districts, mesh packing, collision, navigation and map outlines.
