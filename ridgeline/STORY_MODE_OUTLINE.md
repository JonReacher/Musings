# Ghost Commander — Story Mode Design & Development Outline

**Status:** Design direction agreed through discussion, 2026-12-30. Implementation roadmap; not a claim that Story Mode is already implemented.


> **Campaign direction update (2026-12-31):** [The Gazprimov Campaign](GAZPRIMOV_CAMPAIGN.md) defines the new antagonist, story, mission motivation and strategic mission-selection map. Retain this outline's shared mechanics and existing prototype, but use the newer campaign document for conflicting narrative assumptions and deployment structure. Earlier roadmap and prompts are preserved as development history; reconcile them with the new direction before future campaign work.

## 1. Vision

Ghost Commander is a solo and cooperative military odyssey in which the player commands a special operations intelligence and recovery unit undertaking sensitive assignments through living, unpredictable conflict zones, discovering their own story along the way.

The player occupies the role of an independently operating Captain, inspired by the sense of journey and isolation of Captain Willard in *Apocalypse Now Redux*, the small-unit journey of *Saving Private Ryan*, and the organic exploration and discoverability of older Bethesda games. Create an original setting, characters, plot and missions rather than recreating those works.

The Captain's unit specializes in intelligence collection, reconnaissance, personnel recovery, hostage rescue, sensitive material recovery and unconventional engagements. This permits missions behind enemy lines, amidst conventional wars, in fictional cartel-controlled or insurgent territory, and in unstable or isolated regions. The player is not necessarily responsible for winning the wider war.

**Orders provide a destination; the journey provides the story.**

## 2. Non-negotiable design principles

### Narrative, exploration and immersion
- The authored primary assignment supplies direction and purpose; the player's decisions and emergent experiences supply the personal narrative.
- Discovery belongs to the player. No floating objective arrows, side-objective icons, automatically highlighted discoveries, omniscient quest tracker or automatic navigation to secrets. Physical landmarks, meaningful radio directions, and a notebook provide information without solving exploration. Preserve player-issued tactical orders and their existing markers; do not confuse those with unsolicited objective guidance.
- When an ongoing world event presents an actionable opportunity for the player, communicate it through contextual radio voice-over, not a quest-giving NPC. This principle does not guarantee delivery or discovery of every opportunity.
- Begin every mission with a concise, generic, reusable radio briefing appropriate to its primary objective; add short authored context where necessary.
- Radio traffic should also communicate ordinary reports, developments, urgent calls, outcomes, uncertainty and atmosphere, rather than functioning solely as a quest notification service.
- Squad members may occasionally make natural, authored observations (e.g., "Captain, there's something over here."). Never implement nanny bots, automatic points-of-interest scanning, guaranteed hints, adaptive assistance, repeated reminders, or highlighting after observations. Most discoveries should have no squad callout.
- Content is allowed to be missed. No missed-encounter counter, completion percentage for secrets, or reminders about what the player failed to discover.
- Optional participation is implicit through action. No acceptance menus, forced conversations, quest-giving characters or mandatory cinematics. The player retains control.

### Combat, world state and replayability
- The world exists independently of the player; battles and encounters can start, develop, end or be missed without player involvement.
- **The player should never know what's coming.** Familiar terrain must not imply familiar engagements.
- Deliver frequent substantial engagements with a wide variety of situations: sudden infantry contact, ambush encounters, checkpoints, sniper contacts, moving patrols, pursuit, counteroffensives, armored clashes, contested areas and other large engagements. Prioritize how encounters unfold over sheer enemy count.
- Combat situations, not enemy populations. Avoid repeating towns of stationary enemies waiting to be cleared. Existing forces should have their own objectives, movement and meaningful changes of behavior.
- Intensity comes through contrast: major engagements, smaller contacts, travel, anticipation, atmospheric moments and occasional genuinely uneventful stretches. Do not force a fight at every road bend or spawn enemies on a timer merely because the player is quiet.
- Author ingredients; simulate circumstances. Use coherent, seeded combinations of encounter types, regional conditions, forces, objective locations and outcomes. Avoid meaningless randomness, obvious spawn tricks and automatic victory/defeat manipulation.
- Decisions, elapsed time, material recovered, squad casualties, supplies and relevant world outcomes should persist. Familiar geography should yield unfamiliar circumstances on subsequent runs.

### Solo, co-op and development economy
- **Co-op support is mandatory; cooperative participation is optional.** Every mission and campaign must be fully achievable with one human commander and AI soldiers, and also playable with a partner. No separate campaign, mandatory human-human interaction or multiplayer-only objective.
- Preserve the existing Alpha/Bravo squad arrangement and host-authoritative networking where practical. Both human commanders have meaningful tactical agency; allow existing squad orders and independent movement. Extra player counts are not required for the first release.
- Reuse existing Ghost Commander, Ghost Studio and shared engine assets and systems first. No major new graphical asset pack, bespoke cinematic character, dialogue-tree framework, or large engine rewrite.
- Story Mode and Sandbox must share mission definitions, objective logic, encounter mechanics, notebook, radio and map data. Maintain existing standalone battles and legacy missions.
- Author campaigns through data and Ghost Studio rather than hardcoding unique runtime logic per mission. Use existing headless tools and focused tests. Keep browser memory, network transfer and simulation cost within measured budgets.

## 3. The Captain's notebook — intelligence collection

The notebook is the player's persistent intelligence record, not a quest checklist. Intelligence is gathered into it throughout the mission and carried forward across the campaign. Its purpose is to let players read, connect and interpret what they have actually learned.

### Minimum viable notebook
- Record initial mission orders and essential known information supplied by the radio briefing.
- Add authored intelligence entries only when a player actually completes a legitimate collection interaction, receives an applicable report, or inspects an authored discovery. Reuse the existing intel-case interaction and existing props where possible.
- Record useful context such as source/region, collection time (mission-relative), a title and a short authored text. Distinguish mandatory recovered material from optional intelligence and unconfirmed reports, without advertising undiscovered entries.
- Allow players to reopen previous entries and read them at their own pace. A simple paged or chronological notebook accessible with keyboard and controller is sufficient; no elaborate 3D animation or separate inventory system.
- Intel can reveal context, approximate descriptions of a location, the history of a conflict, a later assignment or a consequence in the campaign. Never automatically create a waypoint to the answer.
- The notebook must record only known information. No empty slots indicating hidden intel, percentage-complete meter, auto-solving clues or exact positions of uncollected items.
- In co-op, the host validates collection and replicates the shared mission intelligence to both notebooks. Avoid duplicate entries when both interact, packets repeat or a player reconnects. Local read position is a presentation preference, not mission state.
- Record required intelligence as a shared acquired objective flag once collected. Extraction is still required where specified. Preserve entries and flags in mission retries/campaign saves according to the actual checkpoint restored; never allow a failed attempt to count unearned intel as recovered.

The initial implementation can use text and reused intel case art. Document images, photographs or other optional embellishments are not necessary to ship the first campaign.

## 4. Cinder Lane: Inferno — first vertical slice

**Primary assignment:** Locate and recover designated intelligence inside the city, then continue into enemy territory to extract.

**Optional world event:** Assist friendly forces fighting for control of Cinder Lane. Winning the town is not required to finish the primary assignment.

Preserve the existing city and its independent territorial battle. Expand the perimeter to include a meaningful drive into town, the countryside beyond, and an extraction area on the far side. Keep existing classic Cinder Lane and Territorial Supremacy available.

### Experience
1. Start well outside the city with the Captain's squad and driveable jeep; for co-op, use the existing compatible vehicle arrangement. Receive a short radio briefing and the notebook's initial orders.
2. Approach the town through a region that can contain varied encounters, or occasionally be quiet. Smoke, gunfire and radio traffic establish the wider conflict.
3. Hear a contextual radio request for assistance in Cinder Lane if the battle is still active and help is relevant. The territorial battle is already underway; it does not wait for the Captain. Participation is optional and requires no acceptance screen.
4. Search for the designated intelligence within the town while the situation evolves. Author **four or five valid candidate locations** in Studio, select one per deployment using the shared seed, and place the required material at that location only. Supply enough credible information to make exploration reasonable without revealing the exact location. Additional optional evidence can enter the notebook throughout the journey.
5. Record the recovered intel in the notebook and acknowledge collection with a concise radio message.
6. Continue into enemy-controlled territory to extraction. Do not end the mission when the intel is collected or when the town battle resolves.
7. Resolve primary extraction independently from the city's outcome. Carry relevant squad and event consequences into the next region.

Example original radio lines (illustrative, not final recordings):
- Briefing: "Ghost Actual, locate and recover the designated intelligence. Once secured, continue to the designated extraction area. Command out."
- Local context: "The material is believed to be inside Cinder Lane. Friendly forces are engaged in the area."
- Optional request: "All friendly units receiving, we're losing Cinder Lane. We need help down here!"
- Collection: "Ghost Actual, recovery confirmed. Proceed to extraction."

### Battle rules
Continue using the existing Territorial Supremacy rules: a two-to-one eligible infantry advantage within the town control radius for 120 uninterrupted seconds; independent finite reinforcements. Retain configurable reserves (150 additional soldiers per faction is the intended default where appropriate). Use current Inferno settings as the baseline instead of introducing a second territorial implementation. For the story mission, expose its result as an event outcome, not a global end-of-mission trigger. Balance so a capable participating player squad can tip a competitive battle without artificially rigging outcomes.

### Acceptance
- Win the primary assignment in solo and two-player co-op, independently of the territorial battle's result.
- Demonstrate successful recovery and extraction without helping the town; demonstrate voluntary participation and subsequent extraction.
- Confirm 4–5 candidate positions are valid and different seeds can choose different locations; host and guest agree.
- Confirm a battle can end before or after discovery/participation without invalidating the intel or extraction.
- Verify the notebook accumulates actual intel and contains no spoilers about unselected or undiscovered locations.
- Preserve the existing standalone Inferno battle and original mission behavior.

## 5. Shared mission framework and Sandbox

Extend existing Ghost Studio **Operations**, not a competing mission engine. Reuse existing objective stages, seeded alternate positions, bonus conditions, patrols, extraction logic and mission validation.

Expose a mission type selector for every playable Sandbox level. Offer compatible mission types based on authored/validated locations; do not pretend an unsupported configuration works. Existing missions and defaults remain available. New maps should be authored with multiple compatible types in mind.

| Mission type | Basic objective |
| --- | --- |
| Intelligence collection | Locate and record required intel; extract |
| Personnel recovery | Find and recover designated personnel; extract |
| Hostage rescue | Free and escort captives; extract |
| Reconnaissance | Investigate authorized points and record findings |
| Sensitive material recovery | Recover designated material; extract |
| Territorial control | Establish and hold superiority |
| Defense | Hold a designated position |
| Escort | Bring a designated person or asset to a destination |
| Search and destroy | Complete a designated fictional combat objective |
| Survival | Remain operational until the configured conclusion |
| Free roam | No required primary objective |

These are a target library, not a requirement to implement all types in the first milestone. Use existing types first, then compose missing types from existing tasks (search, collect, secure, hold, defend, escort, extract). Sandbox may expose compatible independent events, seeded variation, personnel configuration and existing difficulty options. Story campaigns supply curated configurations of those same systems.

Author reusable location roles: insertion, extraction, intel candidate, recon, personnel, control, defensive, encounter and rare observation. Reuse existing schema structures before adding tags. Validate navigability, compatibility, required participants and co-op capacity. Authoring markers stay in Studio; Story Mode does not automatically expose them in the HUD.

## 6. Diverse engagement library

Build a small set of reusable encounter behaviors and vary context, timing, composition, location and outcomes. This library describes fictional gameplay states, not detailed scripts or real-world tactical procedures.

| Initial family | Gameplay character |
| --- | --- |
| Sudden contact / ambush | Surprise engagement during otherwise ordinary travel |
| Sniper contact | Uncertainty and interruption by distant hostile fire |
| Road checkpoint | A change in access or an unexpected confrontation |
| Moving patrol / meeting engagement | Independently moving formations intersect |
| Pursuit / withdrawal | An engagement continues or changes as forces move |
| Territorial battle | Two independent armies contest an area |
| Offensive / counteroffensive | Conditions change as one formation advances |
| Reinforcement battle | A developing battle changes intensity over time |
| Convoy encounter | Moving forces and vehicles intersect the journey |
| Armored clash | Mixed infantry and vehicle engagement |
| Extraction under pressure | A changing situation complicates the final leg |
| Aftermath / quiet / atmospheric | Evidence of events, tension or a real respite |

Additional authored configurations can include isolated forces requesting help, abandoned equipment, fictional irregular factions and personnel recovery. Use existing AI behaviors (movement, patrol, guard, tactical objectives, reinforcements and squad commands) and add only essential missing state transitions after an audit. A template must describe a distinct situation rather than merely swapping a spawn location.

The Engagement Director (a lightweight part of the campaign/operations orchestration layer) should select compatible events from authored pools using the seed, world state, available zones, event lifetimes and reasonable active-force budgets. Some zones remain unused each run. Do not spawn actors visibly, follow the player with contrived threats, or guarantee contact on every approach. Avoid spawning new forces where incompatible with existing active populations or exceeding supported network/render budgets.

## 7. Radio and incidental observations

Reuse the existing squad radio/audio infrastructure, extend it with a small recorded dialogue library and event-state hooks. Prerecorded compressed voice-over avoids runtime AI dependence. Ensure voices and clips are licensed or original. Start small and expand as actual content needs warrant.

Categories: mission briefs, contextual location information, actionable requests, acknowledgments, situation reports, developments, success/failure, ordinary chatter and rare authored squad observations. A mission can combine a reusable objective briefing with a short original location-specific line. Prioritize urgent transmissions, prevent excessive repetition, avoid audio overlap and retain the existing sound settings and optional subtitles. A recent-transmission history may be available through the notebook without turning it into a quest tracker.

The host determines shared radio events and their logical sequence; clients play agreed recordings once, with graceful handling of late/reconnected players. Do not use radio solely to guarantee players see optional content.

Squad observations must be opt-in at authoring time, infrequent, probabilistic where appropriate, and plausibly local. Do not build a discovery detector or new dialogue/character system. "Captain" is the default form of address.

## 8. Campaign structure and persistence

Build a connected series of regional sandboxes rather than a seamless world. First Light is a strong candidate for expansion and the introductory region; Inferno is the first vertical slice proving the approach. Evaluate the existing Studio library for other suitable locations before making new maps.

Potential progression (proposed, not a final story): First Light establishes the unit and primary assignment; travel across contested regions exposes the squad to a changing war; Cinder Lane provides a major intelligence recovery and battle; later regions take the Captain further from conventional friendly territory toward an original final assignment. Avoid locking the plot or exact map sequence until the playable slice is tested.

One active region runs the full simulation. Inactive regions retain lightweight state and relevant outcomes; do not keep all maps, AI or rendered assets loaded. Use existing map loading and release mechanisms. Persist the campaign seed, current region, objective flags, notebook, event outcomes, elapsed campaign time, surviving squad members, and relevant health/equipment/supplies. Start with safe region-transition saves; adopt mid-region saves only as existing checkpoint compatibility allows.

A new run selects coherent regional variants. Example: contested, occupied after defeat, staging a counteroffensive, friendly-held but threatened, or abandoned after fighting. Not all variants are required immediately; preserve required intel accessibility and narrative coherence. The seed must remain stable across replay/rejoin/checkpoints. Randomize objective locations and encounter conditions without re-rolling on exposure or creating impossible objectives. Time spent elsewhere may change later circumstances.

In co-op, maintain a single host-authoritative shared campaign state, use existing verified mission transfer and rejoin mechanisms, and coordinate region transitions so neither player is stranded. Allow ordinary solo play without a second human or mandatory multiplayer mechanics. Preserve existing controls, accessibility and tactical squad-order functionality.

## 9. Repository reuse inventory (documented baseline)

These are capabilities documented in the current repository as of this outline, not a complete runtime audit:
- [Commander README](README.md): driveable jeep (solo and co-op), First Light, Siesta Village intel, existing squad/armory, selectable HUD components, squad radio and Xbox controls.
- [Ghost Commander plan](GHOST_COMMANDER_PLAN.md): original First Light opening, Alpha/Bravo orders, host simulation and existing regression/build workflow.
- [Project Inferno Part 4](PROJECT_INFERNO_PART4.md): 320 × 320 m city, territorial supervision/supremacy, independent armies, finite reinforcement reserves, host-owned battle state, validated map and performance considerations.
- [Project Inferno Part 3](PROJECT_INFERNO_PART3.md): existing effects and battlefield authoring.
- [Ghost Studio handoff](../ghost-studio/DEVELOPMENT_HANDOFF.md): Operations already supports seeded scenarios, alternate starts/exit/task locations, staged tasks, enemies/patrols with triggers, bonus conditions, stage retries, co-op and transferable mission data. Studio has reusable regional packs, maps, terrain, intel cases, map validation and examples.
- [Ghost Studio instructions](../ghost-studio/AGENTS.md): existing Level CLI and authoring conventions; read before Studio changes.

Audit the actual current source before assuming documented capabilities or schemas are complete. The principal new work is connecting these mechanisms, removing inappropriate Story Mode guidance, enabling concurrent independent events, introducing the notebook and persistence, and authoring coherent reusable data. Existing standalone mission UI can retain its normal defaults.

## 10. Implementation roadmap

Work in small branches; review and merge playable, tested increments rather than accumulating a giant unplayable feature branch. The order below is dependency-driven; after the first slice, parallelize only when interfaces are stable and branches do not conflict.

| Milestone | Scope / minimum exit criteria |
| --- | --- |
| 0 — Targeted audit and contracts | Locate Operations, objective and territory lifecycle, notebook/intel, audio, jeep, network, save, map and editor implementation. Reconcile current main and in-flight Inferno work. Define minimal compatible extensions and a compact reusable handoff. |
| 1 — Shared mission core and notebook | Extend existing Operations to support required intel plus extraction and a persistent knowledge ledger. Seeded objective choices; co-op replicated collection; no hidden-content spoilers. Preserve legacy missions. |
| 2 — Cinder Lane vertical slice | Expand approach and exit while preserving the city. Add 4–5 intel candidates, jeep insertion, independent optional territorial battle, initial radio brief and extraction beyond the town. Ship the simplest complete solo/co-op prototype. |
| 3 — Reusable communications | Extend existing radio with event-lifecycle voice-over, reusable generic mission briefings, optional transcript and rare authored local observations. No NPC dialogue engine or nanny behavior. |
| 4 — Engagement diversity | Implement/reuse an initial subset of distinct encounter families; validate independent event lifecycles and concurrent primary objectives. Expand family library incrementally based on playtest results. |
| 5 — Sandbox integration | Add compatible mission-type selector and seed/options to maps, including original defaults. Reuse Operations and the same encounter and notebook framework. |
| 6 — Campaign continuity | Connect at least three existing/expanded maps; persist squad, notebook, objectives, outcomes and time. Test solo, co-op, coordinated extraction, transition and reload. |
| 7 — Meaningful replayability | Add authored regional variants, different encounter combinations and state-conditioned outcomes. Prove observable differences across multiple seeds; enforce coherence and budgets. |
| 8 — Studio authoring | Extend existing Operations and editor tools for region links, reusable encounters, intel sources, radio clips, compatible location roles and validation. Keep all content human-readable and headlessly authorable. |
| 9 — First complete campaign | Use primarily existing Studio maps; greatly expand First Light where useful, iterate on Inferno, author additional regions only as needed. Write an original overarching story after playtesting pacing. Finish performance, regression, controller and co-op testing. |

### Token, asset and performance discipline
- Before implementing any feature, identify whether an existing function, task, schema, map tool or audio mechanism already supports it. Extend in place if possible.
- Maintain a compact implementation handoff citing source paths, contracts, decisions, test commands, known limitations, merged commits and remaining work. Avoid repeating audits every Codex session.
- Use the existing Level CLI and targeted headless tests to create/validate maps, mission compatibility, candidate positions, seeds, objective lifecycles, radio references and campaign saves. Prefer small data files and existing models/props to new code or assets.
- Reuse existing Studio procedural terrain, packs and effects; expand map boundaries only where they create meaningful travel, exploration or combat conditions. Do not rebuild existing town assets or load every region simultaneously.
- Follow documented build/release procedures and keep Commander/Studio compatibility. Focus tests per change, then run appropriate regression/build and two-client checks before merge. Use measured active actor, render, transfer and heap budgets; do not sacrifice performance through uncontrolled spawns.
- No paid runtime services, online AI story generation, global full-fidelity simulation, new animation framework, complex civilian simulation, RPG trees, bespoke NPCs or separate solo/co-op implementation in the initial scope.

## 11. Release quality gates

- A solo Captain with AI and two cooperating commanders can each complete the same mission/campaign.
- Every mission begins with a reusable radio voice-over briefing. Contextually actionable ongoing events can be heard via radio without optional quest acceptance.
- The notebook gathers real intelligence throughout play, persists it and never reveals undiscovered information.
- Cinder Lane recovery/extraction succeeds with or without participation in the independent battle; objective and event outcomes cannot improperly terminate one another.
- Multiple seeds produce meaningfully different approach encounters, battle circumstances, intel locations and outcomes; none invalidates the required route or objectives. Repeating a seed reproduces authored starting choices, not necessarily emergent combat outcomes.
- Frequent substantial, diverse engagements feel like living combat rather than repetitive static enemy camps. Travel and quiet moments remain possible. No automatic squad hints or forced exploration.
- Existing missions, standalone battles, saved maps, imports, controls, co-op and performance do not regress.
- A new campaign or compatible mission scenario can be authored from existing data and assets without adding one-off runtime code.

**Success is measured by whether players tell different stories about what happened to them during the same assignment, not by how much scripted content they consumed.**

## 12. Decisions deliberately left open
Final campaign plot, map order, mission duration, exact role/rank of the second commander, number of optional intel entries, exact notebook presentation and key binding, specific voice library, and future support beyond two players should be determined during implementation/playtesting. The roadmap deliberately avoids treating proposed content quantities as commitments or inventing unverified current capabilities.


---

# Part II — Codex implementation prompts

Use these prompts in **eight separate Codex Persistent sessions**, in sequence. Each session gets its own narrowly scoped branch and merges a tested increment when ready. Prompts reference Part I of this file rather than duplicating its design requirements in every session.

## Session operating rules (apply to all eight prompts)

- Repository: `JonReacher/Musings`. Ghost Commander lives in `ridgeline/`; Ghost Studio lives in `ghost-studio/`. Read applicable repository instructions, this outline (especially Part I), and the current implementation handoff before editing.
- Start from current `main`, check recent commits and relevant open work, and create the specified branch. Respect existing working changes, avoid overlapping branches and do not force-push or reset other work.
- Treat Part I as the design contract. Preserve solo and online two-player co-op parity, organic discovery without hand-holding, independent world events, frequent varied engagements, the Captain's notebook, original campaign content, and existing asset reuse.
- Inspect only relevant implementation paths. Extend existing Operations, mission tasks, networking, AI, radio, jeep, map tooling, effects, validation and checkpoints where available. No parallel framework, new asset pack, bespoke cinematic system, runtime paid AI service or unrelated refactor.
- Write and maintain `ridgeline/STORY_MODE_HANDOFF.md` as a **compact cumulative handoff**: current main/branch assumptions, completed milestones and commits, actual source paths and data contracts, tests and reproduction commands, known limitations, remaining work, and any changes to the next prompt's assumptions. Create this file in Session 1. Later sessions update it rather than repeating the original audit. Do not rewrite this design outline merely to record implementation status.
- Every runtime increment needs focused automated verification, a meaningful solo playtest and a genuine two-client/host-guest check for affected shared behavior. Use the repository's existing QA harnesses, Level CLI/headless workflow, and documented Node/build commands. Test legacy behavior where touched. Do not claim network or browser testing that was not actually performed.
- Keep Xbox controller access, keyboard/mouse controls, browser compatibility and established player-issued tactical markers working. Story discovery is not the same as removing useful command UI. Preserve existing standalone mission defaults and old exports.
- Measure active actors, memory, rendering and mission transfer as appropriate to the feature. Grow maps and encounters only within established budgets. Prefer focused tests during iteration; run suitable regression checks and rebuild the shipped Commander/Studio artifacts before integration.
- A milestone is done when its actual acceptance gates pass, its handoff is current, and the working increment is committed and integrated into `main` via the repository's normal PR/merge workflow. Merge when ready rather than collecting one giant feature branch. If access, checks, compatibility or conflicts prevent merging, report precisely what remains and leave a reviewable branch. Never merge an unverified or broken increment.
- Do not implement later sessions speculatively. If a prerequisite is missing, implement the smallest compatible prerequisite needed for the current acceptance gates, or document the blocker. Make sensible small authoring decisions autonomously; ask only about a consequential change to the agreed design.
- End with a short report: what is playable, test results, branch/PR/merge status, relevant limitations, and the next numbered prompt (or a narrowly amended handoff if reality requires it).

## Execution order

| Prompt | Branch | Main playable increment |
| --- | --- | --- |
| 1 | `story-mode/01-foundation` | Reused mission core, seeded intel and notebook in a working test deployment |
| 2 | `story-mode/02-inferno` | Complete Cinder Lane intel-to-extraction story mission |
| 3 | `story-mode/03-radio` | Generic briefings, live event communications, restrained voice-over |
| 4 | `story-mode/04-engagements` | Diverse unpredictable combat encounters |
| 5 | `story-mode/05-sandbox` | Mission type selector and reusable scenarios in Sandbox |
| 6 | `story-mode/06-campaign` | Persistent connected regions, solo and co-op |
| 7 | `story-mode/07-replay-studio` | Seeded world variation and economical campaign authoring |
| 8 | `story-mode/08-first-campaign` | First complete original Story Mode campaign, release-ready |

Run 1 and 2 sequentially before committing to further scope. Then run 3–8 in order by default. Session 3 voice-clip authoring and Session 4 encounter-data work may be separated or run concurrently only if the implementation handoff establishes stable contracts, disjoint paths and a defined integration owner. Do not run two branches that both need to modify the shared runtime independently. The last session is intentionally content-first; it is not an excuse to rebuild the preceding systems.

## Prompt 1 — Foundation, audit, shared mission core and notebook

```text
Work in JonReacher/Musings to implement Ghost Commander Story Mode, Session 1. Read ridgeline/STORY_MODE_OUTLINE.md (Part I and the Part II session operating rules), applicable AGENTS.md files and relevant current documentation. Start from current main and create story-mode/01-foundation. Follow all operating rules, including focused testing, a separate PR/merge when ready, and a compact implementation handoff. Do not start later sessions.

Goal: establish the smallest reusable foundation and a working solo/co-op intelligence recovery deployment with the Captain's notebook.

1. Audit only the current Operations/mission lifecycle, territory event termination, intel search, seeded alternate locations, HUD/map, audio, networking/checkpoints, jeep and map authoring contracts needed for future Story Mode work. Check current main against recent Inferno and Studio developments. Cite actual source paths in a compact STORY_MODE_HANDOFF.md. Reuse what is working; do not build a second mission engine, redo the level format or write a massive research report.
2. Extend existing Operations/tasks as needed to represent a required intelligence collection followed by required extraction. Use host-owned state in co-op and the same underlying logic in solo. Keep existing rescue, intel, territorial and Operations missions functional.
3. Extend existing seeded location resolution to choose from a list of authored compatible intel candidates, if this does not already exist. A selected location is stable through a run, retries, saves/checkpoints and guest join/rejoin where supported. Only selected required material is active. Avoid exposing unselected positions or exact undiscovered locations to the notebook/HUD.
4. Implement a functional Captain's notebook, accessible by keyboard and controller using the existing input system. Store known primary orders, collected authored evidence and applicable received reports with source/time/context. Append on actual acquisition, not proximity or future knowledge. Preserve entries for the lifetime of the run and through applicable existing checkpoint restores. Design the ledger so later regional persistence is possible. Synchronize shared entries and recovery flags in co-op, prevent duplicates and stale/incorrect entries after retry; local scroll/read position stays local.
5. Create a small regression/authoring fixture or playable scenario using an existing map and props demonstrating the full locate -> collect -> notebook -> extract loop. Permit a solo player with existing AI squadmates to achieve every required task. Do not make another human mandatory.
6. Define the minimal extension contract needed for an independent territorial event that does not end the primary mission, and for event-linked radio messages. Implement only foundation changes necessary here; Session 2 will prove concurrent territory gameplay.

Acceptance:
- The same seeded deployment is playable solo and with two human players; both clients agree on the required location, collection, notebook records and extraction.
- The notebook provides useful information without discovery icons, blank secret slots, missing-item counts or nanny assistance.
- Multiple test seeds select valid different candidates while the same seed stays stable; duplicate/retry/rejoin behavior is correct where supported.
- Existing mission types, transfers and relevant controls pass targeted regressions.
- The handoff contains the actual interfaces, constraints and tests necessary for Session 2, not speculative architecture.

Commit and integrate the tested foundation into main when ready. If an acceptance gate cannot be met, leave it clearly flagged; do not disguise missing implementation as a completed milestone.
```

## Prompt 2 — Cinder Lane Inferno: playable original Story mission

```text
Implement Ghost Commander Story Mode Session 2 in JonReacher/Musings. Read ridgeline/STORY_MODE_OUTLINE.md (Part I, Part II operating rules and this prompt), STORY_MODE_HANDOFF.md and applicable repo instructions. Confirm Session 1 is integrated. Branch from current main as story-mode/02-inferno. Reuse current gameplay systems. Test solo and real two-client behavior, update the handoff and merge a verified playable increment when ready.

Build the complete Cinder Lane Inferno vertical slice. This is our first real design playtest: we need to feel like an independently operating Captain undertaking intelligence recovery while a larger war happens around us.

- Preserve the existing Inferno city, effects, territorial battle and standalone deployment. Create an alternate story mission/configuration using the existing compatible authoring/Operations architecture. Expand the map perimeter with existing Studio terrain, road and scenery tools ONLY as needed for a meaningful jeep approach to the town, and a journey onward through enemy territory to extraction. Use validated terrain and navigation, avoid blank oversized terrain or costly duplicated scenery.
- Start outside the city with the Captain's squad and existing jeep support. Support solo and co-op (use the current compatible vehicle arrangement). Start the mission with concise generic radio voice-over stating the objective, plus enough authored local context to make the search and eventual extraction reasonable. Implement the smallest reusable audio hook if necessary; do not invent a full radio framework here.
- Primary assignment: recover designated intelligence within Cinder Lane and continue into enemy territory to extract. Author 4–5 distinct, validated indoor/outdoor candidate locations within the city using existing map assets. The host seed chooses exactly one for required material at deployment. Optional clues/evidence can enter the notebook as discovered. No exact undiscovered target marker, mandatory search order, or scripted helper character.
- Keep the existing territorial battle independent and ongoing. Use its existing two-to-one eligible infantry advantage and 120-second uninterrupted hold, finite reserves and configurable rules (150 additional soldiers per faction as the intended default where appropriate). A victory, defeat or draw resolves the world event only; it must never finish or fail the primary intel assignment on its own.
- Issue an appropriate contextual radio request for assistance when the town battle is active and assistance is relevant. No quest acceptance dialogue, side-objective arrow or forced participation. Let the player help, ignore, arrive late or leave. Retain reasonable balance so the squad can affect the outcome without artificially rigging it. The Captain can still acquire the intel and extract if friendly forces lose.
- Confirm actual collection in the notebook; continue to extraction beyond the town. Do not end on collection or territorial victory. Use existing co-op extraction behavior and test both leaders' legitimate independent actions.
- Use existing original/authorized voice-over assets first. Where new recordings are needed, use a minimal original prerecorded set via available authorized tools, compressed for the browser. If recording tools are unavailable, document the blocker explicitly rather than claiming subtitles or silent placeholders satisfy the voice-over requirement.

Acceptance:
1. A complete solo run and a complete two-player run from insertion through extraction.
2. One run that participates in the battle and one that entirely ignores it; recovery/extraction remains valid regardless of battle result.
3. Four or five valid candidate locations verified across seeds; required intel and notebook agree on host and guest.
4. Existing standalone Inferno and original Cinder Lane remain playable. No regressions to their objectives, map imports or controls.
5. The approach, town crossing and extraction feel like three distinct parts of a journey. Report actual map and performance budget measurements, what works, and what needs tuning. Do not expand the full campaign until this experience is proven.

Make the new deployment accessible from a clear Story Mode entry or prototype option, without replacing the current Sandbox experience. Commit, verify and merge when ready.
```

## Prompt 3 — Radio storytelling and restrained discovery

```text
Implement Ghost Commander Story Mode Session 3 in JonReacher/Musings. Read ridgeline/STORY_MODE_OUTLINE.md Part I and Part II operating rules, STORY_MODE_HANDOFF.md and applicable instructions. Confirm the Inferno prototype is integrated. Branch from current main as story-mode/03-radio. Reuse existing squad radio/audio and the prototype's briefing hooks. Update the handoff and merge the tested playable feature when ready.

Goal: make radio voice-over the reusable narrative interface for every mission, without creating disguised quest markers or NPC interactions.

- Create reusable mission-start briefings keyed to compatible mission type. Every normal mission begins with an appropriate generic recorded radio message stating the assigned objective; existing mission variants may add concise authored local context. Free roam receives an appropriate generic no-assignment message if selected. Do not replace existing special training or range instructions in unrelated modes.
- Bind actionable ongoing world events to voice-over requests/situation reports when contextually relevant. Add event-start, developing, outcome and collection/extraction message support as appropriate. Include routine communications that are not offers of an objective. Never guarantee every possible encounter will be heard, and never broadcast false state or undiscovered exact positions.
- Maintain an economical reusable library of original or authorized prerecorded voices/clips, subtitles and metadata. Start with the recordings necessary for the actual supported mission types and prototype, not hundreds of unused files. Use current audio settings, radio effect processing, accessibility/subtitle controls and a lightweight optional transcript in the notebook if compatible. No runtime paid AI, network voice synthesis, lip sync, dialogue trees or cinematics.
- Prevent repeated or simultaneous broadcasts from becoming distracting. Use priorities, deduplication, sensible cooldowns and logical event IDs. Urgent calls are important, but silence is also meaningful. Host controls common transmission events; both co-op clients agree on the sequence and context they are eligible to receive, with no duplicates on retries/snapshot replay/rejoin. Do not serialize voice bytes in mission snapshots.
- Support rare expressly authored incidental squad observations such as "Captain, there's something over here." No automated discovery scanner, inactivity hints, repeated reminders, exact object indication, hidden objective detection or highlighting. Most encounters have no observation callout. Use existing squad voices/positions, not new dedicated characters.
- Wire Inferno and a second existing compatible scenario to the actual reusable briefing and event system. Verify that optional requests can resolve without player involvement.

Acceptance: audible working voice-over for the affected missions, no artificial discovery guidance, correct context and event-state delivery, no repetition/overlap faults during representative sessions, co-op event consistency and usable accessible controls. Test notebook behavior, existing radio settings and legacy missions. If a recording capability is unavailable, do not falsely describe a silent fixture as complete. Report the smallest concrete asset gap and leave reviewable work. Commit, test and merge when ready.
```

## Prompt 4 — Encounter diversity and unpredictable hostility

```text
Implement Ghost Commander Story Mode Session 4 in JonReacher/Musings. Read the Story Mode outline Part I, Part II operating rules, current handoff and repo instructions. Branch from current main as story-mode/04-engagements. Confirm the shared mission/event and radio contracts exist. Reuse existing AI, patrol, force control, effects, vehicle, mission and Studio infrastructure. Deliver a working encounter library, not new graphics or a complicated AI rewrite.

The player should never reliably know what is coming; encounters must be frequent, heavy and diverse without turning into endless identical groups of stationary opponents or predictable timed spawns.

- Identify distinct reusable fictional engagement families that current implementations can support. Begin with the highest-value subset that yields different gameplay: sudden contact/ambush, sniper contact, checkpoint, moving patrol/meeting engagement, territorial battle, offensive or reinforcement battle, pursuit/withdrawal, convoy/vehicle encounter, extraction pressure, and quiet/aftermath. Reuse and compose existing behaviors rather than coding a bespoke mission for every label. Add missing families in small verified increments until the planned diverse assortment is functional or a documented engine limitation makes one genuinely impractical.
- Implement a lightweight host-authoritative engagement selector over authored encounter configurations and compatible regions/zones. Separate event activation, player discovery, optional participation and outcome. Events may resolve without discovery and cannot prematurely terminate the primary assignment. Where useful, activate independent AI forces before the Captain reaches the area; respect current actor/vehicle/reinforcement caps, navigation and transfer budgets.
- Vary event availability, timing, composition, intensity and outcomes through authored constraints and a stable shared seed. Some journeys contain quiet stretches or only atmospheric evidence. Avoid spawning actors visibly, forcing contact after inactivity, omniscient threat tracking or rigging combat balance. A familiar location must not guarantee the same situation.
- Link actionable independent opportunities to the radio voice-over hooks; do not announce every hazard or discovery. Provide no floating event markers or guaranteed squad hints. Preserve normal player-issued tactical orders.
- Author encounter examples in Inferno's expanded approach and one other existing or expanded region, using existing assets and Studio/headless tools. Give each template a small data definition, supported conditions and a finite lifecycle. Avoid creating a large collection of untested content.
- Verify the same behavior in solo and co-op. The host owns event status, spawn decisions and results; guest behavior remains consistent within existing network limits.

Acceptance:
- Playtest several seed variants and observe substantially different situations, including frequent major engagements, smaller contacts and a legitimately quiet approach. Include at least one continuous movement-based engagement, one independent multi-force battle and one optional ignored encounter. Not just changed enemy positions.
- Primary mission, notebook and extraction remain valid regardless of optional event outcomes. No visible spawn artifacts or obvious repetition during representative play.
- Demonstrate that the encounter system respects active-force, rendering and transfer ceilings; test concurrency and co-op snapshots. If an encounter family needs new engine infrastructure, document that gap and defer it unless it is essential to the current quality gate.

Update the handoff with reusable template types, authoring examples, measurements and outstanding limitations. Commit and merge the verified library increment.
```

## Prompt 5 — Sandbox mission type selector and compatibility

```text
Implement Ghost Commander Story Mode Session 5 in JonReacher/Musings. Read the outline (Part I and Part II rules), current handoff and applicable repo instructions. Branch as story-mode/05-sandbox from current main. Build on existing Operations/scenario selection and the newly shared mission/radio/encounter systems instead of adding a parallel mission engine.

Goal: every playable Sandbox level presents a mission-type selector and uses compatible authored configurations, making our existing map library substantially more replayable even before the campaign is finished.

- Expose the primary mission type for every playable Sandbox map in solo briefing and co-op host configuration. Retain the authored/default mission and existing scenario choices. Offer meaningful supported choices and clearly distinguish incompatibility; never silently generate an impossible scenario. Host-selected mission configuration and seed must transfer and resolve identically on both clients.
- Map existing Operations/tasks to shared mission types such as intelligence collection, reconnaissance, personnel/hostage recovery, defense, territorial control, escort, survival, sensitive-material recovery, search-and-destroy gameplay and free roam as applicable. Prioritize fully implemented supported types and combine existing primitives; do not ship a selector full of inert placeholders.
- Reuse existing tagged or alternate locations, starting zones, extraction, squad configuration, seeds, environment controls and independent event options. Add minimal compatibility validation/authoring metadata as needed. Supply sensible preset configurations on existing maps to demonstrate several types with little new content.
- Ensure each selectable normal mission type has its generic mission-start radio voice-over, optional context and appropriate notebook behavior; preserve existing practice/range exceptions and normal standalone battle behavior. Independent events and optional objectives must never accidentally decide the required mission.
- Keep the menu compact, usable with Xbox controller and keyboard/mouse, and consistent with Ghost Commander's existing interface. Do not create a separate Sandbox app or automatically change the user's existing saved maps.

Acceptance: selectable working mission types across the map library, validated compatible options, clean fallback to existing defaults for legacy maps, current seed/mission agreement between real clients, and actual solo/co-op completion of representative mission types. Verify existing custom imports, scenario selection, standalone Inferno and notebook/radio. Document which incompatible types require additional authoring or engine support, rather than advertising them as playable. Update the handoff and merge verified changes.
```

## Prompt 6 — Connected campaign and persistent consequences

```text
Implement Ghost Commander Story Mode Session 6 in JonReacher/Musings. Read ridgeline/STORY_MODE_OUTLINE.md Part I and Part II operating rules, STORY_MODE_HANDOFF.md and applicable repo instructions. Branch from current main as story-mode/06-campaign. Reuse all existing mission/Operations, map loading, checkpoints, host networking, notebook and encounter systems.

Goal: the Captain travels through a coherent multi-region journey with a persistent squad, intelligence record and consequences, in solo or cooperative play, without creating a giant seamless world.

- Define a minimal versioned campaign manifest using existing mission/region references, primary orders, logical entrances/exits, permitted transitions and campaign state requirements. Avoid a general world editor or separate mission runtime.
- Connect at least three existing or minimally expanded regions into a playable test journey; use First Light and the Inferno prototype where appropriate. Region transitions occur through an authored in-world exit/extraction condition, not routine return to a mission-selection screen. A brief loading transition is acceptable. Only one region's detailed world is active; unload inactive scene/runtime state and avoid accumulating WebGL/AI resources.
- Persist actual surviving squad identities, relevant health, equipment/ammunition, recovered intelligence and notebook entries, completed required objectives, event outcomes, elapsed campaign time, current region and authoritative seed. Preserve data across transition, quit/reload and supported retries. Start with reliable boundary saves and existing checkpoint compatibility; do not invent a comprehensive mid-combat save system unless existing architecture makes it economical. Clearly document what is saved and when.
- Make player choices and prior outcomes available to later region configuration without writing a huge branching plot. An ignored or lost optional event can change later communications/conditions, but must not arbitrarily block the assignment. Do not simulate inactive regions at full fidelity.
- Support genuine solo/co-op parity. In co-op, maintain a single authoritative campaign and one shared notebook; synchronize mission choices, legitimate extraction, coordinated loading and continuation and avoid stranding a human player during transitions. Respect existing squad arrangement and disconnect/rejoin semantics. Do not promise unsupported seamless drop-in or extra player counts.
- Add minimal New Campaign/Continue functionality using the game's normal menus and controller navigation. Preserve current Sandbox, quick/standalone missions and saved custom maps.

Acceptance: complete a connected three-region journey solo and with two clients, carry real casualties/equipment/notebook/event outcomes forward, resume a campaign from a supported save without duplication or state loss, handle legitimate co-op transition/reconnection and verify prior optional outcomes persist. Measure active-region unload/reload and memory before/after multiple transitions. Include relevant tests and a short playable demonstration report. Update the handoff and merge when verified.
```

## Prompt 7 — Meaningful replayability and Ghost Studio campaign authoring

```text
Implement Ghost Commander Story Mode Session 7 in JonReacher/Musings. Read Story Mode outline Part I, Part II operating rules, STORY_MODE_HANDOFF.md, ghost-studio/AGENTS.md and the current Studio/Level CLI documentation. Branch as story-mode/07-replay-studio from current main. Extend existing Operations and headless/validation tools first; add only the smallest useful UI for data authoring. Reuse all existing map and asset tooling.

Goal: make future campaigns cheap to create, while making repeated journeys through familiar geography meaningfully different.

- Define coherent, seeded regional configurations and event pools using existing mission candidates, environmental conditions, independent force budgets, event lifetimes and authored compatibility rules. For example, a town may begin contested, occupied, staging an offensive, temporarily secure or abandoned when supported by its map. Do not blindly randomize contradictory conditions or allow any seed to invalidate primary intel access/extraction.
- Use persistent campaign time and prior outcomes to allow lightweight inactive-region changes and conditional future events. Select configurations once where appropriate; reloading or returning must not silently re-roll recovered intel or undo earlier outcomes. Distinguish deterministic starting choices from emergent AI/combat results.
- Extend Ghost Studio's existing Operations and map authoring tools to manage compatible location roles, intel candidate sets and evidence records, event pools and conditions, radio reference metadata, region connections and campaign variants. Add a compact campaign workspace only as needed. Prioritize machine-readable versioned data and repeatable Level CLI/headless operations over a sophisticated bespoke visual editor.
- Keep the same core definitions usable in Sandbox and Story Mode. Validate map references, navigability, intel candidate validity, compatible objectives, radio references, region graph/exit reachability, co-op support and budgets. Report actionable authoring errors. Keep existing Studio imports/exports and standalone Commander compatible; avoid leaking editor annotations to player discovery UI.
- Demonstrate rapid creation/configuration of at least one additional scenario and a three-region campaign variant from existing maps and props without new runtime code. Author enough real variants in the test journey to demonstrate varied engagement type, timing, circumstances and optional content instead of only changes in spawn position.

Acceptance:
- Run automated multi-seed validation for required objective/route compatibility and deterministic shared selection; play representative differing seeds alone and cooperatively.
- Prove a player may miss events entirely, encounter different battles/conditions on a replay, and retain coherent consequences; no fabricated variation counts or guaranteed discovery.
- A documented Studio or headless workflow creates another compatible campaign without runtime edits. Preserve old map files and the known working campaign.
- Keep UI and runtime scope bounded. If this combined milestone grows too large, first land the replayability/validation portion as a tested increment, then finish authoring tools on a separate narrowly scoped follow-up branch before declaring Session 7 complete.

Update the handoff with the exact authoring commands/schema and example files so the final session can focus on content rather than engineering. Commit and merge when verified.
```

## Prompt 8 — Complete first original campaign and release verification

```text
Implement Ghost Commander Story Mode Session 8 in JonReacher/Musings. Read Story Mode outline Part I and Part II operating rules, current STORY_MODE_HANDOFF.md, Ghost Studio instructions and authored examples. Branch as story-mode/08-first-campaign from current main after prior prerequisites are verified. This is primarily a campaign design, level authoring, balancing and release-quality session, not a new engine development project.

Goal: ship the first complete original, replayable military odyssey starring the Captain, using primarily our existing Ghost Studio maps, scenery, terrain, vehicles, soldiers, effects and reusable mission/engagement framework.

- Review the actual map library and playtest the Inferno and connected campaign prototypes. Select a coherent collection of existing regions, greatly expand First Light where it enhances the introduction, retain the tested Inferno intelligence-recovery-through-battle experience, and edit/add maps economically for the rest of the journey. Additional terrain must provide meaningful travel, tension, landmarks, alternate exploration and encounters rather than simply increasing area. Prefer existing assets and region packs.
- Author an original overarching assignment that gives the intelligence/recovery Captain a destination and compelling purpose. Deliver concise orders, context and meaningful developments through recorded radio voice-over and discovered evidence in the notebook. Capture the unpredictable journey, escalating uncertainty, quiet moments and heavy engagements of the agreed inspirations without reproducing their characters, plot, dialogue, assets or levels.
- Make the campaign varied: unconventional sensitive assignments, dynamic checkpoints, sudden contacts, sniper contacts, moving formations, independent major battles, pursuit/withdrawal, extraction pressure and less eventful journeys where appropriate. Adapt to authored regional circumstances. The Captain is not required to win every battle; a great combat squad should make a difference without being the center of the world. Preserve organic exploration and missable optional content. No new quest-giving characters, HUD side arrows, helper scanning, forced interactions or completion counters.
- Ensure every required mission begins with the reusable radio brief, has clear but non-spoiling in-world information and meaningful collection/extraction requirements as appropriate. Intel accumulates naturally in the persistent notebook; prior optional evidence/outcomes may enrich later context without preventing players from finishing a reasonable run.
- Author meaningful seeded variants and stable alternate objective locations. Tune for frequent substantial varied encounters and real quiet moments. Balance for solo + AI and the existing two-player cooperative arrangement, without designing mandatory two-human tasks or separate content.
- Provide a real Story Mode menu and reliable New/Continue/end-of-campaign flow, using earlier features rather than replacing them. Keep Sandbox/standalone maps and existing controls accessible.
- Test the entire campaign from fresh insertion to conclusion in solo and online co-op. Verify representative alternate seeds, optional events skipped and engaged, notebook persistence and absence of spoilers, saves/resumes, transitions, extraction, controller navigation and legacy gameplay. Run current documented release regression/build checks for affected Commander/Studio artifacts, and measure performance/heap/transfer on large representative maps. Fix material blockers; do not scope-creep into new asset packs or unrelated improvements.

Acceptance: a full original campaign with a beginning, journey and conclusion is accessible and playable alone or cooperatively. Two representative runs produce materially different experiences, not merely different spawn locations. The same Sandbox and Studio tools remain usable for further campaigns, and the game remains within practical browser budgets. Prioritize satisfying playable quality over arbitrary map count or playtime.

Update the handoff and a concise player-facing Story Mode guide with actual controls, save behavior and known limitations; do not list spoilers or hidden intel locations. Commit, verify and integrate the completed campaign into main using the normal release workflow. Report the exact playable entry point, branch/PR/merge status, tests, known limitations and any remaining non-blocking improvements.
```

## Practical stop points

- After Prompt 2: play Inferno alone and with a partner before approving more investment. If the journey, search or independent battle is not enjoyable, tune this slice before proceeding.
- After Prompt 5: Sandbox already benefits from the expanded mission and engagement framework even if campaign production pauses.
- After Prompt 6: test persistence and co-op transitions before expanding content.
- After Prompt 7: subsequent campaign production should primarily use existing Studio/headless data authoring rather than further runtime expansion.

The eight prompts are an implementation sequence, not an obligation to spend equal time or tokens on every step. Session scope can be reduced by verified existing functionality, and any genuinely blocking prerequisite should be made explicit rather than silently skipped.
