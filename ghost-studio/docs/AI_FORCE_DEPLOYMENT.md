# AI & Forces — Ghost Studio / Ghost Commander design guide

**Status:** Approved design direction; implementation and release acceptance criteria, not a claim that the features below already exist.  
**Updated:** January 1, 2027  
**Scope:** Ghost Studio graphical editor, headless Level CLI and Ghost Commander runtime (solo and co-op).

## 1. Player experience and non-negotiable principles

The aim is a believable, unpredictable **in-game** opposing force, not NPCs generated around the player. Players should observe only part of a settlement's defenders, discover how much resistance it contains through play, and see reinforcements arrive physically. Quiet, undetected play should naturally reduce opposition without a separate stealth scoring bonus. Loud engagements should change the local encounter. Large-scale battles should feel sustained by actual finite forces.

- **Never visibly materialize replacement enemies during gameplay.** Initial authored actors at mission start are different from later arrivals.
- All new arrivals must be finite, persistent, attributable to a specific group, and able to walk from their valid entry location to their assigned in-game destination.
- Separate **mission objectives/victory conditions**, **force deployment policies**, **AI perception/navigation/combat** and **Battlefield Director pacing**. An Inferno environment, rescue objective, Story operation or territorial victory rule must not implicitly determine how NPCs appear.
- Reactive Garrison and Territorial Warfare are **composable policies, not mutually exclusive map-wide modes**. Both must work concurrently on the same map from the initial implementation. Multiple independent instances of each may coexist; authored static patrols and sentries are also supported.
- A finite pool must never refill just because a player leaves an area, a phase changes, AI loses contact or a unit dies. Retain the intended existing restart behavior.
- All authoring capabilities must be available in Ghost Studio's graphical UI **and** the supported headless Level CLI, with equivalent validation, defaults, serialization and runtime behavior.
- Use existing game assets, AI, collision, perception, navigation, rendering and networking. Keep scope to the new systems and their authoring workflow.

## 2. Verified baseline; do not confuse it with the target

The original discussion of distant physical reinforcements led to [Project Inferno PR #120](https://github.com/JonReacher/Musings/pull/120), merged December 29, 2026. See the subsequent [Project Inferno Part 4 notes](../../ridgeline/PROJECT_INFERNO_PART4.md), including the later city configuration, Studio controls, performance and QA work.

The main branch inspected when this guide was written already has:

- [Territorial config](../../ridgeline/src/inferno/config.js), [entry scheduling and routes](../../ridgeline/src/inferno/entry.js), and [front AI](../../ridgeline/src/inferno/front.js). Entry scheduling and legacy reinforcement guards are still conditional on territorial state. The older non-territorial director and front paths can create reinforcements through their own logic.
- Later spawn screening in `entry.js`: for long-approach territorial maps, the code checks both commanders' visibility using multiple rays and rejects positions within 24 m, with additional clearance for transported players. The smaller-map path uses the older 8 m proximity check. The long-approach flag depends on the control radius; the Part 4 notes describe the threshold as greater than 48 m. This is a useful implementation to reuse, but **not a universal no-visible-spawn policy**.
- [Cinder Lane: Inferno](../../ridgeline/missions/cinder-inferno.json) is currently territorial, with a 98 m control circle and three gates per faction at Z = ±156 m. The inspected JSON starts 40 per faction, active cap 44, friendly/enemy reserves 270/255, six per 18-second wave, 18 support replacements each, and a 2:1 ratio held for 120 seconds. These are current file values, not new universal defaults. There are no explicit approach waypoints in that file.
- Graphical [Battlefield controls](../src/battle-controls.js) and shared territory draft defaults; [Level CLI](../level.mjs) already exposes `catalog battlefield territory`, schema sections, recipe construction, editing, validation, controlled walks, export and browser QA. See [production](production.md), [validation](validation.md), [browser QA](browser.md), and [architecture](ARCHITECTURE.md).
- Existing raw sparse territorial mission defaults (40 starting, 50 cap, 150 reserves, 45-second interval, 10 per wave) differ from new Studio/recipe defaults drawn from the shipped city. Preserve stored, explicit settings and historical recipe defaults when loading existing files.
- Current headless recipe code permits classic battlefields and Story operations, while older reference prose describes version-4 classic-only restrictions. Inspect effective deployment/operation code and test each supported combination rather than relying on stale prose.

The historic merge and this source/config inspection do not demonstrate the behavior of every live mission or prove combat balance. Audit the latest branch before implementing. Do not undo later improvements to AI, spawn screening, reports or co-op compatibility.

## 3. Composition and ownership model

Use a map-level collection of explicitly identified force groups/policies, rather than a single exclusive selector. The names and keys below are conceptual; choose the precise versioned contract after inspecting both clients and the recipe schema.

| Policy | Ownership and activation | Entry source |
| --- | --- | --- |
| Static/authored | Existing assigned actors, no new population unless another policy explicitly owns that pool | Initial authored position |
| Reactive Garrison | One or more bounded settlements/sectors, each with visible actors and its own local, finite reserve | Assigned concealed, navigable interiors or equivalent authored shelter |
| Territorial Warfare | One or more friendly/enemy field formations, each with independent finite budgets and timed schedules | Authored distant staging areas and approach routes |

Each group has a stable ID, faction, policy, assigned actors/slots and reserve ledger, geographic extent or staging references, optional Director participation, and applicable deployment limits. Keep mission objectives and control circles separate from these records. A shared deployment service validates and activates queued arrivals. Different policy controllers may request deployment, but no caller can bypass the service or debit another group's ledger. Derive aggregate map/faction counts only when needed; retain group ownership for persistence and diagnostics. A garrison defender can contribute to an existing territorial objective according to its ordinary faction and eligibility rules, without becoming a member of the territorial reinforcement pool.

Authoring must allow a single map to contain a settlement with reactive garrisons, another settlement with different garrison settings, static guards elsewhere, and a concurrent territorial field battle. A combat event may legitimately affect overlapping groups, but no unlimited cross-group activation chain or duplicate actor ownership is allowed. A garrison does not spend territorial reserves; territorial formations do not silently consume garrison reserves. Use one shared active actor budget plus explicit per-group limits and a fair queue if concurrent arrivals compete for capacity. Deferred requests must not consume reserves prematurely.

### Relationship to the squad AI direction

This initiative complements the existing squad AI work; it does not replace, supersede or contradict it. Before changing runtime behavior, read the current squad AI design/handoff and inspect the latest implementation, including any open or recently merged squad AI work. Reconcile integration points with that direction instead of introducing a parallel combat controller.

- Force deployment decides **when, where and how many** actors or groups activate, and owns finite population accounting, local activation requests and entry validation.
- Existing squad AI determines **how active squads behave**: organization, coordination, movement, combat and tactical decisions. Individual AI continues to own its existing perception, combat and navigation responsibilities.
- Assign activated reserves to existing squad/section organization or form new squads using the existing abstractions, as appropriate to authored roles; preserve dedicated sentry and patrol assignments. Newly activated territorial units likewise enter the established squad AI lifecycle. Do not replace squad behavior with an unconditional rush-to-player routine.
- When a group activates, entry routing and localized alert stimuli should become inputs to existing AI, not permanently override squad orders or grant omniscient target knowledge. The deployment layer must never interfere with player-issued squad commands or change the existing squad AI design's responsibilities.
- Preserve and extend squad AI regression tests. Test controlled and AI-led squads, including squad composition/ownership after deployment, ordinary tactical behavior on arrival, mixed deployment-policy maps and solo/co-op authority.

If the current squad AI implementation is evolving on another branch, coordinate at explicit integration interfaces and document any discovered conflict before changing that design.

## 4. Reactive Garrison

### Encounter design

A village, camp, checkpoint, farmstead or urban district initially presents a few visible patrols and stationary sentries. The rest of the finite local force is represented by inactive reserve data associated with suitable buildings or sheltered interior spaces. Loud in-game combat within the local response area mobilizes eligible reserve actors. They appear only at concealed validated locations, physically emerge through normal navigable exits and move into the engagement. Multiple buildings are used where their number, size and accessibility warrant it; never concentrate a whole large settlement's reserves behind one door by default.

A quiet elimination that is not observed and raises no valid alert must not activate hidden reserves. A suppressed shot is not inherently undetectable: the existing simulated perception and sound events, any witnessed engagement and other legitimate local alert stimuli determine the reaction. Enemies must not learn a player's exact position without valid game perception. Do not reveal the concealed reserve count through normal player HUD or notifications.

### Local response and state

Default response radius: **150 metres from the originating simulated combat event**, editable per garrison. Use actual map metres, not screen distance or distance from the settlement centroid as a substitute. Evaluate spatial eligibility and local group membership. Nearby guards may respond; guards stationed or patrolling at the far end of the response area or beyond it should retain assignments as appropriate, become alert and engage when the player subsequently approaches or is legitimately detected. Do not make every sentry swarm one spot.

Use the existing AI perception and combat event pathways where possible, with local state such as:

- **Unaware:** Normal patrol and sentry behavior.
- **Suspicious:** Investigates a local disturbance; reserves do not automatically activate.
- **Alerted:** Guards prepare and observe; an actual alarm/engagement can request deployment.
- **Engaged:** Eligible reserves progressively activate and join the encounter.
- **Searching:** Deployed NPCs use ordinary game search behavior when contact is lost.
- **Depleted:** Reserve ledger is empty; existing guards still perceive, fight and search.

Treat depletion as independent of awareness where that is cleaner. Bound response propagation; repeated events must not recursively activate an entire map or create infinite waves. Per-sector state and reserve eligibility can differ across a large settlement. The Director is optional; the system must work without it.

### Suggested authoring defaults

These are adjustable **gameplay presets**, not fixed requirements or claims about real-world force sizes. Exact visible sentries, patrols and concealed reserves may be designed manually. For reproducible generated variation, use explicit seeds and preserve original values in the recipe history.

| Settlement preset | Initially visible | Concealed reserves | Total |
| --- | ---: | ---: | ---: |
| Small checkpoint | 2–3 | 2–4 | 4–7 |
| Small camp | 3–5 | 5–10 | 8–15 |
| Farmstead | 2–4 | 4–8 | 6–12 |
| Village | 4–8 | 12–24 | 16–32 |
| Large military camp | 8–12 | 20–40 | 28–52 |
| Urban district | 8–15 | 25–50 | 33–65 |

Assign individual eligible buildings/shelters and optional explicit allocations. Automatic allocation should honor actual usable game interiors, occupancy, exits and settlement scale. Show the designer any shortfall instead of silently inventing capacity. Reuse current walk-in building and door geometry; do not assume decorative or damaged buildings have accessible interiors. Allow designers to adjust pacing and per-group concurrent active caps. Deploy progressively and asynchronously, spatially separated where appropriate, rather than spawning the whole reserve at once. Support delayed deployment if all valid candidates are blocked, occupied, or observable by either commander. Never fall back to a visible spawn.

## 5. Territorial Warfare

Refactor the existing finite forces/approach-route infrastructure rather than replacing functioning combat behavior. A territorial force deployment group may fight during a rescue, intel, Story or other compatible objective; **Territorial Supremacy** remains independently selectable as an objective with its existing ratio, hold duration, minimum, timeout/resolution and eligibility rules.

Provide each friendly or enemy formation independent starting strength, active cap, finite reserve, interval, wave size, initial assembly locations, staging areas/entry gates, route waypoints and existing support vehicle/replacement budgets. Preserve existing tuned settings on load and migration; avoid altering force balance through new defaults.

Reinforcements in this policy originate well outside the designated contested/active fighting area, not from the building garrison mechanism. They must navigate physically from their staging area, optionally through authored waypoints to tactical destinations. The authored staging and deployment bounds must exist independently of a territorial victory circle. Use context-appropriate editable player clearance and geometric visibility screening for **all** maps using the policy, not just large control circles. A unit whose destination becomes blocked must replan from its actual position, never teleport. If every eligible entrance is unavailable, wait for a later opportunity.

Keep the replacement ledger and timing authoritative. Do not let Director rallies, incident relief/counterattack, carriers, vehicle events, operation arrivals, ordinary recycling or other legacy paths create unauthorized units. Preserve existing direct support budgets and other intended gameplay. Retain the existing territorial HUD/report for territorial objectives; don't automatically show it on unrelated mission types.

## 6. Shared deployment, Director and runtime

Implement policy-specific request generation around one reusable deployment, finite accounting and validation contract. Keep the already robust entry-path caching and clearance logic where appropriate. Search candidate locations in the appropriate authored area; validate allowed policy/location, navigable terrain/interior, escape or approach route, actor clearance, player proximity and visibility from **all** connected living players. Visibility should conservatively prevent on-screen materialization, even during camera turns; do not rely on camera direction or a single occlusion ray. Choose suitable policy-specific clearance rather than the same arbitrary distance for exterior reinforcement and concealed indoor activation. Recheck geometry and current occupancy at deployment. Delay or choose another eligible entry if no valid candidate exists. Debit a pool exactly once when an actor actually activates. Use existing stable actor slots and ensure no double activation or duplicate network event.

The Battlefield Director may vary timing, pacing, and selection among eligible queued groups to preserve gameplay variety. It may not generate extra actors, reset budgets, override spawn checks, globally alert enemies, reveal player positions, teleport actors, or change mission victory rules. Ordinary garrison triggers and territorial schedules must remain usable with the Director disabled. Use static/event-driven group logic unless Director integration provides a concrete benefit. Distinguish cosmetic combat/effect cues from gameplay events; cosmetic sound alone should not inadvertently trigger garrison waves.

Authoritative host owns local alert states, group/actor membership, reserve budgets, deployment queues, timing, positions, activation and mission outcome. Guest replicas receive only validated necessary state. Cover late join, reconnect, pause/suspension and restart. Use actual game actor state for objectives. Don't count inactive reserve slots. Do not expose reserve bookkeeping in player-facing HUD except where the current objective explicitly calls for that information. Add opt-in developer diagnostics for why an attempted deployment was accepted, deferred or rejected, source group, reserve/cap counts, event origin and route progress.

Performance: inactive reserves are records, not continuously ticked NPCs. Use event-driven spatial queries, bounded spawn checks only on attempts, spatial indexes, shared navigation and stable slots with a global active AI budget. Avoid global per-frame scans, shader/visual quality downgrades and unnecessary allocations. Measure simulation tick/render/packet and wave spikes at representative densities and with both policies concurrently active.

## 7. Ghost Studio graphical authoring — AI & Forces

Add a dedicated **AI & Forces** section (reuse existing Battlefield widgets where practical). The designer must create and manage **multiple** force groups of any supported policy on one map; no map-wide radio selector that prevents mixing. Mission Objective stays separate and does not delete deployment groups when changed. Keep legacy Battlefield Director/support controls independent and discoverable.

- Group list: name, policy, faction, enabled status, visible/start strength, reserve, cap; create, select, duplicate, rename, edit and delete, with confirmation if deleting attached authoring data. Clear summaries/warnings for group ownership, overlaps, unresolved references or budget conflicts.
- Reactive Garrison: create/edit local boundaries/sectors on the map; presets; visible sentries and patrol population and placements; patrol route and defensive post assignments; select actual eligible reserve buildings/shelters; assign counts manually or allocate suggested reserves; response radius, activation, pacing, cap and optional Director participation.
- Territorial Warfare: faction/formations, independent strengths/caps/reserves/waves/timing, initial assembly positions, staging boundaries, multiple entry gates, routes and destinations, distance/visibility constraints, support/replacement budgets. Retain useful existing mirror and preset workflows. Show contextual defaults and make all actual configuration editable.
- Map/3D layer overlays and selection: group boundaries, response-radius previews, patrol and defensive markers, highlighted buildings and exits, allocation counts, staging and approach paths, theater/contested areas, navigation and capacity warnings. Preview using actual map geometry and current group references.
- Move/rotate/duplicate/delete/regenerate a site or building: preserve or explicitly repair stable references. Warn rather than silently dropping the reserve assignment. Make undo/redo, cancel/apply, draft save/reload, named saves, import/export, previews and Playtest operate correctly on the whole configuration.
- Static validation must diagnose invalid geometry, nonexistent building or site references, blocked exits, impossible paths, invalid group/pool ownership, bad budgets, unsupported objective combinations and missing deployment areas. Runtime diagnostics complement static checks because player visibility and moving obstacles are dynamic.

## 8. Headless Ghost Studio — parity is a release gate

The Level CLI is a first-class authoring interface for Codex and automated map generation, not a secondary feature. **Every new graphical authoring capability needs an equivalent headless recipe, edit, validation, preview/inspection or test workflow as appropriate.** Audit existing feature parity across Studio, not only the AI additions, and document/close missing authoring and validation paths; do not silently leave features UI-only. If an interaction is visual-only, supply its semantic command/configuration equivalent rather than trying to automate mouse clicks.

Extend existing shared contracts, not a separate headless schema that can drift:

| Surface | Requirement |
| --- | --- |
| [Level CLI](../level.mjs) / [catalog](../headless/catalog.mjs) | Discoverable live schema, supported policies/presets, valid example configurations, field types/defaults/ranges, building and placement requirements. Extend the existing catalog topics or an equivalent documented new topic. |
| [Recipe resolver](../headless/recipe.mjs) / [production](../headless/produce.mjs) | Reproducible JSON recipes that author mixed policies and multiple groups, named spatial/site references, stable building IDs and assignments, seeded placement/variation, preserved source provenance and defaults. |
| [Editing](../headless/edit.mjs) | Build/update/edit/adopt/patch/undo-equivalent revisions, inspect recipe and group configuration, preserve manual edits and unrelated groups, and protect references during regenerations. |
| [Validation](../headless/validate.mjs) | Same runtime and editor validation rules; machine-readable issue severity, code, location, cause and suggested fix; group/pool and actor budgets, missing references, exit/route failures, visibility/staging advisories and mixed-policy conflicts. Invalid configurations fail rather than silently normalize into a different encounter. |
| Export / runtime import | Shared reader, schema migrations, editable JSON and runtime export preserve all behavior and required IDs; author metadata only stripped intentionally. Verify both Studio and Commander load the same mission. |
| [Controlled walks](../headless/walk.mjs) and [browser QA](../headless/browser.py) | Preserve existing route tests; add a real combat-enabled simulation/QA path (not merely walk with threats disabled) for alert activation, concealment, no visible entry, finite pools and mixed-policy operation. Capture usable maps, fixed camera views and diagnostics with no browser interaction required to author a level. |

Update [production.md](production.md), [validation.md](validation.md), [browser.md](browser.md), [architecture](ARCHITECTURE.md) and [Commander reference](GHOST_COMMANDER_REFERENCE.md) alongside code, including exact commands that actually work. Keep the Level CLI's existing output protection, no silent overwrites, deterministic recipe verification, and dependency/build requirements.

Acceptance: produce a representative mixed-policy level using a headless recipe from an empty draft, validate it, load it in graphical Studio, edit one group without changing the others, export/re-import the result into Commander, and play it. Also author an equivalent map in graphical Studio and inspect/modify it headlessly without loss. Compare normalized semantic configurations and deployment outcomes under fixed seeds; byte-identical reproduction where the normal recipe workflow promises it. Test that existing feature catalogs/recipes, effects, operations, sites, terrain, environment, and runtime validation remain discoverable and usable without a GUI.

## 9. Existing maps and compatibility

The owner intends to remake **all maps eventually**. Invest first in the reusable runtime and efficient graphical/headless authoring tools for new maps. Do not spend substantial time retrofitting every published map as part of this work. Keep existing maps playable and their current objectives, explicit settings and saved layouts intact through the shared reader or narrowly scoped compatibility adapter. Identify known legacy bypasses and classify existing important examples only as needed for regression tests. Preserve the current Cinder Lane: Inferno settings and territorial behavior when migrating its infrastructure, and verify that its existing spawn screening does not regress. New production maps should deliberately author the new groups/policies rather than inherit unintended legacy spawning. Legacy behavior, where retained for compatibility, is explicit and is not the default for newly authored reinforcement groups.

Create new **example** maps/recipes using existing assets: a quiet/loud village encounter, a territorial encounter and a combined map with at least two independent garrisons, a territorial formation on each side, and static sentries. These are repeatable tests and templates for the eventual remakes, not mandatory roster additions. Follow [AGENTS.md](../AGENTS.md): only integrate example missions into the live Commander roster when requested.

## 10. Implementation sequence and acceptance

Use focused branches and PRs; keep each milestone independently testable and merge only working increments. Avoid unrelated story, assets, weapons, rendering or engine changes.

1. **Audit and shared contract:** trace latest AI, operation arrivals, Inferno, visibility, collision/nav, editor, files, networking and all spawn call sites. Identify current headless gaps; define composable group schema and ownership, shared accounting/validation and migration; preserve existing behavior. Write cross-client fixtures.
2. **Reactive Garrison:** implement local alerts, contextual building allocation, finite concealed reserves, normal movement/exit and optional Director participation; implement associated shared schema, GUI controls and equivalent headless authoring/validation in the same increment. Test quiet undetected vs loud detected encounters with a fixed seed.
3. **Territorial Warfare:** decouple force policy from territorial objective, unify all applicable reinforcement callers and apply spawn screening to each configured group, preserve existing tactical AI, support and victory logic. Complete graphical/headless settings and mixed-policy support; test concurrency, independent ledgers and caps.
4. **Authoring/release readiness:** polish AI & Forces workflow, undo/redo, overlays, authoring diagnostics, recipe examples, parity audit/repairs for existing Studio features. Complete mixed-policy, legacy compatibility, co-op and performance tests; update docs, rebuild matching standalone Studio and Commander HTML and QA builds as required by repository instructions.
5. **Verify release:** compare published build when release is requested, validate actual gameplay and report any remaining limitations. Do not claim a controlled walk with disabled threats proves combat. Do not replace production levels wholesale; the owner will remake them using the tools.

Minimum tests (both automated and visible browser playtests, as applicable):

- Quiet undetected elimination leaves local reserves inactive; witnessed or loud engagement causes the appropriate local alert and deployments. Distant sentries retain assignments and engage when later legitimately aware; independent out-of-range groups remain unaffected.
- Multiple eligible interiors, doors and sheltered locations are used. Visible, obstructed, occupied, invalid or inaccessible locations defer deployment. New actors emerge via normal movement; no instantaneous relocation into combat. Reserve accounting and depletion persist after leaving/re-entering.
- Territorial waves enter from distant authored staging areas, not firefight locations; obey all-player visibility/clearance, caps, routes, timing and finite budgets. No alternate director/operation/vehicle/recycling path bypasses the policy. Independent objective/outcome logic continues working.
- Mixed map: loud engagement in one garrison does not duplicate or spend the territorial pool; another garrison retains its independent state; timed field reinforcements continue while garrison defenders activate. Combined cap and stable actor ownership remain correct. Quiet play still works while unrelated fighting occurs elsewhere, subject to actual local in-game alert stimuli.
- Editor save/reload/export/import, undo/redo, preset creation, reference changes and validation work with mixed policies. CLI round trip preserves configurations, deterministic recipes, manual edits and unrelated groups.
- Host and guest observe one authoritative set of actors and deployments, including blocked/visible-to-guest cases. No double reserve consumption, including reconnect or restart. Check network size/capabilities and supported operation combinations.
- Regression: existing Cinder Lane: Inferno and other representative legacy examples retain intended objectives and play; new examples run in Studio/Commander. Compare fixed seeds, normal inputs, before/after simulation and browser frame performance, including simultaneous deployment pressure. Follow existing [performance notes](PERFORMANCE.md).

**Definition of done:** a designer or Codex can author a new map entirely through either Studio interface, choose any supported objectives independently, mix distinct finite force groups, validate and play the same result in Commander solo/co-op, and never see replacement actors materialize in an ongoing engagement. No feature is considered complete if its headless workflow or corresponding shared validation is missing.
