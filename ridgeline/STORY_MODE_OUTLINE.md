# Ghost Commander — Story Mode Design & Development Outline

**Status:** Design direction agreed through discussion, 2026-12-30. Implementation roadmap; not a claim that Story Mode is already implemented.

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
