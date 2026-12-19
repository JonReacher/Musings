# By The Sword · Current handoff

## Resume Session 02 · Workshop definition

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **01 · Identity**. The game, gallery and setup links now use `by-the-sword/`. The old entry forwards on the same origin. |
| Current session | **02 · Workshop definition**. No implementation yet. |
| First action | Trace the River Gate spawn, station positions, walkable bounds, obstacles, equipment and room lifecycle in `first.ts`, `interior.ts` and `workshop.ts`. Identify where walking and journal access resolve the same station. |
| Outstanding checks | No Session 01 blockers. Local Chromium restored automatic and named saves before and after the move. Deployment is separate. |
| Next after verification | **03 · Action inventory**. Stop after 02 and update this table. |

Extract a River Gate workshop definition while keeping one career and the shared rules. Move a station in a test fixture and verify both walking and journal access. Leave the live layout unchanged.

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
