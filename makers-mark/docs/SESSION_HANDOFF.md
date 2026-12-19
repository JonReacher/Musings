# By The Sword · Current handoff

**Resume here.** The last integrated work visible at `0e2212c` (PR #33) added the campaign design guide. The playable game still lives in `makers-mark/` under The Maker’s Mark. This session added continuity docs only. No gameplay changes are pending in this checkout.

**Suggested next step for “continue By The Sword”** — Try the [Mara referral](GAME_DESIGN.md#9-a-prompt-for-the-first-change) before numbered session 01, as allowed by the [first playable check](CAMPAIGN_ROADMAP.md#first-playable-check). This is a proposal, not an approved release or rename. If a newer change already covers it, check the next unmet roadmap prerequisite.

In `career.ts`, delivery already records referral evidence. The offer text uses proof for the court, but Iven's First Light still uses its standard brief. Let Iven mention Last Crossing only with an archived Mara referral. Use `patrons.test.ts` to compare strong, rough, late and legacy records after reload. Check the journal, unchanged access and identical terms. Stop after the callback.

## Topics

| Topic | Last known state | Where to resume |
| --- | --- | --- |
| Campaign | Guide integrated. Referral callback open. | Start with the check above. Session 01 covers identity separately. |
| Combat | Straw knight trial passed during setup. No combat expansion assigned. | Review `trial.ts` and run `npm run test:trial` for trial changes. |
| Graphics | Workshop asset check passed during setup. No new benchmark recorded. | See `graphics.test.cjs` and the roadmap performance check before adding a room. |
| Economy | Economy simulations passed during setup. No balance change assigned. | Review `economy.test.ts` and `transactions.ts`. Run `npm run test:sim`. |
| World Map | Regional travel and gifts are present. The campaign trip is planned. | Check `regional-map.ts` and `regional-map.browser.test.cjs` before extending travel. |
| Bug Fixes | No specific gameplay bug reported in this session. | Record reproduction steps, expected behavior and a failing check for the next report. |

[Session starters and closeout](SESSIONS.md) · [History](DEVELOPMENT_LOG.md) · [Decisions](DECISIONS.md) · [Roadmap](CAMPAIGN_ROADMAP.md)
