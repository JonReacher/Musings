# Ghost Studio

[Open Ghost Studio](https://jonragland.com/ghost-studio/) · [Ghost Commander](https://jonragland.com/ridgeline/) · [Switchback mission file](examples/switchback.json)

The desktop editor, playable game, art and notices are bundled in [index.html](index.html). Download that file for standalone use. Use Export to transfer missions between sites, browsers or local files.

## Try a mission

1. Choose **Open → Switchback**. The prisoner is near the radio tower. Extract to the northwest. Choose **Playtest → Deploy squad** and press **Esc → Back to editor** to return.
2. Choose **New** for a 160 × 160 m rescue with the four required markers already in place. **Open** also offers copies of First Light, Four Pines and Motor Pool. **Import** reads Commander version 1 JSON.
3. Use **Assets** or press **/** to search. Choose an object and click the ground. **V** selects, drag moves, **R** rotates, **[ ]** resize and **Ctrl+D** duplicates. The inspector accepts exact X and Z coordinates. **Ctrl+Z** undoes a change, including opening a different mission.
4. **2** switches to the overhead map and **3** to perspective. Scroll to zoom. In 3D, right-drag to orbit, pan with WASD or middle drag, and click the small map to jump. **F** frames a selection, **0** resets the camera and **?** opens the guide.
5. Use **Markers** to reposition starts and objectives, place guards or set both patrol endpoints. **Paint** retains the existing Hill, Ridge, Valley and Unpaint brushes on the overhead map. Release to recalculate contours. **Preview terrain** hides the paint overlay.
6. Name your mission, finish any open trail or patrol and clear route errors. **Save** stores a named mission in this browser. Reload Commander on the same site and use **Solo mission → Mission → Deploy squad**.
7. **Export** downloads portable JSON. In Commander on another device use **Mission editor → Import → Save → Back → Solo mission**. Keep an exported backup. Browser storage can be cleared or shared with another tab.

## Automatic grounding

Choose **Open → Hillside Check** and press **3** to inspect the vehicles and buildings on the slope.

Place, drag, rotate or resize a prop and the editor fits it to the terrain. Painting and undo also update the fit. Select a prop to see how it sits. **Steep site** is a suggestion to check the result in Playtest. It does not prevent saving or deployment.

- Chalets, barns, chapels and huts sit level at the highest point under their footprint. A stone foundation fills the downhill gap. The inspector shows the drop across the site.
- Casas, posadas, bodegas, iglesias and tents level the ground through the doors and blend it into the surrounding hillside. Touching pads share a terrace. Move or delete a structure to reveal the underlying terrain paint.
- Vehicles pitch and roll with the terrain. The wheels adjust individually. Deep gullies can require unusually long suspension travel.
- Crates, roadblocks and intel cases tilt with the slope. Walls step down the hillside, fences follow the posts, and towers, signs and trees stay upright.

## Developer notes

Read the [current handoff](docs/DEVELOPMENT_HANDOFF.md) for build instructions, test results and limits. Continue with the [architecture](docs/ARCHITECTURE.md), [Commander reference](docs/GHOST_COMMANDER_REFERENCE.md), [roadmap](docs/DEVELOPMENT_ROADMAP.md) and [next-session prompt](docs/NEXT_SESSION_PROMPT.md).
