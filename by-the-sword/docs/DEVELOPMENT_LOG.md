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
