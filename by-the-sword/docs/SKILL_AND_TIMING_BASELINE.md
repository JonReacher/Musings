# By The Sword · Skill and timing baseline

**18 December 2026** · [Live game](https://jonragland.com/by-the-sword/) · [Source at 5fdaf48](https://github.com/JonReacher/Musings/tree/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark) · Career save version 14

**Quench takes 4.4 seconds.** The arrow is only 16.1% across at the halfway point. It reaches the center of gold at **3.751 seconds**. The time inside gold drops from **336 ms** at Common to **167 ms** at Masterwork, even though the arrow follows exactly the same curve.

To compare two builds, hold both **design tier** and **Smithing above the requirement** constant. Tier sets the hammer rhythm. The extra Smithing levels set the highest possible grade, which controls the quench and grind windows. Starting a piece saves those two difficulty inputs for all three stages.

Keep these values as a snapshot of `5fdaf48`. For a new tuning pass, record the new build, the setting changed and the result alongside the [repeatable playtest](#repeatable-playtest). The source links below point to the baseline revision.

[Quench](#quench) · [Hammer](#hammer) · [Grind](#grind) · [Design difficulty](#how-a-design-sets-difficulty) · [Smithing](#smithing-and-training) · [Other skill checks](#other-skill-checks)

## Quench

Levels over the requirement determine the ceiling. A Tier I sword requires Smithing 12, so Smithing 12, 37 and 62 give the three rows below. All times start when you press Heat Treat. The game scores the exact track position. Times here are rounded.

| Ceiling | Levels over | Gold band | Gold opens–closes | Time in gold |
| --- | ---: | ---: | ---: | ---: |
| Common | 0–24 | 52–68% | 3.573–3.909 s | **336 ms** |
| Fine | 25–49 | 54–66% | 3.620–3.871 s | **251 ms** |
| Masterwork | 50+ | 56–64% | 3.665–3.832 s | **167 ms** |

**Speed at the target is 47.87 percentage points of the track per second.** It starts at 2.87 and reaches 77.87 just before timeout. A 50 ms delay near the center moves the arrow about 2.4 points. Screen width changes the pixel speed.

| Ceiling | Safe band including gold | Safe time | Glow before gold |
| --- | ---: | ---: | ---: |
| Common | 27–93% | 2.781–4.307 s | 792 ms |
| Fine | 31–89% | 2.944–4.251 s | 676 ms |
| Masterwork | 35–85% | 3.089–4.192 s | 576 ms |

The glow starts at the left edge of bronze and ends on entry to gold. Quenching outside bronze scraps the piece. At 4.400 s the game times out. Hiding the tab pauses heating. The game uses input timestamps, so a delayed frame can affect what you see.

### How misses score

Measure the distance from the nearest gold edge in percentage points. The outer tolerance on each side is 25 for Common, 23 for Fine and 21 for Masterwork.

| Result | Distance outside gold | Score | Grade cap | Value |
| --- | --- | ---: | --- | ---: |
| Excellent | Inside or on edge | 100 | Unchanged | ×1.00 |
| Good | Over 0 to 7 | 92 | Unchanged | ×0.92 |
| Fair | Over 7 to 15 | 85 | Down 1 | ×0.85 |
| Poor | Over 15 to tolerance | 60 | Down 2 | ×0.60 |
| Critical failure | Beyond tolerance | 0 | Scrap | ×0 |

**A Good quench can still produce a Masterwork.** At that ceiling the full 90+ scoring band is 49–71%, about 3.499–3.963 s or **464 ms**. Gold alone is the 100-point target.

**Where to tune** · [heat.ts · motion and grading](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/heat.ts#L4-L35) · [timing and input](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/heat.ts#L61-L139) · [band display](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/heat.css#L13-L18)

The defaults are `durationMs = 4400` for the whole sweep and `k = 3.3` for acceleration. For elapsed fraction `t` clamped to 0–1, position is `100 × expm1(k × t) / expm1(k)`. Increasing duration 10% stretches every time window 10%. Increasing k pushes the target later and makes the crossing faster at 60%. To change forgiveness alone, adjust the gold half-widths 8, 6, 4 or the bronze tolerances.

### Comparing timing changes

To calculate when the arrow reaches a position `p` from 0 to 100, use `timeMs(p) = durationMs × log1p((p / 100) × expm1(k)) / k`. Subtract the entry time from the exit time before rounding. The hammer and grind gauges move linearly, so their window in milliseconds is `sweepMs × band width / 100` for a width in percentage points.

These examples change one setting at a time. The trial values illustrate the effect on the full-credit window.

| Stage | Baseline | Example change | Window before | Window after |
| --- | --- | --- | ---: | ---: |
| Quench, Common | 4,400 ms sweep | 4,840 ms sweep | 336 ms | 370 ms |
| Quench, Masterwork | 56–64% gold | 55–65% gold | 167 ms | 209 ms |
| Hammer, Tier I | 1,200 ms sweep | 1,100 ms sweep | 360 ms | 330 ms |
| Grind, Fine | 45–55% lift | 44–56% lift | 340 ms | 408 ms |

## Hammer

Every accepted strike restarts the marker at the left. It moves at constant speed, reverses at each end and repeats until you strike. The first full-credit window repeats every one-way sweep. Inputs before **200 ms** are ignored.

| Tier | Base / Middle / Tip | Sweep | Full credit | First window |
| --- | ---: | ---: | ---: | ---: |
| I | 2 / 2 / 2 | 1,200 ms | 35–65% | 420–780 ms |
| II–III | 2 / 3 / 1 | 1,050 ms | 39–61% | 409.5–640.5 ms |
| IV–V | 3 / 2 / 3 | 900 ms | 42–58% | 378–522 ms |

Full credit lasts **360, 231 or 144 ms** per crossing. The center beat is 600, 525 or 450 ms. Full-credit tolerances are ±15, ±11 and ±8 points around 50. Hits outside the bracket but within twice the tolerance earn half rhythm credit. A wider miss earns zero. One free replacement is available for a surplus or mistimed strike. The game picks the worst-timed surplus first.

Count each zone’s hits only up to its target. Divide the credited count by required hits to get fit. Rhythm is the mean timing credit across all hits. Score is `round(100 × fit² × (0.4 + 0.6 × rhythm))`. Below 10 scraps the piece.

**Where to tune** · [hammer.ts · pattern, cue and scoring](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/hammer.ts#L4-L69) · [replacement and input](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/hammer-ui.ts#L83-L123). Difficulty above the family’s Tier I requirement switches patterns at +15 and +45.

## Grind

Keep the angle within **45–55 throughout contact** and release when Lift is also **45–55**. The lift gauge advances linearly and stops at 100. The player still has to release. Hiding the tab or losing focus interrupts contact and lets you restart that pass.

| Ceiling | Full sweep | Ideal lift time | Center | Window |
| --- | ---: | ---: | ---: | ---: |
| Common | 3,600 ms | 1,620–1,980 ms | 1,800 ms | 360 ms |
| Fine | 3,400 ms | 1,530–1,870 ms | 1,700 ms | 340 ms |
| Masterwork | 3,200 ms | 1,440–1,760 ms | 1,600 ms | 320 ms |

Base, Center and Tip start at **30, 70 and 25**. Each arrow press shifts the set angle by 5 on a 0–100 scale. For every lift point, the angle drifts +0.24, −0.24 and +0.24 respectively. That adds 12 points of drift in either direction by halfway.

**Scoring** · A faultless pass earns 100. Otherwise the angle contributes up to 55 points and release up to 45. Angle credit falls linearly from full at 4 points of root mean square error to zero at 34. Release credit falls from full at 5 points off center to zero at 45. Contact shorter than 20% scales points by `lift position / 20`. Round to the nearest point and cap a faulty pass at 99.

Three perfect passes score 100. Otherwise the score is `round(0.89 × (mean − 0.15 × spread))`, where spread is best minus worst. A spread of 20+ flags an uneven edge. One fault puts the initial score below 90. Grinding never scraps the piece.

**Rework** · Below 90, one retry replaces the first lowest pass even if worse. Improvement is capped at +12 overall. Reworking a single piece costs 6 extra stamina and half the grind minutes rounded up. Reserve 18 stamina for the grind if you want the option.

**Where to tune** · [grind.ts · sweep, drift and pass scoring](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/grind.ts#L5-L68) · [combined score and retry](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/grind.ts#L71-L131) · [starting angles and controls](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/grind-ui.ts#L94-L185) · [bracket display](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/grind.css#L36-L41). Changing the band also requires updating the readout, instructions and CSS.

## How a design sets difficulty

The highest part grade sets the design tier. Styles 6–10 repeat grades I–V. Each tier above I adds 15 to the required Smithing level. A locked design cannot be started. Once unlocked, every 25 extra Smithing levels raises the ceiling one grade, up to Masterwork.

| Required Smithing | I | II | III | IV | V |
| --- | ---: | ---: | ---: | ---: | ---: |
| Dagger | 10 | 25 | 40 | 55 | 70 |
| Sword | 12 | 27 | 42 | 57 | 72 |
| Axe | 30 | 45 | 60 | 75 | 90 |
| Mace | 50 | 65 | 80 | 95 | 110 |
| Polearm | 70 | 85 | 100 | 115 | 130 |

**Example** · At Smithing 62, a Tier I sword gets the slowest hammer pattern and the narrowest gold band. A Tier IV sword requires 57, so the same player gets the fastest hammer pattern and the widest gold band.

**Where to tune** · [requirements and grade thresholds](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/craft.ts#L1-L16) · [tier selection and locks](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/smithy.ts#L78-L87) · [saved challenge settings](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/workpiece.ts#L40-L82)

### Costs and final quality

For current costs see [Recipe book](GAME_DESIGN.md#recipe-book). The figures below describe the original timing baseline.

Starting a piece uses one charcoal and two units of metal. In tier order the metal is wrought iron, iron, steel, fine steel or Thamaskene steel. Each resolved stage charges the listed stamina and game time, including the stage that scraps a piece. Abandoning forfeits materials.

| Stage | Stamina | Tier I minutes | Per tier above I |
| --- | ---: | ---: | ---: |
| Hammer | 16 | 95 | +15 min |
| Quench | 12 | 85 | +15 min |
| Grind | 12 | 90 | +15 min |
| **Full piece** | **40** | **270** | **+45 min** |

**Masterwork requires a Masterwork ceiling and at least 90 in each stage.** The lowest grade cap wins. Hammer and grind cap at Rough below 50, Common at 50–74, Fine at 75–89 and Masterwork at 90+. Quench uses its own penalties, with Rough as the floor.

Hammer and grind each contribute a value factor of `0.5 + score / 200`. The game applies the lowest of the three factors once. The base prices for Tier I Common are 19 silver for a dagger, 85 for a sword, 31 for an axe, 47 for a mace and 65 for a polearm. Multiply by `1 + 0.65 × (tier − 1)` and by the grade multiplier (0.65, 1, 1.4 or 2), round, apply the lowest factor, then round again.

**Where to tune** · [final grade, value and XP](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/workpiece.ts#L98-L163) · [stamina gate and finished item](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/smithy.ts#L82-L92) · [base prices and multipliers](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/craft.ts#L1-L9)

## Smithing and training

Start at Smithing 0 with 120 stamina and Endurance 2. Make at least one batch of nails and reach Smithing 5 to choose a mark. A mark and the design requirement are both needed to forge.

**Historical control at 5fdaf48.** Each level cost 10 XP. Use the [current curve and benchmarks](CAREER_PACING.md) for new careers. The learning limit is `25 + 25 × Endurance`, initially 75. Every 15 levels earns one Endurance point to spend. Personal XP is `round(base XP × 0.5 × (1 + 0.1 × Endurance))`, limited by both the learning limit and the activity cap. Only finishing the grind awards the piece’s XP. Scrap earns none.

| Activity | Base XP | Trains up to | Stamina |
| --- | ---: | --- | ---: |
| 10 nails | 18 | 10 | 8 |
| 4 horseshoes | 22 | 25 | 11 |
| Refine | 10 + 2 × recipe index | Recipe level + 30 | 10 |
| Smelt | 14 + 4 × tier | 20 + 10 × tier | 16 |
| Forge | 28 + 7 × tier | Design level + 50 | 40 |

Refining indices 0–7 are charcoal, crude iron, wrought iron, iron, steel, fine steel, Thamaskene steel and direct steel. Their level requirements are 0, 0, 0, 0, 10, 40, 100 and 25. Charcoal yield rises from 3 to 4 at level 10. Smelting a Tier II+ item gives one discovery attempt plus the usual bonus roll. Bonus chance rises from 20% to 40% at level 75. At 125, refining and smelting stamina costs halve.

**Routine work** · Nails take 3 s, horseshoes 4 s, refining 2.5 / 3.5 / 5 s for indices 0 / 1–3 / 4–7 and smelting `3 + 0.55 × tier` seconds. Multiply by 0.9 with the improved bench and by `1 − min(0.20, 0.002 × Smithing)`, then round to a tenth of a second. These speed bonuses leave all three interactive stages unchanged. The corresponding game times are 45, 60, 30 and 45 minutes.

**Recovery** · Sleep restores the smith to 120 stamina and each [assistant](GAME_DESIGN.md#workshop-assistants) to 100. Once per day each, coffee adds 8 and bread and cheese add 15, capped at 120. Assistants earn separate XP at 10 per level. Queued work leaves player Smithing unchanged.

**Routine quality rolls** · Tools, refining and smelting use the same 25-level grade steps, with Rough below the target. A roll shifts the result down one grade 10% of the time, holds it 80% and raises it 10%, within Rough–Masterwork. Nails target 0, horseshoes 5, refining uses recipe level, and smelting uses 5 × tier. Forged weapons use the stage scores directly.

**Where to tune** · [levels, XP, perks and discovery](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/smithy.ts#L14-L77) · [tool jobs](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/shift.ts#L14-L34) · [rest and speed](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/shift.ts#L195-L213) · [refine and smelt](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/workshop.ts#L152-L175) · [tool production](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/toolGoods.ts#L41-L55)

## Other skill checks

**Signature** · Trace points in order with a hit radius strictly under 8 on a 100 × 100 grid, or use the step button. There is no timer. Guild ranks unlock at 0, 3, 8 and 15 guild points, allowing 0, 1, 2 and 3 initials.

**Straw knight** · Three contacts complete an assessment. Sweep, Rise and Drop last 670, 790 and 930 ms. The range check occurs at 39%, 43% and 52% of each motion, about 261, 340 and 484 ms. The range limit is `1.74 + 0.32 × reach` meters. Testing leaves XP, stamina and quality unchanged.

**Guild trial** · Pick your work from three shuffled options with unlimited retries. Delivery normally grants 1 guild point, or 2 for passing. From the third delivery of the same title onward, only excellent deliveries grant points.

| Commission | Focus | Minimum on each | Minimum tier |
| --- | --- | ---: | ---: |
| The working knife | Hammer | 0 | I |
| Last Crossing | Hammer, quench | 0 | I |
| First Light | All three | 40 | I |
| Tide Line | Grind | 60 | I |
| Market day | Grind | 55 | I |
| The Winter Hall | All three | 65 | I |
| The Orchard | Grind | 75 | II |
| Vigil | Hammer | 75 | II |
| The King’s Oath | All three | 90 | II, Masterwork |

The lowest focused score counts. A strong delivery is on time with every focused score at least 75. An excellent delivery is on time with a Masterwork and all three scores at least 90.

**Where to tune** · [trace and identification](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/main.ts#L220-L247) · [strike times](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/trial.ts#L9-L40) · [contact checks](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/trial.ts#L212-L254) · [commission targets](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/career.ts#L109-L145) · [verdicts and rewards](https://github.com/JonReacher/Musings/blob/5fdaf48eb63b426209b321370c7ef812816dd01f/makers-mark/career.ts#L217-L278)

## Repeatable playtest

Use a fresh Tier I sword at Smithing 12, 37 and 62. Record the device, input method, build and Smithing. Change one setting at a time. For each run, compare early and late misses, retries, final grade and how much time you felt you had to react.

**Control run** · Strike twice per zone at 600 ms intervals. Quench at 3,760 ms. Before contact set the trace angles to 45, 55 and 45. The current wheel shows 18°, 22° and 18° for those positions. A quarter of the way through each sweep, turn once against drift. Lift halfway through. All three scores should be 100 and the item should match the ceiling. With no rework the run costs 40 stamina and 270 game minutes.

To isolate hammer difficulty, use Tier I, II and IV swords at Smithing 12, 27 and 57 respectively. All three retain the Common quench and grind settings. To test a ceiling boundary, compare Tier I swords at 36 versus 37 or 61 versus 62.

### Verification

The live HTML, JavaScript and CSS matched a fresh build of [5fdaf48](https://github.com/JonReacher/Musings/commit/5fdaf48eb63b426209b321370c7ef812816dd01f). Bundle IDs were `f357de47dfa8` for JavaScript and `1e8b8b2e81a4` for CSS. The nine simulation suites, three forge browser tests and 125 scripted combinations of family, tier and Smithing passed. These are game-clock timings. Device latency and player reactions were not measured.

From `by-the-sword/`, run `npm ci`, `npm run build` and `npm run test:sim`. For browser checks, serve `dist/` on port 3000 and run `node heat.browser.test.cjs`, `node hammer.browser.test.cjs` and `node grind.browser.test.cjs`.

## Session 09 proficiency

**19 December 2026 · Development experiment.** The historical tables above still apply to reservations made before this change. The control build from `main` at `5ce987f` matched the public HTML, JavaScript and CSS. Recorded the [control run](#repeatable-playtest) before editing, then repeated it on timing version 1. Tests used scripted inputs on Linux in Node 24 and Chromium 156 with software WebGL. These are game-clock windows. Human reaction time and controller latency remain unmeasured.

Version 1 uses Smithing above the design requirement at the moment the smith pays for materials. Interpolate linearly between rows. The last row applies from +50 onward. All five timing columns show **milliseconds of full credit** per crossing.

| Smithing over | Fraction | Hammer I | Hammer II–III | Hammer IV–V | Quench | Lift |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 55% | 198 | 127.05 | 79.2 | 91.85 | 176 |
| 10 | 65% | 234 | 150.15 | 93.6 | 108.55 | 208 |
| 25 | 78% | 280.8 | 180.18 | 112.32 | 130.26 | 249.6 |
| 40 | 90% | 324 | 207.9 | 129.6 | 150.3 | 288 |
| 50 | 100% | 360 | 231 | 144 | 167 | 320 |

- The [hammer](../hammer.ts) keeps each tier's pattern, sweep, half-credit limit and one free correction.
- [Heat](../heat.ts) keeps the 4.4 second sweep. Gold is centered in time at the 60% crossing, 3,751.29 ms. The accelerating arrow covers more distance in the second half. Good and Fair still extend 7 and 15 points from the gold edge. The original Common bronze band of 27–93% now applies at every level so raising the ceiling cannot turn a surviving miss into scrap.
- The [wheel](../grind.ts) uses a 3,200 ms sweep. Aim for 50, turn against drift at 800 ms and lift at 1,600 ms. Only the Lift bracket narrows. Keep Angle within 45–55. A miss still caps the pass at 99. One Tier I rework costs 6 stamina and 45 minutes, with a maximum gain of 12.

### Tier I results

On both builds, every centered run scored **100 / 100 / 100**. All consumed one charcoal, two wrought iron, 40 stamina and 270 minutes. With Endurance 2 they earned 21 XP, except at Smithing 62 where the training cap stopped the gain. No retries were used.

Each cell below gives hammer / quench / grind. Offset every strike, the quench and every lift by the same amount, leaving the angle correction at one quarter of the sweep. In both versions a +120 ms run finished at the grade indicated. The novice sword on version 1 lost 13 silver of value and remained saleable.

| Smithing | Grade | Before −120 ms | Before +120 ms | Version 1 ±120 ms | Value at +120 ms, before → after |
| ---: | --- | --- | --- | --- | ---: |
| 12 | Common | 100 / 100 / 100 | 100 / 100 / 100 | 70 / 92 / 88 | 85 → 72 |
| 22 | Common | 100 / 100 / 100 | 100 / 100 / 100 | 70 / 92 / 88 | 85 → 72 |
| 37 | Fine | 100 / 100 / 100 | 100 / 92 / 100 | 100 / 92 / 100 | 109 → 109 |
| 52 | Fine | 100 / 100 / 100 | 100 / 92 / 100 | 100 / 92 / 100 | 109 → 109 |
| 62 | Masterwork | 100 / 92 / 100 | 100 / 92 / 100 | 100 / 92 / 100 | 156 → 156 |

Run `npm run test:sim` for [125 combinations and the traces](../proficiency.test.ts). The first [browser check](../proficiency.browser.test.cjs) compared a fixed 720 ms strike, 3,880 ms quench and 1,720 ms lift on a saved novice sword with and without version 1. Raising live Smithing to 62 after reservation leaves both the bracket and grade unchanged. The old piece scores 100 / 100 / 100. The new one scores 70 / 92 / 88 and offers a rework.

### Harder opening for longer weapons

**19 December 2026 · Second experiment, following `f7bf569`.** Daggers keep version 1 at every tier. New swords, axes, polearms and maces use version 2. At unlock they have half the former full-credit interval. The fraction of the mastered interval grows linearly from 27.5% at unlock to 55% at +88 levels. Continue along the version 1 table from that point. Existing jobs keep the rules saved with the materials.

These are **full-credit milliseconds** for one crossing on a Tier I sword.

| Smithing | Hammer | Gold | Lift |
| ---: | ---: | ---: | ---: |
| 12 | 99 | 45.93 | 88 |
| 22 | 110.25 | 51.14 | 98 |
| 37 | 127.13 | 58.97 | 113 |
| 52 | 144 | 66.80 | 128 |
| 62 | 155.25 | 72.02 | 138 |
| 100 | 198 | 91.85 | 176 |
| 150 | 360 | 167 | 320 |

The shortest Tier IV and V hammer window is 39.6 ms. Before the original novice width returns, the hammer’s half-credit distance, the quench’s Good and Fair distances and the wheel’s release tolerance also scale from half to full. Bronze remains at 27–93%. The wheel now shows a 20° target with 2° steps. Its 18–22° band still corresponds to 45–55 in the simulation, including drift. Finishing a zone moves the hammer to the next unfinished one.

On the [scripted novice run](../proficiency.test.ts), adding 120 ms to every strike, quench and release yielded 70 / 85 / 86, Rough at 47 silver. The same version 1 trace made Common at 72 silver. Centered inputs remain 100 / 100 / 100. The [poor Counterattack](FORGE_TUNING.md#repeatable-controls) is 71 cm and 1.21 kg. Prices, costs, grade ceilings, XP and training caps are unchanged. That build needed 1,000 XP and at least Endurance 3 for Smithing 100. A Tier I sword alone stops granting XP at 62. The [current target](CAREER_PACING.md) is at least eight to ten hours each for Smithing 100 and full regional renown.

### Hardware playtest

1. Serve the [development build](../README.md#proficiency-playtest) on the slower laptop. Use Performance mode at 1280 × 720. Record the browser, device, controller and connection. Each test page has its own tab-local career. To repeat the starting level, open the URL in a fresh tab.
2. Start at `/proficiency-12.html`. Open Forge and choose the first style for each sword part. Try the [control](#repeatable-playtest) with the keyboard and then with the Xbox controller. Repeat on `/proficiency-22.html`, `/proficiency-37.html`, `/proficiency-52.html`, `/proficiency-62.html` and `/proficiency-100.html`. Compare with a dagger. Confirm that RT produces one swing and one metal strike, zones advance, the bare blade turns, and the bevel tilts while the edge stays on the stone. Check that gold is readable, a near miss gives useful feedback and releasing RT at the center counts as a lift.
3. On `/proficiency-57.html` choose **Tier IV** for all four sword parts. Use three strikes at Base, two at Middle and three at Tip. Aim for the 450 ms beat. Repeat one strike just late and try the free replacement. Record missed or delayed inputs, scores, retries and whether the 39.6 ms bracket is playable before accepting the curve.
