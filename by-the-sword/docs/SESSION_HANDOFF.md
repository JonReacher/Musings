# By The Sword · Current handoff

## Resume Session 04 · Xbox controls · check Commissions and both sticks in the Forge with a physical controller

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **03 · Action inventory**. The [inventory](INPUT_ACTIONS.md#xbox-controls) now also records the pad paths and separates simulated checks from source review. |
| Current session | **04 · Xbox controls**. In the yard LB/RB highlight Workshop, Commissions, Collection and [Menu](../start-menu.ts). A selects and B cancels. Walk up to use a station. The Forge draws only selected parts on the dark board. In Stock and inspection the right stick turns the model immediately while the left stick moves focus. Simulated checks cover the header, menus, Forge, delivery, named restore and travel. |
| Separate task | [Forge tuning](FORGE_TUNING.md) connects Last Crossing and First Light to the measured sword. The [commission board](../commission-board.ts) tracks individual orders, saved drafts and paid stages. B keeps a selected preset and inertia is calculated. In the [Last Crossing demo](../README.md#commission-fights-in-the-development-build), delivery starts the final and both replies appear automatically. Campaign progress stays at 04. |
| First action | Serve a fresh [development build](../README.md#xbox-controls-in-the-development-build) over localhost or HTTPS in a desktop browser. With a physical Xbox controller close the journal, press RB once and A for Commissions. Press B to close. Press LB and A to open Menu, then RB for Controls. Follow the [hardware check](INPUT_ACTIONS.md#physical-controller-check), including walking to Forge, keeping a selected Design specs preset with B, opening Stock and turning the sword while moving the highlight to the next row. |
| Outstanding checks | The cloud machine had no physical pad. Check stick drift, repeat timing, diagonals, trigger feel and prompt legibility from playing distance and record device, browser and results separately from the [automated results](DEVELOPMENT_LOG.md). Laptop performance also remains unmeasured. |
| Next after verification | **05 · Walking**. Once the controller check passes, update this table and stop. Start 05 by tracing the grid route and look-ahead in `first.ts` and the segment checks in `yard.test.ts`. |

The development build uses Q/E and Z/C for the two menu rows and arrows or WASD for the grid. On Xbox use the left stick or D-pad for focus and the right stick for scrolling outside weapon views. LT/RT switch Stock items. Hold X to zoom with LT/RT in Stock or pan with the left stick. Full inspection uses LT/RT directly for zoom. B exits in one press. The save keys, timed stage controls and Performance mode are unchanged. Release assets and the live site are unchanged. Use this branch or verify the change has merged before resuming from `main`.

The [character roles](GAME_DESIGN.md#roles-in-early-england) and [desktop-only scope](GAME_DESIGN.md#desktop-only) are design updates. Phone playability is outside the release checks. Session 04 still needs its hardware check.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Lady Mara orders **Last Crossing** for her brother, the river guard captain. The playable brief and River Gate gift contact still use the old title. | When updating patron text, align [the brief](../career.ts), [gift contact](../gifts.ts) and [fixture](../career-fixture.cjs). Check active and archived orders after reload. Preserve `mara`, trust and referral history. Revisit the [Iven referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) in Session 10. |
| Commission fights | [Last Crossing and First Light](../commission-fights.ts) use the finished blade at delivery and in Collection. Open `/last-crossing.html` for the automatic final. Collection, regular careers and `/first-light.html` retain manual playback. The [eight experimental commissions](../encounters/README.md) keep separate rewards. | Run the [commission board test](../commission-board.browser.test.cjs) and [Mara browser test](../mara-demo.browser.test.cjs) and compare both Counterattack runs in the [tuning notes](FORGE_TUNING.md). Check controller and sound on hardware. |
| Combat | The knight keeps its action buttons. The bindings moved to Menu → Controls. The simulated opening knife landed X, Y and RT hits. The keyboard, mouse, toolbar, practice and inventory checks also passed. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | The [workshop UI](../workshop-ui.css) shares three painted sheets with the journal. Menu requests fullscreen for the entire document. Browser policy can require mouse or keyboard activation. | See `graphics.test.cjs` and the [1280 × 720 laptop check](CAMPAIGN_ROADMAP.md#performance-check) before adding a room. |
| Economy | On new measured orders an introduction requires the requested parts and handling as well as strong on-time work. The fight result never changes payment. All eleven simulation suites passed. | Review [patron tests](../patrons.test.ts) and [calibration](../forge-specs.test.ts). Run `npm run test:sim`. |
| World Map | Pad controls reach all twelve stops, the book and post. The simulated trip to Wulfhamstead survived pause, reload, resume and skip. | Check `atlas/map.js`, `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | The [menu suite](../menus.browser.test.cjs) covers header focus, trigger limits, cursor changes, Forge silhouettes and simultaneous rotation and navigation. E opens a nearby station once. The grid follows the current layout, including after a resize. Held A stays on the new screen. Disconnect or blur during grinding discards contact. A held RT on reconnect waits for neutral. | Keep the [menu](../menus.browser.test.cjs), input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
