# By The Sword

[Resume By The Sword](docs/SESSION_HANDOFF.md) · [Debug sessions](docs/DEBUG_SESSIONS.md) · [UX improvement roadmap (proposals)](docs/UX_ROADMAP.md) · [Start a topic session](docs/SESSIONS.md) · [Sandbox design](docs/GAME_DESIGN.md#sandbox-career)

[Play in your browser](https://jonragland.com/by-the-sword/) · WebGL 2 required. The development build opens on the [title screen](#starting-a-career).

The [release workflow](#publishing) tests and publishes the game on every push to `main`. Develop and test in `dist/`.

Run `npm ci`, then `bash build.sh` and `python -m http.server 3000 -d dist`. Open localhost on port 3000 in a WebGL 2 browser. Collection data lives in browser storage. Run `node test.cjs` with Chromium installed at /usr/bin/chromium and the server running.

[Game design and development guide](docs/GAME_DESIGN.md) · [Sandbox roadmap](docs/CAMPAIGN_ROADMAP.md#sandbox-development) · [Skill and timing baseline](docs/SKILL_AND_TIMING_BASELINE.md)

**Development direction · A replayable smithing sandbox.** Forge by hand, build a name across regions and follow the lives of your weapons. Customers, their contacts and changing markets create opportunities. Staying at River Gate is a complete career. Other workshops are optional. Read the [design](docs/GAME_DESIGN.md#sandbox-career), [replayability checks](docs/GAME_DESIGN.md#replayability-tests) and [current handoff](docs/SESSION_HANDOFF.md) before continuing.

**Development build · v0.14.** At River Gate choose [Work independently](#work-independently) or [Learn with the master](#first-shift). Both lead into the same sandbox with [150 buyers across twelve towns](#customers-across-twelve-towns). Choose a station in Workshop or use WASD and E. See the [current career rules](docs/GAME_DESIGN.md#current-career--v014). The save stays under makers-career-v2 on the current origin.

Run all 62 simulation suites with `npm run test:sim`. See the [gameplay expansion](docs/GAMEPLAY_EXPANSION.md) for the seven phases. Run `node discovery.browser.test.cjs` for charters, drawings, materials and travel. Run `node foundation.browser.test.cjs` against the served build for the commission board and market limits. Use `node regional-map.browser.test.cjs` with the local server to check full-screen travel, pause and resume, and gifts across sleep and reload. Set `MAKERS_URL` if serving the build on a different port. The browser test uses a fresh profile.

### Lives of Steel

**A career at the anvil.** Learn with the master for guided practice, or choose Work independently and take Osric’s nail order at Commissions. Keep the promised nails for delivery. Selling spare stock earns quick cash, but each town only wants so much. There are four places in the book. A quiet day is a good time to forge something you want to make.

**Keep a pattern.** After your first personal weapon, choose a shape in Forge → Pattern book. Name it and use the drawing at the bench. Supply the metal and finish all three stages yourself to put the name on that piece. Keep a second good example when you sell one. For the temper and fittings, try Refine → Proof hearth once independent and at Smithing 8. You can keep your specimen or risk destroying it for a better chance to learn.

**Watch for a letter.** Look under Journal → Echoes of the Forge. The carrier’s luck and the quality of your work get separate verdicts. You can examine a fault before taking responsibility. A request stays open for fourteen days. Use Collection to find a weapon by number or name and see who holds it. A strong pattern can attract a guild invitation. Look in Smithing house → Guild for the place and date. Test a loose entry on the straw knight beforehand.

**Build a business if you want one.** Look for the local forge at Trade → Buy → Craft exchange. In another town visit its Craft exchange on arrival. Earn backing, compare a deed with a lesson, and check your cash after rent and payroll. The carters take advance orders from day eight. A signed supply agreement still takes only one place. Its deposit can become a debt. The clerk keeps mail unless you choose a return period.

**Make the place yours.** Open Workshop → Smithing house. Name your house and hang a favourite piece in the hall. With an estate, you can meet past customers and save a signed illustrated page. A guild winner can keep a pattern exclusive or give a pupil a start. A pupil with a counter of their own may compete with you.

On a laptop start with **Automatic** graphics. Try **Performance** if movement is uneven. Play one tab at a time. Longer careers use a local IndexedDB library for named saves and can compress the active game with [fflate](docs/licenses/fflate.txt). [Download a JSON backup](#move-a-saved-game-to-another-computer) before changing browser, device or address.

### Following your work

On the first morning, sell the ten nails through Inventory or the Acworth merchant. Either sale starts the next lesson. After the scrap lessons, make the guided purchase from Nell and come home before your first knife or dagger, even if you have already made a sword.

A rider’s first tool sale can introduce a customer. Named work sold by a rider keeps the same record as a personal cash sale. Check Collection for village weapons and both members of a sold set. Reworking a named weapon changes its recorded grade without adding another piece to the Pattern book. A private sale to Wren stays private. For a guild example, sell publicly. For a first-call pledge or to repair a broken pledge, do all three stages yourself.

Visit the local forge to meet a [rival smith](docs/portrait-sheets/README.md). A pupil introduces themselves in a letter after you endow a school. Open the [house ledger](docs/house-art/README.md) to see each holding and plan a shipment. When visiting a branch, choose River Gate under **Carriage → From** to send stock to that branch.

### Trading rights and the Craft exchange

Both openings start with the River Gate compact. Your seal covers **Acworth** and **Wulfhamstead**. Press **M** and select another town to see its terms. The trading rights page records which markets recognise you and who vouched for you. At home you can pay for a charter. Assistants and consignment merchants use the same rights.

- For a route through people, buy charcoal from Nell on two different days. She can introduce you at Hrafnaburh. A client can also vouch for you after a gift, a referral or a delivery.
- At home, open **Trade → Buy → Craft exchange**. On the road, open **Craft exchange** after arriving. Compare a drawing with the cost of supplies. A signed Fine or Masterwork weapon you made yourself can pay for private instruction. Free it from orders, equipment and sets first. The teacher keeps the weapon.
- Select a drawing to enlarge it for free. Choose **Study** to buy that exact style. Open **Blueprint archive** to browse your River Gate training drawings and newly learned designs by weapon. Each card shows when you can use the part at the Forge. Look for other drawings from commissions, gifts and Smelt.
- A shipment can last just one day. Keep a lot, sell it at an exchange or add it to a suitable weapon at the Forge. It raises difficulty and changes the weapon’s appearance and performance. Starting work spends the lot, even if you scrap the piece. Common or better craftsmanship raises its appraisal. A rumour may describe something a trader saw weeks ago.

Earlier careers keep all their previous trading rights and paired styles. Read the [design notes](docs/GAME_DESIGN.md#exploration-and-technical-discovery) for the rules.

### Buying supplies in the development build

Both starts supply six ore and two hardwood once. Budget for your own work and any retries. Commission deposits are paid in silver.

At **Trade**, choose a supply and type the number of lots or use **−** and **+**. On a controller, use left and right on a quantity, then move down to **Buy** and press A. Check your silver, the total due, what you’ll have left and the finish time. Cancel with B or Escape for free. With five silver at 07:00, buying three ore leaves two silver at 07:15. A lot of hardwood gives two pieces.

- **Acworth** starts with 20 iron ore and 20 charcoal for sale in both openings. After the first week it normally sells four metal lots and ten charcoal per week, enough for two Tier I swords. Stock resets on days 8, 15 and so on. One ore, worn dagger or Acworth billet uses one metal lot. Two hardwood cost 2 silver and use three of the charcoal allowance. Buy one kind of supply per order. Collection takes 15 minutes, or 45 minutes for Acworth billets.
- **Two wrought iron** normally cost 3 silver either way. Refine one ore (1 silver) twice with two charcoal (1 silver each), or smelt one worn dagger (2 silver) with one charcoal. Keep another charcoal for the Forge. In independent play or after First Light, buying the last weekly metal lot in Acworth or Wulfhamstead costs one extra silver. Check the basket total, including on staff trips.
- **Assistants → Assign work** lets every hired assistant collect purchases while you work. Hire them in Assistants for 30 silver each and pay 4 silver each per day. Local pickups need no horse. Collection takes 30 minutes per lot and uses the same local stock. Cancel a waiting pickup for a refund.
- **Trade → Buy → Travel for supplies** opens the atlas. Every town away from home sells basic supplies. Arriving opens the market or introduces the local merchant. Use **Trade · Buy supplies** on the map to reopen a basket after closing it or reloading. Nell in Wulfhamstead also sells a billet. Check out once per trip. All journeys cost three game minutes per road mile, even if you skip the animation.
- **Trade → Buy → Go foraging** takes six working hours when you cannot afford the materials for one knife or dagger. From empty stock you’ll gather one ore and three charcoal. Refine, forge and sell the blade to fund your next purchase.

See the [current rules](docs/GAME_DESIGN.md#buying-supplies) and [supply tests](supplies.test.ts).

### Collecting and selling sets in the development build

Once you can forge a dagger (normally Smithing 10), Aldith may send an order for two daggers with matching guards. Apprentices must also deliver First Light. When the offer arrives, open **Trade → Inventory → Commissions**, select **Aldith** and choose **Review matched sets**. She pays 100 silver for two Common or better daggers. At four Woolford standing you can agree on 110 for Fine or better on both. Her terms survive a reload.

You can compare bids on your own stock in **Inventory → Matched sets** without waiting for a commission.

1. Compare an Acworth billet at Trade (8 silver, 45 minutes) with one at Nell’s market in Wulfhamstead (12 silver, 15 minutes plus travel). At Forge either replaces two wrought iron bars on a Tier I design. Material choices appear when you own a billet. The cost shows how many extra bars the design needs. Use the usual charcoal.
2. Choose **Make for stock** at the Forge. Make two daggers or a sword and dagger with a shared guard or pommel. Under **Inventory → Matched sets**, select the two cards, name the set and review the offers. Aldith wants matching guards. Iven wants the same tier and consistent dagger weights.
3. A Common piece falls short of Fine. Where an extra pass remains, select the piece in Stock or Matched sets and walk to the Forge. Open the Forge for that item number, check stamina and finish time, then choose **Rework**. Lifting commits the pass, even if worse. You can also dismantle the set to free both pieces.
4. Confirm a qualifying sale. Collection shows both members with the same deal and total price. A patron’s individual sword can earn a [special name](docs/SPECIAL_SWORDS.md) only when forged for an eligible order.

Run `node collection.browser.test.cjs`, `node billets.browser.test.cjs`, `node sets.browser.test.cjs` and `node fit.browser.test.cjs` against the local build for the focused checks.

### Hammering and grinding

At River Gate, use **Forge** to work at the anvil and the grinding wheel. Choose a drawing and watch the bare blade or head take its place under the hammer. Each strike lands on the selected section. Tongs grip a sword, dagger or knife at the base. The steel goes into the quench at the length you drew, then onto the stone. Hold **Contact** to turn the wheel. Watch the bevel tilt as you steer and lift when the marker reaches 50.

Your design follows the piece when you set it aside, reload, take an extra pass from Inventory or repair a customer’s weapon. The master’s lessons use a plain scrap dagger. Reduced motion keeps the section and angle visible while suppressing the swing, spin and sparks. The controls, timing windows and scoring are unchanged.

Run `node forge-scenes.browser.test.cjs` against the local build to compare two sword drawings and check that a regrind uses the weapon you picked.

### Proficiency playtest

In the development build, practice widens the hammer, gold quench and Lift brackets for a given design. Knives and daggers retain the first experiment’s timing. Other weapons start with half those full-credit windows at unlock. The anvil advances after the required strikes in each zone. Heat treatment shows only the forged steel. Strike and Quench register on press. On the wheel, keep the bevel at 16–24° and aim for 50 on Lift. Bronze passes at a lower score. The angle guide above the wheel shows how far the spine tilts. Xbox prompts appear when the pad is active. A reserved piece keeps the windows it started with, even after a reload or a change of commission.

On the local server, open `/proficiency-12.html` and make a Tier I sword. Compare the same parts at `/proficiency-100.html`, where the original novice sword timing returns. For the shortest hammer bracket, try four Tier IV parts at `/proficiency-57.html`. Each page saves separately in that tab. See the [timing table and hardware check](docs/SKILL_AND_TIMING_BASELINE.md#session-09-proficiency). Run `node proficiency.browser.test.cjs` for the recovery route, new and old saves and a simulated Xbox trigger.

### Starting a career

On the [title screen](title-screen.ts), select **New Game** to start at River Gate or **Load Game** to open your autosave or a named save from Rest. Starting over or restoring a named save asks before replacing an existing autosave. Named saves stay in the library. **Settings** opens the workshop controls and preferences. Graphics changes here apply as soon as you start.

The game requests fullscreen when you start a career or load a save from the title. Use **Settings → Start game in → Windowed** to remember a different preference. The **Enter fullscreen** and **Exit fullscreen** buttons change the current view. Esc also exits fullscreen. If your browser blocks the request, the game continues in its window. A controller alone may not activate fullscreen.

The buttons fade first. The [painting](textures/title.webp) stays visible until the workshop and ledger assets finish loading and the workshop draws its first frame. The browser’s reduced motion setting skips both fades. The workshop controls and sound effects become active when the painting clears.

Use the normal game URL for [title checks](title.browser.test.cjs). Add `?career=1` to open the current career directly for repeat workshop checks. The practice commission pages still open their isolated careers directly.

### A guide for a first playthrough

Open **Menu → Guide** from the title or workshop. Press **P**, then **Q**, or Xbox **Menu**, then **LB**. Both opening paths are on the first page. Click a topic or use **Z/C** or **LT/RT** to jump between topics. Scroll with the arrow keys, mouse wheel or right stick.

- **Lessons**, **Trade** and **Forge** take an apprentice from Osric’s first nails through the return from Nell and a signed knife or dagger. Independent smiths can stay local and choose individual lessons.
- **Jobs** explains how to [read an offer](#reading-a-job-offer). Tide Line requires at least 60 for the edge. A grind score of 55 is five points short, even with 80 in the other stages. Select the job in Commissions and check the sword in **Trade → Inventory → Commissions → Deliver · Review finish**.
- **Contests** explains how a [sword buyer can compete](#independent-lives). The owner needs 12 silver left for entry. If a witness brings news, find the sword number in your journal and open it in **Collection**.

Run [the Guide check](guide.browser.test.cjs) with `node guide.browser.test.cjs` on the served build. At 1280 × 720 it checks the visible instructions, keyboard and simulated Xbox navigation, unchanged progress and the refusal in Inspect.

### Nightfall and waking up

The sky and the light through the doors follow the time on **Journal**. Reading leaves the clock where it is. After dark, follow the light on the path to the forge.

Choose **Rest → Rest until morning** at the cot. You wake facing the Forge at 07:00 with 120 stamina. Close Rest with **Escape**, **B** or **Close** to walk again. Work or travel before sleeping again. To skip the camera movement and use a short fade, turn on reduced motion on your device.

Taking the road overnight keeps your current stamina. Midnight still brings wages and village order deadlines. If you get home at 00:24, you can sleep until 07:00 that morning without crossing another midnight.

Run `node nightfall.browser.test.cjs` on the served build to compare the same hour after work, travel and reload in Performance and High.

### Move a saved game to another computer

1. On the title screen, choose **Load Game → Download JSON** beside your autosave or a named save. In the workshop, **Rest → Download current game (.json)** captures your current progress, even if browser storage is full.
2. Look for **Download requested** and the filename below the button. Check your browser’s downloads to confirm the file was saved. If the request fails, choose **Retry download**.
3. Copy the `.json` file to the other computer. Open [By The Sword](https://jonragland.com/by-the-sword/) and choose **Load Game → Import JSON**.
4. Check the name, day and silver. Choose **Load Game** to replace the autosave on this computer, or **Cancel** to leave it alone. Named saves stay in the library. To keep a named copy of the imported game, save it at Rest.

The import limit is 10 MiB. An oversized download asks for confirmation because it can only serve as an archive. Files that contain a customer book must include all 150 buyers. A browser save with a smaller book fills in the missing buyers when you resume play.

Each file carries one snapshot. The two computers keep separate progress and settings. Use files you trust and keep the original until you’ve reloaded the game on the new computer. Run `node save-file.browser.test.cjs` against the served build to test a transfer between two fresh browser profiles.

### River Gate audio

The score starts on the title screen. If your browser blocks autoplay, click or press a key. The same track continues into the workshop. Walk from the yard toward the hearth to hear the birds recede. The music continues while you forge, inspect weapons, open the map and travel. It pauses for commission fights and background tabs.

The map’s speaker button switches to a separate tune. Press it again or leave the map to pick up the workshop score where you left off.

Use **Menu → Settings → Music volume** to choose Off, Faint, Soft (default) or Full. Off leaves the birds and workshop effects on. The speaker button and **Workshop sound** mute both music and effects. The browser remembers these settings separately from career progress.

The anvil alternates between [two recorded hammer blows](audio/README.md#hammer-and-footsteps), starting with either one at random. See **Menu → Guide → Forge recordings** for credits. Run `node hammer.browser.test.cjs` to check the strikes and `node fp.test.cjs` to check footstep levels and spacing.

Knives, daggers and spearheads give a short hiss in the trough. Swords, axes and maces hiss longer. The [wet grindstone](audio/README.md#quenching-and-grinding) sounds only while you hold the blade against it. Run `node forge-audio.browser.test.cjs` on the served build to check weapon selection, sustained contact, lift, interrupted passes and mute.

RandomMind’s *The Bard’s Tale* opens the loop. Kevin MacLeod’s *The Britons* starts at 2:30 and the first song returns at 7:35. Both play over isaiah658’s field recording *Ambient Bird Sounds*. See **Menu → Guide → Music credits** in the game or the [recordings and licenses](audio/README.md). Run `node audio.browser.test.cjs` on the served build to check credits, volume, both transitions, recovery from an unexpected pause and missing files.

### Hiring and managing assistants

Open **Assistants** between Commissions and Collection. You can hire Mira, Aldwin, Hild, Godric, Edith and Leofric. Each costs 30 silver to hire and 4 silver at midnight. A full team costs 180 silver up front and 24 silver per day. The list shows the current job, its finish time and the number waiting, or whether each person is available.

Choose **Assign work** or **Manage work** to open that person’s page in **Assistants → Assign work**. Select a name there to switch workers. Queue paid pickups, charcoal, nails, horseshoes, refining or smelting. Work, sleep or travel to advance all six queues together. A waiting job can be canceled to recover supplies. The first job is already in progress.

Pay overdue wages from Assistants or Staff. Once the queue is empty and the wages are paid, choose **Fire** and confirm. Hiring again costs the same and preserves experience and remaining stamina. Trade and Staff both link to the same roster.

Run `node assistants.browser.test.cjs` and `node delegation.test.cjs` against the development build for a full team and a returning player with Mira.

### Specialists and patterns

Teach an assistant on a real blade in an independent career or after First Light. You can keep forging alone for your whole career.

1. Start a commission or a weapon for stock. At the hammer, trough or wheel, choose **Set aside**. The iron and fuel are already paid for.
2. Open **Assistants → Assign work → Specialists and patterns**. Choose a worker, check the stamina cost and finish time, then assign the stage. Work, travel or sleep while they practise. Cancel a waiting lesson under **Production and queues**.
3. Each worker’s first attempt at each stage needs correction. It costs time and stamina. Retry on the same piece or take over at the Forge. Each attempt earns 10 stage XP. A successful stage stays on that blade, and a commission still needs delivery.
4. Reach **20 XP in each stage** across the team. One worker can learn several stages. In **Inventory**, choose **Designate as master** on a weapon you forged entirely by hand. Use a free piece outside a set or commission. You can keep, pair or sell the original.
5. Return to **Specialists and patterns**. Check the crew, grade, supplies, wages and finish time before booking a copy. Each copy needs fresh iron and charcoal, including a matching billet if you used one. Leave those workers free for the job.

All patterns share one staff bench. At 07:00, book a Tier I sword and queue a Tier I dagger. The sword finishes at 11:30 and the dagger at 16:00. **Cancel waiting copy** returns its supplies and same-day stamina. Your own Forge stays available. Staff earn stage XP from copies too. Once every assigned stage has 40 XP, copies can reach Fine. Make your own exceptional sword for a Masterwork request.

See the [simulation](specialists.test.ts) and run [the browser test](specialists.browser.test.cjs) with `node specialists.browser.test.cjs` on the served build.

### Sending an assistant to market

Every assistant can travel, buy and sell. Their occupations describe their backgrounds. The workshop starts with an empty stable, including in returning careers.

1. Open **Trade → Buy → Stable & supplies**. Buy a horse for 40 silver. It carries two lots each way, or three weapons if carrying only weapons. Worn daggers count too. A wagon costs another 25 silver and raises capacity to ten lots each way. Each trip needs its own free horse and automatically takes a free wagon for a larger load.
2. Open **Assistants → Trade trip** on an idle hire with wages paid. Choose any of the twelve towns. Set the number of lots for each purchase and sale. You can combine them. For example, sell 20 nails and return with 4 hardwood on one horse. Choose a free weapon by number to see the destination’s cash bid. Sending a rider reserves the sale there. Silver comes back with the rider. To leave it on [consignment](#selling-a-weapon) instead, send the rider from Inventory.
3. Check the two loads, prices, stamina and return time. **Send** takes the goods for sale and the purchase money immediately. Work or sleep to advance the clock. The assistant brings back the purchases and sale proceeds, then releases the transport. Your own journey stays where you left it.

Run `node trade-trips.browser.test.cjs` on the served build to check transport purchases, a mixed order, controller navigation and the return across a reload. See [trade rules](docs/GAME_DESIGN.md#assistant-trade-trips) and the [simulation](trade-trips.test.ts).

### Cargo and favors

**Have a rider deliver a commission.** Forge a weapon for an accepted patron letter. To change its finish, open **Inspect**, choose the finish and keep the piece. In **Assistants → Trade trip**, select the town shown in Commissions. Set **Send** to 1 beside the buyer and weapon number. For Aldith, accept her pair order, assemble two daggers as a set and choose Wulfhamstead. Village orders and requests in Customers still have their own counters.

- Check the **handover** time. Lady Mara’s round takes an hour each way from Acworth, plus 15 minutes on business. Her 30-silver fee includes a 6-silver deposit. For an 85-silver sword in River mist, a handover at 23:59 on the due day brings home 114 silver. At midnight it brings 109 and earns no trust.
- You can add ordinary purchases and sales. Keep room for a possible refusal. A pair plus one worn dagger fits on a horse. A pair plus two needs a wagon. A refused pair returns together under its original name.
- Check **Assistants** for the rider and **Collection** for accepted work. Your rider brings back the money and purchases. For a guild trial, deliver in person.

**Back Nell’s wool shipment.** In **Assistants → Trade trip → Wulfhamstead**, leave other quantities at zero and set **Fund** to 1. One shipment a week costs 24 silver up front. From 07:00 the rider has a 60% chance to bring 36 silver home at 14:03, a 20% chance to bring it a day later and a 20% chance to come home empty. Wages still fall due at midnight. Keep working while you wait. If you run out of silver and stock, use **Trade → Buy → Go foraging**.

After the first profitable return, choose **Trade → Buy → Call in Nell’s favor** for one free Wulfhamstead billet. It replaces two wrought iron bars at the Forge, even when Wulfhamstead’s public stalls have sold out. You can keep the favor for later. Further shipments pay in silver alone.

See the [cargo simulation](cargo.test.ts) and run `node cargo.browser.test.cjs` on the served build to check both restores, the pair and the favor.

### Managing commissions

Use **Trade → Inventory → Commissions**. The **Commissions** heading walks you to Trade and opens the board on arrival. Pick a received offer or accepted job to see its terms, progress and available actions. Choose **Past orders** for completed business. Selecting work for the Forge still requires a walk to the anvil.

**You have four places in total.** A letter takes one when it arrives. It keeps that place while you decide, work, store the finished piece or send a rider. Village orders, the master’s visits, personal requests and matched pairs all count. Deliver, decline or otherwise close a job to free a place. Old careers keep all signed work, even above four.

Most mornings can pass without a new order. Once a day, word of your work can bring one new customer or a familiar face. Renown, trust and previous deliveries help. Declining a letter or reloading the game gives no extra draw. Some clients bring a missing drawing when you agree to the work. Check the offer before accepting.

Choose **Workshop → Ask the master**. His advice changes with your work. When Lady Mara visits Trade, choose **Speak to Lady Mara** to hear why she wants Last Crossing. **Review later** keeps her invitation open. Only **Accept brief** starts the deadline and adds her silver deposit.

The Forge shows the customer and job on the selected design. **Make for stock** removes the commission from your next design. Parts and applied specs stay with the job. **Set aside** keeps paid materials and completed stages. Select the job in Commissions and walk to the anvil. Choose **Open Forge**, check the item number and press **Resume**. You restart the unfinished stage without paying for the materials again. A finished piece can be tested at the straw knight, sold, scrapped for a restart or reviewed for delivery. Selling it for the current cash bid leaves the commission open. A full market may refuse the sale. Scrapping spends the materials. Buy materials for each new attempt.

Run `node commission-board.browser.test.cjs` on the development build for two of Iven’s orders, switch and resume, trial selection, sale, scrap and delivery.

### First Light and the road to Woolford

On the Commissions board choose **Speak to Quartermaster Iven**. A referral adds **Recommended by Lady Mara** to the invitation. Iven explains the request in person and recalls her brother’s gift only if she recommended you. His terms are the same either way. Choose **Review later** to return to the invitation or **Accept brief** to start the deadline and keep the details in the journal.

Try the tab-local saves at `/recommended.html` and `/first-light.html` on the development server. The first includes Mara’s recommendation. The second has no recorded introduction. Neither changes your normal career.

Open **World map & gifts** and travel from Acworth to Wulfhamstead. Nell greets you at her Woolford stall. During the buying lesson, choose **Other business** for her regular stall. **Gifts & letters** shows the courier terms. The journey takes 3 hours 24 minutes. Talking costs no extra time. Select Wulfhamstead again while there to see Nell or use the satchel to choose another town. Escape or B backs out one layer at a time.

See the [full portrait sheets](docs/portrait-sheets/README.md) for the cast and export instructions. Run `node portrait-assets.browser.test.cjs` to check every character image and the missing-art fallbacks.

The historical `node portraits.browser.test.cjs` covers the master and Lady Mara. It checks the [six lesson portraits](docs/GAME_DESIGN.md#the-master-blacksmith), walks through **From ore to sale**, replays all three lessons and compares the controls and timing targets with a paid dagger at the same Smithing level. Set `PASS_SHOTS` to a local directory to save the comparisons. Run `node integrated.browser.test.cjs` for Iven, Nell, interrupted travel and recovery from a lost sword. See the [River Gate measurements](docs/INTEGRATED_PASS.md) for the laptop check.

### Wren, Wulfric and Second Watch

Open `/wharf.html` on the development server to try Sessions 16–18 in a separate tab-local career. Your rack holds a sword and two daggers. You have charcoal but no wrought iron.

1. In **Inventory**, speak to Wren. Show her how to draw the dagger. She remembers the guard even if you sell the dagger. Reopen her conversation to review a pair. Two free daggers of Common quality or better with matching blades and guards earn their stock values plus 10 silver. Dismantle a named set to free its members first. Check both numbers before selling. Both daggers share a receipt in Collection. Choose **Keep the directions** when Wren offers to mark the stall.
2. Open **World map & gifts** and travel to **Hrafnaburh**. Wulfric sells two wrought iron bars for 6 silver per visit, at most once per day. They go straight into Supplies. Choose ordinary bars at the Forge to use them. If you keep the pair, you can earn the same introduction by buying two charcoal for 2 silver from Nell in **Wulfhamstead** on two different days. Select the current town to visit again.
3. Travel home to Acworth. Speak to Iven, accept **First Light** and review sword #3 in Commissions to deliver it. Work six hours or sleep at Rest. Open the **Patrol report** in the journal. The watch’s verdict changes River Gate standing by one point, up for survival or down for a loss, with a floor of zero. The film is available immediately. Watching or skipping it never settles the report.
4. Visit Wulfric again the next morning for the other two bars. Travel home and open **Because of** under **Second Watch** to trace the duel to the original sale. Accept the optional brief and walk to the Forge. The draft starts with the four matching parts. Make the sword with Wulfric’s iron, finish each stage at 40 or better and deliver it. Tide Line remains available.

Run `node contacts.browser.test.cjs`, `node patrol.browser.test.cjs` and `node wharf.browser.test.cjs` against `dist/` for both introductions, the named restore and the full route through Collection.

### Commission fights in the development build

For Lady Mara’s demo, open `/last-crossing.html` on the development server. Accept **Last Crossing**, forge the sword and press **Deliver**. The final starts immediately. Mara’s brother fights with your sword and tells you how it handled, then Mara gives her verdict. **Report** skips to the feedback. Close the scene to see your receipt. Both this demo and Iven’s `/first-light.html` save separately in the current tab. Run `node mara-demo.browser.test.cjs` to check both delivery buttons and automatic feedback.

In a regular career, accept Lady Mara’s **Last Crossing** after Osric’s knife, or Quartermaster Iven’s **First Light**. In the Forge, ◆ marks a requested part. Open **Design specs** to choose a preset or adjust length, mass and balance. Inertia updates automatically. On a controller choose a preset with A, then press B to keep it. Cancel or Escape discards the draft. The three stages determine the finished sword. Compare it with the saved plan at inspection. For an introduction, match the parts and handling and meet the usual on-time stage targets. A defeat still allows a referral. See the [playtest and calibration](docs/FORGE_TUNING.md).

Deliver Lady Mara’s Last Crossing or Quartermaster Iven’s First Light. Use **Watch final** or **Watch fight** on the receipt, or open the sword in Collection. The original delivery awards standing and a qualifying recommendation once. Watch again or skip directly to the customer’s report without changing the reward.

Iven gives one observation when he takes the sword. If his patrolman survives, Iven tells the watch about your work. If the patrolman falls, a surviving scout reports what happened.

The [encounter demo](encounters/README.md) also has eight experimental commissions, a mace, editable measurements and a practice forge. Serve the built `/encounters/` path to try them. These experiments use separate tab storage. Run `node specs.browser.test.cjs` and `node encounters.browser.test.cjs` against the local build to check new and old pieces.

### The Twelve Kingdoms

Open **World map & gifts** from Workshop or press **M**. Select an open settlement to send the wagon along the shortest route. The satchel lists all twelve. Select a closed town to review trading rights. Drag to pan and pinch or scroll to zoom. The book shows your journeys. Use **Gifts** or a town’s envelope for the original courier contacts.

A gift earns standing when it arrives. For example, at Smithing 30 with no renown, send Lady Mara a sword with a hammer score of at least 70 by 23:00. Her first good gift earns two renown in time for the midnight check, provided you keep both points. That can bring Edwin’s bulk order into consideration. He may visit on a later day. A courier who leaves a minute later misses that check. You can sleep through the delivery and read her reply in **Gifts**.

**B**, **Esc** or **Close** backs out one panel at a time. On the road it pauses the wagon. Resume or skip to arrive. In another town, check your arrival time and choose **Travel home to Acworth** or **Stay here**. Arriving home in Acworth closes the map and returns you to the workshop. Reloading resumes your town or journey, including a deliberate pause.

Leave Acworth at 07:00 and you’ll reach Wulfhamstead at 10:24. Spend 15 minutes buying supplies and take the road home to arrive at 14:03.

**Xbox** — Press View to start on your town. Tap the D-pad or flick the left stick once per town. From Acworth, tap Left to preview Wulfhamstead. Read the stops, miles and arrival time. Y opens the book, X opens Gifts and B returns to the preview. Press A to take that road. On the road, choose Pause or Skip with Left or Right, then press A.

Use the right stick to pan and LT/RT to zoom. LB/RB move through the map controls. From a town, one RB highlights the satchel and a second highlights Trade when available. At Nell’s stall, back out to the map and tap Right to preview Acworth. Run `node gamepad.browser.test.cjs --map` on the served build to replay the controller trip.

The map files live in `atlas/`. The build bundles the interface with the game and copies its illustrations, fonts and licenses from `textures/kingdoms/`. The map loads those assets when opened.

### Straw knight browser test

After `npm ci`, run `npm run test:trial`. The test builds the game, starts a temporary local server and runs Playwright in headless Chromium. It uses `CHROMIUM_PATH`, system Chromium at `/usr/bin/chromium`, or Playwright’s Chromium (install with `npx playwright install chromium`).

The test exercises all three keyboard, mouse and toolbar actions, checks movement and missed actions, and verifies that completed assessments survive practice and reloading. It also opens a specific piece from Inventory and checks that testing preserves the other item details and XP. It saves desktop and phone screenshots to `/tmp/trial.png` and `/tmp/knightMobile.png`.

### Finding your work

Approach a station and press **E** or **A**. Closing it leaves you where you stood. **Workshop** lists destinations, lessons, the recipe book and accounts. **Journal** (J or Y) records milestones, people you have dealt with and completed work.

At **Trade**, open **Inventory → Commissions** to answer an offer or deliver an order. New offers appear one at a time with the customer’s portrait. Choose **Buy** for supplies or **Sell** to open the same 3D view as **Inventory** (X). Select a finished tool batch or weapon to check the price and sell it.

Press **M** or **View** for the world map. At home, closing it returns you to your position in the workshop. Away, you can stay in town or pause a journey. Returning home requires a separate choice.

### Working at the furnaces

Walk to **Refine**. The raw materials panel shows quantities and highlights what the chosen recipe uses. Stocks update after each firing. Select a recipe and choose **Refine**. Start at one batch, adjust the number or use **Max**. Compare the full cost and output before confirming. The master’s charcoal lesson ends after one firing.

At **Smelt**, move focus to preview a weapon. Toggle boxes with A, Space or a click. Choose **Smelt** and review the names before confirming destruction. Reserved sets and heirlooms are protected. Both stations save after each completed firing. Reloading leaves the rest unprocessed. Cancel before starting with B or Escape.

### Forge gallery

Walk up to the anvil and press **E** or **A** to open the Forge. Choose a part and style for each slot. After a reload, return to the anvil to resume or scrap paid work. At Smithing 5 or above, **Make Your Mark** opens after the current batch or on your next Forge visit if you have no signature. Your signature stays on file. **Workshop → Change your mark** changes it for future pieces.

After the last stage, rotate and zoom the finished weapon and read its quality. The piece is already in Inventory. Choose **Return to Forge** to craft again or **Return to Workshop** to stand at the anvil.

Run `node atelier.test.cjs` for gallery checks with an isolated career fixture.

### First-person controls

Use WASD to walk. Click empty workshop space to capture the mouse and turn. Press E or click while captured to use a nearby station. Tap Alt to release or recapture the cursor. If capture is unavailable, drag to look or use the arrow keys. Escape releases the mouse or closes the desk. On touch devices, use the stick and swipe to look.

**Station labels start hidden.** Press H or D-pad Up in the workshop to show or hide them, or use **Menu → Settings → Station labels**. The choice lasts until you reload. Click a label to walk there. With labels off, nearby stations still show a prompt and **Workshop** offers routes to all ten stations. Take over a walk with WASD, the arrow keys or either stick. Escape or B stops the walk.

See the [action inventory](docs/INPUT_ACTIONS.md) for bindings, focus, held inputs and test coverage. In the model viewer, Shift-drag rotates a zoomed piece.

### Xbox controls in the development build

Use a standard Xbox controller on localhost or HTTPS. Press and release a button with the game focused. In the yard, LB/RB highlight Workshop, Commissions, Assistants, Collection, Journal, Inventory, Perks and Menu. Press A to choose, or B to resume walking. Inside a menu, LB/RB switch its own categories. LT/RT move left or right through pages, parts, products or stock and stop at the ends. Controller input hides the cursor and aiming dot. Move through the grid with the left stick or D-pad. A selects and B backs out. Use the right stick to scroll long menus. Press the controller Menu button, press P or click Menu to open Settings. Choose Fullscreen there. A browser may require a click or Enter. One RB opens Controls with the Xbox and keyboard bindings for each activity. In the yard use the sticks to walk and look, A or RT at a nearby station, X for Inventory, Y for the journal and View for the map. For a name, A types, X erases, Y accepts and B cancels.

The same menus support Q/E for categories, Z/C for the second row, arrows or WASD to move, Enter to choose and Escape to return. Click or tap a heading to jump to its page. Mouse or touch input clears the key hints.

In Stock and the full weapon viewer, tilt the right stick to rotate the weapon immediately. Move the left stick to browse choices while turning it. In Stock, LT/RT switch items and **X + LT/RT** zooms. In the full viewer, LT/RT zoom directly. Hold X and move the left stick to pan a close-up. Center the stick to resume browsing. B returns to the workshop.

See the [full controller bindings and coverage](docs/INPUT_ACTIONS.md#xbox-controls). Run `node gamepad.test.cjs` for input timing and `node gamepad.browser.test.cjs` with the local build served on port 3000 for the simulated controller-only career. The [menu checks](menus.browser.test.cjs) cover both input devices and grid changes on phones. All three run in `node test.cjs`. A physical controller check is still needed for trigger feel and reading prompts at playing distance.

### Recipe book

Open **Workshop → Recipe book**. The left page lists the metal, charcoal and stamina for each weapon and tool batch. The right page shows all eight refining recipes, their minimum Smithing levels and the current effects of your perks. Use Z/C or LT/RT to switch pages. You can read both pages before unlocking a recipe.

Every weapon takes one charcoal. The highest-tier part sets the metal. A Tier I knife, dagger or polearm takes two wrought iron bars and 40 stamina, an axe or mace takes three and 60, and a sword takes four and 80. Each higher tier adds 10 stamina and keeps the bar count. See the [cost table](docs/GAME_DESIGN.md#recipe-book). Run `node recipe-book.browser.test.cjs` against the served build to verify the journal and the Forge.

### Work independently

Choose **New Game → Work independently** to start with 120 stamina, six ore and no commitments. At **Trade → Inventory → Commissions**, Osric offers 10 silver for 30 nails. Make three batches at **Forge → Tools**, then choose **Deliver from stock**. Osric can send Edwin, who pays 8 silver for four horseshoes. While you wait, make tools for stock and sell loose batches in **Inventory**.

Either buyer can return on a later day until you unlock daggers. Trade restocks three metal lots for the nails or two for the shoes. Ore starts at one silver per lot. Even at the renown limit you can keep earning silver and trust. Keep one ore and three charcoal for your first blade. Choose a mark at Smithing 5. Knives unlock at 7 (140 XP), daggers at 10 (200 XP) and swords at 12 (240 XP). Choose an individual lesson in **Workshop**. This takes you to the anvil for that lesson. You can leave with Escape or B and return to the last section you reached.

Choose **Knife** at the far left of the Forge, just before **Dagger**. Start with a Sheepsfoot or Drop point and learn more knife designs through smelting. A plain Common knife has a base value of 14 silver. Compare your options before you forge.

- Sell a marked Common or better knife or dagger from Inventory. The first such sale earns one renown at River Gate.
- Accept **The working knife** for Osric. He needs a signed knife and will refuse a dagger. He advances 5 of 20 silver and values the shape. A strong on-time delivery earns two personal trust. A Common knife earns one River Gate renown. **Tide Line** requires Smithing 12 and either two renown or Iven’s trust.
- Accept **Market day** for Nell at Smithing 10. She wants a signed dagger. She offers 50 silver with no advance and requires at least 55 at the wheel. Her order earns standing in Woolford.

These letters can arrive once you qualify. Both commissions add stock value and can pay a finish bonus. Deliver through **Trade → Inventory → Commissions → Deliver · Review finish**. Declining a patron’s brief in Commissions sets that offer aside for at least three days. Review later leaves it available. You can keep working here without taking a letter or traveling.

Run [the opening comparison](freedom.test.ts) with `npm run test:sim` and [the browser playthrough](freedom.browser.test.cjs) with `node freedom.browser.test.cjs` on the served build.

### Reading a job offer

The lines under the customer’s words tell you what to make, where to deliver it, how much you’ll earn and when it’s due. You can review the offer before committing your stock.

- **Named commissions.** Accept to start the clock. A preferred score helps your reputation. A required score must be met in every listed stage. Take Lady Mara’s sword to **Trade → Inventory → Commissions → Deliver · Review finish**. Her 6 silver up front leaves 24 of the fee to collect, plus the sword’s stock value. Choose River mist and deliver on time for another 5. A late handover still pays the balance and stock value.
- **Village orders.** Check the quantity at **Trade → Inventory → Commissions**. Make up any shortfall and choose **Deliver from stock** by the end of the day shown. The order expires the following morning.
- **Personal and repeat requests.** In a received request in **Commissions**, compare the fixed price with any separate offer for stock. Check the fittings and minimum score under the quote. Deliver in Commissions for the agreed total. There’s no deadline.

### Customers across twelve towns

Look in **Commissions** for received work. An agreement saved before the change stays open. Select the request to compare requirements, payment, matching stock and any separate bid. A visit, tool sale or potential referral alone does not add names to this board.

A buyer might want a part because of their trade, a family habit or something that went wrong last time. Check the terms below their words for the exact design and payment. Try choosing a different grip on a knife when the buyer leaves it up to you. On a later visit, look for the old item number and the change they want. Browsing and reloading keep the same offer. A new career can change the opening line, initial needs, purses and distant contacts.

You can take received personal work between lessons. The hidden simulation still keeps individual needs, prices and transaction histories across towns.

- Sell tools through **Inventory**. A receipt shows the result of the sale.
- Make a signed weapon for stock. Leave it unequipped and free of commissions and sets. Buyers pay stock value for Common or better, plus 8 silver for a favorite part and 6 for a score of at least 75 in their chosen stage. Recent sales of the same shape can reduce the bonus in River Gate or Woolford. The budget caps the total. Compare prices before confirming a sale.
- After delivery, look for a repeat request on a later day. A collector may also write after acquiring a named blade.
- Compare the consequences of taking a received job with keeping the weapon for a later commission or selling for cash.

Use `npm run test:sim` for the simulation and `node received-work.browser.test.cjs` for the board, saved delivery and history.

### Word of mouth

A satisfied customer can tell a contact about a specific weapon you delivered. A clean finish may impress one buyer while a sound quench interests another. Look for the name and piece behind a new request. The customer network stays private. You can keep working while word spreads.

### Smithing and regional reputation

Earn Smithing XP by working at the forge. Each new level costs 20 XP through 12, 30 through 30, 50 through 70 and 155 thereafter. Smithing 10 takes 200 XP and Smithing 100 takes 7,430 XP. Spend Endurance points in **Perks** to raise the learning limit. Nails teach to 10, horseshoes to 25 and refining and smelting to 30. Finish all three stages yourself to keep training. A design stops teaching 50 levels above its difficulty. Switch to another weapon or tier when that happens.

A Fine customer sale earns one point of local standing and a Masterwork earns two. A direct handover builds your name in the buyer’s region. A consignment counts in the market that sells it. The first public knife or dagger still earns one at River Gate, counted toward any grade award there. A village order or matched set pays one point, or two for a delivery made entirely of Masterworks. A named commission earns one, or two for a strong, on-time Masterwork. Personal trust stays with the individual.

**Perks** shows your River Gate renown, weekly earnings, current limit and play time when each higher-tier customer offer first appeared. Each region can gain 14 points per game week, to a maximum of 100. The first ten are open immediately. After that the limit is five plus one for every two weapons you forge completely by hand. For example, at 50 weapons the limit is 30. Selling at the limit still pays silver. Try building standing in another town or keep a fine piece for next week.

### Your maker’s mark

Open **Perks → Maker’s mark**. On the left, check overall recognition, the last eight changes, craftsmanship, reliability, prestige and regional standing. On the right, compare the six weapon families. The HUD shows River Gate standing. **Overall recognition keeps growing past 100.**

- **Made** counts weapons you finished at all three stations yourself. Each four finishes earn one practice rank in that family. Each rank saves one stamina and makes timing a little easier. All six families can reach Master at 16. Smithing, drawings and your hammer, quench and grind still decide what you can make and how well it turns out.
- **Renown** comes from public work. You can master a weapon in private while buyers know you for something else. Make a signed axe for stock and sell it to start building a name for axes. Two ordinary Common axes can clear the uncertainty discount. Repeated basic sales soon draw little notice.
- **Mark** shows percentage points on the local merchant’s cash rate. A strong name also helps stall sales and can improve personal offers. A market can still fill up. Try a different family or send the next piece to another town.

Your specialty can change as you work. The workshop looks at your last 32 personal finishes and the market looks at your last 32 public weapon results. Earned practice stays with you. A reputation for swords will bring more sword work, while buyers still ask about other weapons. You can keep a varied trade or build several masteries. Nobody asks you to pick a career path.

A personally made Masterwork, an advanced design or a rare material can attract a collector once people see the piece. Buying supplies or drawings alone earns no recognition. Selling rough work, missing a deadline or breaking a witnessed promise can hurt your name. Check your record after a patrol or a witnessed cutting contest too.

**Read a collector’s offer before accepting.** Some buyers remember a particular piece by number. They may offer an extra lot on delivery. Others will trade a drawing for a free, unequipped Masterwork you made yourself. Select the illustration to inspect the exact style for free. Confirming that exchange hands over the weapon and closes the request without silver. You can take the paid job instead. The Journal records exchanges and the Blueprint archive keeps the drawing.

### Requests and repeat work

Open a personal request under **Commissions** and choose **Review offer & stock** to compare current bids with the fixed price for the requested piece.

**Higher tiers pay more.** As you acquire drawings and improve Smithing, look for [tiers II–V](docs/CAREER_PACING.md) at Smithing 50, 70, 80 and 100. They need 15, 30, 50 and 85 River Gate renown or standing in the buyer’s region, respectively. Each buyer has a limit based on their station and available silver. Their purse can change with the week or a summer levy. Look for the reason for their visit, your trust and any premium in the offer. A new visit can bring a different price. Earl still wants a working knife. The base offers for the same dagger run from 41 through 58, 75, 92 and 110 silver for tiers I through V. If a better price is within reach, check what you need before accepting.

**Court and estate work.** At 50 standing a Tier IV sword starts at 365 silver and a Tier IV polearm pays 282. At 85 standing the Tier V prices are 442 and 342 silver. A proven smith can earn up to six more. A landed household can usually pay for Tier IV and sometimes stretch to Tier V. Royal purses can cover the finest swords. Your mark can add to the offer within the buyer’s means. The usual introductions and Smithing requirements still apply.

1. Choose **Accept request** to fix the price, minimum tier, fittings and score. There’s no deposit or deadline. A buyer normally wants 75 in one stage. A score of 90 or more on a piece they bought or heard about through a recommendation sets the new minimum at 90.
2. At the Forge, **Make for stock**. A diamond marks requested parts. Keep those fittings and use a free slot to reach the tier. For example, pair a stepped pommel with a Tier III blade to make a steel dagger. The highest part sets the [metal and stamina cost](#recipe-book). You can also use an existing signed weapon. Check **Stock** for any shortfall. One more pass at the wheel may save a weak grind. Keep a piece worth more than the agreed price for another buyer.
3. Return to **Commissions** and choose **Deliver** to get paid. Open **Collection** for the agreed terms and receipt. From the next day, the buyer can send a repeat request. They may need a different weapon or want a detail that distinguishes it from the last one.

**Decline request** or **Release request** keeps an ordinary request away for at least three days. You keep your stock and other work.

Run [the comparison](requests.test.ts) and [three rounds of sales](customers.test.ts) with `npm run test:sim`.

### Allegiance and influence

Open a received request in **Commissions** with a signed weapon ready to sell or deliver. Choose **Witness at handover** before confirming. Left and right change the guest on a controller. Leave the default to invite nobody.

- **One free guest.** A guest may pass on news about the piece. Aim for 75 in the relevant stage. A distant messenger needs 90.
- **Sponsor a showing.** Spend 12 silver to bring guests to a market table. The preview warns you if a promise is at risk. You need the silver in advance. You pay once at handover. Wren allows one guest and keeps quiet herself.
- **Pledge one job.** Look for Service beside a patron’s name. Show Wren a dagger in Inventory first. When the buyer has room in their budget, compare the regular request with the price for first call. Pledge to deliver before selling to their rival in Customers. Make the requested piece by hand with at least 90 in the chosen stage to earn the higher fee. The smith can pledge to one side at a time. **Decline service** keeps ordinary work open.

With Mara’s promise outstanding, selling privately to Wren keeps the deal quiet. If a witness tells Mara, the Household stops offering service. The agreed price still stands. To regain trust, bring Mara a regular request you forged yourself with a quench of 90 or better. The same rule works in reverse with Wren and a grind of 90. Check Commissions for news and review the customer’s record to see who was there.

See the [simulation](influence.test.ts) and run [the browser check](influence.browser.test.cjs) with `node influence.browser.test.cjs` on the served build.

### Seasons and kingdoms

When working independently or after First Light, check **Inventory → Regional markets** before choosing your next blade. A season lasts 21 days. Each summer one town calls up troops. Look for the war levy at the Forge when designing for stock.

| First year | What changes for the smith |
| --- | --- |
| Spring · Days 1–21 | Each castle starts under its own flag. If you have [Blackfen rights](#accounts-and-blackfen-iron), you can set aside a billet for 6 silver before summer. |
| Summer · Days 22–42 | Acworth or Wulfhamstead reserves two metal lots each week. Its traders pay up to 8 extra silver for swords or polearms. Check the actual bid after earlier sales and freight. Ordinary supplies still trade. |
| Autumn · Days 43–63 | Local Blackfen deliveries resume. If a neighbour sends help, the town gains one extra metal lot per week. Allies fly separate flags. |
| Winter · Days 64–84 | The extra stock ends. Allies may unite under one flag. Check **World map & gifts → Travel journal → Kingdoms** for the new allegiance. The roads and your standing stay the same. |

**Already promised a Blackfen sword?** Use a billet on your rack, wait for autumn, or collect your weekly lot in person at **Bastards Haven**, the seat of independent Bastards Reach. Bring **14 silver** during the embargo. Choose the Blackfen billet in your basket before paying. Allow 12 hours and 3 minutes each way from Acworth plus 15 working minutes at the counter. Select Blackfen and two wrought bars at the Forge. Your buyer still pays the agreed price.

In seed 22, Agnes paid 202 silver in all three cases. Travel cost eight silver more than buying early. Waiting left time to sell swords to the River Gate levy. In seed 23 the levy wanted polearms in Wulfhamstead instead.

While you’re learning, the master’s supply lessons stay the same. After First Light, look for the next summer levy. See [the simulation](seasons.test.ts) and run `node seasons.browser.test.cjs` against the served build.

### Returning customers and Masterwork swords

The customer list shows the family and price of repeat work. Each buyer has three reasons to come back. From the third purchase on, they can point to an earlier piece of the same kind and ask for a new combination. Give Leof a straight blade for the night watch and he might want a curved one for boarding the customs boat. Change the first blade and his next request can change too.

At **Smithing 62**, look for **Masterwork** in the customer list. A returning sword buyer who saw a score of at least 90 in their favorite stage and can spend more than 170 silver may offer two prices.

1. Choose **Compare Masterwork** to see the second price, the measurements and how your stock compares. You can switch back for free. Accept one price to fix the agreement. Declining any price sets the job aside for three days.
2. For the contest offer, make a signed Tier I Masterwork sword with the requested fittings. A regular Tier II request can pay more. Aim for at least 90 at every station for Masterwork. Try **Counterattack** for the double cut (recovery of 372 ms or less) or **Long reach** for the far cut (length of at least 86 cm).
3. Check the finished measurements before delivery. A shorter sword may still sell at [Trade](#regional-markets). Check the buyer’s remaining silver too. The 12-silver [contest entry](#independent-lives) can put a witness in front of your work.

In one late seed 22 career, Agnes offered 139 silver for a plain guard and flax grip, or 184 for a Masterwork fit for the far cut. She could still afford entry. In seed 42 her 172-silver offer used the whole purse.

The [simulation](replayability.test.ts) and `node replayability.browser.test.cjs` compare routes through introductions, repeat orders and both save paths. The large test makes two sales to every buyer in the same twelve towns you play in. The [dialogue simulation](dialogue.test.ts) and `node dialogue.browser.test.cjs` check requests and recollections.

### Accounts and Blackfen iron

Open **Workshop → Accounts** to see your cashbook beside the workshop’s estimated value. Check what you can spend after the next payroll and any overdue wages. The cashbook starts with your purse at the first payment recorded in this version. It keeps running totals and the last twelve payments. Older receipts stay in Collection.

Mara’s 6-silver deposit counts toward her 30-silver fee. Bring her an 85-silver sword on time in the finish she likes and she hands over 114 more. A late delivery pays 109 more. Open orders show the fee still due.

Prepaid goods count toward your wealth while an assistant collects them. Ordinary assistant sale proceeds become spendable on return. Consignments remain in stock value until a sale adds the net proceeds to your purse. The estimate includes reserved materials, stock, horses, wagons, the bench upgrade and iron rights. Outstanding wages reduce it. The midnight forecast helps you decide whether to invest.

1. Check **Blackfen iron** for current offers. Permanent rights cost **240 silver**. You can keep trading without them.
2. Outside the [summer embargo](#seasons-and-kingdoms), pay **6 silver** at **Trade** and spend 15 working minutes to collect one extra billet per week. An unused allowance expires when the weekly stocks reset. Collected billets stay in stock. Acworth keeps its own allowance.
3. In a received request in **Commissions**, compare the regular and Masterwork requests with **Blackfen Masterwork**. Buyers with enough silver may offer up to 18 more. Choose one agreement, then make the sword for stock. Select the Blackfen billet and use two ordinary wrought iron bars at the Forge.

In the same late career, Agnes offers 184 for a Masterwork or 202 for Blackfen iron. Taking 202 leaves her just four silver, too little to enter. Taking 184 leaves her 22 and a chance to show your work at the ropes.

Run [the simulation](accounts.test.ts) with `npm run test:sim` and [the browser check](accounts.browser.test.cjs) with `node accounts.browser.test.cjs` on the served build.

### A blade changes hands

Sell a signed sword through a received request in **Commissions** or earn a [special sword name](docs/SPECIAL_SWORDS.md) on a patron’s order. From the following day, select the sword in **Collection**. The entry shows who paid you, who carries the sword and any bids. An ordinary sword can interest the owner’s contacts. A named sword can attract bids further afield.

1. Check the fitting the bidder wants and compare the price of the matching job. Leave the entry to let the owner keep the sword. Bids can change as buyers take other work or spend their silver.
2. Choose **Arrange sale** and confirm. The buyer pays the current owner. Your original payment and the sword’s mark, name and measurements stay on the same entry. A sword can change hands once this way.
3. Choose **View matching sword request** or look for **Match** in **Commissions**. The new owner wants another sword with the same blade, guard, grip and pommel. Check the minimum score and fee before accepting. The Forge marks all four parts. Make a new sword for stock or bring a different eligible one that already matches.
4. Deliver to earn the fee. Each sword has its own number and history. You can also decline or release the matching job permanently. The buyer keeps the original and ordinary work resumes.

For example, in world 22, Leof pays 99 silver for a straight sword with a stepped pommel. Iven will pay Leof 105 silver for it. With a hammer score of 90 on the original, Iven offers you 139 silver to make another for the other watch.

Run [the ownership comparisons](ownership.test.ts) with `npm run test:sim` and `node ownership.browser.test.cjs` on the served build for both restores, the controller and Blue Heron.

### Bringing a blade home

Look for **Buy back** beside a number in **Collection**. Open a sword after a witness reports its [contest](#independent-lives), win or lose. A [named sword](docs/SPECIAL_SWORDS.md) or either half of a [public set sale](#collecting-and-selling-sets-in-the-development-build) can come back from the following day. Let any planned contest finish first.

- **Keep your silver.** Leave the entry to think it over. **Decline this offer** closes the offer from that owner. You can still arrange a [resale](#a-blade-changes-hands) if someone bids. A new owner can set a different price.
- **Pay now.** In world 22, Leof pays you 99 for sword #2. Sæwyn sees him win the double cut. Leof then asks 111 to give it back. If Iven buys it for 105 instead, he asks 117. Sæwyn’s report still names Leof.
- **Take credit.** Pay Leof 56 now and owe him 61, including a flat six-silver fee. Open **Workshop → Accounts** and find his name and the sword number on the Workshop page. Pay the balance when ready. There’s no deadline or automatic deduction. Unpaid balances reduce your estimated net worth.

Your heirloom keeps its number, mark, appearance and any earned name. Read the payments in Collection. Equip it in Inventory, test it, or forge a companion with the same guard or pommel. Use **Inventory → Matched sets** to display them together. A sword needs a dagger as its companion. You can also recover both original daggers and reunite them. Heirlooms stay at River Gate. Only fresh stock can earn another sale or fill a new order.

Run [the simulation](return.test.ts) with `npm run test:sim` and [the browser check](return.browser.test.cjs) with `node return.browser.test.cjs` against the served build.

### Passing on the forge

When working independently or after First Light, [buy back a named sword or one reported after a contest](#bringing-a-blade-home). At **Trade**, choose **Improve bench** for 45 silver. The master’s hammer comes with the bench. If you already improved it, you’re ready.

1. Open **Workshop → Accounts → Review succession**. Choose which sword to hand to your former apprentice Eadric and which mark he’ll put on new work. Check the purse, every balance, the midnight payroll and what each worker has left to do.
2. Choose **Stay as smith** to keep playing as you are. You can come back later. To take over as Eadric, choose **Pass on the forge** and confirm once. The game first makes a named save called **Before Eadric · Day …**. Load it from the title or at Rest to play the former smith again. If storage fails, the handover stops.
3. Read the seller’s first letter. Follow the link to their current request or browse other work. The letter stays in Accounts and the handover stays in Collection. The original sword keeps its number, mark and history. Paid blanks and pattern copies keep their earlier marks too.

The whole workshop continues at the same minute. Eadric keeps the smith’s skills, tools, standing and agreements. Every worker, trip, payment and debt carries over. There’s one handover per career. It costs no silver. To take both careers to a different browser, download the recovery save and the heir’s game separately.

In world 22, buy Blue Heron back from Agnes for 141 silver now and 146 later. Settle first and she writes to welcome Eadric. Leave the debt and she asks him to honour it. If her matching sword order is still open, she’ll pay 206 for a second sword. Match all four parts and score at least 90 at the hammer. A Fine sword worth 196 fits her budget. The Masterwork original is worth 281.

Run [the simulation](succession.test.ts) with `npm run test:sim` and [the browser check](succession.browser.test.cjs) with `node succession.browser.test.cjs` against the served build.

### Selling a weapon

**Check local demand before making a large batch.** Each town buys a limited number of nail batches, horseshoe batches and weapons of each family. The next batch may fetch less. A full market regains room for one of each product per day. You keep anything unsold. Travel to another town and open **Consignments → Sell tools** to sell the surplus there. A promised job still pays even when the local market is full.

Select a piece in **Inventory** or **Trade → Sell**. Sell immediately in the 3D view, or open **Compare bids** for merchant options.

| Choice | What you receive | What happens next |
| --- | --- | --- |
| **Sell now** | Starts at 45% of appraisal. Local tastes, standing, Blackfen iron and earlier sales change the bid. | Cash changes hands immediately when the town wants the weapon. You need no stall space. |
| **Consign** | The asking price less 15%, only if it sells | The merchant finds a buyer. Check **Inventory → Consignments → On consignment** for daily reports. |
| **Review bid** | The full bid and one personal trust | Compare bids, review the received offer and choose whether to invite a witness. You can also take an order with specific terms. |

For consignment, choose a market where you have [trading rights](#trading-rights-and-the-craft-exchange) and a signed, unequipped weapon of Common quality or better, free of orders and sets. River Gate favors plain blades. At Woolford, try decorated fittings or two loose pieces with the same guard or pommel. Bastards Haven pays more and may sell to your pledged patron’s rival. Check the displayed odds. War brings more buyers for polearms, and selling similar work in the same town slows trade for seven days.

1. Choose **Quick**, **Fair** or **Ambitious**. A Common Tier I sword appraised at 85 silver at River Gate lists for 70, 88 or 97. You keep 59, 75 or 82. With fresh demand and no standing bonus, the starting cash bid is 38.
2. Hand it over in town or choose **Travel** and confirm the sale terms on arrival. The map’s **Consignments** button works even after buying supplies. You can also **Send assistant** using an idle, paid worker and a free horse. The weapon leaves your stock and reserves one of three spaces across the twelve towns. A rider leaves it at the stall on arrival.
3. Work, travel or sleep. Each midnight after delivery, the merchant checks for a buyer with the right need and enough silver. Reopening a save preserves the draw. You can change the asking price for free. **Collect** takes 15 minutes plus the round trip if you are elsewhere. Once the weapon reaches the stall, check **Sell now** for any remaining cash bid.
4. The merchant sends your silver automatically. Check **Receipts** for the price, cut and buyer. Find the weapon in **Collection** and the owner in a received request in **Commissions**. They can introduce a contact, ask for another piece or enter a sword contest. Some return for sharpening five days later. At home, open **Receipts → Restore edge** to spend 30 minutes and earn five silver and one trust.

See the [simulation](consignment.test.ts) and [browser check](consignment.browser.test.cjs).

### Regional markets

When working independently or after First Light, open **Inventory → Regional markets**. Choose a signed weapon of Common quality or better. Leave it unequipped and free of orders and sets. The traders show what you’ll keep in each region, when demand will recover and what a different shape would fetch at the same stock value. At the Forge, choose a blade, head or crown for stock to see today’s bonuses before spending your iron.

- **Sell locally** or **Export**. These wholesale traders buy the piece at your workshop in 30 minutes for 40% of appraisal plus demand, capped at 80% after freight. Woolford deducts 3 silver for freight. Its wagon rests every seventh day. You can still sell locally, take a customer’s job or make your own trip. See **Collection** for the receipt.
- **Plan a design.** Compare family and style bonuses in Regional markets before you forge. Each public sale of loose stock reduces the bonus for that weapon family and shape in that region by 3 silver for seven days. A different grip still counts as the same blade. A curved dagger has its own shape bonus. All daggers use the same local buying limit across wholesale, cash sales, completed consignments and staff trips. Agreed jobs keep their price.
- **Plan a supply run.** In an ordinary week Acworth has four metal lots and ten fuel. Wulfhamstead has three metal lots and eighteen fuel. Check [seasonal changes](#seasons-and-kingdoms) before you leave. Ore, worn daggers and billets share the metal allowance. Two hardwood use three fuel. You and your assistants share each town’s stock. Both refill on days 8, 15 and so on. Nell’s daily charcoal remains separate. Brackenford sells basic supplies if both run low.

In world 22 a straight dagger worth 19 silver brings 15 at River Gate. After three similar sales it brings 9 locally or 11 after freight. A curved dagger of equal value brings 14 locally. If you agreed on 38 with Osric for a personal dagger request, he still pays 38. His separate mill commission requires a knife.

Run [the simulation](regional-markets.test.ts) with `npm run test:sim` and [the browser comparison](regional-markets.browser.test.cjs) with `node regional-markets.browser.test.cjs` on the served build.

### Independent lives

In a received request in **Commissions**, compare the price of a sword with what the buyer will have left. Entry to a local cutting contest costs the owner 12 silver at 10:00 the next morning. You can work, travel or sleep through it.

| What the buyer asks for | Event | Try in Forge → Design specs |
| --- | --- | --- |
| Grip or pommel | Double cut · strike two ropes in quick succession | Counterattack · recovery of 372 ms or less |
| Blade or guard | Far cut · reach a single distant rope | Long reach · finished length of at least 86 cm |

Aim for 75 in the buyer’s chosen stage as well. Check the finished measurements. The drawing and the final sword can differ. Arranging a resale before the event gives the new owner a chance to enter the following morning. Each sword gets one turn.

Watch the **journal** for an eyewitness account. Open the sword in **Collection** to see how it performed. A local spectator who likes the workmanship on a winning sword may offer work directly. Choose **View …’s request** or find **Witness** in Customers. A loss can still bring news. An unwitnessed result stays private.

A report may lead to another request. Check **Commissions** for incoming letters.

Run [the comparisons](contests.test.ts) with `npm run test:sim` and [the browser check](contests.browser.test.cjs) with `node contests.browser.test.cjs` on the served build.

### First shift

**New Game → Learn with the master** starts First Morning. Take the master’s hammer and accept Osric’s job. Press **G**, click the master’s walking prompt or use **Workshop → Forge** to walk to the anvil. You can also walk up and press E or A.

Choose **Forge → Tools → Nails**. You still have all six ore and 53 stamina. Check the batch and choose **Make 10 Nails**. At 07:00, one ore and eight stamina get you ten nails by 07:45. Choose **Open Inventory** and sell one batch of nails to collect Osric’s payment. The master keeps your next step and dagger requirements on screen until you finish your first weapon.

1. **Fill the rack.** At Forge → Tools make two more batches of ten nails and one batch of four horseshoes. You can make the shoes first or last. At 10:15 you’ll have one ore and 18 stamina left.
2. **Make charcoal.** Turn two hardwood into three charcoal at Refine. This takes 30 minutes and 10 stamina. Choose **Back to the anvil** and follow the master’s route. Open the Forge for **The return stroke**.
3. **Forging · The return stroke.** Strike with Space or RT as the white line crosses the gold bracket. Land a Great strike at the base, middle and tip. Choose **Next lesson · The quench**.
4. **Heat treatment · The quench.** Stay in the Forge. Select Heat Treat and quench as the accelerating arrow crosses gold. Click or press Enter twice at the appropriate times, or use A then RT on Xbox. Aim for Excellent.
5. **Grinding · Lifting clear.** Continue directly from the quench in the same Forge window. Start at 18° for the base, 22° for the center and 18° for the tip. Use ← / → or the left stick. Hold Space or RT and release when Lift reaches 50. Keep the bevel in gold (16–24°) for full credit. The outer bronze bands on either gauge earn less and still pass.
6. **Finish the shift.** Completing all three lessons earns 22 Smithing XP once. Choose **Back to Tools · Nails**, then **Make 10 Nails**. The last ore and eight stamina are set aside for this batch. You’ll finish at 11:30 with three charcoal, thirty nails and four shoes if you kept everything after Osric’s sale.
7. **Rest until morning.** Walk to the cot at Rest. You wake at 07:00 with 120 stamina. Work or travel to advance the clock before you can sleep again. Save, load and download remain available. If you’re returning to an older lesson without enough stamina, use the cot to recover and continue where you left off.
8. **Buy iron with Nell.** The master checks what you have for your first blade. If you’re short of silver, sell ten nails in Inventory. Choose **Travel for supplies** and select **Wulfhamstead**. At Nell’s stall, choose **Buy supplies**. Check the silver in hand and set iron ore to **1** for the blade or **2** to keep a spare. Each costs one silver. Check the total and what you’ll have left, then choose **Buy supplies** once.
9. **Bring the ore home.** If you cancel or reload before paying, choose **Nell · Buy supplies** to start a fresh basket. Once you’ve paid, choose **Acworth**. From a 07:00 start you’ll get home at 14:03. Close the map and use Refine twice to make two wrought bars. With the three charcoal from your lesson you’ll have one left for the Forge.
10. **Build up stock.** At 15:03 you have 100 XP, enough for Smithing 5. Check **Trade → Inventory → Commissions**. If Osric has written, deliver 30 nails. Otherwise sell what the town wants in **Inventory**. Buy ore with the proceeds. Make more nails or shoes to reach 140 XP for knives or 200 XP for daggers. Keep enough fuel and iron for the blade and rest as needed.
11. **Make your first blade.** At Smithing 7, set aside 40 stamina and 4 hours 30 minutes. Walk to the anvil. If you haven’t signed yet, choose your mark and trace it. Open **Forge → Knife**. Fit a Tier I blade, guard, grip and pommel. Check the finish time and choose **Forge Knife**. Strike each zone twice, quench in gold and grind all three sections.

The master gives feedback beside the practice blade. After a miss, choose **Try again** for the same section. Your completed sections survive a reload. Scrap practice is free. After the final nails, choose a lesson in Workshop to repeat it. You can leave a replay at any time. **From ore to sale** reviews the whole job with your current supplies.

**Supplies and retries.** The first guided blade needs a paid visit to Nell and a return to Acworth. If you bought ore locally, refine it first. Nell can teach checkout with one spare charcoal. Earlier graduates keep their access. Each plain attempt costs two wrought bars and one charcoal. A spoiled blade costs those supplies. Restock at Trade or forage if you’re short of silver. Keep your lessons and your paid visit.

**Choose your next job.** From day four, check **Trade → Inventory → Commissions** for Edwin’s mare. He pays nine silver for four horseshoes, with no deadline. If you sold the first batch, make another at **Forge → Tools** with two ore and 11 stamina. Hand the shoes over there, leave the offer open while you make a dagger or decline. See [Reading a job offer](#reading-a-job-offer) for timed work and repeat customers.

**Training and sales.** Nails train Smithing to 10 and horseshoes to 25. Inventory and Stock show the same batches. Selling from Inventory uses the oldest batch first. Sign at Smithing 5. Finish two knives or daggers in any combination and sell a Common or better marked knife or dagger from Stock or Inventory. A sale through an assistant counts when the rider returns. At Smithing 12 you can make a sword for stock.

Osric recognizes the sold mark from day 12, at least three days after the sale. Deliver his knife on time. Lady Mara can visit from day 17. Each new approach waits at least three days after delivery or refusal. Review later holds the letter. Only acceptance starts the clock.

Run `node apprenticeship.browser.test.cjs` against the served development build for the opening, three lessons, the mill knife and the first sword. Run [the first weapon route](first-weapon.browser.test.cjs) with `node first-weapon.browser.test.cjs` to play from New Game through the first signed dagger and check a returning apprentice’s late shift. The [simulation](apprenticeship.test.ts) compares an early sword, a failed dagger, idle days and late work. The older controller-only run uses the prior release’s starting save.

### The disputed sale

When Osric pays for **The working knife** during the apprenticeship, the master warns you about the cut ferry rope. Choose **Because of** to check the mark, payment and receipt. **Later** leaves the warning in the Journal and on that blade in Collection.

Choose **Make a plan** to compare borrowing the master’s hammer, helping Osric or packing your own supplies. Review the terms before **Confirm plan**. You can make one commitment. You stay at River Gate and keep working. The costs apply only if you leave in a future version.

Run `node incident.browser.test.cjs` to check the warning and restores. The [departure test](incident.test.ts) uses a copy of the career. Live flight is disabled.

[Original v0.14 career plan](docs/MAKERS_MARK_CAREER_UPDATE.md) · [Package A interfaces and tests](docs/CAREER_INTERFACES.md)

### River Gate shed

The room is a timber lean-to with a view across the lane.

The locally bundled [Poly Haven CC0](https://polyhaven.com/license) textures are [Dirt Floor](https://polyhaven.com/a/dirt_floor) (diffuse and OpenGL normal), [Rough Wood](https://polyhaven.com/a/rough_wood), [Clay Plaster](https://polyhaven.com/a/clay_plaster) and [Old Stone Wall](https://polyhaven.com/a/old_stone_wall). The build copies them to dist/textures for local use.

### Village yard

First-person play begins outside the opening in the wattle fence. Hold W to enter, or select a station in the scene or Workshop. The yard is explorable up to its outer fence. Turn around at the gate to see the valley. Cart tracks run past six houses built from three designs. The road beyond the closed gate is scenery. See the [matched gate, yard and Forge views](docs/river-gate/README.md) for a comparison and the camera check.

The additional CC0 surface textures come from Poly Haven [Brown Mud 02](https://polyhaven.com/a/brown_mud_02), [Reed Roof 04](https://polyhaven.com/a/reed_roof_04), [Sparse Grass](https://polyhaven.com/a/sparse_grass) and [Plastered Wall 03](https://polyhaven.com/a/plastered_wall_03). The distant valley panorama, oak cutout and [meadow foliage](textures/meadow.webp) are original generated scenery. Run `npm run test:sim` for [yard checks](yard.test.ts) covering all ten stations, both directions through the doorway and slow frames.

### Development loop

Run `npm ci` once, then `npm run dev`. Open http://127.0.0.1:3100 and refresh after an edit. esbuild watches the TypeScript and CSS dependency graph. Restart the command after changing the HTML shell or external textures so the updated static files are copied. `npm run build` produces the one-off static build in dist. Neither command deploys to GitHub Pages.

The [River Gate definition](riverGate.ts) supplies the spawn, walkable areas, obstacles, equipment and sound positions. See [workshop interfaces](docs/CAREER_INTERFACES.md#workshop-definition) for how stations reach the shared career. Run `node workshop.browser.test.cjs` with the built game served on port 3000 to check a relocated Forge in an isolated browser. This check also runs in `node test.cjs`.

The River Gate scene entry point is interior.ts. It calls terrain.ts for the ground and village, furnishings.ts for the workshop furniture and [lighting.ts](lighting.ts) for daylight, lamps and final mesh assembly. Keep their call order stable to preserve seeded variation. [first.ts](first.ts) handles input, footsteps, the camera and station arrivals. [dawn.ts](dawn.ts) moves the camera at the cot and calls the existing rest action during the blackout. [walking.ts](walking.ts) checks collision, plans routes and measures movement along them. exhibits.ts owns inventory-driven models. toolGoods.ts owns Tools transactions and partNames.ts maps stable design IDs to display names. The generated app.js and app.css come from these modules.

Run `node tools.test.cjs` and `node career.test.cjs` with the built game served on port 3000. The simulation checks in economy.test.ts, mechanics.test.ts and yard.test.ts run through esbuild with the Node platform and CSS loader set to empty.

### Publishing

Merge the source changes into `main`. [Publish By The Sword](https://github.com/JonReacher/Musings/actions/workflows/pages.yml) runs the simulations, workshop asset check and gamepad unit tests, then runs [publish.sh](publish.sh). It updates the JavaScript and CSS URLs in `index.html` using their content hashes and commits changed release files to `main` as `github-actions[bot]`. Pull the latest `main` before starting another branch.

GitHub Pages serves the repository root on `main`, including the other projects. The workflow checks the Pages build for the release commit and requests one if it hasn’t started after 30 seconds. If a run fails, check the failing step. Fix build or test failures in source. To retry a failed Pages build, select **Run workflow** on **main**. After deployment, check [the game](https://jonragland.com/by-the-sword/) in a fresh tab.

### River Gate graphics

Choose **Settings → Workshop graphics** on the title screen. Changes made during play take effect on reload. The browser remembers your choice separately from your career.

| Setting | What you see |
| --- | --- |
| Automatic | On common Intel and AMD integrated graphics or when the browser hides the GPU name, start with Performance lighting. Increase resolution when walking stays smooth and lower it if frames take too long. Other devices use High where supported, Balanced on touch-first screens and baked lighting on recognized software renderers. |
| Performance | For laptops. The iron hood, brick arch, shadows from the window bars, firelit steel and lanterns are all visible. Resolution adapts during movement up to 610,000 pixels on a GPU. |
| Balanced | Adds the sculpted stone hearth, more detailed surfaces, shafts of light and a reflection probe where supported. |
| High | Adds a larger drawing buffer, smoother edges, depth shading and a soft glow around bright light. Falls back to Balanced without floating-point render targets. |

| River Gate before | The same view in Performance now |
| --- | --- |
| ![Iron hood, anvil and counter before the lighting pass](docs/river-gate/bench-before.webp) | ![Brick arch lit from within, with the window frame in shadow on the earth](docs/river-gate/bench-after.webp) |

See [the gate, counter, weapon rack and night shift](docs/river-gate/workshop.md) for matching views and performance results.

With the built game running on port 3000, run `node graphics.test.cjs` to check the high-quality path and preference control in Chromium. The test writes a reference capture to `/tmp/river-gate-high.png`.

Run `npm run bench:workshop` on a laptop. It builds the game, serves it on a temporary local port and opens a fresh browser profile with ten weapons on display. Leave the window in front for a cold run and three warm runs. Check the GPU name and the [active frame results](docs/river-gate/workshop.md#test-a-laptop). Player saves are untouched.

### Pass 1 · Original lighting comparison

These captures use the same interior camera in Chromium with software WebGL. The previous build selected its baked path automatically. The second capture forces High to show the new lighting and materials. Flame animation varies between frames.

| Previous automatic rendering | Pass 1 on High |
| --- | --- |
| ![Previous River Gate workshop](docs/river-gate-before.jpg) | ![River Gate with HDR lighting](docs/river-gate-high.jpg) |

### Pass 2 · River Gate reconstruction

| View | Pass 1 | Pass 2 |
| --- | --- | --- |
| Entrance | ![Original gate](docs/pass1-gate.jpg) | ![Open doors and braced bays](docs/pass2-gate.jpg) |
| Workshop | ![Original workshop](docs/pass1-hall.jpg) | ![Workshop from the threshold](docs/pass2-hall.jpg) |
| Hearth | ![Original iron hood](docs/pass1-fire.jpg) | ![Stone firebox and arch](docs/pass2-fire.jpg) |

The workshop still occupies the original footprint. Balanced and High load a three-mesh GLB containing the stonework, earthenware and tied sacks. The iron hood stays in place while it loads and on a failed model request. Performance keeps the iron hood, simpler barrels and baked diffuse lighting, skipping the GLB, the six extra maps and the haze. Timber framing, doors, the coverlet and animated coals are shared. The daylight shafts are translucent geometry. Smoke and sparks are particles. Web Audio uses camera-relative stereo panning and distance attenuation.

#### Build and capture

To reproduce the [release](#publishing) locally, run `npm ci` and `bash publish.sh` from this directory. This refreshes the checked-in files on disk. The repository includes all runtime assets. To regenerate the original model, run `blender -b -P workshop.py` with Blender 4.3.2 before publishing. The generator uses metres, a fixed seed, bevels and per-face texture projection. It writes `textures/workshop.glb` without Draco. Keep the three mesh names in sync with `reconstruction.ts`.

Serve `dist` on port 3000. With Chromium at /usr/bin/chromium, run `node views.cjs pass1` and `node views.cjs pass2`. The baseline needs commit `90fa80f` in local history. The script overrides initial camera values in the browser response only. Both runs use 960 × 620, High, a clean profile and hidden station labels. Animated effects vary. The console reports the mean interval in milliseconds across five animation frames per view. This short software-rendered sample is sensitive to concurrent jobs and shader compilation.

#### Asset credits

The two forge models are adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Both use metre units and compressed, embedded textures. Their combined download is 2,664,072 bytes across all graphics settings.

- [Anvil Nature Morte](https://sketchfab.com/3d-models/anvil-nature-morte-970427a0aff3465689ac509f4fde9d94) by [seenoise](https://sketchfab.com/seenoise). We separated the hammer, moved its pivot to the face, lengthened the grip and adjusted the metal finish.
- [Medieval Grinding Wheel – LowPoly – Downloadable](https://sketchfab.com/3d-models/medieval-grinding-wheel-lowpoly-downloadable-15a25770184b4842a0e9a3e5ad98fa07) by [nathdec](https://sketchfab.com/nathdec). We separated the stand and centred the moving parts on their axle.

The extra maps are [Poly Haven CC0](https://polyhaven.com/license). [Rock Face 03](https://polyhaven.com/a/rock_face_03) supplies diffuse, OpenGL normal, roughness and ambient occlusion. [Rough Wood](https://polyhaven.com/a/rough_wood) supplies OpenGL normal and roughness alongside the existing wood image. To reproduce the resized maps with curl and ImageMagick, run the following from this directory.

```bash
for spec in rock_face_03:diff:rock_diff rock_face_03:nor_gl:rock_nor_gl rock_face_03:rough:rock_rough rock_face_03:ao:rock_ao rough_wood:nor_gl:wood_normal rough_wood:rough:wood_rough
do
  IFS=: read -r asset kind output <<< "$spec"
  curl -fsSL "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/$asset/${asset}_${kind}_1k.jpg" |
    convert - -resize 768x768 -strip -quality 87 "textures/$output.jpg"
done
```

Run `node assets.test.cjs` to verify the GLB structure, mesh names, texture files and bounds. The stonework model and six extra maps total 1,824,308 bytes. That model has 15,300 indexed triangles. The minified bundle grew by roughly 70 KiB, including Three's glTF loader. The captures on two virtual CPUs with Chromium SwiftShader measured 2.35 s/frame at the threshold, 3.80 s/frame near the fire and 3.11 s/frame outside on High. Other browser tests shared the CPU. These measurements document the limits of forced High in software and cannot establish native GPU or mobile frame rates. Leave Automatic enabled on software renderers.

### Gallery geometry review

| Original gallery | Updated gallery |
| --- | --- |
| ![Before, including the overlapping wrap and clipped edges](docs/geometry-before.jpg) | ![After, with the same styles and views](docs/geometry-after.jpg) |

[Additional close and oblique views](docs/geometry-detail.jpg) show the short grips, single and twin axe silhouettes, polearm and mace. These are WebGL renders of the game meshes with a fixed camera. The first panel is a straight sword for comparison.

Run `node geometry.cjs /tmp/gallery.jpg` or `node geometry.cjs /tmp/detail.jpg --detail` with Chromium installed after `npm ci`. Each run checks all ten design IDs per family for finite vertices and normals, occupied part slots and grip clearance on swords and daggers. Each ID uses one matching set of accessories. The image sheet shows eight representative views per run.

### Checking a path change

Serve the Musings root on one local port. Before moving the game, open the old path in a fresh browser profile. At Rest, create a named save on day one and sleep. Reload and check for day two, then load the named save and check for day one. Sleep again and keep this profile for the move.

After the move, open `/makers-mark/?career=1#forge` on the same server. Check that it lands at `/by-the-sword/?career=1#forge`. Reload, verify day two and load the day-one save again. Open the game from `apps.html` and check that day one persists. Keep the protocol, hostname and port unchanged throughout.
