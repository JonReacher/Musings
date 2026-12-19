# By The Sword · Current handoff

## Resume Session 04 · Xbox controls

| Progress | Current state |
| --- | --- |
| Last verified numbered session | **03 · Action inventory**. [Input actions](INPUT_ACTIONS.md) records bindings, focus, availability, press, hold, release and test status. Walking and knight movement have one speed each. Held confirmations no longer activate the next screen. |
| Current session | **04 · Xbox controls**. No gamepad implementation yet. |
| First action | Read the [inventory](INPUT_ACTIONS.md#three-ways-to-reach-forge) and [controller checklist](CAMPAIGN_ROADMAP.md#controller-checklist). Trace how `first.ts` and `workshop.ts` select the active controls. Start one Gamepad API path and test a simulated A press at Forge, including a held button as the desk opens. |
| Outstanding checks | No Session 03 blockers. Build, simulations, [held input](../input.browser.test.cjs), [Forge routes](../workshop.browser.test.cjs), [hammer to heat](../hammer.browser.test.cjs), trial and reload checks passed. See [log](DEVELOPMENT_LOG.md) for limits. Physical controller and laptop performance remain untested. |
| Next after verification | **05 · Walking**. Stop after 04 and update this table. |

In 04, complete an opening sale, named save and restore, trial and map trip using only the controller. Include text entry and destructive confirmations. Keep keyboard, pointer and touch working. Record simulated and physical results separately.

Follow all numbered [roadmap](CAMPAIGN_ROADMAP.md) rows in order. Resume incomplete work at the first outstanding check. Use the [closeout rules](SESSIONS.md#finish-a-session) to advance.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Follow the progress table above. | Revisit the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) with the first playable checks in Session 10. |
| Combat | The knight uses one movement speed. Assessment, practice and the inventory retest passed through reload in 03. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | Assets, High rendering and Performance mode passed in software Chromium in 03. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | Economy simulations passed in 03. No balance change assigned. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Keyboard tab changes keep the travel journal open. Pause, nested panels, gifts and reload passed in 03. | Check `atlas/map.js`, `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | Held Enter could open and close a dialog. Escape could exit both gallery and desk. Both now stop at one layer. | Keep the input and workshop regressions when adding controller actions. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
