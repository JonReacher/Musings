# Career interfaces · save version 14

Read [the career update guide](MAKERS_MARK_CAREER_UPDATE.md) for package boundaries. Build from `makers-mark/` with `npm ci` and `npm run build`, then serve `dist/` on port 3000. Use `bash publish.sh` to refresh the checked-in JS and CSS when merging a release.

## Save ownership

The browser key remains `makers-career-v2`. Automatic and named saves use `career.ts`’s `saveVersion` (14). Load through `smithy.migrate(shop)` and `shift.init(shop)`. Existing finished items stay in `shop.items` even without stage data. The legacy field `shop.practice` counts ordinary nail work and still gates the signature. The separate practice saves are never read. Do not use them to seed careers.

All changes to a single work action belong in one save. Stage operations call the supplied synchronous `save(): void` themselves. Other operations below mutate in memory. The UI must save after the complete transaction, as in `main.ts` and `ledger.ts`. Browser storage failures leave a session-only game. There is no cross-tab locking.

## Forge stages for B, C and D

Import from `workpiece.ts`. The UI in `atelier.ts` owns interactions. The scorer receives a saved piece, frozen-in-time challenge values, and an input trace. It should never read the clock, random numbers, DOM or live shop state.

```ts
type Stage = 'hammer' | 'quench' | 'grind'
type Challenge = { difficulty: number, ceiling: number, minutes: number, stamina: number }
type Scorer<T> = (piece: Readonly<Workpiece>, settings: Readonly<Challenge>, trace: T) => StageResult
type StageResult = {
  score: number, reasons: string[], disposition: 'continue' | 'scrap',
  gradeCap?: number, valueFactor?: number
}
```

- `beginWork(shop, type, parts, stamp, count, save, order?: OrderRef): boolean` validates the entire request, reserves a serial ID per piece, deducts one charcoal and two units of the design material per piece, and saves before starting the timer. The UI submits one piece. Older pending groups retain their original challenges. Each entry in `shop.pending` has its own design, signature, stage, challenges and results. The group shares the interaction trace.
- `resolveStage(state, id, stage, score, trace, save): boolean` takes the **original** lead ID and stage captured when the interaction opened. Stale callbacks, wrong stages and insufficient stamina return false. Success applies costs, advances the calendar, records each result, moves survivors to the next stage or stock, then saves. Scrap consumes committed materials. Final stock retains the ID, design, material index, signature, results and optional commission reference.
- Return a score from 0 through 100 and diagnostic codes. Use `gradeCap` (0 Rough through 3 Masterwork) and `valueFactor` (0 through 1) to constrain quality and value. Each minimum survives subsequent stages. The existing skill ceiling also applies. The score alone does not change the grade.
- The live interactions use hammer, quench and grind scorers. The timed scorer is a test fixture.
- Resume from `shop.pending[0].stage` without calling `beginWork`. No partial input trace is restored. `remainingEnergy(shop)` returns total unresolved stamina. `abandon(shop, id, save): boolean` discards the active group without a refund.

## Time and inventory

- `shift.advance(state, seconds)` advances staff, deadlines, wages and shipment arrivals. `transactions.calendarMinute(shop)` counts minutes from day 1 midnight. New actions call `advanceWork(state, minutes)` with explicit costs and closed hours. Rest calls `advanceMinutes`. The compatibility wrapper `advance` converts seconds at 15 minutes per second. Queue entries store minutes. `init` migrates unmarked queues once. Only work and rest advance the calendar.
- `transactions.claimItem(shop, id)` removes a finished item and clears equipment, returning the item or null. `transferItem(shop, id, destination)` also appends it to a destination array. Never identify a finished item by the current row number across interactions.

## Patrons and regions

- `career.commission(state)` and village orders include `OrderRef` fields `patronId`, `orderId`, `regionId`. Village `id` remains the existing visitor index. Use `offers(state)` for all unlocked briefs and `acceptCommission(state,index)` once to collect the deposit and set a deadline. Letter IDs follow the career sequence and village IDs use a saved serial.
- `career.evaluatePatron(job, item, day)` returns acceptance, stage checks, feedback and the balance due using the item's proposed finish `f`. `career.deliver(state, trial, item)` claims the stocked item, changes local standing and returns updated career fields. Apply with `Object.assign(state, next)` and save. The archive includes the item snapshot and actual order IDs. `shift.deliver(state, order)` keeps transferred pieces in `shop.shift.deliveries`.
- In `transactions.ts`, `reputation(state, regionId)` and `changeReputation(state, regionId, delta)` use existing `shift.rep` for River Gate and `state.regions` elsewhere.
- `dispatchGift(state, itemId, patronId, regionId, fee, arrival)` takes an absolute calendar minute. It returns a sent shipment or null, claiming stock and charging the fee together. `advanceShipments(state)` marks arrivals through the shared clock. `answerGift(state, id, reply, delta): boolean` stores one reply and applies standing once. Call `settleGifts(state)` and `recordCommissionWork(state)` before serializing the complete action. The journal uses `mapEntry(state,action,save,render)`.

## Regression checks

Run `npm run test:sim`. With the local server on port 3000, run `node test.cjs` and the focused browser suites including `node regional-map.browser.test.cjs`. Browser fixtures remain outside the game bundle.
