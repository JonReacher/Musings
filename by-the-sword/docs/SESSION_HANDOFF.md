# By The Sword · Current handoff

## Resume Session 03 · Action inventory

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **02 · Workshop definition**. [River Gate](../riverGate.ts) supplies the layout, equipment and scene lifecycle. Walking and the journal use the same stations and career. The live layout and save format are unchanged. |
| Current session | **03 · Action inventory**. No implementation yet. |
| First action | Trace the Forge pin, journal button and E key through `first.ts`, `stations.ts` and `workshop.ts` into `atelier.ts`. Start `docs/INPUT_ACTIONS.md` with their bindings, focus and press, hold and release behavior. |
| Outstanding checks | No Session 02 blockers. The [moved Forge check](../workshop.browser.test.cjs) passed through reload. See the [log](DEVELOPMENT_LOG.md) for the build, simulations, saves and Chromium results. Laptop performance remains unmeasured. |
| Next after verification | **04 · Xbox controls**. Stop after 03 and update this table. |

In 03, cover keyboard, touch, pointer, dialogs and text entry. Record context and test status for each action. Remove sprint from walking, trial movement, stride and hints. Prove that one held press cannot confirm two screens.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Follow the progress table above. | Revisit the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) with the first playable checks in Session 10. |
| Combat | The knight uses the room anchor. Trial and inventory retests passed in 02. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | Assets, High rendering and Performance mode passed in software Chromium in 02. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | Economy simulations passed in 02. No balance change assigned. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Regional travel and gifts passed in 02. A paused journey survived the moved Forge check. | Check `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | No specific gameplay bug reported in this session. | Record reproduction steps, expected behavior and a failing check for the next report. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
