# Ghost Studio — Milestone 5 session prompt

Work in JonReacher/Musings. Deliver **Milestone 5, expanded biomes and environmental library**, for Ghost Studio and the matching Ghost Commander runtime. Start from the verified Milestone 4 merge on main. Use a dedicated branch. Keep working commits playable. Preserve unrelated work. Confirm the remote merge before starting any later milestone.

## Reuse the existing investigation

Read the current `ghost-studio/docs/DEVELOPMENT_HANDOFF.md`, `ARCHITECTURE.md`, `GHOST_COMMANDER_REFERENCE.md`, `DEVELOPMENT_ROADMAP.md` and the author guide `ghost-studio/DEVELOPMENT_HANDOFF.md`. Check repository instructions and recent upstream art updates. Run the handoff checks and inspect the actual rendering and collision paths. Open Lantern Pass and Relay Station in Studio. Use the checked-in examples and existing game assets for scale and style. Check whether the user supplied image references.

## Required result

1. Deliver a reusable European theater kit first. Use modular residential, commercial, church, factory and warehouse forms, with intact, damaged and ruined alternatives. Provide traversable interiors, doorways, windows, exposed rooms, cover, roof damage, rubble, craters, cobbles, walks, barricades, infrastructure and abandoned vehicles. Verify movement, sight, projectile cover, pathfinding, squad entry and vehicle-sized approaches. Include Basic and High rendering.
2. Support the **same town** in bombed daylight and burning night. Make fire sites, lit windows and interiors, smoke, haze, drifting embers, flicker, distant skyline and environmental sound configurable. Respect the existing time override, optics, positioning, artificial lighting and playback paths. Avoid separate day and night map copies.
3. Add independently usable rural, temperate forest, alpine, snow, desert, industrial, tropical and coastal sets incrementally. Pair terrain, ground cover, structures, natural forms, roads, props, atmosphere, sound and horizon to suit each setting. Make them practical in Studio through search, previews, presets, hand placement, brushes and procedural placement. Demonstrate a substantially different use of the kit in another editable layout.
4. Use existing textures, materials, geometry and rendering resources first. Verify license and compatibility before including third-party material. No Ghost Engine, characters, weapons, new character animation, scripting, paid services or general engine rewrite. Keep performance work for Milestone 6 and dynamic missions for Milestone 7.

## Verified integration points

- `ridgeline/build.mjs` builds both standalone HTML pages. Studio substitutes `ghost-studio/src/editor.js` for the base editor. Use its inherited history, `mission-panel.js` previews, `editing.js`, `thumbnails.js`, `sites.js`, `asset-brush.js`, `population.js`, `perspective.js` and the real Commander playtest.
- In `ridgeline/src/` trace `fieldTypes`, `size`, `cleanMap`, `World` and `checkMission` in `world.js`. Use `rooms.js`, `foundations.js` and `grounding.js` for common geometry, cover and movement. Keep hand placement, guides, scattering and runtime on the same dimensions. Keep room order and old random streams stable.
- `landscape.js` batches scenery, `mesh.js` supplies Batch and `surfaces.js` supplies Village. Check `ground.js`, `visibility.js`, `sun.js`, `night.js`, `night-gl.js`, `moonlight.js`, `atmosphere.js`, `view.js`, `resolve.js`, `software.js`, `pixels.ts` and `sound.js`. Preserve the three rendering paths, their reset and disposal behavior and existing quality settings.
- Version 3 requires validated environment settings and optionally carries a version 2 landform. Its optional `collectIntel` flag derives three sites from ordinary desks. Use `editor-state.js` and `ghost-studio/src/files.js` to protect custom keys, old terrain, named saves and undo. Keep extra author fields out of gameplay JSON. Use explicit, validated, reversible upgrades and a matching `network.js` capability for new wire requirements. Do not turn imported fields into trusted Scenarios.

## Verify and deliver

Run both complete model suites, standalone browser tests and direct local WebRTC. Add checks for collision, route clearance, old assets, bookended day and night playthroughs, state changes, both quality levels, smoke and lighting on CPU and GL, export and separate Commander import. Inspect actual screenshots. Test every pack in a playable file and old versions with and without terrain. Rebuild and commit both release pages with source, tests, examples, handoff, author guide and the next session prompt. Record observed results, limits, untested hardware and follow-up questions. Follow the authorized publication instructions and verify the merge to main.
