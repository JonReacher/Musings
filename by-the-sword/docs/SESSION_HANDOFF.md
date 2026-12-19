# By The Sword · Current handoff

## Resume Session 04 · Xbox controls · playtest the Guild Ledger

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **03 · Action inventory**. The [inventory](INPUT_ACTIONS.md#xbox-controls) now also records the pad paths and separates simulated checks from source review. |
| Current session | **04 · Xbox controls**. The [journal](../journal.ts) and [Forge](../atelier.ts) now use bumpers for categories, triggers for the next level and D-pad or right stick for the grid. The Guild Ledger and Forge use painted materials and heraldry. Triggers stop at either end of the second row. Controller input hides the cursor and aim dot. The [controller-only run](../gamepad.browser.test.cjs) covers Osric, the knight, named restore and a trip through reload. |
| First action | On the branch containing this change, serve a fresh [development build](../README.md#xbox-controls-in-the-development-build) on localhost or HTTPS. Hover over a station with a mouse, then use a physical Xbox controller. Press RT twice. Check that the cursor disappears and the second press stays on Walk to. Follow the [hardware check](INPUT_ACTIONS.md#physical-controller-check). |
| Outstanding checks | The cloud machine had no physical pad. Check stick drift, repeat timing, diagonals, trigger feel and prompt legibility from playing distance and record device, browser and results separately from the [automated results](DEVELOPMENT_LOG.md). Laptop performance also remains unmeasured. |
| Next after verification | **05 · Walking**. Once the controller check passes, update this table and stop. Start 05 by tracing the grid route and look-ahead in `first.ts` and the segment checks in `yard.test.ts`. |

The development build uses Q/E and Z/C for the two menu rows, arrows or WASD for the grid, and the left stick for scrolling. Hold X to inspect models. The save keys, timed stage controls and Performance mode are unchanged. Release assets and the live site are unchanged. Use this branch or verify the change has merged before resuming from `main`.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Follow the progress table above. | Revisit the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) with the first playable checks in Session 10. |
| Combat | The knight uses one speed with either device. The simulated opening knife landed X, Y and RT hits. The keyboard, mouse, toolbar, practice and inventory checks also passed. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | Assets, High rendering and Performance mode passed in software Chromium in 03. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | Economy simulations passed in 03. No balance change assigned. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Pad controls reach all twelve stops, the book and post. The simulated trip to Wulfhamstead survived pause, reload, resume and skip. | Check `atlas/map.js`, `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | Check the hard stops and mouse-to-controller cursor change in the [menu suite](../menus.browser.test.cjs). E opens a nearby station once. The grid follows the current layout, including after a resize. Held A stays on the new screen. Disconnect or blur during grinding discards contact. A held RT on reconnect waits for neutral. | Keep the [menu](../menus.browser.test.cjs), input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
