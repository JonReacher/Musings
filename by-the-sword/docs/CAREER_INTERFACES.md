# Career interfaces · save version 14

See [the original career plan](MAKERS_MARK_CAREER_UPDATE.md) for v14 package boundaries and [planned campaign interfaces](#planned-campaign-interfaces) for future work. Build from `by-the-sword/` with `npm ci` and `npm run build`, then serve `dist/` on port 3000. The [release workflow](../README.md#publishing) runs `bash publish.sh` on pushes to `main`.

## Save ownership

The browser key remains `makers-career-v2`. Automatic and named saves use `career.ts`’s `saveVersion` (14). Load through `smithy.migrate(shop)` and `shift.init(shop)`. Existing finished items stay in `shop.items` even without stage data. The legacy field `shop.practice` counts ordinary nail work and still gates the signature. The separate practice saves are never read. Do not use them to seed careers.

All changes to a single work action belong in one save. Stage operations call the supplied synchronous `save(): void` themselves. Other operations below mutate in memory. The UI must save after the complete transaction, as in `main.ts` and `ledger.ts`. Browser storage failures leave a session-only game. There is no cross-tab locking.

## Session 19 · First Morning and the apprenticeship

Only a new game creates [`shop.apprentice`](../apprenticeship.ts). Leave it absent on existing automatic saves, named saves, prototype collections and isolated older careers. Keep version 14. The required `morning` steps are welcome, nails and pay. New careers start with two hardwood, no other stock and no relics. Each response commits the six lesson ore, batch or sale with its new step. Reload during the work timer repeats only the uncommitted batch. The counter `shop.practice` still controls signing.

- The first sale starts `training` at `tools`. Count three personal nail batches including the one sold, and use `shoes` for the four horseshoes. The next sleep opens the fuel explanation, then the player makes charcoal through `ref0`. The introduction leads to `hammer`. Another sleep opens `quench`, followed by `grind`. The last successful pass clears `training`. Only actual sleep advances the two rest steps. A save already past the first sale keeps its existing route and earned flags.
- `sectionsDone` stores the number of consecutive successful sections per unfinished lesson. `passSection` rejects a duplicate or out-of-order section. Save the next section or stage together with each award. The journal and Forge cannot jump ahead during guided work. Hold invitations until training ends.

- `toolDays` contains the first three distinct days of personal tool work, and `shoes` records personal horseshoe production. Edwin uses four actual shoes from `shift.goods`. His visit does not touch the village order amounts, career count, trust or guild points.
- `first` and `second` record the first two completed practice edges at the wheel. `sale` freezes the first qualifying public dagger’s ID, stamp and day. Stock, Inventory and a public set sale share this check. Wren’s private pair, gifts and smelting give no public credit. Preserve legacy `replacement` evidence for lesson eligibility. Neither acceptance nor failure supplies a blank.
- `invite` runs in the save boundary after workshop changes. `invitation` can hold Edwin’s shoes or one of patron indices 0, 1 and 2. Zero is a valid invitation. Only acceptance makes an active letter. `commission(state)` may return undefined. After refusal or closure `nextDay` is the earliest possible approach. Late knives stay in the delivery count. Subtract `lateKnives` only when checking the story sequence and referrals. `firstLightDelivered` restores normal offers, village access and Aldith’s order.
- The first sword reservation records its ID and day. `swordInvitation` and `swordDelivery` record separate days. Private remarks queue at acceptance and first sword resolution. Consume each once when shown. Both replies leave the spent materials consumed.
- `apprentice.forged` stops the first-weapon directions on completion, including a stock sword made before a dagger. Older careers with a recorded first dagger already meet the goal. The directions read existing tool days, stock, lessons and travel without separate route state.
- The `hammer`, `quench` and `grind` flags add five levels to the corresponding timing calculation at reservation, capped by the existing curve. The grade ceiling, costs and paid timings stay fixed. The [simulation](../apprenticeship.test.ts) checks all three windows. The [browser check](../apprenticeship.browser.test.cjs) exercises interruptions, deposits, deferred visits and replies.
- `daggerWait` checks days and tool work. `nextLesson` checks the three practice flags separately so the lessons open before the first dagger. The [Forge](../atelier.ts) offers missing lessons in place of the purchase. [Reservation](../workpiece.ts) checks again before allocating an ID or spending supplies. Careers with a completed or lost first dagger can take the new lesson voluntarily. Prior releases without an apprenticeship record keep their existing flow.

## Session 20 · The disputed sale

- [Delivery](../career.ts) creates one optional [`incident`](../incident.ts) alongside the first new paid **The working knife** receipt in an apprenticeship. Its ID uses the deal serial. Resolve `itemId`, `orderId` and `dealId` together against the Osric dagger in `archive`. The earlier public sale in `shop.apprentice.sale` can come from an assistant. Its ID belongs to the introduction. Never reconstruct a warning from an old archive, the day, standing or trust.
- An absent `decision` leaves the warning open. [The conversation](../incident-ui.ts) shows the dated payment at handover, excluding the earlier deposit. `choosePlan` checks the displayed receipt and terms again and stores the choice, day, creditor, debt, ally and any required quantities once. Save immediately. Reading the plan, including from Collection, is free. Automatic and named saves keep version 14.
- These obligations depend on future departure. Leave the purse, staff accounts, supplies and travel untouched. The [test fixture](../campaign-fixture.ts) refuses unfinished work or personal travel, takes a recovery snapshot, preserves the roster and [transport reservations](#trade-trips), and checks supplies again before packing the actual graded units in a test copy. Keep live flight disabled through the stand-in workshop check and until Session 22 proves recovery.

## Forge stages for B, C and D

Import from `workpiece.ts`. The UI in `atelier.ts` owns interactions. The scorer receives a saved piece, frozen-in-time challenge values, and an input trace. It should never read the clock, random numbers, DOM or live shop state.

```ts
type Stage = 'hammer' | 'quench' | 'grind'
type Challenge = {
  difficulty: number, ceiling: number, minutes: number, stamina: number,
  timing?: { version: 1 | 2, fraction: number }
}
type Scorer<T> = (piece: Readonly<Workpiece>, settings: Readonly<Challenge>, trace: T) => StageResult
type StageResult = {
  score: number, reasons: string[], disposition: 'continue' | 'scrap',
  gradeCap?: number, valueFactor?: number, stockLeft?: number[]
}
```

- `beginWork(shop, type, parts, stamp, count, save, order?: OrderRef & { request?: Request }, draft?: Plan, source?: string): boolean` validates the entire request, reserves a serial ID per piece, deducts one charcoal and the [family’s bar count](GAME_DESIGN.md#recipe-book) per piece, and saves before starting the timer. The UI submits one piece. A billet replaces two Tier I bars. The full stamina check and the 40% hammer, 30% quench and 30% grind charges use the same `forgeCost` total. Older pending groups retain their original challenges. Each entry in `shop.pending` has its own design, signature, stage, challenges and results. The group shares the interaction trace.
- New challenges save the [fraction of the mastered interval](SKILL_AND_TIMING_BASELINE.md#session-09-proficiency) at reservation. Version 1 covers existing reservations and all new daggers. Version 2 covers new swords, axes, polearms and maces. It scales the near-hit limit, quench partial credit and lift penalties by the saved fraction up to 0.55. Both use the design’s hammer pattern, a 4,400 ms heat sweep and a 3,200 ms wheel sweep. Both the dialog and scorer read the saved challenge. Missing `timing` keeps the original tier-only hammer and ceiling-based heat and wheel settings. Leave pending and held groups intact through migration, named restore and bench changes. Any future change to the interpretation of a stored fraction needs its own timing version.
- New wheel challenges save `wideWheel: true` alongside the timing curve. This sets the full gold span to 20 gauge units for the bevel and 20 times the saved fraction for Lift. Without the flag the original 10-unit spans still apply, including rework. Only the lesson uses the bronze cutoff for advancement. Paid work retains graded scoring.
- `resolveStage(state, id, stage, score, trace, save): boolean` takes the **original** lead ID and stage captured when the interaction opened. Stale callbacks, wrong stages and insufficient stamina return false. Success applies costs, advances the calendar, records each result, moves survivors to the next stage or stock, then saves. Scrap consumes committed materials. Final stock retains the ID, design, material index, signature, results and optional commission reference.
- Return a score from 0 through 100 and diagnostic codes. Use `gradeCap` (0 Rough through 3 Masterwork) and `valueFactor` (0 through 1) to constrain quality and value. Each minimum survives subsequent stages. The existing skill ceiling also applies. The score alone does not change the grade.
- The live interactions use hammer, quench and grind scorers. The timed scorer is a test fixture.
- Resume from `shop.pending[0].stage` without calling `beginWork`. No partial input trace is restored. `remainingEnergy(shop)` returns total unresolved stamina. `abandon(shop, id, save): boolean` discards the active group without a refund.

### Measured work

[Forge specs](../forge-specs.ts) stores the patron’s optional `request` on the brief. A request includes the four requested part IDs, an intent and target values. At reservation, a new sword or mace gets a separate `plan` with its own intent and values. The four values are length (cm), mass (kg), balance (cm) and inertia about the hand (kg·m²). See [measurement conventions and tests](FORGE_TUNING.md).

The grind result’s optional `stockLeft` records the signed error for each final pass in base, centre and tip order. Completion writes `finished.values` and `finished.temper`. These fields are optional on version 14. Resume old work as saved. Avoid reconstructing a plan for earlier pieces. Delivery copies the request, measurements, actual promise and referral flag into the archive. On a new measured order, `strong` still sets trust and standing. Use `referral` for the introduction because fit matters too. Playback reads the archive without changing the career.

## Time and inventory

- `shift.advance(state, seconds)` advances staff, deadlines, wages and shipment arrivals. `transactions.calendarMinute(shop)` counts minutes from day 1 midnight. New actions call `advanceWork(state, minutes)` with explicit costs and closed hours. Rest calls `advanceMinutes`. The compatibility wrapper `advance` converts seconds at 15 minutes per second. Queue entries store minutes. `init` migrates unmarked queues once. Completed journeys call `advanceMinutes` once in `arrive`, using [road miles](../atlas/roads.ts). The route preview uses the same duration. Skipping animation keeps the charge.
- [Local supply](../supplies.ts) derives the allowance and emergency dagger inputs from [forge and refining costs](../smithy.ts). Read missing or expired `shop.market` as a full week. Reserve metal or fuel with payment. Use `buySupply`, `buyBillet` or `forage` in [shift](../shift.ts) for personal work. `collect` stores price, quantity, good and week on the selected assistant’s queue. Credit on completion. `cancelAssignment(state,index,person)` refunds a waiting purchase and returns capacity only in the same week. Legacy wood gathering can finish.
- [Market](../market.ts) checks the last completed stop, basket, quote minute and purse again before checkout. `marketVisit` and `supplierVisit` hold the completed journey count for the last basket and supplier lot. Opening a contact or sleeping in place cannot renew stock. Only charcoal bought at Wulfhamstead counts toward Nell’s introduction. See [supply checks](../supplies.test.ts).
- `transactions.claimItem(shop, id)` removes a finished item and clears equipment, returning the item or null. `transferItem(shop, id, destination)` also appends it to a destination array. Never identify a finished item by the current row number across interactions.

### Assistant records

The [roster](../assistants.ts) uses stable IDs and keeps save version 14. Call `shift.init(shop)` before using `worker(shop, person)`. Mira reads and writes the existing `shop.helper`, `helperXP`, `energy`, `shift.debt` and `shift.queue` in place. Only the original queue needs the legacy seconds conversion. The obsolete `shop.assistant` player selector stays false.

The first hire of `aldwin`, `hild`, `godric`, `edith` or `leofric` creates `shop.shift.staff[id]` with `hired`, `xp`, `energy`, `debt` and `queue`. Absent entries are available for hire. Portraits and the journal selection stay outside the save. Save once after a successful `hire`, `fire` or `payArrears`. Firing clears employment only when both the queue and debt are empty. Keep the record for rehiring.

Pass the assistant as the last argument to `delegate`, `assign`, `collect` and `cancelAssignment`. Existing callers default to Mira. All queues reserve from shared stock. [Shift](../shift.ts) advances them together, records graded lots in finish order and pays wages in roster order. Session 26 can add specialty progress per person. Session 28 should read wages and arrears from these same transactions. See [economy](../economy.test.ts) and [browser checks](../assistants.browser.test.cjs).

### Trade trips

- [Transport](../trade-trips.ts) uses optional counts at `shop.shift.stable.horse` and `.wagon`. Each starts at zero. Only `buyTransport` increases ownership. `stable(shop)` derives free transport from active queue heads. Every trip reserves one horse. A load above two lots on either leg reserves a wagon as well, except that a horse can carry three weapons alone. Count worn daggers in the return load. A wagon holds ten lots per leg. Never release equipment through an extra counter on reload.
- `tripQuote(state, person, town, counts)` takes lot counts keyed by the offers at that market. [The planner](../trip-dialog.ts) shows each price, both loads, the clock and any blocking reason. `dispatchTrip` requotes before spending. It requires an idle, paid hire and a free horse even at Acworth. Reserve the sale goods, exact weapon IDs, purchase money and stamina together. Use `journeyMinutes` for both legs and charge mixed Acworth orders to the same weekly allowance as local pickups. Preserve the player’s `travel`, visit counters and gift `shipments`.
- The first queue entry carries the remaining minutes and a `trade` record with the town, miles, wagon use, lines, quoted totals and actual weapon records. Regular jobs can wait behind it. Removing this head on return frees the equipment. `finishTrip` adds stock, billets and proceeds once, runs the public dagger sale check and keeps the latest summary in `shop.shift.receipts[person.id]`. The calendar processes returns through midnight before paying wages. See [split-time checks](../trade-trips.test.ts) and [reload in Chromium](../trade-trips.browser.test.cjs).

## Patrons and regions

- First Light at count 2 uses the archived `mara` / Last Crossing sale with `referral === true`. The accepted brief freezes that line. Loading a saved Mara letter or receipt corrects her old title while keeping its identifiers and history.
- [Practice](../apprentice-ui.ts) supplies a plain dagger challenge without a paid workpiece. The [anvil](../hammer-ui.ts) uses full credit from `inspect` on each zone. The [wheel](../grind-ui.ts) uses `inspectPass` at 100 for each section. [Heat treatment](../heat.ts) uses the career viewer, clock, bands and ideal `score`. Dismissal restores the viewer and current design. A miss, timeout, interruption or replay grants no new benefit.
- The [master’s panel](../station-lesson.ts) and conversations share `loadPortrait`. Each pose loads on demand with a fallback to the original master, then to text. **From ore to sale** reads live supplies and progress without modifying them.
- [Conversation](../conversation.ts) takes the speaker, portrait key, place, message, heading, terms, primary action, optional second action and back button, and return control. Artwork loads only when opened. The journal and commission board both use `introductionFor` to check the archive for a recommendation. They call `meetPatron` to reveal Last Crossing, First Light or Second Watch. It checks the current day, offer and letter before accepting through `acceptCommission`. Nell opens the existing Woolford post or trades charcoal.
- The journal’s `askMaster` reads the current work and next step. Its action can navigate to a station or open a patron conversation. Asking for advice makes no change to the save, skill or offer.
- For First Light, `verdict` records the handover and `promise` holds the reply for a successful patrol. A surviving scout reports a loss without Iven’s praise. The report reads the delivery snapshot and never awards or reverses standing or a referral.
- [JourneyLog](../atlas/roads.ts) keeps the destinations and optional underway journey. On arrival in Wulfhamstead or in Hrafnaburh with an introduction, `pendingVisit` stores the kingdom alongside the completed stop until the player responds. On map entry only a matching pending visit opens. Other away arrivals open the standard market. At rest the map always shows the current trade action or the completed basket. `marketVisit` is the completed stop count at checkout. Acworth keeps local Trade and only Wulfhamstead carries Nell’s billet or counts toward her introduction. Replaying history grants nothing. Old v14 journeys need no new data.
- `career.commission(state)` and village orders include `OrderRef` fields `patronId`, `orderId`, `regionId`. Village `id` remains the existing visitor index. Use `offers(state)` for all unlocked briefs and `acceptCommission(state,index)` once to collect the deposit and set a deadline. Both use saved serials. Existing version 14 letters keep their IDs.
- `active` is the current patron. `otherBriefs` holds other accepted letters. `shop.forgeOrder` explicitly selects a letter or village order by ID. Null selects stock. Older saves without this field default to the active patron. [Commission selection](../career.ts) moves the selected reserved group into `shop.pending` and stores the others in `shop.held`. [Switching](../commission-work.ts) never re-reserves the stock. Check all groups before releasing a letter. Accepting a commission credits its silver deposit only. Never submit another order’s reserved item.
- A commission’s optional `draft` stores parts and applied specs until reservation. A new design derives inertia from its first three settings. Finished inertia includes the smith’s draw and the distribution of metal removed by grinding.
- `career.evaluatePatron(job, item, day)` returns acceptance, stage checks, feedback and the balance due using the item's proposed finish `f`. `career.deliver(state, trial, item)` claims the stocked item, changes local standing and returns updated career fields. Apply with `Object.assign(state, next)` and save. The archive includes the item snapshot and actual order IDs. `shift.deliver(state, order)` keeps transferred pieces in `shop.shift.deliveries`.
- In `transactions.ts`, `reputation(state, regionId)` and `changeReputation(state, regionId, delta)` use existing `shift.rep` for River Gate and `state.regions` elsewhere.
- `dispatchGift(state, itemId, patronId, regionId, fee, arrival)` takes an absolute calendar minute. It returns a sent shipment or null, claiming stock and charging the fee together. `advanceShipments(state)` marks arrivals through the shared clock. `answerGift(state, id, reply, delta): boolean` stores one reply and applies standing once. Call `settleGifts(state)` and `recordCommissionWork(state)` before serializing the complete action. The journal uses `mapEntry(state,action,save,render)`.

### Contacts and dated reports

These v14 fields are optional. Leave them absent on older saves. The [contact](../contacts.test.ts) and [patrol](../patrol.test.ts) checks round-trip the state between actions.

- [Wren](../contacts.ts) takes an uncommitted dagger ID and the guard the player saw. `demonstration` records the reply and shop minute. Only the first reply adds to `trust.wren`. Both the demonstration and the quote exclude reserved set members. A quote holds no stock. At confirmation `sellPair` rechecks the matching IDs, parts, grades and values before claiming either piece. `pairSale` holds both actual pieces, the paid quote, time and deal ID separately from patron deliveries. Its members share a deal number from the same sequence as commissioned and set sales. Collection reads both snapshots directly from the receipt. Restoring a save checks these physical IDs when recovering the serial counter. The sale leaves court progress and active briefs alone.
- `supplier` records who introduced Wulfric, when and why. Wren checks the original deal ID. Nell checks the first and last purchases in `woolfordTrade`. The [atlas](../atlas/map.js) projects the single saved introduction onto Hrafnaburh. A personal purchase requires a completed stop with no trip underway. Closing the visit saves the transaction with the cleared arrival. In [contacts](../contacts.ts), both personal purchases and prepaid assistant orders use `orderLot` to check the quote, funds and stock for that day. `ironPurchase` stores the last purchase minute. A supplier order counts at dispatch. The assistant brings the goods home on return. Charcoal and wrought iron use stock indices 1 and 4. No courier entry is created.
- The [handover](../career.ts) schedules one [patrol](../patrol.ts) for the first new First Light sale with identifiable fittings. It freezes both IDs, the sale minute, the due minute and the [same duel result as playback](../sword-bout.ts). The original sale retains its payment, trust and standing. The clock settles the report before each midnight visitor check and at the end of the advance. An absent `patrol.standing` means pending. A number, including zero, is the actual applied change.
- Second Watch (index 9) is available while that report is settled and incomplete. The accepted letter freezes its cause, four matching part IDs and preferred finish. Delivery saves the report ID on the new receipt and the new order ID on `patrol.completed`. Count this delivery for the archive and serials but exclude it from the first four story steps. [Because of](../patrol-ui.ts) follows the report to the original order ID **and** item ID. Collection displays the physical ID when available. New pieces carry `appearanceVersion: 1` for the current part, finish, wear, measurement and mark conventions.

## Workshop definition

`main.ts` passes [River Gate](../riverGate.ts) to `workshop` alongside the existing career and shop. The [definition](../room.ts) owns no save data. Tools earned through trade, stock, staff, the clock and pending work stay on the same shop. Loading an automatic or named save starts at the gate, including during a paused map journey.

- [Stations](../stations.ts) have stable IDs, labels, journal buttons and desk tabs. The straw knight runs a trial. A room supplies an equipment entry for each available station. Its `at` point drives the label and proximity check, `stand` is the walking destination and `obstacle` is an optional footprint. Pins and journal buttons both call `go`. Manual interaction and walking arrivals use the same station handler.
- [`navigation(room)`](../walking.ts) uses the union of the floor rectangles and excludes fixed and equipment obstacles with 0.22 m of player clearance. Coordinates are in metres. Rectangles give the minimum and maximum X, then minimum and maximum Z. `free` tests a point. `clear` checks a complete segment, including overlaps between floor rectangles.
- `route(x,z,tx,tz)` returns the stops after the start, ending at the exact stand, or an empty array if unreachable. `follow` advances by distance and reports the position, metres traveled and remaining, look-ahead point and arrival. The active walk and any trial item it targets belong to the room. Manual takeover or reload discards that walk.
- `firstPerson` owns one camera, renderer, animation loop, resize observer and set of input and audio bindings. The definition's `mount` builds the room and returns its frame update, exhibit, optional trial and disposal hooks. Hiding the workshop for the viewer suspends the loop. A permanent exit calls `dispose()`, releases the scene and bindings and signals late model loads to discard their results. The shared object viewer keeps its own resources.

See the [action inventory](INPUT_ACTIONS.md) for bindings, focus and confirmation behavior, the [yard checks](../yard.test.ts) for routes and the [moved Forge browser check](../workshop.browser.test.cjs) for station access. Switching between workshops remains planned.

## Controller input

[gamepad.ts](../gamepad.ts) samples one standard pad per animation frame. [controller.ts](../controller.ts) routes each frame to the foremost dialog, map, gallery, viewer, desk or first-person controls. The selected widget can register a handler keyed by its dialog or shadow root in `padHandlers`. A null sample releases control and interrupts active pad contact. A lift commits only a matching pad hold. Keep timing and scoring in the stage modules.

[Focus navigation](../pad-focus.ts) compares the unscrolled positions of visible enabled controls and keeps the intended column across uneven rows. Menu focus uses the left stick and D-pad repeat. The right stick scrolls long menus. The atlas and timed work retain their own input. Give the current category in `.categoryBar` the `.lit` class. Use [a spread](../journal.ts) for two related pages and keep page jumps free of transactions. In the Forge the secondary row selects a part, product or stock entry. Keyboard and controller navigation share the same buttons. [Menu tests](../menus.browser.test.cjs) check device changes, focus and responsive layouts.

In the yard, LB/RB cycle the header buttons. Only A activates the highlighted heading. The first-person handler uses nearby equipment and leaves route selection to pins and journal actions. The [Menu button](../start-menu.ts) uses the shared dialog and the same category bar as the journal. Its Controls table lists device bindings in one place. Keep the sticky header outside the scrolling content. [Workshop styles](../workshop-ui.css) reuse the [ledger materials](../guild.css). The Fullscreen API targets the document root so the current game, dialogs and canvas stay together.

In Stock and the full viewer, route right-stick motion to the model and left-stick movement to focus in the same frame. B exits directly. LT/RT browse Stock unless X is held for zoom. In the full viewer the triggers always zoom. Hold X to pan a close-up with the left stick. After panning, wait for the stick to center before moving focus. Keep the yard's level-view action and heat's continuous turn in their own scopes.

Reuse the existing actions and give a replacement button a stable ID when it should retain focus. In [pad-dialog.ts](../pad-dialog.ts), `confirmAction` and `nameSave` run their callbacks only after acceptance. The pad uses in-page dialogs. Existing native prompts and both storage keys remain available. Setting work aside closes the active stage and returns to the journal with the current reservation intact. See [Xbox controls](INPUT_ACTIONS.md#xbox-controls) and the [browser check](../gamepad.browser.test.cjs).

## Planned campaign interfaces

These are implementation constraints for [By The Sword](GAME_DESIGN.md#where-the-player-goes). The sections above describe v14. No new save fields or runtime APIs ship with this plan.

### Keep the journey, encounter and forge distinct

| Fact | Reuse today | Extension and failure check |
| --- | --- | --- |
| Workshop in use | [Workshop definition](#workshop-definition) and River Gate | Keep a single career when adding a second room. Verify recovery at the last usable bench after a failed destination load. |
| Journey | `atlas/roads.ts` defines towns, roads and `JourneyLog`. `atlas/map.js` restores stops, persists progress and handles arrival. | Preserve `travel.destinations` and `underway` (target, progress, paused). Distinguish a new visit from a resumed trip and from replaying history. Preserve the seat key `Bastards Haven` under the realm label Bastards Reach. A kingdom, settlement, courier region and active workshop can have different IDs. |
| Contact | `workshop.ts` renders patron briefs and `welcomeVisitor`. `ledger.ts` supplies village orders. `regional-map.ts` owns the map dialog and courier panel. | Reuse a single portrait component with speaker, artwork reference, message, source, terms and valid actions. Keep each existing eligibility rule in its owner. The village visitor's Smithing 30 gate must not hide the apprentice's master or Iven’s earlier brief. |
| Decision | `career.ts` owns offers and handovers. `shift.ts` owns village orders. `transactions.ts` transfers items and standing. | Revalidate the displayed terms and target on confirmation. Record an outcome with its cause in the same save. The journal can reopen an unresolved request or read a receipt. Rendering, focus and dismissing never accept a deal. |

1. **Depart.** Save the chosen destination and resumable progress. Use one player icon. Show the arrival time before departure. Charge the journey at arrival, including a skipped trip. Keep frame ticks, reopening and reading free. Use the same calendar for couriers and commercial cargo.
2. **Arrive.** Natural completion, skip and reduced motion use the same guarded action. Commit one completed stop and any pending arrival encounter together. `record` also rebuilds old journeys on load, so keep rewards and new popups out of that replay. An intermediate road junction is not a visit. Reload before, during and after an arrival panel, then revisit the same town on a later trip.
3. **Meet.** Give only the topmost dialog input. Pause travel for an encounter and retain a deliberate player pause. Return focus to the invoking control. Ignore stale or held confirmations. Defer incoming messages during timed work. A missing portrait leaves the text, terms and actions intact.
4. **Enter.** Check access and safe work state before swapping environments. During a timed action, defer entry. For unresolved work, offer resume or explicit abandonment at its original bench. Never destroy pending work on travel. Keep the last usable workshop ID until the destination can start. On a failed load offer retry or restore that workshop, without replaying the arrival, charging twice or exposing two inventories. A confirmed story departure needs a recoverable snapshot and a usable destination first.

When adding room entry, dispose the departing workshop and reuse the object viewer. After ten round trips between workshops, one press should still open exactly one station.

### Preserve the evidence

- **Deals.** Available patron offers share the next provisional letter ID. Acceptance advances the serial, including when a later release frees the stock. For historical callbacks use a completed deal and its item IDs. Give new encounters and later deals distinct durable identities. Never infer a referral from present trust or reconstruct missing memories from an old save.
- **Sets.** Retain one physical ID per weapon. Reference member IDs and reserve them once. Check all direct sale paths (`atelier.ts`, `workshop.ts` and `commission-board.ts`), smelting, gifts, equipment, village matching and patron delivery. Validate every member, reservation and quote before the first mutation. Move all pieces, clear equipment, archive the member snapshots and post one payment in a single action. A stale member or repeated click must leave the remaining stock and balance alone.
- **Trade.** Keep supplier knowledge, availability and regional standing distinct. `gifts.ts` reads `state.shipments` as gift letters. Keep commercial cargo separate, settling through the shared calendar. Preserve old introductions, weekly supply reservations and the emergency forage action. Reserve staff, horses, wagons and individual items through the return leg under the [assistant rules](GAME_DESIGN.md#paid-assistants-and-trade-routes).
- **Craft.** Freeze the versioned timing settings in the pending challenge. Allow legacy challenges to finish under their stored costs and old timing rules. UI and scorer must use the same values. No new charge on resume.
- **Restores.** Exercise automatic and named saves through the actual load path. Preserve earned access, prior stock, active orders, queues and journeys. Missing optional fields default safely. A storage failure must never be reported as a durable handover.

## Regression checks

Run `npm run test:sim`. With the local server on port 3000, run `node test.cjs` and the focused browser suites including `node regional-map.browser.test.cjs`. Browser fixtures remain outside the game bundle.

## Session 11 · Provenance

`appearanceVersion: 1` identifies the signed item’s render fields. `appearance` reads the same fields on legacy records. `origin` retains the original forge day and commissioning IDs. `naming` checks the saved occasion, grade, individual scores and previous use. Only an accepted handover writes `honor` or `unnamed`, `firstOwner`, `dealId` and a dated `history` entry. `restoreSerials` protects old IDs across stock, queues, gifts and archives.

## Session 12 · Materials

`shop.billets` maps source IDs to whole bundles and defaults to empty. The optional final `source` in `beginWork` reserves one matching bundle per piece in place of two bars. `material` remains the existing index. Smelting returns ordinary metal.

## Session 13 · Build a set

`shop.sets` holds a serial, name and exactly two member IDs per entry. `reserved` derives membership from this list. `assemble` rejects duplicate or committed members and clears equipment. `dismantle` removes only the reservation. A missing member can still be released.

## Session 14 · Sell a set

`acceptPair` stores one optional `pairOrder`. `quoteSet` checks both unique members, current reservations, group standing or accepted terms and buyer fit. `sellSet` rechecks the quote before either claim. One action updates stock, silver, regional standing and `setSales`. `collection` exposes both item snapshots sharing one deal ID. Each receipt carries the price once.

`memberWeight` returns kilograms for the card and quote. It reads `finished.values[1]` on a measured sword and falls back to `stats[4]` on daggers and legacy designs. A changed mass invalidates an outstanding quote.

## Session 15 · Fit and rework

`fitReport` reads `evaluatePatron` for the selected brief. `finishTime` and `forecast` use the same closed hours as `advanceWork`. `resolveGrind` retains optional `edgePasses` on stock with an unused pass. `stockPass` and `reworkStock` use the original challenge and `appraise` to update one piece in place. The player pays half the saved grind time and stamina rounded up. The extra pass gives no XP. The dated history records the section and both scores. A fresh quote is required after a change.
