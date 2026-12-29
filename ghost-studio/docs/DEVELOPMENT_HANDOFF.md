# Ghost Studio handoff — Milestone 4

[Studio](../index.html) · [Commander](../../ridgeline/index.html) · [Author guide](../DEVELOPMENT_HANDOFF.md) · [Roadmap](DEVELOPMENT_ROADMAP.md) · [Milestone 5 prompt](NEXT_SESSION_PROMPT.md)

## Launch and share

Use both checked-in HTML files from the same revision. Each contains all its assets. Open `ghost-studio/index.html` in a desktop browser. If local HTML is blocked, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Visit [Studio](http://127.0.0.1:8000/ghost-studio/) and [Commander](http://127.0.0.1:8000/ridgeline/).

- **Open → Lantern Pass → Playtest → Deploy squad** starts a rescue at night. Walk north, use **E** with an AI helper beside the scout, stay for two seconds and escort the scout north. **Open → Relay Station** has three cases along the central road. Use **E** with a teammate for three seconds at each, then extract. **Esc → Back to editor** returns to the draft.
- Use **Mission** to preview the objective, fire orders, lighting, visibility, sky and distant scenery. Frame a marker in 3D. **Apply** records one undo step. **Locate** finds a blocked marker. The [guide](../DEVELOPMENT_HANDOFF.md) covers both examples, custom author fields, brushes, terrain and scatter.
- **Save** stores a named map in `ridgeline.maps`. Reload Commander on the same origin and choose **Solo mission → Mission → Deploy squad**. Both apps use `ridgeline.editorDraft`. To move across devices, sites or browser profiles, **Export** and use **Mission editor → Import → Save → Back → Solo mission** in Commander.
- **Asset quality** below **Mission** switches between original Basic artwork and High. To compare in Commander, open **Settings → Camera views** and toggle **Assets**. Saved mission files are identical across quality levels.

## Decisions and entry points

Read the [architecture](ARCHITECTURE.md) and [Commander reference](GHOST_COMMANDER_REFERENCE.md) before changing the file contract. Paths below are repository-relative.

- `ghost-studio/src/editor.js` extends `ridgeline/src/editor.js`. `mission-panel.js` previews a validated working copy in the existing chart and `perspective.js`. `guides.js` and `sites.js` use the same active case points. `population.js` and `asset-brush.js` emit editable props. Keep room and item order stable.
- `ridgeline/src/editor-state.js` owns `MapEdits.change`, `configureMission`, `editableMap` and `editorFields`. Use these and `exportMission` to preserve unrecognized fields. `ghost-studio/src/files.js` protects drafts, libraries and transfers. Never serialize trusted Scenarios or accept executable data.
- `world.js` accepts versions 1–3. Rescue options and fire orders alone keep legacy versions. Version 3 requires `environment` and supports `collectIntel`. `landform.js: hasLandform` distinguishes generated terrain from the original 160 m alpine ground even on v3. Older custom fields with newly reserved names block conversion. Preserve that behavior.
- `caseSite` derives search markers from three ordinary desks, leaving unknown author fields on the source records. `checkMission` checks clearance, separation and paths. `sim.js` reuses the team release and `intel.js` search. The original village keeps its own plans, tactical labels and audio. `menu.js`, `cartography.js`, `mapui.js` and `hud.js` describe authored objectives without assuming a village layout.
- `environment.js`, `main.js` and `network.js` preserve deployment choices and negotiate support. `landscape.js`, `view.js` and `surfaces.js` separate panorama, distant trees and fixtures from ground and collision. `atmosphere.js`, `resolve.js`, `night-gl.js`, `moonlight.js`, `software.js` and `pixels.ts` use scene depth for fog and exposure. AI, ballistics and thermal optics remain unchanged. No new dependency.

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
- Started from the Milestone 3 merge `0e08454` including Commander night support. Baseline checks passed 568 Commander models, 55 Studio models, 36 Commander browser scripts and eight Studio browser suites. Milestone 4 passed 576 Commander and 80 Studio model tests. The full 37-script Commander browser run passed, including the original editor, terrain, vision, controller, diagnostics, graphics recovery, co-op, Armory and Siesta checks. Reran the affected model, deployment, night, software and atmosphere checks after the placement and worker fixes.
- `ghost-studio/test-environment.mjs` and `test-intel-contract.mjs` cover conversions, invalid input, custom fields, painted terrain, history and case geometry. `test-mission-routes.mjs` checks door approaches, patrol routes, both starts, full team releases at both times and three-file extraction on all three difficulties.
- `test-mission.py` drives Mission, 3D, reset, undo, marker repair and the template picker. `test-deployment.py` creates a named night mission, reopens it, edits and exports, then imports in a clean Commander profile. It checks the day override and uses keyboard movement and interaction to win both a rescue and an intel mission. QA state is read for timing and assertions. All ten Studio browser scripts passed in Chromium. The two new UI suites also passed in headless Firefox 153 and WebKit 26.5.
- An additional matrix of all eight sizes and five bases passed case placement, undo, redo, export, re-import, preserved custom fields and 5,120 sampled ground and collision comparisons. Slopes can tilt an enlarged case into its approach. Validation now identifies the case and distinguishes tilt, map edges and other obstructions. Rotate, relocate or flatten the site.
- Direct native WebRTC passed existing scenarios, a night Lantern Pass team release led by Bravo and three Relay Station searches alternating Alpha and Bravo through joint extraction. Extra author notes stayed off the wire. `ridgeline/tests/network.test.js` covers capability and manifest mismatches.
- `ridgeline/tests/environment-browser.mjs` checked fixed-camera pixels in JS, WebAssembly with workers and SwiftShader WebGL. Version 3 defaults matched the previous scene. Lantern Pass created 66 fixtures. Blackout removed them. Near fog reduced contrast against 500 m in all three renderers. Sky and horizon changed the image without changing ground or collision.
- An additional 2 km Rimrock Pass trial used 4,500 scattered props, 4,815 records total, 58 automatic lights, a desert horizon and 270 m fog. A software deployment at 960 × 540 took 7.49 s to construct and a 73.1 ms median to draw over 14 camera turns on a shared host. This is a stress observation. Establish controlled comparisons before optimization.
- With requests outside the local copy blocked, Chromium loaded the extracted release, saved each example in Studio and deployed it from the Commander library on the same origin. The packaged HTML matched the built pages. Firefox and WebKit also exported and deployed Relay Station directly from disk. This managed Chromium blocks file URLs, so use the local server option.
- `ridgeline/src/background.js` now keeps the embedded worker URL until texture acknowledgment or cancellation. In a WebKit reproduction immediate revocation failed from both a file and an HTTPS origin. After the fix, opening from disk, exporting, importing and deploying had no resource errors or network requests. See `ridgeline/tests/background.test.js` for denial, cancellation and startup coverage.
- Compared with `0e08454` on the same host, all 48 sampled frames matched exactly. The checks used the whole 640 × 360 buffer at deployment and after two movement inputs, on First Light, Pine Hollow, Siesta and Rimrock Pass at both times of day in software and SwiftShader WebGL. Unit positions, headings, health and alert values matched too.

## Limits and next steps

- Cases A–C follow file order. Moving an earlier desk moves its case. Deleting it can promote another. Active cases require more than 6.7 m between search points. The retained prisoner marker becomes active again on rescue. The original Siesta operation and Sierra Seca range rely on trusted code. Editable practice maps reuse their rescue data.
- A sky selection leaves the ground, audio and gameplay alone. Visibility is a visual control. Lighting is static per deployment. Playtest steep entrances and approach routes. A valid nav path cannot guarantee a specific squad formation or stealth outcome.
- Scenery has no hard local limit. Start with small patches or 1,500 additions on a 2 km map. Large previews can take time and exceed storage quota. Export backups. Files over 512 KiB require confirmation. Co-op budgets are 66,000 UTF-16 units for v1 and 165,000 for v2/v3. Both peers need matching capabilities. Guard and patrol slots total 20. Physical controllers, physical GPUs, Xbox Edge, matchmaking and distinct home networks have not been verified here.
- Continue with the [Milestone 5 prompt](NEXT_SESSION_PROMPT.md). Check upstream environment art and the available references first. Keep the European kit reusable in day and night and verify room, collision and fixture agreement on all renderer paths.
