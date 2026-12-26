# Career pacing

Aim for at least eight to ten hours of active play to build Smithing 100 and, separately, full renown at River Gate. Mastery above 100 continues into the [100-hour sandbox](GAME_DESIGN.md#sandbox-career). A profitable smith should still have reasons to change designs, customers and markets. These timings are hypotheses for a fresh career. No human playthrough has been timed.

## First blade

Levels 1–12 cost 20 XP each. Levels 13–30 cost 30 XP each, levels 31–70 cost 50 XP each and every subsequent level costs 155 XP. Manufacturing grants the same XP as before. Deliveries pay for the next materials and can introduce another customer.

| Smithing | 5 | 7 | 10 | 20 | 30 | 40 | 50 | 70 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cumulative XP | 100 | 140 | 200 | 480 | 780 | 1,280 | 1,780 | 2,780 | 7,430 |

### Phase 3 with different manufacturing histories

[Run the comparison](../identity.test.ts) with `npm run test:sim`. In world 22, three [workshops](../identity-fixture.ts) made and sold 24 signed Tier I Masterworks with 95 at every station. Each began measurement at 10:00 on day 32 with Smithing 150, 15,180 XP, 1,000 silver, identical stock, 100 River Gate standing and 216 overall recognition. The fixture supplies the veteran’s standing, XP, materials and stamina, pauses mail during manufacture and equalises cash afterward. It quotes the same two pieces with recovered demand.

| Manufacturing history | Sword / axe renown | Sword / axe cash bid | Personal requests by family¹ | Distinct personal customers | Collector offers |
| --- | --- | --- | --- | ---: | ---: |
| 24 swords | 216 / 0 | 105 / 31 | 38, 9, 19, 2, 5, 1 | 41 | 33 |
| 24 axes | 0 / 216 | 85 / 38 | 14, 17, 21, 8, 10, 1 | 47 | 31 |
| Four of each | 36 / 36 | 97 / 35 | 17, 16, 13, 10, 11, 1 | 42 | 27 |

¹ Sword, axe, polearm, dagger, mace, knife. All three received 105 total offers in 180 days, including village and named work. Collector offers are a subset of personal requests. For this measurement each day uses the real midnight draw. The test clears unsigned work between samples so answers, declining a job or a full board cannot bias the next day. These numbers measure exposure, not income or the wait in a normal playthrough.

The second comparison follows all six single-family histories and the varied workshop for 90 days each in worlds 21–28. Each history received 411 offers across its eight runs. The specialists averaged 22–24.4 distinct personal customers per world and the generalist averaged 24.1. Each specialty drew more personal requests for its weapon than the generalist. None exceeded 55% of personal requests across the eight worlds. Knife requests are uncommon among personal visitors in these mature workshops. The mill letter is counted separately.

A change of direction also works late. After 74 swords, selling 22 personal Masterwork axes shifted both specialties to axes. The smith retained sword mastery and the full sword premium. Two ordinary axe sales alone cleared the unfamiliar-work discount in a separate run.

**Player check.** Try both starts. Keep three places occupied, then compare the variety in the fourth after a run of similar jobs. Record the first unfamiliar enquiry, repeat buyer, referral, rare lot and barter. Try declining a collector and timing a switch when a merchant runs out of demand. Check whether variety, difficulty and the value of learning multiple families feel worthwhile over a long career.

### Phase 2 with a limited purse

The [exchange test](../discovery.browser.test.cjs) gives a Smithing 12 independent smith 120 silver on a day when Acworth receives copper wire. A Brackenford charter, knife drawing and wire cost 36, 22 and 18, leaving 44. The same smith with 40 silver could buy the drawing and wire or pay for the road. In the test the drawing was readable immediately. The Forge offered just the starting pair until Smithing 50, then added one specific blade. The test supplies silver and changes XP to isolate access. It does not time the earnings or practice.

For a human comparison record the first new market, the cost or sponsor, cash carried, drawings awaiting skill and any shipment passed over. Check that an independent smith and an apprentice can finish a first blade before spending silver at an exchange.

### Phase 1 with ordinary arrivals

The [economic simulation](../foundation.test.ts) started independent seed 42 with six ore, no silver and Osric’s single order. Deliver 30 nails, sell three loose batches, buy seven ore including the final-lot charge, make six more batches and sleep. Refining, signing and forging yielded a saleable knife on day two with **60 unsold nails**. A full local market can tie up most of the smith’s iron. The [browser journey](../foundation.browser.test.cjs) checks the refusal after reload, a paid job in a saturated market and a separate Wulfhamstead sale.

An additional comparison used 512 independent careers with seeds 0–511. Decline Osric’s offer and advance one day. Of those smiths, 335 still had an empty board. Give their counterparts the 30 nails, hand them over and advance one day. Of these, 192 received new work and 85 heard from Edwin. This isolates the effect of a receipt without adding production time or XP.

In 48 established careers after one paid knife, 29 received nothing the next day. Twelve days produced 18 distinct combinations of patron letters and 66 referrals that cited Osric’s knife. These are deterministic comparisons with supplied skill and standing. For a human check, track both openings for seven days. Record silver at closing, loose batches, declined work, days without visitors, the next affordable purchase and any forced wait.

### Controlled comparisons

The [independent](../freedom.test.ts) and [guided](../apprenticeship.test.ts) progression tests schedule specific qualified buyers to isolate XP, deadlines and payouts. The independent smith can still reach 141 XP with four nail orders and one horseshoe order. An apprentice can use the two bars from Nell’s trip for a signed knife before dagger skill. A player cannot rely on this sequence of orders.

## First offers

The [pacing simulation](../pacing.test.ts) uses three minutes per weapon to exercise the saved clock. It budgets zero time for other actions. It supplies designs, materials and refreshment money, raises Endurance immediately and delivers the highest training tier to Osric. The last column models the earliest qualifying request assuming a customer writes immediately. Live milestones wait for received enquiries. A real smith also needs to discover suitable parts.

| Tier | Minimum Smithing | Regional standing | Target | Weapons | Day | Modeled time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| II | 50 | 15 | 1h 30m | 40 | 18 | 2h 00m |
| III | 70 | 30 | 3h | 71 | 33 | 3h 33m |
| IV | 80 | 50 | 5h | 109 | 52 | 5h 27m |
| V | 100 | 85 | 8h or later | 172 | 84 | 8h 36m |

Use the higher of River Gate renown and the buyer’s regional standing. A polearm can require more Smithing than the tier floor. The [family difficulty](../craft.ts) still controls grades, timing and how long a design teaches. At Smithing 50, for example, a Tier II dagger has difficulty 25 and can already reach Fine. Study spare weapons at Smelt to find parts. Keep the required fitting and use another slot for the upgrade. Named letters and matching orders also respect the higher-tier gates. Accepted terms and already learned fittings survive an upgrade.

## Fast routes and controls

Run `npm run test:sim` from `by-the-sword/`. The pacing suite checks the release rules using the actual training, reservation, completion, order, payment, calendar and restore code. The fast routes compare all five tiers across six families after the routine opening. They prioritize either maximum tier still granting XP or minimum stamina with the higher tier breaking ties. They provide stock, start at Endurance 2, buy refreshments as needed and sleep when the next piece is too expensive. Perfect stage scores isolate the progression rules. Days count from day one. These are tested routes, without a claim that every possible calendar schedule was optimized.

| Route | Published `2b63212` | Suggested curve and weekly cap | Tuned build |
| --- | --- | --- | --- |
| Smithing 100, highest available tier | 6 weapons by day 10 | 85 by day 67 | 172 by day 84 |
| Smithing 100, cheapest stamina first | 10 weapons by day 7 | 135 by day 49 | 228 by day 83 |
| Renown 100, repeated village tools with unlimited stock | 34 deliveries by day 36 reached 101 | 100 by day 103 | 110 deliveries stopped at 10 |
| Renown 100, Osric’s plain blade | 50 weapons by day 19 | 50 qualifying two-point handovers at minimum, no earlier than day 50 | 190 knives by day 68, Smithing 57 |

In an archived run of `2b63212` with seed 23, routine work reached Smithing 70 on day 4. With every diagram supplied, successive handovers to Osric opened Aldith’s Tier II, III, IV and V offers after 1, 2, 3 and 6 weapons on days 5, 6, 7 and 10.

The first two columns use development runs with all diagrams supplied, including Tier V. The middle column used 10, 15, 30, 45 and 80 XP, capped routine work at 30, paid one point per village order and limited each region to 14 per week. The Osric entry in that column is a lower bound with the old strong-delivery bonus. The old four tool orders reached 11 renown. Ten was enough for the **standing check** for Tier V. A real quote also needed Smithing 100, a suitable fitting and a wealthy buyer.

- On the combined route, full River Gate renown came at 190 personal weapons on day 90, or 9h 30m of modeled forging. A smith who repeatedly sells a plain knife can build the same name but runs out of Smithing XP at 57. Using the cheapest ongoing training work took 11h 24m of modeled forging.
- With only starting designs and free materials, the separate discovery run smelted its own daggers. It reached tiers II–V on days 19, 35, 54 and 86 after 18 firings in total with seed 23. Those pieces were consumed. This run measures access to designs separately from finding orders.
- A single week can yield 14 per region. With enough existing stock, day 50 is the earliest eighth week. Waiting out a week is cheap in real time. The smith’s first ten regional points are available from the start. Beyond that, a region can recognize up to five plus one per two personal completions, capped at 100. Thus 190 completions are necessary even with stockpiles, gifts, staff copies or a run of Masterworks. Raising a limit pays nothing by itself. Excess awards expire. Penalties never replenish the week’s allowance.
- Spending all earned Endurance points maximizes XP. Above 30 only completing every stage personally trains Smithing. A paid legacy batch earns at most one completion per shared trace. Failed grinds, abandoned blanks, rework, staff training and copies cannot substitute for a new personal completion.

## Human check

Start fresh on the target laptop in Performance mode at 1280 × 720. Compare independent and guided starts. Play one local specialist, one traveling smith and one player who tries to rush the best price. Repeat with a physical controller. Use normal supplies. Check **Perks** for the first higher-tier offers in hours and minutes. Save after the first sword and take a download at each new tier and each 100. Under `data.milestones` in a downloaded save, divide the following by 3,600,000 for hours.

| Key | First observation |
| --- | --- |
| `designMs[tier]` | Skill and at least one known usable part in a family |
| `renownMs[tier]` | River Gate reaches the tier’s standing threshold |
| `tierOpenedMs[tier]` | An accessible buyer actually offers that tier on a new personal request |
| `smithing100Ms`, `renown100Ms` | Each separate goal at River Gate |

The keys use numeric tiers 1–5. Missing means unobserved. A null records a milestone already present on migration whose time is unknown. Later losses, changed offers, reloads and succession preserve the first observations. `playMs` measures visible play between saves, including reading and visible idle time. Note idle periods separately. The clock never unlocks anything.

Record time spent forging versus earning supplies, traveling, learning parts and waiting for a buyer. At two minutes per piece the fastest simulated Smithing and renown routes would take only 5h 44m and 6h 20m of forging. At four minutes they take 11h 28m and 12h 40m. Check whether the first ten points, the jump after 70, discovery luck or a full weekly allowance leave a player without appealing work. Log repeated buyers, repeated fittings, voluntary returns to the anvil and why the player changed direction. Run the [replayability comparisons](GAME_DESIGN.md#replayability-tests) before judging the longer career.

## Lives of Steel · Automated comparisons, 2026-12-26

These are game days and controlled input traces, with 21 days per season. They do not measure playtime or prove a hundred hours of enjoyment.

**Independent start.** A development study ran 45 routes over 8,440 days. Across seeds 0–19 with precise stage inputs, first swords ranged from day 5 to 7 and first supply offers from day 5 to 29 (median 15). Those 20 smiths fulfilled 112 agreements covering 701 weapons in 120 days each. In seed 22 a smith spent an advance on rights and supplies, owed 78 on an order plus 12 in wages on day 14, cleared both on day 15 and received another order on day 23. These routes used ordinary new careers. Jobs come from the board. Results depend on which offers the smith answers.

**Unanswered post.** With routine post ignored in three seeds over 240 days each, keeping everything filled the board for 675 of 720 nights. Seven-day returns reduced that to 272 nights. Completed supply agreements rose from 2 to 30. Fourteen-day returns gave 411 full nights and 25 agreements. Returning routine enquiries leaves introductions, promises and authored letters intact.

**A funded enterprise.** Five seeds and 41 strategies began with 20,000 silver and established smiths. Over 168 days a Tier II sword shop at Thornburh cleared a median 5,793 after operating costs and investment. Tier I knives at Acworth earned 333. Running twelve sword workshops weekly brought in 7,001 over two years versus 6,615 for three shops. The twelve required 1,002 operating decisions versus 291. Frequent attention can earn more. The measurements exclude the sale value of remaining assets. [Branch tests](../estates.test.ts) compare grouped sales to individual receipts and check a year of closure.

**Record size.** Three eight-year simulations exported 749,283 bytes for daily personal swords, 435,685 for 288 contract receipts and 140,912 for 6,898 regional sales. An independent 2,920-day supplier stress run delivered 1,255 weapons and received 387 accounts after limiting each bulk shipment to one correspondent. These supplied stress tests exercise the library and daily work. They are separate from ordinary progression.

**Playtest still needed.** Compare one season taking orders to one selling your own stock. Record idle days, money left after commitments, whether a story changes what you make, and how quickly you can find that piece again. On an integrated GPU, record input timing and frame intervals at the stocked rack and the anvil.
