# By The Sword · Campaign roadmap

**Build depth through work that people remember.** Walk inside a workshop, talk through illustrated popups and travel as one icon on the Twelve Kingdoms map. Aim for three playable workshops and cap the entire career at five. The first useful test needs only River Gate.

This plan covers future work on the [desktop-only game](GAME_DESIGN.md#desktop-only). See [what ships today](GAME_DESIGN.md#current-career--v014), the [design decisions](GAME_DESIGN.md#where-the-player-goes) and the [proposed integration rules](CAREER_INTERFACES.md#planned-campaign-interfaces). Room four and room five are spare capacity. An independent business, a new ruler or a workshop upgrade can change the same room.

## First playable check

Try these separately, in order, before investing in another workshop. Use fixtures for later prerequisites. Keep the successful checks as regressions in sessions 10, 16 and 21.

1. **One remembered sale.** Start with the [Lady Mara referral prompt](GAME_DESIGN.md#9-a-prompt-for-the-first-change). Iven mentions the sword she commissioned for her brother only if she recommended the smith. Verify that he offers the same job on the same terms either way, even after a reload.
2. **One illustrated conversation.** Open First Light from the journal with Iven's portrait, name, one line about the actual sale, terms and two actions. Choose “Review later”, reopen and accept. Leave one active brief with the same terms. Repeat at 1280 × 720 with the portrait unavailable and sound off.
3. **One trip.** Send the player's icon from Acworth to Wulfhamstead. Pause, close and reload, then resume or skip. Open Nell's destination panel once. Verify a single 204-minute charge for the 68 miles. With no purchases or wages due, stock, stamina and silver stay unchanged. Reopen her shop without repeating a charge or reward.
4. **One more bench.** After the [performance check](#performance-check), route to Bastards Reach. Use a test-only copy of the River Gate layout labeled “Cave forge”. Enter, finish an order and return. Fail the destination load deliberately and recover the last usable bench. Build the cave only once these checks pass.

Ask the player which sword Iven meant, why they traveled and what they intend to make next. If they cannot tell, improve the evidence, portrait or offer before commissioning more art.

## How to start a session

Use the branch containing this guide and the preceding tested work. Read the [current handoff](SESSION_HANDOFF.md) and use the following prompt. The number identifies a bounded task, with the prerequisite and stopping point in the same row. If a row is too large, split it at a testable rule and keep its remaining work in the handoff.

```text
In JonReacher/Musings, locate the By The Sword game by docs/CAMPAIGN_ROADMAP.md. Implement only the earliest unfinished numbered session in docs/SESSION_HANDOFF.md, starting with 01. Read its section, the relevant GAME_DESIGN.md and CAREER_INTERFACES.md sections, and the nearest test. Check the prerequisite in the integrated code and reuse existing behavior. Keep one active workshop, portrait conversations and player-icon travel. Preserve automatic and named saves, desktop controls and Performance mode. Prove the row's check, including reload, then stop. Update only affected interfaces and action coverage. Leave release bundles and deployment alone. Report revision, changed files, behavior, tests and results, remaining risks and the exact resume point. Update the handoff and development log.
```

Start with 01 · Identity and run in numerical order. Finish each row before advancing. Treat the portrait and travel checks as separate tasks within 10 if they have not already been prototyped. Include the Mara referral check in 10. Integrate changes to the same save, calendar, station or UI code one at a time. Start the next session from the tested revision, especially after a schema or path change.

### 01–05 · Shared workshop and controls

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 01 · Identity | Current release | Prepare the By The Sword title, game folder, links and assets. The parent Musings repository hosts other projects. Scope any dedicated repository move separately. Check old URLs and restores before changing paths. Keep the existing save keys on the same origin. A new origin needs explicit save transfer. Keep compatibility reads until migration is proven. |
| 02 · Workshop definition | River Gate | Extract the spawn, station anchors, walkable bounds, obstacles, equipment and room lifecycle from `first.ts`, `interior.ts` and `workshop.ts`. Keep shared rules and one career. Move a station in a test fixture and verify both walking and journal access without changing the live layout. |
| 03 · Action inventory | Known station actions | Trace keyboard and mouse actions, dialogs and text entry. Note existing touch shortcuts where present. Record context, binding, focus, press/hold/release and test status for every action in `docs/INPUT_ACTIONS.md`. Remove sprint from walking, trial movement, stride and hints. Prove one held press cannot confirm two screens. |
| 04 · Xbox controls | 03 | Implement the [controller checklist](#controller-checklist) using one Gamepad API input path. Complete an opening sale, save, restore, trial and map trip without mouse or keyboard. Separate simulated and physical results. |
| 05 · Walking | 02–04 | Keep the grid as fallback. Simplify visible segments, smooth corners within collision bounds and aim by distance along the route. Test doorways, all stations, manual takeover and low frame rates. Sample entire segments in `yard.test.ts` so longer steps cannot cut through walls. |

### 06–10 · River Gate on a modest laptop

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 06 · Sightlines | 05 and baseline views | In `village.ts` and `terrain.ts`, move the settlement far back. Expose the valley image through irregular trees hiding panorama joins. Compare gate, yard and forge views. Keep the playable boundary fixed. |
| 07 · Houses | 06 and the supplied image | Match the reference's silhouettes, rooflines and materials with a few reusable distant shapes. Check them at playing distance in Performance mode. If the image is missing, keep placeholders and continue independent work. |
| 08 · Cart roads | 06 and fixed settlement positions | Curve paired wagon ruts through worn soil, broken grassy centers and irregular edges. Blend into the distant scene. Check for texture repetition, flicker and obstructions. Roads outside the yard remain scenery. |
| 09 · Proficiency | 03–04 and [existing timing tests](SKILL_AND_TIMING_BASELINE.md) | Test the [proficiency curve](GAME_DESIGN.md#learning-the-rhythm) using saved stage settings in `workpiece.ts` and the same traces across levels. Compare novice through master, late misses and old pending work. Keep the cost of practice and route to recovery intact. |
| 10 · First integrated pass | 02–09 as available | Complete the first three [playable checks](#first-playable-check) with the shared controls. Measure the existing and changed River Gate on the same device. Test old saves and a failed first sword with keyboard and mouse, then with an Xbox controller. Record missing art or hardware checks before approving a second room. |

### 11–15 · Weapons worth collecting

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 11 · Provenance | Saved stage results | Preserve one item ID and versioned appearance through stock, handover and archive. Use separate deal IDs for later work. Check the same piece under the same light and retain old records with missing data. Compare [Enid’s two deliveries](SPECIAL_SWORDS.md#two-swords-for-lady-enid) after reload. Both pay. Only the eligible Masterwork earns a name. Verify that a stock sword, a routine order and a dagger each stay unnamed even at Masterwork. |
| 12 · Materials | 11 and current recipes | Extend material definitions without reindexing old stock. Compare two regional sources on one eligible design. Show one real difference in cost, fit or finish. Keep basic supplies obtainable. |
| 13 · Build a set | 11–12 | Name and display matched daggers. Reference and reserve actual items, preview individual and combined values, then dismantle. Test every way to remove a reserved member. No duplicate items or earnings. |
| 14 · Sell a set | 13 and patron verdicts | Try a commissioned pair and an unsolicited sword-and-dagger offer. Compare a collector's premium with a quartermaster's preference for consistency. Test [negotiation](GAME_DESIGN.md#negotiating-a-sale) below and at the reputation threshold. The same pair should pass at the original price and fall short at a higher one. Verify refusal leaves Stock and silver intact. Meet the higher standard, then quote, claim, archive and pay once. A missing member cancels the whole transaction. |
| 15 · Fit and rework | 09 and 14 | Explain why a sword with 80 hammer, 80 quench and 55 grind satisfies Mara but misses Tide Line. At 20:30 compare a Tier I grind ending at 22:00 with an extra pass ending at 07:45 tomorrow. Rework the weaker dagger from Session 14 and check it against the higher quote. Reuse the existing one-pass cap and separate lateness from quality. |

### 16–20 · People, trade and a reason to leave

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 16 · Conversations | 10 and 11 | Extend Iven's portrait component to the master, an outlaw and a merchant. Check [roles](GAME_DESIGN.md#roles-in-early-england), [portraits beside Iven](GAME_DESIGN.md#meeting-someone) and [distinct voices](GAME_DESIGN.md#writing-a-characters-voice). Choose one short reply based on an actual object. Verify art fallback, “Later”, reopening, input focus and one recorded decision. Keep personal trust separate from public standing. |
| 17 · Suppliers | 12 and 16 | Let a buyer introduce a local supplier after a good set sale. Unlock the same contact through regional trade. Mark it once on the atlas, meet the supplier through a popup, buy material and use it. Preserve ordinary trade when the supplier refuses. |
| 18 · Delayed news | 11 and 16 | Schedule one dated duel report on a completed First Light sale. Link it to an optional matching brief through “Because of”. Cross the due minute by work or rest. Reload at each boundary. Verify one standing effect and one follow-up. |
| 19 · Apprentice | 09, 15–18 | Try the [River Gate apprenticeship](GAME_DESIGN.md#river-gate-apprenticeship). Start with a week of nails and horseshoes, then daggers, word of mouth and spaced local jobs before the first sword commission. Let [the master](GAME_DESIGN.md#the-master-blacksmith) teach the [first upgrades](GAME_DESIGN.md#the-first-skill-upgrades) and gradually step back. Check his first commission and first sword remarks, a spoiled dagger, skilled early practice, quiet days and established saves. |
| 20 · Incident | 18–19 | Start with one disputed dagger sale. Present a warning, choices and known costs. Preserve the decision, creditor, ally and item evidence. Test later variants involving a suspect buyer or mercy only after that works. Use a fixture for departure. Keep live flight disabled until 21–22 can support it. |

### 21–25 · Exile, independence and royal work

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 21 · Cave forge | 02, 10 and 20 | Pass the stand-in workshop check. Build a compact cave with rock, reflected firelight, a pool, daylight at the mouth and reused stations. Enter via the atlas. Test the last usable bench after load failure and compare the same route and task against River Gate. |
| 22 · Outlaw economy | 12–17 and 21 | Recover from minimal possessions through paid scrap, repairs, knives and matched sets. Check the two-sword weekly supply and a paid trading trip from the cave without staff or a free daily bundle. Establish a smuggler contact and a reliable sword order. Prove survival without one mandatory buyer. Enable the story transition only after a full save, flight, recovery and sale. Test Open Career separately. |
| 23 · Loyalties | 18 and 22 | Introduce a legitimate merchant and a conflicting outlaw request. Compare a private deal with a witnessed one. Show who knows, which standing changed and how to repair it. Keep the cave viable. |
| 24 · Patrons | 14 and 23 | An outlaw captain introduces the smith to the Outlaw King after a discreet delivery to his band. A quartermaster offers army service based on a consistent military set. Decline either or both and continue trading. Keep castle entry unavailable until 25. |
| 25 · Castle armoury | 21 and 24 | Enter from the atlas after accepting a position. Distinguish issued stores from personal tools. Complete a military order and return to the cave without duplicating gear or resetting debts. Keep the courtyard a view through the window. |

### 26–31 · Staff, trade and politics

**Implemented ahead of Session 26** · The [six-person roster](GAME_DESIGN.md#workshop-assistants) already covers portraits, hiring, firing, independent work queues, stamina, general Smithing XP, reservations, daily wages and arrears. Start with the [staff simulation](../economy.test.ts) and [roster playthrough](../assistants.browser.test.cjs). Keep the [saved worker IDs](CAREER_INTERFACES.md#assistant-records). See the [handoff](SESSION_HANDOFF.md) for the next numbered session.

**Implemented ahead of Sessions 28–29** · Every assistant can take [player-directed trade trips](GAME_DESIGN.md#assistant-trade-trips). The stable starts empty. Paid horses and wagons, capacity by direction, reserved goods, prepaid purchases, road times, shared supplier stock and guaranteed returns are playable. Run the [trip simulation](../trade-trips.test.ts) and [browser check](../trade-trips.browser.test.cjs) before changing the shared clock or inventory. Preserve travel and routine work for all six when adding specialties.

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 26 · Teach a worker | 15 and the assistant roster | Preserve concurrent paid pickups from shared weekly stock. Train one refining specialty on a live order. Show reservation, wage, completion and a recoverable mistake. Repeat the double cancellation check with the live order, preserving its neighbor and the other assistants’ queues. Check specialty progression across sleep. |
| 27 · Reproduction | 13, 26 and attainable stage training | Require earned skills for full team coverage. Hiring all six alone grants no blade skills. Designate a personally made master and queue two patterns on one bench. One waits. Test unique IDs, skill-dependent copies, set assembly and unchanged throughput with extra patterns. Preserve personal forging. |
| 28 · Accounts | 14, 25–27 | Reconcile a sale, deposit, per-person payroll and arrears, assets, debt and committed expenses. Include owned horses and wagons. Track prepaid purchases and goods on the road without counting them again on return. Charge wages only once. Mara's 30 fee includes six already paid. Exclude sold blades and borrowed armoury stores from owned assets. Compare the quote with the ledger after reload. |
| 29 · Cargo and favors | 17 and 28 | Add [commission delivery](GAME_DESIGN.md#paid-assistants-and-trade-routes), check set members against the three-weapon limit and reload before handover and return. Compare local stock and a guaranteed assistant trip with a financed shipment under a fixed delay. Reuse existing road and return checks. Exercise profit, total loss, a named favor redeemed once and recovery with no silver. Keep commercial cargo out of gift correspondence. |
| 30 · Seasons | 18 and 29 | If a delay changes a real order, drive one embargo from saved seasonal outcomes. Show affected contracts before commitment. Compare split and uninterrupted work, expiry and replay. Do not rewrite past roads or accepted terms. |
| 31 · Kingdoms | 23 and 30 | Begin with independent flags. Test war demand, an alliance with separate flags and a union under one. Reject annexation by or of Bastards Reach. Keep all contacts, roads and historical journeys valid. Use map changes and reports. |

### 32–34 · Legacy and verification

| Session | Needs | Implementation prompt and stopping point |
| --- | --- | --- |
| 32 · Return | 11, 18 and 28 | Offer the reported sword or a lost half of a pair for buyback. Retain its ID, sale history and any [earned name](GAME_DESIGN.md#when-a-sword-earns-a-name). Test decline, purchase, a named debt, repayment and recombination without replaying the old premium. |
| 33 · Succession | 26–28 and 32 | Show the transfer and secure a recoverable snapshot first. Pass one tool, one famous blade and one liability to an heir. Check each hired assistant’s interrupted work, transport, cargo and wages, plus old marks. Link the first letter to the original decision and accept another job. |
| 34 · Integration | All integrated phases | Run the [release checks](#release-checks) below. Compare multiple seeds, patrons, a solo trade run, one assistant and several simultaneous buyers, sellers and couriers. Check deadlines, earnings after wages, weekly stock, equipment and one settlement per deal. Fix reproducible integration defects. Report what still needs human testing before expanding content. |

## Controller checklist

These are proposed Xbox defaults. The action inventory in 03 is the source for implementation and coverage. For every reachable action record the active screen, mouse, keyboard and controller paths, focus target, press/hold/release behavior, disabled state and test result. Audit the actual listeners and dialogs, including rarely used recovery paths. Add a row whenever a new interaction ships.

| Context | Suggested controls | Easy to miss |
| --- | --- | --- |
| Workshop | Left stick walks, right stick looks, press the right stick to recenter. A interacts, B stops a route, X opens inventory, Y opens journal. LB/RB highlight Workshop, Commissions, Assistants, Collection and Menu. A opens the highlighted category. LT focuses, RT interacts nearby. | No sprint. Leave left-stick click free. Cover label visibility, journal routes to secondary stations, posters, snacks, display and manual takeover. |
| Lists, popups and settings | Left stick or D-pad moves through the grid, right stick scrolls, A selects and B goes back. LB/RB change categories, LT/RT change pages. View opens the map. Menu opens Settings, Controls and Guide. Use RB/LB between tabs. | “Later”, long text, focus return, audio, graphics, fullscreen, help, pause, inaccessible choices, quantities, errors and explicit destructive confirmations. |
| Design and bench | LB/RB change families, LT/RT change slots, product or stock. Left stick or D-pad chooses styles or adjusts values, A selects. At hammer, select zone with D-pad and strike with RT, X corrects. A starts heating, RT quenches. Hold RT to grind, release to lift. X reworks a pass and A accepts it. Left stick adjusts angle, D-pad fine-tunes, X reworks, A accepts. | Trace a mark using step mode, choose finish, rotate and light the model, resume or scrap pending work. Never carry a held trigger into the next stage. |
| Stock, trials and trade | The right stick rotates the weapon while the left stick moves focus. A opens actions and B backs out. LT/RT zoom in the full viewer. In Stock, hold X with LT/RT to zoom. Hold X and use the left stick to pan a close-up. During the straw knight trial use X/Y/RT for Sweep/Rise/Drop and B to leave. Keep the bindings under Menu → Controls. | Equip, sell, smelt, refine, inspect, switch test piece, recognition trial, leave practice, buy, accept, release, deliver, gift and review a set. |
| Atlas and correspondence | D-pad picks stops, right stick pans, triggers zoom, A selects and B backs out one layer. Expose every travel action as a focusable button. | List all twelve towns, courier envelopes, satchel, journal, resume, skip, encounter replies, return to map and explicit room entry. |
| Management and saves | Use focusable actions, tabs and a pad-operable text entry option. | Hire, switch workers, queue, cancel, settle debt, confirm firing, rest, name, overwrite, load and delete slots. Extend to supplier offers, investment and succession. |

Verify dead zones, sensitivity, repeat delay, mixed devices, focus loss, disconnect during contact and reconnect with a button held. Only the active context consumes input. Give every player a visible way back. Simulated inputs verify dispatch. Check real trigger feel and legibility with a physical controller.

## Performance check

Use the same browser, machine, viewport, graphics preset, seed and save for each comparison. Record revision, CPU, GPU, RAM, OS, browser version, device pixel ratio, actual drawing-buffer size and input device. The [design target](GAME_DESIGN.md#a-modest-laptop-is-the-baseline) uses integrated graphics, WebGL 2, 1280 × 720 CSS pixels and **Performance**. Software-rendered browser tests are useful for correctness but cannot establish laptop performance.

1. Start cold at the yard gate with a stocked display and a sword-ready save. Inspect network requests. No cave, castle, unused portrait library or atlas imagery should be fetched for the opening walk. Record time to first controllable frame.
2. Walk gate → Trade → Forge → Display, turning toward the fire. Complete a fixed Tier I attempt using the [control trace](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest). Repeat three times warm. Report the 95th percentile frame interval and stalls separately for walking and each timed stage. Target at most 33.3 ms at the 95th percentile. Exclude intentional idle throttling and hidden tabs. Compare scores at different rendering speeds using identical input timestamps.
3. Time opening the portrait and atlas separately, cold and warm, until the first usable choice. Test missing artwork, muted sound, reduced motion, a resized desktop window and long text. Confirm the covered workshop stops drawing and no extra clock charge appears on return.
4. Cycle map → contact → workshop ten times. Once a second room exists, repeat across rooms. Record transferred bytes, retained textures, active listeners, render loops and memory where measurable. Investigate sustained growth after warmup, a stale scene after a late load or a doubled button press. Compare first and last runs.
5. Record results and device limits in the session handoff. Set loading and memory budgets from those measurements. If the frame target fails, reduce background draw calls, texture size and optional effects first. Preserve portrait text, distinct station silhouettes, workshop sounds and every interaction.

## Release checks

Verify the full career on desktop using both control schemes. Test with keyboard and mouse, then with an Xbox controller. Existing tests may also exercise touch input or phone widths. Phone playability is outside the release criteria.

Follow the [project setup](../README.md) and [focused test example](GAME_DESIGN.md#9-a-prompt-for-the-first-change). Run `npm run test:sim` and `npm run build`. Serve `dist/` on port 3000. Run `node test.cjs` plus affected browser suites for [map travel](../regional-map.browser.test.cjs), [staff](../delegation.test.cjs), [named saves](../shift.test.cjs), [graphics](../graphics.test.cjs), [hammer](../hammer.browser.test.cjs), [quench](../heat.browser.test.cjs) and [grind](../grind.browser.test.cjs). Add regressions for new rules to the routine checks.

Compare a new career with old and named saves, including interrupted travel, a pending stage and a reserved pair. Cross a day or season boundary with payroll, an order, a gift, cargo and a report due. Check the same balances, custody and history after reload. Test the Outlaw King, a royal army appointment and an independent smith remaining in the cave. Keep a recovery route from zero cash and stock. Record save growth over a long synthetic history.

In playtests, ask which earlier choice brought the buyer back, why the player chose a material and what they would change next. Track first attempt and first delivery separately. A script can establish that the career still works after many days. Only players can tell us whether the next commission still interests them.
