# By The Sword · Current handoff

## Resume Session 01 · Identity — rename The Maker’s Mark to By The Sword

| Progress | Current state |
| --- | --- |
| Last verified numbered session | None. The [design guide](GAME_DESIGN.md) and [roadmap](CAMPAIGN_ROADMAP.md) landed in PR #33 at `0e2212c`. |
| Current session | **01 · Identity — not started.** The game still uses `makers-mark/`. Only the session documentation has changed. |
| First action | Inventory the current title, folder references, incoming links and assets. Test the old game URL and automatic and named save restores before changing paths. |
| Outstanding checks | All Session 01 checks remain open. No known blocker. |
| Next after verification | **02 · Workshop definition**. Stop after 01 and update this table before handing off. |

Prepare the new title, game folder, links and assets within Musings. Keep existing save keys on the same origin and retain compatibility reads. Verify old and new links and restore pre-rename saves after reload. Update documentation and setup paths if the folder moves. A repository move is separate work. Changing origin would require explicit save transfer.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Follow the progress table above. | Revisit the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) with the first playable checks in Session 10. |
| Combat | Straw knight trial passed during setup. No combat expansion assigned. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | Workshop asset check passed during setup. No new benchmark recorded. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | Economy simulations passed during setup. No balance change assigned. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Regional travel and gifts are present. The campaign trip is planned. | Check `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | No specific gameplay bug reported in this session. | Record reproduction steps, expected behavior and a failing check for the next report. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
