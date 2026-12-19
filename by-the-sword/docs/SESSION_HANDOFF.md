# By The Sword · Current handoff

## Resume Session 06 · Sightlines · capture River Gate before moving the settlement

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **05 · Walking** (`e69bd59`). [Routes](../walking.ts) skip unnecessary waypoints, round clear corners and aim 1.35 m ahead. [Yard](../yard.test.ts) passed 160 station routes, including slow frames and doorway crossings. [Workshop](../workshop.browser.test.cjs) passed manual takeover, B, Escape, mid-walk reload and the moved Forge. |
| Xbox controls | **04 · Accepted**. The owner confirmed the Xbox actions on `main` are as intended. Simulated input passed the opening sale, trial, named save, restore and travel. The [physical controller checklist](INPUT_ACTIONS.md#physical-controller-check) remains available for playtesting. No controller changes are requested. |
| Current numbered session | **06 · Sightlines**. Move the settlement farther back and reveal the valley through irregular trees that hide the panorama joins. Keep the [playable boundary](../riverGate.ts) fixed. No scenery work has started. |
| First action | Before editing [village.ts](../village.ts) or [terrain.ts](../terrain.ts), build and serve the [development game](../README.md#development-loop). Capture gate, yard and Forge views in Performance mode at 1280 × 720. Record the camera positions, angles and graphics settings for the same views after the change. |
| Checks | Compare the three views, check for visible joins and repeat the [yard checks](../yard.test.ts). Laptop frame rates and physical controller feel remain unmeasured in Cloud. |
| Separate task | [Forge tuning](FORGE_TUNING.md) connects Last Crossing and First Light to the measured sword. The [commission board](../commission-board.ts) tracks individual orders, saved drafts and paid stages. B keeps a selected preset and inertia is calculated. In the [Last Crossing demo](../README.md#commission-fights-in-the-development-build), delivery starts the final and both replies appear automatically. |

The development build uses Q/E and Z/C for the two menu rows and arrows or WASD for the grid. On Xbox use the left stick or D-pad for focus and the right stick for scrolling outside weapon views. LT/RT switch Stock items. Hold X to zoom with LT/RT in Stock or pan with the left stick. Full inspection uses LT/RT directly for zoom. B exits in one press. The save keys, timed stage controls and Performance mode are unchanged. Session 05 left the release bundles unchanged.

The [character roles](GAME_DESIGN.md#roles-in-early-england) and [desktop-only scope](GAME_DESIGN.md#desktop-only) are design updates. Phone playability is outside the release checks.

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
| Walking | A grid diagonal could cross the shed wall despite two free endpoints. Movement now checks full segments and fades camera sway near obstacles. No room or save layout changed. | Check [the doorway](../yard.test.ts) in both directions. Start a journal walk and interrupt it with movement, turning, Escape or B. Reload at the gate. |
| Bug Fixes | The [menu suite](../menus.browser.test.cjs) covers header focus, trigger limits, cursor changes, Forge silhouettes and simultaneous rotation and navigation. E opens a nearby station once. The grid follows the current layout, including after a resize. Held A stays on the new screen. Disconnect or blur during grinding discards contact. A held RT on reconnect waits for neutral. | Keep the [menu](../menus.browser.test.cjs), input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
