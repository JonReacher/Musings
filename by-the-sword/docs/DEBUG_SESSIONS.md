# By The Sword · Debug sessions

**Playtest · Days 1–8.** An apprentice should learn to use the actual Forge, earn a night’s rest, make one useful trip with Nell’s help and come home ready to make a dagger. The day on the calendar should never be the reason to go back to bed.

Send **“Continue By The Sword debug.”** Start the first open row below, or name a row such as **“By The Sword debug D04.”** Check its prerequisites and the [handoff](SESSION_HANDOFF.md). Reproduce the problem, make the change and stop at that row’s checks. Follow the [debug closeout](SESSIONS.md#debug-sessions). Plain **“Continue By The Sword”** still follows the [sandbox roadmap](CAMPAIGN_ROADMAP.md#sandbox-development).

| Debug session | Needs | Status |
| --- | --- | --- |
| [D01 · First nails at the Forge](#d01--first-nails-at-the-forge) | Current build | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d01--first-nails-at-the-forge) |
| [D02 · One stretch of lessons](#d02--one-stretch-of-lessons) | D01 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d02--one-stretch-of-lessons) |
| [D03 · Buy a quantity and see the cost](#d03--buy-a-quantity-and-see-the-cost) | Current build | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d03--buy-a-quantity-and-see-the-cost) |
| [D04 · Travel all the way home](#d04--travel-all-the-way-home) | Current build | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d04--travel-all-the-way-home) |
| [D05 · Choose a town on Xbox](#d05--choose-a-town-on-xbox) | D04 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d05--choose-a-town-on-xbox) · [Physical Xbox open](INPUT_ACTIONS.md#physical-controller-check) |
| [D06 · Nell teaches one purchase](#d06--nell-teaches-one-purchase) | D02–D05 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-22--d06--nell-teaches-one-purchase) |
| [D07 · Make the first dagger](#d07--make-the-first-dagger) | D06 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-23--d07--make-the-first-dagger) |
| [D08 · Explain every job](#d08--explain-every-job) | Current build | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-23--d08--explain-every-job) |
| [D09 · A Guide for a first playthrough](#d09--a-guide-for-a-first-playthrough) | D07–D08 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-23--d09--a-guide-for-a-first-playthrough) |
| [D10 · Nightfall and waking up](#d10--nightfall-and-waking-up) | D02, D04 | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-23--d10--nightfall-and-waking-up) · Laptop check open |
| [D11 · Confirm JSON downloads](#d11--confirm-json-downloads) | Current build | [Verified · scripted checks](DEVELOPMENT_LOG.md#2026-12-23--d11--confirm-json-downloads) · Includes optional station labels |
| [D12 · Replay the first eight days](#d12--replay-the-first-eight-days) | D01–D11 | Open |

## A route to test

The [guided route](GAME_DESIGN.md#from-knife-to-sword) starts with Learn with the master. Keep independent careers free to skip instruction, trade locally and choose their own customers. In either career, the player must open the Forge to do their own forging, including practice.

| When | What the player does | What to check |
| --- | --- | --- |
| First morning | Open the Forge. Make ten nails for Osric and sell them. Make twenty more and four horseshoes. | Five of the six starting ore are spent. Even a Rough first sale pays two silver. |
| Before the first sleep | Make charcoal at Refine. Open the Forge and practise hammer, quench and grind on scrap. Make ten nails with the last ore. | Three charcoal remain. The first rest makes sense here because the smith is tired. |
| Next morning | Travel from Acworth to Wulfhamstead, buy ore with Nell, then travel back to Acworth. | At 07:00 departure, 204 minutes each way plus 15 at market puts the smith home at 14:03. One ore covers the blade. Try two for two silver to keep a spare. |
| Back at River Gate | Refine one ore into two crude iron, then two wrought bars. Choose a mark and open the Forge. Fit four Tier I dagger parts and work all three stages. | By 15:03 the smith has two bars, one charcoal and 100 stamina. A clean dagger takes 40 stamina and 270 minutes, finishing at 19:33. |

**First shift.** A new apprentice spends 35 of 53 stamina on the first tools, 10 on charcoal and eight on the final nails. The direct route finishes at 11:30.

**D07 tuning.** Completing the three guided scrap lessons earns 22 Smithing XP once. Together with 78 XP from tools, fuel and iron, this reaches Smithing 10. Day two is an example, never an unlock date.

## Session briefs

### D01 · First nails at the Forge

Start [First Morning](../apprentice-ui.ts). The reported problem was that a dialogue button made Osric’s nails. Have the player walk to the anvil and open the Forge window themselves. Preselect **Tools → Nails**. Have the master point out the batch size, ore, stamina, finish time and **Make**. The player confirms the batch there, then sells it to Osric.

Apply the same rule to scrap lessons, replays, independent practice, commissions and resumed personal work. The master, journal and order board can guide the player to the station. No remote action starts a forging stage. Keep the Forge open between linked lessons and preserve an unfinished piece when the player leaves.

**Check** [workshop routes](../workshop.ts) and [Forge actions](../atelier.ts) in [the opening test](../apprenticeship.browser.test.cjs). Back out, hold A and reload before making and before selling. No work happens in dialogue. One confirmed batch costs one ore, eight stamina and 45 minutes. Ten nails and one payment appear exactly once. Choose a free lesson in the journal and verify it waits for the player to open the Forge. Resume a paid piece without reserving it twice.

### D02 · One stretch of lessons

Replace the compulsory [sleep stops](../apprenticeship.ts) before charcoal and after the hammer. Budget [starting stamina](../new-career.ts) for the whole morning. Continue from hammer to quench to grind, then back to Nails in the Forge. Keep sleep unavailable through that first post-lesson batch. Protect the ore and stamina it needs from optional spending. Make the master’s directions, journal and station agree. Preserve free retries and passed sections.

At [Rest](../ledger.ts), gray out **Rest until morning** immediately after waking. Explain why. Re-enable it after time advances through work or travel. Opening a menu, changing focus or reloading cannot reset the guard. Keep saving, loading and downloading available.

**Check** [training transitions](../apprenticeship.test.ts) and the browser opening. Miss a quench and reload mid-grind. Reach the next nails without a night passing. Rest once, then try A, Enter and a click again. No second day or payroll passes. Resume older `sleepFuel` and `sleepHeat` saves safely, including a smith with zero stamina who genuinely needs recovery.

### D03 · Buy a quantity and see the cost

At [local Trade](../workshop.ts), choose one supply and set the number of lots before paying. At [away markets](../regional-map.ts), set quantities in one mixed basket. Support direct number entry and controller adjustments. Keep **silver in hand** large and visible beside unit price, quantity, live total, silver remaining and finish time, including while scrolling.

**Check** [local supplies](../supplies.ts), [checkout](../shift.ts) and [market quotes](../market.ts) with [the supplies test](../supplies.browser.test.cjs). With five silver, changing ore from one to three shows three due and two left. Cancel for free. Confirm once for three ore, one debit and the quoted time. Revalidate funds and shared stock at confirmation. Try zero, over budget, exhausted stock, held A and reload. Preserve one basket per away visit.

### D04 · Travel all the way home

Reproduce [closing the map in Brackenford and immediately refining](../first-weapon.browser.test.cjs). B backs out of a stall, book or other overlay one layer at a time. On the map away from home, offer **Travel home to Acworth** with arrival time or **Stay here**. Only an explicit choice starts travel. At home, B can close the map normally.

**Check** [atlas travel](../atlas/map.js), [map exits](../regional-map.ts) and [restore](../regional-map.browser.test.cjs). Try B, Escape, the close button and reload while away and while paused on the road. Keep the saved location or journey. Workshop actions stay unavailable until actual arrival at home. Resume or skip each leg to Nell and back. Count 408 travel minutes, one purchase and no duplicate visit, wage or deadline settlement.

### D05 · Choose a town on Xbox

Give the [map](INPUT_ACTIONS.md#map-and-correspondence) its own directional navigation in [controller handling](../controller.ts). Start on the current town. A D-pad tap or left-stick flick picks the next town in that direction using [map positions](../atlas/roads.ts). Keep the highlight in view and show name, route, distance and arrival time. A commits the previewed journey. Keep right-stick pan and trigger zoom separate. Restore the last town after closing a panel.

**Check** with [simulated input](../gamepad.browser.test.cjs) and record a separate physical Xbox pass. Reach all twelve towns without a mouse at normal and high zoom. From Acworth, highlight Wulfhamstead, inspect the route, open and close the book, then travel there and back. Check drift, held directions, diagonals and held A. No unexpected jumps to toolbar buttons or accidental journeys.

### D06 · Nell teaches one purchase

Send the apprentice to Nell for the first supply trip even when Acworth still has stock. Before departure, show the shortfall and how to sell a spare batch if necessary. At [Nell’s stall](../regional-map.ts) mirror the master’s short prompts on the real controls. Find your silver, choose ore, set the quantity, check the total, buy once and choose the road home. Save advanced subjects such as gifts, contacts and billets for later.

**Check** the [first weapon route](../first-weapon.browser.test.cjs) from a fresh guided save. Buy enough for the blade in one transaction. Count supplies already owned. Cancel, reopen and reload before and after checkout. Pick up at the unfinished step without charging again or requiring another ore purchase. Leave regular merchants and Nell’s separate charcoal introduction usable.

### D07 · Make the first dagger

Replace the three-tool-day and day-eight checks in [eligibility](../apprenticeship.ts), [coaching](../apprentice-ui.ts), [progress display](../workshop.ts) and [paid work](../workpiece.ts). Once the main lessons, trip, basic trade and return are complete, guide the player through any remaining iron preparation and straight to the dagger. Award lesson XP once. Show any real missing input. Remove every instruction to sleep to a date.

**Check** the [route above](#a-route-to-test) without editing the save. Replace the day-eight expectations in the [simulation](../apprenticeship.test.ts) and [browser test](../first-weapon.browser.test.cjs). Compare a missing lesson with a ready smith before day eight. Spoil a blade and recover without repeating lessons. Keep Edwin reachable even when tool work fits into one day. His offer stays optional. Preserve earlier access, completed lessons, paid work and [independent play](../freedom.test.ts). A returning smith owes no retroactive trip.

### D08 · Explain every job

Keep the character’s quote. Immediately below it, say what to make or do, how many, which requirements matter, where to hand it over, what it pays and when it is due. For [Edwin’s mare](../apprentice-ui.ts), try **“Bring Edwin four horseshoes. Make them at Forge → Tools, then hand them over here for 9 silver. No deadline.”** Show stock on hand and the next action.

**Check** every character who offers work across [conversations](../conversation.ts), the journal, [Commissions](../commission-board.ts) and [Customers](../customer-book.ts). Use the actual terms, including deposits and optional bonuses. Compare Edwin, a timed patron job and a repeat customer before acceptance, after deferral and on reload. Ask a new player to describe the job and payment without interpreting the quote.

### D09 · A Guide for a first playthrough

Review every [Guide entry](../start-menu.ts). Lead with what the player can do, when it matters and where to go. Define unfamiliar words before giving scores or exceptions. Separate first steps for the two starts from later options. Match the revised lessons, costs, map and controls.

- **Reading a brief** — “A brief describes the job a customer is offering. Open Commissions to see what to make, what the customer will pay and when it’s due.” Show why a grind score of 55 misses a required 60 by five. Distinguish a preference from a minimum.
- **Cutting contests** — “A customer who buys your sword may compete with it the next morning. The owner pays the 12 silver entry fee. Check your journal for news.” Then explain how balance or reach helps and where to find the sword in Collection.

**Check** at 1280 × 720 with keyboard and Xbox scrolling. Have a newcomer find an order, explain a missed requirement, identify who competes and find the result. Record the words that still cause hesitation.

### D10 · Nightfall and waking up

Use the [workshop clock](../shift.ts) to change [River Gate lighting](../lighting.ts) from morning through afternoon, dusk and night. Keep the forge, paths and labels readable. At the bed, lower and tilt the [first-person camera](../first.ts), fade to black, pause, advance to morning once, then fade up and rise facing the workshop. Offer a short fade with reduced motion.

**Check** the same hour after work, travel and reload in both graphics modes. Reading the journal freezes time. Test an overnight trip, a normal rest, interrupted animation and repeated input. Match the sky to the clock and restore movement. Process each midnight’s wages and deadlines once. Sleep refills stamina. Overnight travel preserves the smith’s existing stamina. Compare [scenery](../scenery.browser.test.cjs) and frame times on the laptop.

### D11 · Confirm JSON downloads

Show a visible, announced status next to the initiating control in [Load Game](../title-screen.ts) and [Rest](../ledger.ts). After [requesting the download](../save-file.ts), show the filename and **“Download requested. Check your browser’s downloads.”** Report detectable errors with a retry action. The browser controls final storage.

**Check** [file transfer](../save-file.browser.test.cjs) for the current game, autosave and named slots. Match the message to the downloaded file and reimport it. Simulate a failed export. Keep the screen, focus and existing saves intact. Verify that a storage warning remains visible.

**Additional task · Hide workshop station nametags by default.** Check [the workshop](../workshop.browser.test.cjs) on entry and reload. Show and hide the labels with H, D-pad Up and Settings. Check the aiming dot, mouse hint, master’s directions, nearby prompts and journal routes with the labels off. Turn them on and walk to the Forge by its label.

### D12 · Replay the first eight days

Run the [build and simulations](../README.md), affected browser tests and the full browser runner. Play a fresh apprenticeship through day eight with keyboard and mouse, then Xbox. Record first forge, first sleep, purchases, round-trip time, first dagger and any idle days. Verify a single ore checkout, no calendar waiting, real travel home and a clear next job.

Repeat with a spoiled dagger, a mid-lesson restore, a save away from home and a JSON transfer. Compare an independent smith who stays local and declines work. Record automated results separately from player feedback, physical controller feel and laptop readability. Reopen the relevant debug row for any regression. Keep sandbox progress unchanged.
