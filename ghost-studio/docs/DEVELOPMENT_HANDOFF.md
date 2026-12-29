# Ghost Studio handoff — Milestone 1

[Launch Studio](https://jonragland.com/ghost-studio/) · [Commander](https://jonragland.com/ridgeline/) · [Quick start](../DEVELOPMENT_HANDOFF.md) · [Demo JSON](../examples/switchback.json)

## Delivered

Studio is a self-contained desktop editor with two editable views and a full Commander playtest. The standalone build keeps the existing overhead tools and adds 3D editing, 27 searchable prop previews, a clickable overview, precise transforms, duplication, mission jumps, templates and guarded file operations. The build bundles Studio’s editor separately. Both releases now share automatic grounding, including leveled entrance pads, solid foundation skirts and vehicle wheel contact. Choose **Open → Hillside Check** to try it.

The functional checkpoints include their generated pages. `1d62191` adds map tools and Switchback, `67e4446` adds perspective, `8ab2f4a` adds file safeguards, `d8f001a` adds the visual catalog, `11dd3b9` protects concurrent saves, and `e61f899` improves 3D picking and navigation.

Start with [Architecture](ARCHITECTURE.md) for the Studio modules and [Commander reference](GHOST_COMMANDER_REFERENCE.md) for the level schema, renderer, environment, collision and navigation. The root of each source path is the Musings repository.

## Use and transfer

- Open `ghost-studio/index.html`, choose **New** or **Open → Switchback** and press **3** for perspective. Open **?** for controls. Use **Playtest → Deploy squad**, then **Esc → Back to editor**. Switchback has 415 items, six guards including three patrols, four trails and three furnished interiors. The approach from the west avoids the central patrols.
- **Save** adds a playable mission to `ridgeline.maps`. Reload Commander on the same origin and choose **Solo mission → Mission → Deploy squad**. The shared `ridgeline.editorDraft` is a single working copy. Save named versions and export backups.
- **Export** a valid level, then in a different browser open **Mission editor → Import → Save → Back → Solo mission** in Commander. A protected draft or list can be downloaded without overwriting it. A working backup may still have validation errors or exceed the import limit.

## Build and verify

For development use Node 24, npm, Python 3, Python Playwright and Chromium. The browser tests use `/usr/bin/chromium` or the `CHROMIUM` environment variable. From the repository root run the following.

```sh
cd ridgeline
npm ci
npm run build
npm run build:qa
npm test
node --test ../ghost-studio/test-*.mjs
for test in ../ghost-studio/test-*.py; do python3 "$test" || exit 1; done
python3 tests/browser.py
python3 tests/editor-browser.py
python3 tests/editor-performance.py --frames 20
python3 tests/siesta-browser.py
```

Use `node build.mjs --studio` alone during Studio iteration. For a release the normal build already includes it. The QA build supplies `ridgeline/tests/fixture.html`. Keep the fixture and local reports out of commits.

## Verification record

- Node 24.22.3 passed 495 Commander tests and 15 Studio tests. The demo replay uses real `Mission.step` inputs. Both starts reached extraction on Regular with zero shots or alarms. The release Commander build matched the original byte for byte.
- Chromium 156 passed `test-studio.py` and `test-perspective.py`. Coverage includes all preview images, keyboard search, inspector edits, toolbar sizing, software-only 3D, camera movement, steeple selection, terrain picking, blocked spawns, trails, patrols, undo/redo and return from playtest.
- `test-storage.py` covered unsafe JSON, byte order marks, the exact 512 KiB limit, browser data from future versions, two-tab conflicts and a network-blocked page without persistent storage. `test-browser.py` placed all props on painted ground, saved, reopened, rendered in 3D, playtested and deployed exported JSON in the release game with empty storage.
- `test-workflow.py` edited an existing First Light copy and created a new rescue. It changed the spawn, placed, moved, rotated, scaled and deleted objects, saved, closed the page, reopened the named mission, added a tree and exported. Custom fields on the mission, props, patrol endpoint and trail point survived. Commander’s QA build loaded the export under a fresh origin. Keyboard input walked downhill into a blocking wall, went around it, freed the prisoner and reached **Extracted**. Read-only probes checked the ground mesh, terrain sweep and stone impact.
- Commander’s release smoke test, original mission editor test and 640-item editor stress test passed. The Siesta browser test passed briefing, recon, all three intel objectives, extraction and replay.
- In a 1440 × 900 headless software run on First Light (513 items), opening 3D took 1.72 s. Median input-to-next-frame samples were 46 ms orbit, 42 ms pan and 81 ms zoom over 24 samples each. Median hover handler time was 1.2 ms. Four prop edits took a median 703 ms each including scenery regeneration. Times depend on the host.

## Limits and next steps

- Custom maps use the alpine 160 × 160 m rescue field, 640 total items, 20 enemies and 512 KiB files. The seed changes scenery variation. Siesta Village is a trusted scenario with different objectives. Preserve `teamRescue` and `initialRoe` on import. The original First Light template uses the game editor’s standard single-rescuer copy. Commander’s team rescue brief contains First Light-specific directions.
- New paint tools and terrain generation are deferred. Existing slopes remain walkable. Check steep sites in 3D for tall foundations, steep approaches or excessive suspension travel. Brush tools switch to Map. The controller also uses Map. Perspective targets desktop mouse and keyboard. Thin props and foliage have forgiving pick handles. Selected silhouettes can differ slightly from procedural variants. Use Playtest for final collision checks.
- Local file storage varies by browser. This environment blocked direct `file://` navigation. The tests served the exact release bytes through local Playwright routes and loaded the self-contained page without an origin. Online peer-to-peer sessions and physical controller hardware were outside the release checks.
- For Milestone 2, first resolve how new dimensions and deterministic height inputs will be versioned, how to handle a shrink that excludes existing records, and which dimensions fit the spatial index, memory budget and co-op transport. Check `world.js: cleanMap` and `gridHeight`, `ground.js: makeTerrain`, `collision.js: groundHit`, `editor-state.js: terrainBrush` and both view cache keys. See the [roadmap](DEVELOPMENT_ROADMAP.md) and [ready-to-use prompt](NEXT_SESSION_PROMPT.md).
