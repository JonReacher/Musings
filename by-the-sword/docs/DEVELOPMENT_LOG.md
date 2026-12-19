# By The Sword · Development log

Append entries in chronological order. Keep current tasks in [the handoff](SESSION_HANDOFF.md).

## Baseline · 0e2212c · Session setup

- PR #33 documented the campaign direction and numbered [roadmap](CAMPAIGN_ROADMAP.md). The preceding map work is in PR #32.
- Earlier cloud setup verified the build, workshop assets, all nine simulation suites and the Chromium straw knight trial. These results apply to the baseline only.
- Added repository instructions, [session starters](SESSIONS.md), a handoff, this log and [decisions](DECISIONS.md). No game code, save data or published assets changed.
- Remote HEAD matched the baseline. Documentation links and anchors passed validation. Verify the starting revision before continuing. The initial Mara-first suggestion was superseded below.

## Entry format

Use a heading with the date, topic and starting revision. Include the change and affected files, checks with results, outstanding risks or decisions, and one concrete next action.

## 2026-12-19 · Session order · 24d2b3a

Updated AGENTS.md, SESSIONS.md, SESSION_HANDOFF.md, CAMPAIGN_ROADMAP.md and DECISIONS.md to track the first unfinished row. Checked the sequence and documentation links. No gameplay changed or game tests ran. Session 01 remains unstarted. Begin by checking existing URLs and save restores before the rename.

## 2026-12-19 · Session 01 · Identity · 4dedd9e

Moved the game to `by-the-sword/`, changed the title and header, refreshed the gallery screenshot and updated apps.html, AGENTS.md, both READMEs, workshop.py and current documentation paths. Kept revision-specific links intact. Added a same-origin forwarding page at the old path. No changes to gameplay, save code or release bundles.

Verified the original checkout in local Chromium. Saved day one at Rest, slept and captured both saves. Reload restored day two and loading the named slot restored day one. Repeated with the captured storage after the move, including the old URL with a query and fragment and a direct visit to the new URL. The old index, gallery link, image and brand also passed. npm ci and bash build.sh passed, and local Markdown file targets resolved. Production routing remains untested until release.

Session 01 verified. Start 02 by tracing the River Gate layout and the walking and journal station lookups in first.ts, interior.ts and workshop.ts.

## 2026-12-19 · Session 02 · Workshop definition · 91b03d7

Started from `main` after PR #34. Added `room.ts` and `riverGate.ts`. The station list in `stations.ts` connects the journal and first-person controls to the same equipment. Updated `main.ts`, `workshop.ts`, `first.ts`, `interior.ts`, `trial.ts`, `broadside.ts` and `exhibits.ts`. Updated `ambience.ts`, `optics.ts` and `reconstruction.ts` to release room resources and ignore late model loads. Adjusted the camera override in `views.cjs`. Updated the README, interfaces, decisions and handoff. No save schema, release bundle or deployment changes.

- `npm run build`, all nine `npm run test:sim` suites and `node assets.test.cjs` passed. Expanded `yard.test.ts` to cover all ten stations from six starts and a different floor. A one-off comparison with `91b03d7` matched all ten anchors, 13 obstacles, 110 routes and 2,723,301 floor samples.
- Added `workshop.browser.test.cjs` to `test.cjs`. In a Performance-mode fixture, moved Forge to the yard and removed the knight. Walked up with W, pressed E, made ten nails, reloaded and used the journal to reach the same bench. Checked the camera position, shared stock and paused journey from a version 12 career. Ten viewer returns kept one room and one interaction per press. Verified teardown.
- The Chromium first-person, career and gallery checks passed, including two opening deliveries and reload during each unfinished stage. `shift.test.cjs`, `poster.test.cjs`, `regional-map.browser.test.cjs`, `trial.test.cjs` and `graphics.test.cjs` passed. A separate High-mode check delayed the GLB callback until after disposal and the scene stayed empty.

Session 02 verified. Software WebGL does not establish laptop performance. A second workshop and recovery after a failed room transition remain future work. Start 03 by tracing Forge access into the gallery and recording the actions in `docs/INPUT_ACTIONS.md`.

## 2026-12-19 · Session 03 · Action inventory · 3dfd44a

Started from `main` after PR #35. Added [INPUT_ACTIONS.md](INPUT_ACTIONS.md) and updated the README, interfaces, decisions and handoff. Removed Shift from walking, trial movement and stride in `first.ts`. Kept Shift-drag in the viewer. No changes to saves, timing rules, release bundles or deployment.

On the starting build, holding Enter on Help or Gifts immediately activated the new close button. Enter on a travel journal tab also counted as a click outside the panel. Updated `main.ts` to intercept repeated Enter, Space and Escape before activation, `atlas/map.js` to distinguish backdrop clicks and `atelier.ts` and `first.ts` to consume gallery Escape once.

- `npm run build`, all nine `npm run test:sim` suites and `node assets.test.cjs` passed. Checked local documentation links and anchors.
- The first-person, career, gallery and expanded `workshop.browser.test.cjs` suites passed via `node test.cjs`. Verified two opening deliveries, legacy stock, reload at every stage, the moved Forge via E, pin and journal, Shift during a route and Escape back to the desk.
- Added `input.browser.test.cjs` to `test.cjs` and ran it separately. Held Enter left Help, Gifts and the travel journal open. Keyboard tabs stayed in the journal. Held Space paused one trip once. Repeated initials, single-step tracing, H, J, nested Escape, saved signature and paused trip passed through the relevant checks and reload.
- Extended `hammer.browser.test.cjs`. Holding Enter on Commit left Heat Treat ready. A new press started heating. Reload restored the same pending stage and stamina. Hammer, heat, grind, regional map, named saves, poster, tools, delegation, mouse steering, graphics and `npm run test:trial` passed in Chromium 156.
- A separate browser probe ran `firstPerson` on the River Gate floor with a minimal scene and ten 100 ms steps. Forward walking covered 2.35 m and backing away from the knight covered 1.35 m. All camera samples including head movement matched with and without Shift.

Session 03 verified. The inventory marks actions checked only in source or simulation. Playwright answered native prompts and emulated touch. Physical input feel and laptop performance remain unmeasured. Start 04 with one Gamepad API path and a simulated A press at Forge that cannot activate the newly opened desk.
## 2026-12-19 · Session 04 · Xbox controls · 0e46c20

Started from `main` after PR #36. Verified Session 03’s shared station paths, held-key guard and [inventory](INPUT_ACTIONS.md). Added `gamepad.ts`, `controller.ts`, `controller.css`, `pad-focus.ts` and `pad-dialog.ts`. Standard controller samples now reach the active screen, including the atlas shadow root. The focus ring and button guide follow input changes. Save names and initials have a text grid. Destructive pad dialogs start on Cancel.

Connected walking, trials, panels, settings, the model viewer and slots in `first.ts`, `trial.ts`, `workshop.ts`, `main.ts`, `style.css` and `ledger.ts`. Updated `atelier.ts`, `hammer-ui.ts`, `heat.ts` and `grind-ui.ts` to use the same strikes, quench, passes and stage reservations. Updated `atlas/map.js` and its CSS for pan, zoom and focus. Updated the README, action coverage, interfaces, decisions and handoff. No save schema, scoring, release bundle or deployment changes.

### Simulated controller

- Added `pad-fixture.cjs`, `gamepad.test.cjs` and `gamepad.browser.test.cjs` and included the tests in `test.cjs`. The poller test checks the dead zone, scaled stick travel, delayed repeat, one press per hold, focus and teardown. The browser replaces `navigator.getGamepads` in a fresh Performance-mode profile. It advances the hammer and wheel clocks for repeatability. The first timing script charged a beat for changing zones. Counting only strikes corrected the test.
- Extended `workshop.browser.test.cjs` with a controller at the moved Forge. Checked neutral drift, cycling past missing equipment, starting a route with RT, right-stick takeover, switching back to H and holding A across the desk opening.
- The opening run accepted Osric, made charcoal, smelted a relic, trained on nails, traced a mark, slept, chose dagger parts and corrected a strike. Set the knife aside and resumed at each of the three stages with identical saved workshop state. Canceled a scrap prompt. Held A left heat ready. Quenching with RT held through Continue left the wheel idle. Disconnect and blur interrupted contact. Reconnect with RT held required release. X, Y and RT landed three knight hits before the paid delivery.
- Named a save AB, canceled and accepted overwrite, slept, restored through reload, canceled and accepted delete. Opened post and the twelve-stop list. Paused on the way to Wulfhamstead, reloaded, resumed, skipped and reloaded with one arrival and the same workshop and archive.
- A separate Chromium probe used a rank-unlocked fixture. Verified map pan and zoom, journal back, initials AB and lighting adjustment. Checked prompts at 1280 × 720 and 390 × 844. Moved the station prompt clear of the purse and raised the map controls above the button guide.

### Other controls and outstanding checks

`npm run build`, all nine `npm run test:sim` suites, `node assets.test.cjs`, `node test.cjs` and `npm run test:trial` passed. The first-person, career and gallery checks passed, including both opening deliveries and reload at each pending stage. Held keyboard input, hammer, heat, grinding, regional map and gifts, named saves, delegation and graphics passed in software Chromium 156. Local documentation targets and anchors resolved. The [action table](INPUT_ACTIONS.md) marks controls with source review only.

**Physical controller** remains untested. No physical input device was available in this environment. Keep 04 open. Test RT feel, drift, mixed input and prompt legibility using the [hardware check](INPUT_ACTIONS.md#physical-controller-check) before advancing to 05. These runs do not establish laptop frame rates.

## 2026-12-19 · Session 04 · Controller and keyboard menus · e00a4e6

### Shared layout

- Reworked `workshop.ts`, `ledger.ts`, `atelier.ts`, `journal.ts` and `menus.css`. The journal shows the commission beside a two-column station grid. Other spreads pair stock with supplies, endurance with unlocks, recovery with named saves and staff with production. A station reached on foot remains a category while browsing the journal. The Forge groups all five families with Tools and Stock. The empty drawing board can preview a highlighted part without adding it to the plan.
- Updated `controller.ts`, `gamepad.ts`, `pad-focus.ts` and `main.ts`. Bumpers change categories, triggers switch the next row, and D-pad or right stick follows the visible rows and columns. The left stick scrolls. Holding X gives model inspection its own controls. Q/E, Z/C and arrows or WASD use the same layout. Route keys before the walking handler so E cannot open a station and immediately change tabs. Pointer input hides device prompts.
- Updated the README, roadmap checklist, action inventory, career interfaces, decisions and handoff. No save format, economy, challenge scoring, checked-in release bundle or deployment changes.

### Checks and corrections

- Updated `pad-fixture.cjs`, `gamepad.test.cjs`, `gamepad.browser.test.cjs`, `input.browser.test.cjs`, `test.cjs` and added `menus.browser.test.cjs`. The fixture steers toward visible targets using controller samples. The focused menu check exercises row edges, device changes, a station return, stock inspection and the different style columns at 1280 × 720 and 390 × 844.
- The legacy career check caught a missing visitor import. Restored it and reran the check. The keyboard test could see both the atlas and workshop worlds during map teardown. Wait for the county dialog to detach before checking focus and query the workshop explicitly. The first pointer move can have zero movement deltas, so it also clears key prompts. A fresh career can have no stored data. The browsing test compares the full saved value before and after.
- `npm run build`, the asset check and all nine simulation suites passed. All components of `test.cjs` passed across the initial run and focused reruns after fixes. The final first-person check completed Osric and Mara. The simulated pad delivered Osric’s knife after three knight hits, restored a named save and completed the Wulfhamstead trip through reload. The reveal, shift, delegation, Tools, poster, trial and regional map browser checks passed. Reviewed desktop and phone layouts in software Chromium. The local preview served the built JavaScript and CSS. Documentation targets, anchors and input table columns passed validation.

**Still open**. No physical Xbox controller was attached. Follow the [hardware check](INPUT_ACTIONS.md#physical-controller-check) on this branch, starting with RT and the two columns of workshop destinations. Record repeat feel, diagonals and prompt legibility before advancing past 04.

## 2026-12-19 · Session 04 · Guild Ledger art and navigation · 59feb24

- Updated controller.ts and the controller, atlas, workshop and Forge styles. Triggers and Z/C stop at either end of pages, parts, products and stock. Controller mode hides the pointer and aiming dot and avoids stale mouse highlighting.
- Added guild.css and three original WebP sheets in textures/guild for parchment, leather, heraldry, hardware and painted inventory icons. Updated build.sh, main.ts, workshop.ts and atelier.ts. The self-contained poster keeps its SVG illustrations. Updated the README, action inventory, handoff and decisions.
- The build, asset check, poller test and expanded menus.browser.test.cjs passed. Checked repeated LT/RT at both ends, mouse and pad handoff, the yard, settings and atlas cursors, desktop and phone sizes. Verified the preview serves identical JS, CSS and all three sheets. Reviewed the ledger and Forge in software Chromium at 1280 × 720 and 390 × 844. This pass used focused regressions. No physical controller was available.
- Keep 04 open for the [hardware check](INPUT_ACTIONS.md#physical-controller-check). Start with the pointer over a station, then press RT twice. The live release is unchanged.

## 2026-12-19 · Session 04 · Start, HUD and weapon rotation · fcacfe1

- Added start-menu.ts and updated main.ts, controller.ts and pad-focus.ts. Settings opens first with fullscreen, graphics, look speed and sound. Controls and Guide use the shared top row. Click the right stick to rotate in Stock or the viewer. Click again or press B to exit. Hold X still works.
- Reused the three guild sheets in guild.css and workshop-ui.css for the HUD, dialogs, station pages, Start and bench controls. Returned the Forge to pale silhouettes on dark leather. Updated first.ts, workshop.ts and trial.ts. Scaled the stamina bar to 120 and kept projected station labels inside the sides of the viewport.
- Removed the old legends and reserved space from controller.css, menus.css, style.css and atlas/atlas.css, plus the unused prompt strings in hammer-ui.ts, heat.ts and grind-ui.ts. Updated the README, input inventory, interfaces, roadmap, decisions and handoff. Save data, scoring and release files are unchanged.
- Expanded menus.browser.test.cjs, gamepad.browser.test.cjs and workshop.browser.test.cjs. Checked the HUD from 320 to 1280 pixels wide. Verified that the preview serves the built HTML, JS, CSS and three guild sheets byte for byte.
- Passed npm run build, assets.test.cjs, gamepad.test.cjs and Chromium checks for menus, gamepad career, workshop, input, graphics, reveal and trial. The menu test compared the rendered weapon before and after turning, exercised Start using bumpers and Q/E, entered and exited fullscreen by click and handled simulated denial. The simulated pad also entered rotation during commission inspection and returned to finish selection. Local documentation links and action table checks passed.
- Session 04 stays open for the [hardware check](INPUT_ACTIONS.md#physical-controller-check). No physical pad was attached. Check browser fullscreen activation with a controller and read the controls from playing distance. The live release is unchanged.

## 2026-12-19 · Session 04 · Yard header and Forge selection · 2bca560

- Moved Menu alongside Workshop and Collection in main.ts and updated workshop-ui.css. Updated controller.ts and pad-focus.ts so LB/RB cycle the yard header and A confirms. Removed remote station selection from first.ts. Walking, station pins, journal routes, nested tabs and the knight's weapon controls remain available.
- Removed the thumbnail preview on hover and focus from atelier.ts, guild.css and menus.css. Only selected parts contribute to the drawing. Updated start-menu.ts, the README, input inventory, roadmap, career interfaces, handoff and decisions.
- Expanded menus.browser.test.cjs and workshop.browser.test.cjs. Moved a controller hint assertion before the mouse hover because pointer input clears gamepad hints. Checked the header at nine viewport widths from 320 through 1280 pixels. The controls fit without overlap and Menu opened by click.
- Passed npm run build, assets.test.cjs, gamepad.test.cjs, input.browser.test.cjs, reveal.test.cjs, workshop.browser.test.cjs and menus.browser.test.cjs. Verified header wrap, confirm and cancel, nearby interaction, both empty and partially selected designs, and unchanged menu navigation. Local links, input tables and preview HTML, CSS and JS matched the current build or documentation.
- Session 04 remains open for the [physical controller check](INPUT_ACTIONS.md#physical-controller-check). No Xbox hardware was attached. Start by closing the journal and cycling the header. The release bundle and live site are unchanged.

## 2026-12-19 · Campaign design · Character roles · 369f07e

- Added [roles in early England](GAME_DESIGN.md#roles-in-early-england) and revised the commission, fitting, art and referral examples. Lady Mara orders her brother’s retirement sword. A thief asks for a dagger with a shorter guard. Updated the campaign roadmap, decisions and handoff.
- Checked the examples against the patron, visitor and part definitions. Verified local links, heading anchors, table columns and `git diff --check`. This was a documentation change. No game build or gameplay tests ran.
- The playable commission, gift contact and test fixture still use Mara’s old title. Check those together with restored orders when changing game text. Session 04 remains open. Resume the [physical controller check](INPUT_ACTIONS.md#physical-controller-check) by closing the journal and cycling the yard header.

## 2026-12-19 · Campaign design · Desktop only · 97e30f4

- Set the [desktop-only scope](GAME_DESIGN.md#desktop-only) in the guide, campaign roadmap, decisions and handoff. Replaced the phone-width conversation check with the 1280 × 720 laptop baseline. Retained keyboard, mouse and Xbox controller coverage.
- Reviewed the current design and release criteria for mobile requirements. Checked local links, headings, table columns and `git diff --check`. No code, tests or release assets changed. No build or gameplay tests ran.
- Session 04 still needs the [physical controller check](INPUT_ACTIONS.md#physical-controller-check). Start on desktop by closing the journal and cycling the yard header. Laptop performance remains unmeasured.

## 2026-12-19 · Session 04 · Direct weapon rotation · 535a559

- Changed `gamepad.ts`, `controller.ts` and `main.ts` so the left stick or D-pad moves focus while the right stick turns the weapon in Stock and inspection. The right stick scrolls other menus. Held X preserves close-up panning and Stock zoom. Updated the hint and controls in `workshop-ui.css` and `start-menu.ts`, the README, input inventory, career interfaces, roadmap, decisions and handoff.
- Expanded `gamepad.test.cjs`, `menus.browser.test.cjs` and `gamepad.browser.test.cjs`. All passed. Compared rendered weapons before and after rotation, moved both sticks together, checked zoom, pan, focus after release and one-press exit. The simulated career completed smithing, knight practice, inspection, delivery, named saves and travel.
- The build, assets, nine simulation suites, workshop and input browser checks passed. Verified local links, table widths and served files against the build. A separate screenshot timed out during concurrent Chromium runs. The retry confirmed the hint and controls fit at 1280 × 720.
- No physical pad was attached. Keep 04 open for the [hardware check](INPUT_ACTIONS.md#physical-controller-check), starting at the yard header. Check rotation and focus together in Stock. Save data and checked-in release assets are unchanged.
