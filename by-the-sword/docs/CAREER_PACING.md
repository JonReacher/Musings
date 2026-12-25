# Career pacing

Aim for at least eight to ten hours of active play to build Smithing 100 and, separately, full renown at River Gate. Mastery above 100 continues into the [100-hour sandbox](GAME_DESIGN.md#sandbox-career). A profitable smith should still have reasons to change designs, customers and markets. These timings are hypotheses for a fresh career. No human playthrough has been timed.

## First blade

Levels 1–12 cost 20 XP each. Levels 13–30 cost 30 XP each, levels 31–70 cost 50 XP each and every subsequent level costs 155 XP. Manufacturing grants the same XP as before. Deliveries pay for the next materials and can introduce another customer.

| Smithing | 5 | 7 | 10 | 20 | 30 | 40 | 50 | 70 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cumulative XP | 100 | 140 | 200 | 480 | 780 | 1,280 | 1,780 | 2,780 | 7,430 |

- [Independent knife](../freedom.test.ts) reached 141 XP with four nail orders and one horseshoe order. The smith earned 48 silver and spent eight on replacement ore. After buying one more ore, refining and forging, the smith delivered Osric’s knife on day two at 183 XP. The board still offered paid tool work. [Chromium](../knife.browser.test.cjs) also checks the exact 140 XP threshold with supplies ready.
- [Guided knife](../apprenticeship.test.ts) returned from Nell, refined the two bars, delivered the opening nails and filled two repeat nail orders. A signed knife counted as the first practice edge and sold for public credit before dagger skill.
- [Independent simulation](../freedom.test.ts) started with six ore and no silver. Six nail orders and one horseshoe order paid 68 silver. Buying 14 ore left 54 silver at dagger skill. The smith bought one more ore, made charcoal, refined two bars and forged on day two. All manufactured tools went to customers. A separate run filled the weekly renown allowance before delivery and still earned silver, village trust, a referral and paid restock.
- [Guided browser run](../first-weapon.browser.test.cjs) kept the opening tools, made the usual trip to Nell and reached Smithing 5 after refining. Osric and Edwin bought the tools and placed four more orders. The smith finished the sixth delivery at 212 XP with no spare tools and completed a signed dagger on day three. Other schedules can also work.

## First offers

The [pacing simulation](../pacing.test.ts) uses three minutes per weapon to exercise the saved clock. It budgets zero time for other actions. It supplies designs, materials and refreshment money, raises Endurance immediately and delivers the highest training tier to Osric. The last column records the first available personal request at that tier, including the buyer, budget and fitting checks. A real smith also needs to discover suitable parts.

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
| Renown 100, repeated village tools with unlimited stock | 34 deliveries by day 36 reached 101 | 100 by day 103 | 109 deliveries stopped at 10 |
| Renown 100, Osric’s plain blade | 50 weapons by day 19 | 50 qualifying two-point handovers at minimum, no earlier than day 50 | 190 knives by day 68, Smithing 57 |

In an archived run of `2b63212` with seed 23, routine work reached Smithing 70 on day 4. With every diagram supplied, successive handovers to Osric opened Aldith’s Tier II, III, IV and V offers after 1, 2, 3 and 6 weapons on days 5, 6, 7 and 10.

The first two columns use development runs with all diagrams supplied, including Tier V. The middle column used 10, 15, 30, 45 and 80 XP, capped routine work at 30, paid one point per village order and limited each region to 14 per week. The Osric entry in that column is a lower bound with the old strong-delivery bonus. The old four tool orders reached 11 renown. Ten was enough for the **standing check** for Tier V. A real quote also needed Smithing 100, a suitable fitting and a wealthy buyer.

- On the combined route, full River Gate renown came at 190 personal weapons on day 90, or 9h 30m of modeled forging. A smith who repeatedly sells a plain knife can build the same name but runs out of Smithing XP at 57. Using the cheapest ongoing training work took 11h 24m of modeled forging.
- With only starting designs and free materials, the separate discovery run smelted its own daggers. It reached tiers II–V on days 20, 35, 55 and 87 after 22 firings in total with seed 23. Those pieces were consumed. This run measures access to designs separately from finding orders.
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
