# The Maker’s Mark — Career Update Guide

**Original v0.14 implementation plan**

Repository `JonReacher/Musings` · Project `makers-mark/` · Reviewed at `d522f90`

For new work, start with [Smart and efficient development](GAME_DESIGN.md#1-smart-and-efficient-development) and the [build order](GAME_DESIGN.md#8-build-order). The pacing estimates and A–H packages below record the original River Gate plan. Use the [current career](GAME_DESIGN.md#current-career--v014) for playable rules and the [campaign targets](GAME_DESIGN.md#5-a-career-measured-in-commissions) for future pacing.

## The game this update should deliver

You start as a working smith in River Gate. Your first customers teach you what different people value in a blade. You earn enough to keep working, then enough to hire help. As your hands get better and your work reaches new places, patrons start asking for you by name. A royal commission should feel like the consequence of work you remember making.

**Let a new player attempt a plain sword around 20 minutes into a fresh career. Make it take many commissions to produce excellent work reliably.** Measure the first sword from the start of play and track the first attempt separately from the first successful delivery. A rough but saleable sword should come early. A high-value blade should require good results through all three forge stages, suitable materials, and a buyer who values what you made. Keep a career going after the first royal sale with repeat commissions, optional regional patrons, and a workshop the player can run by choice.

All numeric values below are starting points for a playtest. In particular, the 20-minute opening and a career that lasts beyond a few hours are pacing goals. Verify them with fresh players and recorded play sessions before claiming they hold.

| Elapsed playtime | First-pass pacing hypothesis | What changes for the player |
| --- | --- | --- |
| Around 20 minutes | First plain sword attempt | You can attempt all three stages and get a concrete diagnosis. |
| Hours 1–3 | Repeat local work and a viable shop | You can deliver reliably, decide what to delegate, and start shaping the kind of work you take. |
| Hours 4–8 | Regional commissions and a recognized specialty | Buyers ask for harder work and more specific qualities. Earlier deliveries and gifts affect which opportunities appear. |
| Hours 10–15 | First serious royal opportunity in a typical career | The invitation cites earlier work and gives you a new challenge. Further courts and repeat commissions keep the shop relevant. |

These are observation windows for balance. The game should unlock opportunities from accomplishments and relationships. If players reach court too early, look at which work counted as proof. If they stall, look for repetitive orders and missing feedback before changing costs or thresholds.

## Running this across Codex sessions

Use the table to find the original package that owns a behavior. Read just that package and the relevant [interfaces](CAREER_INTERFACES.md). For a scoped follow-up, adapt the [worked prompt](GAME_DESIGN.md#9-a-prompt-for-the-first-change).

| Package | Work | Depends on | Main editing area |
| --- | --- | --- | --- |
| A | Career entry, unfinished pieces, saves, and shared interfaces | Current repo | `main.ts`, `atelier.ts`, `smithy.ts`, save and integration code |
| B | Hammering | A | New hammering module, its UI, and focused tests |
| C | Quench timing | A | `heat.ts`, `heat.css`, quench tests |
| D | Grinding wheel | A | New grinding module, its UI, and focused tests |
| E | Workday, stamina, single-piece forging, and staff | A | `shift.ts`, `ledger.ts`, workshop controls, economy tests |
| F | First customers, feedback, and long-term progression | A. Integrate with B–E | `career.ts`, patron definitions, progression and dialogue tests |
| G | Regional map, reputation, and gifts | A. Integrate with F and E | Map UI and art, gift transactions and tests |
| H | End-to-end integration and balance | B–G | Shared UI, browser tests, design guide, and generated build |

Use separate branches or worktrees when sessions overlap. A owns initial edits to shared entry points. Later sessions put feature logic in their own modules and coordinate changes to shared files with H. Have each session report the behavior it shipped, test commands and results, and open balance questions. Regenerate the checked-in browser bundle in H with the repository’s publish script and review the generated diff there.

## A — Career entry and shared interfaces

**Handoff objective.** Make the career the sole player-facing entry point and give the other sessions a stable contract to build against.

- Open on the working smithy with the first patron’s brief visible in the journal. Put hints at the relevant stations as work becomes available. Prompts follow the current commission and can be reread. They should use the same controls and persistent inventory the player will use for later work.
- Remove Training and Free Forge from public navigation, startup choices, help, and public launch paths. Remove the practice-XP overrides from normal play. Replace the sandbox hooks used by automated tests with test fixtures in the harness. Existing normal career saves open as careers. Keep old practice data dormant and separate from career stock.
- Represent a custom blade as one durable workpiece with a persistent ID, design and material, optional commission reference, current stage, and completed stage results. The order is **Hammer → Quench → Grind → finished stock**. Commit materials once when work begins. Record each resolved stage once. On reload, restore completed stages and restart any interrupted interaction at the current unresolved stage. Show a clear scrap or abandon action and its material consequence.
- Use a common stage contract. A stage receives the workpiece and its challenge settings, produces a deterministic result for a given input trace, and returns a 0–100 score, diagnostic reason codes, and a disposition such as continue or scrap. Shared code books stage time and stamina, applies outcomes, and persists state. Early stages may limit later quality. A perfect late stage must respect that limit.
- Give commissions stable patron, order, and region IDs. Preserve the facts about a finished item used in a delivery or gift record. Define shared operations for time advancement, inventory claim and transfer, patron evaluation, regional reputation, and gift shipment lifecycle. Use current structures where they fit and document the actual signatures before fan-out.
- Migrate saves without changing past deliveries, silver, ranks, or stock. Keep old completed blades finished and saleable. Preserve existing patron progress and active village orders. Treat a save with only early stock or skill progress as eligible for opening briefs without clawing back its progress.

**Done when** a fresh career starts without a mode picker, old careers load, an unfinished blade can resume after reload, and none of the old public entry points grants free supplies or practice skill.

## B — Hammering at the anvil

**Handoff objective.** Give the player a first stage where decisions change the workpiece.

- Show a readable silhouette with several active zones. Select a zone and time the hammer input against a moving rhythm cue. Each strike changes that zone’s visible shape or fit meter. Use a small number of deliberate strikes and let the player inspect where the piece is high, low, or on target.
- Score zone accuracy and timing. Repeatedly hitting one zone should produce an uneven piece and give a specific cue such as “Tip still underworked” or “Overworked near the base.” Offer a limited correction before committing the stage. Make a recoverable miss more common than scrap in the opening orders. Add harder patterns and tighter tolerances as the designs become more demanding.
- Provide keyboard and pointer/touch controls with the same scoring rules. Keep progress legible without sound or color alone. Give no quality credit for fast input that ignores the workpiece.

**Done when** two strike patterns produce visibly different results, a player can find and correct one mistake, and hammer quality carries through to the finished blade.

## C — Quenching with a sharper speed ramp

**Handoff objective.** Replace the existing quadratic curve with a noticeably accelerating sweep that can run past the ideal band.

- Start with normalized position `(exp(k × t) − 1) / (exp(k) − 1)`, where `t` is elapsed interaction time divided by total duration. Try `k = 3.3` with a 4.4-second sweep as the first tuning pass. Draw and score from the same monotonic clock. The current implementation’s first test is the curve shape, so tune the band and duration separately before narrowing both.
- Give early commissions a visible approach cue and a forgiving saleable band. Keep the Excellent band tighter, with more demanding windows on later jobs. Show “Early” or “Late” and how far the input missed. Adjacent misses should give downgraded but usable work. Reserve losses for severe misses or an explicit timeout.
- Pause the timing clock when the tab becomes hidden. Restart an unresolved attempt from the beginning on reload using A’s stage policy. Prevent key repeat or double submission from resolving the stage twice.

**Done when** the marker accelerates through the band, equal input timestamps score equally at different render rates, and boundary tests cover early, excellent, late, severe miss, and timeout.

## D — Grinding wheel and edge finish

**Handoff objective.** Add a final hands-on step with a very narrow Excellent window for both angle and timing.

- Turn the blade on a stylized grinding wheel. The player adjusts a fictional angle indicator and holds contact while the alignment is good, then lifts at the end of the timing band. Work across a few visible blade sections. Offer keyboard and touch controls that can make the same adjustments.
- Score angle error, contact timing, and evenness across sections. Give the saleable range room for a beginner to succeed. As a starting test, make Excellent occupy roughly the central 10% of the on-screen angle range and the central 10% of the timing range, with steadiness required across the pass. Keep the display readable at typical frame rates. Use game-space units and original controls.
- Give the player readable feedback while working and a concrete verdict afterward, such as “Center pass steady. Tip pass ended early.” A rushed or poorly aligned pass should remain visible in the quality breakdown. Offer one bounded rework at meaningful time and stamina cost on eligible pieces. Use the new result with a capped improvement so repeated attempts cannot turn early-stage defects into a masterwork.

**Done when** excellent angle and poor timing give a different result from poor angle and excellent timing, Excellent requires both, and the final edge result appears in appraisal and patron feedback where relevant.

## E — Workday, stamina, and hired help

**Handoff objective.** Give the player time to run the shop while keeping finished-blade output low.

- Replace the universal conversion of real production seconds into in-world minutes with explicit costs for work. Planning, reading, and inspecting are free. Apply the listed cost once when a work action resolves. Use the same calendar for deadlines, rest, staff work, and shipments. Show the projected completion time and stamina before beginning.
- Start playtesting with a **07:00–22:00 working day**, **120 stamina**, and a plain blade costing about **270 in-game minutes and 40 stamina** across the three stages. A first budget is 95/85/90 minutes and 16/12/12 stamina. The normal target is **two finished blades plus time for errands**. Three plain blades should be possible on a focused day. Difficult commissions and rework should cut output. Keep the clock visible and forecast work that will carry into the next shift.
- Remove the custom forge quantity selector. Refine and smelt one recipe or salvage action at a time when working personally. A recipe’s natural output can still contain several stock units. Allow an employee to queue repeated individual refining and smelting assignments, with materials and wages shown. Keep routine tools as fixed recipe lots if helpful for early cash, without a player-facing batch multiplier.
- Let Mira handle gathering, charcoal, refining, and smelting once assigned, and keep her work moving during the player’s forge stages. Each job reserves inputs. Forecast queue completion, support canceling unstarted work with reservation release, and preserve progress on reload. Keep the named blade stages with the player. Provide a modest supplied job or equivalent recovery path when cash and usable stock run out.

**Done when** time and stamina support the target day, Mira can finish a refining or smelting job during forge work, and sleep, cancellations, and reloads preserve stock and wages correctly.

## F — Patrons teach the craft and drive progression

**Handoff objective.** Replace the tutorial and the flat patron ladder with a paid apprenticeship and a career built on earned trust.

| Opening brief | Lesson and criteria | Consequence |
| --- | --- | --- |
| Osric’s working knife | Read the brief up front, then shape an even workpiece. A serviceable blade and a clear delivery date matter. | Payment and direct advice. A supplied replacement is available after a failed first attempt. |
| Mara’s plain sword | Make a simple sword with a modest deposit or supplied stock. Judge the result on evenness, a sound quench, and timely delivery. | A first signed sword around the 20-minute window. A good result earns a specific introduction to Iven. |
| Iven’s sample commission | Bring consistency across all three stages, including the finished edge. Offer a second brief with a meaningful change in requirements. | Reliable delivery opens repeat paid work and a route to a regional patron. |

Let a player choose the job before selecting the design. Show required attributes, preferences, deposit, deadline, and quoted payout. A deposit is part of the payout. Judge each requirement independently so a patron can accept the work and still flag what needs improvement. Avoid a surprise rejection over an undisclosed preference. Failed delivery should leave an actionable recovery such as rework, a revised deadline, or a less demanding brief.

**Dialogue should sound like a buyer judging the work.** Vary what patrons notice and how bluntly they speak. Generate one short verdict and one concrete reason grounded in the actual item. Examples:

- Osric — “I’ll take it. The edge is even. Next time, leave me a little more grip.”
- Mara — “Good shape and on time. I can recommend you for another order.”
- Iven — “I can accept this as a sample. The tip is uneven. I need a cleaner finish before I order more.”

Separate skill, personal trust, and regional reputation. Skill reflects demonstrated craft. Trust reflects how well the player serves a patron. Regional reputation reflects where their work has been seen. Opening a plain sword design early should leave material access, ambitious designs, and repeatable high quality as long-term accomplishments. Tie high-value orders to multiple pieces of demonstrated work under varied briefs. Use diminishing advancement credit for repeated trivial work while keeping it useful for cash. As an initial quality gate, require at least 90 in each stage for the top grade on new pieces, plus any design and material requirements shown in the brief. Tie sale value to the quality profile and buyer fit so beginners can sell serviceable work without reaching court on it.

Gate the first royal invitation behind a trusted referral, strong regional standing, and a ledger with excellent results across multiple distinct commissions. Let different regional patrons supply credible routes. Preserve already earned royal access on older saves. Follow a first royal sale with options such as repeat work, a second court, or a signature commission. In H, use sustained playtests to decide how far apart those milestones should be.

**Done when** a fresh save reaches its first blade through paid work, a serviceable result earns honest payment, stronger work earns visible referrals, and the same stocked blade can receive meaningfully different verdicts from different patrons.

## G — Regional map, reputation, and gifts

**Handoff objective.** Give the player a geographic view of how the maker’s name spreads and a deliberate way to reach future patrons.

- Open a map from the journal. Use an old English county-map look for the fictional setting. Include parchment, fine ink lines, rivers, roads, market towns, estates, and a court seal. Keep text and markers legible and provide a keyboard-accessible list of destinations alongside the map. Start small with River Gate, a market town, a guild town, an estate, and the royal seat.
- Show regional standing, relevant contacts, pending shipments, and the most recent reasons that standing changed. A delivery grows reputation where the work is seen. A recommendation can carry it to a linked place. Personal trust stays attached to the recipient. Show the source of both changes in the journal.
- Let the player select an eligible finished piece, inspect its opportunity cost and courier fee, pick a known potential patron, and send the actual item. Reveal public tastes when known and show likely fit in plain terms. The gift has an arrival time and a reply. A good fit can earn recognition, an introduction, or eventually a brief. Poor fit can yield a polite refusal or a small acknowledgment. A gift alone cannot satisfy mastery or guarantee a commission.
- On confirmed dispatch, claim the piece and book the fee exactly once. Remove it from saleable stock while it is en route. Keep the piece record with the shipment. Advance delivery and replies on the shared calendar. Preserve shipments on reload. Use cooldowns or declining returns for repeated gifts. Provide a way to read prior replies and where the piece ended up.

**Done when** a piece can travel from existing stock to a future patron, a reply arrives after time advances, the correct region and contact show the outcome, and reload cannot duplicate the item, cost, or reputation.

## H — Integration and playtest gates

Run existing checks for career state, heat scoring, economy, and browser flows where applicable. Replace tests tied to the removed public modes with isolated fixtures and real career-entry tests. Add focused coverage for the new mechanics and cross-feature failures. Keep the production bundle synchronized with source through the repository’s documented build and publish workflow.

| Playtest | What to record |
| --- | --- |
| Fresh start through Mara | Minutes to first blade, first sword attempt, and first successful sword delivery. Whether players can explain how to improve and what the patron wanted. |
| Ordinary shop day | Typical output, stamina remaining, and whether hiring visibly frees time. Try two blades plus errands, three plain blades with a clear schedule, and one demanding blade with rework. |
| Strong and weak work | Repeat the same brief with materially different results. Confirm diagnoses, payment, and trust match the piece and deadline. Check a late masterpiece and early serviceable delivery independently. |
| Advancement | Compare repetitive easy jobs with varied orders. Track time to consistent excellent blades and first royal invitation. Tune for a career that stays engaging beyond a few hours using new demands and choices. |
| Map and gifts | Send a good-fit and poor-fit gift to two contacts, advance time, and compare outcomes and explanations. Test overspending, duplicate dispatch, and repeat gifts. |
| Save continuity | Load an older career. Reload at every forge stage and while a job or shipment is active. Check that reservations, materials, silver, reputation, and finished pieces change once. |
| Input and rendering | Test keyboard, pointer, and touch, plus low frame rates and hidden-tab recovery. Evaluate the visual and timing feel in an actual WebGL-capable browser. |

The first integrated release to put in front of players is a paid River Gate opening, one blade that goes through all three stages, a workday with useful staff, and one gift that produces a visible reply on the map. Use that playtest to set thresholds before writing and balancing the rest of the patrons.

[Current project and implementation](https://github.com/JonReacher/Musings/tree/d522f9008aead89f3fc6af1f0e81faf6db8f73f7/makers-mark) · [Original career design guide](https://github.com/JonReacher/Musings/blob/d522f9008aead89f3fc6af1f0e81faf6db8f73f7/makers-mark/docs/GAME_DESIGN.md)
