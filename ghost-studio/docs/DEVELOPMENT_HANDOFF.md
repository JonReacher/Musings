# Ghost Studio handoff — Milestone 3

[Studio](../index.html) · [Matching Commander](../../ridgeline/index.html) · [Quick start](../DEVELOPMENT_HANDOFF.md) · [Pine Hollow](../examples/pine-hollow.json) · [Milestone 4 prompt](NEXT_SESSION_PROMPT.md)

## Start here

Use both checked-in HTML pages from the same revision. They include their assets. Open `ghost-studio/index.html` in a desktop browser. If local HTML is blocked, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit `http://127.0.0.1:8000/ghost-studio/` and `http://127.0.0.1:8000/ridgeline/`.

- **Open → Pine Hollow** loads a 192 m rolling hillside with 534 props, four rescue markers, six enemies and six trails. Press **3** to inspect the camp, right-drag to orbit, **H** to hide guides and **2** to return to Map. **Playtest → Deploy squad** starts the rescue. Follow the central trail north, use **E** inside the tent, then go out the far door and escort the prisoner north. **Esc → Back to editor** returns to the draft.
- **Assets → Pine → Paint** works with a click or drag. Set radius and spacing. **X** toggles Erase for the same type and **[ ]** adjust radius. Red crosses identify matching centres. **Esc** cancels a stroke, **Ctrl+Z** undoes it. The left **Erase one** tool is independent. **Warn at** counts environmental props only, defaults to 640 and accepts zero to disable. The preference stays in this browser.
- **Populate** offers five mixes, including low ground cover. Click or drag a circle on Map or use Whole map. Adjust the scatter seed, density or count, minimum spacing, maximum slope and grade protection. Review in either view. Requests above 5,000 require **Generate preview**. Cancel leaves the draft intact. Apply creates one undo step. Select an unchanged member to remove a batch later.
- **Save** adds a named mission to `ridgeline.maps`. Reload Commander on the same origin and choose **Solo mission → Mission → Deploy squad**. Both editors share `ridgeline.editorDraft` there. For separate sites, profiles or local files, **Export** in Studio and use **Mission editor → Import → Save → Back → Solo mission** in Commander. Back up valuable work before a large edit.
- **Asset quality** below **Populate** switches between original Basic artwork and High. To compare in Commander, open **Settings → Camera views** and toggle **Assets**. Saved mission files are identical across quality levels.

## Implementation decisions

See the [architecture](ARCHITECTURE.md) and [Commander reference](GHOST_COMMANDER_REFERENCE.md) for the module map, geometry, file schemas and renderer paths. Paths below are relative to the repository root.

- `ghost-studio/src/editor.js` extends Commander’s editor. `editing.js` groups existing props by role. `sites.js` and `site-guides.js` derive footprints, terrain triangles, blended foundations and door approaches in room order. `extendSpan` aligns walls, fences and roadblocks. Hand placement retains exact transforms and advisory warnings.
- `asset-brush.js` and `asset-controls.js` use the same stroke in Map and 3D. Fixed-distance dabs put the chosen type on clear ground. Erasing sweeps matching centres at every scale and rotation. It can remove hand-placed and generated items. All survivors retain their author fields.
- `population-panel.js` controls the preview. `population.js: populationSteps` samples in interruptible slices. A separate random stream, immutable site index and per-pass additions keep proposals repeatable. `mapStatus` checks routes before Apply. New props append in order and remain editable. The optional `studioScatter` tag identifies unchanged members for batch cleanup. Never repopulate a saved map on load.
- `ridgeline/src/world.js` and `editor-state.js` accept any scenery count. The game editor in `editor.js` uses the same file warning and unrestricted placement and forwards brush input. `network.js` checks guest support above the old count. Both asset sets use the same grounding, mission rules, AI and physics. No new dependencies.
- Retain `MapEdits.change`, `editableMap`, `editorFields` and `exportMission`. Scenery edits preserve both mission versions. The original alpine field and 81 × 81 paint stay version 1. Version 2 uses `ridgeline/src/landform.js` recipes, 2 m feature runs and absolute grades. `ghost-studio/src/terrain.js` protects upgrades and resizes. A version 1 author key called `landform` blocks upgrade. Only trusted code creates a Scenario.

## Build and verify

Use Node 24, npm, Python 3, Python Playwright and Chromium. Browser tests use `/usr/bin/chromium` or `CHROMIUM`. From the repository root run these commands sequentially.

```sh
cd ridgeline
npm ci
npm run build
npm run build:qa
npm test
node --test ../ghost-studio/test-*.mjs
for test in ../ghost-studio/test-*.py; do python3 "$test" || exit 1; done
npm run test:browser
```

Use `node build.mjs --studio` for Studio-only iteration. Commit matching release pages with source. Keep QA fixtures and local reports out of Git. For the optional native local WebRTC check, run these commands in `ridgeline/`.

```sh
npm install --prefix tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0
node tests/network-live.mjs --direct
```

## Verification record

- `python3 ghost-studio/test-assets.py` exercises the two built pages together. It compares all 27 thumbnails, swaps a live perspective both ways, checks history and draft isolation, and verifies that temporary Commander comparisons preserve saved preferences. The [asset quality notes](ARCHITECTURE.md#shared-asset-quality) describe where to add future variants.

- Started from `474c4f4`. The Milestone 2 baseline passed 520 Commander and 33 Studio model tests. Integrated upstream radio and character updates through `51838cc` on this branch and rebuilt both pages. Node 24.22.3 passed 551 Commander and 55 Studio tests on the combined revision.
- The release merge with `3c1915d` retained Commander’s Day/Night deployment controls, fixture lighting, night vision and thermal optics. Both standalone pages were rebuilt together. All 568 Commander and 55 Studio model tests passed, as did a direct WebRTC deployment of Rimrock Pass at night.
- `test-asset-brush.mjs` covers all 27 props, fast and slow strokes, interrupted drags, scale, rotation, protection of authored data and erasure at map edges. `test-population.mjs` covers all five mixes, both schemas, every wall smoothing setting, room variants, grade masks, spacing, seeded replay, interrupted sampling, blocked drafts and cleanup. A separate comparison with an exhaustive centre scan matched all 216 erase strokes across the eight map sizes. Repeated edge scatters matched for 40 size and biome combinations.
- `test-switchback.mjs` verified both spawn points, patrol paths and undetected Regular rescues on Switchback, Rimrock Pass and Pine Hollow using ordinary movement and orders. In the Pine Hollow demo, 54 scrub, 53 low cover and 369 forest additions surround the authored camp. Walking the main trail is playable. Squad behavior and timing can still trigger alarms.
- Direct local WebRTC transferred Rimrock Pass and, in extra runs, 975-item versions of Pine Hollow and a v1 field. Both peers agreed on item order, terrain, collision, concealment and a distant order. `ridgeline/tests/network.test.js` covers a legacy guest and a 3,945-item mission at 164,987 of 165,000 transfer units. Both full squads, 72 stops, reports and 3,921 vehicle states fit the existing live packet.
- Chromium 156 exercised the new brushes in the release pages. `test-asset-brush.py` painted and selectively erased 143 thickets, compared 3D palm previews with saved objects, tested warning preferences and cancelled a million-item request during sampling. A 5,266-object file of 712,971 bytes reopened in both editors and deployed in a fresh Commander profile. Commander re-exported identical bytes.
- `test-population.py` created a mission, compared the Map and 3D preview with the result, saved, reopened, moved a plant, removed its unchanged neighbors and undid the removal. The exported mission completed a keyboard rescue through a tent in a separate Commander QA profile. A pine blocked walking and sight. A low thicket supplied concealment.
- In the combined headless build, the 2 km canyon test proposed 1,500 additions in 232 ms, opened the 1,504-item scene in 3D in 2.95 s and measured a 51 ms median from orbit input to the next frame over 12 samples. These observations depend on the host and concurrent work.
- All eight Studio browser suites passed. The release ZIP was also extracted and served on localhost with external requests blocked. Studio saved Pine Hollow and Commander deployed it directly from shared browser storage. A repeat build produced identical HTML. This managed Chromium blocks direct `file://` navigation.
- In a separate real-quota test, the default 2 km rolling field previewed 72,000 assets in 6.1 s and applied them in 5.2 s. Chromium exceeded its storage quota. The previous stored draft remained intact. The working backup and 9,920,357-byte export both held all 72,004 records. Undo, redo and independent Commander re-export matched. Commander deployed the unsaved import through Playtest in 25.4 s, accepted movement input and paused. This verified launch, without measuring sustained performance or a full rescue at this density.
- All 34 Commander browser scripts passed across two runs. The first 18 passed before an initial navigation timed out in `diagnostic-browser.py`. The same timeout reproduced with the unmodified `51838cc` HTML. That test now supplies the same UTF-8 bytes as text and allows Playwright’s standard 30 s for page navigation. It retains the 10 s action timeout and the game watchdog checks. Reran that script and the 15 remaining scripts in order. Coverage included all 12 WebGL diagnostics stages, renderer recovery, the original editor, 640-object stress maps, Siesta, co-op handoff, radio and character inspection.
- With external requests blocked, an independent Commander profile imported and deployed the exported Pine Hollow mission. A keyboard run through the QA build freed the prisoner and reached **Extracted** in 27 seconds of mission time, with zero alarms in the final run. Separate WebAssembly, JavaScript fallback and SwiftShader WebGL checks rendered the 544 records with 194 pines, 260 thickets, an open approach, solid trunks and working concealment. WebGL passed Medium, High, Enhanced and Native without GL errors.

## Limits and next steps

- All 27 scenery types can be painted and erased in either view. The type eraser includes every size and rotation, including authored objects with notes. It tests centres. Use the red preview and undo for mistakes. Batch removal is more conservative. Changing an item back to its original transform can restore its membership. Deleting an earlier item can change the seeded variation of later props.
- There is no fixed local asset count. Spacing, footprint clearance and slope can reduce a requested count. Sampling can be cancelled. Final validation, 3D scene construction, history and serialization still take time and browser memory. On a 2 km map, start with 1,500 objects or small patches. Keep portable backups, especially if the browser reports a temporary draft.
- Keep both pages current. Older readers reject over 640 total items or over 512 KiB. Matching builds ask before opening a large local file. Guard and patrol slots remain 20 in total. Trails allow 46 lines and 240 points. Co-op allows 66,000 UTF-16 units of compact runtime JSON for v1 and 165,000 for v2. Manual heights and scenery both count. The personal warning changes none of these protocol or gameplay rules.
- Terrain remains a square heightfield. It can stop sight and projectiles while permitting steep traversal. Check door approaches, long suspension travel and large foundations in Playtest. Planting clearances cannot guarantee a particular AI route or stealth outcome. Physical GPUs, physical controllers, public matchmaking and separate home networks were outside these checks.
- Continue with [Milestone 4](NEXT_SESSION_PROMPT.md). First distinguish the supported rescue options from trusted Siesta objectives. Decide how to version environment data without reinterpreting a custom field. Verify the existing alpine and arid panoramas, shadows, fixture glow and fog on the WebGL, JavaScript and WebAssembly paths before exposing controls. No environment or mission settings were added in Milestone 3.
