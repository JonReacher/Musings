# By The Sword — UX improvement roadmap

## Current navigation after playtesting · 2026-12-24

These rules take precedence over earlier route suggestions and example labels below. Keep the existing artwork, crafting stages and physical travel. For current bindings see [Input actions](INPUT_ACTIONS.md#journal-and-stations).

| Where | What belongs there |
| --- | --- |
| Workshop | Approach equipment and use it. Pins and Workshop destinations also require arrival. Closing a station leaves the smith there. Workshop holds the guide, lessons, recipe book and accounts. |
| Forge | Design, Tools, paid work and practice. Offer Make Your Mark at the first safe boundary from Smithing 5 or on entry if unsigned. |
| Completed weapon | Show the newly stored model, workmanship and quality. Return to Forge and Return to Workshop only change the view. |
| Refine and Smelt | Show raw stock with the selected recipe and update quantities after each firing. Select recoverable pieces separately at Smelt. |
| Trade | Inventory, Buy and Sell. Commissions sits under Inventory. The header shortcut walks to Trade. A five-second bottom-center portrait notice announces each newly received offer once. It never takes input or opens a page. |
| 3D Inventory | Inspect and sell tools and weapons. Trade → Sell and the global Inventory action open the same view. Keep handovers with the accepted commission. |
| Journal | Career milestones, first sale, witnessed events, completed lessons and delivery records. Omit pending leads, customer directories, work controls and destinations. |
| World map | Closing at home returns to the same workshop position. Keep the current town or paused journey away from home. A return trip requires a separate choice. |

The previous pass and older design notes follow for context. The [reference images](ux-examples/reference-images/README.md) remain unchanged.

> **Implementation update · 2026-12-24.** The owner requested the workshop HUD, Forge menu, Commissions, Refine and Smelt in that order on one branch. This overrides the prerequisite order for these five surfaces only. See the [gameplay comparisons](ux-checks/README.md) and [session handoff](SESSION_HANDOFF.md). The wider station, travel and customer discovery work in UX-00A–H remains open. The concept boards below are visual references.

**Design goal:** Make the player feel like a working bladesmith with a business, not like a spreadsheet operator standing inside a forge. The workshop is where you live; workstations teach the craft; the ledger manages the business; individual blades carry the legacy.

This roadmap supplements the [sandbox game design](GAME_DESIGN.md), [career interfaces](CAREER_INTERFACES.md), [input contract](INPUT_ACTIONS.md), [sandbox roadmap](CAMPAIGN_ROADMAP.md), [session protocol](SESSIONS.md), and [handoff](SESSION_HANDOFF.md). It does **not** replace or reorder sandbox sessions 21–36. This is a separate UX workstream: tackle **one UX ticket per Codex prompt/PR**. Existing v0.14 gameplay remains the source of truth.

**Owner-approved guardrail (all UX tickets): preserve the playable crafting stages and minigames as they exist on main.** The Forge menu redesign ends at the point where the existing stage UI takes over; Refine/Smelt batching and finished-item presentation are separate from that UI. Do not redesign or restyle the stage content, graphics, feedback, controls, or mechanics of hammering, heat treatment/quenching, grinding, guided lessons, tools or rework. The only possible stage-related visual change is an optional, demonstrably better outer wrapper (e.g. a restrained surrounding header/frame), independent of the playable stage. Capture and compare the real game first; propose the wrapper to the owner for approval before implementing it. If it cannot be added without affecting the existing stage presentation, gameplay, visibility, timing, input or navigation, keep the existing wrapper too. This supersedes earlier stage-mockup guidance and applies to shared CSS and all station, navigation, style and feedback tickets.

## What is wrong in the reviewed screenshots

The reviewed Day 8 screenshots show a convincing 3D forge and coherent period art, but three persistent framing bars, large ornate repeated controls, a resources HUD, tabbed customer database, and overlapping Forge routes make the experience feel application-driven. The customer screen foregrounds exact scores and trade rules over Edwin's story. The Guild Ledger combines narrative, tutorials, stations, shop management, and navigation, so there is no clear primary action. These are *design observations from screenshots*, not verified statements about click paths or actual code.

**Do not take a screenshot-based critique as license to remove functionality.** First trace real interactions and retained alternatives. The project already has physical stations, Workshop routes, keyboard and Xbox controls, a 150-person network in twelve towns, portable and named saves, and dedicated 3D weapon inspection.

## Visual references and example status

These are **EXAMPLES ONLY**; use them to understand emphasis and layout, **not** to reproduce another game's art or UI. All source imagery is pre-existing project material; the new concept boards and wireframes are authored mockups. No third-party screenshots are bundled or licensed. No reference is a working game view.

### Ticket-specific reference images (UX-01 through UX-10)

Open the **[annotated visual reference gallery](ux-examples/reference-images/README.md)** for 16 full-size PNGs (15 active examples and one superseded UX-09 historical concept), including the atlas journey, crafting-only Forge, Commissions and Refine/Smelt supplements. The gallery explains the intent, source assets, sample data and constraints for each board. Each also links from its ticket below. Use just the selected ticket's image and its relevant dependencies when prompting Codex; the entire gallery is not a single implementation brief.

**Important:** These example images assume UX-00A–H have already been implemented and verified. Do not treat the illustrations as permission to bypass actual workshop movement or town journeys, disclose prospective customers/pending referrals, or ask for introductions. The full written prerequisite and acceptance criteria take precedence over mockup labels, layouts and sample numbers.

### Existing River Gate imagery (context, not proposed new art)

![Existing River Gate forge image — context only](river-gate/forge.jpg)

*EXAMPLE / EXISTING PROJECT IMAGE ONLY. The goal is to give the existing environment more screen space, not to replace the forge.*

### Workshop hierarchy — owner-approved visual direction, not a screenshot

![EXAMPLE ONLY — existing top menu and bottom-left silver and reputation HUD](ux-examples/reference-images/UX-01-workshop-hud.png)

*The owner selected this direction on 2026-12-24. The top menu stays in place. The small bottom-left information box contains only silver and reputation. Approximate positions, not a pixel specification. The underlying 3D world and player controls remain intact. The earlier workshop HUD schematic is superseded.*

### Proposed customer hierarchy — schematic example, not a screenshot

![EXAMPLE ONLY — customer offer hierarchy](ux-examples/customer-offer-example.svg)

*EXAMPLE ONLY. Edwin is an example; customer terms and values must come from game state. The artwork here is schematic, not a character illustration.*

### Proposed book hierarchy — schematic example, not a screenshot

![EXAMPLE ONLY — guild ledger as an open book](ux-examples/ledger-example.svg)

*EXAMPLE ONLY. Do not replace current systems, assets, navigation, or accessibility with a static image.*

### Outside games: principles, not artwork to copy

- **Kingdom Come: Deliverance II** — embodied smithing and environmental presence. Apply the lesson about physical context, not its precise mechanics.
- **Red Dead Redemption 2** — period objects as credible journal/catalogue affordances. Borrow the idea of diegetic presentation, not its screens.
- **The Witcher 3 / Skyrim** — foreground the weapon and show crafting parameters only when relevant. Do not adopt unrelated RPG menus.
- **Pentiment** — period typography can remain clear and readable without gilding every button.

## Critical prerequisites — presence, travel and organic discovery

**P0 / mandatory design requirements, not optional visual polish.** These rules supersede conflicting shortcut, customer-directory and navigation language elsewhere in this roadmap and older design notes. Implement and verify UX-00A–H before UX-01–10. The existing game is the implementation baseline, not authority for retaining bypasses.

- **Workshop presence:** perform work only at its appropriate physical station. Manual walking and assisted walking are both valid; selecting a destination must actually move the character there before opening actionable controls. No tab switching, keyboard shortcut, controller shortcut or direct transaction handler may bypass presence. Read-only journal, recipe, stock and objective information may remain accessible. Preserve accessibility and existing workpiece state.
- **World presence:** use the existing Twelve Kingdoms atlas and journey system to travel to a town before conducting local in-person business. Show current location, destination, journey time, cost and constraints; arrival, not tab selection, enables local actions. Skipping animation must still resolve the journey and its costs/time. Preserve existing legitimate assistant journeys, couriers and unsolicited correspondence; remote actions must explicitly use their actual rules, never masquerade as local presence.
- **Organic customer discovery — critical:** the 150-character roster and social network are private simulation data, not a customer database available to the player. A character becomes visible only when they independently approach/contact the player (visitor, encounter initiated by the character, or received letter). Travel alone never reveals a roster. No undiscovered names, portraits, silhouettes, counts, completion checklist, relationship graph, contact lists, or prospective offers. The player cannot ask for introductions, select referral targets, or solicit new work by cycling past patrons. Past patron records are historical, not a sales directory.
- **Emergent referrals are the primary discovery mechanism:** favor unsolicited approaches resulting from completed work for earlier patrons over fixed milestone triggers. Use existing relationships, satisfaction, trust, actual blade history, recipient needs, means, geography and elapsed time. Evaluate at appropriate simulation boundaries; allow delayed referrals from any earlier satisfied patron, including months later. A sale is not a guaranteed immediate unlock. A recommendation remains private until the recipient actually contacts the player; even then reveal only the facts conveyed, not their network. Milestone-triggered approaches remain valid secondary events. Tune and measure discovery source distribution across seeds and careers; referral-driven first contacts should outnumber milestone-driven ones in representative established careers, without imposing a scripted sequence or inventing a fixed probability before playtesting.
- Preserve independent and apprentice starts, viable local work, repeat business, existing authored voices, all legitimate delivery methods and save compatibility. Do not create a second travel or customer simulation. Existing save records of actual encounters and correspondence remain known; mere roster membership or old UI exposure does not establish a relationship. Never fabricate past encounters.

### Prerequisite implementation tickets

| Ticket | Priority | Scope | Depends on |
| --- | --- | --- | --- |
| UX-00A | P0 critical | Workshop presence and assisted walking | None |
| UX-00B | P0 critical | Regional presence and transaction gating | None |
| UX-00C | P0 critical | Atlas-driven journeys and arrival interactions | UX-00B |
| UX-00D | P0 critical | Explicit correspondence/delegation exceptions | UX-00B–C |
| UX-00E | P0 critical | Hide customer roster and social graph | None |
| UX-00F | P0 critical | Emergent unsolicited referrals and approaches | UX-00E |
| UX-00G | P0 critical | Replace customer browsing with visitors, letters and history | UX-00B–F |
| UX-00H | P0 critical | Integrated presence/discovery regression and playtest | UX-00A–G |

**UX-00A — Workshop travel.** Audit station IDs, proximity, room lifecycle and all action entry points in stations.ts, riverGate.ts, main.ts, journal.ts, atelier.ts and input/controller code. Gate starting or committing station work on actual presence, including refining, smelting, forging, resting, trade and staff management as applicable to existing stations. Keep informational screens read-only away from their station; shortcuts can initiate assisted movement, not teleport/open transactional controls. Test distant action rejection without spending resources, manual and assisted arrival, cancellation, controller parity, reload and resuming paid work. Stop before regional changes.

**UX-00B — World travel.** Audit existing journey, market, customer, commission and transaction state. Require actual town presence for local buying, selling, negotiation, meeting and personal handover; use shared action validation as well as UI gates. No region tab may change location or authorize a transaction. Test wrong-town rejection, correct-town success, active journey, reload, and no duplicate settlement. Identify legitimate remote paths for UX-00D; do not break them.

**UX-00C — Atlas travel.** Reuse the atlas, roads, journey timing and arrival state. Make choosing a destination initiate an explicit journey; present known destination information, time and costs before confirmation. Arrival opens the appropriate local context, not a directory of people. Test cancellation, skipped animation with full time/cost, return journey, keyboard/controller navigation, and reload mid-route. No new map geometry required.

**UX-00D — Remote exceptions.** Preserve existing assistant trade trips, courier delivery and legitimate unsolicited letters/remote contracts. Require explicit dispatch, costs, time, capacity, authorization and actual settlement where applicable. Remote correspondence may disclose only the sender and information actually conveyed; never reveal a hidden contact list or provide a request-introduction action. Test direct vs delegated transactions, deadlines, refunds/cancellation, and reload without duplicate charges or deliveries.

**UX-00E — Hidden roster.** Audit every player-facing surface (customers, atlas, journal, collection, search, notifications, offers, accessibility labels and controller focus) and existing discovery state. Separate simulation roster from knowledge derived from actual approaches/received letters. Remove directory browsing, undiscovered placeholders/counts, social connections and all player-solicited introduction actions. Preserve all 150 simulated characters and authored profiles. Test a fresh career, travel to an unvisited town, known and unknown characters, old save migration and actual received correspondence. Internal developer/test data is not player-facing UI.

**UX-00F — Emergent referrals.** Trace current customer network and referral logic in career.ts and related simulation modules; reuse stable IDs and evidence. Generate autonomous opportunities from completed work, including older patrons, and deliver only when the recipient independently approaches or sends correspondence. Keep pending referrals private; deduplicate across time advancement and reload. Compare same seed with different craftsmanship/trust, old vs recent patrons, no qualifying recipient, delayed contact, milestone contact and repeat business. Record discovery-source frequencies across multiple seeds and time horizons; tune for referrals to dominate without guaranteeing a referral after each sale. Preserve a viable independent career and existing legitimate opening approaches.

**UX-00G — Visitors, correspondence and patron history.** Replace regional customer tabs with current visitors/approaches, received letters, active orders and read-only past patron history. A town visit is not a customer reveal. Display exact terms only for actual offers; a known patron without an active approach is not a button to generate business. Test no visitors, multiple arrivals, declined offers, distant letters, return visits and inaccessible undiscovered characters. Preserve the UX-03 visual redesign as a later separate task.

**UX-00H — Integrated verification.** Play through fresh independent and apprentice starts and a returning career. Verify station and regional gates through every input path, actual travel costs/time, legitimate remote exceptions, hidden roster, delayed unsolicited referrals and repeat business. Compare several seeds and older-patron referrals; record discovery-source counts, dead ends and human observations. Test named/portable saves, reload during travel and work, no duplicate rewards, and controller navigation. Run relevant browser checks and simulations. Do not mark verified until actual evidence is recorded.

## Design guardrails

1. Keep three legible modes: **workshop** (world/navigation, minimal HUD), **craft** (focused work, context-sensitive stage feedback), and **management** (ledger, accounts, staff, orders). Mode transitions must be reversible, predictable, and controller accessible.
2. **Progressive disclosure:** show a number when it helps a decision; otherwise show the material, blade, person, or consequence. Never hide contract requirements or payment terms.
3. Preserve **accessible access**, not remote bypasses. Workshop destinations and controller routes can start a walk. The map handles journeys. The Journal stays read-only. Preserve accessibility and reduced motion. Transactional actions require presence or an explicit legitimate remote exception.
4. Preserve the established world: River Gate, Osric, Edwin, Wulfric, Lady Mara, the regions, earned blade histories, apprenticeships, assistants, and freely chosen sandbox career.
5. Preserve all data and mechanics: save v14 and migrations, named/portable saves, item identifiers, signed work, inventory, contracts, stage results, deadlines, trust, standing, wages, travel, achievements, and sandbox simulation.
6. Keep semantic, accessible DOM controls, readable contrast, keyboard focus, visible focus, mouse/keyboard and Xbox pad parity; avoid relying only on color, sound, or hover.
7. Treat displayed currency, quality, progress, material availability, dates, and reputation as **real game data**, never hardcoded values from a mockup.
8. A proposed palette — charcoal `#211D18`, walnut `#493526`, steel `#777970`, parchment `#D9C8A6`, brass `#B49152`, ember `#9B4D30` — is a **visual example**, not an instruction to globally replace existing theme tokens. Existing Cinzel and EB Garamond are installed; evaluate legibility before adding fonts.
9. Prefer focused changes that can be reverted. Do not implement multiple rows at once or rewrite `app.js` wholesale. Generated build/publish artifacts follow existing project policy.
10. Before implementation inspect actual source, selectors, screens, event bindings, tests, recent commits and the [decision history](DECISIONS.md); update the UX roadmap and handoff only when a task is verified.

## Implementation backlog (separate UX series)

Each ticket below is **independently promptable**. Mark **Verified** only after focused browser and controller checks plus a human visual review. **Required order:** complete UX-00A–H first; then UX-01 through UX-10. All later tickets depend on UX-00H.

| Ticket | Priority | Scope / observable change | Preconditions |
| --- | --- | --- | --- |
| [UX-01](#ux-01--workshop-hud-and-navigation) | P0 | Workshop HUD is unobtrusive; global routes remain accessible | None |
| [UX-02](#ux-02--navigation-audit-and-route-consolidation) | P0 | Remove *actual* duplicate interaction steps without losing shortcuts | UX-01 preferred |
| [UX-03](#ux-03--customer-offer-hierarchy) | P0 | Portrait/story/offer first, exact terms still clear | None |
| [UX-04](#ux-04--guild-ledger-information-architecture) | P0 | Open-book Ledger concentrates on records and business | UX-02 and UX-03 preferred |
| [UX-05](#ux-05--contextual-stations-and-workshop-affordances) | P1 | Workstations own their tasks and give useful in-world prompts | UX-02, UX-04 |
| [UX-06](#ux-06--visual-system-and-typography) | P1 | Less competing gold ornament; readable hierarchy | UX-01, UX-03, UX-04 |
| [UX-07](#ux-07--finished-blade-presentation) | P1 | Completion makes the blade the visual star | None; reuse existing inspect |
| [UX-08](#ux-08--narrative-progression-feedback) | P1 | Letters and referrals feel like world events | UX-04 preferred |
| [UX-09](#ux-09--contextual-crafting-feedback) | P2 / optional | Preserve playable crafting stages; compare a non-invasive outer wrapper only if worthwhile | UX-07 preferred |
| [UX-10](#ux-10--environmental-progression-and-playtest) | P2 | Workshop shows career progress; validate the entire journey | UX-01–09 as applicable |

### UX-01 — Workshop HUD and navigation

**Visual example:** [Open UX-01 concept reference](ux-examples/reference-images/UX-01-workshop-hud.png) — owner-approved layout direction; illustrative only, not final artwork or implemented gameplay. See [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Multiple permanent chrome bars and resource readouts compete with the actual workshop. The owner wants the existing top menu to remain in place, not be redesigned into a different navigation system.

**Change.** Preserve the current workshop top menu (Workshop, Commissions, Assistants, Collection, Menu and sound controls), its placement, established functions and input access. Remove the other persistent exploration chrome and multi-resource tray. Add a discreet information box anchored at the **bottom-left**, containing **only silver and local reputation** (use actual currency and local standing/renown values). No permanent day/time, stock, stamina, smithing, other stat rows or additional navigation in this box. Show nearby station prompts contextually (E/A or the actual binding) and necessary contextual warnings, such as insufficient stamina, only when relevant. Keep time, stock, skill, stamina and other information accessible through appropriate existing screens or accessible informational routes; do not delete data or capabilities. The menu and informational routes must respect UX-00A–H presence/discovery constraints. Preserve the world, camera, controls and scene assets.

**Relevant files to inspect, not a definitive edit list:** `main.ts`, `app.css`, `journal.ts`, `stations.ts`, `controller.ts`, `pad-focus.ts`, `INPUT_ACTIONS.md`, `menus.browser.test.cjs`, `workshop.browser.test.cjs`.

**Acceptance:** The existing top menu stays in its original position with its established controls; walking shows mostly 3D world plus the unobtrusive bottom-left box with exactly two live readouts, silver and local reputation. No other permanent stat/resource bars appear during ordinary exploration. Near-station prompts are unambiguous; stamina, time, skill and stock remain obtainable without guessing; all legitimate information and destination routes remain reachable via pointer, keyboard and simulated Xbox. Test reduced motion, 1280×720, 1648×928, fresh/loaded saves, focus recovery, and returning from a station.

**Stop:** Do not change any resource arithmetic or game state.

### UX-02 — Navigation audit and route consolidation

**Visual example:** [Open UX-02 concept reference](ux-examples/reference-images/UX-02-physical-routes.png) · [Atlas-driven journey supplement](ux-examples/reference-images/UX-02-atlas-travel.png) · [Owner-approved Forge direction](ux-examples/reference-images/UX-02-forge-crafting.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Screenshots imply several layers of Forge access: world Forge, Journal Forge tab, Open Forge, and Walk to Forge.

**Change.** Measure the **real** routes and clicks first. Make contextual world interaction the obvious path; preserve a convenient assisted-walking shortcut that requires actual arrival. Rename or remove *redundant intermediate pages*, not capabilities. Standardize Back/Escape/B semantics; preserve selection and input edges. Document a navigation map showing manual and assisted physical routes.

**Forge menu direction (owner-approved visual direction).** The forge/atelier should be crafting-only. Consolidate the station entry and design studio where redundant. Keep weapon families and tools, learned/locked parts and patterns, fitting selection, material/billet choice, the selected design silhouette and measurements, the selected workpiece’s material/charcoal, stamina and time requirements, actionable blockers, guided career craft lessons and resuming paid/unfinished work. Show only the manufacturing requirements of an already assigned job, not prospect or customer browsing; preserve job assignment via Commissions. Keep stock, appraisals, selling, market/wholesale prices, silver/reputation/account information, production/staff management and customer browsing out of the Forge’s crafting UI; retain legitimate functions in their respective inventory/collection, trade, commissions and assistant/ledger contexts. Preserve mark selection, rework and other crafting actions through their appropriate existing contexts and physical stations. No full resource inventory tray in the Forge; show only resources relevant to the selected piece. Provide a clear return to the workshop. Use the approved Forge-specific header with a clear return to Workshop, six crafting categories, a large left-hand design silhouette, fittings/pattern choices on the right, and a compact bottom requirements/action area. Display categories in the exact order **Dagger → Axe → Polearm → Mace → Sword → Tools**. This is a presentation order only: preserve the stable numeric family IDs, recipe/part indexes, unlocks, controller behavior and save compatibility. Sword is selected in the example, not a required default. **Before forging, retain the existing live flat silhouette** from the selected-part projection (including incomplete designs; see `atelier.ts` and `portraits.ts`). Never show a fully rendered finished weapon in the editable pre-forge design state. Actual unfinished work/stage-specific steel views remain appropriate during crafting; reveal the completed material/finish and inspectable 3D weapon only when the workpiece is completed (see UX-07). Do not use the schematic image as game artwork or replace the real geometry-derived silhouette with a static mockup.

**Files:** `stations.ts`, `workshop.ts`, `journal.ts`, `atelier.ts`, `main.ts`, `INPUT_ACTIONS.md`, `menus.browser.test.cjs`, `workshop.browser.test.cjs`, `input.browser.test.cjs`.

**Acceptance:** From world to starting a stock dagger: obvious physical path, obvious assisted-walking path, no dead ends, no unexpected spending; back navigation is stable; controller navigation never activates on highlight alone. Old careers return to the same workpiece. Forge offers only craft-related controls and selected-work requirements, with the specified category order and correct selection/focus regardless of family ID; live pre-forge previews are always silhouettes, even after all fittings have been selected or a draft is reloaded, and the finished weapon is revealed only after work is complete; all displaced business/stock functions are demonstrably reachable in their appropriate contexts. Check each family, locked parts, tools, lessons, billets, accepted work, unfinished work and rework without changing pricing, resource costs, progression or crafting rules.

**Stop:** No forge rule/commission rewrite. Do not change the existing playable crafting stage screens when consolidating the pre-forge menu.

### UX-03 — Customer offer hierarchy

**Visual examples:** [Owner-approved Commissions board direction](ux-examples/reference-images/UX-03-commissions.png) · [Customer encounter/offer conversation supplement](ux-examples/reference-images/UX-03-customer-offer.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Edwin's personality is obscured by technical parameters and large explanatory blocks. Twelve equal regional tabs resemble a CRM.

**Change.** Visually prioritize name, portrait, voice, personal need, item identity and payoff. Follow with concise *complete* requirements (quality, tier, grip, exact quench threshold, material, contract/deadline), and clearly distinguish a personal request from an offer to sell an existing stock weapon. Hide explanatory secondary economics behind an explicit expandable details area; preserve accurate local demand/bonus information. Use only actual visitors, received correspondence and active offers; never expose the hidden roster or regional customer tabs.

**Commissions board (owner-approved visual direction).** Use a single job-focused board rather than separate customer browsing and commission lists. Keep the clear Workshop return and dedicated Commissions header. In the left-hand list, separate **Awaiting reply** (actual unsolicited visits/letters or otherwise independently initiated and received offers only) and **Accepted work** (actual accepted obligations), with a short current status for each. Provide **Past orders** as read-only transaction/commission history, never a prospect list. Select a job to show its portrait when available, actual contact/voice, requested item and quantity, complete binding requirements, payment/deposit/balance, deadline and actual location/delivery method, and the appropriate next actions. Keep acceptance and decline explicit. Review matching stock is informational until a valid existing item is selected and its legitimate acceptance/delivery transaction is confirmed; do not bypass the real commission or presence rules. Accepted jobs should show actual progress and a context-appropriate start/resume, delivery or dispatch action; starting work must require physical arrival at the Forge, and in-person delivery must require actual town presence. Scheduled or proposed work and pending private referrals are not received offers; never reveal them, customer directories, regional roster tabs, potential customers or request-introduction actions. Keep legitimate village batches, named briefs, matched-set/pair orders, paid/unpaid and unfinished work, delegation, and historical receipts reachable without duplicating the crafting UI. Show empty states honestly without inventing work. The example values, received offer and accepted orders are illustrative; use actual runtime state and existing contract rules.

**Files:** `commission-board.ts`, `commission-board.css`, `customer-book.ts`, `career.ts`, `journal.ts`, customer and collection UI code identified by search, `app.css`, `CHARACTERS.md`, `INPUT_ACTIONS.md`, customer/browser tests.

**Acceptance:** A first-time player can identify *who*, *why*, *what*, *by when*, *for how much*, and *accept/decline/offer stock* immediately. All 150 buyers remain in the hidden simulation; trust and legitimate contract behavior stay intact. Test a customer with a deadline, an incompatible stock item, and a resumed/declined offer. Verify the received/accepted/history split for fresh, active, completed, expired, declined and empty cases; no undiscovered identity or prospective referral is exposed. Check village, personal, named and set orders, completion progress, matching-stock review, local delivery versus explicit courier delivery, and pointer/keyboard/controller parity.

**Stop:** No economic or customer-network changes.

### UX-04 — Guild Ledger information architecture

**Visual example:** [Owner-approved open-book Guild Ledger](ux-examples/reference-images/UX-04-guild-ledger.png) — selected 2026-12-24; illustrative layout, not production art or implemented gameplay. See [gallery notes](ux-examples/reference-images/README.md).

**Problem.** The overview mixes apprenticeship, historical achievements, instructions, navigation buttons, travel routes and accounting.

**Change (owner-approved open-book direction).** Use a restrained, parchment two-page ledger with the established Guild Ledger header, return to Workshop and contextual day/time/location. Organize its page tabs as **Overview / Accounts / Orders / Staff / Correspondence / Reference**. The Overview opens to a Daybook on the left (latest actually received correspondence and a compact cashbook showing live silver in hand, midnight payroll and balance after wages/debts) and Work in Hand on the right (accepted orders, actual progress/delivery readiness and a compact staff summary). Give each page a clear task; link to full cashbook and received correspondence. Keep Orders and Staff as record summaries with explicit links to the dedicated Commissions and Assistants interfaces, not duplicate order acceptance, crafting, delivery or staffing control surfaces. Reference provides the existing instructional, recipe and skill/perk information or routes to it. Preserve all full accounts, assets, debts, dated payments, obligations, legitimate business actions and career records; use real state, not the mockup's sample numbers, names or letter. No animation requirement; preserve responsive layouts and controller focus across the spine/pages. Do not expose hidden patrons, prospective referrals, or solicit introductions. Preserve routes for Refine, Smelt, Trade, Forge, Rest, Guild Poster, Market Rates, Food, Display, Yard, regional atlas and practice lessons, but let them live in contextual stations or an explicit assisted-walking/atlas destination list that requires arrival rather than duplicating them across panels. Do not lose instructional material.

**Files:** `journal.ts`, `ledger.ts`, `account-book.ts`, `app.css`, `CAREER_INTERFACES.md`, `INPUT_ACTIONS.md` plus relevant tests.

**Acceptance:** The owner-approved open-book hierarchy is recognizable; the Daybook and Work in Hand show accurate summaries without duplicate management surfaces; all full accounts, debts, payroll and legitimate business functions remain accessible; the ledger communicates a clear next action and ongoing work; all prior station routes still reachable; focus, scrolling, controller page switching, save/load and resumes unchanged. Compare empty/new vs advanced apprentice vs independent veteran.

**Stop:** No change to business rules.

### UX-05 — Contextual stations and workshop affordances

**Visual examples:** [Contextual station](ux-examples/reference-images/UX-05-contextual-station.png) · [Refine station](ux-examples/reference-images/UX-05-refine.png) · [Refine quantity popup](ux-examples/reference-images/UX-05-refine-batch.png) · [Smelt multi-select](ux-examples/reference-images/UX-05-smelt-batch.png) — owner-approved station direction and approved batch references (confirmed 2026-12-24), illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Task selection feels abstracted away from physical objects.

**Change.** Clarify the intended mapping: anvil/forge → select/build weapon; furnace → refine/smelt; grindstone and trough → work stages; desk → ledger; storage → materials; weapon rack/display → finished weapons; rest spot → rest; correspondence/atlas → world. **These are example mappings**, not proof the scene already has each object or that new geometry is necessary. Show contextual icons/text only when close and keep accessible informational and assisted-travel routes without remote action bypasses.

**Refine and Smelt direction (owner-approved, including the quantity popup and multi-select examples).** Match the approved Forge visual hierarchy: station-specific header with return to Workshop, large selected process/item preview, options on the right, and relevant materials, stamina, work time and primary action at the bottom. No business/customer management or full inventory HUD. Keep all existing refining recipes, material art, byproducts, skill locks, reserves, stamina discounts, XP cap, and smelting's actual eligible items, metal recovery and fitting discovery rules. Refine converts materials; Smelt consumes an existing eligible weapon. Only operate at the appropriate physical station.

- **Refine quantity:** Keep the base screen a one-batch recipe preview. Activating Refine opens a compact quantity popup before spending anything. Default to one batch; offer integer quantity input, increment/decrement and **Max**. Calculate the maximum from the current effective available stamina (including reserved stamina), unreserved required input and fuel, unlocks and other actual constraints. Display overall materials/fuel, stamina, time, output and byproducts for the chosen quantity, as well as the binding limiter. Disable increases at the limit and confirmation for zero/invalid/blocked quantities. Cancel without consuming anything. Do not silently rest, refill stamina, borrow reserved supplies or require repeated individual clicks.
- **Smelt multiple items:** Allow the player to check distinct eligible physical items in the salvage list; keep a separate focused item preview and show total selected count, all recovered metal totals (group differing materials), fuel, current effective stamina and total time. Checkboxes toggle selection, not destruction. Prevent selecting beyond available stamina, fuel, item eligibility and reservations; make blocked selections clear. Keep heirloom/return/reserved exclusions and existing discovery eligibility. Review the exact destructive selection and explicitly confirm it before starting; deselect to stay within the limit. No automatic selection of every item or silent destruction. Each weapon still receives one firing and the existing individual discovery roll.
- **Batch semantics and safety (new functionality, not just a visual change):** Process the selected quantity/list as sequential applications of the existing per-batch/per-item production rules and costs, not one instant or discounted action. Preserve original XP, grade, unlock/discovery, byproducts, stock records, clock advancement and world events. Recalculate/revalidate actual availability and costs before committing and each remaining unit (including skill changes during the queue); never exceed current available stamina, and do not replenish stamina to complete it. Show progress and the actual completed outputs; if interrupted or no longer valid, stop safely with no cost for unstarted units and no duplication on resume/reload. Audit pending work, opening reservations, assistant operation and input edges. Ensure quantity confirmation and multi-select are accessible with pointer, keyboard and Xbox.

**Files:** `stations.ts`, `riverGate.ts`, `main.ts`, `atelier.ts`, `journal.ts`, `workshop.ts`, `smithy.ts`, `recipe-book.ts`, `shift.ts`, `workshop.browser.test.cjs`, refining/smelting, save and controls tests.

**Acceptance:** A novice can find every major interaction by looking; experienced players can initiate assisted walking but must arrive; no camera, collision, paused-stage or room-lifecycle regressions. Refine quantity respects current effective stamina, materials, fuel, reservations, unlocks and runtime costs, with accurate totals, cancel, Max and no spending before confirmation. Smelt allows multiple eligible selections with aggregated outputs/time/cost and explicit destructive confirmation; zero or over-limit selections cannot commit. Compare 1 vs N sequential operations, mixed-item salvage, zero stamina, insufficient fuel, locked recipes, protected items, training and skill changes, cancellation, save/reload, world time events and mouse/keyboard/Xbox parity. No duplications, free resource gains or extra XP.

**Stop:** Do not add new minigames or stations just to match a sketch. Preserve the existing playable crafting stages and their UI; only the approved Refine/Smelt batch behavior is new here.

### UX-06 — Visual system and typography

**Visual example:** [Open UX-06 concept reference](ux-examples/reference-images/UX-06-style-system.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Heavy gold frames and repeated embossed buttons flatten visual priority.

**Change.** Create a small visual token set for text sizes, body/backgrounds, emphasis, focus, primary action, secondary action, muted information and ornamental milestones. Reduce border density and decorative frames on ordinary controls. Save ornate treatment for important beats (masterwork, guild status, maker's mark). Test fonts at game sizes; use existing Cinzel and EB Garamond sensibly. Respect textures and contrast.

**Files:** `app.css`, component-specific CSS, font setup, `start-menu.ts`, `journal.ts`, screenshot tests.

**Acceptance:** Primary action visually distinct, selected/focused state unmistakable, body text comfortable at 1280×720; no missing hover/focus/pad states; no screen becomes generic contemporary SaaS.

**Stop:** Avoid a global CSS overhaul in one commit. Scope style tokens to updated menus; do not let shared styles change existing playable stage visuals or controls.

### UX-07 — Finished blade presentation

**Visual example:** [Open UX-07 concept reference](ux-examples/reference-images/UX-07-finished-blade.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Completion and a blade's provenance can be less memorable than material accounting.

**Change.** Reuse the existing inspectable 3D weapon viewer for a short end-of-craft presentation: blade identity, visible geometry, meaningful scores (hammer, quench, grind where stored), grade, maker's mark, and context-sensitive next actions (inspect, sign when eligible, keep, sell, deliver, add to collection when allowed). Avoid inventing numerical attributes if save records don't store them. Preserve rework, set membership, orders, automatic saves and item identity.

**Files:** `atelier.ts`, `workpiece.ts`, `inspection` and `collection` modules found by search, `career.ts`, grade/mark tests.

**Acceptance:** A player sees the actual just-finished item, not a generic sprite; no duplicate mark, item, money or reward is created; reload retains the same blade; controller can inspect then close with no surprise action.

**Stop:** No score formula changes.

### UX-08 — Narrative progression feedback

**Visual example:** [Open UX-08 concept reference](ux-examples/reference-images/UX-08-correspondence.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Character introductions, referrals and maker's mark recognition are hidden as log entries.

**Change.** Reveal referrals only upon the recipient's actual unsolicited approach or received letter. Surface meaningful news through in-world correspondence, illustrated messages, or a journal note: who spoke, about what blade, when, and why that matters. Provide a non-blocking alert that can be read later. Do not manufacture introductions or guarantee a new patron every sale.

**Files:** `journal.ts`, `career.ts`, letters/correspondence modules identified by search, `CHARACTERS.md`, `GAME_DESIGN.md`.

**Acceptance:** Osric → Wulfric introduction and Lady Mara recognition use actual stored facts. Duplicate events do not re-fire after a reload. A player who ignores the alert can later find the message.

**Stop:** Do not rewrite the sandbox's cause/effect simulation.

### UX-09 — Contextual crafting feedback

**Owner decision (2026-12-24): retain the current playable crafting stages and minigames.** The prior [crafting feedback concept](ux-examples/reference-images/UX-09-crafting-feedback.png) is superseded and retained only as historical context; it is not an implementation reference. The separate Hammer, Quench and Grind concept boards shown during review are not approved or included in this pack.

**Default: no change.** Keep the actual game’s hammering, heat treatment/quenching and grinding screens, including their scene/renderers, existing layout and cues, feedback, sound, controls, scoring, timing windows, difficulty, zone progression, costs, saved/resumable work, guided lessons, tool variants and rework. Do not add, rearrange or replace minigame UI, gauges, prompts, rewards, artwork, or logic. No new feedback overlay or interruption.

**Optional wrapper review only.** If the surrounding visual chrome still feels inconsistent after the menu updates, capture real stage screens at existing supported viewport sizes. Compare the unchanged baseline against a minimal outer frame/header that establishes continuity with the Forge/Workshop, outside the existing playable stage. Prefer reusing the existing stage container unchanged. Do not obscure, shrink, shift or modify the playable area; add no duplicate controls, timers, scores, input layers or modal steps. Preserve focus and return/set-aside/resume behavior. Submit a before/after visual proposal for owner approval; do not implement a wrapper without it. If there is no meaningful improvement, or strict isolation cannot be demonstrated, close UX-09 as a documented no-change review.

**Files:** inspect existing stage/scene modules, input and shared CSS, `FORGE_TUNING.md`, `SKILL_AND_TIMING_BASELINE.md` and regression tests as the baseline. Only an approved outer shell may be edited; avoid edits to stage modules.

**Acceptance:** Document baseline and owner review outcome. If a wrapper is approved, show that equivalent stage snapshots and scenarios retain the same playable views, gauge positions, inputs (mouse, keyboard and Xbox), scoring, RNG, audio-off/reduced-motion behavior, timing, clock, stamina/material use, state transitions, cancellation, guided lessons, tool work, rework and save/resume. If no wrapper is warranted, verify the surrounding UX work has not altered stage behavior or appearance and leave the stages untouched.

**Stop:** No minigame redesign, new mechanics, feedback redesign or rebalance. No wrapper work before owner approval.

### UX-10 — Environmental progression and playtest

**Visual example:** [Open UX-10 concept reference](ux-examples/reference-images/UX-10-environmental-progression.png) — illustrative only; see [gallery notes](ux-examples/reference-images/README.md).

**Problem.** Smithing advancement is recorded numerically but risks not feeling physically earned.

**Change.** Prototype visible *nonblocking* changes tied to existing state: fuller racks, workshop notices, quality of displayed blades, assistants working, small prestigious details. These are **examples**, not mandatory new buildings or milestone unlocks. Compare first-session vs Day 8 vs late-game scenes. Run a task-based UX playtest before approving broader art work.

**Files:** `riverGate.ts`, world/visual modules identified by search, inventory/display, progression, `GAME_DESIGN.md`.

**Acceptance:** No performance regression in Performance mode; decorative changes do not affect collision/interactions; an old save renders correctly; tested task flows and notes include at least one new and one experienced player.

**Stop:** No new economic purchase requirements.

## Task-based evaluation checklist

Record *observed* outcomes, not only whether buttons work:

| Task | What to measure |
| --- | --- |
| Enter world and locate forge | Time/steps, navigation misfires, number of HUD elements |
| Accept Edwin's request | Can player repeat the story, payment, exact requirements and deadline? |
| Choose stock vs commission | Can player distinguish consequences before committing? |
| Start a dagger | Clicks/inputs from world; controller parity; accidental spending |
| Check stock and return | Can player return to the same camera/context? |
| Finish and inspect a blade | Is the result visually prominent and attributable to actual scores? |
| Read Wulfric's introduction | Can player explain who recommended them and why? |
| Reload mid-work and after sale | Same inventory, funds, contract, item identity and UI focus |

**Baseline before first edit:** capture at 1280×720 and the user's 1648×928 reference size, note first-time task completion and existing keyboard/mouse/controller routes. Never claim an unrun test passed. Run the relevant focused browser tests and `npm run test:sim` when touching career state. Follow project build/publish rules.

## Reusable Codex prompt: one ticket at a time

```text
In JonReacher/Musings, work only inside by-the-sword/ on UX-XX from docs/UX_ROADMAP.md.

1. Read docs/UX_ROADMAP.md (chosen ticket and design guardrails), docs/GAME_DESIGN.md,
   docs/CAREER_INTERFACES.md, docs/INPUT_ACTIONS.md, docs/DECISIONS.md,
   docs/SESSION_HANDOFF.md, and the nearest relevant tests.
2. Inspect actual existing behavior and source before editing; document the baseline.
   Open the selected ticket’s PNG and its gallery notes (if linked). The SVGs
   and images in UX_ROADMAP.md are EXAMPLES ONLY, not literal mockups
   to reproduce, source assets to ship, or new requirements.
3. Implement ONLY UX-XX. Preserve the visual identity, legitimate routes subject to the critical presence and discovery rules, existing
   story, sandbox decisions, save v14 compatibility, inventory/contract economics,
   named saves, mouse/keyboard/Xbox navigation, and reduced-motion accessibility.
   Preserve the playable crafting stages and their existing UI exactly; UX-09 is
   an optional outer-wrapper review only, with owner approval before any wrapper implementation.
4. Add or update focused tests. Build and run relevant tests, capturing screenshots
   before and after. Report what was actually tested and any uncertainty.
5. Update INPUT_ACTIONS.md for input changes, UX_ROADMAP.md for evidence, and
   SESSION_HANDOFF.md/DEVELOPMENT_LOG.md per the existing session protocol.
6. Open a scoped PR. Stop when this single ticket is complete; do not implement
   the next ticket, make unrelated changes, or claim verification without tests.
```

### First recommended prompt

```text
Implement UX-00A — Workshop travel from by-the-sword/docs/UX_ROADMAP.md.
Read all critical prerequisites and inspect existing station routes, action
handlers, saves and tests. Require actual physical presence for station work;
manual or assisted walking must arrive before actions become available.
Keep informational menus, controller access and accessibility. Reject remote
action bypasses without spending resources. Test arrival, cancellation, reload
and paid work resumption. Implement only UX-00A; report evidence and open a PR.
```

## Progress log

| Ticket | State | Evidence |
| --- | --- | --- |
| UX-00A through UX-00H | Deferred | Audit station presence next. World travel and organic correspondence remain separate. |
| UX-01 | Implemented | [Workshop](ux-checks/README.md#workshop) · The two values are read-only. All eight header entries support bumpers. |
| UX-02 | Forge menu implemented | [Forge](ux-checks/README.md#forge) · Reordered family IDs 3, 1, 2, 4, 0 then Tools. Broader navigation audit remains open. |
| UX-03 | Board and individual offer implemented | [Commissions](ux-checks/README.md#commissions) · Orders, incoming business, saved delivery and history checked. No roster or solicitation. Broader discovery audit remains open. |
| UX-04 | Deferred | [Ledger reference](ux-examples/reference-images/UX-04-guild-ledger.png) |
| UX-05 | Refine and Smelt implemented | [Refine](ux-checks/README.md#refine), [quantity](ux-checks/README.md#refine-quantity) and [Smelt](ux-checks/README.md#smelt) · Cancellation, payment, closing time and interrupted batch checked. Broader station work remains open. |
| UX-06–08, UX-10 | Proposed | [Gallery](ux-examples/reference-images/README.md) |
| UX-09 | Preserve existing stages | Hammering, heat treatment and grinding remain unchanged. |

Physical Xbox and player review at both resolutions remain open. See [the implementation log](DEVELOPMENT_LOG.md#2026-12-24--workshop-interfaces) for automated coverage and exceptions.
