# By The Sword · Sandbox roadmap

The [four-phase gameplay expansion](GAMEPLAY_EXPANSION.md) follows the numbered sandbox work. Phases 1–3 are implemented. See [professional identity](GAME_DESIGN.md#reputation-and-professional-identity) and the [comparison of seven histories](CAREER_PACING.md#phase-3-with-different-manufacturing-histories). Phase 4, living world and weapon outcomes, is pending. Preserve [earned trading rights and drawings](GAME_DESIGN.md#exploration-and-technical-discovery). Keep sandbox, expansion and UX numbering separate.

**Separate UX proposals:** [UX-01–UX-10](UX_ROADMAP.md) are discrete optional presentation/interaction improvements, *not* sandbox session numbers. Their linked visual examples are illustrative only. Preserve the existing gameplay roadmap while implementing them one at a time.

**Build a career the player will want to start again.** Personal smithing, the people who use each blade and the consequences of doing business drive play. Keep the existing [desktop controls](GAME_DESIGN.md#desktop-only), one active workshop, illustrated conversations and the Twelve Kingdoms atlas.

**Sessions 21–36 are complete by script.** See the [current handoff](SESSION_HANDOFF.md) for the laptop, physical controller and player checks that remain before expanding content.

## How to start a session

Read the [current handoff](SESSION_HANDOFF.md), [design](GAME_DESIGN.md#sandbox-career), [replayability tests](GAME_DESIGN.md#replayability-tests) and the relevant rules below. Follow the [session instructions](SESSIONS.md) for checks and closeout.

```text
Continue By The Sword in JonReacher/Musings. Inside by-the-sword/, check the current revision against docs/SESSION_HANDOFF.md and recent changes. Use the first unfinished active sandbox row in docs/CAMPAIGN_ROADMAP.md. Read its prerequisites in docs/CAREER_INTERFACES.md and the nearest tests. Preserve old careers. Compare different choices and a reload. Stop after the row’s checks, update the handoff and log, and report the exact next action. Leave generated release files to the workflow.
```

## Sandbox development

The [sandbox career](GAME_DESIGN.md#sandbox-career) is the development priority. **After Session 20, the sandbox sequence begins at 21 · Freedom at River Gate.** This replaces the old 21–34 plan, including the cave-first path. Older log entries use the retired numbering. The table describes development order. Players choose their own path.

Read [the handoff](SESSION_HANDOFF.md) for the first unfinished row and the [proposed interfaces](CAREER_INTERFACES.md#sandbox-interfaces) before changing shared state. Preserve active and named saves, input, existing items, staff and journeys. At every step, test the effect of a different choice and a reload. Add the smallest change that lets a player make a new decision at the bench. If a row needs multiple sessions, record the next unverified check under that same number.

### 21–25 · From the first sale to a living clientele

| Session | Needs | Implementation and stopping point |
| --- | --- | --- |
| 21 · Freedom at River Gate | 19–20 compatibility | Start a new open career with optional instruction. Earn, restock, advance skill, make and sell a signed weapon without completing a prescribed customer sequence. Decline an offer and continue working. Check a second route with lessons, a depleted shop and automatic and named restores. Preserve an existing apprentice mid-lesson and a saved incident decision. Stop at one workshop. |
| 22 · Customer network | 21 | Reuse established IDs and voices in a seeded [network](GAME_DESIGN.md#customers-and-introductions) shared by both starts. Give each of 150 buyers four distinct contacts, needs, means and tastes. Validate ties, alternate entry points and a route into all twelve towns. Save the network. Compare a reload and another seed. |
| 23 · Word of mouth | 22 and sale records | Let a credible acquaintance introduce one eligible contact. Revisit an earlier customer after a dead end. Compare good work, no evidence and a private sale. Resolve two introductions to one person without duplicate offers. Exclude past clients from first referrals. Show who spoke and why. |
| 24 · Requests and repeat work | 23 and 15 | Derive a brief from need, budget, knowledge and taste. Compare two buyers judging the same sword. Freeze accepted terms. A refusal leaves other work. A prior buyer can return with a changed constraint. Test that a fully served circle still generates demand. |
| 25 · A blade changes hands | 24 and 11 | Sell a signed weapon and follow a later owner through resale or inheritance. Show who paid, who carries it and why a new request arises. Verify one owner, separate deals, intact appearance and name, no extra smith payment on resale and unique IDs for copies. |

### 26–31 · Staff, trade and politics

| Session | Needs | Implementation and stopping point |
| --- | --- | --- |
| 26 · Regional markets | 24–25 | Give two regions different supplies and demand. Sell several similar blades in one market. Compare the next local quote with exporting or changing the design. Check recovery, restocking, transport cost and a viable fallback when a route closes. Honor agreed terms. |
| 27 · Independent lives | 25–26 and 18 | Resolve one off-screen activity using an owner’s means, plans, the actual blade and witnesses. Let independent rules produce a report, offer, resale or repair. Hold the seed fixed and change one cause. Verify a different consequence, a safe quiet outcome and one settlement across work, sleep, travel and reload. |
| 28 · Replayability and scale | 22–27 | Run the [replayability comparisons](GAME_DESIGN.md#replayability-tests) on the full roster. Fix dead ends and repetitive orders. Check multiple seeds, reach across towns, repeat demand after serving everyone, save growth, time to advance a day and input responsiveness. Keep the results in the log. |
| 29 · Accounts and investment | 26–28 | Reconcile fees net of deposits, payroll, prepaid stock, horses, wagons, debt and cargo once. Use retained earnings to secure a material source or equipment upgrade. Demonstrate a changed quote or design on the next order. Compare a wealthy specialist and a solo smith who declined the investment. |
| 30 · Specialists and patterns | 29 and 13 | Train one worker on a real order. Test a recoverable mistake and cancellation beside another queue. Once skills cover the stages, reproduce a personally forged pattern in limited numbers. Two patterns share one bench. Each copy spends real materials and labor and earns its own ID. Keep personal forging valuable. |
| 31 · Cargo and favors · [Verified](DEVELOPMENT_LOG.md#2026-12-23--31--cargo-and-favors) | 29–30 and 17 | Add [commission delivery](GAME_DESIGN.md#paid-assistants-and-trade-routes), capacity for sets and deadline checks at handover. Compare ordinary trips with financing a shipment. Test profit, delay, total loss, recovery at zero silver and one favor redeemed once. Keep commercial cargo separate from gifts. |

The [six assistants](GAME_DESIGN.md#workshop-assistants), [personal and staff journeys](GAME_DESIGN.md#assistant-trade-trips) and shared stock already work. Reuse the [saved worker IDs](CAREER_INTERFACES.md#assistant-records), queues, wages and reservations. Run the [staff](../economy.test.ts), [roster](../assistants.browser.test.cjs), [trip simulation](../trade-trips.test.ts) and [trip browser](../trade-trips.browser.test.cjs) checks when touching these systems.

### 32–36 · Influence, legacy and verification

| Session | Needs | Implementation and stopping point |
| --- | --- | --- |
| 32 · Allegiance and influence · [Verified](DEVELOPMENT_LOG.md#2026-12-23--32--allegiance-and-influence) | 27–31 | Let competing customers, including nobles and outlaws, approach through existing ties. Compare a witnessed deal with a private one. Show the affected promise and a way to repair trust. Try sponsorship or financial backing that changes who sees the work. Decline every affiliation and continue independently. |
| 33 · Seasons and kingdoms · [Verified](DEVELOPMENT_LOG.md#2026-12-23--33--seasons-and-kingdoms) | 26–27 and 32 | Have a regional conflict change material access and demand. Verify an embargo affects a real order. Compare split time with uninterrupted travel. Test an alliance and a union. Preserve settled terms, old roads, standing and the independent borders of Bastards Reach. |
| 34 · Return · [Verified](DEVELOPMENT_LOG.md#2026-12-23--34--return) | 25, 27 and 29 | Offer the reported sword or a lost half of a pair for buyback. Retain its ID, sale history and any [earned name](GAME_DESIGN.md#when-a-sword-earns-a-name). Test decline, purchase, a named debt, repayment and recombination without replaying the old premium. |
| 35 · Succession · [Verified](DEVELOPMENT_LOG.md#2026-12-23--35--succession) | 29–31 and 34 | Show the transfer and secure a recoverable snapshot first. Pass one tool, one famous blade and one liability to an heir. Check each hired assistant’s interrupted work, transport, cargo and wages, plus old marks. Link the first letter to the original decision and accept another job. |
| 36 · Integration · [Verified by script](DEVELOPMENT_LOG.md#2026-12-23--36--integration) | All integrated phases | Run [release checks](#release-checks) and repeat [replayability tests](GAME_DESIGN.md#replayability-tests) through a prosperous late career and a fresh start. Compare multiple seeds, patrons, a solo trade run, one assistant and several simultaneous buyers, sellers and couriers. Check deadlines, earnings after wages, weekly stock, equipment and one settlement per deal. Fix reproducible integration defects. Report what still needs human testing before expanding content. |

### Optional workshops

River Gate can sustain a whole career. A cave in Bastards Reach or a castle armoury can offer different work through access, reputation, resources or a contract. Each is optional. A player can refuse, return home or work independently. No incident, departure or second room unlocks the customer simulation.

When testing another workshop, use the [performance check](#performance-check) and the [room lifecycle](CAREER_INTERFACES.md#keep-the-journey-encounter-and-forge-distinct). Begin with a stand-in, enter voluntarily, finish an order, return and force an entry failure. Recover the last usable bench. Preserve one inventory, paid reservations and a single active room. Test recovery on scarce supplies at the cave and separate issued from personal stock in the armoury. No second room is currently approved.

## River Gate history and regression checks

Sessions 01–20 document the foundation already built. Keep the outstanding hardware checks for 09–10 visible. Use the rows below for regression coverage. For new work use the [sandbox sequence](#sandbox-development).

## First playable check

The first three checks cover existing behavior. The fourth applies only to a future [optional workshop](#optional-workshops).

1. **One remembered sale.** Check the saved referral in [patron tests](../patrons.test.ts). Iven mentions the sword Lady Mara commissioned for her brother only if she recommended the smith. Verify that he offers the same job on the same terms either way, even after a reload.
2. **One illustrated conversation.** Open First Light from the journal with Iven's portrait, name, one line about the actual sale, terms and two actions. Choose “Review later”, reopen and accept. Leave one active brief with the same terms. Repeat at 1280 × 720 with the portrait unavailable and sound off.
3. **One trip.** Send the player's icon from Acworth to Wulfhamstead. Pause, close and reload, then resume or skip. Open Nell's destination panel once. Verify a single 204-minute charge for the 68 miles. With no purchases or wages due, stock, stamina and silver stay unchanged. Reopen her shop without repeating a charge or reward.
4. **One more bench.** After the [performance check](#performance-check), route to Bastards Reach. Use a test-only copy of the River Gate layout labeled “Cave forge”. Enter, finish an order and return. Fail the destination load deliberately and recover the last usable bench. Build the cave only once these checks pass.

Ask the player which sword Iven meant, why they traveled and what they intend to make next. If they cannot tell, improve the evidence, portrait or offer before commissioning more art.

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
| 20 · Incident | 18–19 | Start with one disputed dagger sale. Present a warning, choices and known costs. Preserve the decision, creditor, ally and item evidence. Test later variants involving a suspect buyer or mercy only after that works. Use a fixture for departure. Keep the fixture isolated. Preserve the saved agreement without forcing a move. |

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

Compare a new career with old and named saves, including interrupted travel, a pending stage and a reserved pair. Cross a day or season boundary with payroll, an order, a gift, cargo and a report due. Check the same balances, custody and history after reload. Verify lifelong independent play at River Gate. Test accepting and refusing each available workshop and patron opportunity. Keep a recovery route from zero cash and stock. Record save growth over a long synthetic history.

Run the [replayability comparisons](GAME_DESIGN.md#replayability-tests). In playtests, ask which earlier choice brought the buyer back, why the player chose a material and what they would change next. Track first attempt and first delivery separately. A script can establish that the career still works after many days. Only players can tell us whether the next commission still interests them.
