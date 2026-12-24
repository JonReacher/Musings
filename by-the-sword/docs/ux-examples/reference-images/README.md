# By The Sword — UX reference image gallery

> **EXAMPLES ONLY · CONCEPT MOCKUPS · NOT GAMEPLAY.** These 16 PNGs (15 active examples and one superseded historical UX-09 board) explain the hierarchy and interaction intent for the [UX roadmap](../../UX_ROADMAP.md). They are neither approved final artwork nor screenshots of implemented features. Do not copy their exact text, values, dimensions, layout or controls into the game. Do not ship the boards as game assets. Preserve the existing playable crafting stages as-is across every UX ticket; only an isolated outer wrapper may be proposed for owner review (UX-09).

Most boards are 1440 × 900 with a 1280 × 720 design area. The replacement UX-01, crafting-only Forge, Commissions board, open-book Guild Ledger and Refine/Smelt references are 1648 × 927. They use the project's existing environment captures, illustrated atlas, portraits, typefaces and weapon-render sample; the UI compositions and schematic craft/rack sketches are new. Some captured environment views are from older project documentation; establish a fresh runtime baseline before editing. All example data (day, time, offer, stock, payment, score, item identity and relationship history) are illustrative unless explicitly identified as a source-derived example. The reference screens show selected states, not exhaustive features. Use the actual game state and existing input/action contract.

**Implementation order:** verify UX-00A–H first. Nothing in these images authorizes remote station work, local town transactions without physical arrival, a customer directory, prospective referral visibility, or soliciting introductions. Known patron history is read-only history, not a lead list. When a letter arrives, show only what its sender actually conveys. Staff trips, couriers and legitimate remote contracts remain explicit exceptions with their own actual rules and costs.

## Ticket-specific reference images

| Ticket | Open the full-size reference | Design emphasis |
| --- | --- | --- |
| [UX-01](../../UX_ROADMAP.md#ux-01--workshop-hud-and-navigation) | [Workshop HUD](UX-01-workshop-hud.png) | Owner-approved direction: retain the existing top menu; bottom-left silver and reputation only. |
| [UX-02](../../UX_ROADMAP.md#ux-02--navigation-audit-and-route-consolidation) | [Physical routes](UX-02-physical-routes.png) · [Atlas supplement](UX-02-atlas-travel.png) · [Crafting-only Forge](UX-02-forge-crafting.png) | Real movement and travel; owner-approved craft-focused Forge with pre-forge silhouette. |
| [UX-03](../../UX_ROADMAP.md#ux-03--customer-offer-hierarchy) | [Commissions board](UX-03-commissions.png) · [Customer encounter supplement](UX-03-customer-offer.png) | Owner-approved received/accepted/history organization; person and personal need first, complete binding terms and choices. |
| [UX-04](../../UX_ROADMAP.md#ux-04--guild-ledger-information-architecture) | [Open-book Guild Ledger](UX-04-guild-ledger.png) | Owner-approved parchment spread: received news, cashbook, accepted work and staff records. |
| [UX-05](../../UX_ROADMAP.md#ux-05--contextual-stations-and-workshop-affordances) | [Contextual station](UX-05-contextual-station.png) · [Refine](UX-05-refine.png) · [Refine quantity popup](UX-05-refine-batch.png) · [Smelt multi-select](UX-05-smelt-batch.png) | Owner-approved station and batch visuals: stamina-limited quantity popup and multiple salvage selections. |
| [UX-06](../../UX_ROADMAP.md#ux-06--visual-system-and-typography) | [Style system](UX-06-style-system.png) | Restrained period design, clear focus and primary/secondary hierarchy. |
| [UX-07](../../UX_ROADMAP.md#ux-07--finished-blade-presentation) | [Finished blade](UX-07-finished-blade.png) | The actual just-finished item is the star. |
| [UX-08](../../UX_ROADMAP.md#ux-08--narrative-progression-feedback) | [Correspondence](UX-08-correspondence.png) | News arrives unsolicited and can be read later. |
| [UX-09](../../UX_ROADMAP.md#ux-09--contextual-crafting-feedback) | [Historical concept — superseded](UX-09-crafting-feedback.png) | Preserve playable stages as-is; optional outer wrapper review, not a stage redesign. |
| [UX-10](../../UX_ROADMAP.md#ux-10--environmental-progression-and-playtest) | [Environmental progression](UX-10-environmental-progression.png) | Show earned progress in the same workshop without changing its layout. |

## UX-01 — Workshop HUD

![Example only: owner-approved workshop direction with existing top menu and a compact bottom-left silver/reputation box](UX-01-workshop-hud.png)

The owner approved this layout direction on 2026-12-24. Keep the workshop top menu in its existing position and preserve its controls. The bottom-left box must list only silver and local reputation, using live game values. Remove other permanent exploration chrome, including day/time, stock and stamina readouts; keep that information reachable via appropriate existing accessible screens. Use the near-station state in UX-05 for interaction prompts and contextual stamina feedback when relevant. Keyboard labels are examples of the keyboard state; show the existing appropriate Xbox labels when a controller is active. The scene is pre-existing project material.

## UX-02 — Physical routes

The owner approved the dedicated crafting-only Forge direction with the two refinements illustrated below. Retain crafting selections, requirements and actions; move stock and business controls to the appropriate other contexts. See the detailed UX-02 written intent in the roadmap.

![Example only: manual walking and assisted walking converge at the anvil before Forge actions become available](UX-02-physical-routes.png)

This sequence is a storyboard, not one literal screen. Selecting Walk to Forge closes the destination selector, actually moves the player, and gates local actions on arrival. Confirmations and work actions remain explicit; cancellation or manual takeover leaves the workpiece and resources intact. The older hall image is cropped to focus on the anvil, not a request to change River Gate's geometry.

### Crafting-only Forge supplement (owner-approved direction)

![Example only: crafting-only Forge, categories ordered Dagger, Axe, Polearm, Mace, Sword, Tools, and a large gold pre-forge sword silhouette](UX-02-forge-crafting.png)

Keep the simplified Forge-specific header, weapon-category row, large selected-design silhouette, fitting/part selection and the requirements plus primary forge action at the bottom. The exact UI category order is **Dagger, Axe, Polearm, Mace, Sword, Tools**; preserve family IDs and existing selection state. This screen shows Sword selected as an illustrative state, not a required default. The flat outline in the mockup is a schematic placeholder: retain the game's live geometry-derived selected-part silhouette via `atelier.ts` / `portraits.ts`, including incomplete designs. Do not reveal a finished rendered weapon before crafting it. Only completed work receives the finished 3D reveal in UX-07. During real crafting, retain necessary stage-specific workpiece views. Values are illustrative; use live inventory, costs, skill, stage timing and prerequisites. No stock browsing, pricing, silver, reputation, staff or customer management in the crafting UI. Do not change craft formulas, progression, existing lessons or paid work.

### Atlas journey supplement (also relevant to UX-00B–D)

![Example only: the existing map with the selected Wulfhamstead route and an explicit journey confirmation](UX-02-atlas-travel.png)

This is a **route-focus example**: retain all existing towns, roads, navigation and map art. The selected Acworth–Wulfhamstead route uses the coordinates/68 game miles from [atlas/roads.ts](../../../atlas/roads.ts) and its 3 minutes/mile rule (3 h 24 m). The shown day, departure and fare are illustrative; show live costs, constraints, and the actual computed arrival. No new travel fee is proposed. Skip animation still resolves time/cost; the market and in-person business remain unavailable until arrival. A town marker never discloses undiscovered people.

## UX-03 — Commissions board (owner-approved direction)

![Example only: Commissions board with received offers awaiting reply, accepted work, past orders, selected Edwin request and complete sample terms](UX-03-commissions.png)

The owner approved this single board direction on 2026-12-24. Use only received, unsolicited approaches in Awaiting reply, actual obligations in Accepted work, and read-only records in Past orders. Do not reveal undiscovered people or private prospective referrals. The selected job panel keeps the portrait, character's voice, item, complete contract terms, delivery method/location, deadline and applicable next actions together. Edwin's portrait and line are existing project content; the 37 silver offer, terms, accepted Matthias and Agnes orders and progress are illustrative sample state, not new authored event sequences. Review matching stock is a review, not a remote transaction or automatic acceptance. Accepted work retains the actual start/resume and delivery/courier routes, which must satisfy UX-00A–H. Preserve named, village, personal, matched-set and other existing commission types and all real data. The layout is not a pixel specification.

### Customer encounter / offer conversation supplement


![Example only: Edwin's existing portrait, personal need, clear requirements and payment, and distinct commission and stock choices](UX-03-customer-offer.png)

Only show this after an actual visit/received approach. Edwin's portrait and tack-knife line are from the project's assets and character profile; all displayed terms are sample state (including the quoted 37 silver, Common+ quality, Tier I+, flax grip, quench ≥75, material and deadline). In implementation disclose **all** binding terms, delivery options, deposits/balance and exact deadline when applicable. An incompatible stock item must never be silently offered. Details can disclose local demand or bonus economics but not hide the contract. Decline/review behavior follows the real offer state; do not add an introduction action or a customer directory.

## UX-04 — Guild Ledger (owner-approved open book)

![Example only: parchment two-page Guild Ledger with Daybook and Work in Hand, received letter, cashbook and staff/order summaries](UX-04-guild-ledger.png)

The owner selected this open-book option on 2026-12-24 over the dark overview and cashbook-first options. Preserve the period book form and simple page tabs (Overview, Accounts, Orders, Staff, Correspondence, Reference). Daybook holds the latest actually received message and a cashbook summary; Work in Hand holds actual accepted-order progress and a compact staff summary. The Commissions and Assistants links lead to their dedicated interfaces; do not duplicate management controls here. Full accounts and existing legitimate business, instructional, stock, recipe, perk and career records remain reachable. Do not require animated page turning or copy exact dimensions.

Wulfric's existing portrait, the hypothetical received letter, Matthias and Agnes orders, progress, 41 silver, 4 payroll and 37 remaining are illustrative sample state, not hardcoded events or values. Use real records only; do not reveal undiscovered customers or pending referrals. No remote transactions or station-work shortcuts; preserve the presence rules and actual movement. This replaces the earlier UX-04 overview concept.

## UX-05 — Contextual station

![Example only: an interaction prompt attached to the trade stand in River Gate](UX-05-contextual-station.png)

Use existing locations and action IDs where possible. Show the device-appropriate prompt only when the player can interact; remove it on moving away. No new station geometry is required. Read-only inventory or destination selection remains available from the journal; local trade must still enforce both regional and workshop presence as appropriate.

### Refine station and quantity popup (owner-approved direction)

![Example only: focused refiner with input/output art, actual recipe selection and one-batch requirements](UX-05-refine.png)

![Example only: quantity popup selecting 3 steel batches, with Max, total costs, work time and output](UX-05-refine-batch.png)

Retain the approved base design. Selecting the main Refine action opens the quantity popup before consuming stock, stamina or time. Batch maximum is limited by the current effective available stamina, ingredients/fuel, reservations and other real constraints. The illustrative steel example has 35 stamina available; 3 batches need 6 iron, 3 charcoal and 30 stamina, take 90 minutes, and produce 6 steel. Actual recipes, skill-dependent costs/yields, byproducts and state determine all values. Keep the per-batch XP cap and time advancement. See UX-05 written batch semantics.

### Smelt station with multi-select (owner-approved direction)

![Example only: two selected salvage items with a focused item preview, aggregate recovered metal, fuel, stamina, time and destruction warning](UX-05-smelt-batch.png)

Check individual eligible items without consuming them. Show aggregate recovery by material, selected count, stamina, fuel and time; disallow over-limit selections and preserve reserved/heirloom exclusions. Confirm the exact destructive batch before starting. Two example legacy Tier II salvage items cost 2 charcoal, 32 of 35 available stamina and 90 minutes, and recover 4 wrought iron; the weapon render is an existing geometry sample, not the actual sample relic. Each selected item still has its own firing and actual discovery eligibility/roll; never guarantee a learned fitting. Stop safely if remaining work is blocked or interrupted, preserving already committed results and never spending for unstarted units.

## UX-06 — Style system

![Example only: Cinzel and EB Garamond sample text, restrained palette, primary, secondary, focused and disabled action states](UX-06-style-system.png)

These are visual tokens, not a global retheme. The gold/bronze highlight is earned emphasis or focus, rather than repetitive framing. The focused control has a conspicuous outline as well as color. Inaccessible actions have a clear reason. Keep actual semantic controls, contrast, readable type and mouse/keyboard/Xbox states.

## UX-07 — Finished blade

![Example only: an existing sword-render sample dominates while grade, stored stage scores and next steps are kept in a compact area](UX-07-finished-blade.png)

The sword is a crop of an existing geometry screenshot, not a new design or the actual item associated with sample ID #24. Reuse the live, inspectable model and actual grade/history from the just-completed workpiece. Show only stored scores; offer sign/keep/sell/deliver/collection actions only when authorized by the existing mechanics and presence rules. Do not invent stats, names or new mark eligibility.

## UX-08 — Correspondence

![Example only: non-blocking received-letter alert followed by an opened letter from Wulfric with stated prior work and an atlas route](UX-08-correspondence.png)

The alert and open letter are two separate states shown together for discussion. Wulfric's portrait already exists; the letter wording and Osric→Wulfric event are **hypothetical**, not a new authored script. Reveal the recipient only after an unsolicited approach or letter is actually received. Link the relevant receipt only when evidence exists. Never reveal a queued donor, graph or list of who else might be introduced. A letter from afar is not permission to trade there remotely; plan actual travel or use an existing explicit remote channel.

## UX-09 — Preserve the playable crafting stages

**Owner decision, 2026-12-24:** retain the existing hammer, heat treatment/quench and grind stages, including their visuals, UI, cues, timing, scoring and controls. The old [crafting feedback board](UX-09-crafting-feedback.png) is a superseded historical example, not an implementation reference. The separately reviewed Hammer, Quench and Grind mockups were not selected or added to the repo.

If a more cohesive outer wrapper is worthwhile, propose a before/after comparison using actual playable-stage captures, not replacement minigame art. An optional shell must leave the existing stage content, dimensions, interaction, navigation, accessibility and gameplay unchanged; implement only with owner approval. Otherwise leave the entire existing stage presentation unchanged. This restriction also applies to other tickets and shared styling.

## UX-10 — Environmental progression

![Example only: identical River Gate backdrop with illustrative display details progressing from an empty rack to earned blades and a notice](UX-10-environmental-progression.png)

The exterior capture is intentionally repeated as a fixed reference pose. The actual differences are **schematic rack/notice details**: an empty rack, two earned pieces, then additional displayed items and possible prestige detail. These are not new meshes or new milestone rules. Use actual display/inventory/earned status, never just elapsed day counts. Keep collision, performance, save compatibility and the viable independent career. Compare fresh, day-eight and long-running saves and conduct the roadmap's task-based player review.

## Source assets

- [River Gate gate](../../river-gate/gate.jpg), [trade](../../river-gate/trade.jpg), [yard](../../river-gate/yard.jpg) and [older hall capture](../../pass2-hall.jpg) (context only).
- [Forge background](../../../forge.png), [atlas painting](../../../textures/kingdoms/england.webp).
- [Edwin](../../../textures/portraits/edwin.webp), [Wulfric](../../../textures/portraits/wulfric.webp), [character profiles](../../CHARACTERS.json).
- [Existing weapon geometry render](../../geometry-after.jpg) (illustrative crop); bundled Cinzel and EB Garamond.

This is a documentation-only reference pack. No runtime, game implementation, release bundle, or approved art changes. No UX row has been verified by these images.
