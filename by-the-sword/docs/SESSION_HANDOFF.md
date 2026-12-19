# By The Sword · Current handoff

## Resume Session 04 · Xbox controls · physical header and Forge check pending

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **03 · Action inventory**. The [inventory](INPUT_ACTIONS.md#xbox-controls) now also records the pad paths and separates simulated checks from source review. |
| Current session | **04 · Xbox controls**. In the yard LB/RB highlight Workshop, Collection and [Menu](../start-menu.ts). A selects and B cancels. Walk up to use a station. The Forge draws only selected parts on the dark board. Right-stick click still toggles weapon rotation. Simulated checks cover the header, menus, Forge, delivery, named restore and travel. |
| Separate task | Commission fights and spoken rewards are on `by-the-sword/commission-fights`. The [encounter checks](../encounters.browser.test.cjs) passed in Chromium. For the specific forging follow-up, use the [new-session prompt](FORGE_TUNING_PROMPT.md) and start with Sir Aldred’s mace in the demo. Campaign progress stays at 04. |
| First action | Serve a fresh [development build](../README.md#xbox-controls-in-the-development-build) on this branch over localhost or HTTPS. With a physical Xbox controller close the journal, press RB twice and A to open Menu, then RB for Controls. Follow the [hardware check](INPUT_ACTIONS.md#physical-controller-check), including walking to Forge and confirming the drawing stays empty until selection. |
| Outstanding checks | The cloud machine had no physical pad. Check stick drift, repeat timing, diagonals, trigger feel and prompt legibility from playing distance and record device, browser and results separately from the [automated results](DEVELOPMENT_LOG.md). Laptop performance also remains unmeasured. |
| Next after verification | **05 · Walking**. Once the controller check passes, update this table and stop. Start 05 by tracing the grid route and look-ahead in `first.ts` and the segment checks in `yard.test.ts`. |

The development build uses Q/E and Z/C for the two menu rows, arrows or WASD for the grid, and the left stick for scrolling. Click the right stick to rotate, then click again or press B to return. Hold X for a temporary inspection. The save keys, timed stage controls and Performance mode are unchanged. The controller changes merged in `369f07e`. The physical check remains open. The separate fight work leaves the checked-in release bundles unchanged. Use its branch or verify that it has merged before starting the forging follow-up.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Follow the progress table above. | Revisit the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) with the first playable checks in Session 10. |
| Commission fights | [Last Crossing and First Light](../commission-fights.ts) can be watched after delivery and in Collection. The optional [eight-commission demo](../encounters/README.md) also includes town and mace encounters. The player uses the delivered sword mesh. Physical scale and recovery in career are estimates. | Start with [Forge tuning](FORGE_TUNING_PROMPT.md). Test controller and sound on hardware. |
| Combat | The knight keeps its action buttons. The bindings moved to Menu → Controls. The simulated opening knife landed X, Y and RT hits. The keyboard, mouse, toolbar, practice and inventory checks also passed. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | The [workshop UI](../workshop-ui.css) shares three painted sheets with the journal. Menu requests fullscreen for the entire document. Browser policy can require mouse or keyboard activation. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | New patron verdicts mention standing and earned recommendations. Reward thresholds, trust, unlocks and save keys are unchanged. All ten simulation suites passed. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Pad controls reach all twelve stops, the book and post. The simulated trip to Wulfhamstead survived pause, reload, resume and skip. | Check `atlas/map.js`, `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | The [menu suite](../menus.browser.test.cjs) covers header focus, trigger limits, cursor changes and selected-only Forge silhouettes. E opens a nearby station once. The grid follows the current layout, including after a resize. Held A stays on the new screen. Disconnect or blur during grinding discards contact. A held RT on reconnect waits for neutral. | Keep the [menu](../menus.browser.test.cjs), input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
