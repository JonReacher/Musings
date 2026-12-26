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

## 2026-12-19 · Commission fights and patron recommendations · 369f07e

- Started from the Session 04 merge on main. Added the optional [commission viewer](../commission-fights.ts) and its stylesheet to delivery and Collection in main.ts. Last Crossing shows Mara’s brother in a tournament. First Light shows Iven’s patrolman in a woodland ambush. The sword comes from the inspection model. Career.ts uses the existing standing and referral rules for the customer’s promise. No extra award for watching.
- Added [encounters/](../encounters/README.md) to the development build and included fighters.py, the 3D rig, poses, hardware and CPU drawing, three backgrounds, two sound mixes and recording credits. The separate eight-order demo uses tab storage. Added a [Forge tuning prompt](FORGE_TUNING_PROMPT.md) and updated the README, input inventory, decisions and handoff.
- Passed npm run build, assets.test.cjs, all ten npm run test:sim suites including patrons.test.ts and 128 cases in encounters.test.ts, plus encounters.browser.test.cjs and grind.browser.test.cjs in Chromium. Checked the 320 px demo and 360 px Collection, optional loading, reward after a loss, manual forging, scrubbing, dismissing the dialog and replaying after reload. Regenerating fighters.bin with NumPy reproduced the checked-in bytes. A separate browser check confirmed a playing, non-silent 4.04 s buffer and completion with the MP3 blocked.
- Career weapon dimensions and recovery are estimates from current ratings. Stage-to-measurement tuning remains open. Physical controller, speaker and laptop performance checks remain unverified. No release bundle or deployment change.
- For Forge tuning, start with Sir Aldred in the [demo](../encounters/README.md). For a numbered continuation, Session 04 is still open. Close the journal with a physical controller, press RB twice and A for Menu, then RB for Controls.

## 2026-12-19 · Forge tuning · 6595b7f

Started on `by-the-sword/commission-fights` from the open PR #37. Played Aldred’s demo first and confirmed his seven reputation and introduction to Sir Hugh. Followed a Smithing 12 career fixture through Mara’s offer, the three stages, inspection, delivery and Watch final. The starting viewer estimated reach and recovery from item ratings.

- Added [design and measurement rules](../forge-specs.ts), [Design specs](../specs-ui.ts) and specs.css. Updated atelier.ts, pad-focus.ts, workpiece.ts, hammer-ui.ts, grind.ts, grind-ui.ts, sword.ts and main.ts. Each selected plan survives reservation and reload. The anvil reports draw length, quench reports temper and the wheel reports balance before rework. The finished blade keeps its guard position as the section changes. Gave Guild trial its own ID because the hidden straw knight display shared its ID and covered the inspection controls.
- Updated career.ts, encounters/commissions.js, commission-fights.ts, commission-fights.css and [sword-bout.ts](../sword-bout.ts). Both patrons now request Tier I parts. A new measured order needs suitable parts and handling for a referral. Old stock keeps the existing rules. The archive records the customer’s promise. A surviving scout reports a death. Left the rig, tracks, audio, scenes, save version, material costs and stage timings alone.
- Added [calibration and playtest notes](FORGE_TUNING.md), updated the READMEs, session notes, interfaces, input inventory and decisions. Added forge-specs.test.ts and specs.browser.test.cjs. Updated simulations.sh, grind.test.ts, patrons.test.ts and encounters.browser.test.cjs. The Mara test now uses her own brief instead of copying Iven’s request.
- Passed `npm run build`, assets.test.cjs, gamepad.test.cjs and all eleven `npm run test:sim` suites, including the 128 demo cases. The new suite compares two executions of one plan, a precise mismatch, an outmatched fighter, two patrol swords and Aldred’s Quick forge. A different temper changed edge damage without changing recovery. The grade ceiling, payment and standing checks held.
- Chromium 156 passed workshop.browser, input.browser, menus.browser, gamepad.browser and specs.browser. Checked mouse, keyboard, simulated controller samples, 320 px specs, a 360 px inspection and report, cancel, preset switching, the empty board, saved custom plan, one material charge, trial entry and return, delivery, a lost final with a referral and Collection after reload. Fixed the timeline’s 2 px overflow on phones. A separate local check served two isolated tab fixtures, finished First Light with the requested parts and confirmed the 91 cm sword, the named referral and the patrolman’s survival without writing a career save on the normal origin.
- The Chromium first-person, career, gallery, reveal, hammer, heat and grind suites passed. Verified both opening deliveries in a fresh career, legacy stock and active orders, reload at every pending stage, correction and rework, a single finished item and wheel interruption. Confirmed the preview responses matched the local HTML, JS, CSS, demo and fighter data.
- `node encounters.browser.test.cjs` passed against the local build, including Aldred, untimed forging, legacy estimates, scrubbing, replay and a measured fatal patrol. A surviving scout reported the death and Iven’s promise remained separate. Checked relative documentation links and table structure. No release files or deployment changed.
- Session 04 still needs hardware. With a physical Xbox controller close the journal, press RB twice and A to open Menu, press RB for Controls, then walk to Forge and check the drawing and one-step slider changes. Record repeat, trigger feel, legibility and stick drift. Hardware audio and laptop performance remain unverified.

## 2026-12-19 · Captain Mara’s delivery demo · d72eca0

- Started on `by-the-sword/commission-fights` in PR #37. Added [build-time practice pages](../commission-demos.cjs) in build.sh for Last Crossing and First Light. Routed main.ts, ledger.ts, optics.ts and start-menu.ts through [storage.ts](../storage.ts) so both pages keep the earlier tab saves, names and graphics separate from a regular career.
- In the Mara demo, a successful delivery now opens the [final](../commission-fights.ts) after saving the transaction. Both Deliver and Identify & deliver take this route. [Mara’s brother](../sword-bout.ts) describes the counter, the feint or the late recovery. Captain Mara gives the saved verdict. Collection and career playback remain optional. Updated commission-fights.css, README, input inventory, decisions and handoff.
- Added fighter lines to forge-specs.test.ts and the [Mara demo browser check](../mara-demo.browser.test.cjs) using the stage inputs in quench.cjs. Passed the development build and all eleven simulation suites. Chromium passed specs.browser.test.cjs, including a measured career loss, a referral and a manual replay after reload. Verified the preview responses for both pages, JS, CSS and fighter data against the development build.
- Chromium passed mara-demo.browser.test.cjs with the requested parts and all three stages. Deliver started the film without another click and both speakers appeared at the end. The Guild trial also launched it. Confirmed manual Collection playback, one reward and separate tab saves. At 1100 × 680 the first layout scrolled the close button away. Rechecked the final frame, both replies and close control after placing the text alongside the film on desktop and below it at 360 × 780.
- The first encounters.browser.test.cjs run hit a 15-second page load timeout during concurrent WebGL tests. The full suite passed on its own with the original timeout, including manual launch, legacy swords, Iven’s patrol and unchanged rewards. Documentation link and table checks passed. No release files or deployment changed.
- Session 04 remains open. With a physical Xbox controller, close the journal, press RB twice and A for Menu, then RB for Controls. Check Forge selection and one-step adjustments on hardware. Speaker checks and laptop performance remain unverified.

## 2026-12-19 · Commission selection and Forge controls · aac56bf

- Started from PR #37 on `by-the-sword/commission-fights`. Added [Commissions](../commission-board.ts) and its stylesheet after Workshop, on the Forge desk and in the Forge catalog. Updated main.ts, workshop.ts, first.ts, ledger.ts, atelier.ts and atelier.css. Selecting work in the yard leaves the smith in place. The commission guidance no longer has a route to the Forge. Kept general station navigation. The selected patron and title follow the design into work and stock.
- Updated career.ts, [reserved groups](../commission-work.ts), smithy.ts and shift.ts for concurrent unlocked letters, separate drafts, village stock selection and safe switching. Added Set aside to hammer-ui.ts, heat.ts and grind-ui.ts. Paid work retains its original group, stage and serial. A sale keeps the commission. Delivery goes through the existing inspection and reward rules.
- Changed encounters/commissions.js, encounters/demo.js, forge-specs.ts, specs-ui.ts, controller.ts and start-menu.ts. Three adjustable measurements determine planned inertia. B keeps a selected preset. Updated README, Forge calibration, career interfaces, input inventory, decisions and handoff.
- The build, controller input suite and all eleven simulations passed. Updated patrons.test.ts and forge-specs.test.ts with two simultaneous commissions, wrong-order rejection, switching paid stages, a village sale and the new inertia calibration. Chromium passed specs.browser, menus.browser and workshop.browser with simulated pad navigation, a moving station fixture, preset selection with B, keyboard changes, phone sizing, inspection and replay.
- The first [commission board browser check](../commission-board.browser.test.cjs) exposed the previous Forge tab reopening after testing in the yard. Cleared the station tab when leaving it and reran successfully. Verified two briefs for Iven, a stored design, reserved work across reload, a 320 px detail view, testing the selected stock ID, a correct receipt, resume without another charge, scrap and restart, a village delivery and an independent sale. Added physical proximity to the Forge check so selecting work at its stand opens the design.
- [Mara’s browser check](../mara-demo.browser.test.cjs) passed with acceptance and delivery through the new board, both automatic replies, Guild trial, a single award, mobile sizing and isolated saves. The separate encounter demo showed three controls and recalculated Aldred’s planned inertia from 0.223 to 0.226 kg·m² when length changed. Preview responses matched the built HTML pages, bundle, CSS and both encounter scripts.
- The fresh-career fp.test.cjs walkthrough passed from charcoal and nails through the mark, Osric’s knife, Mara’s sword, payment and reload. Verified that commission guidance has no Forge travel button and the general navigation grid still works. The updated controller check confirmed that selecting a preset and pressing B writes the commission draft. Documentation links and tables passed. No release files or deployment changed.
- Session 04 remains on the physical Xbox check. Close the journal, press RB once and A for Commissions. Check B, then LB and A for Menu. Walk to Forge and try choosing a job, keeping a preset with B and moving one slider by one step. Record trigger feel, legibility, drift and repeat timing on hardware.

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

## 2026-12-19 · Integrate commissions and Xbox viewing controls · f081268 and db445bc

- Reconciled PR #37 with main in `main.ts`, `start-menu.ts` and the [controls guide](INPUT_ACTIONS.md#xbox-controls). Kept the four workshop headings, RS rotation hint, left stick or D-pad navigation and both sessions’ design notes. The weapon view code matches db445bc. The two extra B actions in `controller.ts` apply only inside the commission board and Design specs.
- The development build, all eleven simulation suites, assets, gamepad unit checks and menu browser tests passed. Simulated Xbox input confirmed simultaneous rotation and navigation, zoom and X panning. A separate check backed out of commission details at widths of 1280 and 390 pixels without changing the save.
- The [controller career](../gamepad.browser.test.cjs) passed inspection rotation and one-press B exit, delivery, restore and travel. The [Design specs check](../specs.browser.test.cjs) passed preset retention with B, reload, Mara’s referral and a single award across replays. Checked documentation links and tables and compared the served files to the build.
- Session 04 remains open for a [physical Xbox check](INPUT_ACTIONS.md#physical-controller-check). Close the journal, press RB and A for Commissions, then check both sticks in Forge Stock and B in inspection. No physical controller was attached. The release files are unchanged.

## 2026-12-19 · Session 05 · Walking · 6e49a20

Started the requested walking work on `by-the-sword/05-walking` from the fetched `main` after PR #37. Confirmed the River Gate definition, shared station actions, commission board and direct Xbox weapon controls. Session 04's hardware check remains open. The cloud computer has no physical controller.

- Added [walking.ts](../walking.ts) and updated [first.ts](../first.ts). Check whole segments against the walkable floor and the same padded obstacles. Keep the grid for detours, simplify the path and round turns where they fit. Advance and look ahead by distance. Manual input drops the route and any requested trial item. Updated the README, career interfaces, action inventory, decisions and handoff. Room layout, save keys, timed stages, release bundles and deployment are unchanged.
- A one-off comparison sampled 160 routes at intervals of at most 2 mm. On the starting revision, 136 segments crossed blocked space despite valid endpoints. The same check found zero on the new routes. The gate-to-Forge walk went from 54 waypoints to six. A separate seeded run reached all 1,400 destinations over 28,888 variable-length frames without a blocked step.
- Expanded [yard.test.ts](../yard.test.ts) to sample each leg and each frame at intervals of at most 5 mm, including the doorway in both directions. All ten stations from six yard starts and all station pairs passed at 60 fps, 5 fps and 420 ms per step. Checked the exact stand, stride distance, look-ahead with different point spacing, an alternate floor and a disconnected floor.
- A Chromium probe ran the first-person camera on the River Gate floor with a minimal scene. Sideways head motion briefly crossed the left doorpost between frames. After fading that motion near obstacles, 40 walks from the gate reached the requested station once each. All 4,019 camera frames stayed clear with input intervals of 16.7, 200, 420 and 1,050 ms. The last case exercised the existing 420 ms cap. These synthetic timings do not establish laptop performance.
- Extended [workshop.browser.test.cjs](../workshop.browser.test.cjs). D, left arrow, Escape, either simulated stick and B each stopped a journal walk to Trade. Reload while walking restored the same career at the gate. The moved Forge opened from the pin, journal and E. The development build, all eleven simulation suites, assets and straw knight trial passed.
- `node test.cjs` passed in Chromium 156, including both opening deliveries, reload at each paid stage, input and menu checks, the simulated Xbox career, named restore and travel through reload. The first-person and workshop checks ran again after the camera adjustment. Local documentation links, anchors and table widths passed.

Keep 03 as the last verified row. Resume the [Session 04 hardware check](INPUT_ACTIONS.md#physical-controller-check) on this branch. With a physical Xbox controller at 1280 × 720 in Performance mode, close the journal, press RB then A for Commissions and check B to return. Record actual device results before closing 04 and verifying 05 in order.

## 2026-12-19 · Sessions 04 and 05 closeout · e69bd59

The owner confirmed the Xbox actions already on `main` are as intended. That closes Session 04 and supersedes the earlier instruction to wait for hardware. The controller career checks used simulated input. No physical controller test ran in Cloud.

Rebuilt the game at `e69bd59` and compared the served JavaScript with the build. All eleven simulation suites, the gamepad unit checks and the Chromium workshop test passed again, including the gate-to-Forge turn, keyboard and stick takeover, cancellation and reload. Verified Session 05 and updated the [handoff](SESSION_HANDOFF.md) and this log. The closeout changes no controls, game code or release bundles.

Next is **06 · Sightlines**. Capture the gate, yard and Forge before editing the scenery. Laptop performance remains unmeasured.

## 2026-12-19 · Sessions 06–08 · River Gate environment · fbd3ec7

Started `by-the-sword/06-08-river-gate` from the fetched `main` at `fbd3ec7`. The owner requested the three environment rows together. The [comparison](river-gate/README.md) records views, camera settings, device limits and rendering counts.

- **06 · Sightlines.** Captured the gate, yard and Forge before moving the settlement. [Meadow](../meadow.ts), [terrain](../terrain.ts) and [village](../village.ts) open a view across the valley. Both ends of the painting overlap, with trees at different distances in front. The new [foliage sheet](../textures/meadow.webp) shares two tree shapes and grass. The yard and [walking boundary](../riverGate.ts) remain fixed.
- **07 · Houses.** Built the [porch cottage](../cottages.ts) first from the supplied reference. Checked its roof, porch and footing from the yard and both sides. After closing the eaves, the yard view took 109–116 ms per warm software draw against 109–121 ms before the work. Added the low shuttered croft and steeper thatched hall. Six buildings share the three designs.
- **08 · Cart roads.** [Curved wheel paths](../cart-roads.ts) and footpaths use the ground's existing shadow texture. Grass thins where the wheels pass. Added a closed field gate and capped exposed stakes. A clearance check caught the lane clipping the far hall and an abrupt change in slope under the far croft. Rerouted the bend and blended overlapping plots.
- **Verification.** The development build, eleven simulation suites and workshop asset check passed. The [yard test](../yard.test.ts) now includes [2,896 footing samples and lane clearances](../scenery.test.ts) alongside 160 walking routes. Running the new test with each earlier fault restored separately detected both. The [browser check](../scenery.browser.test.cjs) passed the two panorama overlaps, paired wheel marks, small sideways movements and reload. Inspected the yard from both ends, the approach, the gate, the Forge and Trade. The High graphics selector and straw knight trial passed during development.
- **Regression checks.** `node test.cjs` passed during the work, including the opening deliveries, gallery, workshop, keyboard, menus, simulated Xbox career, named restore and travel through reload. The full run spanned the visual refinements. Repeated the build, simulations, assets, scenery, High graphics and workshop checks on the final code. All passed, including ten viewer returns and room teardown. No changes to input, the career, saves, trial rules or release bundles.
- **Performance.** The initial combined scene had fewer triangles but took longer to draw in software. Kept the planting, removed the buried corners of each grass clump and sampled the combined ground mask once. The final yard capture drew 18 calls and 122,035 triangles against 32 and 183,490 in the original capture. The median of nine warm draws was 108 ms on both builds. See the [comparison](river-gate/README.md) for all three cameras. SwiftShader cannot establish integrated graphics frame rates. Keep the laptop, stocked save and physical input checks in Session 10.

Verified through **08 · Cart roads**. Resume **09 · Proficiency**. Read the [control trace](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest), inspect the saved stage challenges in [workpiece.ts](../workpiece.ts) and record the existing Tier I results at Smithing 12, 37 and 62 before changing timing.

## 2026-12-19 · River Gate music and birdsong · 8f88859

The initial checkout at `6e49a20` predated the last four sessions. Fetched `main`, verified the Session 08 handoff and started `by-the-sword/river-gate-audio` at `8f88859`. This is a separate audio change before Session 09.

- Verified the original CC0 listings for RandomMind’s two medieval pieces and isaiah658’s bird recording. Added the [recordings and credits](../audio/README.md) to the development build through `build.sh`. Together the three MP3s use 5,946,042 bytes. FFmpeg measured each track at −22.0 LUFS integrated. With birds at their outdoor level, each track measured −33.9 LUFS at the default Soft setting. Those measurements cover the recordings alone.
- [Playback](../soundtrack.ts) starts after input, keeps the current track through crafting and pauses for the map, fights and a hidden tab. Updated `main.ts`, `first.ts`, `regional-map.ts`, `commission-fights.ts`, `start-menu.ts` and `workshop-ui.css`. [Ambience](../ambience.ts) loads a separate bird loop with the room and fades it near the hearth. The browser stores the master switch and music level outside the career. Updated the README, input inventory, decisions and handoff.
- The build, all eleven simulations, workshop asset check and gamepad unit tests passed. Chromium 156 passed the [audio check](../audio.browser.test.cjs) with gesture enforcement, saved mute, music off with audible bird gain, simulated Xbox adjustment, map, simulated visibility changes, Forge, both track endings at accelerated playback, teardown and missing files. Inspected Settings at 1280 × 720 and adjusted row spacing to fit the page. Verified the served tracks, JavaScript and CSS against the build.
- The [Mara demo](../mara-demo.browser.test.cjs) checked the music clock before, during and after the automatic final. The two replies, manual replay, Guild trial and isolated saves passed. Menu, workshop, input and regional map checks passed, including reload and travel.
- The first-person walkthrough passed footsteps, both opening deliveries, sleep and reload. Local documentation links, table widths and `git diff --check` passed. The mix has not been heard on physical speakers. No release bundle or deployment changed.

Verified through **08 · Cart roads**. Resume **09 · Proficiency** by reading the [repeatable playtest](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest), checking saved challenges in [workpiece.ts](../workpiece.ts) and recording the same Tier I trace at Smithing 12, 37 and 62 before tuning.

## 2026-12-19 · Continuous workshop music and lower volume · 25f9ec0

The player reported that music stopped and returned after leaving a menu. The exact trigger on that device is unknown. A forced pause in the old [player](../soundtrack.ts) could last until the next input. The originals also had about five and four seconds of near silence at their ends.

- Replaced the separate music files with [one loop](../audio/README.md) containing both pieces, with short overlaps at 2:30 and 6:18.4. Added automatic recovery from an unexpected pause in `soundtrack.ts`. Reduced Faint, Soft and Full to 60% of their previous values. The bird recording and effects are unchanged. Updated the README, handoff and decisions.
- FFmpeg measured −22.0 LUFS before playback gain and found no stretch at or below −42 dB lasting 200 ms through the repeat. The build and [audio browser test](../audio.browser.test.cjs) passed. Chromium crossed both transitions at accelerated playback and recovered from a forced pause without input. The test checked the three levels, mute, preferences, map, simulated hidden tab, Forge, teardown and missing audio. The [Mara demo](../mara-demo.browser.test.cjs) passed including pause and resume during the final, replay and the Guild trial.
- Updated the existing private workshop preview in place with a new script version. Both MP3s matched the tested build. Deployment succeeded. Playback was tested on the local build only. The hosted preview and physical speakers remain listening checks. The public release is unchanged.

Verified through **08 · Cart roads**. Resume **09 · Proficiency** with the [repeatable playtest](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest) and saved challenges in [workpiece.ts](../workpiece.ts). Run `npm run test:sim` and record the same Tier I trace at Smithing 12, 37 and 62 before tuning.

## 2026-12-19 · Public release from `02c1b28`

Refreshed the checked-in game, styles and HTML. [publish.sh](../publish.sh) updates the cache versions and can write into a staged copy of the site. A clean build matched the release. All eleven simulation suites, the workshop asset check and gamepad unit tests passed. Chromium checked music levels, both song transitions and recovery after pausing. Check the public files after deployment. Resume **09 · Proficiency** with the Tier I control trace. No gameplay or save rules changed in this release step.

## 2026-12-19 · Automatic publishing from `239cf19`

The [release run](https://github.com/JonReacher/Musings/actions/runs/50544883468) tested and rebuilt the game, committed the versioned URLs in `2f3c18f` and triggered a [successful Pages deployment](https://github.com/JonReacher/Musings/actions/runs/50544909590). The live script, styles and HTML matched the local build. Chromium opened Commissions and played the score on the public domain. The local audio, commission board and workshop browser checks passed.

The initial request duplicated a build that Pages had already started. Added a check for an existing build and a timeout, plus [retry instructions](../README.md#publishing). The workflow now runs the release script directly in the checkout. Verify the next push with unchanged game files skips the bot commit. **09 · Proficiency** remains next with the Tier I trace.

## 2026-12-19 · By The Sword title screen · 239cf19

- Added the [forge painting](../textures/title.webp), [title menu](../title-screen.ts) and [button styles](../title-screen.css). The original chat PNG was unavailable as a workspace file. The WebP is a close reproduction made with the approved picture as the reference. Checked the layout in Chromium at 1280 × 720, 960 × 620, 1200 × 510 and 820 × 820.
- [Main](../main.ts) defers career setup, WebGL and play time until a game is chosen. [Workshop](../workshop.ts) and [first-person rendering](../first.ts) keep input, visitors and effects off until the loaded frame is revealed. The score continues across both fades. Updated [controller dispatch](../controller.ts), [Settings](../start-menu.ts), [storage](../storage.ts) and [Rest](../ledger.ts). Kept existing save keys and practice pages.
- Added [title checks](../title.browser.test.cjs) to the browser suite and directed the existing workshop tests and view captures to the current career through [the shared fixture](../career-fixture.cjs). Updated the README, input actions, decisions and handoff.
- The development build, eleven simulation suites, workshop assets and gamepad unit checks passed. Chromium passed the title checks with autoplay permitted and with a required gesture. Holding back the valley texture kept the painting up with no buttons or sound effects until the first draw. A separate High graphics check delayed the GLB and verified the reveal. The title checks also passed cancellation, named restore, autosave, Rest reload, reduced motion and saved mute. The [audio suite](../audio.browser.test.cjs) passed interruptions, both music transitions, preferences and missing files.
- The existing browser suite passed across the change, including both opening deliveries, legacy progress, unresolved work, gallery, workshop teardown, keyboard controls, menus, simulated Xbox crafting, sale, named restore and travel through reload. Ran the new title test separately on the final build. Local documentation links and `git diff --check` passed. Physical audio and controller feel remain untested. No release bundles or deployment changed.

Verified through **08 · Cart roads**. Resume **09 · Proficiency** with the [repeatable playtest](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest). Inspect the saved challenges in [workpiece.ts](../workpiece.ts), run `npm run test:sim` and record the same Tier I trace at Smithing 12, 37 and 62 before tuning.

## 2026-12-19 · Fullscreen on career launch · 424b367

- The [title screen](../title-screen.ts) requests fullscreen when the player starts or loads a career. Added a persistent Fullscreen or Windowed choice to [Settings](../start-menu.ts) and adjusted [row spacing](../workshop-ui.css). Updated the README, input inventory, decisions and handoff.
- The development build and [title](../title.browser.test.cjs) and [menu](../menus.browser.test.cjs) tests passed in Chromium. Verified click and Enter, exit while loading, a blocked request, persistent Windowed mode, audio and save transitions. A separate check verified that a manual exit on the title survives New Game and that Settings fits at 1280 × 720. Other browsers and physical controller activation remain untested. No release bundles or deployment changed.

Verified through **08 · Cart roads**. Resume **09 · Proficiency** with the [repeatable playtest](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest). Inspect the saved challenges in [workpiece.ts](../workpiece.ts), run `npm run test:sim` and record the same Tier I trace at Smithing 12, 37 and 62 before tuning.

## 2026-12-19 · Session 09 · Proficiency · 5ce987f

Fetched `main` after the title and fullscreen release and started `by-the-sword/session-09-proficiency` from `5ce987f`. The initial checkout at `239cf19` was behind. The public HTML, script and styles matched the release. Built in `dist/`, passed all eleven original simulations and recorded the [Tier I controls and offsets](SKILL_AND_TIMING_BASELINE.md#session-09-proficiency) at Smithing 12, 22, 37, 52 and 62 before changing timing.

- [Workpiece](../workpiece.ts) saves a versioned fraction of the mastered window on each new challenge. [Hammer](../hammer.ts), [heat](../heat.ts) and [grind](../grind.ts) use the saved setting. Updated `atelier.ts`, `grind-ui.ts` and the heat and wheel styles. Kept the original rules for paid work without timing data. The first pass changed the poor Counterattack blade’s dimensions. Restoring the partial-credit limits preserved all six calibration results. See [decisions](DECISIONS.md) and the [interface](CAREER_INTERFACES.md#forge-stages-for-b-c-and-d).
- Added [simulation coverage](../proficiency.test.ts) to `simulations.sh` and updated the heat and grind fixtures. All twelve suites passed. Tested both edges and one millisecond beyond them across 125 combinations. Centered attempts still cost 40 stamina and 270 minutes on Tier I. A 120 ms late novice run scored 70 / 92 / 88 and made a Common sword worth 72 silver. Verified old challenges, held work after training, signed grinding errors, rework, the replacement knife and its sale.
- Updated `quench.cjs`, the simulated gamepad and heat checks and added the [proficiency browser check](../proficiency.browser.test.cjs). Chromium 156 passed the new and old dialogs, recovery from zero silver and stock, an XP change after reservation, reload and the shortest anvil bracket with simulated RT. The build, asset and pad checks passed. Ran `node test.cjs` across development, including both opening deliveries, named saves and simulated Xbox travel. Repeated the focused hammer, heat, grind, proficiency and specs tests on the final build. All passed.
- [Development pages](../commission-demos.cjs) use the existing tab-local storage. A screenshot delayed the first strike during a separate visual check. With the interaction clock fixed before opening the anvil all five Tier I pages scored 100 / 100 / 100 and left the normal career untouched. Inspected the 1280 × 720 novice and master views. Updated the README, input inventory, calibration notes, timing baseline and handoff. No release bundles or deployment changed.

**Verified through 08. Keep 09 open.** The cloud computer had no physical controller or target laptop. Start the [hardware playtest](SKILL_AND_TIMING_BASELINE.md#hardware-playtest) at `/proficiency-12.html` in Performance mode. Compare the five Tier I levels and the 79.2 ms Tier IV hammer at Smithing 57 before accepting or revising the shortest windows.

## 2026-12-19 · Session 09 · Harder novice smithing and forge feedback · f7bf569

Continued on `by-the-sword/session-09-proficiency` after the owner’s first sword test. The private Session 09 preview now serves the revised build at the existing address. The public game and release bundles are unchanged.

- [Workpiece](../workpiece.ts), [hammer](../hammer.ts), [heat](../heat.ts) and [grind](../grind.ts) reserve and apply version 2 on new non-daggers. Daggers and previous work retain their settings. Added a Smithing 100 comparison in [the demos](../commission-demos.cjs). Updated the README, design, [timing table](SKILL_AND_TIMING_BASELINE.md#harder-opening-for-longer-weapons), calibration, interfaces, input notes, decisions and handoff.
- [Anvil](../hammer-ui.ts) advances zones, swings on accepted hits and plays a local [CC0 recording](../audio/README.md). [The heat view](../main.ts) isolates the blade or head. [Grinding](../grind-ui.ts) shows [the bevel, contact and sparks](../grind-scene.ts). Updated the stage styles and [Xbox prompts](../controller.css).
- Build, assets, gamepad and all twelve simulation suites passed. [125 combinations](../proficiency.test.ts) covered both edges and one-millisecond misses. The same late novice run went from Common at 72 silver to Rough at 47. Centered runs retained full credit and the same costs. The poor Counterattack control lost as before with new measurements of 71 cm, 1.21 kg, 10 cm and 0.096 kg·m².
- Chromium passed hammer, heat, wheel, proficiency, specs and the simulated Xbox career. Verified browser playback of the strike, automatic advancement, control glyphs, interruption, rework, saves and revival of old challenges. Inspected the three stages at 1280 × 720, narrow wheel layout and all three pass positions. The level 100 demo restored the 55% window and left the normal career alone. Confirmed the private deployment succeeded with updated script and style URLs.

**Verified through 08. Keep 09 open.** Collect the owner’s feedback and run the [hardware check](SKILL_AND_TIMING_BASELINE.md#hardware-playtest) on a slower laptop with a physical controller. Start a fresh Tier I sword at Smithing 12. Check audio, readability, missed pulls and the shortest Tier IV interval. The time to reach Smithing 100 remains unmeasured.

## 2026-12-19 · River Gate soundtrack · 5ce987f

- Replaced *Exploration* with Kevin MacLeod’s *The Britons* in [river-gate.mp3](../audio/river-gate.mp3). Used the separate recording of RandomMind’s *The Bard’s Tale* from `25f9ec0` to avoid carrying over any of the former second song. The new loop runs 7:34.7. The second song starts at 2:30. Versioned the URL in [soundtrack.ts](../soundtrack.ts) and kept existing sound levels and birdsong.
- Added artist and license links and editing notes to [the Guide](../start-menu.ts), the MP3 metadata and [recording notes](../audio/README.md). Updated `workshop-ui.css`, the game README, decisions and handoff. The [audio test](../audio.browser.test.cjs) checks the credit, license and new duration and plays across both transitions.
- FFmpeg measured the encoded sections at −21.9 and −22.0 LUFS. Listened to both joins, compared the decoded tracks with the sources and verified the served audio URL version. The build, all eleven simulation suites, asset checks and gamepad unit tests passed. Chromium passed audio playback, interruption recovery, missing files, title, menus and the Mara demo. The credits fit at 1280 × 720 and 850 × 545.
- The player’s speakers remain untested. No deployment or generated release files changed. After release, listen at 2:30 and 7:35 on the player’s device.

The release combines this audio change with the Session 09 forge and controller update from `c412250`, including its separate hammer recording. On the merged build, all twelve simulations, the asset and gamepad checks and the Chromium audio and proficiency tests passed. **Verified through 08. Keep 09 open.** Resume with the [hardware playtest](SKILL_AND_TIMING_BASELINE.md#hardware-playtest) on the slower laptop with an Xbox controller and a fresh sword at Smithing 12.

## 2026-12-19 · River Gate performance review · e6452bb

Separate task on `work`. Built and tested in `dist/`. Left the checked-in release bundles, public game and private preview untouched.

- [Review and measurements](PERFORMANCE_REVIEW.md), [benchmark](../performance.cjs) and README describe the ten-weapon fixture, matched views, limits and next experiments. The stocked gate dropped from 961 to 267 draws and the workshop geometry arrays from 37.8 to 15.4 MiB.
- Updated `interior.ts`, `lighting.ts`, `surfaces.ts`, `terrain.ts`, `village.ts`, `first.ts`, `trial.ts` and `trialModels.ts` for indexed batches, local shadow blur, texture ownership, resize and idle work. Updated `sword.ts`, `exhibits.ts` and `commission-fights.ts` to batch engravings and blade surfaces and share rack geometry. All 1,048,576 shadow mask pixels and the decoded control drawing matched. Checked nine River Gate views and fifteen thumbnails.
- Moved weapon image generation into [portraits](../portraits.ts). Updated `atelier.ts`, `main.ts`, gallery styles, capture waits, menu and [portrait tests](../weapon-portraits.browser.test.cjs). The journal can now close without waiting for a full set of pictures. The [anvil](../hammer-ui.ts) uses keyboard and click timestamps. Changed the timing marker styles, `grind-ui.ts`, input notes, hammer and proficiency tests and `quench.cjs`. No progression, quality preset or save format changes.
- The build, twelve simulation suites, workshop assets and gamepad checks passed. Chromium passed the main browser suite, all three stages, proficiency, specifications, commissions, Mara, encounters, audio, regional map, trial, scenery and High graphics. Reran gallery and portrait checks after prioritizing the visible design. Ten visits to Woolford left the listener and workshop renderer counts stable after warmup. Forced Balanced returned from a resize with missing artwork and the GLB blocked. Missing ledger sheets were requested more than once.
- The [controlled runs](PERFORMANCE_REVIEW.md#controlled-timing) on SwiftShader reduced median warm entry from 7,848 to 5,405 ms and the longest warm walking interval from 1,830 to 326 ms. The worst return frame rose by 31 ms and warm hammer p95 rose by 4.5 ms. The target remains unmet on software. All eight attempts scored 100 at every stage with the same costs and zero covered workshop draws.

**Verified through 08. Keep 09 open.** The cloud host has software WebGL and no physical Xbox controller. Build this branch and start a fresh sword in Performance at `/proficiency-12.html` on the slower laptop for the [hardware playtest](SKILL_AND_TIMING_BASELINE.md#hardware-playtest). Record missed trigger pulls and readability. The Session 10 hardware comparison remains outstanding.

## 2026-12-20 · Session 10 · First integrated pass · e6452bb

The initial checkout was at `5ce987f`. Fetched `main`, confirmed the Session 09 timing and soundtrack merges, then started `by-the-sword/session-10-integrated-pass` from `e6452bb` at the owner’s request. The roadmap allows the integrated pass with the preceding work as available. The physical proficiency playtest is outstanding. Session 08 remains the last fully verified row.

- [Patrons](../career.ts) use only Lady Mara’s recorded Last Crossing referral for Iven’s first introduction. Updated her title on the brief, [gift address](../gifts.ts), [fixture](../career-fixture.cjs), and [restored letters and receipts](../main.ts). [Patron tests](../patrons.test.ts) compared actual handovers and serialized offers. The four journal cases kept identical terms. Existing money, trust, unlocks, accepted terms and referral flags survive.
- Added the [conversation component](../conversation.ts), [styles](../conversation.css), two original AI-generated WebP portraits, [scroll support](../pad-focus.ts) and [journal entry](../workshop.ts). The [isolated demos](../commission-demos.cjs) compare First Light with and without a recommendation. Updated the [Mara](../mara-demo.browser.test.cjs) and [measurement](../specs.browser.test.cjs) tests.
- [Travel](../atlas/map.js) saves departure, deliberate pauses and one completed stop with an optional [pending visit](../atlas/roads.ts). [Nell](../regional-map.ts) can reopen the existing Woolford post. Closing or replaying travel cannot issue a reward. Extended the [controller journey](../gamepad.browser.test.cjs) and added [integrated coverage](../integrated.browser.test.cjs) to [the browser suite](../test.cjs).
- The development build, all twelve simulations, workshop assets and gamepad unit checks passed. Chromium passed the referral cases, held input, dismiss and reopen, single acceptance, missing portraits, muted play, resize, long text, paused travel, reload during the visit, reduced motion and return travel. Keyboard and mouse and the simulated Xbox controller each lost the first sword to a bad quench, reloaded and reserved a fresh sword with exactly one replacement. Updated the README, input inventory, interfaces, decisions and handoff.
- The [matched workshop runs and ten contact cycles](INTEGRATED_PASS.md) use [the route benchmark](../river-gate.bench.cjs) and [contact benchmark](../contacts.bench.cjs). All eight control swords scored 100 on each stage. Software walking p95 rose from 150.0 to 183.3 ms. The opening walk requested no portraits or atlas art. Correcting retained Playwright handles removed apparent listener growth. No release bundles or deployment changed.
- The title, first-person opening, older career, gallery, alternate workshop, input, gamepad unit, menu and full simulated Xbox suites in `node test.cjs` passed. The last script caught a test race on reopening Iven after the long-text check. Chromium returned focus before the old dialog’s close event. Updated the check to wait for removal and compare the open dialog. The complete integrated script passed on rerun. Standalone map, Mara demo, specs, commission board, named save, graphics and all three forge stage checks passed. The longer 50-cycle measurement retained 131 listeners, 30 textures and two queued callbacks. The collected JavaScript heap grew by 510,232 bytes.

**Stay on Session 10.** Begin with a physical Xbox controller and fresh Tier I sword at `/proficiency-12.html` to address the outstanding 09 check. Then repeat the matched runs on a modest integrated-graphics laptop. Use `/recommended.html` and `/first-light.html` for the player questions. Leave Session 11 and additional rooms untouched.

## 2026-12-20 · Session 10 · First Light player feedback · 0564fbc

- [Iven](../textures/portraits/iven.webp) and [Nell](../textures/portraits/nell.webp) now use the player’s choice of four samples, stylized 3D. Replaced both AI-generated stills at 540 × 720. Verified their framing in the workshop and market.
- The [journal](../workshop.ts) and [board](../commission-board.ts) show the same invitation. [Mara’s referral](../career.ts) controls both the credit and the line about her brother. Iven discloses the request in conversation. Only acceptance starts the clock and adds the full text to the journal.
- [Delivery](../main.ts) gives Iven one observation. Negative verdicts no longer end in automatic praise. A [successful patrol](../commission-fights.ts) keeps the reply the player liked. A surviving scout reports a loss. No change to payment, standing, referral eligibility or earlier saves.
- Documented [early work and the pace of invitations](GAME_DESIGN.md#river-gate-apprenticeship) for Session 19. The proposal moves from tools to dagger sales and local trust before a sword commission. The proposed dates, supplies and interactions remain unimplemented. Updated the roadmap, README, interfaces, playtest, decisions and handoff.
- The build, twelve simulations, workshop assets and gamepad unit checks passed. Updated the patron, measured sword, integrated, commission board and encounter tests. Chromium also passed the Mara demo, grind and specification checks. An uneven 86 cm sword earned one correction at handover and praise after the patrolman survived. A fallen patrolman produced no endorsement. Replay left the saved receipt and silver intact. Tested the packaged private demos through both entrances, including review, release and storage isolation. Refreshed the owner-only preview. Public game unchanged.

**Stay on Session 10, verified through 08.** Revisit the two invitations and compare delivery with the report in fresh tabs. Repeat the shortest windows, controls and performance checks on the player’s laptop with a physical Xbox controller. The new pacing still needs its own playtest.

## 2026-12-20 · Campaign design · The master at River Gate · 5f17b84

Updated the [game design guide](GAME_DESIGN.md#the-master-blacksmith) with the old smith’s occasional assignments, dry asides on the first commission and first sword, a failed quench conversation and a gradual handover of responsibility. Proposed the first hammer and wheel upgrades through practice with him. Added a voice exercise for Iven, Nell and Lady Mara and a [new AI-generated Nell study](../textures/portraits/nell.webp) beside the existing Iven reference. Linked the guidance from [Sessions 16 and 19](CAMPAIGN_ROADMAP.md#1620--people-trade-and-a-reason-to-leave) and updated the decisions and handoff.

Checked the Markdown links, rendered the tables and reviewed both portraits side by side at 240 × 320. The lesson sizes, pace and dialogue await playtesting. No gameplay code, published art or preview changed. **Stay on Session 10, verified through 08.** Start with the invitation on `/recommended.html`, compare `/first-light.html` and continue the outstanding physical Xbox and laptop checks.

## 2026-12-20 · Session 10 · Nell’s approved portrait · 5216a0c

Moved the approved 540 × 720 study into [Nell’s conversation](../textures/portraits/nell.webp) and pointed the guide and earlier log at that asset. Updated the decisions and handoff. The master and Lady Mara were shown together for review only. Iven and gameplay are unchanged.

The development build and workshop asset check passed. Chromium fetched the exact approved bytes on arrival in Wulfhamstead, showed Nell again after reload and opened Woolford’s gift counter. Only the Nell image changed in the owner-only preview. The public game is unchanged. **Stay on Session 10, verified through 08.** Begin with the two First Light invitations, then repeat the map visit and outstanding controller and performance checks on the player’s laptop.

## 2026-12-20 · Session 10 · The master and Lady Mara · 13fa29b

The owner approved both portraits and requested the Session 10 release. Added the two [portrait assets](../textures/portraits/) to the game and [guide](GAME_DESIGN.md#meeting-someone). The [journal](../workshop.ts) now offers advice from the master. The journal and [board](../commission-board.ts) use the same [conversation](../conversation.ts) for Lady Mara and Iven. [Career history](../career.ts) supplies the name of a buyer who recommended the smith. Updated the README, interfaces, controls, playtest, decisions and handoff. The apprenticeship timetable and permanent skill lessons remain design work.

The build, twelve simulation suites including the [referral checks](../patrons.test.ts), workshop assets and gamepad unit tests passed. Added the [portrait regression](../portraits.browser.test.cjs) to [the browser suite](../test.cjs). Chromium checked the master before and after Osric’s deposit, Mara’s letter, returning focus, missing art, one deposit and one set of supplies after reload. Updated and passed the [first-person](../fp.test.cjs), [career](../career.test.cjs), [specification](../specs.browser.test.cjs) and [tournament](../mara-demo.browser.test.cjs) checks.

The [integrated pass](../integrated.browser.test.cjs) and [menu checks](../menus.browser.test.cjs) passed on the final build. Four histories produced identical terms from Iven. Nell’s pending visit survived reload. Both keyboard and mouse and a simulated Xbox controller recovered from a failed first sword.

**Stay on Session 10, verified through 08.** After the merge, check the automated release on `main` and the public game. For the next playtest serve the development build, compare `/recommended.html` with `/first-light.html` and repeat the physical controller, timing and performance checks on a modest laptop.

## 2026-12-20 · Economy · Negotiating a sale

- Started from main at `e6452bb`. Added the collector example to [the guide](GAME_DESIGN.md#negotiating-a-sale), recorded the [decision](DECISIONS.md#2026-12-20--earn-the-right-to-negotiate) and linked the [Economy starter](SESSIONS.md) and [handoff](SESSION_HANDOFF.md) to [Sessions 14–15](CAMPAIGN_ROADMAP.md).
- Checked the example against the original pair quote and verified the numbered sequence. Design only. No gameplay tests run. Tune the standing threshold and price steps during Session 14.
- Reconciled with `920e651`. Verified through 08. Stay on Session 10 and compare `/recommended.html` with `/first-light.html` before the outstanding Xbox and laptop checks.

## 2026-12-20 · River Gate performance release · 4c314e2 and 3bc15ac

Integrated the reviewed changes from `work` with the Session 10 public build and price negotiation plan on `main`. Preserved the existing [conversation portrait checks](../portraits.browser.test.cjs) and added [weapon images](../weapon-portraits.browser.test.cjs) alongside them in [the suite](../test.cjs). Passed exact event timestamps through the [Session 10 benchmark](../river-gate.bench.cjs) so the control works with both hammer clocks.

The combined build, all twelve simulations, assets, gamepad checks and both portrait suites passed. A single stocked [control run](../performance.cjs) still drew the gate in 267 calls and scored 100 / 100 / 100 with the same clock and stamina costs. This was a functional check with other browser work running. The [original comparison](PERFORMANCE_REVIEW.md) predates Session 10.

**Verified through 08. Stay on Session 10.** Check the release workflow and public build after the merge. On the development build compare `/recommended.html` and `/first-light.html` before testing the shortest timing windows on the slower laptop with a physical controller.

## 2026-12-20 · Special sword names · 9040a0f

Added the [ranked list](SPECIAL_SWORDS.md) and linked it from the [design guide](GAME_DESIGN.md#4-make-every-sword-worth-looking-at). The Blue Heron example follows one blade from Lady Enid’s order to a later repair. Updated the [decisions](DECISIONS.md) and [handoff](SESSION_HANDOFF.md).

Checked all 60 names and ranks against the approved list, rendered the six Markdown tables and verified the new links. Documentation only. No gameplay tests run. **Verified through 08. Stay on Session 10.** Compare Iven’s invitations on `/recommended.html` and `/first-light.html` before the outstanding Xbox and laptop checks.

## 2026-12-20 · When a sword earns a name · 2933644

Updated the [design guide](GAME_DESIGN.md#when-a-sword-earns-a-name), [special swords](SPECIAL_SWORDS.md), [roadmap](CAMPAIGN_ROADMAP.md), [decisions](DECISIONS.md) and [handoff](SESSION_HANDOFF.md). The accepted brief identifies the patron and occasion. The sword’s own grade and scores decide whether it can earn a name at handover. Its provenance follows the original item ID.

All twelve simulation suites passed. In separate checks against the existing career, Enid accepted and paid for both 100/89/100 (Fine) and 90/90/90 (Masterwork). Both retained their scores and IDs on reload. Also checked her 74/75 grind boundary, skill and stage caps and a sword from stock. Verified the Markdown links and unchanged ranks. The naming rules are design only. Test them in Session 11.

**Verified through 08. Stay on Session 10.** Compare `/recommended.html` with `/first-light.html` on the development build before the outstanding Xbox and laptop checks.

## 2026-12-20 · Forge strikes and quieter footsteps · 60ec208

Replaced the single effect in [the anvil](../hammer-ui.ts) with the approved [Lokomo and Molenbeek recordings](../audio/README.md#hammer-and-footsteps). Matched the opening 400 ms of each hit to the previous playback level. Added file credits and updated the [Guide](../start-menu.ts), README, decisions and handoff. Halved only the [walking gain](../ambience.ts).

The development build, twelve simulation suites, asset checks and gamepad unit tests passed. Chromium played both files during the [hammer test](../hammer.browser.test.cjs), including a correction. The [walking test](../fp.test.cjs) measured 16 footfalls within the new range and completed both deliveries. The [audio suite](../audio.browser.test.cjs) checked credits, mute, music transitions and recovery. Separate runs with each starting sound, mute and a missing Molenbeek file scored 100/100 on identical inputs. When Molenbeek was unavailable, all six hits used Lokomo.

**Verified through 08. Stay on Session 10.** Compare Iven’s invitations on `/recommended.html` and `/first-light.html`. During the laptop and physical Xbox checks, listen to the walk to the anvil and a series of RT strikes on the player’s speakers.

## 2026-12-20 · Quenching and grinding · f6d9b74

[Heat treatment](../heat.ts) now uses the workpiece type from [the forge](../atelier.ts) to pick Q1 for daggers and polearms and Q4 for other weapons. [Wheel contact](../grind-ui.ts) starts G2 once per pass and stops it on lift or interruption. [Forge audio](../forge-audio.ts) shares the effects context with [the game](../main.ts) and cancels pending playback when contact ends. Added the three recordings and their [editing notes](../audio/README.md#quenching-and-grinding), [Guide credits](../start-menu.ts), README, decisions and handoff.

The build, all twelve simulations, asset checks and gamepad unit tests passed. The [forge audio test](../forge-audio.browser.test.cjs) checked all five families, muted play, delayed loading, a hold beyond the end of the recording, keyboard and pointer lifts and Xbox disconnect. A separate Chromium check measured output after the loop wrapped, silence after blur, visibility change and setting the piece aside, and recovery from a failed request. The heat, grind, hammer, audio, simulated Xbox and walking suites passed. The walking check recorded 16 steps and completed both deliveries.

**Verified through 08. Stay on Session 10.** Compare Iven’s invitations on `/recommended.html` and `/first-light.html`. The laptop and physical Xbox checks remain open. Compare a dagger and sword in the trough, then hold RT past four seconds and listen as the blade lifts.

## 2026-12-20 · Session 11 · Provenance · c12fcf7

[Provenance](../provenance.ts), workpiece, career and Collection retain the signed design, original order and dated handover. Eligible swords earn a [ranked name](../sword-names.ts).

Build, 13 simulation suites and [fixed-size Chromium comparison](../collection.browser.test.cjs) passed. Enid paid for both blades. Only the 90/90/90 sword earned Blue Heron. Stock, routine work and daggers stayed unnamed.

Next · Compare two regional sources on one design without changing the original stock indices. Physical checks for 09–10 remain open.

## 2026-12-20 · Session 12 · Materials · 37c3086

[Billets](../billets.ts) from Acworth and Wulfhamstead replace two Tier I bars at the Forge. Trade, drafts, stock and Collection keep the source.

Build, 14 simulations, the gallery and [billet browser check](../billets.browser.test.cjs) passed. The same dagger costs 8 silver and 45 minutes to supply locally or 12 silver and 15 minutes by express delivery.

Next · Reserve two stock daggers by ID and test removal and dismantling across reload. Physical checks for 09–10 remain open.

## 2026-12-20 · Session 13 · Build a set · 0ca57ad

[Matched sets](../set-book.ts) in Inventory and Display show each dagger, matching detail and total. [Reservations](../sets.ts) protect members until dismantled.

Build, 15 simulations and [Chromium](../sets.browser.test.cjs) passed. Checked sale, claim, smelt, gift, village, patron, equipment, double reservation, portraits and dismantling across reload.

Next · Compare a collector’s commission with an unsolicited offer and test refusal before claiming both IDs. Physical checks for 09–10 remain open.

## 2026-12-20 · Session 14 · Sell a set · 980cb09

[Set trade](../set-trade.ts) adds a commissioned pair, unsolicited offers, grade negotiation and one receipt with both items in Collection. Open Matched sets in Commissions or Inventory.

Build, 16 simulations and the [set browser check](../sets.browser.test.cjs) passed. The same pair met 100 and missed 110. Checked the standing boundary, unchanged stock on refusal, one payment, missing and stale members, a mixed set and a simulated Xbox name.

Next · Compare Mara and Tide Line at 80/80/55, then test an overnight grind and the weaker reserved dagger. Physical checks for 09–10 remain open.

## 2026-12-20 · Session 15 · Fit and rework · 9e8e452

[Inspections](../career.ts) explain the buyer’s stage requirements. The [wheel](../grind-ui.ts) forecasts both finishes. Eligible stock and reserved members can use the one remaining pass.

The build and 17 simulation suites passed. At 80/80/55 Mara accepted and Tide Line missed by five. [Chromium](../fit.browser.test.cjs) compared 22:00 with 07:45 tomorrow, restored a named save, reworked the weaker tip and confirmed one payment of 110 silver after reload.

The Chromium suite passed against the local development build. Also ran the commission board, regional map, Mara demo, grind and proficiency browser checks, assets and gamepad checks. Repeated the focused Collection, billet, set and fit checks during integration. Simulated full storage while accepting a set commission and verified that the old save survived. The [Guide](../start-menu.ts) and [play instructions](../README.md#collecting-and-selling-sets-in-the-development-build) explain the new actions. No release files changed.

Next · Compare the existing master and Iven conversations in `workshop.ts` with [the voice examples](GAME_DESIGN.md#writing-a-characters-voice). Start the outlaw or merchant’s reply from an actual item record and check Later, focus and reopening. Physical checks for 09–10 remain open.

## 2026-12-20 · Review of Sessions 11–15 · 713546e

Compared the five commits from `c12fcf7` with the roadmap. Rebuilt the game and ran all 17 simulation suites, the asset and gamepad checks and the four focused browser scenarios. Two display errors survived those original tests.

- [Collection](../main.ts) showed the old letter as #1 alongside Blue Heron #1. The letter had no ID. The list and detail now say “ID unrecorded” and the list omits the unknown mark. The [browser test](../collection.browser.test.cjs) opens both records after reload.
- [Matched sets](../set-book.ts) and [quotes](../set-trade.ts) used a sword’s 1.30 kg pattern rating while Stock showed its measured 1.10 kg. They now share [memberWeight](../sets.ts). The [trade test](../set-trade.test.ts) failed on the original code and now covers the correct mass, a stale quote, an older item and the saved sale. The [set browser test](../sets.browser.test.cjs) checks the card.

Strengthened [reservation tests](../sets.test.ts) with enough stamina to smelt and enough stock to fill a three-dagger order. Both actions failed while reserved and succeeded after dismantling. The [fit test](../fit.test.ts) uses the hammer, quench and grind scorers on both daggers. A rushed tip left the dagger Common with an edge score of 71. One pass raised the edge score to 83 and the grade to Fine. The 110-silver commission paid once. A separate comparison on Mara’s deadline kept the improved grade but lost the bonus and trust after closing.

Additional review runs used temporary test scripts. The same dagger used standard bars or a regional billet. Acworth cost 8 silver and 45 minutes. Wulfhamstead cost 12 silver and 15 minutes. Across 432 unsolicited offers varying both grades, second weapon, guard, standing, buyer and requested price, 175 settled once and 257 left the career unchanged. Removing either member blocked all 350 attempts on otherwise eligible sales. All 72 finish forecasts matched the calendar.

One simulated career covered all five sessions across reloads. Enid paid for an unnamed Fine sword. Two daggers made with the regional billets kept their sources and the weaker dagger’s rework history through a single set sale. Enid then paid for Blue Heron. Collection showed four weapon IDs across three deals and retained the older letter.

The corrected build passed all 17 simulation suites, assets, simulated controller checks and focused Chromium runs for Collection, billets, sets and fit. The broader browser suite ran during the original implementation. This review used scripted careers and inputs. The price balance and a full human playthrough remain unverified.

Next · Resume Session 16 with the master and Iven conversations in `workshop.ts`. The earlier 09–10 laptop, speaker and physical Xbox checks remain open.

## 2026-12-20 · Requested Sessions 16–18 · c12fcf7

Started `by-the-sword/16-18-people-trade-news` at the verified tip of `main`. The handoff still had 10 open. The owner explicitly requested 16–18. No integrated 11–15 changes were present. Used the saved item and order IDs, existing iron and charcoal, one immediate stock offer and the shared clock. The sequential position remains **verified through 08, current 10**. No release files or deployment changes.

### 16 · Conversations · c12fcf7 to fb33a97

[Contacts](../contacts.ts) and the [journal](../workshop.ts) let Wren try a draw with a free dagger. The guard determines the player’s reply. Wren remembers it privately. The master comments on the edge and Nell on how the guard will catch the light. Added a new Wren portrait using Iven as the style reference. Checked the [conversation](../conversation.ts) at 1280 × 720, Later, a blocked image, focus, a held simulated A, B, reload, one trust point and unchanged public standing. The [browser test](../contacts.browser.test.cjs) also checks the updated receipt after Session 17. Compare the cloak and the guard line with the player.

### 17 · Suppliers · fb33a97 to 9d8c27f

[Wren’s offer](../contact-ui.ts) shows both stock IDs, values, a 10-silver premium and any equipped item. Confirmation rechecks the pair, pays once and leaves an introduction on the receipt. [Nell’s stall](../regional-map.ts) offers an independent route through two days of charcoal purchases. [The atlas](../atlas/map.js) marks Wulfric once and preserves his pending visit. Added the merchant portrait and the Hrafnaburh iron trade. [Simulations](../contacts.test.ts) rejected stale offers, removed both sold items, preserved another commission, refused repeat purchases and forged with the two billets. Chromium checked both routes, arrival reload, insufficient funds, sold-out stock and ordinary Trade. Try keeping both daggers on a fresh Wharf save, then visit Nell twice with a rest in between.

### 18 · Delayed news · 9d8c27f to 7ec949d

[Delivery](../career.ts) records a [patrol](../patrol.ts) for a new First Light sale using the [same outcome](../sword-bout.ts) as the film. [Work and rest](../shift.ts) settle the change in standing. The [letter](../patrol-ui.ts) links the [board](../commission-board.ts), journal and [Collection](../main.ts) to the original sale. Second Watch starts with the actual fittings. Added new item appearance versions and displayed physical IDs, tightened pair validation and included the [Wharf development save](../commission-demos.cjs). Updated the Guide, README, action inventory, interfaces, portrait comparison, decisions and handoff.

The build, assets, gamepad unit check and all 14 simulation suites passed. [Patrol tests](../patrol.test.ts) covered both outcomes, a zero change, split and uninterrupted work, midnight, historical records, release and reacceptance, delivery and repeated commissions. [Named restore](../patrol.browser.test.cjs) preserved the pending report. Comparing two separate sleeps originally failed on real play time. Each read-only check now compares the same restored run, with independent comparisons of the report and workshop across both sleeps. [Wharf](../wharf.browser.test.cjs) sold #4 and #5, bought the iron, delivered First Light #3, forged and delivered #6, followed its link back to #3 and left the ordinary autosave alone.

All 15 checks now listed in `test.cjs` passed. The runner started before the patrol and Wharf checks joined its list, so those two also ran directly on the final build. The separate commission board, encounter, regional map, shift and gift browser suites passed. Checked local links and anchors in all seven edited Markdown files. Release bundles and deployment remain unchanged.

Chromium used software WebGL. The player approved Wren and Wulfric after the portrait revision below. The prices and delay still need playtesting. No laptop frame-rate or physical Xbox result is implied. Replay the focused checks when the missing prerequisites land. Next, follow the [Session 10 hardware playtest](INTEGRATED_PASS.md) starting with `/recommended.html` and `/first-light.html` on the same laptop. Keep Session 19 and any new room pending.

## 2026-12-20 · Wulfric at Hrafnaburh · c9ef801

The owner approved Wren and Wulfric after the iron merchant turned to face the player. [Wulfric’s portrait](../textures/portraits/wulfric.webp) retains the wharf, red tunic and two billets. The [journal](../contact-ui.ts), [map](../atlas/map.js) and [Nell’s stall](../regional-map.ts) share his name from [contacts](../contacts.ts). Updated the introduction, tests, guide and controls.

The development build, assets and 14 simulations passed. Chromium passed [both introductions](../contacts.browser.test.cjs), [Wharf through Collection](../wharf.browser.test.cjs) and [regional travel](../regional-map.browser.test.cjs). Checked the portrait and map pin at 1280 × 720. A separate test bought iron in the previous build, reloaded in the new one and verified the same save data and daily limit. Keep Session 10’s laptop and controller checks open. Reconcile Sessions 11–15 before releasing the full group.

## 2026-12-20 · Combined release of Sessions 11–18 · afa46f2 and f860b40

Joined the six commits from `by-the-sword/sessions-11-15` with the consolidated conversations, trading, patrol reports and approved artwork on `by-the-sword/release-11-18`. Both started at `c12fcf7`. Kept the reviewed [Collection](../main.ts) labels and [workpiece](../workpiece.ts) appraisal alongside [patrol links](../patrol-ui.ts), the due-minute check in [shift](../shift.ts) and matching terms in [career](../career.ts).

[Wren](../contacts.ts) checks both IDs against free stock at confirmation. Her receipt and the [Collection](../set-trade.ts) share the same two snapshots and one deal ID. [Recovery](../provenance.ts) counts those items when restoring a save. A regression reserved the two pieces after a quote, checked the refusal, dismantled the set, sold the pair once and retained Aldith’s order. Wulfric supplies two ordinary bars. The Trade menu’s regional billets remain separate.

A clean release build passed all 19 simulations, the workshop asset check and the gamepad check. The [Wharf scenario](../wharf.browser.test.cjs) showed both daggers in Collection alongside two sword deals and traced Second Watch to First Light. Chromium also passed the fixed-size comparison, regional billets, set reservations and overnight rework. Checked local documentation links, active names and the compiled introduction. The next campaign task is [19 · Apprentice](CAMPAIGN_ROADMAP.md). The earlier laptop, speaker and physical Xbox checks remain open.

## 2026-12-20 · Session 19 · Apprentice

Started `by-the-sword/session-19-apprentice` at the fetched `main` revision `eaa2545` after #43. The separate `643aef6` opening could not be retrieved locally or from GitHub. Rebuilt the owner’s good-hammer exchange in [First Morning](../apprentice-ui.ts). A required conversation takes a new apprentice through producing and selling ten nails for the mill. Reload continues from the last completed step. [New Game](../main.ts) opts into the [apprenticeship](../apprenticeship.ts). Earlier saves keep their terms and can resume existing work.

[The journal](../workshop.ts) gives the apprentice a choice about the stable job and two practical lessons. Each lesson improves a single timing window for [future work](../workpiece.ts). [Career](../career.ts) and [the board](../commission-board.ts) wait for real tool days, two finished daggers and a marked public sale before offering the mill knife. Saved dates, IDs and trust control the next visit. A late knife gets another chance. The master comments once on the first deposit and first sword. [The atelier](../atelier.ts) shows the replacement supplies after a spoiled first dagger. Updated the [rules](GAME_DESIGN.md#from-knife-to-sword), [controls](INPUT_ACTIONS.md), [interfaces](CAREER_INTERFACES.md) and [test instructions](../README.md).

The development build and 20 simulation suites passed. [The campaign simulation](../apprenticeship.test.ts) sold dagger #1 on day eight, received Osric on day twelve, attempted Mara’s sword on day seventeen, delivered on day eighteen and saw First Light on day twenty-one. A skilled smith made a stock sword on day four. Waiting until day twenty without further work earned no invitation. The tests also cover a rough sale, first loss, late work, paid timing, a refused invitation and each first-sword outcome.

The asset and gamepad checks passed. Chromium passed the previous regression suite, the [commission board](../commission-board.browser.test.cjs) and [the new apprenticeship checks](../apprenticeship.browser.test.cjs). Checked the required opening, missing requests, interrupted steps, silent lessons, simulated Xbox input, deferred visit, one deposit, private reactions and retry after reload. Fixed the clean-sword comparison by controlling the first strike time on software WebGL. A separate fresh career with no save edits reached Smithing 10 on day three, delivered Edwin’s shoes on day four and accepted Osric’s request from the board on day twelve. He recognized the Delta mark on #1. Reviewed First Morning at 1280 × 720.

The pacing and lesson widths await player feedback. The modest laptop, speakers and physical Xbox checks from 09–10 remain open. This branch has no public release. Resume [20 · Incident](CAMPAIGN_ROADMAP.md) by tracing a paid mill knife in Collection. Preserve its item and deal IDs when testing the warning, choices, costs and consequences across reload. Keep departure in a fixture.

## 2026-12-20 · Session 19 follow-up · The master’s lesson portraits

Started at `bd7e78e` on `by-the-sword/session-19-apprentice`. The owner wanted the master to speak beside each timing bar and react to the apprentice’s performance. [The lessons](../apprentice-ui.ts) now share the [portrait frame](../conversation.ts) and [adapt to a narrow window](../apprentice.css). Added [six 540 × 720 poses](GAME_DESIGN.md#the-master-blacksmith) based on his original portrait. His fist hides the short grip in each dagger pose after the owner spotted a break in its outline. The first sword remarks also use his expressions. The saved lessons, timing, controls and rewards stay the same.

The [portrait checks](../portraits.browser.test.cjs) compare hit and miss feedback, return focus, the original portrait fallback and play without art. Reloading before blocking both images prevents the browser from reusing a decoded portrait. A fast dismissal exposed two dialogs in the document for one frame. Practice now removes the old dialog before opening the reply. The test checks for exactly one conversation. Reviewed the two lessons at 1280 × 720 and 800 × 520 and the compact hammer layout at 540 × 600.

The development build, 20 simulation suites, asset checks, gamepad checks and both the portrait and [apprenticeship](../apprenticeship.browser.test.cjs) Chromium runs passed. Checked keyboard and simulated Xbox input, lesson persistence, the ruined sword, a single retry and the even sword’s grin after the playthrough returned to the same commission. Verified local links and that the packaged portraits match the source images.

The earlier hardware checks remain open. No public release. Resume [20 · Incident](CAMPAIGN_ROADMAP.md) by building the game and tracing a paid mill knife in Collection before prototyping the warning. Keep live departure disabled.

## 2026-12-20 · Session 19 follow-up · Practice on the career stations

Started at `5b50969` on `by-the-sword/session-19-apprentice`. Replaced the separate practice strip with the real [anvil](../hammer-ui.ts) and [wheel](../grind-ui.ts). The [master](../station-lesson.ts) stays beside each station and shares the [portrait fallback](../conversation.ts) with conversations. [The journal](../apprentice-ui.ts) offers the return stroke after the nail sale and the wheel once dagger practice opens. Contact waits for an initial bevel in the 18–22° band. Practice covers a single strike or base pass. Replays are free and keep the first improvement. Updated the [design](GAME_DESIGN.md#the-first-skill-upgrades), [controls](INPUT_ACTIONS.md), [interfaces](CAREER_INTERFACES.md) and [test instructions](../README.md).

The [station comparison](../portraits.browser.test.cjs) completed both lessons, reserved a plain dagger at Smithing 10, then compared the rendered station parts, buttons, gauges and targets at 1280 × 720. Sharing the station widths and padding fixed a narrower practice gauge. The compact layout keeps Later visible at 800 × 520. Reviewed both stations at 540 × 680 with the master above the work. Verified his responses to clean and missed attempts, an on-beat strike on Middle and an on-time lift with excessive drift. Interrupted contact, repeat attempts, focus return, missing portraits and unchanged resources passed.

The build, 20 simulation suites, all 20 scripts in [the regression run](../test.cjs), assets, simulated Xbox and focused hammer, wheel, proficiency and forge audio checks passed. The [apprenticeship run](../apprenticeship.browser.test.cjs) still reached Osric on day twelve. Rechecked local documentation links. Physical controller feel, player understanding and the earlier laptop and speaker checks remain open.

No public release. Resume [20 · Incident](CAMPAIGN_ROADMAP.md) by building the game, running the simulations and tracing one paid Osric knife in Collection. Keep its item and deal IDs with the warning and saved choice. Keep departure in a fixture.

## 2026-12-20 · Session 19 follow-up · Quenching before the first dagger

Started at `e6521ef` on `by-the-sword/session-19-apprentice`. [Heat treatment](../heat.ts) now takes either a paid job or a practice blade. It uses the same 3D model, controls, cue, gold and bronze bands, pause, plunge and score. The [master](../station-lesson.ts) watches the arrow and reacts over the cooled blade. Early and late plunges count. Timeout without a plunge and cancellation leave the lesson outstanding. The [journal](../workshop.ts) and [Forge](../atelier.ts) offer the next missing step. [Reservations](../workpiece.ts) check all three lessons before charging for a new apprentice’s first dagger. Existing paid work keeps its timing. Updated the [design](GAME_DESIGN.md#the-first-skill-upgrades), [interfaces](CAREER_INTERFACES.md), [controls](INPUT_ACTIONS.md) and [first shift guide](../README.md#first-shift).

[From ore to sale](../apprentice-ui.ts) reviews the working day, charcoal, smelting, refining, mark, parts, costs, practice, sale and handover. Its five pages read the current profile. Fixed adjacent journal links and kept the compact heat controls visible at 800 × 520 and 540 × 680. The [comparison](../portraits.browser.test.cjs) checked the master’s replies and confirmed the practice and paid 3D viewport, button, bands, heat and arrow position agree at 1280 × 720. On a plain dagger at Smithing 10, the lesson widened gold from 92 to 100 ms.

A fresh Chromium playthrough with no edits to the save reached Smithing 10 on day three and handed Edwin four shoes on day four. On day eight the player deferred the quench, returned through the Forge, plunged 750 ms early and practised the wheel. All four design choices stayed in place with no charge or item ID. The player made two daggers, sold #1 for 19 silver and earned one renown. Osric recognized the Delta mark on day twelve. The accepted letter survived reload.

The development build, all 20 simulation suites, all 20 [regression scripts](../test.cjs), assets, gamepad, focused heat, forge audio and proficiency checks passed. Verified keyboard, mouse, simulated Xbox, replay, interrupted heat, restoration of the shared viewer and the unchanged design after training. Checked the documentation links. Physical Xbox feel, laptop and speaker testing and observation of a new player remain open.

No public release. Resume [20 · Incident](CAMPAIGN_ROADMAP.md) with a build and simulations, then trace a paid Osric knife in Collection. Use its item and deal IDs when checking a disputed sale and saved choice. Keep departure in a fixture.

## 2026-12-20 · Session 19 release

The owner requested publication of the apprenticeship through `7a20bb9` on `by-the-sword/session-19-apprentice`. The fetched `main` at `eaa2545` was the direct base. Only game files changed. Rechecked the build, all 20 simulations, assets and gamepad tests. The [release workflow](../README.md#publishing) builds and publishes the versioned bundles from the merge on `main`. Verify the public game on a fresh profile. Existing careers retain their opening state. Physical Xbox, laptop and speaker playtesting remain open. The next task is still Session 20, tracing a paid Osric knife through Collection.

## 2026-12-20 · Apprentice playtest follow-up · First shifts and required lessons

Started on `work` at `eaa2545`, then fast-forwarded to the published Session 19 checkout `017c4c9` before editing. This is a follow-up to the opening playtest. Session 20 remains next.

[First Morning](../apprentice-ui.ts) introduces Osric as the miller. [New careers](../main.ts) start just inside [River Gate](../riverGate.ts) with enough stamina for three nail batches and four horseshoes. The [workshop](../workshop.ts) and [Tools](../toolGoods.ts) track what remains after the first sale. The [Forge](../atelier.ts) returns to the room for the first sleep. [Training](../apprenticeship.ts) resumes at charcoal, the forging invitation, the anvil, another sleep, heat treatment and grinding. Saves already past the first sale keep their progress.

The [master’s panel](../station-lesson.ts) keeps feedback beside the stopped result. The [anvil](../hammer-ui.ts) waits for a Great blow at the base, middle and tip, with the grip advice after the first swing. [Heat treatment](../heat.ts) requires gold. The [wheel](../grind-ui.ts) checks drift and lift on all three passes. The player retries just the missed section. Successful sections and one-time timing improvements survive reload. Updated [layout](../apprentice.css), [in-game guide](../start-menu.ts), [first shift guide](../README.md#first-shift), design, interfaces, controls, decisions and handoff.

The build, 20 simulation suites including [opening transitions](../apprenticeship.test.ts) and [station routes](../yard.test.ts), assets and gamepad unit checks passed. In Chromium a fresh [apprentice](../apprenticeship.browser.test.cjs) completed the guided shifts without editing the save. Simulated Xbox tested mandatory retries, missed and successful sections and both sleep gates. Later fixtures covered Edwin, Osric, the first sword and the failed quench recovery. [Station comparisons](../portraits.browser.test.cjs) passed at 1280 × 720 and 800 × 520, including missing artwork and restoring a design. The title and paid hammer, heat and wheel tests also passed. Checked the visible Forge, turning, walking via the journal, shoes before nails and the remaining task after leaving Tools.

No deployment. Check the strict quench window and bevel instructions with a player on a physical controller. The full unrelated browser suite was not repeated. Resume [20 · Incident](SESSION_HANDOFF.md) by running the build and simulations, then trace a paid Osric knife’s item and deal IDs in Collection. Keep departure in a fixture.

## 2026-12-20 · Guided opening release

The owner requested publication of `7c57f44`, based on `main` at `017c4c9`. Rechecked the build, all 20 simulations, assets and gamepad tests. Only By The Sword changed. Updated the [handoff](SESSION_HANDOFF.md) with the release source. After the [release workflow](../README.md#publishing) finishes, start a fresh game on the public site and check the workshop cue after the nail sale. Physical controller testing remains open. Session 20 still begins by tracing a paid Osric knife through Collection.

## 2026-12-20 · Forge costs and journal recipe book

Started on `work` at `02f4472`, the published guided opening. This economy change leaves **19 · Apprentice** verified and **20 · Incident** next.

[Smithy](../smithy.ts) prices each family in the metal of its highest part. Tier I daggers and polearms use two bars and 40 stamina, axes and maces three and 60, and swords four and 80. Each higher tier adds 10 stamina. [Reservations](../workpiece.ts) deduct the metal and one charcoal per weapon, apply a two-bar credit for a selected regional billet and save a 40/30/30 stamina split. Work already paid for keeps its saved stages. Updated [Forge](../atelier.ts) quotes, [commission supplies](../career.ts), [practice replacements](../apprenticeship.ts), workshop guidance and Wulfric’s dialogue.

The [recipe book](../recipe-book.ts) puts forging and tools beside refining in the [journal](../workshop.ts). It uses the same recipes, batch sizes, level gates, bonus outputs and stamina costs as the smith’s stations. Added [narrow layouts](../recipe-book.css), keyboard and controller scrolling, the [cost table](GAME_DESIGN.md#recipe-book) and updated station, career and benchmark checks.

The build, 20 simulation suites, assets, gamepad unit checks and 30 Chromium scripts passed, including all of [test.cjs](../test.cjs) and ten additional scripts. [Workpiece tests](../workpiece.test.ts) covered all 25 combinations, exact budgets, one-unit shortfalls, mixed parts and old paid work. [Chromium](../recipe-book.browser.test.cjs) checked tables, perks, keyboard and simulated Xbox controls, browsing without spending, the return to the Forge, a billet quote and a Tier V sword reservation. Checked the journal at widths of 390, 800, 1024 and 1280 pixels. The opening passed. After losing a sword with 44 stamina left, both mouse and keyboard and simulated Xbox players rested, reloaded and reserved a new piece with exactly one replacement grant. The commission board test now handles a visitor after resting for another sword. The contacts test completes the required first nail sale before opening the journal. Both passed on rerun. Checked exact commission grants before and after reload, and two daily purchases from Wulfric through delivery of Second Watch.

No deployment. Check readability and scrolling on a physical controller. Performance comparisons were not rerun. Resume [20 · Incident](SESSION_HANDOFF.md) with the build and simulations, then trace the item and deal IDs on a paid Osric knife through Collection. Keep departure in a fixture.

## 2026-12-20 · Weekly supplies, staff pickups and travel

Separate economy work on `work`, starting at `02f4472`. Fast-forwarded to the verified forge-cost branch at `e9b2db1` before combining changes. The [forge and refining tables](../smithy.ts), recipe book, reservation costs, stamina splits and saved stages from that revision remain in force. Numbered progress stays at 19 verified, 20 next.

[New games](../main.ts) start with the charcoal lesson wood. The master gives six ore. Removed daily salvage, new unpaid gathering jobs, acceptance supplies and automatic replacements. Kept silver deposits, previously owned goods and old queues. [Trade](../workshop.ts) shows prices, time, stock and a restock day. [Supplies](../supplies.ts) derives weekly stock from two plain swords. Ore and worn daggers each make two wrought bars for three silver including fuel. A broke smith can spend six working hours gathering the shortfall for one dagger.

[Staff](../ledger.ts) lets Mira reserve paid pickups against the same supply. [Shift](../shift.ts) settles goods on completion and refunds waiting pickups, restoring allowance only in the same week. The [atlas](../atlas/map.js) previews arrival and charges three minutes per mile once on arrival. [Nell’s market](../regional-map.ts) allows one [mixed basket](../market.ts) per completed visit. [Suppliers](../contacts.ts) retain their daily limits and require another journey to buy again. Charcoal purchases count for the introduction.

Updated the [guide](../README.md#buying-supplies-in-the-development-build), [interfaces](CAREER_INTERFACES.md), [controls](INPUT_ACTIONS.md), [integrated pass](INTEGRATED_PASS.md) and [decisions](DECISIONS.md#paid-supplies-and-travel). The [roadmap](CAMPAIGN_ROADMAP.md) and [design](GAME_DESIGN.md#paid-assistants-and-trade-routes) require recovery in Session 22, multiple paid workers in 26, horse and wagon purchases in 28, timed trade and commission deliveries in 29 and concurrent trips in 34.

Build, all 21 simulation suites, assets and gamepad unit checks passed. The [supply suite](../supplies.test.ts) checked two finished swords from one week, exhausted stock, day eight, payroll, cancellation across a week boundary, a stale checkout and partial forage supplies. The [opening simulation](../apprenticeship.test.ts) reached the first public dagger sale on day eight and Osric on day twelve with paid restocking. [Browser tests](../supplies.browser.test.cjs) covered the quoted prices, Mira finishing two pickups during travel and adding, removing and paying for goods on simulated Xbox. The [integrated pass](../integrated.browser.test.cjs) charged three journeys once each and recovered a ruined sword with the deposit on keyboard and simulated Xbox after reload.

Fifteen focused Chromium scripts passed across the change. These covered apprenticeship, first-person play, gamepad, contacts, wharf, recipe book, proficiency, regional map, Mara demo, portraits, integrated play, delegation, billets, supplies and the commission board. Reruns fixed three test assumptions. The old delegation fixture now explicitly loads pre-apprenticeship stock. The portrait test checks the migrated inventory after its first save. The retry test uses Overview even when station advice is empty. Checked the Trade, Staff, Nell and market layouts at 1280 × 720. The full browser suite, physical Xbox, speakers and laptop performance comparison remain untested in this change. Check the six-hour forage action and travel rate with players.

No publication or numbered progression. Next run the build and simulations, serve `dist/` and trace an actual paid Osric knife’s item and deal IDs through [career](../career.ts), [provenance](../provenance.ts) and Collection for [20 · Incident](SESSION_HANDOFF.md). Keep departure in a fixture.

## 2026-12-20 · Assistants and workshop payroll

Started at `02f4472` on `work`, the generated release of the guided opening from #45. The owner requested a top-level list with hiring and firing, five more assistants alongside Mira and a check against later campaign work.

[Assistants](../assistant-roster.ts) sits before Collection. The [roster layout](../assistant-roster.css) uses six new 540 × 720 WebP portraits, names, occupations, current work or availability, individual actions and daily wages. [Trade](../workshop.ts) and [Staff](../ledger.ts) link to it. The [employment rules](../assistants.ts) preserve Mira’s existing fields. [Shift](../shift.ts) advances each queue over the same shop minutes, reserves actual stock and settles wages for each hire. Confirm firing after clearing work and debt. Rehiring keeps XP and remaining stamina.

The [design](GAME_DESIGN.md#workshop-assistants), [interfaces](CAREER_INTERFACES.md#assistant-records), [roadmap](CAMPAIGN_ROADMAP.md#2631--staff-trade-and-politics), [controls](INPUT_ACTIONS.md#orders-and-staff), skill baseline, decisions, handoff, README and in-game guide record the early work. Session 26 still needs specialty training on a live order and a recoverable mistake. A full roster alone grants no master patterns in 27. Reuse the wage records for accounts in 28 and succession in 33.

The development build, 20 simulation suites, assets and gamepad unit checks passed. [Economy](../economy.test.ts) ran all six at once. [Chromium](../assistants.browser.test.cjs) hired all six and restored a named save with three queues in progress. Checked cancellation twice, overdue pay, confirmed and canceled firing, rehiring, missing artwork, Perks and returning to Trade. All six fit at 1280 × 720. Tested scrolling at 800 × 520. Header checks exposed overlap with the gamepad prompts, fixed by adjusting the tab spacing. The [legacy delegation test](../delegation.test.cjs) now starts with the pre-apprenticeship fixture. It passed along with Rest, first-person, workshop, input, menu, simulated Xbox and commission board browser tests.

No deployment. The full unrelated browser suite and physical controller checks were not repeated. Playtest the cost of a six-person team and time saved on routine work. Resume [20 · Incident](SESSION_HANDOFF.md) with `npm run build && npm run test:sim`, serve `dist/` and trace a paid Osric knife’s item and deal IDs through Collection. Keep departure in a fixture.

## 2026-12-21 · Assistant trade trips and the stable

Started at `fc7f3ad` on `work`. The owner requested travel and trade for all six assistants, with the smith choosing the destination and exact goods. Every horse and wagon must be purchased at Trade. Existing careers and new workshops start with no assistant transport.

[Stable & supplies](../workshop.ts) sells a horse for 40 silver and a wagon for 25. [Assistants](../assistant-roster.ts) shows free equipment, the trip stage, load and return. The [planner](../trip-dialog.ts) quotes purchases and sales together for all twelve towns. [Trip rules](../trade-trips.ts) share prices with [production](../craft.ts) and daily supplier claims with [personal visits](../contacts.ts). They reserve actual graded stock and weapon IDs, keeping equipped pieces, commissions and sets protected. [Shift](../shift.ts) now processes returns through each midnight before payroll. The [Staff page](../ledger.ts) tracks the trip alongside waiting work.

Updated the Guide, README, [design](GAME_DESIGN.md#assistant-trade-trips), [saved records](CAREER_INTERFACES.md#trade-trips), controls, decisions, roadmap and handoff. Sessions 26–27 still need training and reproduction. Session 28 can use the transport and cargo records for accounts. Session 29 still needs financing, risk and favors. Preserve transport, wages and journeys in departure and succession fixtures.

The build, 21 simulation suites, workshop assets and gamepad unit checks passed. [Trip simulations](../trade-trips.test.ts) sent six riders together, checked unavailable transport and protected sales, restored a supplier run, kept a paused map journey intact and compared split time with one advance around midnight. [Chromium](../trade-trips.browser.test.cjs) bought both kinds of transport, sent a mixed order, restored it on the road and settled once through sleep. At 800 × 520 the D-pad initially missed Send below the scrolling list. Adjusted [focus](../pad-focus.ts) and verified the fix. Inspected the roster, order and stable at 1280 × 720. The contact test now enters through the existing legacy fixture to avoid the guided opening. Roster, merchant, wharf, regional map and gifts, billet, menu, legacy delegation and named-save checks passed.

No deployment. Physical controller and player balance checks remain open. The full unrelated browser suite was not repeated. Check whether transport cost, capacity and journey duration make sense during the first paid weeks. Next run `npm run build && npm run test:sim`, serve `dist/` and trace the paid Osric knife through Collection for [20 · Incident](SESSION_HANDOFF.md). Keep departure in a fixture.

## 2026-12-21 · Merge the assistants with the paid economy

Integrated `work` at `ef38408` with `main` at `ea0f4e8`, including the recipe book and paid supplies from `e9b2db1` and `16d92e7`. The [Staff page](../ledger.ts), [supply reservations](../supplies.ts) and [shift clock](../shift.ts) now handle paid pickups for every hire. Preserve saved woodlot work, refund only waiting purchases and respect the original week. [Trade trips](../trade-trips.ts) use the shared prices and road speed, the weekly Acworth allowance and the three-weapon exception to the normal two-lot horse limit. Preserve personal visit counters when reserving daily [supplier stock](../contacts.ts).

Reconciled the [design](GAME_DESIGN.md#paid-assistants-and-trade-routes), controls, interfaces, decisions, handoff and both development histories. Commission deliveries and financed shipments remain in Session 29. Build, all 22 simulations, assets and gamepad unit tests passed. [Trade tests](../trade-trips.test.ts) covered concurrent local pickups, cancellation, both loads at three and four weapons, and a mixed local order above the shared allowance. Focused Chromium checks passed for [trips](../trade-trips.browser.test.cjs), [paid supplies](../supplies.browser.test.cjs), roster, recipe book and menus. Hardware testing and the full browser suite remain open. Review the cost of a six-worker team on the weekly budget with a player.

Session 19 remains verified. For [20 · Incident](SESSION_HANDOFF.md), run `npm run build && npm run test:sim`, serve `dist/` and trace the paid Osric knife’s item and deal IDs through Collection. Keep departure in a fixture.

## 2026-12-21 · 20 · Incident

The workspace started on `work` at `02f4472`. Fetched `main` and created `by-the-sword/session-20-incident` from `d81a097`, the published revision of #46 at `7e16330`. The combined [assistant](GAME_DESIGN.md#workshop-assistants), [trip](GAME_DESIGN.md#assistant-trade-trips) and weekly purchase rules passed the baseline build and all 22 simulations.

[Career](../career.ts) records the [dispute](../incident.ts) in the paid handover. A public sale can earn Osric’s invitation on an assistant’s return. The warning follows the different dagger he actually bought. [The master](../incident-ui.ts) describes the accusation, shows the dated payment and compares three plans. [Delivery and Collection](../main.ts) and [Journal](../workshop.ts) reopen one agreement. An earlier archive alone creates no warning. Save version 14, the deposit, referral and future offers stay intact.

[The simulation](../incident.test.ts) checks a late sale, another mill knife, absent evidence, repeated choices and [test-only departure](../campaign-fixture.ts). The snapshot retained six hires, wages in arrears, a paid local pickup, a horse and wagon in use and the weekly allowance. Packing one ore and three charcoal moved their exact grades only on the test copy. Short stock, unfinished work and an underway personal journey prevented departure. The wagon came back once and the crew earned the same wages across reload.

The development build, all 23 [simulation suites](../simulations.sh), assets and controller unit checks passed. At 1280 × 720 [Chromium](../incident.browser.test.cjs) traced public dagger #6 to Osric’s purchase of #9 under a different mark, letter-2 and deal-5. Checked Later, holding A, B, Escape, focus, Collection, missing artwork, named saves before and after confirmation and failed storage. Leofric’s prepaid wagon trip survived the restore. After sleep the shop had three more ore, four fewer silver and the same agreement. A test pressed Escape during the transition from receipt to plan. Waiting for the plan to regain focus fixed the test. The focused apprenticeship, paid supplies, roster, trips, delegation, patrol, Collection, map, smith, Rest and commission board browser runs passed.

The [browser runner](../test.cjs) passed its first 24 scripts. The final [integrated script](../integrated.browser.test.cjs) timed out at Trade after losing the first sword. On this reload it could send Y before the gamepad poller saw neutral. Added the same neutral sample used on the other reloads. Reran the entire integrated script successfully, including paid recovery on keyboard and mouse and simulated Xbox. No runtime input changes.

No deployment or live flight. Verify the costs and story with a player. Laptop, speaker and physical Xbox checks from 09–10 remain open. For [21 · Cave forge](SESSION_HANDOFF.md), compare the laptop measurements with the performance target and start the test-only second bench at Bastards Haven. Verify the return trip and failed-load recovery before building the cave.

## 2026-12-21 · First weapon playtest fixes

Started on `work` at `d81a097`. Updated to `main` at `532e797`, the release of Session 20 (#47, `2dae8b5`), and branched to `by-the-sword/first-weapon-feedback`. This topic keeps Session 21 next.

- [Stations](../station-lesson.ts), [hammer](../hammer-ui.ts) and [heat](../heat.ts) accept timed presses and consume the matching release click. The [wheel](../grind.ts), scene, gauges and [lesson](../grind-ui.ts) share the new gold and bronze limits. [Reservations](../workpiece.ts) keep the scoring rule with the piece.
- [Workshop](../workshop.ts), [apprenticeship](../apprenticeship.ts) and [master](../apprentice-ui.ts) show progress and an action through the first weapon. [Mouse look](../first.ts) follows pointer lock. [Tools](../toolGoods.ts) and [Stock](../atelier.ts) share quantities, grades and sale prices. Forge describes iron and shows available billet choices.
- [Atlas](../atlas/map.js), [map panels](../regional-map.ts) and [checkout](../market.ts) retain the current town’s actions, offer ordinary supplies on arrival and keep special goods and supplier events local. Updated the guide, controls, career notes and [handoff](SESSION_HANDOFF.md).

The development build, 23 simulation suites, asset checks and controller units passed. [Simulation](../apprenticeship.test.ts) followed the master after the lessons and restored after each step. [Chromium](../first-weapon.browser.test.cjs) started with zero silver, sold ten nails from Inventory, restored in Brackenford, bought ore, refined two bars and completed a day-eight dagger. Separate [market checks](../supplies.test.ts) covered all towns, special goods and repeat checkouts. [Map checks](../regional-map.browser.test.cjs) returned to local Trade.

[Press timing](../heat.browser.test.cjs), hammer, grinding, proficiency, [mouse capture](../smith-save.test.cjs) and [teaching portraits](../portraits.browser.test.cjs) passed. The first portrait failure was a cached teaching image. The check now withholds the image before the workshop loads. Reviewed the master’s workshop prompt, Inventory, map and wheel at 1280 × 720. Session 20 choices, named restores, Collection, staff, pay and wagon returns passed.

All 26 scripts in the [browser and controller runner](../test.cjs) passed across individual runs and reruns, including [recovery](../integrated.browser.test.cjs) after losing a sword, paying for new supplies and reloading on keyboard and simulated Xbox. No known blocker. Browser tests used software rendering. Check capture, wheel feel, sound and a physical Xbox controller on the target laptop. No deployment in this change. Next run `npm run build && npm run test:sim`, serve `dist/` and follow the [Session 21 stand-in check](CAMPAIGN_ROADMAP.md#first-playable-check).

## 2026-12-21 · Sandbox direction and replayability

The clean local `work` checkout was at `d81a097`. Based `by-the-sword/sandbox-design` on `origin/main` at `e119ad1`, the published first-weapon update from `a44910f`. Session 20 remains the last verified numbered session. This planning change supersedes earlier instructions to start the cave next.

Updated [game design](GAME_DESIGN.md#sandbox-career), [roadmap](CAMPAIGN_ROADMAP.md#sandbox-development), [interfaces](CAREER_INTERFACES.md#sandbox-interfaces) and [decisions](DECISIONS.md#2026-12-21--a-replayable-smithing-sandbox). Aligned [repository guidance](../../AGENTS.md), the [game README](../README.md), [session instructions](SESSIONS.md) and [handoff](SESSION_HANDOFF.md). Independent careers, customers who know one another, lasting weapon histories and useful wealth now drive the plan. Verify replayability at 15 customers before scaling toward 100.

Checked relative links, section anchors, Markdown tables, numbered steps and continuation instructions. Documentation only. No gameplay, save schema or generated asset changes. No new game tests or human playtests run for this edit. The sandbox, large network and long-term variety remain unverified. Hardware checks for 09–10 remain open.

Next start [21 · Freedom at River Gate](SESSION_HANDOFF.md). Establish the build and simulation baseline and add a failing test for earning and restocking after declining instruction. Leave optional workshops for a separate opportunity.

## 2026-12-21 · 21 · Freedom at River Gate

The clean local `work` checkout was at `d81a097`. Based `by-the-sword/session-21-freedom` on the sandbox plan at `5a17b57` from `origin/main`. Session 20 and the first-weapon fixes are included. Kept one playable workshop.

- [New Game](../title-screen.ts) offers [independent work or the apprenticeship](../new-career.ts). [Loading](../main.ts) preserves older careers and prototype collections. The independent smith starts with a full shift, six ore and two hardwood, with no work credited. [Signing](../smithy.ts) needs Smithing 5. [Foraging](../supplies.ts) lets a broke novice who used all the ore for bars make tools again.
- [Workshop](../workshop.ts), [Forge](../atelier.ts) and [Guide](../start-menu.ts) show ways to earn, restock and get work. [Lessons](../apprentice-ui.ts) save completed sections independently. [Stations](../station-lesson.ts) and [heat treatment](../heat.ts) let the smith leave optional practice. [Reservations](../workpiece.ts) keep their original timings. [Public sales](../apprenticeship.ts) record the first qualifying dagger once.
- [Offers](../career.ts) and [Commissions](../commission-board.ts) use skill or standing for new sword work. Refusing a brief sets it aside for three days. Fixed [controller feedback](../pad-focus.ts) that warned about a trust loss on a free refusal. Updated the [guide](../README.md#work-independently), [design](GAME_DESIGN.md#freedom-at-river-gate), [controls](INPUT_ACTIONS.md), [save rules](CAREER_INTERFACES.md#session-21--freedom-at-river-gate), decisions and handoff.

The original build and 23 simulations passed. The first [independent simulation](../freedom.test.ts) failed at the guided opening. After the change, the development build, all 24 [simulation suites](../simulations.sh), assets and controller unit checks passed. The same signed dagger sold from stock earned one River Gate renown. A strong delivery to Osric earned two, his recommendation and access to Tide Line. Nell paid more and awarded Woolford standing, leaving Tide Line closed. A smith who sold horseshoes and practised only grinding made a sword first. Reload at quench preserved the wheel bonus alone. A third smith declined both offers, recovered from empty shelves and bought ore after restock.

[Chromium](../freedom.browser.test.cjs) used the real title, keyboard, mouse and simulated Xbox input. It left a lesson, declined Osric, sold tools, bought ore, reloaded and made a signed dagger on day two without lessons, travel or named work. Restoring a named save before sale allowed a refusal of Mara and delivery to Nell. A quenching lesson alone survived reload. Updated the [runner](../test.cjs), [fixture](../career-fixture.cjs) and title, apprenticeship and contacts tests.

Focused browser runs passed for the title, guided lessons and first weapons, contacts, commissions, pre-apprenticeship saves and unfinished work, supplies, menus, assistants, trade trips and gamepad controls. [Incident](../incident.browser.test.cjs) preserved a named decision and wagon return. [Integrated checks](../integrated.browser.test.cjs) recovered a spoiled sword on both control schemes. [Mouse capture](../smith-save.test.cjs) timed out twice on simulated denial. Waiting for the previous release hint before requesting capture again passed twice. Reviewed the opening, journal and board at 1280 × 720. These were automated checks with software rendering. The full browser suite and physical hardware checks were outside this pass. No deployment.

Session 21 passed its scripted checks. No known blocker. Check with players whether the prices, risks and reasons for each offer are clear and whether a second career suggests a different plan. The opening uses existing buyers. Longer-term variety remains unverified. Next start [22 · Fifteen customers](SESSION_HANDOFF.md) with an inventory of existing IDs and a failing test for a seeded network, valid contacts, routes into two regions and reload.

## 2026-12-21 · 22 · Fifteen customers

The clean local `work` checkout at `5a17b57` held the sandbox plan. Fetched `origin/main` and based `by-the-sword/session-22-fifteen-customers` on `2b9e7ac`, the published Session 21 change from `9239375`. The original build and 24 simulations passed. The first new test failed because an independent career had no saved network.

- [Career data](../career.ts), [creation](../new-career.ts) and [restore](../main.ts) keep the [fifteen buyers](../customers.ts) in independent v14 saves. Seven live at River Gate, four at Woolford and four at the Wharf. Established person IDs and the two supplier routes survive. Ten existing people and five new buyers each have four outgoing connections and one need for stock.
- [Tool sales](../toolGoods.ts) and completed journeys give alternate entry points. [Customer trade](../customer-trade.ts) compares the actual fitting, focus score, stock value and spending limit, then rechecks on confirmation. One payment moves the item to a dated receipt in [Collection](../set-trade.ts). [Serial recovery](../provenance.ts) includes these pieces.
- [Commissions](../commission-board.ts) opens the [customer book](../customer-book.ts). The [board](../commission-board.css) and [book](../customer-book.css) share the journal’s materials. [Keyboard and controller](../controller.ts) switch regions. [Workshop](../workshop.ts) reports storage failure. Updated the guide, design, save and input notes, decisions, session instructions and [handoff](SESSION_HANDOFF.md).

The build, all 25 [simulation suites](../simulations.sh), workshop assets and gamepad units passed. The [network checks](../customers.test.ts) tried 512 seeds and reached every buyer from every starting buyer. A stocked smith sold one personally forged piece to each customer, reloading after every sale. All 15 weapon IDs, deal IDs and buyers were distinct. The purse reconciled, the rack was empty and ordinary work remained open. Stale quotes, set members, equipped items and commissioned pieces could not be sold.

| Test | Osric | Nell | Consequence |
| --- | --- | --- | --- |
| Seed 22 · Straight dagger | 33 | 25 | Osric pays for the blade. Selling to Nell instead reveals Leof’s preference before visiting the Wharf. |
| Seed 22 · Curved dagger | 25 | 33 | The fitting bonus shifts to Nell. Her contacts stay the same. |
| Seed 23 · Straight dagger | 32 | 33 | Osric reaches his budget. Nell prefers a straight blade and knows Lady Mara instead of Leof. |

These were Common Tier I daggers worth 19 silver with 90 at all three stages. Across seeds 0–511, Osric bid more for the same straight dagger in 130 careers, Nell in 216, and the two tied in 166. The checks also compare each voice line to the fitting the buyer pays for. Corrected Ulf and Cenric’s requests for a twin axe head.

After declining both opening offers, a nail sale reached Cenric while horseshoes reached Edwin and Ulf. The first local tool sale points to the new contact on its receipt. Wren’s private sale produced no public credit. A taste hint did not unlock a supplier or trigger another hint through a stranger.

[Chromium](../customers.browser.test.cjs) checked the real independent opening, read-only browsing, Q/E and simulated Xbox, autosave and an actual trip to Hrafnaburh without an introduction. A horseshoe sale pointed to Ulf, who was available after reload. An older independent fixture kept its active order and reserved dagger through a pad cancellation, sale to Nell, Collection, reload and named restore for an alternative sale to Osric. Forced storage failure left the prior autosave intact and displayed a session-only warning. Reviewed the book at 1280 × 720 and corrected the placement of locked buyers’ directions. Added the script to the [runner](../test.cjs). The separate [commission board](../commission-board.browser.test.cjs) checks passed.

All 28 runner scripts passed across the 27-script regression run and the separate customer check. Wren and Nell still led to Wulfric independently. Both keyboard and simulated Xbox recovered from a failed first sword on paid supplies.

No known blocker for 22. Ask a player whether the hint was worth taking a lower price and whether they could predict the effect of a small purse. The physical controller and laptop checks for 09–10 remain open. Referrals and repeat stock purchases are still future work.

Next start [23 · Word of mouth](SESSION_HANDOFF.md) with a failing simulation using the seed 22 dagger. Compare a good sale to Nell, no sale and a private sale to Wren. Check who can vouch, which receipt supports the claim and which contact remains unserved.

## 2026-12-21 · 23 · Word of mouth

The clean local `work` checkout at `5a17b57` predated both independent sessions. Fetched `origin/main` and based `by-the-sword/session-23` on `55b962d`, the release from `32cd25d`. Used the workspace npm cache after the default cache proved unwritable. The original build and 25 simulations passed. The seed 22 comparison first failed because the introduction module was missing.

- [Referrals](../referrals.ts) check the speaker, delivered piece, two stage scores, available contact, budget, previous work and clock before recording a recommendation. [Career](../career.ts) checks past clients across counters. [Customer data](../customers.ts) keeps one invitation per target, including the speakers, evidence, times and any refusal.
- [Stock access](../customer-trade.ts) reads an open invitation. Independent markets and supplier introductions remain available. [The customer book](../customer-book.ts) and [its layout](../customer-book.css) show who spoke, the score, piece, deal, date, buyer’s request and price. The [journal](../workshop.ts) points to the latest open invitation.
- Updated the player guide, design, interfaces, input notes, decisions, session instructions and handoff. Added the checks to the [simulation](../simulations.sh) and [browser](../test.cjs) runners. Generated releases remain with the workflow.

| Automated comparison | Consequence at the bench |
| --- | --- |
| Seed 22 · Same signed straight dagger at 90/90/90 | Osric paid 33 silver and could introduce Edwin. Nell paid 25 and could reach Leof, who wanted a sword with a stepped pommel. Keeping the blade or selling it privately to Wren produced no public introduction. |
| Same sale to Nell, quench 89 | Ulf was still eligible. The distant connection to Leof needed 90. In seed 23 the same strong quench could reach Lady Mara instead. |
| Seed 22 · Leof’s sword at 74/89/74 | No contact qualified. A day later Nell vouched for the earlier dagger to Ulf. Advancing 1,440 minutes agreed with 360, a reload and 1,080 more. |
| Two recommendations for Wulfric | Nell and Osric backed a single offer. One dagger sold for 33 silver, raising the purse from 58 to 91. Wulfric’s iron trade stayed separate. |

An additional sweep used independent careers with Smithing 12, no travel or tool sales, and seeds 0–511. Counted only contacts who needed another route before the introduction. At 90/90/90 Nell could reach Ulf and Wulfric in all 512 worlds and Leof in 50. At 89/89/89 she could still reach the first two, with no distant route. At 90/90/74 she offered no recommendation. At 74/90/90 Osric offered none. These counts describe the sampled starting conditions.

The build, all 26 simulation suites, workshop assets and gamepad units passed. The [new simulation](../referrals.test.ts) also checked first introductions across sales channels, stale proposals, accepted orders and refusals. Iven waited six game hours for the winning patrol to report on the exact sword. [Chromium](../referrals.browser.test.cjs) used keyboard, mouse and simulated Xbox. It cancelled the ask, declined one invitation and restored the earlier sale to try two speakers. The autosave and a second named save preserved one Wulfric invitation and both reasons. The previous save survived forced storage failure. Adjusted the cancellation check to compare with the save taken after naming the branch, since saving records elapsed play time. Reviewed the invitation panel at 1280 × 720 and kept the time together on each line.

All 29 [runner scripts](../test.cjs) passed across focused and grouped runs, along with the separate [commission board](../commission-board.browser.test.cjs). Both keyboard and mouse and simulated Xbox recovered from a spoiled sword, paid for fresh supplies and retried across a restore. The guided opening, delayed report, supplier routes, matched sets, wages and trade journeys passed.

No known blocker for 23. Check with players whether they would accept a lower price for a personal introduction, how they would earn a distant recommendation and whom they would revisit after a dead end. The physical controller and laptop checks for 09–10 remain open.

Next start [24 · Requests and repeat work](SESSION_HANDOFF.md) by comparing one sword with Leof’s stepped pommel and Aldith’s plain guard in seed 22. Test saved terms, refusal and a new request after the whole circle has bought.

## 2026-12-21 · 24 · Requests and repeat work

The clean cloud checkout at `55b962d` predated Session 23. Fetched `origin/main` and started `by-the-sword/session-24-requests` at `30b7a7e`, the release of `5f168db`. Installed the locked dependencies using the workspace npm cache. The original build and 26 simulations passed. The first seed 22 comparison failed on the missing request implementation.

- [Customers](../customers.ts) retain their first need and purchase. [Customer trade](../customer-trade.ts) offers the choice between an ordinary stock bid and a fixed request. It checks payment and free stock before one handover. The [book](../customer-book.ts) and [journal](../workshop.ts) show the job. The [Forge](../atelier.ts) marks the relevant parts on free designs and checks finished stock against the same requirements.
- [Referrals](../referrals.ts) pause first introductions during an agreement and can use a subsequent purchase as evidence. [Collection](../set-trade.ts) and [serial recovery](../provenance.ts) include every repeat receipt. [The receipt view](../main.ts) records the connection to the earlier deal. Existing v14 careers need no conversion.
- Updated the player guide, current design, save interfaces, controls, decisions and handoff. Added the [simulation](../requests.test.ts) and [browser test](../requests.browser.test.cjs) to the two runners. Generated release files stay with the workflow.

| Automated comparison | Result |
| --- | --- |
| Seed 22 · One sword with a plain guard and stepped pommel | After Nell’s recommendation, Leof offered 138 silver for quench 90. His inspection showed 89. Aldith accepted grind 75 for 128. Refusing Leof left that sale open. Going directly to the wharf without Nell’s introduction gave Leof a minimum of 75 and an offer of 133. |
| Same buyer, different timing | Asking Nell about Aldith before accepting raised the grind minimum to 90. Taking the first terms kept 75. Releasing the agreement let Nell speak. The request waited three days and the stock quote remained available. |
| Actual station scoring | At Smithing 45 one paid pass changed grind 74 to 86 and met Aldith’s request. It left the quench at 85, below Leof’s minimum. Collection kept the regrind. |
| A second sword for Leof | After the wet quay came a night watch. The last sword already had a chestnut grip, so the new one needed a plain pommel as well. A better second quench opened a distant introduction to Ulf on the new deal. Advancing one day agreed with 120 minutes, a restore and 1,320 more. |
| [All fifteen served](../customers.test.ts) | A stocked smith in seed 22 completed 15 stock purchases and two further rounds of requests. All 45 weapons and deals had distinct IDs. The purse matched all payments. The first receipts survived. All 15 buyers had work again and none was eligible for a first introduction. |

A separate sweep used sample first receipts for all 15 buyers in seeds 0–511. Each fixture had the requested part, other parts set to style 1 and 90 in each stage. Of 7,680 next-day requests, 2,048 changed weapon family and 2,055 called for a second distinguishing part. The budget capped or equaled the fee in 3,399 cases. Every next design differed from its predecessor, stayed within Tier I options and produced the same terms after a JSON restore. Only the stocked career above ran the full three rounds of transactions.

The build, 27 simulation suites, asset check and gamepad units passed. The focused Chromium run first exposed a controller navigation problem. Down from Leof skipped Deliver and landed on Release request. Aligned the delivery controls with Accept and repeated the journey at 1280 × 720. Cancellation, acceptance, automatic reload, the requested pommel at the Forge, two stock inspections, release and the alternative sale to Aldith passed. A named restore recovered Leof’s original terms and all three swords. Simulated Xbox delivered #3. After sleep, #4 filled the next job and Collection showed its terms and the link back to #3. Both payments and Nell’s introduction survived.

A further check caught the three-day refusal carrying over to a different job after a loose sale filled the original need. Clear that refusal at purchase. The test now compares selling the sword to Aldith and waiting three days with selling it to Leof from stock and seeing his next purpose the following morning. Reran the build, all 27 simulations, assets and controller units successfully. The separate [commission board](../commission-board.browser.test.cjs) and [regional map](../regional-map.browser.test.cjs) checks passed alongside another focused run of requests.

All 30 [runner scripts](../test.cjs) passed across the main run and reruns. The [trade-trip test](../trade-trips.browser.test.cjs) initially timed out when a morning visitor opened over Assistants after reload. The test now chooses Review later before reloading, as the commission board test does. Its rerun checked transport, cargo, stock, payroll and return. Visitor behavior in the game is unchanged. Ran the remaining nine scripts separately. Both control schemes recovered from a lost first sword on paid supplies. The guided opening, supplier routes, delayed patrol, matched sets, menus and assistant roster also passed.

No known blocker for 24. These were automated comparisons. Ask players whether they would risk the higher workmanship threshold for the fixed price and how soon the two purposes feel repetitive. Physical Xbox and laptop checks for 09–10 remain open.

Next start [25 · A blade changes hands](SESSION_HANDOFF.md) with a failing test comparing Leof keeping his sword against one later transfer. Preserve the original receipt, item ID, mark, appearance, any earned name and the smith’s balance.

## 2026-12-21 · 25 · A blade changes hands

The clean checkout was at `30b7a7e`. Fetched and fast-forwarded to `origin/main` at `85ecc0b`, the Session 24 release of `e37892e`. Started `by-the-sword/session-25-ownership` there. The locked install, baseline build and 27 simulations passed. The first comparison failed on the missing ownership module.

- [Resale bids](../ownership.ts) follow a signed customer sword or a named commission from the morning after handover. [Collection](../ownership-ui.ts) shows who paid the smith, who carries the piece and what the bidder offers. Confirming one sale saves the handover, the two parties’ payment and a request for another sword. [Provenance](../provenance.ts) recovers deal numbers as well as item numbers and distinguishes Mara’s brother from the payer.
- [Customers](../customer-book.ts) and the journal show why the buyer wants a second sword. [Requests](../customer-trade.ts) and the [Forge](../atelier.ts) check the same four fittings. The buyer’s ordinary business and [introductions](../referrals.ts) can resume after refusal. The new piece has a separate mark, history and receipt.
- Updated the guide, design, save interfaces, special sword notes, controls, decisions, both test runners and handoff. Left generated assets to the release workflow.

| Automated comparison | Result |
| --- | --- |
| [Seed 22](../ownership.test.ts) · keep or sell | After Nell’s introduction, Leof paid the smith 99 silver for #2. Keeping it left Iven’s ordinary request open. A straight blade with hammer 90 drew a 105 silver bid. Iven paid Leof on deal-3. The smith kept 124 silver including Nell’s 25. One day agreed with 120 minutes, a restore and 1,320 more. |
| Matching work | Iven wanted four matching styles and hammer 90 for 139 silver. A plain pommel failed. A newly forged copy earned its own deal. Releasing the job restored ordinary work and the previous invitation. Iven’s remaining 40 silver could not cover Leof’s next sword. |
| Named pieces | Agnes could buy Blue Heron from Lady Enid and Goosequill from Mara’s brother in separate careers. Lady Mara paid for the gift. Changing the smith’s mark affected only the new copy. Neither copy inherited a name. |
| 512 wharf careers | Used an established visit and forged the same straight Tier I sword for Leof with all three scores at 90. With a chestnut grip, 208 worlds had no bid and 46 had competing bids. Changing just the grip to flax changed Iven’s decision in 260. Each bid won once in its own branch and invalidated all other bids for that ID. |

[Chromium](../ownership.browser.test.cjs) at 1280 × 720 first exposed a focus jump to Return to workshop that hid the new owner. Added a direct route to the matching job and kept the payment in view. The named commission fixture now starts after the morning visitor, as in the Collection check. Simulated Xbox cancelled and confirmed the resale, opened the matching job and returned to the receipt. The automatic save, journal, requested parts, release and named restore passed. A stocked #3 met the terms and #4 missed the pommel. Delivery linked both receipts. Blue Heron rendered identically across the sale. Forced storage failure kept the previous career intact.

The build, all 28 simulation suites, workshop assets and gamepad units passed. All 31 [runner scripts](../test.cjs) passed across grouped runs, plus the separate commission board and regional map checks. The original customer sales, requests, referrals, named collection, guided and independent openings, delayed patrol, assistant roster and trade journeys passed. Both desktop controls and simulated Xbox recovered from a spoiled first sword with paid resupply and a reload.

No known blocker for 25. These checks were automated. Ask players whether they would arrange a resale for the matching job, whether they could trace both payments and how often they would check older work. The physical controller and laptop checks for 09–10 remain open.

Next start [26 · Regional markets](SESSION_HANDOFF.md) by holding back a dagger and comparing a local quote after repeated sales with the export return after transport. Keep an existing accepted price fixed.

## 2026-12-21 · 26 · Regional markets

The clean checkout was at `30b7a7e`. Fetched and fast-forwarded to `origin/main` at `8e6281a`, the Session 25 release of `14c5bce`. Started `by-the-sword/session-26-regional-markets` there. The locked install, baseline build and 28 simulations passed. The first held-dagger comparison failed on the missing regional market module.

- The [market book](../market-book.ts) in Trade and Inventory compares two bids on one signed piece. It shows the freight, the other shape at equal stock value, the next recovery day, available supplies and the wagon’s day off. [The Forge](../atelier.ts) shows the current bonuses while the player chooses parts for stock.
- [Demand](../demand.ts) follows region, family and first part. Public [customer purchases](../customer-trade.ts), quick sales, [regional sales](../regional-markets.ts) and an assistant’s return can change the next quote. Each sale ages out independently. A private sale to Wren leaves no public evidence. [Collection](../set-trade.ts) preserves each regional sale, mark, price and transport charge. [Serial recovery](../provenance.ts) reads the new receipts.
- [Wulfhamstead’s public stock](../supplies.ts) now covers three metal lots and eighteen fuel per week for independent smiths. The [map basket](../regional-map.ts) and [prepaid trips](../trade-trips.ts) share this allowance. Changing the [trip destination](../trip-dialog.ts) clears a quantity the new town cannot supply. No retroactive charges or demand on loading old saves.
- Updated the guide, design, save interfaces, controls, decisions, test runners and handoff. Leave generated assets to the release workflow.

| Automated comparison | Result |
| --- | --- |
| [Seed 22](../regional-markets.test.ts) · hold #1 back | A straight dagger worth 19 silver drew 29 at River Gate. Three similar sales, one with a different grip, paid 29, 26 and 23. The next straight fetched 20. A curved dagger worth the same fetched 25 locally. Woolford offered 25 for the straight dagger less 3 freight. |
| Restore and change the buyer | Exporting paid 22 and left Osric’s request open. Restoring and delivering to Osric paid the agreed 38 once. The first public dagger earned one renown. No gift, trip or extra invitation accompanied the sale. |
| Alternate careers | Seed 23 favored the export on the first sale even with an empty purse. Across 32 seeds, five weapon families and five tiers, switching the first part reversed the better route in 800 of 800 equal-value comparisons at full demand. This tests the preference rule. It does not measure player choices or overall balance. |
| Calendar and fallback | The export wagon closed on day 7. River Gate still paid 23. Stock renewed and the wagon returned on day 8. Sales from days 2 and 3 cleared on days 9 and 10. A deeper surplus waited until a bonus could actually rise. One long advance agreed with split time and reload. |
| Shared supplies | Booking a billet left two metal lots. A mixed basket used both and all eighteen fuel. Two blades sold by Mira changed only Woolford demand on return. The 423-minute trip across midnight paid one wage. Nell’s daily lot and all four metal lots in Acworth stayed separate. |

The [browser comparison](../regional-markets.browser.test.cjs) at 1280 × 720 used simulated Xbox to cancel a sale and confirm three local sales. After reload, the Forge showed +1 locally and +3 after freight on the straight blade. Choosing curved changed them to +6 and +7. A first test targeted the hidden yard Inventory button from the open journal. The corrected check uses the visible Inventory tab, confirms an export, reads the charge in Collection and restores a named save for the alternative delivery. A real trip used all three metal lots. An assistant saw none after reload, could still get ore in Brackenford and reserved two fuel from the remaining fifteen. At 800 × 520 a local sale stayed available on day 7. A forced storage failure left the saved career untouched.

The build, all 29 simulations, workshop assets and gamepad units passed. All 32 [runner scripts](../test.cjs) passed across grouped runs, plus the separate commission board and regional map checks. The guided and independent openings, older careers, customer requests, resales, matching work, assistant roster, trade trips and both controls’ recovery from a spoiled sword passed. The controller checks used simulated Xbox input.

No known blocker for 26. Ask players whether seeing the export price changes the blade they make, whether they can tell demand recovery from the weekly supply refill and whether the 30-minute handover is worth the bonus. Physical controller and laptop checks for 09–10 remain open.

Next start [27 · Independent lives](SESSION_HANDOFF.md) with Leof carrying sword #2 in seed 22. Vary whether he can afford one planned activity. Check a witness, a quiet outcome and one settlement through work, travel, sleep and both restores.

## 2026-12-21 · 27 · Independent lives

The clean checkout began at `30b7a7e`. Fetched and fast-forwarded to `origin/main` at `e611113`, the published Session 26 change from `179a7b3`. Started `by-the-sword/session-27-independent-lives` there. The locked install, build and 29 baseline simulations passed. The initial seed 22 comparison failed because the clock produced no result for Leof.

- [Customers](../customer-book.ts) shows the contest, handling target and how a price affects entry. [Design specs](../specs-ui.ts) shows recovery time on the drawing and the finished sword. A stock sale, accepted request or [resale](../ownership.ts) can lead to a [cutting contest](../contests.ts) at the owner’s town.
- The [clock](../shift.ts) resolves due entries at the same boundaries as patrols. [Custody checks](../sword-history.ts) protect the original receipt and confirm the current owner. A local acquaintance can report a win or loss. An impressed witness can become a direct [customer](../customer-trade.ts). The journal and [Collection](../ownership-ui.ts) keep the evidence alongside the relevant sword and link to the follow-up.
- Updated the player and career guides, save interfaces, decisions, handoff and both runners. Added [simulation](../contests.test.ts) and [browser](../contests.browser.test.cjs) comparisons. Leave generated files to the release workflow.

| Automated comparison | Result |
| --- | --- |
| Seed 22 · change only Leof’s budget | The same #2 cost 99 silver. With a 138-silver budget, Leof paid 12 to enter. Recovery of 334 ms and quench 89 won the double cut. Sæwyn saw grind 75 and offered 41 silver for a curved dagger. A budget of 110 left 11, so no fee, report or new lead. Resale bids and repeat work remained available. |
| Playable price choice | A quench of 90 qualified the same design for Leof’s fixed request. Taking all 138 silver left no entry money. Selling that sword from stock for 99 let him compete and opened the sailmaker’s job. Only delivery of the separate dagger paid the second fee. |
| Same parts and scores | The Counterattack preset recovered in 336 ms and won. Long reach took 395 ms and lost. The long sword won Agnes’s far cut with Osric watching. A poor quench lost the event. A poor grind could win it without impressing the witness. |
| Evidence and ownership | A distant or private contact could not report. An older sale without a plan stayed quiet. Ambiguous or reserved pieces withdrew. An early sale changed the plan to Iven’s far cut and his remaining second-hand funds went from 40 to 28. His matching order stayed intact. A sale after Leof’s result preserved that report. Two swords due together for one owner charged once in either array order. |
| Calendar and restores | Work at 09:59 and 10:00, a split advance, 204 road minutes, sleep and four more days agreed on the result. An initial whole-state comparison also compared stamina. The corrected test checks the shared result and explicitly verifies the separate effect of sleep on stamina. |

At 1280 × 720 the browser test sold #2 in Customers and saved before the contest. On the first trip Nell’s greeting covered the map exit. The corrected test returns from her stall, checks the journal on reload, then uses simulated Xbox input to open Sæwyn’s offer from Collection and return to the same button. Restoring the named save and sleeping produced the same result. Delivering #3 paid 41 once and left a link from #2. At 800 × 520 an unfunded plan produced no news and left the resale available.

The separate [Forge browser test](../specs.browser.test.cjs) initially stopped at a disabled Forge button. Its older test career expected to make Mara’s sword without materials. Supplied four wrought iron bars and one charcoal in the fixture, asserted their consumption and checked the new recovery readouts. The test then passed through delivery and Collection.

The build, all 30 simulations, workshop assets, controller units and 19 selected Chromium scripts passed across runs. These covered contests, Design specs, ownership, requests, referrals, customers, regional markets, Collection, the commission board, patrol, map, assistants, trade trips, menus, input, workshop, independent opening, integrated recovery and the title. The controller input was simulated. The full browser runner and physical hardware were outside this pass.

No known blocker for 27. Ask players when a witness is worth more than the larger first payment, whether they can explain a loss and which drawing they would change. The entry fee, timing and frequency of news are initial tuning choices.

Next start [28 · Replayability and scale](SESSION_HANDOFF.md) with the 15 existing customers. Hold the seed and sword fixed for the two Leof sales and record the next useful job, terms and time to reach it before varying the seed.

## 2026-12-21 · 28 · Replayability and scale

The clean checkout was at Session 23 (`30b7a7e`). Fetched `origin/main` and started `by-the-sword/session-28` at `fa2aa9b`, the published Session 27 source `a8584d4`. Used the workspace npm cache after the default cache was unavailable. The locked install, build and 30 baseline simulations passed.

### Before changing the 15 buyers

- In seed 22, Nell vouched for the same smith before both sales of sword #2 (90 hammer, 90 quench, 75 grind). Leof paid 99 from stock or 138 by request. Six requests remained immediately, including Osric’s 38 for a straight dagger. Only the stock sale opened Sæwyn’s 41 for a curved dagger with grind 75. The 204-minute journey and a reload after 179 minutes agreed. Declining Leof’s next job still left work.
- The [long comparison](../replayability.test.ts) used seeds 0, 1, 21, 22, 23, 42, 1234 and 4294967295. Start each stocked workshop with trade access and serve all 15 from stock. Fill eight more rounds in book order, one piece per morning. Use the requested parts, plain defaults elsewhere, 90 in the chosen stage and 70 in the others to stay within even the smallest purse. A duplicate has the same buyer, family, ordered fittings, stage, minimum and price as any earlier repeat. **672 of 960 repeats duplicated an offer.** No sampled morning lacked a request. All 288 sword requests paid less than a Tier I Masterwork’s 170 silver. This was a dead end for selling the best swords on repeat orders, even to buyers with ample budgets.
- The original seed 22 fixture took 5,399 / 29,358 / 62,782 / 162,581 UTF-8 JSON bytes at 0 / 15 / 45 / 135 receipts. A quiet day at 135 receipts took 0.005 ms at p95 over 500 advances on this Cloud machine. Headless Chromium at 1280 × 720, low graphics and half device scale took 14.1 ms at p95 for 36 customer switches measured from DOM click through forced layout. Dismiss the day’s visitor first. This excludes presentation time and physical input.

### What changed

[Customers](../customers.ts) keeps the original draw and adds a third purpose for each buyer. [Repeat requests](../customer-trade.ts) look back through actual fittings. In the seed 22 comparison Leof bought #16 for the night watch. A straight blade prompted a curved one on his next short-guard request. A curved blade prompted a straight one. The [book](../customer-book.ts) shows prices and the earlier piece. A qualifying repeat sword buyer can also offer a Masterwork price tied to the [contest measurement](../contests.ts). An agreed request, including one from the old rotation, stays fixed.

Updated the [player guide](../README.md#returning-customers-and-masterwork-swords), [career design](GAME_DESIGN.md#masterwork-requests), [save interfaces](CAREER_INTERFACES.md#session-28--replayability-and-scale), [decisions](DECISIONS.md#2026-12-21--replayability-and-scale), [handoff](SESSION_HANDOFF.md), both test runners and [512-world checks](../customers.test.ts). Leave generated files to the release workflow.

| Scripted comparison | Result |
| --- | --- |
| Same eight seeds and purchase policy | **103 of 960** repeat offers duplicated an earlier one. The same buyer received an identical drawing on 131 repeats, down from 720 in a rerun against `fa2aa9b` with the same [fixture](../replay-fixture.ts). Of 299 sword jobs, 94 also offered a Masterwork price. The comparison always filled the ordinary job. No sampled morning lacked a request. This measures demand with sufficient stock. |
| Routes and refusals | After declining both Mara jobs, a batch of nails gave access to all three regions from home. Both dagger shapes won the local premium across seeds. Each of the two markets had the better net bid for the same straight knife in some worlds. Nell could reach five different distant buyers. |
| Running out of leads | Starting with Osric and trying contacts in order, the newest buyer ran out after 14, 10, 14, 10, 14, 10, 14 and 6 sales. Returning to earlier speakers reached all 14 public buyers every time without travel. Wren kept her separate demonstration. |
| Three branches from 135 sales | The local smith spent 8 on a billet and earned 139. The specialist bought charcoal, sold the unsuitable short sword at Trade for 176 and earned 184 for a longer Masterwork with the same fittings. The employer spent 180 on hires, 65 on horse and wagon and 3 on fuel. A return during personal work, the 184 payment, 24 in wages and the win agreed through a reload one minute before entry. |
| Change the draw | In seed 42 Agnes could enter after a 139-silver delivery. The 172-silver offer still required a Masterwork with recovery at most 372 ms. Paying that price left her unable to enter. Both handling comparisons used the real station scorers with scripted input. |

### Capacity and controls

Keep 15 authored customers in play. The larger test uses profiles from other seeds with distinct IDs, two neighbors and two outside ties. The 100-person graph had 400 directed contacts and full reach from each node in eight seeds. The stocked seed 22 sample had 300 distinct receipts and 100 new requests. This is a load test. The 14-customer result above measures actual introduction rules.

| Seed 22 sample | UTF-8 save bytes | Day with a contest, p95 | Quiet day, p95 | Buyer switch, p95 |
| --- | ---: | ---: | ---: | ---: |
| 15 buyers, 135 sales | 170,991 | 1.50 ms | 0.026 ms | 8.2 ms |
| 100 simulated buyers, 300 sales | 391,379 | 2.46 ms | 0.009 ms | 21.2 ms |

At 0, 15 and 45 sales the 15-buyer saves took 9,239, 33,242 and 67,385 bytes. Repeating the old measurement with the final fixture gave 162,625 bytes at 135 sales. The fixture now includes the return to Acworth and the supplier’s original evidence fields. These are serialized career sizes, excluding separate named copies and browser storage overhead.

The Node 24 test adds one sale to Agnes to put a contest on the next day in both samples. Time 60 identical advances from fresh copies, then 500 quiet days. Exclude JSON and disk I/O. The [browser test](../replayability.browser.test.cjs) runs the same 36 switches as the original check, with two finished swords for inspection in the 15-buyer career. In the larger book a separate scrolling list keeps the last selected name visible. These are single Cloud runs. The very short timings vary with system load.

The first browser attempt encountered a morning visitor and a closed journal at this skill level. The test now dismisses the visitor and opens the journal when needed. Simulated Xbox input compared both prices. The 91 cm sword #137 met the far cut. The 77 cm #136 stayed in stock. Automatic restore and a named restore after release preserved the accepted agreement. One 184-silver payment survived the next reload.

The locked build, all 31 simulation suites, workshop assets and gamepad units passed. Eleven focused Chromium scripts passed across runs. These covered replayability, requests, customers, contests, referrals, ownership, regional markets, Design specs, Collection, the commission board and the independent opening. The last playthrough forged a signed day-two dagger, restored a named save and sold to Nell after refusing Mara.

No known blocker for 28. The full browser runner, physical controls and human playtesting remain open. The stock fixture cannot measure voluntary returns to the anvil or the pace of gathering supplies. Ask players why they would take the harder price, whether they can trace a fitting to a previous sale and what they would try in a second world.

Next start [29 · Accounts and investment](SESSION_HANDOFF.md) with Mara’s 6-silver deposit against a fee of 30. Check the remaining 24 plus stock value and any bonus through reload before testing payroll and prepaid cargo.

## 2026-12-21 · 29 · Accounts and investment

Started on `by-the-sword/session-29` at `66eda88`, the published version of `3915399` on main. The locked build and 31 simulations passed before editing. The first [accounts test](../accounts.test.ts) found that Mara paid correctly but the workshop had no cashbook. Kept the existing fee calculation and recorded the two actual payments.

- [Cashbook](../cashbook.ts) records signed changes across patron letters, tools, stock, village orders, customer and set sales, exports, supplies, gifts, meals, staff and investments. [Accounts](../accounts.ts) values current stock, reservations, prepaid goods, proceeds in transit and durable assets. [Journal](../account-book.ts) shows what remains after arrears and the next payroll. Older saves start from the existing purse. The [save contract](CAREER_INTERFACES.md#session-29--accounts-and-investment) stays at v14.
- [Trade](../shift.ts) offers an extra weekly [Blackfen billet](../billets.ts) after buying rights. [Customers](../customer-book.ts) can compare a third, budget-limited Masterwork price. The [Forge](../atelier.ts) shows the agreed source and [inspection](../customer-trade.ts) checks the finished item. The usual two prices survive.
- Last Crossing paid 6 on acceptance, then 24 fee + 85 stock + 5 finish, or 109 at handover when late. A pre-existing letter kept the deposit in the opening balance. Gift carriage, net exports, set receipts, owner resales and contests stayed with their actual payers.
- [Evening fixture](../accounts-fixture.ts) started at 155. Two hires cost 60, a horse and wagon cost 65 and 30 of purchases included a 2-silver refund. Mira carried an 85-silver sword and 26 in prepaid goods. Aldwin still had a 2-silver pickup. Midnight took the last 2 and left 6 due. Restoring and paying both workers after the return left 79 in hand and 172 estimated net worth. A continuous advance matched split time. Six hires with only 21 left for wages owed 3.
- From the [same 135 sales](../replay-fixture.ts), a solo smith kept the 240 and received 184 for Long reach. Agnes had enough to enter. The specialist paid 240 once, bought one billet for 6, used two fewer bars and received 202 for identical handling. Agnes had 4 left. The smith gained 12 more on this order after the billet, before recovering the investment. A plain blade missed the special agreement. In seed 42 Agnes had no room above 172. No automatic payment, skill gain or revision to an accepted job came with the rights.

The final build, all 32 simulation suites, workshop assets and controller units passed. The 15-customer save at 135 sales grew from 170,991 to 171,757 bytes. The synthetic 100-customer save at 300 sales grew from 391,379 to 392,172 bytes. The [repeat comparison](../replayability.test.ts) still found 103 duplicates in 960 offers and no days without a request.

[Chromium](../accounts.browser.test.cjs) restored Mara’s deposit, a midnight cargo save with two unpaid workers and an accepted Blackfen request through automatic and named saves. The first cargo assertion compared an in-memory object with fields that JSON omits. Comparing the serialized fixture verified both queues. Simulated Xbox input cancelled and then confirmed the purchase. The test collected one lot, selected the iron and Long reach, played all three stations and delivered once. Forced storage failure preserved the earlier saved purse.

Twenty focused Chromium scripts passed across runs. Alongside Accounts, these covered assistants, trade trips, delegation, named saves, supplies, recipes, menus, the simulated controller career, the commission board, Mara’s demo, regional markets, replayability, requests, customers, independent play, billets, sets, the regional map and ownership. The independent smith still sold a signed dagger on day two and could refuse Mara and sell to Nell after a named restore. The full browser runner and physical controls remain untested this session.

No known blocker for 29. Ask players how much they reserve for wages, whether they understand what is still on the road and when they would take the higher price. Next start [30 · Specialists and patterns](SESSION_HANDOFF.md) with one stage of a real order for Mira alongside Aldwin’s prepaid collection.

## 2026-12-21 · Portable saves

Separate task on `by-the-sword/portable-saves` from `1b4c414`, the release of Session 29 on main. The baseline build and 32 simulations passed. Session 30 remains next.

- [Load Game](../title-screen.ts) downloads the autosave or a named save. [Rest](../ledger.ts) downloads the current workshop or a named save. The [file](../save-file.ts) contains a single career and its name and date. Import checks the JSON and offers a preview before loading. Added transfer instructions to the [guide](../start-menu.ts) and [README](../README.md#move-a-saved-game-to-another-computer).
- [Simulation](../save-file.test.ts) compared a prototype collection, a v12 save, the apprenticeship, paid work after the hammer, two assistants with cargo and a 135-sale workshop before and after transfer. It rejected malformed, foreign and future files and unsafe fields. The build, all 33 simulation suites, assets and gamepad units passed.
- [Chromium](../save-file.browser.test.cjs) downloaded a day-one named game and a day-two autosave at 1280 × 720. A fresh profile restored the first and kept its own named slot through cancellation, invalid JSON, replacement and reload. The first full-storage check found that the journal delayed its warning. [Launch](../main.ts) now refreshes the journal on a failed write. The rerun showed the warning immediately, kept the earlier autosave and downloaded the running game. Title, menu and simulated Xbox career checks also passed.

No known blocker. The full browser runner, other browser engines and a physical transfer remain untested. Next resume [30 · Specialists and patterns](SESSION_HANDOFF.md) with Mira training on a real order alongside Aldwin’s prepaid pickup. Check that a transfer during the job keeps the same inputs, progress and wages.

## 2026-12-22 · Opening playtest plan · ac18922

Started on `work` at `ac18922`, the published build of `8921d82`. Added [D01–D12](DEBUG_SESSIONS.md) for feedback from days 1–8. Linked the plan from the [README](../README.md), [design](GAME_DESIGN.md#from-knife-to-sword), [session starters](SESSIONS.md#debug-sessions) and [handoff](SESSION_HANDOFF.md). Recorded the [decision](DECISIONS.md#2026-12-22--opening-playtest-sessions) to track debug work separately. The player clarified that even training requires opening the Forge.

The unchanged build and 33 simulation suites passed. An in-memory calculation used the current tool, refining, travel and market functions with the proposed 53 starting stamina and 22 lesson XP. Across Rough, Common and Fine nail sales, one purchase of two ore was affordable. The example reached Smithing 10 with two wrought bars and one charcoal at 15:03 on day two. The existing three-day check still blocks the dagger. The projected 19:33 finish uses the three stage durations. No gameplay changes, browser runs or hardware tests in this planning session.

Checked local links and anchors in all seven Markdown files. Both plan tables rendered with the expected rows, and each debug ID matched one brief. All debug sessions remain open. Start [D01](DEBUG_SESSIONS.md#d01--first-nails-at-the-forge) by asserting that accepting Osric’s request leaves all six ore and zero nails until the player opens the Forge and makes the batch. Sandbox 29 remains verified and [30 · Specialists and patterns](SESSION_HANDOFF.md) remains next.

## 2026-12-22 · D01 · First nails at the Forge

Started at `1c7ff88` on `by-the-sword/debug-d01`, one planning commit after the published build. The [opening check](../apprenticeship.browser.test.cjs) reproduced the report. Enter in Osric’s conversation changed six ore, zero nails, 35 stamina and 07:00 to five ore, ten nails, 27 stamina and 07:45.

- [First Morning](../apprentice-ui.ts) now saves acceptance at `morning: 'forge'`. The smith can leave, return or reload before spending anything. At the anvil, Tools opens on Nails. The master uses the [batch quote](../toolGoods.ts) to explain Make. The ordinary batch commits the goods and advances to `pay`. Only a separate sale collects Osric’s quoted silver.
- [Workshop routes](../workshop.ts) stop at the station. The player opens [the Forge](../atelier.ts) for guided lessons, voluntary practice and replays. A linked quench and grind share a visit. An independent smith can still skip every lesson. Returning to the workshop after the guided grind initially left the journal over the next prompt. The guided route now returns to the yard.
- A board selection can switch jobs. Only Resume inside the Forge restarts the selected stage. The screen shows the actual reserved piece, its fittings and remaining stamina. [Matched sets](../set-book.ts) and remote Stock route extra passes to the anvil by item number. Updated [controls](INPUT_ACTIONS.md#three-ways-to-reach-forge), [career records](CAREER_INTERFACES.md#session-19--first-morning-and-the-apprenticeship), the [player guide](../start-menu.ts), [README](../README.md#first-shift) and [design](GAME_DESIGN.md#from-knife-to-sword).

The build, 33 simulations, assets and gamepad units passed. The [simulation](../apprenticeship.test.ts) refused the wrong product, a second batch and a second payment. The [file test](../save-file.test.ts) kept the accepted job through JSON transfer.

Chromium at 1280 × 720 kept the six ore and zero nails after acceptance and backing out. One Make left five ore, ten nails, 27 stamina and 07:45. Holding A through the timer earned no silver. Reload before sale restored those ten nails. Selling removed them and paid the displayed price once. Reload after sale preserved the receipt and next task. The [guided run](../apprenticeship.browser.test.cjs) also restored a passed hammer section and reached the next nails after quenching and grinding.

[Independent play](../freedom.browser.test.cjs) left a free hammer lesson, made a day-two dagger without instruction and sold the same blade to different buyers across a named restore. [Lesson checks](../portraits.browser.test.cjs) covered replays, saved fittings, missed targets and missing art. The [board](../commission-board.browser.test.cjs) selected a paid order outside and inside the Forge. [Paid stages](../career.test.cjs) resumed on the same ID across three reloads with one materials charge. A [reserved pair](../fit.browser.test.cjs) reached 110 silver after one extra pass. The [controller run](../gamepad.browser.test.cjs), [hammer](../hammer.browser.test.cjs), [wheel](../grind.browser.test.cjs), [audio](../forge-audio.browser.test.cjs) and [legacy timing](../proficiency.browser.test.cjs) passed.

The [integrated check](../integrated.browser.test.cjs) recovered from a lost sword and a paid resupply with keyboard and mouse and with simulated Xbox input. The [specifications check](../specs.browser.test.cjs) initially looked for a walking route when inspection had already returned the smith to the anvil. Updated the [shared helper](../career-fixture.cjs) to recognize the Forge desk. The rerun preserved the original plan through delivery and Collection. [Workshop](../workshop.browser.test.cjs), [Tools](../tools.test.cjs), [menus](../menus.browser.test.cjs) and [title](../title.browser.test.cjs) passed, including a moved anvil.

[Contacts](../contacts.browser.test.cjs) and the [day-eight dagger](../first-weapon.browser.test.cjs) also passed. The independent test now selects the visible Inventory tab when the journal is open and confirms that switching from remote Stock to Tools leaves Make disabled. Both that route and a Stock rework canceled before opening the Forge preserved the save. In total, 19 distinct Chromium scripts passed across focused runs and reruns. Checked links and anchors in the eight changed Markdown files.

**D01 verified by script.** The full browser runner and hardware playtest remain open. Ask a newcomer to find Make and predict the first finish time and cost, then repeat on a physical Xbox controller. No known blocker. Start [D02](DEBUG_SESSIONS.md#d02--one-stretch-of-lessons) with a failing [fresh apprentice test](../apprenticeship.test.ts) for 18 stamina and a charcoal task after the first tools. Try 53 starting stamina, preserve recovery for old exhausted saves and keep lesson XP for D07. Sandbox 29 stays verified and [30 · Specialists and patterns](SESSION_HANDOFF.md) stays next.

## 2026-12-22 · D02 · One stretch of lessons

Started on `by-the-sword/debug-d02` at `7034f52`, the published build of [D01](https://github.com/JonReacher/Musings/commit/d0bd8c4ab01141fb595b9d5095747e89dbeb3d08). The [simulation](../apprenticeship.test.ts) now starts a real [guided career](../new-career.ts). It reproduced zero stamina and `sleepFuel` after Osric, two more personal nail batches and four horseshoes.

- The [opening budget](../opening.ts) uses the batch costs in [craft](../craft.ts). A new apprentice starts with 53 stamina. Reserve the remaining jobs against extra batches, refining, smelting, weapon work and staff assignments. Extra ore and stamina above that budget remain usable. Making the shoes first and selling them frees up silver. Keeping them gives Edwin something to collect for nine silver when he visits.
- [Training](../apprenticeship.ts) now moves from Tools to charcoal and from the hammer straight to the quench. The [Forge](../atelier.ts) continues into grinding and returns to Nails. Each passed section saves immediately. Only the last Make clears training. Updated [directions](../apprentice-ui.ts), workshop routes, station feedback, the menu guide, [First shift](../README.md#first-shift), [design](GAME_DESIGN.md#from-knife-to-sword), [controls](INPUT_ACTIONS.md#rest-and-named-saves) and [save notes](CAREER_INTERFACES.md#session-19--first-morning-and-the-apprenticeship).
- [Rest](../ledger.ts) explains why the button is disabled. [The clock](../shift.ts) checks again before advancing, records waking in the career and clears the flag when time passes. [Long simulations](../campaign-fixture.ts) advance idle days explicitly. The [economy check](../economy.test.ts) refuses a second rest at 07:00 even when the first rest started after midnight. [Portable saves](../save-file.test.ts) preserve the guard.
- [Migration](../smithy.ts) resumes `sleepFuel` at the fuel explanation and `sleepHeat` at the quench. It leaves the old stamina balance and passed sections intact. A smith who lacks stamina can recover at the cot.

The development build, all 33 simulations, workshop assets and controller units passed. The simulations covered both tool orders, a second shoe batch, extra nails, reserved ore and wood, optional spending from a surplus, recovery with zero stamina, one payroll and the normal day-eight dagger.

In [Chromium at 1280 × 720](../apprenticeship.browser.test.cjs), the rack left 18 stamina at 10:15. Refining left eight at 10:45. A missed quench, retries, a saved hammer section and a mid-grind reload preserved the clock, XP and remaining inputs. The last Make finished on day one at 11:30 with zero ore, zero stamina and three charcoal. The player kept thirty nails and four shoes. After a 07:00 wake-up, A, Enter, a click, opening save and load, and reloading left the day unchanged. A separate exhausted save paid Mira four silver once. A rested older smith went straight to the quench.

Two later browser scenarios had relied on sleeping again immediately. The [contest test](../contests.browser.test.cjs) now makes charcoal after restoring the morning. Travel and sleep still agreed on the contest. The apprentice works another batch before resting for Mara’s visit. [Independent play](../freedom.browser.test.cjs) reached a day-two signed dagger without a lesson and compared sales across a named restore. The [day-eight guided dagger](../first-weapon.browser.test.cjs), [cot and named restore](../shift.test.cjs), [six assistants and arrears](../assistants.browser.test.cjs) and [JSON transfer between profiles](../save-file.browser.test.cjs) passed.

The first rerun stopped at a stock comparison that predated the added workday. The check now accounts for that batch’s one ore and compares Mara’s stock with the balance after making the nails. The full [apprenticeship script](../apprenticeship.browser.test.cjs) then passed the spoiled first sword, retry, delivery and reload. An additional local simulation tried all three orders of the rack batches and 242 older saves, one at each whole stamina value from 0 to 120 at each former sleep stop. Every save reached the final nails, with one recovery night when necessary.

**D02 verified by script.** The full browser runner, physical Xbox controls and newcomer feedback remain open. Ask a player why the last ore is set aside and what enables Rest after waking. No known blocker. Start [D03](DEBUG_SESSIONS.md#d03--buy-a-quantity-and-see-the-cost) in [the supplies test](../supplies.browser.test.cjs) with five silver. Select three ore at Acworth, check three due and two left, then cancel and verify unchanged money, stock and time. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-22 · D03 · Buy a quantity and see the cost

Started `by-the-sword/debug-d03` at `46e076d`, the D02 head of [PR #50](https://github.com/JonReacher/Musings/pull/50). Main was at `7034f52`. The first [simulation](../supplies.test.ts) showed that passing zero to the old purchase function still bought one. In Chromium on D02, selecting ore with five silver immediately spent one and moved the clock to 07:15.

- [Trade](../workshop.ts) and the [map](../regional-map.ts) open the same [supply dialog](../supply-shop.ts). Type a number or use the buttons. [Controller navigation](../pad-focus.ts) adjusts a focused quantity with left and right. Only the product list scrolls. The purse, amount due, balance and finish time stay beside the controls. Updated the [guide](../start-menu.ts), [player instructions](../README.md#buying-supplies-in-the-development-build), [controls](INPUT_ACTIONS.md), [design](GAME_DESIGN.md#buying-supplies) and [save notes](CAREER_INTERFACES.md#time-and-inventory).
- [Local quotes](../shift.ts) use the [weekly allowance](../supplies.ts) for the full order. Buy three ore to keep a metal lot for salvage or buy four and use all of this week’s metal. One order costs 15 minutes, or 45 for Acworth billets. Assistant pickups still cost time per lot. [Away markets](../market.ts) retain a single mixed purchase per completed visit. Both counters post one itemized cashbook entry. Drafts never enter the save.
- The [simulation](../supplies.test.ts) checked malformed numbers, too little money, a competing pickup, two billets, three bundles of wood, an order through closing on day seven, the next week’s fresh stock and a Wulfhamstead order after the purse and allowance changed. Reload did not renew a completed visit.

The development build, all 33 simulation suites, the workshop asset check and gamepad units passed. Updated the related browser routes for the new confirmation step in accounts, apprenticeship, billets, contacts, first-person play, independent play, controller play, integrated recovery and proficiency.

In [Chromium](../supplies.browser.test.cjs), the 1280 × 720 Acworth order showed five silver in hand, three due and two left. Cancelling preserved the save. Zero, blank, negative, fractional, oversized and over-budget entries blocked checkout. Two right taps and held A bought three ore at 07:15 for one debit of three. Reload kept one metal lot. Taking it disabled ore, worn daggers and Acworth billets. Mira collected two prepaid lots during the 204-minute journey. At Wulfhamstead, cancelling returned to the map with 42 silver at 10:24. The scrolled 960 × 440 basket showed three due and 39 left. A worn dagger and one charcoal arrived together at 10:39. Reopening Nell and reloading the map confirmed one paid visit.

The first Chromium attempts timed out loading or waiting on the 3D workshop. A local diagnostic build skipped the workshop draw call to compare D02 and D03. The complete supplies script then passed on the standard WebGL development build with an extended Playwright navigation timeout. No rendering change or timeout override script ships with the game. The nine other edited browser scripts passed syntax checks. They and the full browser runner still need a run on this revision.

**D03 verified by script.** Physical Xbox and newcomer checks remain open. Ask a player to predict the total for three ore and the number of pieces in two hardwood lots. No known blocker. Start [D04](DEBUG_SESSIONS.md#d04--travel-all-the-way-home) in the [first weapon test](../first-weapon.browser.test.cjs). After buying in Brackenford, expect B to offer the journey home or a stay in town before the smith can return to Refine. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-22 · D04 · Travel all the way home

Started `by-the-sword/debug-d04` from published main `54357d9` after [D02](https://github.com/JonReacher/Musings/pull/50) and [D03](https://github.com/JonReacher/Musings/pull/51). In the [first weapon route](../first-weapon.browser.test.cjs), B after the Brackenford ore purchase failed to offer a journey. The old test went straight to Refine. Opening an away save also let the smith into the workshop.

- [Workshop entry](../workshop.ts) and the [atlas](../atlas/map.js) read the same [journey log](../atlas/roads.ts). Restore the current town, pending greeting or interrupted journey before the smith can act at River Gate. No change to the save format.
- The [map dialog](../regional-map.ts) handles Escape directly. A Chromium trace showed a non-cancelable close request after leaving Gifts on a paused road. B, Escape and Close now pause a moving wagon, preserve a deliberate pause or show the [return choice](../atlas/atlas.html) with the shortest route’s arrival time. Stay in town for another conversation or another destination. Take the road home to spend the remaining hours forging.
- Updated the [guide](../start-menu.ts), [player instructions](../README.md#the-twelve-kingdoms), [map controls](INPUT_ACTIONS.md#map-and-correspondence), design, save notes, playtest and browser routes that previously closed the map away from home. [Return trips](../career-fixture.cjs) use the same controls as a player.

The development build, all 33 simulation suites, workshop assets and gamepad units passed. In Chromium, the smith returned from Brackenford at 20:33, made both iron recipes and forged the day-eight dagger. The [supplies route](../supplies.browser.test.cjs) retained one paid basket on reload.

The [keyboard test](../input.browser.test.cjs) passed repeated keys, nested panels, a restored pause, the visit to Nell and the return to Acworth before marking. The initial Eorlstan run waited for day three. The round trip actually finishes at 06:30 on day two, so Rest reaches 07:00 that same morning. The [map test](../regional-map.browser.test.cjs) now waits for the recorded rest.

The same test passed Gifts, narrow layouts, B, Escape and Close, turning back from the prompt, blocked workshop shortcuts, both pauses and reloads, resume and Skip. Starting at 07:00, 408 travel minutes plus a 15-minute basket put one new ore in the shop at 14:03. A second version of the paid save left Wulfhamstead at 21:00. Arrival at 00:24 charged four silver once, expired one order, reduced renown and trust once and kept stamina. Replaying the log on reload changed none of those results. The keyboard and map runs used Chromium with GPU compositing disabled and a longer navigation timeout. All changed browser scripts passed syntax checks. The full browser runner remains open.

**D04 verified by script.** Try a physical Xbox controller and ask a new player to forecast the return time. No known blocker. Start [D05](DEBUG_SESSIONS.md#d05--choose-a-town-on-xbox) in the [simulated controller test](../gamepad.browser.test.cjs). View currently focuses Choose a destination and Left moves to Zoom in. Expect Acworth followed by a preview of Wulfhamstead. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-22 · D05 · Choose a town on Xbox

Started `by-the-sword/debug-d05` from `67076a0`, the D04 head of [PR #52](https://github.com/JonReacher/Musings/pull/52). On that build, View focused Choose a destination. One tap Left went to Zoom in. A smith looking for Nell had to use the list or cycle unrelated controls.

- [Controller dispatch](../controller.ts) gives the [atlas](../atlas/map.js) its own input. A [fresh direction](../gamepad.ts) selects a [town on the painting](../atlas/roads.ts). Regular menus and the book keep their usual repeat behavior. Bumpers reach controls including the current market. The [route panel](../atlas/atlas.html) lists stops, miles and arrival time. The [highlight](../atlas/atlas.css) follows the place through zoom and reopening panels.
- Compare a direct road to Nell with the longer route to Eorlstan through Dunstanmere and Ashwold Keep. Looking around is free. A starts the previewed trip. Right stick and triggers operate the camera. The [player notes](../README.md#the-twelve-kingdoms), [controls](INPUT_ACTIONS.md#map-and-correspondence) and [menu](../start-menu.ts) describe the bindings. No new save fields.
- Build, all 33 simulation suites, asset checks and [gamepad units](../gamepad.test.cjs) passed. The directional graph reaches every town from each of the twelve starts. Held directions still repeat in menus. The map sees one step per deflection even when the dominant axis changes.
- The 1280 × 720 [Chromium script](../gamepad.browser.test.cjs) now supports `node gamepad.browser.test.cjs --map` to run the map section alone. D-pad taps reached all twelve at 1×. Left-stick flicks reached the same twelve at 3.5×. Each town held focus and its center stayed visible. A test helper that tried to find Resume by repeatedly tapping Down now uses the road controls explicitly.
- Simulated Xbox input checked drift, a held direction, a diagonal, held A, panning, zooming, three highlighted roads to Eorlstan, Gifts, the book and the 68-mile trip to Nell. Restored a paused journey and a completed visit. At Wulfhamstead, highlighted Acworth, cancelled a supply draft and kept the home route selected. A started the return. Two visits and 408 travel minutes persisted. Holding Skip through arrival left the book closed.
- The [regional map regression](../regional-map.browser.test.cjs) also passed on this build. In a separate 1280 × 720 check, Load Game opened a named save with supplies already collected in Wulfhamstead and no existing autosave. The road preview and return prompt both gave 14:03. Back kept the same visit and travel log.

**D05 verified by script.** The [physical Xbox check](INPUT_ACTIONS.md#physical-controller-check) remains open. No physical pad was available. Check drift and legibility at playing distance and ask a new player to find Nell and get back. The full browser suite and the rest of the controller career were not rerun. No known software blocker.

Start [D06](DEBUG_SESSIONS.md#d06--nell-teaches-one-purchase) in [the first weapon test](../first-weapon.browser.test.cjs) with a fresh guided save. After the final nails and first rest, expect the master to explain the shortfall and direct the smith to Nell even with local stock. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-22 · D06 · Nell teaches one purchase

Started `by-the-sword/debug-d06` from published main `4bc0284` after [D04 #52](https://github.com/JonReacher/Musings/pull/52) and [D05 #53](https://github.com/JonReacher/Musings/pull/53). A fresh apprenticeship reached the second morning with three charcoal, no ore and four metal lots still for sale locally. The old master said “Buy iron ore at Trade for Tools.” The [simulation](../apprenticeship.test.ts) found no trip and [Chromium](../first-weapon.browser.test.cjs) reproduced the local instruction.

- The [master](../apprentice-ui.ts) and [Nell](../regional-map.ts) use the [same calculation](../supplies.ts) as foraging. Sell ten spare nails in [Inventory](../workshop.ts) if money is tight. Keeping four shoes leaves Edwin’s nine-silver order within reach. Buying locally saves the journey but uses a metal lot. Buying two ore from Nell for two silver leaves a spare after refining.
- The last [guided batch](../apprenticeship.ts) starts the lesson. The [basket](../supply-shop.ts) shows the missing kinds of supplies and a [live prompt](../supply-shop.css) beside the price. Only a confirmed [purchase](../market.ts) covering the shortfall records the arrival number. The [atlas](../atlas/map.js) restores the offer or the road home. Earlier graduates keep their previous guidance. The [portable save check](../save-file.test.ts) covers the optional field. Updated the [Guide](../start-menu.ts), [first shift](../README.md#first-shift), design, controls and save notes.

**Checks.** The development build, 33 simulation suites, workshop assets and gamepad units passed. Simulated one ore or two, existing ore, a mixed order, a short purse, stale payment and repeat input after a reload. The [regular supply test](../supplies.browser.test.cjs) passed local limits, staff pickups, scrolling, a mixed basket and one receipt per visit.

At 1280 × 720 the first weapon route now starts at New Game. Played Osric’s sale, all three scrap lessons, final nails and first rest. Departed at 07:00, reached Nell at 10:24, cancelled two ore, reopened the basket and reloaded with an unpaid draft. Right, Down and held A bought one ore for one silver at 10:39. Reload retained one receipt and the prompt to choose Acworth. The round trip took 408 minutes plus 15 at market. Home at 14:03, the two recipes left two wrought bars, one charcoal and 100 stamina at 15:03.

In a separate Chromium check an apprentice already holding one ore and two charcoal opened Other business, returned to the map and bought the single missing charcoal. A second day’s personal lot introduced Wulfric. The first basket and the second supplier visit kept distinct numbers.

Replayed the same morning and spent the purse on local fuel. The master pointed to a sale of ten nails. The four shoes stayed on the rack. Buying local ore then led directly to Refine. The [map regression](../gamepad.browser.test.cjs) with `--map` reached twelve towns at both zooms using simulated Xbox input, cancelled a regular basket and returned to Acworth.

The older apprentice bought in Brackenford, got home at 20:33 and finished a day-eight dagger. The first script attempts waited for a hidden journal after the last nails and for the second recipe after the journal reopened. The passing run used the visible master action and returned to Refine for the next recipe.

**D06 verified by script.** No known blocker. The full browser runner, physical Xbox input and newcomer feedback remain open. Ask a player how much ore to buy, how to keep the shoes for Edwin and when the wagon should arrive home.

Start [D07](DEBUG_SESSIONS.md#d07--make-the-first-dagger) in the [fresh route](../first-weapon.browser.test.cjs) at 15:03, before the alternate local purchase. Expect the mark and Forge instead of more tool work. Check the proposed one-time 22 XP, a missed lesson, a lost blade and Edwin’s offer without a calendar gate. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · D07 · Make the first dagger

Started `by-the-sword/debug-d07` at published main `105eda9` after [D06 #54](https://github.com/JonReacher/Musings/pull/54). Reproduced the stall in [Chromium](../first-weapon.browser.test.cjs). After the 14:03 return and both recipes, the master said “Buy iron ore at Trade for Tools.” The journal showed Smithing 7/10, Tools 1/3 days and Day 2/8. The [simulation](../apprenticeship.test.ts) measured 52 XP both before and after the last grind section.

**Change.** [Guided lessons](../apprenticeship.ts) award 22 XP once, saved with the final section. [Older saves](../smithy.ts) keep prior access and paid work. The [master](../apprentice-ui.ts), [journal](../workshop.ts), [Tools](../toolGoods.ts) and [Guide](../start-menu.ts) now lead to iron, a mark and a Tier I dagger. The [Forge](../atelier.ts) and [reservation](../workpiece.ts) check the paid visit and journey home before spending anything. [Nell](../supplies.ts) can teach checkout with spare fuel if the player already refined local ore. Keep enough emergency ore available to earn a silver with nails.

**Fresh route.** At 1280 × 720, started New Game and played through Osric’s sale, three scrap lessons, the last nails, one rest and one paid basket with Nell. Cancelled and reloaded around checkout. The wagon reached Acworth at 14:03. At 15:03 the journal showed Smithing 10 and directed the smith to the mark with two bars, one charcoal and 100 stamina. Traced the mark and chose four Tier I dagger parts. Hammer, quench and grind took 270 minutes and 40 stamina. The signed Common dagger was in Stock at 19:33 on day two with grind 100. The save survived reload. No edits to the fresh career.

**Choices and recovery.** The simulation blocked an unpaid visit, a paused return, a missing quench, missing fuel and 39 stamina without spending materials. Lost a blade, bought new stock and forged #2 without repeating a lesson or the trip. Compared one and two ore, selling shoes with saving them, a penniless smith with bars, local trade and an earlier graduate. Selling a dagger on day two left Edwin free to call on day four. Declining still allowed the mill knife on day twelve. Independent smiths kept their choice of buyers and optional lessons.

Forced low, middle and high quality rolls. The high roll exposed an intermittent test failure when the combined nail and shoe payments exceeded the local charcoal allowance. Set the last-coin case to one silver. All three runs then passed.

**Browser regressions.** Replayed the morning with an empty purse and sold ten nails to buy local ore. An earlier graduate bought in Brackenford, returned at 20:33 on day three and started a dagger at 21:33. The Forge quoted 11:03 the next day and the finished blade was on the rack on day four.

The [apprenticeship test](../apprenticeship.browser.test.cjs) retried a missed quench and reloaded mid-grind with simulated Xbox input. The lesson award survived reload. Edwin paid nine silver after one tool day. Both old sleep steps resumed. A lost blank spent the stock for #1. The smith paid for #2, set it aside and resumed across reload without a second charge. Selling #2 and finishing #3 brought Osric’s invitation on day twelve.

The longer browser run initially exhausted the existing test stock during the sword retry. Previously the test restored the first lost dagger’s materials by loading a pre-loss save. With that loss now permanent, budgeted five charcoal and fourteen bars in the older career fixture for three dagger attempts and two swords. The full script passed on rerun, including the last four bars and one charcoal before the sword retry, its handover and the alternate successful first sword.

**D07 verified by script.** The development build, all 33 simulation suites, workshop assets, gamepad units and both focused Chromium scripts passed. The release build in a separate directory matched the tested JS and CSS. The full browser runner, physical Xbox input and newcomer feedback remain open. Ask a player to find the mark and explain what a failed dagger costs. No known blocker.

Start [D08](DEBUG_SESSIONS.md#d08--explain-every-job) before accepting [Edwin’s job](../apprenticeship.browser.test.cjs). Check the instruction under his quote for four horseshoes, Forge → Tools, handover here, nine silver, no deadline and the stock count. Compare keeping the shoes with an earlier sale. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · D08 · Explain every job

Started `by-the-sword/debug-d08` at published main `5664997` after [D07 #55](https://github.com/JonReacher/Musings/pull/55). Reproduced the missing instructions before taking the stable work. The line beneath Edwin’s words read “9 silver · 4 / 4 in stock · No deadline”. The journal waited until after acceptance to mention the Forge and told the smith to make another batch even with four shoes on hand.

**At the gate.** [Osric and Edwin](../apprentice-ui.ts) keep their words. Osric accepts any grade and pays the actual batch price. The apprentice can keep the four shoes for Edwin, sell them to finance trade or decline. In [Chromium](../apprenticeship.browser.test.cjs), selling the shoes left 0 / 4 and a disabled handover after accepting and reloading. Restoring the original offer showed 4 / 4 and allowed delivery after another reload for nine silver. At 1280 × 720, the first screenshot showed gold text against parchment. Changed the count to dark ink and checked it again.

**Working to a date.** [The shared terms](../job-terms.ts) explain each stage minimum, any exact match, the route through Inventory, the fee left after the deposit and the optional finish. [Conversations and the journal](../workshop.ts) share those terms with [Commissions](../commission-board.ts). [Inspect](../main.ts) shows the actual handover calculation. [Visitors and Journal → Orders](../ledger.ts) use the last playable day for a village order. [Simulation](../patrons.test.ts) checked changing offer dates, frozen prices, late handovers and all four village quantities. [The board test](../commission-board.browser.test.cjs) deferred a visitor, compared the journal entry, inspected Tide Line’s grind minimum and delivered 100 nails for 35 silver.

**Review later.** Compared Mara and Iven through Overview and Commissions at 1280 × 720. Both conversations fit above the buttons. Advanced copies of accepted day-one saves past day three. Both showed the original deadline, no finish bonus and no trust gain. Mara kept her six-silver deposit in the calculation. The [accounts simulation](../accounts.test.ts) reconciled her 85-silver sword with 114 more on time in River mist or 109 late.

**Repeat work.** In the [customer book](../customer-book.ts), read the job just below the quote before comparisons, introductions and contest news. [Leof](../requests.browser.test.cjs) asked for a chestnut grip, a plain pommel and quench 90 on his next sword. Backed out on a simulated controller and reloaded before and after agreement. Delivered #4 for 138 silver once with no deadline. A different choice paid 128 for #2 from Aldith. [All 15 buyers](../replayability.browser.test.cjs) matched their saved world’s words, item, parts, score and fixed price after 135 sales. Reading the requests left the career unchanged.

**Other offers.** [Wren](../contacts.browser.test.cjs) grants one trust for a private demonstration. She paid 48 silver for the two loose daggers, including the ten-silver premium. Checked [Aldith’s separate 100-silver set](../sets.browser.test.cjs) with matching guards and a Common minimum on both pieces. At Wulfhamstead, Nell explained the unpaid gift and the three silver the smith would pay for a courier.

**D08 verified by script.** The development build, all 33 simulation suites, workshop assets, controller units and focused Chromium checks passed. [Accounts](../accounts.browser.test.cjs) showed Mara’s 30-silver fee less her six-silver deposit, 85 for the sword and five for the finish. The player collected 114 once after both save restores. Also checked a synthetic career with 100 buyers and 300 sales. Ran [the release build](../publish.sh) separately and compared the JavaScript and CSS with the tested bundles byte for byte. Prices, progression and saves are unchanged.

Physical Xbox testing, the full browser runner and newcomer feedback remain open. Ask a new player to describe what to make, where it goes, what they will collect and which jobs can wait. No known blocker.

Start [D09 · A Guide for a first playthrough](DEBUG_SESSIONS.md#d09--a-guide-for-a-first-playthrough) at Menu → Guide in 1280 × 720. Check [Reading a brief and Cutting contests](../start-menu.ts) against a grind of 55 with a required 60 and a contest with a 12-silver entry fee. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · D09 · A Guide for a first playthrough

Started `by-the-sword/debug-d09` at published main `0dd91a9` after [D08 #56](https://github.com/JonReacher/Musings/pull/56). At 1280 × 720 the old Guide gave 436 pixels to a 4,333-pixel page. The first screen showed contest advice before the apprenticeship. Reading a brief sat below the save transfer instructions and opened with three scores. The old build failed the new check for both starts on the first screen.

**Finding an answer.** Reworked the [Guide and controls](../start-menu.ts) from the first nail sale through later work, travel, staffing, accounts and saves. Kept the music and forge credits. The [topic row](../workshop-ui.css) stays in view. Click a heading, use Z/C or use LT/RT on a [controller](../controller.ts). Scrolling moves the topic marker, so the next shortcut continues from the current passage. The [player instructions](../README.md#a-guide-for-a-first-playthrough) and [input reference](INPUT_ACTIONS.md#xbox-controls) describe both routes.

**Reading an order.** Added [a Guide regression](../guide.browser.test.cjs) to the [browser runner](../test.cjs). At 1280 × 720, checked fully visible paragraphs, keyboard scrolling, a pointer jump, simulated Xbox stick and D-pad scrolling, both trigger limits and identical saved progress. Selected Tide Line in Commissions and opened Inventory → Inspect. The sword scored 80 for hammer, 80 for quench and 55 for grind. The last score was five below the required 60 and delivery was unavailable. The [simulation](../fit.test.ts) also checked the same sword against Lady Mara’s preferences.

**Following a sword.** In [world 22](../contests.test.ts), a 138-silver request used Leof’s whole budget. Selling the same sword from stock for 99 left him able to enter. In [Chromium](../contests.browser.test.cjs), the owner spent 12 silver and the smith kept the same balance. The journal reported the double cut at 10:00. Opening #2 in Collection showed Sæwyn’s account of Leof’s win and her new request. Travel and a named restore followed by sleep agreed. Delivering #3 earned 41 silver once. Too little money left no report.

**Checks.** The development build, all 33 simulations, workshop assets and controller units passed. The [first weapon playthrough](../first-weapon.browser.test.cjs) returned from Nell at 14:03, reached Smithing 10 at 15:03 and finished a signed dagger at 19:33. [Commissions](../commission-board.browser.test.cjs), [menus](../menus.browser.test.cjs) and [audio](../audio.browser.test.cjs) passed, including both sets of recording credits. From the title, clicked Start, Jobs and Contests at seven window sizes from 640 × 480 to 1366 × 768 with no horizontal overflow. Built [the release](../publish.sh) separately. Its JavaScript and CSS matched the tested bundles byte for byte. No changes to costs, progression or saves.

**D09 verified by script.** Physical Xbox, the full browser runner and newcomer feedback remain open. No player vocabulary observations yet. Ask a newcomer to find the order, explain the missed edge score, say who competes and pays, and locate the result. Listen for hesitation over “brief”, “stock value”, “grind” and “recovery”. These are prompts for observation.

Start [D10 · Nightfall and waking up](DEBUG_SESSIONS.md#d10--nightfall-and-waking-up) by comparing the same view at 07:00 and after the 19:33 dagger in both graphics modes. Trace the [shift clock](../shift.ts), [lights](../lighting.ts) and [cot](../ledger.ts). Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · D10 · Nightfall and waking up

Started `by-the-sword/debug-d10` at published main `329824f` after [D09 #57](https://github.com/JonReacher/Musings/pull/57). Captured the same gate view in Performance and High at 07:00 and 19:33. The old evening view was the morning scene with a brightness filter of 0.8 on everything, even the fire and station buttons. Rest showed a three-second illustration in the work dialog.

**The working day.** [Lighting](../lighting.ts) now uses the shift minute to colour the [sky and trees](../meadow.ts), [village](../village.ts), [lane](../terrain.ts) and [light entering the shed](../reconstruction.ts). The Performance bake keeps daylight separate from lamps and embers. The [workshop](../interior.ts) reuses the same meshes and materials. The clock can refresh an idle view without touching the journal or label colours. Compared 07:00, 13:00, 19:33 and 22:00 from the gate. Added a pool of light outside the doors after the first night captures.

**At the cot.** [Rest](../ledger.ts) now uses the [first-person view](../first.ts) and a [short camera sequence](../dawn.ts). The view lowers toward the cot, tilts and fades to black. The existing [rest action](../shift.ts) settles the night and saves once while the screen is black. The camera rises facing the anvil and fire before the journal returns. The normal sequence lasts about three seconds. Reduced motion uses a 360 ms fade sequence with no camera travel. Captured the descent, a fully black frame, the morning view and the returning ledger. Updated [the player instructions](../README.md#nightfall-and-waking-up), [Guide](../start-menu.ts), [working day](GAME_DESIGN.md#the-working-day) and [input notes](INPUT_ACTIONS.md).

**One midnight.** Added [Nightfall](../nightfall.browser.test.cjs) to the [browser runner](../test.cjs). Compared refining from 19:03, a 204-minute ride from 16:09 and a reload at 19:33. The same sky and fog returned in Performance and High. Reading the journal held the clock. Reloading during descent left the same day and purse. Repeated clicks, Enter, Escape, simulated A and losing and regaining focus allowed one recovery at 07:00. Checked the camera, walking and another reload. Leaving Wulfhamstead at 21:00 instead brought the smith home at 00:24 with 46 stamina. Both routes paid four silver once and missed one village order. Sleeping after that trip restored 120 stamina on the same morning without another payroll. No change to costs, the save format or progression.

**Regression checks.** The development build and separate clean [release build](../publish.sh) matched byte for byte for JavaScript and CSS. All 33 simulations, assets and controller units passed. [Scenery](../scenery.browser.test.cjs) measured a mean RGB step of 1.02 at each sky wrap and zero road change on return. Gate draws stayed at 117 calls and 216,679 triangles in Performance and 126 calls and 254,663 triangles in High. [Graphics](../graphics.test.cjs) and [Guide](../guide.browser.test.cjs) passed. The [map check](../regional-map.browser.test.cjs) initially opened the trip home when B followed an unregistered Y. Waited for a neutral controller sample after reload and checked that the book opened before pressing B. The rerun passed. [First weapon](../first-weapon.browser.test.cjs) finished the signed dagger at 19:33. [Apprenticeship](../apprenticeship.browser.test.cjs) checked the 11:30 rest, both earlier sleep steps, save controls, a spoiled blade and a paid retry.

**Frame times.** Ran `RUNS=2 node performance.cjs` before and after with the ten-weapon fixture and scripted inputs. Debian 13 cloud host, AMD EPYC 9V74, four CPU quota, 16 GiB memory limit, Chromium 156, SwiftShader, Performance, 1280 × 720, DPR 1, 683 × 351 buffer. Each cell gives the 95th percentile in milliseconds and the count of frames over 50 ms.

| Build | Walk | Return | Hammer | Heat | Grind |
| --- | --- | --- | --- | --- | --- |
| D09 cold | 165.9 / 109 | 119 / 22 | 22.2 / 0 | 26.8 / 2 | 26.3 / 0 |
| D10 cold | 145 / 134 | 89.9 / 23 | 24.2 / 2 | 30 / 2 | 30.4 / 1 |
| D09 warm | 140.3 / 132 | 101.7 / 21 | 24.2 / 1 | 27.1 / 1 | 24.8 / 1 |
| D10 warm | 135.5 / 136 | 103.5 / 22 | 24.3 / 1 | 31.7 / 3 | 28.1 / 1 |

Both builds scored 100 in all three stages with 40 stamina at 11:30 and zero covered draws. Walking exceeded the 33.3 ms target on both software runs. Cold entry took 3.99 and 4.60 seconds respectively. Also inspected Balanced at 19:33 and 22:00. Repeat the [laptop check](CAMPAIGN_ROADMAP.md#performance-check) on integrated graphics before drawing conclusions about frame rates.

**D10 verified by script.** Physical Xbox input, laptop performance, newcomer feedback and the full browser runner remain open. Ask a player to find the workshop after dark, try both motion settings and predict stamina after a night on the road. The comparison covered the same shift after different actions and a reload. Broader buyer and late-career comparisons remain with the sandbox sessions.

Start [D11 · Confirm JSON downloads](DEBUG_SESSIONS.md#d11--confirm-json-downloads) by downloading the autosave and a named slot from [Load Game](../title-screen.ts), then the current career at [Rest](../ledger.ts). Check the status beside each button, reimport the files and try a failure and retry. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · D11 · Confirm JSON downloads

Started `by-the-sword/debug-d11` at published main `734214f` after [D10 #58](https://github.com/JonReacher/Musings/pull/58). Reproduced all four missing messages. [Load Game](../title-screen.ts) requested the day-two autosave and a day-one named slot. [Rest](../ledger.ts) requested the current workshop and the same slot. Each file arrived without any visible or announced filename.

**Download feedback.** Each button now has a live status below it. The [download handler](../save-file.ts) reports the suggested filename from the link and directs the player to browser downloads. A failed request changes the focused button to Retry download. The next attempt uses the same source. The link and temporary URL are cleaned up even if the click fails. The save format, storage keys and import confirmation are unchanged.

**Two profiles.** The [transfer test](../save-file.browser.test.cjs) matched all four filenames to Chromium downloads at 1280 × 720. The slot named `Mill & <oak>` kept its original name and date inside `by-the-sword-Mill-oak-day-1.json`. Simulated Xbox A requested the autosave. Forced a failed click on the named slot and at Rest, then retried with Enter. Cancellation and malformed input kept the local slot and autosave. At 800 × 520 a separate check used eight slots, a 48-letter name and a failed object URL. The filename wrapped in the scrolled list, the button kept focus and the browser released the URL after retry.

**Recovery.** Imported the day-one slot with browser writes blocked. The day-two autosave stayed intact. The session-only warning remained visible at Rest during both the failed request and the retry. Once writes worked again, importing that download restored day one and kept the local named copy. A separate check used an unreadable slot library and a failed snapshot. The library warning remained and Chromium’s accessibility tree exposed the retry result and filename as a status.

**Workshop labels.** At 19:33 the gate view showed Refine, Smelt and Straw Knight on entry. It now opens with all three hidden. H, D-pad Up and [Settings](../start-menu.ts) change the [floating labels](../first.ts) for this visit. The mouse hint and aiming dot keep their own visibility rules. [Workshop](../workshop.browser.test.cjs) reached the relocated Forge manually, through its label and through the journal. [Input](../input.browser.test.cjs) checked a held H, Settings and reload. [Title](../title.browser.test.cjs) checked enabling labels before loading. Updated the [Guide](../guide.browser.test.cjs), [controls](INPUT_ACTIONS.md#walking-and-the-yard), [player instructions](../README.md#first-person-controls) and scenery capture scripts.

**Checks.** The development build, 33 simulations, workshop assets, gamepad units and ten focused Chromium suites passed. [Apprenticeship](../apprenticeship.browser.test.cjs) checked the master’s directions with labels off, the first sale, both earlier sleep steps and the first sword. [Nightfall](../nightfall.browser.test.cjs) checked waking with labels hidden in Performance and High. Also checked the [menus](../menus.browser.test.cjs), Guide, [mouse capture](../smith-save.test.cjs) and [audio settings and credits](../audio.browser.test.cjs). Built a separate [release](../publish.sh) and matched the JavaScript and CSS byte for byte. Generated release files stay with the workflow on main.

**D11 verified by script.** The comparison covered changing the view and reloading the same career. No change to buyers, prices, progression or travel. Physical transfer, screen reader announcements, physical Xbox input, target laptop performance and newcomer feedback remain open.

Start [D12 · Replay the first eight days](DEBUG_SESSIONS.md#d12--replay-the-first-eight-days) with the build, simulations and [full browser runner](../test.cjs) against `dist/`. Start a fresh apprenticeship and record the first forge, sleep, purchase, trip home and dagger through day eight. Repeat with Xbox and compare an independent local smith. Sandbox 29 stays verified and Session 30 stays next.

## 2026-12-23 · 30 · Specialists and patterns

Started `by-the-sword/session-30` at `d37d7ae`, the published release of [D11 #59](https://github.com/JonReacher/Musings/pull/59). The owner reported D01–D12 complete. At the start, GitHub and the remote main branch showed D11 as the latest debug merge. The checkout still listed D12 as open.

**Teach a worker.** [Staff](../specialist-book.ts) takes one paid piece from the active or held work. On Mara’s sword #1, Mira used 32 stamina and 95 minutes on an uneven draw. The player could resume at the Forge. Retrying with Mira kept the same four wrought bars, charcoal, order and ID. She earned 20 hammer XP. The player quenched and ground the piece and delivered it once. Aldwin’s prepaid two hardwood arrived once. A separate save cancelled a waiting lesson, then switched the bench to personal dagger work while Mira trained. Her rating survived dismissal and rehiring.

**Save a drawing.** [Inventory](../workshop.ts) takes a free, hand-forged original after the team qualifies. [Copies](../specialists.ts) use new iron, fuel, labor and serials. A Tier I sword took 270 minutes with one or two patterns. In the same workshop a queued curved dagger using a Blackfen billet finished at minute 540. Both originals stayed in their named set. The [simulation](../specialists.test.ts) restored between passes, cancelled through a worker who had finished the first pass, recovered the exact charcoal grade, billet and stamina once, and compared split and continuous production. [Accounts](../accounts.ts) counted seven silver of inputs per copy. At midnight one silver left eleven in arrears for three workers. The booked order finished and further work waited for pay.

**Choice and replay.** In seed 22 the original plain sword appraised at 170 silver. Its first staff copy appraised at 85 with different finished measurements. Experienced staff made a Fine sword worth 119 while the smith made a new Masterwork. Staff wages continued at four silver each per night. Teaching frees time for another commission but risks a lower grade. Keep a demanding buyer’s blade personal. A second run used one worker for all stages after the original left stock. No sale money followed automatically. New seeds, the balance of long production runs and player preferences remain open.

**Checks.** The build, all 34 simulations, workshop assets and controller units passed. A separate clean release produced the same JavaScript and CSS as the served build. The [browser test](../specialists.browser.test.cjs) at 1280 × 720 covered simulated Xbox confirmation, both saves during a lesson and a two-copy order, a double cancellation, the remaining billet, payroll and a single copy. [Portable files](../save-file.ts) preserved these jobs and rejected missing stages, broken ratings, inconsistent crews and damaged drawings. Chromium also passed the [roster](../assistants.browser.test.cjs), [trade trips](../trade-trips.browser.test.cjs), [commission board](../commission-board.browser.test.cjs), title, save transfer, independent opening, customers, referrals and repeat requests. Physical Xbox input, laptop performance and newcomer feedback remain open.

**30 verified by script.** Ask a player when they would risk teaching a stage, which design they would repeat and why they would return to the Forge. No known blocker for [31 · Cargo and favors](SESSION_HANDOFF.md). Start with a failing [trip test](../trade-trips.test.ts) for one numbered commission and an assistant arriving on either side of the deadline. Restore before handover, check the deposit once and keep the cargo reserved through return.

## 2026-12-23 · 31 · Cargo and favors

Started `by-the-sword/session-31` from published main `7959ac9` after [Session 30 #60](https://github.com/JonReacher/Musings/pull/60). The starting checkout was one release behind. Verified the merge, publication and 34 baseline simulations before changing the trip rules. The earlier broad browser run had no result in the release workflow.

**A deadline on the road.** The initial [trip test](../trade-trips.test.ts) could not book Mira for Mara’s numbered sword. [Trade trip](../trip-dialog.ts) now shows the piece, finish, deadline, two loads, wage, visit and return. [The calendar](../shift.ts) stops at the buyer even during a long sleep. Saved a minute before the handover on each side of midnight. Mara paid 6 up front and sent back 114 at 23:59 or 109 at midnight. The second sword missed the finish bonus and trust. Both workers’ wages fell due before the balance arrived. One uninterrupted night agreed with split time for Iven’s patrol, a gift, wages, a missed village order and a midnight handover.

**Custody.** [Cargo](../cargo.ts) uses the same checks as [personal delivery](../career.ts) and [set sales](../set-trade.ts). A knife with grind 50 missed Nell’s 55. It returned with the ore and kept its letter. The gift received a separate reply. Aldith’s pair and one more weapon fit on a horse. A fourth outgoing weapon or two scrap daggers alongside a possible refusal needed a wagon. A successful pair earned one hundred silver, one standing and a single deal for both items. The refused pair kept both members and its name. [Portable checks](../cargo-save.ts) caught missing members, duplicate claims, missing transport, altered receipts and an inconsistent wool shipment.

**Same start, different choices.** In seed 22 two smiths began the morning with the same knife for Nell. The solo smith delivered personally and returned from buying ore in Wulfhamstead at 14:03 with 218 silver. The employer spent 100 on two hires and a horse. Mira delivered the knife and Aldwin picked up ore locally. At 14:03 the employer had the same ore, 118 silver and a fresh hand-forged sword. Both workers were still owed four silver each at midnight.

**Risk and recovery.** In [three careers](../cargo.test.ts) the safe trip left one more ore and 23 of 24 silver. [Financing Nell](../venture.ts) returned 36 in seed 22. In seed 1 a day’s delay left four in arrears and 32 after paying them. Seed 3 lost the stake. The smith foraged, refined and sold a dagger for 19 from an empty shop. The first success allowed one Wulfhamstead billet even with no bars. A new dagger kept the source. Five more weeks, another rider and restoring the spent favor earned no second billet. [Accounts](../accounts.ts) included the stake at cost and exchanged the delivered work for its actual proceeds at handover.

**Checks.** The build, all 35 simulation suites, assets and gamepad units passed. A clean release from the staged sources matched the served JavaScript and CSS byte for byte. [Chromium at 1280 × 720](../cargo.browser.test.cjs) covered a simulated Xbox dispatch, the commission board, an automatic reload and named restore with cargo on the road, both loads of the pair, payroll and claiming the billet once. The first run found low contrast on the Trade page and read the journal before the walk finished. Darkened the note and made the test wait for arrival. The complete cargo test passed on the final build. The original trade trip, assistants, delegation, map and gifts, commission board, shift restore, sets and Guide checks passed too.

**31 verified by script.** All 40 scripts in [the browser runner](../test.cjs) passed across grouped runs. Physical controller feel, laptop performance and player feedback remain open. Ask when a player would risk Nell’s trip before payday, use the favor or choose a guild trial over a courier.

**Next · [32 · Allegiance and influence](SESSION_HANDOFF.md).** Start with the same buyer, signed work and seed. Vary who witnessed the sale and check which contact can act on it after reload. Keep personal trust, affiliation and regional standing separate. No known blocker.

## 2026-12-23 · 32 · Allegiance and influence

Started `by-the-sword/session-32` from published main `28e6bd0` after [Session 31 #61](https://github.com/JonReacher/Musings/pull/61). The initial checkout was two sessions behind. Verified both merges and publication commits before branching. Kept the debug sequence and generated files separate.

**Who heard about the sale.** In seed 22 Edwin paid 25 for the same signed dagger #1. With no guest the purchase generated no report. Osric told Lady Mara. Matthias told Wren. [Sponsoring the showing](../influence.ts) for 12 silver reached both. The [book and journal](../influence-ui.ts) show the witnesses and link back to the numbered sale. At Nell’s handover Aldith could reach Wren with grind 90 in seed 22. A score of 89 fell short. In seed 23 Aldith lacked that tie.

**Choice at the bench.** In [Customers](../customer-book.ts) compare 133 or 148 for Mara’s sword with 41 or 56 for Wren’s dagger. The higher fee buys first call and requires the smith’s own work at 90 in the patron’s stage. Refusing both left the mill open. Promising Mara first call and selling #2 to Wren privately kept Household trust. Inviting Osric broke that trust. Mara still paid 148. A regular request for #4 repaired the relationship and a showing of #5 brought a new offer. In reverse, Matthias reported the household’s purchase to Wren. Wren’s price of 56 stood.

**Replay.** The [simulation](../influence.test.ts) compared one day with a split day and a portable restore, checked release and refusal, a stale guest list, insufficient funds, staff copies and duplicate submissions. After all 15 customers had bought nine times, Edwin’s next order still led to both choices. A Masterwork sword valued at 170 exceeded Mara’s allowance. A Fine sword with a sound quench qualified. The [handover](../customer-trade.ts) and [portable import](../save-file.ts) keep the original receipts, one owner and one payment per sale.

**Checks.** The build, 36 simulation suites, workshop assets and gamepad units passed. A clean release from the staged sources matched the served JavaScript and CSS byte for byte. [Chromium at 1280 × 720](../influence.browser.test.cjs) exercised cancellation, one sponsorship charge, simulated Xbox confirmation, both save paths, the private and witnessed handovers, warning, journal, original evidence, protected payment and a hand-forged repair. The first named restore timed out looking for the cot while the journal was already there. The test now returns to Overview before navigating.

**32 verified by script.** All 13 focused Chromium scripts passed across the session. In addition to the new check, they covered title, portable saves, independent start, customers, referrals, requests, ownership, regional markets, contests, replayability, accounts and the Guide. The first grouped run stopped ownership and regional markets at a 260-second limit. Both passed in full without that limit. The rest of the browser runner was outside this focused pass. Physical Xbox feel, laptop performance and player feedback remain open. Ask which witness a player would choose, what the 12 silver buys and whether first call is worth the fee.

**Next · [33 · Seasons and kingdoms](SESSION_HANDOFF.md).** Start with a failing simulation of one accepted order with and without a material embargo. Keep the promised terms and verify another route to the bench. No known blocker.

## 2026-12-23 · 33 · Seasons and kingdoms

Started `by-the-sword/session-33` at published main `81e2c53` after [Session 32 #62](https://github.com/JonReacher/Musings/pull/62). Checked the remote and the clean checkout. The baseline build and all 36 earlier simulations passed. The first new assertion failed because Acworth still offered Blackfen iron on day 22.

**An accepted order.** Agnes offered 202 silver for a personal Blackfen sword with recovery at most 372 ms. [The simulation](../seasons.test.ts) filled it in spring, with a stored billet in summer, with a billet bought in Bastards Haven, and after local deliveries resumed on day 43. Every branch consumed the same iron and paid once. In [the Haven basket](../market.ts) the same weekly right costs 14 silver instead of 6. Tested a second visit, insufficient funds, stale quotes, a new week and a mixed purchase. [Trade](../workshop.ts), [Accounts](../account-book.ts), [Customers](../customer-book.ts) and [the Forge](../atelier.ts) explain the restriction and alternatives. A last spring collection now warns that local deliveries stop on day 22.

**What to make next.** In seed 22 Thornburh went to war with Acworth. The town kept two weekly metal lots for the levy. At [Regional markets](../market-book.ts) an 85-silver straight sword drew 99 locally and 92 after freight. A curved blade drew 103 locally. One sale cut the next bid by three. In seed 23 the levy wanted polearms in Wulfhamstead. Mira brought home two prepaid billets, one wage fell due and only one new metal lot remained for the week. A separate midnight comparison kept the gift reply, payroll, prepaid cargo and outstanding agreement identical across a portable restore.

**The calendar and atlas.** The [clock](../shift.ts) advanced the 241-mile journey in 723 minutes or 239 + 1 + 483 with a restore either side of midnight. Work and sleep produced the same [conflict](../seasons.ts). On day 43 Thorncastel sent an extra metal lot each week under its own flag. On day 64 the two territories flew Acworth’s flag. [The atlas](../atlas/map.js) retained every road, the paused trip, Bastards Haven and the original towns. Lady Mara’s witnessed pledge survived the union and paid 148 silver. Compared 32 seeds over 12 years each. No union could give territory to Bastards Reach or take it away. Prior careers gained no invented history. Guided supplies stayed unchanged.

**Checks.** The build, 37 simulation suites, workshop assets and gamepad units passed. A clean release from the staged sources matched the served JavaScript and CSS byte for byte. [Chromium at 1280 × 720](../seasons.browser.test.cjs) covered paused travel, cancellation, simulated Xbox checkout, automatic and named restores, forging and handover, alliance, union and another reload. The first runs tried to reach the cot with the journal closed and looked for allies on the Journeys tab. The test now opens Overview and selects Kingdoms. Moved two flags clear of the wagon and the map frame after checking the captures. A later run tried to skip the winter trip after the 950 ms reduced-motion animation had finished. The check now waits for arrival on that leg and exercises Skip on the restored, paused journey.

All 11 focused Chromium scripts passed across the session. The other ten covered the regional map, the controller tour at two zoom levels, supplies, regional markets, accounts, trade trips, cargo, influence, portable saves and the Guide. The full integration runner remains for Session 36.

**33 verified by script.** Physical Xbox feel, performance on the target laptop and player feedback remain open. Ask a player when they would store iron, go to the Haven or take another job, and which blade they would make for the levy.

**Next · [34 · Return](SESSION_HANDOFF.md).** Start with a failing comparison of declining or buying back a reported sword from its current owner. Preserve the physical ID, earned name and earlier payments. No known blocker.

## 2026-12-23 · 34 · Return

Started `by-the-sword/session-34` from published main `9b4f542` after [Session 33 #63](https://github.com/JonReacher/Musings/pull/63). The workspace had Session 32. Fetched main and confirmed the merge and publication before changing anything. The baseline build and 37 simulations passed with the workspace npm cache. The first new test reached Sæwyn’s report and stopped at the missing return offer.

**Which sword would you keep?** In [Collection](../return-ui.ts) in seed 22, Leof paid 99 silver for #2, won the double cut and offered it back for 111. Paying cash left 13. Taking credit left 68 with 61 owed. Declining left 124 and a chance to arrange Iven’s purchase. Iven paid Leof 105 and asked the smith for a matching sword. Returning the original for 59 now and 64 later preserved the separate order and Sæwyn’s account of Leof’s win.

**One original.** [Custody](../sword-history.ts) and [returns](../returns.ts) follow the current seller. The recipient of Lady Mara’s gift could sell it back. Agnes bought Blue Heron from Lady Enid and lost the far cut. The smith paid Agnes 281 silver. Blue Heron kept its number, original mark, rank 35, design, measurements and letter. A new companion took a new number. The [simulation](../return.test.ts) rejected stale offers, ambiguous stock, missing evidence and items in transit. [Accounts](../accounts.ts) reconciled one payment at a time. Iven’s balance survived the winter union, advancing 61 days at once or 19 then 42 with a portable restore. The roads, flags, accepted work and demand agreed. Two balances to Aldith stayed separate through a partial payroll.

**A new companion.** In seeds 22 and 23 Aldith paid 100 for two daggers. Each half cost 19 to recover. Matched one half with a freshly forged dagger, then reserved the two originals together in reverse order. [Matched sets](../set-book.ts) allowed display and dismantling without another premium. A new commission stayed open and no courier could take the heirlooms. Rejected altered balances, dates, identities, duplicates and histories on [import](../save-file.ts).

**Checks.** Build, all 38 simulation suites, workshop assets and gamepad units passed. A release built from a clean copy of the staged sources matched the served JavaScript and CSS byte for byte. [Chromium at 1280 × 720](../return.browser.test.cjs) covered decline, simulated Xbox cancellation and confirmation, automatic and named restores, repayment, the named sword and recombination. The first pair check tried to click a hidden shortcut. It now uses the visible Inventory tab. After checking the controller capture, adjusted scrolling to keep both prices visible together.

All 11 focused Chromium scripts passed across the session. The other ten covered ownership, contests, accounts, sets, Collection, the Guide, trade trips, assistants, cargo and portable saves. With 55 silver, the smith could afford neither of Leof’s options. With storage full, the session kept the returned sword and the previous save stayed intact. Checked both dagger images after reload. The full integration runner remains for Session 36.

**34 verified by script.** Physical Xbox feel, laptop performance and player feedback remain open. Ask a player which sword they would spend a week’s earnings to recover, when they would borrow and what they would forge to go with it.

**Next · [35 · Succession](SESSION_HANDOFF.md).** Start with Blue Heron bought back on credit. Test cancelling the transfer and recovering the original career before handing a tool, the blade and the named balance to an heir. No known blocker.

## 2026-12-23 · 35 · Succession

Started `by-the-sword/session-35` at published main `983df19` after [Session 34 #64](https://github.com/JonReacher/Musings/pull/64). The workspace had Session 32. Fetched main and confirmed the merge, publication and handoff. The baseline build and 38 simulations passed with the workspace npm cache. The first comparison started with Blue Heron bought back on credit and failed at the missing handover.

**Stay or hand over the forge.** The [Accounts preview](../succession-ui.ts) shows the sword, first mark, master’s hammer, cash, creditors, orders, worker queues, transport and payroll. Eadric is a former apprentice. The hammer comes with the existing 45-silver improvement at Trade. Staying or cancelling leaves the old career alone. On confirmation [the save routine](../succession-save.ts) validates the old game, saves it under a unique name and reads it back before changing custody. The [new record](../succession.ts) and [numbered history](../returns.ts) preserve Lady Enid’s letter, the sale to Agnes and the return. The handover uses deal-4 and no silver. The [title](../title-screen.ts) and [cot](../ledger.ts) distinguish the two careers.

**Who writes to the heir?** In seed 22, paying Agnes 281 silver at once, settling the 146 after a first payment of 141, and leaving the balance to Eadric gave three different letters. A later payment did not rewrite the first letter, even at the same minute. The smith kept Blue Heron #1 at rank 35. Eadric made a Fine sword #2 with the Lozenge mark and hammer 90. Its value of 196 fitted Agnes’s 206-silver matching order. She paid once on deal-5. The original would have exceeded her budget. Leof wrote about his 61 silver after the double cut. In a workshop with two recovered swords, changing the chosen sword changed the sender and kept both debts.

**Six interrupted jobs.** At [23:50](../succession-fixture.ts) Mira had Lady Mara’s #2, a horse, a wagon and three charcoal on order. Aldwin, Hild and Godric shared two copies of Blue Heron. Edith had prepaid ore and Leofric had two batches of charcoal. A 630-minute advance agreed with split time and a portable restore after delivery. Midnight cost 24 silver. Mira brought home 148 once. Both copies kept Delta · A. A paid dagger finished with Gate · G. New personal work took the heir’s mark. A second run with only ten silver left 14 in arrears alongside 146 owed to Agnes.

The first split comparison used separate random rolls for the two charcoal grades. The [simulation](../succession.test.ts) now fixes those rolls during the comparison. Tier II copies take 315 minutes each. Checked the second completion after allowing both turns on the bench. Tested stale terms, malformed imports, slot name collisions, failed writes, failed readback and retry without duplicating a recovery.

**Browser checks.** At 1280 × 720 the [succession playthrough](../succession.browser.test.cjs) checked cancellation and confirmation with simulated Xbox input, keyboard mark selection, the bench purchase, both restores, the old career from the title screen, a full library, Collection and accepting Agnes’s matching request. The first captures showed pale text and wrapped worker names. Adjusted the table, put the recovery instructions beside the sword and returned focus to Review succession after choosing to stay. All six rows and both actions fit together.

**Checks.** The build, all 39 simulation suites, workshop assets and gamepad units passed. A release from a clean copy of the staged sources matched the tested JavaScript and CSS byte for byte. [The handover](../succession.browser.test.cjs) and 15 other focused Chromium scripts passed across this session. The others covered assistants, trade trips, cargo, specialists, accounts, returns, ownership, portable files, the Guide, title, menus, workshop, requests, audio and Collection. The full integration runner remains for Session 36.

**35 verified by script.** Physical Xbox feel, performance on the target laptop and player feedback remain open. Ask which sword a player would hand down, what the heir owes and where to recover the old career.

**Next · [36 · Integration](SESSION_HANDOFF.md).** Confirm publication, run the build and simulations, serve `dist/` on port 3000 and run `node test.cjs` for the [release checks](CAMPAIGN_ROADMAP.md#release-checks). Compare fresh, prosperous and inherited careers. No known blocker.

## 2026-12-23 · 36 · Integration

Started `by-the-sword/session-36` at published main `73e1738` after [Session 35 #65](https://github.com/JonReacher/Musings/pull/65). The workspace still had Session 34. Fetched main and confirmed the merge and publication. The baseline build, 39 simulations, assets and controller units passed.

**A gift can bring a visitor.** With Smithing 30, zero renown and a sword sent to Lady Mara at 22:30 on day 21, the smith woke with two renown. Edwin came only if the player had stopped and saved at 23:30. The [calendar](../shift.ts) had already chosen the visitor by the time the save granted standing. It now resolves gift replies at arrival. [Sleeping straight through](../integration.test.ts) and restoring at arrival both brought Edwin on day 22 for a 23:30 or midnight arrival. At 00:01 he came on day 23. [A lost patrol](../patrol.test.ts) took one point when the courier arrived first and zero when the loss came first. [Older unanswered gifts](../gifts.test.ts) still settle once. No change to the save format.

**What pays for another sword?**

| Career | Choice and consequence |
| --- | --- |
| [Independent start](../freedom.test.ts) | Horseshoes funded the first sword. Kept the same seed 22 smith at River Gate through day 183. Refused every available patron each week, bought two ore and five charcoal, refined four bars and forged the local market’s preferred blade. Another 24 swords netted 3,054 silver after materials, with a portable restore after every sale. No hire, journey or succession. |
| [Guided start](../apprenticeship.test.ts) | The longer simulation first attempted a sword on day 17, delivered on day 18 and reached First Light on day 21. These are scripted milestones. Measure the two times separately with a player. |
| [Trade from the same shop](../cargo.test.ts) | Hand over Nell’s dagger and fetch ore personally, send Mira for both, or let Aldwin collect ore while Mira rides. At 14:03 all three had the ore and one paid dagger. Both employers had made a personal sword. After hiring, transport and the first payroll the three purses held 218, 144 and 110 silver. With no money or stock after the seed 3 loss, a foraged dagger sold for 19. |
| [Prosperous shop](../accounts.test.ts) | After 135 sales, Agnes could pay 184 for the Masterwork and still compete. Spending 240 on rights and 6 on a billet brought a 202-silver offer that left no entry money. In the [same world](../contests.test.ts), selling to Leof for 99 instead of taking his 138 allowed him to enter. Sæwyn saw the win and asked for a 41-silver dagger. |
| [Other worlds](../replayability.test.ts) | Eight seeds after refusing Mara produced five different distant contacts through Nell. Both first-part variants and both markets won a comparison. In 960 repeat requests, 103 repeated a buyer, requirement and price. No round left the shop without another offer. Of 299 sword requests, 94 had a Masterwork option. |

**The last night of spring.** The [stocked workshop](../integration-fixture.ts) started with Blue Heron back on credit. At departure all six horses and both wagons were out. Acworth and Wulfhamstead had no metal left. Compared the original smith’s named recovery with Eadric’s autosave, one sleep with split time and portable restores before and after handover. Missed Osric’s order once. Paid 24 in wages. Iven paid 217 and gave two trust at 23:59, or 212 and no trust at midnight. Mara’s later deadline held. She paid 199 after the six-silver deposit. Aldith paid 100 for #2 and #3 together. Two loose daggers earned 38 each. At seven both careers had 676 or 671 silver, seven more ore, all equipment free and the same 146 owed to Agnes. The new week offered two metal lots at home and three at Wulfhamstead. The patrol opened Second Watch. Accepted and refused all ten letters on separate restores.

**Save growth.** At 0, 15, 45 and 135 sales, the seed 22 simulation used 9,239, 33,995, 68,266 and 172,009 UTF-8 bytes. Advancing one day took 1.22 ms at p95 with a contest and 0.03 ms on quiet days in a clean Cloud run. The synthetic 100-buyer sample used 392,633 bytes at 300 sales with all 100 still offering work. These timings exclude browser drawing and storage. The playable network still has 15 buyers.

**Browser and release checks.** Ran `node test.cjs` on the local development build in Chromium 156. All 44 scripts passed across the run and reruns. The first 33 passed together. The new [six-rider check](../cargo.browser.test.cjs) initially compared an in-memory item with its saved form, where JSON drops an undefined source. Compared the full saved shift between the autosave and the named slot instead. Repeated cargo and ran the remaining ten scripts. The [contacts check](../contacts.browser.test.cjs) pressed B before controller discovery could see a neutral sample on a restored visit. Waited for that sample, then reran the complete script successfully. Wulfric accepted the purchase once. The [integrated pass](../integrated.browser.test.cjs) covered four invitation histories, missing art, interrupted travel and a lost first sword with paid resupply and retry on both keyboard and mouse and simulated Xbox. At 1280 × 720, changing buyer took 20.2 ms at p95 for 15 profiles and 35.7 ms for the 100-profile load test.

The seven additional checks passed for the regional map and gifts, delegation, named saves, High graphics, hammer, heat and grinding. The first High run hit the 30-second navigation timeout alongside other WebGL runs. It passed unchanged at lower load. Repeated the regional map on the corrected calendar. A clean copy of the staged sources passed the build, all 40 simulations, workshop assets and gamepad units. The release script produced the same JavaScript and CSS as the tested build. The workflow owns the published files.

**36 verified by script. The numbered sandbox sequence is complete.** River Gate is the only playable workshop. Staying and handing over were both tested. No other room was available to enter or refuse. Physical Xbox input, real-device performance, sound, cross-machine file transfer and independent player feedback remain open. No controller was attached.

**Next · [Hands-on playtest](SESSION_HANDOFF.md).** Start a fresh independent career on the target laptop at 1280 × 720. Record the first sword attempt separately from delivery. Repeat the [controller checks](INPUT_ACTIONS.md#physical-controller-check) and [timing comparison](SKILL_AND_TIMING_BASELINE.md#hardware-playtest). Ask why a buyer returned, which material the player chose, what they would change in a new career and when they wanted to go back to the forge. Compare the prosperous shop and the heir’s obligations before expanding content.

## 2026-12-23 · Character roster

Started at `453b41f` on `work` after Session 36. Added [the categorized list](CHARACTERS.md) and [100 buyer profiles](CHARACTERS.json). Updated the design, decisions and handoff. Only the original 15 currently use the repeat customer system. All 45 existing needs, three fixed contacts per existing buyer, stages, purses, IDs, home districts and factions came from the source definitions. Kept demo-only people separate from career actors. No runtime or generated assets changed.

Checked unique IDs and names, 12 atlas towns, 300 requests with three different weapon and fitting combinations per buyer, valid part IDs and affordability of Common Tier I work even at 80% of the purse. For seeds 0 through 511, two local ties, one work or story tie and one seeded distant choice reached 100 profiles from each of Osric, Nell and Cenric without using outgoing ties from Wren or the patrolman. This tests graph structure. It does not simulate trust, funds, availability or a player’s decisions.

For implementation, start with the first repeat on a three-slot weapon in [customer trade](../customer-trade.ts). Check a matching binding on a mace and a matching banner on a polearm before expanding the network. Save upgrades, playable balance, performance, physical controls and the Session 36 player checks remain open. No game tests ran for this design change.

## 2026-12-23 · Fifty more customers

Started at `e5f9ae5` on `work`. Added 20 knights, 10 professional fighters and 20 outlaws to [the roster](CHARACTERS.md) and [profile data](CHARACTERS.json). Updated the design, decisions and handoff. The only changes to the first 100 profiles are the proposed distant contact options for Baldric, Lark and Alys. The playable roster remains at 15.

Verified 150 unique names and IDs across 12 towns. All 450 requests use valid fittings and fit their buyer’s purse at 80% for Common Tier I work. The 60 new outlaw orders cover all five weapon types 12 times each. All 512 sampled networks reached all 150 people starting separately with Osric, Nell and Cenric, even with no referrals from Wren or Beorn.

This was a design check. No game tests ran. Actual introductions, performance, balance and save migration at 150 remain untested. Start implementation with the [repeat purchase check](CHARACTERS.md#before-enabling-the-expansion) for a matching mace binding and polearm banner. Keep the Session 36 hands-on checks open.

## 2026-12-24 · Commission dialogue and twelve towns

Started on `work` at `453b41f`. Confirmed that [#67](https://github.com/JonReacher/Musings/pull/67) merged the roster through `842d8f8` and advanced the checkout to its merge `c8495fb` before completing integration. This is a separate gameplay change after Session 36.

- [New Game](../title-screen.ts) and [career creation](../new-career.ts) offer an independent twelve-town start alongside the original fifteen and the apprenticeship. [Profiles](../roster.ts) come from [the catalogue](CHARACTERS.json). [Customer worlds](../customers.ts) keep the original draws and saved contacts. Expanded worlds draw distant contacts separately. The [book](../customer-book.ts) and [layout](../customer-book.css) show twelve districts, home towns and the previous fitting behind a change.
- Adapted the supplied examples to [individual buyers](../customer-dialogue.ts), [occupations and weapon families](../commission-dialogue.ts). The smith’s choice of an optional part can change a later request and what the buyer remembers. [Trade](../customer-trade.ts) saves the selected wording on acceptance. Reproduced the first repeat asking for a nonexistent fourth part on a mace or polearm and fixed the slot selection. [Introductions](../referrals.ts), [contest witnesses](../contests.ts) and [audiences](../influence.ts) respect access and patrol evidence.
- Added alternatives for seven [patron briefs](../career.ts) and four [village orders](../shift.ts). The [board](../commission-board.ts) and [ledger](../ledger.ts) read the same [village terms](../job-terms.ts). Preserved story and copy requests, existing quantities, deadlines and payment rules. Updated the guide, README, design, roster, decisions and handoff.

**Automated checks passed.** Ran the build, all 41 simulation suites, assets, controller units and whitespace checks. [Dialogue](../dialogue.test.ts) checked 1,800 ordinary readings for 450 purposes. Each of 512 expanded worlds had 150 distinct opening lines. The network reached all 150 starting from each of Osric, Nell and Cenric, even without referrals from Wren or Beorn. Actual play paths covered a refusal, an introduction, both patrol reports and the skill and travel gates. A separate stocked late career in seed 22 used supplied access and materials for 2,250 deliveries, 1,875 fitting changes and 450 recollections checked against receipts. All 150 still had work after 15 purchases each. Save export and import retained the book. [Three-slot cases](../requests.test.ts) covered binding and banner matches.

Focused Chromium runs passed for dialogue, replayability, requests, commission board, customers, title, influence, contests and guide. The [expanded browser check](../dialogue.browser.test.cjs) visited all 150 profiles with skill and travel supplied, restored an accepted request and verified Earl asking for flax after a chestnut grip on #7. Reran that check after separating the fitting comparison from the score explanation. The full browser runner, target laptop, physical Xbox controller and player feedback remain open. The stocked run leaves travel costs, long-term economy, browser storage pressure and perceived repetition to be measured in play.

**Next check.** On the target laptop at 1280 × 720 in Performance mode, choose **New Game → Work across twelve towns**. Reach Smithing 10. Open **Commissions → Customers → Earl** and ask what he needs. Have the player choose a free fitting and compare the next requests with what they sold. Try a different starting seed and a physical controller. Keep the separate Session 36 checks and D12 evidence follow-up open.

## 2026-12-24 · One shared customer network

Started on `work` at `e66fed6`, the published build of [#68](https://github.com/JonReacher/Musings/pull/68). This is a separate gameplay change after Session 36.

- Removed the separate twelve-town choice and the small career. [Both openings](../new-career.ts) build the same [150-person book](../customers.ts) from the [profiles](CHARACTERS.json). Added possible distant ties for Edwin, Wren, Nell, Aldith and Leof to retain introductions and resale opportunities. Local partial books fill in their missing entries and rebuild their contacts. Portable files containing a partial book fail validation.
- Opened [personal work](../customer-trade.ts), [referrals](../referrals.ts), [witnesses](../influence.ts), [contests](../contests.ts) and [resales](../ownership.ts) while learning. An apprentice can sell the first dagger to Earl and ask him to introduce someone, or keep it for another buyer. [First Light](../apprenticeship.ts) opens independent work without replacing the customer book. [The board](../commission-board.ts) and [guide](../start-menu.ts) explain where to look for customers.
- Replaced the synthetic scale test with [two purchases per buyer](../replay-fixture.ts). In the larger list, a controller could miss a request below the visible names. [Right](../pad-focus.ts) now enters the selected buyer’s actions. Moving down the request keeps the focus in its column. Updated the README, design, roadmap, roster, interfaces, controls and handoff.

**Automated checks passed.** Built the game, ran all 41 simulation suites, verified workshop assets and controller units and checked whitespace. [Both openings](../dialogue.test.ts) produced identical books for seed 22 and survived file transfer. In 512 worlds every buyer was reachable through contacts from Osric, Nell or Cenric with no referrals from Wren or Beorn. A stocked career completed 2,250 orders and checked 450 recollections against receipts. [The guided run](../apprenticeship.test.ts) sold to Earl, earned an introduction and tested an outstanding agreement through graduation. The [eight route comparisons](../replayability.test.ts) reached 121–143 buyers in all twelve towns by introductions alone at Smithing 70. The full-book check left 150 requests available after 300 sales.

Focused Chromium runs covered title, guide, apprenticeship, independent play, customers, dialogue, introductions, requests, ownership, contests, influence and [replayability](../replayability.browser.test.cjs). Checked the customer book after the first guided nail sale, both save paths, simulated controller navigation, all 150 repeat quotes and a single payment. These runs used supplied skill, travel or stock for isolated late cases. The full browser runner, real hardware, perceived variety and the pace of earning those opportunities are still open.

**Next check.** On the target laptop at 1280 × 720 in Performance mode choose **New Game → Learn with the master**. Sell the ten nails. Find Cenric at the Wharf in **Commissions → Customers**. Try Earl at Smithing 10 and compare an open request before and after First Light. Repeat the opening sale with **Work independently** and a physical Xbox controller. Ask which introduction the player wants to follow and why. Keep the separate Session 36 playtest and D12 evidence follow-up open.

## 2026-12-24 · Buyer portraits

Started on `work` at `fa99d4a`, the published build of the shared customer network. This graphics task leaves the numbered sandbox complete through 36 and the separate D12 evidence follow-up open.

- Added [two sheets of 18 buyers](CHARACTERS.md#buyer-portraits) as individual 252 × 336 WebPs in [textures/portraits](../textures/portraits). The first sheet uses a close reproduction of the owner’s inline image. The source file was unavailable for direct extraction, so fine details may differ. The second uses [Iven’s design guide](GAME_DESIGN.md#meeting-someone) and 18 previously unillustrated profiles. All five original buyer portraits, the master and staff remain intact.
- [Roster assignments](../roster.ts) use the existing ID and the profile’s portrait status. The [shared loader](../buyer-portraits.ts) serves [Customers](../customer-book.ts), [Commissions](../commission-board.ts), [village orders](../ledger.ts) and [visitors](../workshop.ts). On failure, the book keeps its emblem and the offer stays readable. [First Morning](../apprentice-ui.ts) now calls Osric the village carpenter and shows him checking the nails at payment. Edwin appears beside his stable order. No change to terms, acceptance, controls or saves.

**Checks.** The development build, 41 simulation suites, workshop and buyer assets, controller units and whitespace checks passed. Compared the roster with the starting revision. Only the 36 portrait assignments changed. The [dialogue check](../dialogue.browser.test.cjs) visited all 150 profiles, decoded 41 portraits across twelve towns, checked the fallback and retained the agreement on reload. [Commission checks](../commission-board.browser.test.cjs) confirmed the same visitor portrait and terms in the journal. [Apprenticeship](../apprenticeship.browser.test.cjs) verified Osric’s portrait after reload, one payment, Edwin and the first sword. [Customer checks](../customers.browser.test.cjs) covered the earlier save and a named restore.

A separate Chromium check delivered four shoes for nine silver with Edwin present, completed the first sale with Osric’s image blocked and displayed all four village portraits in Orders. An old workshop-only fixture had no Customers button. Repeated the book check in an independent career and inspected Cenric at 1280 × 720 and Leof at 800 × 520. The full browser runner, physical controller and player feedback remain open.

**Next check.** Choose **Learn with the master** in Performance mode at 1280 × 720. Compare Osric at the nail sale with his entry in **Commissions → Customers → River Gate**, then find Cenric at the Wharf. Check recognition with a player. If the original sheet file becomes available, replace the first 18 crops using the linked index.

## 2026-12-24 · Complete buyer portraits

Started on `work` at `144cab6`. [Sheets 3–8](CHARACTERS.md#buyer-portraits) cover 108 of the remaining 109 buyers. Sheet 9 adds Meriel and supplies the final portraits for Adela, Alys, Guthlac, Sir Lucan and Sir Everard. Updated [the roster](CHARACTERS.json), individual WebPs, portrait index, decisions and handoff. The existing loader uses the same buyer IDs. No changes to game rules, saves or numbered progress.

**Checks passed.** Built the game, checked the assets and confirmed 150 distinct portrait files. The [Chromium dialogue test](../dialogue.browser.test.cjs) decoded all 150 across twelve towns and verified fallback, acceptance and reload. Checked the six final crops and archive. The full suite and player review were outside this focused pass.

**Next check.** Open **Commissions → Customers → Ashwick** at 1280 × 720 and compare Sir Everard’s mail and plain wooden shield with his full portrait. Ask a player which faces they recognize in the small frame.

## 2026-12-24 · Higher tiers for customer requests

Started on `work` at `fa99d4a`, the published build of [#69](https://github.com/JonReacher/Musings/pull/69). This is a separate gameplay change after Session 36.

- [Personal and repeat requests](../customer-trade.ts) select the best design the smith knows how to make within the buyer’s station and purse. The smith can take a lower price now or learn a better part at Smelt and earn more standing before accepting. The [existing fittings](CHARACTERS.md) stay in place. The highest part in a free slot can raise the tier. [Smithing](../smithy.ts) and the existing weapon prices determine the cost of an upgrade.
- [Customers](../customer-book.ts) shows the offer, the next attainable price and the tier of pieces under inspection. [The Forge](../atelier.ts) suggests a learned part. The agreement, journal and receipt share the same minimum. Kept old agreements, loose stock sales, matching swords, contest options and named commissions distinct. Updated the [Guide](../start-menu.ts), README, customer notes, design, interfaces, decision and handoff.

**Automated checks.** Build, all 41 simulations, asset and controller checks and whitespace passed. In [seed 23](../requests.test.ts), Aldith’s stepped-pommel dagger paid 41, 58, 75, 92 and 110 silver. Tested both sides of the skill and reputation thresholds, a design blocked by a named fitting, the station limit, a one-silver shortfall, portable and older saves, a lower tier at handover and one payment. Edric could choose between a 216-silver Tier II sword and the existing Tier I contest offers. In a [stocked workshop](../replayability.test.ts) with every design, all 450 repeat purposes across 150 buyers paid the agreed amount. Tiers I through V accounted for 293, 90, 29, 23 and 15 sales.

**Balance experiments.** In a separate scripted comparison, varied the purse draw across 64 seeds for the same 450 purposes and checked each at 0, 2, 4, 6 and 10 renown. Every increase in tier paid more. With the current purses the highest personal requests were Tier II for swords, III for polearms and V for axes, daggers and maces. In 64 fresh independent starts with the same seed 23 buyers and varying discovery rolls, nail sales funded a first knife for Osric. His commission earned two renown. Smelting worn daggers, refining and forging from the proceeds reached Aldith’s Tier II delivery between days 10 and 71, with a median of day 10. These runs used supplied station scores and local trade. Discovery time and the appeal of higher-tier work need player feedback.

**Focused Chromium checks.** Customers, guide, dialogue, influence, ownership and [requests](../requests.browser.test.cjs) passed across runs. The late fixture needed to dismiss a visitor and open the journal. At 1280 × 720 the first layout pushed the actions below the visible area. Moved the next price below the actions and checked the revised offer, accepted terms and Forge. Aldith’s Tier III dagger survived a reload. She refused #1 at Tier II and paid 75 silver for #2. Both save paths and the Tier I repeat sale to Leof passed. The full browser runner and hardware checks remain open.

**Next check.** At 1280 × 720 in Performance mode, find an eligible dagger in **Commissions → Customers → Woolford**. Compare the current price with what the buyer would pay after another discovery. Ask a player to choose between taking it now, smelting or serving Earl. Record their first upgraded handover and try the Forge hint with a physical Xbox controller. Keep the Session 36 playtest and D12 follow-up open.

## 2026-12-24 · Household funds

Started with the higher-tier work at `b6009e7` on `work`. Applied it as `46e3f2d` on `by-the-sword/noble-budgets` from `4e3d584`, the published portraits from [#70](https://github.com/JonReacher/Musings/pull/70). Kept both handoffs and logs. Session 36 remains complete and D12 has separate evidence outstanding.

- Added [household funds](CHARACTERS.md#household-funds) to nine [profiles](CHARACTERS.json). The [roster](../roster.ts) and [customer book](../customers.ts) use the same personal draw in new and restored careers. No new introductions, purposes or fittings. A smith can take a Tier IV order at six standing or wait for ten, a learned Tier V design and a buyer with enough money. A crown can pay even on a lean draw.
- Kept Mara’s Tier I [service price](../influence.ts) and raised it with the design, capped by available funds. Updated her line, the Guide, README, interfaces, design, decision and handoff.

**Automated checks.** Build, 41 simulation suites, assets including 150 portraits, controller units and whitespace passed. [512 careers](../customers.test.ts) checked station ranges. [Requests](../requests.test.ts) paid once per tier on both weapons. A portable save retained the signed 223-silver order through two restores. [First call](../influence.test.ts) paid 148 for Tier I and offered 380 at Tier IV. All 450 repeat requests settled in the stocked workshop. Counts from I to V were 280, 81, 28, 31 and 30. A separate comparison of 64 seeds at five standing levels found higher pay for each upgrade and Tier V in all five families.

**Chromium.** Started with old personal budgets, supplied skill, visited towns, designs and matching stock. At 1280 × 720, accepted and delivered a Tier V polearm and sword to Markus in separate careers for 342 and 442 silver. Mara paid 365 for a Tier IV sword. Full browser coverage, player pacing and physical hardware remain open.

**Next check.** Open **Commissions → Customers → Bellminster → Markus** in Performance mode at 1280 × 720. With Smithing 130 and the relevant designs, compare the same unaccepted order at six and ten standing. Ask a player whether waiting is worth the extra pay and how they would fund the metal.

## 2026-12-24 · Merchant consignment

Started on `by-the-sword/consignment` at `7621e8c`, the published build of [#71](https://github.com/JonReacher/Musings/pull/71). Kept the complete portraits, household budgets and tier progression. Separate economy change after Session 36.

- Added [Inventory sales](../consignment-book.ts) and [twelve merchant counters](../atlas/map.js). A smith can sell immediately, leave a piece, ride to a distant buyer’s market, send an idle rider, reprice or collect. Added the same emergency buyout at an occupied stall. Kept delivery wages, horse use and calendar time in the existing queues.
- Added [midnight settlement](../consignment.ts), [save checks](../consignment-save.ts), appraised assets, serial recovery and [buyer receipts](../customer-trade.ts). Paid the net once and used the gross for contest funds and resale. A personal stock sale earns trust. Updated wholesale bids, cash prices, Guide, README, design, controls, interfaces and regression expectations.

**Automated checks passed.** Build, all 42 simulations, assets, controller units and whitespace. [Merchant checks](../consignment.test.ts) covered twelve towns, three occupied spaces, stock protections, a five-day advance versus split time, identical restored draws, a zero-buyer market, a polearm levy and a seven-day glut. The same sword reached 25 different owners across 36 worlds. Price changes affected sale dates. Followed a repair, an introduction, a repeat request and a contest. Osric reported a sale to Wren without changing Mara’s accepted price. The wider suite included replayability, payroll, succession and save transfers.

**Focused Chromium checks.** [Inventory and atlas](../consignment.browser.test.cjs) at 1280 × 720 covered a trip with Mira, repricing after reload, personal handover, collection, a full stall, a simulated Xbox buyout, sleep and one net sword payout after reload. Regional markets, Accounts, assistant trips, the commission board, independent play, customers, influence and the map passed. The [cargo check](../cargo.browser.test.cjs) initially expected full appraisal for two cash sales. Confirmed both 17-silver dagger bids at 45% and verified that the six riders left 629 silver after payroll across both restores. These used supplied stock and skill. The full browser runner, target laptop, physical Xbox and player feedback remain open.

**Next check.** In Performance mode at 1280 × 720 open Inventory → Sell on a plain Tier I dagger. Compare River Gate with Woolford and ask a player to predict the amount paid and when it arrives. Revisit the report the next morning with a physical controller. Compare a fair price with a direct sale on the same save. Keep Session 36’s player check and the D12 evidence question separate.

## 2026-12-24 · Career pacing

Started `by-the-sword/career-pacing` at `2b63212`, the published build of [#72](https://github.com/JonReacher/Musings/pull/72). This is a balance pass after Session 36. The numbered roadmap and debug position are unchanged.

- Added the [personal curve and tier requirements](../progression.ts), XP conversion in the smithy, personal completion checks in the workpiece and [first observations](../milestones.ts) in the save path. Perks shows the first higher-tier personal offers and current limits. Updated portable save checks, player instructions, the Guide, timing notes and skill fixtures.
- Applied regional limits to village orders, patrons, gifts, sets, referrals from gifts, patrols and public dagger sales. Added grade awards for personal work and consignments. Show actual gains on receipts. A smith who studies a dagger can find a new fitting. Selling it instead can advance a local price or build standing in another market.
- [Route comparison](CAREER_PACING.md) includes an archived control, the proposed numbers and tuned results. Supplied-workshop runs opened tiers II–V after 29, 59, 98 and 161 weapons. With starting designs, 22 salvage attempts revealed all four tiers by day 81. Plain knives for Osric reached full renown after 190 weapons at Smithing 60. Repeating 109 village tool orders never passed 10 renown.

**Automated checks.** The build, all 43 simulation suites, workshop assets, 150 portraits, gamepad units and whitespace checks passed. Tests included 450 repeat purchases, discoveries with starter drawings, a shared week across award sources, separate regions, assisted and failed work, pre-curve XP, import validation and preserving the first recorded offer. The Perks goal advances from discovery at 75 to Tier IV at 80.

**Focused Chromium checks.** Customers, consignment, save files, requests, commission board and independent play passed. Three runs exceeded a local 210-second cutoff and passed on rerun without it. A seeded Tier III request recorded 210,000 ms through reload and credited one point in Woolford. A fresh independent smith signed and sold a dagger on day two, then chose Nell in the alternate save. Other browser suites, physical Xbox controls, human progression times and 100-hour variety remain untested in this pass.

**Next check.** Start an independent career with normal supplies in Performance mode at 1280 × 720. Save at the first higher offer and compare its timestamp with the [human check](CAREER_PACING.md#human-check). Continue to both 100s and repeat from the apprenticeship. Record stretches of repeated work, particularly when the next design or more regional standing requires another pair of weapons.

## 2026-12-24 · UX reference images · 1621135

Created eleven annotated 1440 × 900 PNG concepts in [docs/ux-examples/reference-images](ux-examples/reference-images/README.md) for UX-01–10 plus atlas travel (UX-00C/02). Composed existing River Gate captures, portraits, atlas and weapon sample with example UI and schematic craft/display details. Linked each ticket, refreshed the separate UX handoff and session starter, and documented the references' nonbinding status. Actual journey, station presence, unsolicited customer discovery, existing saves and controls remain governed by the written roadmap; the artwork is not a new implementation brief.

Checked all 11 images for dimensions, readable hierarchy, asset visibility and layout; corrected missing portrait/map assets and crop clipping before delivery. Verified relative image and documentation links. No source code, game art, save schema or deployed bundles changed. A fresh live baseline and browser/controller/playtest evidence remain required; no gameplay checks ran or passed for these static concepts.

Next UX action: implement only UX-00A with focused verification; complete UX-00A–H before applying visual references to UX-01–10. Numbered sandbox progress unchanged.

## 2026-12-24 · UX-01 visual refinement and Forge direction

Replaced the UX-01 PNG with the owner-approved bottom-left HUD concept and updated the gallery, ticket, handoff and decisions. Removed the conflicting top-menu replacement direction: retain the existing top menu; show only silver and local reputation in the bottom-left HUD. Documented crafting-only Forge intent under UX-02 after examining `workshop.ts` and `atelier.ts`; detailed visual layout is pending review. No game source or gameplay state changed. UX-00A–H remain prerequisites, and numbered sandbox progress is unchanged. No runtime checks were necessary for this documentation-only change.

## 2026-12-24 · Forge visual approval · d6cc222

Added the owner-approved crafting-only Forge supplementary PNG to UX-02, reordered its family buttons and replaced the finished render with a schematic flat silhouette. Updated roadmap, gallery, decisions and handoff with display-order-only and pre-forge silhouette requirements; checked existing `portraits.ts` selected-part projection and `atelier.ts` design path. Visually inspected the 1648 × 927 reference and checked documentation links/whitespace. No game code, costs, IDs, save state or numbered sandbox progress changed; runtime verification remains for the future UX implementation. Next design review: Commissions; implementation still starts at UX-00A.

## 2026-12-24 · Approve Commissions board and Forge references · cc7a6b6

Added the approved 1648 × 927 Commissions board PNG under UX-03 and linked it as the primary board direction; retain the existing customer encounter concept as a supplemental example. Updated gallery, roadmap, handoff and decisions with received/accepted/history separation and complete term/presence/discovery safeguards. Confirmed the owner-approved UX-02 Forge image already exists on the same branch. Validated 13 reference paths and image dimensions, whitespace, and the docs-only diff. No gameplay or runtime tests performed; no game code, saves or numbered sandbox progress changed. Owner authorized merging the documentation to main. UX-00A remains the next implementation task.

## 2026-12-24 · Refine and Smelt batch references · 3996f53

Added three approved-direction UX-05 images: base Refine station, quantity-popup state, and Smelt multi-select. Examined current single-unit refining and salvage handlers in `workshop.ts` and `smithy.ts`; documented owner-requested new batching behavior, current stamina and material limits, actual sequential per-unit rules, confirmations and interruption/save checks. Inspected the full-size PNGs and verified all 16 reference paths and whitespace. No runtime tests or gameplay changes; implementation remains proposed, numbered sandbox progress unchanged. Owner authorized publication to main. Next visual review: crafting stages; first implementation remains UX-00A.

## 2026-12-24 · Confirm batch references and retain playable stages · e87af43

Recorded owner confirmation of the existing UX-05 Refine quantity-popup and Smelt multi-select images. Updated the roadmap, reference gallery, decisions and handoff to protect the existing playable crafting stages across all tickets. UX-09 is now an optional outer-wrapper review only, with a no-change default and owner approval required for any isolated wrapper. The previous feedback board is retained as historical, not active guidance; the separately reviewed Hammer, Quench and Grind concepts are not committed. No game code, images, saves or numbered sandbox progress changed; no gameplay tests run. Documentation checks: reference paths, scoped diff and whitespace. UX-00A remains the next implementation action; UX-00H remains the gate for later tickets.


## 2026-12-24 · Approve open-book Guild Ledger · c5a7348

Replaced the UX-04 concept PNG with the owner-selected 1648 × 927 parchment open-book layout. Updated roadmap, reference gallery, decisions and session handoff to preserve Daybook/Work in Hand hierarchy, live financial and accepted-order records, dedicated Commissions/Assistants links and physical presence/discovery requirements. Checked exact selected image, all reference links, whitespace and docs-only diff. No runtime tests or gameplay changes; no numbered sandbox progress changed. Owner authorized merging to main. UX-00A remains the next implementation action; UX-00H remains the gate for the remaining UX tickets.

## 2026-12-24 · Workshop interfaces

Started from `c9a5e4a` on `by-the-sword/approved-workshop-ux`. The owner requested one PR in this order. Each interface had a focused check before work continued to the next one.

| Change | Implementation and automated evidence |
| --- | --- |
| 1 · HUD | `main.ts`, `first.ts`, `workshop.ts`, scoped workshop styles. `workshop.browser.test.cjs` checked read-only values, all header buttons, movement, routes, stock and reload. `menus.browser.test.cjs` checked keyboard, pointer, simulated pad and narrow layouts. |
| 2 · Forge | `atelier.ts`, `toolGoods.ts`, Forge styles and `market-book.ts`. `reveal.test.cjs` and `specs.browser.test.cjs` checked chosen parts, empty drawing, presets, unfinished work, stage completion and delivery. Wholesale bonuses are available in Regional markets. No edits to hammering, quenching or grinding. |
| 3 · Commissions | `commission-board.ts`, individual `customer-book.ts` reviews, consignment bids and witness UI. `received-work.browser.test.cjs` kept an unreceived referral private and paid an old agreement once. `commission-board.browser.test.cjs` passed after fixing assignment selection on held orders. `customers.browser.test.cjs` covered a fresh start, travel, tool sales, a pre-network save and alternative sales after restore. |
| 4 · Refine | `refining.ts`, `furnace.ts`, `furnace.css`, `workshop.ts`. The projection matched individual firings for all eight recipes, including changing charcoal output, byproducts, discounts and reservations. `first-weapon.browser.test.cjs` completed the guided opening, town supply trip, recovery and overnight work. |
| 5 · Smelt | `salvage.ts`, `smithy.ts`, `portraits.ts`, furnace and controller code. `furnace.browser.test.cjs` covered quantity validation and free cancellation, three firings across closing, keyboard and Xbox selection, distinct weapons, mixed recovery, fitting discoveries and mid-batch reload. Simulation checks covered reserved sets, heirlooms, duplicate and missing items, equipment, stamina and fuel. |

**Verification.** `npm run test:sim` passed all 45 suites after correcting the obsolete tool receipt expectation. `npm run build`, `node assets.test.cjs` and `node gamepad.test.cjs` passed. The [22 captures](ux-checks/README.md) include the original state at both 1280 × 720 and 1648 × 928, five updated surfaces and the extra Refine popup. All browser checks used Chromium. Controller tests used a simulated standard Xbox pad.

**Replayability.** A smith can take an incoming job, reserve the weapon for another agreement, sell it through Inventory or recover its metal. Named restores compared two buyers without moving the original deadline. Tests checked cancellation and interruption, where retaining the second item leaves a later sale possible. The existing hidden simulation still runs. No save format change or automatic rest was added.

**Additional checks.** `regional-markets.browser.test.cjs` passed design comparison, sales, named restore, shared stock, wagon closure and unavailable storage. The long `gamepad.browser.test.cjs` run passed through the forge stages, delivery, text entry and save management, then reported Stanburh obscured during an atlas camera move. The separate `--map` rerun passed all twelve towns at both zooms, travel, gifts, purchase, reload and return. Treat this as an intermittent result. The atlas code is unchanged.

**Open work.** The full `node test.cjs` run and physical Xbox playtest remain outstanding. Several long browser scenarios were migrated away from browsing or soliciting buyers. These use saved offers and completed sales for scenarios that previously began with a directory. Only the browser checks explicitly listed here have been verified. Wider travel, discovery, Guild Ledger and assistant work remain deferred. Next, run the controller and restore checks in the [handoff](SESSION_HANDOFF.md) and review screenshots at native size.

## 2026-12-24 · PR 75 controller regression pass

Starting at `ea74b5c`, reproduced Stanburh offscreen with a delayed frame at full zoom. The atlas now measures elapsed time when drawing and clears the busy state on completion or cancellation. The gamepad test waits for this state and retains its center hit test. The delayed-frame reproduction, full simulated Xbox career through both zoom levels and all towns, standalone regional map and production build passed. Fixed the career URL, saved JSON comparison and witness choice in dialogue, referral and influence checks. All three reruns passed, including named restores with private contacts.

The owner requested early closeout. At least 17 distinct checks passed across the 48 runner entries and 13 additional browser checks. The broader run and physical controller verification remain open. Review remaining results before sign-off.

## 2026-12-24 · Smithing XP rebalance

**Scope.** Started on `work` at `7c3b514`, the published build after workshop PR #75. This checkout models The working knife as a dagger and contains no standalone knife family. Kept its family and tier definitions. No new conversion of existing XP totals. Test from New Game.

**Changes.** [Progression](../progression.ts) now takes 200 XP for Smithing 10, 780 for 30 and 7,430 for 100. The apprenticeship still awards 22 XP once. [Village orders](../shift.ts), [terms](../job-terms.ts) and [supplies](../supplies.ts) support small paid jobs and paid restocks. Updated the opening, apprentice guidance, ledger, current commission board, tool counts, receipts and player guide. The guided stable visit waits for an outstanding small horseshoe order. New letters, village weapons, personal and copy requests and matched pairs check the applicable Smithing requirement. The crafting stages, training rewards, skill limits, stamina, Endurance, proficiency, scoring and discovery rules are unchanged.

**Evidence.** Production build, 45 simulation suites, workshop assets, controller logic and syntax checks of the changed browser scripts passed. [Pacing](../pacing.test.ts) checks all eight requested totals, levels through 180 and the board around family unlocks across 150 buyers. Agnes’s Swept guard order waits for Tier II. See [measured routes](CAREER_PACING.md) for the assumptions behind 172 weapons to Smithing 100. Browser checks covered first weapon, independent play, dialogue, received work, menus, career, first-person controls and portraits. Updated fixtures that assumed a day-one letter or 100 XP at dagger skill. The two fresh starts earned their skill in play.

**Choices and recovery.** The independent simulation filled seven orders and kept 54 silver after buying 14 ore. Spending the weekly renown allowance still allowed pay, trust, restock and Edwin’s introduction. A declined order stayed away through a reload and a second customer’s delivery, then returned the next morning. The guided browser route used six deliveries after Nell. Both openings reached a signed dagger without surplus tools. Tests covered a spoiled blank and retry, selling the same dagger to different buyers, the later mill and sword invitations and First Light through day 21.

**Open checks.** No progression blocker found in the tested routes. The complete browser runner, physical controller and timed human playtests remain outstanding. Next, start independently with ordinary supplies, time Osric’s first request through a signed blade and repeat under the master. Note forced waits, excess stock and when returning customers feel repetitive. Compare any separate family overhaul with these gates when its revision is available.

## 2026-12-24 · Knife family

**Scope.** Started from `5518e38` on `work` after the XP rebalance. Separate gameplay follow-up, with sandbox work complete through 36. The requested order puts Knife at the left of the Forge, before Dagger.

**Implementation.** [Family rules](../craft.ts), [recipes](../smithy.ts), [parts](../partNames.ts) and [models](../sword.ts) give knives an independent identity, ten shorter single-edged profiles and separate discovery. [Forge](../atelier.ts) and [Regional markets](../market-book.ts) share a display order. Updated the existing guidance, previews, exhibits, audio selection, recipe book and inspection paths. No new control, timing or XP curve. [Osric’s letter](../career.ts), the board, [practice and sale](../apprenticeship.ts) and the [disputed receipt](../incident.ts) distinguish the public introduction from the mill knife. Six [customers](CHARACTERS.md) now buy knives through personal requests or merchants. Updated their dialogue and checked quotes, references and ownership.

**Choice and evidence.** With ordinary supplies, five paid tool orders brought the [independent smith](../freedom.test.ts) to 141 XP. The smith took the deposit, bought ore, forged a knife, reloaded and delivered on day two at 183 XP with further local work available. Continuing to seven orders instead opened Nell’s dagger job. Both letters rejected the other family. The [guided smith](../apprenticeship.test.ts) sold a practice knife after Nell and three orders before dagger skill. The simulations covered the later invitations through First Light, an exhausted renown allowance and the [longer routes](CAREER_PACING.md#first-blade).

**Verification.** Production build, all 45 simulation suites, workshop asset checks, controller units, script syntax and 60 geometry profiles passed. Forge and letter gates agreed at 139, 140, 199 and 200 XP. [Chromium at 140 XP](../knife.browser.test.cjs) opened Osric’s order on Knife, checked the family order and locked Dagger, played three stages and delivered. Other focused Chromium checks passed for Forge menus and simulated controller navigation, recipe book, reveal, first-person controls, guided first weapon, customers, dialogue, influence and the disputed sale.

[Regional markets](../regional-markets.browser.test.cjs) also passed with Knife first, Sheepsfoot comparisons and restored sales. The [apprenticeship browser run](../apprenticeship.browser.test.cjs) used a prepared save for the later stages. A public dagger sale and a second practice knife brought Osric on day 12. The smith delivered that knife, received Mara’s referral and completed a sword after a spoiled attempt. The test also checked the alternate successful quench.

**Open checks.** No blocker found in these routes. The complete `node test.cjs` run, physical controller and timed human playtests remain open. Next, start **Work independently** in Performance mode at 1280 × 720. Deliver four nail orders and one shoe order, save and compare taking Osric’s knife job with waiting for Nell. Repeat in the apprenticeship. Record any idle time and ask a player which blade they would make first.

## 2026-12-24 · Post-playtest navigation · 1abfb36

Started from published main on `by-the-sword/playtest-navigation`. This is a UI follow-up to the knife family. Sandbox session 36 remains the last verified session.

- A station opens on arrival and closes at the current position. Refine lists nine materials and highlights recipe inputs. Trade has Inventory, Buy and Sell. The Commissions heading takes the smith to Trade. The map preserves location and the Journal records milestones, practice and completed dealings.
- Removed the intermediate Forge page, mixed Stock and design controls, visitor interruptions, duplicate order pages, direct sales in production and commission panels, and Journal routes. Tools and weapons share 3D Inventory. Existing sales, deliveries, riders and merchant settlements retain their transaction rules.
- A five-second portrait notice queues for each received offer. Save version 14 stores optional announcement keys. Smithing 5 plus a missing signature is sufficient to prompt on Forge entry or after a batch or lesson. Completion stores a weapon once before either viewer exit. No changes to XP, prices, stamina, difficulty or the reference images.
- Replayability still comes from choosing loose sales for cash or keeping stock to complete orders and develop trust. Tested both routes and checked a pending referral against an established agreement. Human pacing and physical controller checks remain open.

### Changed files

All paths are relative to `by-the-sword/`.

- Workshop, navigation and records — `first.ts`, `stations.ts`, `workshop.ts`, `workshop-ui.css`, `main.ts`, `controller.ts`, `pad-focus.ts`, `regional-map.ts`, `ledger.ts`, `apprentice-ui.ts`, `start-menu.ts`.
- Crafting and 3D Inventory — `furnace.ts`, `furnace.css`, `atelier.ts`, `atelier.css`, `sword.ts`, `toolGoods.ts`.
- Trade, history and guidance — `career.ts`, `commission-notices.ts`, `commission-board.ts`, `job-terms.ts`, `consignment-book.ts`, `set-book.ts`, `market-book.ts`, `customer-book.ts`, `customer-trade.ts`, `contact-ui.ts`, `influence-ui.ts`, `incident-ui.ts`, `ownership-ui.ts`, `return-ui.ts`, `succession-ui.ts`.
- Tests and fixtures — `test.cjs`, `career-fixture.cjs`, `atelier.test.cjs`, `navigation.browser.test.cjs`, `workshop.browser.test.cjs`, `furnace.browser.test.cjs`, `knife.browser.test.cjs`, `received-work.browser.test.cjs`, `regional-map.browser.test.cjs`, `title.browser.test.cjs`, `save-file.browser.test.cjs`.
- Guidance — `README.md` and `docs/{CAREER_INTERFACES,DECISIONS,DEVELOPMENT_LOG,GAME_DESIGN,INPUT_ACTIONS,SESSION_HANDOFF,UX_ROADMAP}.md`.

### Checks and remaining work

- Build, 45 simulation suites, assets including 150 portraits, gamepad units and whitespace checks passed.
- Focused Chromium runs passed. Covered every station, manual W/D from the gate to Smelt and Trade, E to use, accepting a nail order, reopening in place, displayed raw counts, quantity, cancellation, three firings and multiple salvage items across reload. Tested the Journal, map back, pause, a round trip and queued portraits without early discovery.
- Tested the guided sale, two nail batches, horseshoes, a loose weapon, the five older weapon families and Osric’s commissioned knife. Verified the two completion exits, a v12 save, marking after nails, marking after the final lesson and a pending mark saved at Refine. A signed career skipped the prompt. Tested named and portable saves, a malformed import and recovery from full storage. Additional batch and lesson cases ran separately using the navigation test’s fixtures.
- These are automated gameplay checks with software WebGL, simulated pad input, seeded careers and timed stage inputs. The historical aggregate browser runner still has scripts expecting old Journal and Forge selectors. No physical controller was available. Next, compare a fresh independent nail sale with a delivery on hardware, then migrate the older journeys beginning with `freedom.browser.test.cjs`.

## 2026-12-25 · Map update

Applied the supplied patch to `92c96fd` on `by-the-sword/sonnet-map-update`. Updated the atlas, README, career fixture and browser journeys. Added Uncial Antiqua and its license. The curves in `atlas/illustration.js` need manual refitting when borders or town art move. Returning home now closes the map automatically. Adapted tests for the current M shortcut and workshop focus. Travel costs and career rules are unchanged.

The production build, 45 simulation suites, assets, regional map and gamepad `--map` passed. Chromium showed all names at 1280 × 720. At 390 × 844 the right edge cuts off part of Acworth and the old location card is gone. Check the opening view on a phone first. Seasons timed out in the existing workshop overview helper before opening the map. Update its navigation and rerun. Other browser suites, physical controller and player checks remain open.

## 2026-12-25 · Mobile map and Seasons

Started at `8bfbf68`. The phone camera in `atlas/map.js` uses the town’s horizontal position so the Acworth label stays inside the border. Added 320 and 390 px bounds checks to the regional map browser test. Updated the Seasons journey to use station visits, Trade tabs, the inventory market book and the M shortcut. Kept the purchase, save, delivery and alliance assertions.

Build, 45 simulations, assets, controller units and Chromium regional map, Seasons and gamepad `--map` passed. Checked the 390 × 844 screenshot. Physical phone and controller checks and the remaining browser suites are outstanding.

## 2026-12-25 · Gameplay expansion Phase 1 · Economic foundation · 604aafa

Started on `work` at `604aafa`. Recorded the [four-phase brief](GAMEPLAY_EXPANSION.md) and implemented the [economic foundation](GAME_DESIGN.md#economic-foundation). The numbered sandbox remains complete through 36. Crafting stages and physical navigation retain their existing rules.

- [Slots](../commission-slots.ts) and [arrivals](../commission-arrivals.ts) separate actual business from potential terms across village, patron, apprenticeship, pair, copy and personal work. Updated the board, portraits, referral evidence, blueprint grants, milestones and v14 migration. An initial run found that ordinary mail could crowd out the master. Keep room for that visit while the apprenticeship is pending.
- [Merchant quotes](../merchant.ts) price held goods against remaining local demand. Inventory, the on-site ledger, wholesale, sets, stalls and staff consume the same supply of buyers. Supply counters charge once for the last weekly public metal lot in open play. Updated player instructions, pacing notes, career interfaces, decisions and handoff.
- Built with `npm run build`. All 46 suites passed with `npm run test:sim`, as did `node assets.test.cjs` and `node gamepad.test.cjs`. Existing payout and progression comparisons use [scheduled appointments](../commission-fixture.ts) where they need particular buyers. [Foundation](../foundation.test.ts) runs the real calendar, including one 50-day advance versus individual days, old saves with five signed jobs, refusal, mixed work, a reserved rider and market recovery. Of 48 established careers, 29 had no new work the first day after Osric’s knife. A fresh smith reached a signed knife on day two with 60 unsold nails.
- Headless Chromium with software WebGL passed [foundation](../foundation.browser.test.cjs), [received work](../received-work.browser.test.cjs) and [navigation](../navigation.browser.test.cjs). Confirmed refused nails after reload, separate shoe demand, delivery at the agreed fee, an empty board after payment and resale of surplus in Wulfhamstead. Restored a prior agreement, checked simulated controller focus and paid it once. A repeat run missed the first notice during page load. The browser test now observes both portraits from startup and passed on rerun. Checked changed documentation links and compared first bids in all twelve towns. Full historical browser coverage, physical hardware and player feedback remain open. No release files generated for publication.
- Next, trace all trade entry points from both openings for Phase 2, including remote sales by staff. Check the proposed two starting markets against the guided trip and older saved journeys. Capture first-week player observations before retuning Phase 1.

## 2026-12-25 · Gameplay expansion Phase 2 · Exploration and technical discovery · 7840ab0

Started on `work` at `7840ab0`. Implemented [Phase 2](GAME_DESIGN.md#exploration-and-technical-discovery) only. The numbered sandbox remains complete through 36.

- Added [trading rights and exact drawings](../discovery.ts). Both openings start in the compact. The atlas, ordinary merchants, stalls, suppliers and assistants share permissions. Gift replies, referrals, patronage, merchant introductions, guild lessons and home charters can expand those rights. Existing saves retain their previous trade and drawings.
- Added the [Craft exchange](../exchange-book.ts) to Trade and the atlas. Twelve [local traditions](../traditions.ts) affect bids, tuition and limited stock. [Rumours and merchant offers](../exchange.ts) use independent saved-world draws. The Forge and regional planning views hide unknown styles. An acquired drawing can await enough skill in the archive.
- [Special materials](../rare-stock.ts) can be held, resold or spent on a [workpiece](../workpiece.ts). Tracked the cost through [accounts](../accounts.ts), added appearance and appraisal effects and preserved evidence through handover. Updated the guide, roadmap, [pacing](CAREER_PACING.md#phase-2-with-a-limited-purse) and [save notes](CAREER_INTERFACES.md#exploration-and-technical-discovery--2026-12-25).
- [Automated comparisons](../discovery.test.ts) followed Nell’s introduction to Hrafnaburh and a displayed gift to Ashwold Keep from the same start. Checked all ten closed destinations on both openings, charter charges, a numbered barter, twelve different shipment sources, a missed 360-silver drawing, one-time gifts and keeping, selling or scrapping a lot. Repeated a study after portable restore and resumed a pre-compact trip. Updated the established workshop in the repeat-request comparison to acquire individual styles. All 450 subsequent orders passed.
- `npm run build`, `npm run test:sim` (47 suites), `node assets.test.cjs` and `node gamepad.test.cjs` passed. Headless Chromium passed `discovery`, `foundation`, `knife`, `regional-map` and `navigation` browser tests with software WebGL. Fixed overlapping exchange tabs found on the first visual check. Confirmed simulated controller page switching and exit, a 390-pixel exchange, physical travel, the first knife, both openings, paused travel, gifts and restoration. Smithing 12 showed two starting blade styles. At 50 the purchased variant appeared without its counterpart.
- The complete historical browser suite, physical controller and human balance checks remain open. Next trace regional awards and limits in [transactions](../transactions.ts) and [progression](../progression.ts) for Phase 3. Compare equal wealth and skill with different bodies of publicly recognised work before changing recognition.

## 2026-12-25 · Gameplay expansion Phase 3 · Reputation and professional identity · f922f13

Started `phase-3-professional-identity` from main at `f922f131e49bfe345108f8a2f633cfe39577bb86`. Implemented [Phase 3](GAME_DESIGN.md#reputation-and-professional-identity). The sandbox sequence remains verified through 36. Phase 4 is pending. No merge or publication.

- [Identity](../identity.ts) records overall recognition, craftsmanship, reliability, prestige, family renown, recent public results and personal finishes. Integrated existing settlement paths, gifts, expiry, pledges, patrol and witnessed contests. Added practice to [workpiece reservations](../workpiece.ts), Forge estimates, merchant bids, regional offers, stalls and [local exchange stock](../exchange.ts).
- [Relationships](../relationships.ts) and [arrivals](../commission-arrivals.ts) use stable traits, weekly spending, real referral evidence and notable weapon examples. Protect the four places and give variety a separate draw. [Personal trade](../customer-trade.ts) locks the visitor’s terms, applies trust and supports one-time materials or a Masterwork for a drawing. Updated [save validation](../save-file.ts), migration, serial recovery and [interfaces](CAREER_INTERFACES.md#reputation-and-professional-identity--2026-12-25).
- Added [the mark and practice record](../identity-book.ts) to Perks. Updated the workshop, Journal, Forge, guide, commission and customer views, exchange, gift addresses and rumours. Kept the roster and prospective contacts private. Updated the player guide, character notes, design, roadmaps, decisions, [pacing measurements](CAREER_PACING.md#phase-3-with-different-manufacturing-histories) and handoff.
- [Identity tests](../identity.test.ts) compared 24 swords, 24 axes and a varied history at identical skill, money and recognition. Each received 105 offers in 180 sampled days. Checked all six specialties and a generalist in eight worlds, late redirection, recovery in an unfamiliar market, staff exclusion, collector exchanges, a return and referral, reload, corrupt imports and repeat attempts. Existing fixture updates retain payout, time and agreement checks while accounting for automatic referrals and visitor purses.
- Passed `npm run build`, `npm run test:sim` (48 suites), `node assets.test.cjs`, `node gamepad.test.cjs` and `git diff --check`. Chromium with software WebGL passed `identity`, `received-work`, `foundation`, `discovery`, `navigation`, `knife`, `workshop`, `save-file` and `gamepad` browser scripts. The [controller journey](../gamepad.browser.test.cjs) now uses the current header and a received letter, and passed through crafting, delivery, save management and travel. The standalone map check passed too. A transfer run spanning a rebuild timed out at confirmation. A complete rerun on a fixed build passed, including the full-storage recovery path.
- Automated comparisons leave the real cost of keeping places occupied, rare material frequency and long-term balance for player feedback. The full historical browser catalogue and a physical controller were outside these checks. Next compare actual player choices with three occupied places in both starts. When Phase 4 is requested, trace an existing contest by item and deal through reload before adding outcomes.

## 2026-12-26 · Illustrated blueprints · f922f13

Started on `by-the-sword/illustrated-blueprints` from `f922f13`. This changes presentation only. Sandbox verification remains at 36 and expansion progress at Phase 2.

- Added [168 advanced and 42 training illustrations](../textures/blueprints) to the [Craft exchange and Blueprint archive](../exchange-book.ts). Added a weapon filter, free enlargement and [responsive layouts](../exchange-book.css). Updated the guide, design notes, decisions and handoff. No changes to saves, purchases or progression.
- `npm run build`, `npm run test:sim` (47 suites), `node assets.test.cjs` and `node gamepad.test.cjs` passed. The [asset check](../assets.test.cjs) covers every style. [Chromium](../discovery.browser.test.cjs) checked inspection without payment, acquisition of one variant, filtering, reload, skill changes, Escape, simulated controller focus and narrow screens.
- A separate Chromium run entered through Trade, showed a private lesson with a qualifying weapon, inspected and bought a local drawing, and checked the archive on desktop and phone widths. A restored career decoded all 210 distinct images at 384 × 341. The full historical browser suite, physical phones and controllers, and human playtesting remain open.
- Next, trace `awardStanding` in [transactions](../transactions.ts) and the local limits in [progression](../progression.ts) for Phase 3. Compare equally skilled and wealthy smiths with different public work before changing awards.

## 2026-12-26 · Phase 3 release integration · 32f9a65 and c2575c7

Integrated the Phase 3 branch with the main release containing [illustrated blueprints](https://github.com/JonReacher/Musings/pull/79). Kept all 210 original WebP files. Shared the exchange preview with [collector offers](../customer-book.ts) and updated styles, the player guide, design, decisions and handoff. No save changes or Phase 4 work.

- The combined build, 48 simulations, workshop asset checks including 210 blueprints and 150 portraits, and gamepad units passed.
- [Discovery](../discovery.browser.test.cjs) passed in Chromium, including narrow layouts, variant ownership and free enlargement. [Professional identity](../identity.browser.test.cjs) checked free viewing of a collector’s exact offer, cancelling and confirming the exchange, and the same drawing in the archive after reload.
- The main workflow builds and publishes the release. Check the deployment revision and the public game, including both openings and a fully learned archive. Physical-device checks and player feedback remain open.

## 2026-12-26 · River Gate workshop · b8cf464

Reviewed both openings and the main work stations at `b8cf464`. Created `by-the-sword/river-gate-lighting` from that release. This pass changes the look and rendering cost of River Gate. Career choices, player and character artwork, save data, recipes, practice outcomes and scoring rules are unchanged. Sandbox sessions remain complete through **36 · Integration**.

- Rebuilt the [workshop](../interior.ts) around firelit brick and the iron hood, the existing sculpted stonework on the higher presets, a worn [anvil](../ironwork.ts), a [trader’s counter](../trade-counter.ts), supper, working tools and a wool blanket. Framed the guild and market sheets. Moved a timber clear of the guild notice. The smith can still reach each station at the same coordinates.
- Shared the [materials and batches](../workshop-tools.ts) and [illustrated details](../workshop-atlas.ts). Baked light from the windows and lamps separately. Added [floor lighting](../floor-light.ts), [ambient shading](../ambient-field.ts), contact shadows, reflections on iron, moving coals and edge smoothing in [High](../optics.ts). Kept a lit hearth when a texture or model fails.
- Reworked the [yard](../yard.ts) and [village](../village.ts) with thatch, wattle, autumn leaves, stacked timber and lit windows. Limited landscape drawing to [visible openings](../workshop-view.ts) on Performance. Kept both full-detail weapon inspection and practice. Batched [display fittings](../rack-geometry.ts) and [flying straw](../trialModels.ts). Released instance buffers with the room.
- Made the existing [graphics presets](../graphics-scale.ts) respond to movement frame times on laptops. Removed the full-screen blur behind the [timed Forge panels](../workshop-ui.css). Added `npm run bench:workshop` and [matched views, measurements and a hardware check](river-gate/workshop.md).
- Corrected old test setup for the XP curve and current menu paths. The [weapon thumbnail check](../weapon-portraits.browser.test.cjs) now closes Display before its first queued read and reopens it to inspect stock. The [wheel check](../grind.browser.test.cjs) visits Trade to deliver both finished blades. Added coverage for the rack, scaling, renderer budgets, lighting, incomplete image and model downloads, and return from an overlay.
- `npm run build`, all 50 `npm run test:sim` suites, asset and gamepad checks passed. A separate TypeScript check against the starting revision went from 56 to 33 diagnostics. The remaining ones are in unchanged files. The project builds with esbuild.
- Chromium passed the practice trial, input, workshop, navigation, title, scenery, graphics, weapon thumbnails, hammer, heat and grind checks. The earlier nightfall pass covered dusk, sleep and the next morning. A [separate ten-cycle test](river-gate/workshop.md#returning-from-the-map) kept one renderer and the same geometry, texture and listener counts across returns.
- The Cloud machine uses software WebGL. The integrated GPU check remains open. First, run `npm ci` and `npm run bench:workshop` from `by-the-sword/` on this branch on a non-gaming laptop. Verify the integrated GPU name, use Performance at 1280 × 720 with the window in front and compare with `b8cf464`. Look for 95% of active draw intervals at or below 1000/30 ms. Keep the buffer sizes, stalls and three scores with the device details.
