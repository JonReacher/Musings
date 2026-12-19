# By The Sword · Current handoff

## Resume Session 09 · Proficiency · compare saved stage settings on the same traces

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **08 · Cart roads**. Sessions 06–08 opened the view from the Forge, set six homes beyond the fence and curved paired wheel marks through the meadow. See the [matched views](river-gate/README.md) and [scenery check](../scenery.browser.test.cjs). |
| Xbox controls | **04 · Accepted**. The owner confirmed the Xbox actions on `main` are as intended. Simulated input passed the opening sale, trial, named save, restore and travel. The [physical controller checklist](INPUT_ACTIONS.md#physical-controller-check) remains available for playtesting. No controller changes are requested. |
| Current numbered session | **09 · Proficiency**. Compare the [proposed windows](GAME_DESIGN.md#learning-the-rhythm) at 0, 10, 25, 40 and 50 Smithing levels over the requirement. Preserve the design tier, quality ceiling, cost of practice and recovery. No timing changes have started. |
| First action | Read the [repeatable playtest](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest) and inspect the saved challenges in [workpiece.ts](../workpiece.ts). Before tuning, run `npm run test:sim` and record the same Tier I control trace at Smithing 12, 37 and 62. |
| Checks | The matched Performance views, both panorama joins, wheel spacing, camera movement and reload passed. The [yard suite](../yard.test.ts) passed 2,896 footing samples, road clearances and 160 station routes. For 09 compare late misses and pending work from older saves. Laptop frame intervals and physical controller feel remain unmeasured in Cloud. |
| Separate task | [Forge tuning](FORGE_TUNING.md) connects Last Crossing and First Light to the measured sword. The [commission board](../commission-board.ts) tracks individual orders, saved drafts and paid stages. B keeps a selected preset and inertia is calculated. In the [Last Crossing demo](../README.md#commission-fights-in-the-development-build), delivery starts the final and both replies appear automatically. |

The development build uses Q/E and Z/C for the two menu rows and arrows or WASD for the grid. On Xbox use the left stick or D-pad for focus and the right stick for scrolling outside weapon views. LT/RT switch Stock items. Hold X to zoom with LT/RT in Stock or pan with the left stick. Full inspection uses LT/RT directly for zoom. B exits in one press. The save keys, timed stage controls and Performance mode are unchanged. Sessions 06–08 changed the scenery in the development build. The playable boundary, workshops and release bundles are unchanged.

The [character roles](GAME_DESIGN.md#roles-in-early-england) and [desktop-only scope](GAME_DESIGN.md#desktop-only) are design updates. Phone playability is outside the release checks.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Lady Mara orders **Last Crossing** for her brother, the river guard captain. The playable brief and River Gate gift contact still use the old title. | When updating patron text, align [the brief](../career.ts), [gift contact](../gifts.ts) and [fixture](../career-fixture.cjs). Check active and archived orders after reload. Preserve `mara`, trust and referral history. Revisit the [Iven referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) in Session 10. |
| Commission fights | [Last Crossing and First Light](../commission-fights.ts) use the finished blade at delivery and in Collection. Open `/last-crossing.html` for the automatic final. Collection, regular careers and `/first-light.html` retain manual playback. The [eight experimental commissions](../encounters/README.md) keep separate rewards. | Run the [commission board test](../commission-board.browser.test.cjs) and [Mara browser test](../mara-demo.browser.test.cjs) and compare both Counterattack runs in the [tuning notes](FORGE_TUNING.md). Check controller and sound on hardware. |
| Combat | The knight keeps its action buttons. The bindings moved to Menu → Controls. The simulated opening knife landed X, Y and RT hits. The keyboard, mouse, toolbar, practice and inventory checks also passed. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | [River Gate](river-gate/README.md) has a blended valley, three house designs and cart roads painted into the terrain. The [workshop UI](../workshop-ui.css) still shares three painted sheets with the journal. Fullscreen can require mouse or keyboard activation. | Run [scenery](../scenery.browser.test.cjs) and [graphics](../graphics.test.cjs) on the served build. Compare with `fbd3ec7` on the [same laptop](CAMPAIGN_ROADMAP.md#performance-check) in Session 10. |
| Economy | On new measured orders an introduction requires the requested parts and handling as well as strong on-time work. The fight result never changes payment. All eleven simulation suites passed. | Review [patron tests](../patrons.test.ts) and [calibration](../forge-specs.test.ts). Run `npm run test:sim`. |
| World Map | Pad controls reach all twelve stops, the book and post. The simulated trip to Wulfhamstead survived pause, reload, resume and skip. | Check `atlas/map.js`, `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Walking | A grid diagonal could cross the shed wall despite two free endpoints. Movement now checks full segments and fades camera sway near obstacles. No room or save layout changed. | Check [the doorway](../yard.test.ts) in both directions. Start a journal walk and interrupt it with movement, turning, Escape or B. Reload at the gate. |
| Bug Fixes | The [menu suite](../menus.browser.test.cjs) covers header focus, trigger limits, cursor changes, Forge silhouettes and simultaneous rotation and navigation. E opens a nearby station once. The grid follows the current layout, including after a resize. Held A stays on the new screen. Disconnect or blur during grinding discards contact. A held RT on reconnect waits for neutral. | Keep the [menu](../menus.browser.test.cjs), input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
