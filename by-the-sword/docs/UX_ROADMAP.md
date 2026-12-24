# By The Sword — UX improvement roadmap

> **STATUS: PROPOSAL / NOT IMPLEMENTED.** The diagrams and images below are **illustrative examples**, not final screens, approved art, implementation requirements, or evidence that the shown features exist. They communicate *hierarchy and interaction intent*. Preserve the game's established medieval identity, lore, layout assets, controls, save data, and mechanics unless an individual UX task explicitly changes one of them.

**Design goal:** Make the player feel like a working bladesmith with a business, not like a spreadsheet operator standing inside a forge. The workshop is where you live; workstations teach the craft; the ledger manages the business; individual blades carry the legacy.

This roadmap supplements the [sandbox game design](GAME_DESIGN.md), [career interfaces](CAREER_INTERFACES.md), [input contract](INPUT_ACTIONS.md), [sandbox roadmap](CAMPAIGN_ROADMAP.md), [session protocol](SESSIONS.md), and [handoff](SESSION_HANDOFF.md). It does **not** replace or reorder sandbox sessions 21–36. This is a separate UX workstream: tackle **one UX ticket per Codex prompt/PR**. Existing v0.14 gameplay remains the source of truth.

## What is wrong in the reviewed screenshots

The reviewed Day 8 screenshots show a convincing 3D forge and coherent period art, but three persistent framing bars, large ornate repeated controls, a resources HUD, tabbed customer database, and overlapping Forge routes make the experience feel application-driven. The customer screen foregrounds exact scores and trade rules over Edwin's story. The Guild Ledger combines narrative, tutorials, stations, shop management, and navigation, so there is no clear primary action. These are *design observations from screenshots*, not verified statements about click paths or actual code.

**Do not take a screenshot-based critique as license to remove functionality.** First trace real interactions and retained alternatives. The project already has physical stations, journal routes, keyboard and Xbox controls, a 150-person network in twelve towns, portable and named saves, and dedicated 3D weapon inspection.

## Visual references and example status

These are **EXAMPLES ONLY**; use them to understand emphasis and layout, **not** to reproduce another game's art or UI. All linked reference imagery is pre-existing project material; no third-party screenshots are bundled or licensed. A proposed wireframe below is an authored SVG mock-up, not a working game view.

### Existing River Gate imagery (context, not proposed new art)

![Existing River Gate forge image — context only](river-gate/forge.jpg)

*EXAMPLE / EXISTING PROJECT IMAGE ONLY. The goal is to give the existing environment more screen space, not to replace the forge.*

### Proposed workshop hierarchy — schematic example, not a screenshot

![EXAMPLE ONLY — conceptual minimal workshop HUD](ux-examples/workshop-hud-example.svg)

*EXAMPLE ONLY. Approximate positions, not a pixel specification. The underlying 3D world and player controls remain intact.*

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

## Design guardrails

1. Keep three legible modes: **workshop** (world/navigation, minimal HUD), **craft** (focused work, context-sensitive stage feedback), and **management** (ledger, accounts, staff, orders). Mode transitions must be reversible, predictable, and controller accessible.
2. **Progressive disclosure:** show a number when it helps a decision; otherwise show the material, blade, person, or consequence. Never hide contract requirements or payment terms.
3. Preserve **fast access**. Existing journal shortcuts, controller routes, accessibility settings, reduced-motion settings, and optional assisted navigation must not be sacrificed for immersion. Diegetic does not mean forcing tedious walking.
4. Preserve the established world: River Gate, Osric, Edwin, Wulfric, Lady Mara, the regions, earned blade histories, apprenticeships, assistants, and freely chosen sandbox career.
5. Preserve all data and mechanics: save v14 and migrations, named/portable saves, item identifiers, signed work, inventory, contracts, stage results, deadlines, trust, standing, wages, travel, achievements, and sandbox simulation.
6. Keep semantic, accessible DOM controls, readable contrast, keyboard focus, visible focus, mouse/keyboard and Xbox pad parity; avoid relying only on color, sound, or hover.
7. Treat displayed currency, quality, progress, material availability, dates, and reputation as **real game data**, never hardcoded values from a mockup.
8. A proposed palette — charcoal `#211D18`, walnut `#493526`, steel `#777970`, parchment `#D9C8A6`, brass `#B49152`, ember `#9B4D30` — is a **visual example**, not an instruction to globally replace existing theme tokens. Existing Cinzel and EB Garamond are installed; evaluate legibility before adding fonts.
9. Prefer focused changes that can be reverted. Do not implement multiple rows at once or rewrite `app.js` wholesale. Generated build/publish artifacts follow existing project policy.
10. Before implementation inspect actual source, selectors, screens, event bindings, tests, recent commits and the [decision history](DECISIONS.md); update the UX roadmap and handoff only when a task is verified.

## Implementation backlog (separate UX series)

Each ticket below is **independently promptable**. Mark **Verified** only after focused browser and controller checks plus a human visual review. **Suggested order** is UX-01 through UX-10, but preconditions are identified separately.

| Ticket | Priority | Scope / observable change | Preconditions |
| --- | --- | --- | --- |
| [UX-01](#ux-01--workshop-hud-and-navigation) | P0 | Workshop HUD is unobtrusive; global routes remain accessible | None |
| [UX-02](#ux-02--navigation-audit-and-route-consolidation) | P0 | Remove *actual* duplicate interaction steps without losing shortcuts | UX-01 preferred |
| [UX-03](#ux-03--customer-offer-hierarchy) | P0 | Portrait/story/offer first, exact terms still clear | None |
| [UX-04](#ux-04--guild-ledger-information-architecture) | P0 | Ledger concentrates on records and business | UX-02 and UX-03 preferred |
| [UX-05](#ux-05--contextual-stations-and-workshop-affordances) | P1 | Workstations own their tasks and give useful in-world prompts | UX-02, UX-04 |
| [UX-06](#ux-06--visual-system-and-typography) | P1 | Less competing gold ornament; readable hierarchy | UX-01, UX-03, UX-04 |
| [UX-07](#ux-07--finished-blade-presentation) | P1 | Completion makes the blade the visual star | None; reuse existing inspect |
| [UX-08](#ux-08--narrative-progression-feedback) | P1 | Letters and referrals feel like world events | UX-04 preferred |
| [UX-09](#ux-09--contextual-crafting-feedback) | P2 | Craft feedback tied to physical actions, not dashboards | UX-07 preferred |
| [UX-10](#ux-10--environmental-progression-and-playtest) | P2 | Workshop shows career progress; validate the entire journey | UX-01–09 as applicable |

### UX-01 — Workshop HUD and navigation

**Problem.** Multiple permanent chrome bars compete with the actual forge. A full-width web-app nav visually shrinks the world.

**Change.** Prototype an exploration-state HUD with small day/time and silver readouts, a context-triggered E/A interaction prompt, and stamina only when needed; hide the persistent multi-resource tray during uncommitted exploration. Replace/promote the tab-bar into a compact entry affordance, but retain instant keyboard and pad menu access. Keep the full information available in the relevant screens and in an optional accessibility/configurable mode if needed. Avoid hiding controls from new players.

**Relevant files to inspect, not a definitive edit list:** `main.ts`, `app.css`, `journal.ts`, `stations.ts`, `controller.ts`, `pad-focus.ts`, `INPUT_ACTIONS.md`, `menus.browser.test.cjs`, `workshop.browser.test.cjs`.

**Acceptance:** Walking shows mostly 3D world; near-station prompts are unambiguous; 41 silver, stamina, time and stock are obtainable without guessing; all global tabs remain reachable via pointer, keyboard and simulated Xbox. Test reduced motion, 1280×720, 1648×928, fresh/loaded saves, focus recovery, and returning from a station.

**Stop:** Do not change any resource arithmetic or game state.

### UX-02 — Navigation audit and route consolidation

**Problem.** Screenshots imply several layers of Forge access: world Forge, Journal Forge tab, Open Forge, and Walk to Forge.

**Change.** Measure the **real** routes and clicks first. Make contextual world interaction the obvious path; preserve a genuinely faster journal/shortcut path. Rename or remove *redundant intermediate pages*, not capabilities. Standardize Back/Escape/B semantics; preserve selection and input edges. Document a navigation map showing both physical and quick routes.

**Files:** `stations.ts`, `journal.ts`, `atelier.ts`, `main.ts`, `INPUT_ACTIONS.md`, `menus.browser.test.cjs`, `workshop.browser.test.cjs`, `input.browser.test.cjs`.

**Acceptance:** From world to starting a stock dagger: obvious physical path, obvious shortcut path, no dead ends, no unexpected spending; back navigation is stable; controller navigation never activates on highlight alone. Old careers return to the same workpiece.

**Stop:** No forge rule/commission rewrite.

### UX-03 — Customer offer hierarchy

**Problem.** Edwin's personality is obscured by technical parameters and large explanatory blocks. Twelve equal regional tabs resemble a CRM.

**Change.** Visually prioritize name, portrait, voice, personal need, item identity and payoff. Follow with concise *complete* requirements (quality, tier, grip, exact quench threshold, material, contract/deadline), and clearly distinguish a personal request from an offer to sell an existing stock weapon. Hide explanatory secondary economics behind an explicit expandable details area; preserve accurate local demand/bonus information. Investigate region navigation: do not remove the customer roster or the ability to reach all towns.

**Files:** `career.ts`, `journal.ts`, customer and collection UI code identified by search, `app.css`, `CHARACTERS.md`, `INPUT_ACTIONS.md`, customer/browser tests.

**Acceptance:** A first-time player can identify *who*, *why*, *what*, *by when*, *for how much*, and *accept/decline/offer stock* immediately. All 150 buyers, trust, region and contract behavior stay intact. Test a customer with a deadline, an incompatible stock item, and a resumed/declined offer.

**Stop:** No economic or customer-network changes.

### UX-04 — Guild Ledger information architecture

**Problem.** The overview mixes apprenticeship, historical achievements, instructions, navigation buttons, travel routes and accounting.

**Change.** Reorganize around **Journal / Orders / Accounts / Staff / Correspondence**, using a book-like hierarchy as an illustrative direction rather than requiring a page-turn animation. If existing tabs are retained, give each a clear task and single primary action. Surface the latest meaningful message and next unfinished work on the overview. Preserve routes for Refine, Smelt, Trade, Forge, Rest, Guild Poster, Market Rates, Food, Display, Yard, regional atlas and practice lessons, but let them live in contextual stations or an explicit quick-travel list rather than duplicating them across panels. Do not lose instructional material.

**Files:** `journal.ts`, `ledger.ts`, `account-book.ts`, `app.css`, `CAREER_INTERFACES.md`, `INPUT_ACTIONS.md` plus relevant tests.

**Acceptance:** The ledger communicates a clear next action, full accounts and ongoing work; all prior station routes still reachable; focus, scrolling, controller page switching, save/load and resumes unchanged. Compare empty/new vs advanced apprentice vs independent veteran.

**Stop:** No change to business rules.

### UX-05 — Contextual stations and workshop affordances

**Problem.** Task selection feels abstracted away from physical objects.

**Change.** Clarify the intended mapping: anvil/forge → select/build weapon; furnace → refine/smelt; grindstone and trough → work stages; desk → ledger; storage → materials; weapon rack/display → finished weapons; rest spot → rest; correspondence/atlas → world. **These are example mappings**, not proof the scene already has each object or that new geometry is necessary. Show contextual icons/text only when close and keep accessible menu routes.

**Files:** `stations.ts`, `riverGate.ts`, `main.ts`, `atelier.ts`, `journal.ts`, `workshop.browser.test.cjs`, controls tests.

**Acceptance:** A novice can find every major interaction by looking; experienced players can skip walking via existing shortcuts; no camera, collision, paused-stage or room-lifecycle regressions.

**Stop:** Do not add new minigames or stations just to match a sketch.

### UX-06 — Visual system and typography

**Problem.** Heavy gold frames and repeated embossed buttons flatten visual priority.

**Change.** Create a small visual token set for text sizes, body/backgrounds, emphasis, focus, primary action, secondary action, muted information and ornamental milestones. Reduce border density and decorative frames on ordinary controls. Save ornate treatment for important beats (masterwork, guild status, maker's mark). Test fonts at game sizes; use existing Cinzel and EB Garamond sensibly. Respect textures and contrast.

**Files:** `app.css`, component-specific CSS, font setup, `start-menu.ts`, `journal.ts`, screenshot tests.

**Acceptance:** Primary action visually distinct, selected/focused state unmistakable, body text comfortable at 1280×720; no missing hover/focus/pad states; no screen becomes generic contemporary SaaS.

**Stop:** Avoid a global CSS overhaul in one commit.

### UX-07 — Finished blade presentation

**Problem.** Completion and a blade's provenance can be less memorable than material accounting.

**Change.** Reuse the existing inspectable 3D weapon viewer for a short end-of-craft presentation: blade identity, visible geometry, meaningful scores (hammer, quench, grind where stored), grade, maker's mark, and context-sensitive next actions (inspect, sign when eligible, keep, sell, deliver, add to collection when allowed). Avoid inventing numerical attributes if save records don't store them. Preserve rework, set membership, orders, automatic saves and item identity.

**Files:** `atelier.ts`, `workpiece.ts`, `inspection` and `collection` modules found by search, `career.ts`, grade/mark tests.

**Acceptance:** A player sees the actual just-finished item, not a generic sprite; no duplicate mark, item, money or reward is created; reload retains the same blade; controller can inspect then close with no surprise action.

**Stop:** No score formula changes.

### UX-08 — Narrative progression feedback

**Problem.** Character introductions, referrals and maker's mark recognition are hidden as log entries.

**Change.** Surface meaningful news through in-world correspondence, illustrated messages, or a journal note: who spoke, about what blade, when, and why that matters. Provide a non-blocking alert that can be read later. Do not manufacture introductions or guarantee a new patron every sale.

**Files:** `journal.ts`, `career.ts`, letters/correspondence modules identified by search, `CHARACTERS.md`, `GAME_DESIGN.md`.

**Acceptance:** Osric → Wulfric introduction and Lady Mara recognition use actual stored facts. Duplicate events do not re-fire after a reload. A player who ignores the alert can later find the message.

**Stop:** Do not rewrite the sandbox's cause/effect simulation.

### UX-09 — Contextual crafting feedback

**Problem.** Numerical feedback can be disconnected from anvil, trough and wheel actions.

**Change.** Improve the timing and placement of currently available feedback: visual strike/heat/edge cues, clear miss diagnosis, short restrained reward signal, optional score details. Favor physical feedback rather than modal interruption. Respect existing sound, reduced motion, controller triggers, score windows and deterministic tests.

**Files:** hammer, heat, grind, `audio`, `FORGE_TUNING.md`, `SKILL_AND_TIMING_BASELINE.md` and tests.

**Acceptance:** A player distinguishes correct vs incorrect actions without reading a detached dashboard; audio-off and reduced-motion remain understandable; thresholds, RNG, material usage and timing are unchanged.

**Stop:** No mechanical rebalance in this UX pass.

### UX-10 — Environmental progression and playtest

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
   The SVGs and images in UX_ROADMAP.md are EXAMPLES ONLY, not literal mockups
   to reproduce, source assets to ship, or new requirements.
3. Implement ONLY UX-XX. Preserve the visual identity, every active route, existing
   story, sandbox decisions, save v14 compatibility, inventory/contract economics,
   named saves, mouse/keyboard/Xbox navigation, and reduced-motion accessibility.
4. Add or update focused tests. Build and run relevant tests, capturing screenshots
   before and after. Report what was actually tested and any uncertainty.
5. Update INPUT_ACTIONS.md for input changes, UX_ROADMAP.md for evidence, and
   SESSION_HANDOFF.md/DEVELOPMENT_LOG.md per the existing session protocol.
6. Open a scoped PR. Stop when this single ticket is complete; do not implement
   the next ticket, make unrelated changes, or claim verification without tests.
```

### First recommended prompt

```text
Implement UX-01 — Workshop HUD and navigation from
by-the-sword/docs/UX_ROADMAP.md. First document the current actual HUD and
input routes, including mouse, keyboard, and simulated Xbox. Reduce persistent
UI chrome while walking in River Gate without removing functionality or
making players walk to reach everything. Keep existing 3D environment, fonts,
visual identity and mechanics. The supplied SVG is an EXAMPLE ONLY, not a
pixel-level design. Preserve saved careers and test at 1280x720 and 1648x928,
including menu focus, stamina visibility, station prompts, and reload.
Implement only UX-01 in a PR; document outcomes and remaining human checks.
```

## Progress log

| Ticket | State | Evidence |
| --- | --- | --- |
| UX-01 through UX-10 | Proposed; none implemented by this documentation-only PR | This roadmap is planning material. |
