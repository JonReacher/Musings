# Ghost Commander — Gazprimov: campaign story and branching implementation plan

**Story proposal for creator review · 2027-01-02 · `campaign/gazprimov`.** This is the implementation-ready narrative and progression plan requested for the existing maps, including Alder Green, Canal Village, Cinder Lane: Inferno and Karska Basin XL. It implements the intent of [the established campaign design](GAZPRIMOV_CAMPAIGN.md); it does not replace the approved introduction or establish a separate storyline. See [current playable campaign rules](CAMPAIGN_INTRO.md) and [future terrain concepts](GAZPRIMOV_MAP_OPERATIONS.md).

The operation names, new geographic assignments, outcome links and future story text in this document are proposals for review. No new operations, runtime features, assets or regional effects have been implemented by this documentation change.

## 1. The story: the price of independence

For years, Yaroslav Maksim's Gazprimov expanded from overseas security work into mining, energy, manufacturing, intelligence and international logistics. Its clients traded concessions for security. Where governments had little capacity to resist, Gazprimov gradually became the authority. Its commanders now have independent military and economic power, and the people who initially welcomed its protection are increasingly unable to reclaim control.

The international picture is incomplete. The intelligence officer in the approved introductory cinematic gives the Captain discretion to choose independent assignments. Initial resistance contacts in Mexico and Romania provide several opportunities; we do not yet know how extensive the network is.

The first deployments reveal the actual human and material cost of Gazprimov's power: people detained for opposing the organization, local fighters stripped of the equipment that would allow them to defend their communities, supplies controlled by local concessions, and communications restricted. One region may be on the brink of revolution, while another merely has a compromised industrial concession; not every country is fighting a conventional war. The Captain is neither a lone savior nor a commander of the whole war.

The Captain's role is to help local forces regain practical independence:

- Find out where and how Gazprimov operates, then enable further assignments through credible recovered intelligence.
- Recover detained personnel and help local allies regain manpower and skills.
- Help them obtain the equipment, ammunition, vehicles and industrial capacity required to sustain themselves.
- Assist them in defending settlements, restoring communications and taking responsibility for critical infrastructure.
- Disrupt Gazprimov's military, industrial, intelligence and logistics divisions as opportunities emerge.

The emotional arc is **uncertainty → discovery → local relationships and assistance → resistance able to act → visible reversal of Gazprimov's influence**. These are overlapping developments, not ordered chapters. The player can see a conventional struggle very early, then return to a quieter intelligence assignment. Local forces act even when the Captain chooses another operation. The Captain's story is the journey through these places and how their decisions change the situation, not a hunt for a single missing driver, convoy, bus, mysterious artifact or a forced confrontation with Maksim.

Maksim appears in the established briefing, reports and credible evidence of corporate decisions. His organization's response becomes more visible as the resistance gains strength. There is no requirement to personally kill or capture him to prove the campaign succeeded.

## 2. What is already available and what must be integrated

Verified against the campaign branch at `05e0cccd10acaa08ac2a7d82134414467226019c` and the main branch at `1aeb5f5f6e1ca53ba22c3d0bee8cbc462ba93910`:

| Map / scenario | Verified current state | Campaign treatment |
| --- | --- | --- |
| Siesta Village | Existing campaign assignment, Mexico, three files plus extraction | Keep existing ID and objective; recovered records support the regional intelligence branch |
| Night Register | Existing campaign assignment, Romania; Cinder Lane story variant, recover a register about seized resistance weapons, then extract; independent city battle is optional | Keep assignment and existing story; its seized-weapons report is a strong foundation for a local resistance support arc |
| Cinder Lane | Existing campaign personnel recovery | Keep separate from Night Register and Inferno |
| Cinder Lane: Inferno | Already selectable in the campaign; territorial control, day/night battlefield variant as authored | Keep existing ID and independent army simulation; give victory a narrative purpose and regional consequence |
| First Light | Existing campaign personnel recovery, Bosnia and Herzegovina | Keep the first-report unlock; liberated people establish a contact for regional assistance |
| Ash Crossing | Existing campaign intelligence collection, Bulgaria | Retain the existing two-report route to Bulgaria and current mission verification, while proposing an additional direct regional evidence route via Alder Green |
| Alder Green | On main: `ridgeline/missions/alder-green.json`; 1 km rolling European countryside, village and four side camps, authored Search the green raid with search and extraction | Add as a distinct campaign assignment using the authored village search; optional future personnel/supply missions can reuse the map |
| Canal Village | On main: `ridgeline/missions/canal-village.json`; 512 m tropical canal settlement with three authored operations: Paper Trail, East Bank Blackout and West Bank Sweep | Add Paper Trail first; optionally open its two other scenarios as separate assignments using stable IDs and distinct objectives |
| Karska Basin XL | On main: `ridgeline/missions/karska-basin-xl.json`; 1 km alpine landscape, five villages, eight search goals, checkpoint activities, defence and extraction; two existing Sixth Driver variants | Create a campaign-specific scenario reusing the map and validated objective geometry, with Gazprimov-specific briefing, intelligence and story context; retain standalone variants |

Cinder Lane: Inferno needs no duplicate map entry. Conversely, the three newer map JSONs are not yet present on the campaign branch. Canal Village uses dedicated assets and runtime geometry, Alder Green uses the newer garrison/force system and Karska has authored route, objective and Studio support. Do not copy just three JSONs into an older branch and assume they are playable.

## 3. Story assignments on the strategic map

The following describes the Captain's actual commission. Draft radio lines are short enough for the existing briefing architecture. Keep existing approved recordings, objectives and radio-specific behavior unless a future implementation deliberately updates them to match a new authored variant. Do not have a briefing claim an unimplemented supply, rescue or transport objective.

### Initial operations — four real choices

The campaign opens with the approved officer briefing. Mexico and Romania are known. Available assignments are not numbered; the player chooses whether to investigate, recover personnel, or intervene in a developing battle.

| Assignment | Why now / Captain's orders | Evidence or verified outcome |
| --- | --- | --- |
| **Siesta Village — Mexico** | Local resistance reports Gazprimov activity among regional armed proxies. Recover the three existing files and extract: determine which units and facilities the organization supports. | Existing ledger, manifest and codes establish additional contacts and leads. A confirmed local intelligence lead opens Canal Village. |
| **Night Register — Romania** | A town is contested. Command wants the dispatch register, not a victory in the battle. Its contents document resistance weapons confiscated and transferred to a reserve armory. | Existing recovered register opens regional assistance leads; extraction verifies recovery. The Captain may intervene in the independent battle but has no obligation to do so. |
| **Cinder Lane — Romania** | Skilled resistance personnel are missing. Locate, recover and extract the existing prisoner. | A recovered person can return to the local movement. Keep the actual existing rescue requirement. |
| **Cinder Lane: Inferno — Romania** | Local resistance has mobilized but Gazprimov intends to keep the district under its control. The Captain joins allied forces already fighting, supporting their independent efforts. | A verified territorial victory gives the region a defensible foothold; the district can be referenced as secured, contested or lost according to actual outcome in later authored deployments. |

**Inferno radio draft:** “Captain, the local forces are committed. They need help holding Cinder Lane. You're not leading the entire front, but your squad could make the difference. Coordinate with them and keep us informed.”

Inferno is an optional choice from the start, not a scripted climax everyone must play. Preserve its current hold/territorial win rule and squad participation. Do not replace it with intelligence collection or a generic eliminate-all-enemies mission. A future return to the industrial district can involve local troops, equipment recovery or defence; a win does not imply that every other Gazprimov facility in Romania has fallen.

### First Light — a resistance contact, not a plot prerequisite

The first verified initial intelligence report exposes a regional connection in Bosnia and Herzegovina, as it does in the current build. The resistance has identified someone worth recovering. The Captain can choose the existing First Light personnel-recovery assignment or pursue other available assignments.

**Radio draft:** “Captain, we've established contact with a local resistance cell. One of their people is being held. Get them out. If we can restore contact with their group, they'll be in a position to tell us more.”

A successful extraction establishes a local liaison. Preserve the existing rescue objective; the allied manpower effect should be limited to a concrete verified consequence such as that liaison or a later authored friendly unit, not an unimplemented numerical force bonus.

### Alder Green — Search the Green

**Proposed theater:** Bosnia and Herzegovina, near the resistance contact exposed by First Light.

The local movement in the countryside has been disarmed and broken into small isolated groups. Gazprimov has converted village compounds and satellite camps into a regional security network. It confiscates equipment, records which settlements are supplied, and keeps local people from organizing openly. The initial contact or Night Register's regional intelligence identifies Alder Green as an opportunity to learn what happened to the missing equipment.

**Primary assignment:** Search the existing village objective and extract along the existing road. The area contains four satellite camps; they are independent encounters, not four mandatory enemy-clear objectives. Use the existing Search the green route and garrison behavior. The woods, pond, rolling hills, fields and pasture are part of the journey, with opportunities to remain quiet or become embroiled in a firefight.

**Radio draft:** “Captain, our contacts have traced locally seized equipment to the Alder Green district. There's a record of the seizures somewhere in the village. Recover it and get out. We need to know what remains in Gazprimov's hands before we can get it back to the resistance.”

**New notebook entry upon verified recovery:** “Alder Green district return — Garrison records confirm seized equipment is being held on behalf of regional command. Several transfers point to the Karska Basin distribution and communications sites.”

**Consequence:** The Captain discovers the extent of Gazprimov's confiscation and identifies potential regional recovery assignments. This win is intelligence recovery; do not claim that weapons or ammunition have already been captured. A follow-on Alder Green re-use could be equipment recovery or training assistance if the appropriate objectives and visible friendly state are authored. An independently achieved personnel or territory win can alter its later context without blocking the initial raid.

**Extraction:** Existing ground regroup point. No new aircraft behavior is required for this version.

### Canal Village — Paper Trail and optional alternate operations

**Proposed theater:** Mexico, as a fictional tropical inland concession reached from the original Siesta contacts.

The arms and logistics contracts in Siesta's recovered material point to a lowland canal settlement. Local commerce is now subject to Gazprimov's contractors; supplies needed by communities and the resistance are being diverted. Armed proxy groups and guarded sites are suppressing independent local activity.

The settlement's existing geography is the centerpiece: narrow waterways, bridges, plank decks, dense tropical vegetation, layered lanes, tin and timber structures and jungle clearings. Make the campaign scenario a real intelligence assignment through the built map rather than redesigning it into a large open battlefield.

**Paper Trail:** Recover the courier's ledger, the relevant record in the long hall and the radio codes, then reach the north-jungle clearing. The new story frames these existing searches as evidence detailing diverted supplies, concession ownership and the regional communications network.

**Radio draft:** “Captain, the Siesta files identify a settlement linked to Gazprimov's regional supply operation. We believe its records and communications codes can help the local resistance locate equipment being withheld from them. Find the evidence, then return to the rendezvous.”

**Notebook evidence:** Ledger lists supplies administered by Gazprimov-contracted operators; records establish the connection to the regional distribution network; radio codes allow the allied contact to identify another site. No automatic receipt of actual equipment is implied.

**After Paper Trail**, two existing optional variants become selectable rather than forcing the player back into the same settlement:

| Assignment | Purpose in story | Preserve existing mechanics |
| --- | --- | --- |
| **East Bank Blackout** | Recover information about Gazprimov's surveillance of local organizers and relay it to allies; investigate the dock office | Night variant, watch list search, transmission hold, dock search, extraction. The transmission is evidence delivery; do not claim that an entire communications network has physically shut down. |
| **West Bank Sweep** | Establish which shipments and supply assets are being held by its contractors; gain the account records needed for a future recovery operation | Boat register search, hall secure objective, manifests search, extraction. Securing the hall is local, not victory over the whole village. |

These are optional ways to learn more, not three mandatory visits. Either can yield actionable regional leads after finishing the primary operation. A later recovery/defence assignment can show local forces using the settlement's restored supply network when implementation actually supports it.

**Extraction:** The existing north-jungle clearing is the first campaign endpoint. A scenario-specific riverboat or helicopter pickup can be authored later, when transport and boarding are verified.

### Ash Crossing — understand the regional network

The second initial intelligence report reveals Bulgaria, as in the existing campaign. In the expansion, Alder Green's verified district return can independently confirm Gazprimov's Bulgarian facilities and reveal the same country and Ash Crossing without the Captain having to travel back to an unrelated opening operation. The available Ash Crossing assignment is a three-case intelligence mission. The gathered evidence helps corroborate the connection between the active garrisons in the region, the distribution of equipment and Gazprimov's regional communications facilities. This may provide an alternate lead to Karska instead of requiring Alder Green.

**Radio draft:** “Captain, we have a confirmed link to another sector. Identify the facilities supporting Gazprimov's regional forces. Recover what you can and get clear.”

Preserve the actual authored extraction and all three cases. Any new notebook content must match the items actually recovered.

### Karska Basin XL — The Basin Network

**Proposed theater:** Bulgaria, in the fictional alpine Karska Basin. The Captain has established through Alder Green or Ash Crossing that Gazprimov uses its rural outposts, concession offices and communications stations to exercise control over an entire district. Citizens and local units cannot organize reliably because their supply, service and communications access is controlled separately in each village.

The assignment is to reconstruct Gazprimov's control of this district, document equipment held on its behalf and obtain evidence that will let local resistance regain access to the resources and communications it needs.

Karska is the campaign's substantial multi-location journey. Use the existing five-village alpine map, road and detour network, checkpoints, eight evidence objects, supported squad holds, hold/defence events and final north-gate extraction. Its standalone Sixth Driver story is not Gazprimov canon: neither the missing driver nor the passengers are the central plot. Preserve that standalone content and create a separate Gazprimov-specific version with revised brief and notebook text. The same physical assets can tell an entirely different story.

**Radio draft:** “Captain, Gazprimov controls several sites across the Karska Basin. We need a clear account of what the organization is holding and which facilities it depends on. Our contacts have identified records in five villages. Gather the evidence, then reach the northern rendezvous. You'll be operating well beyond reliable local support.”

| Existing village / implemented objective family | Campaign evidence and narrative purpose |
| --- | --- |
| **Drevna — sawmill ledger** | Gazprimov diverted industrial capacity and equipment from the village. The record identifies a district concession and points to another local office. |
| **Ravna — triage roll** | Identify local personnel affected by repression and the medical/service resources under the concession. Preserve the authored checkpoint/hold and search mechanics; no fictional person is claimed rescued by reading a list. |
| **Karska — parish register and freight notes** | Establish the affected community and who owns or administers the seized supplies. Two separate sources corroborate the same regional problem. |
| **Lazovo — weigh book and fictional communications objective** | Identify the scale of materials withheld and resolve the existing authored disable objective. That limited success allows a local contact to communicate; no larger network shutdown is presumed. |
| **Lazovo — customs yard / existing freight seal** | Document which concession offices administer the seized equipment and verify a local control point. Preserve the existing staged secure-and-search interaction. |
| **Veznik — dispatch ticket and radio log** | Identify the regional command's distribution instructions and communications links. This provides credible leads for a later equipment, manufacturing or energy operation in the region. |
| **North gate — defence and extraction** | Get the Captain and recovered intelligence out. Defend the authored rendezvous and complete the extraction. |

**Consequence:** Completing the existing eight-record chain and extraction provides strong regional intelligence, including communications, equipment and industrial leads. A new later deployment can give the resistance actual equipment or support; those benefits require verified in-field actions rather than automatically awarding capacity after intel alone. This is a major regional investigation, not a mandatory world-campaign ending.

**Extraction:** Preserve the existing authored north-gate boarding/extraction sequence. No new transport system is required. A later alpine ravine map may give the Captain a helicopter extraction, but Karska itself should work with the existing grounded scenario.

## 4. Concrete first-expansion availability rules

Use these proposed conditions to create a coherent, choice-driven implementation. **Every eligible, verified playable assignment remains selectable; one win never removes unrelated unfinished assignments.** Completed operations remain replayable. The previous six campaign IDs, save credit and starting countries are retained.

Preserve the existing initial and legacy country routes: completing either initial intelligence assignment (Siesta or Night Register) unlocks Bosnia and Herzegovina and First Light; completing both still unlocks Bulgaria and Ash Crossing. Add a direct, evidence-led alternative: a successfully extracted Alder Green district return also confirms Bulgaria, reveals Ash Crossing and qualifies the Captain for Karska. That is an intentional proposed extension to current rules, so the player need not complete an unrelated opening assignment just to unlock the next regional opportunity. New operation unlocks use specific verified mission completion, not the number of completed missions or an arbitrary XP bar.

| Campaign assignment ID (new IDs proposed) | Map and scenario | Availability |
| --- | --- | --- |
| `siesta` | Siesta Village | Initially |
| `cinder-story` | Night Register | Initially |
| `cinder-lane` | Cinder Lane rescue | Initially |
| `cinder-inferno` | Cinder Lane: Inferno | Initially |
| `first-light` | First Light | Siesta **or** Night Register |
| `inferno` | Ash Crossing | Bulgaria confirmed: (Siesta **and** Night Register) **or** Alder Green |
| `canal-village-paper-trail` | Canal Village / Paper Trail | Siesta |
| `alder-green` | Alder Green / Search the green | Bosnia confirmed **and** (Night Register **or** First Light) |
| `canal-village-east-bank` | Canal Village / East Bank Blackout | Paper Trail |
| `canal-village-west-bank` | Canal Village / West Bank Sweep | Paper Trail |
| `karska-basin-xl` | Karska Basin XL / new Gazprimov scenario | Bulgaria confirmed **and** (Alder Green **or** Ash Crossing) |

This means the board starts with four assignments, expands in a useful direction immediately after either opener, and gives Karska two intelligence paths. Alder Green's report can open Bulgaria directly, with both Ash Crossing and Karska becoming available at once. The later two Canal Village variants are optional, independently selectable; they can be authored and verified together or separately and are not prerequisites for a subsequent map. The main expansion has nine assignments if we initially ship only Paper Trail, Alder Green and Karska; it has eleven if the two Canal variants also become campaign assignments. Keep unready operations invisible, not placeholders displayed as playable.

### Examples of legitimate playthroughs

- **A resistance-focused route:** Cinder Lane personnel recovery → Inferno territorial victory → Night Register → Alder Green → First Light → Karska or Ash Crossing. The player helped an allied community before uncovering most of the network. Siesta and the other Bulgarian opportunity remain available.
- **An intelligence-first route:** Siesta → Paper Trail → First Light → Alder Green → Karska. Night Register, Ash Crossing and Inferno remain available; the player did not have to clear either Night Register or Ash Crossing to reach Karska.
- **An eastern investigation via the legacy two-report route:** Night Register → Siesta → Ash Crossing → Karska. The player can bypass Alder Green initially and choose to return later.
- **A canal-region route:** Siesta → Paper Trail → West Bank Sweep or East Bank Blackout, then choose a different theater or remain in Mexico. No repeated canal visit is forced.

All these paths use actual unlock rules and leave opportunities behind. A failure, departure without the required evidence/rescued person/extraction, or replay of an already credited operation must not grant new permanent unlocks. A player who already completed the two initial intel missions in an existing save should immediately retain the original countries and see only newly eligible, fully implemented assignments. The alternate Alder Green reveal is additive, not a replacement of the existing route.

### How story communication should work

The strategic map states the **regional need, known intelligence, assignment type and intended outcome**. It should make it obvious why someone might choose this mission over another without spoiling exact in-world discoveries. The briefing and notebook supply short actionable context. On return, a concise authenticated report says what the team actually achieved and any newly confirmed opportunity. Use the established officer, local radio contact and existing squad observations; do not introduce a quest-giver dialogue tree, mandatory cutscene after each win, objective arrows or a forced selection.

## 5. Regional resistance progress and a satisfying campaign arc

The player's decisions contribute to separate regional needs, rather than filling a universal experience bar. A possible model uses durable evidence and outcomes attached to a region and verified actions:

| Regional capability | What makes real progress | Early evidence / assignment |
| --- | --- | --- |
| Intelligence | Recovered, extracted and corroborated evidence | Siesta, Night Register, Alder Green, Paper Trail, Ash Crossing, Karska |
| Personnel | Actual verified recovery or training of local forces | Cinder Lane, First Light |
| Equipment / ammunition / vehicles | Actual acquisition or successful delivery of designated assets | Future recovery follow-ons identified by seized-weapons and supply records |
| Local territorial security | Legitimate local units successfully defend or secure the relevant area | Cinder Lane: Inferno |
| Communications | The operation successfully restores a specific local channel or delivers intelligence needed for a verified follow-on | Canal transmission and Karska's authored local communications objective; future recovery of fictional networks |
| Industry / infrastructure | Legitimate local operators take control of a useful facility | Future energy, manufacturing or infrastructure assignments, including Waterline |

Do not write speculative manpower counts, create fictional inventory rewards or inflate a map's state simply because a player gathered intel. Initial implementation can display only verified regional achievements and leads. Later, extend regional state to drive authored friendly composition, equipment availability, radio messages, ownership and optional encounters. Keep effects bounded to the relevant region or connected institution unless a genuine authored link explains a wider effect.

The first expansion's narrative high points are helping local forces at Inferno, discovering what has been seized, progressing across the Karska villages and establishing credible future recovery opportunities. After these assignments the player should see a tangible change in the intelligence assessment and appreciation for what the resistance needs; the campaign returns to the board rather than forcing an ending. A meaningful final campaign resolution should come when local forces in one or more key regions can sustain their own defence, supplies and infrastructure, and Gazprimov has lost the practical power to dictate their future. Build that resolution out of **verified alternative mission outcomes**, not an arbitrary quota of cleared maps. A future ending should support more than one viable combination of operation types and can leave optional theaters undiscovered.

## 6. Connect the seven future terrain concepts to the same campaign

These remain design concepts, not part of the first integration or known playable roster. They represent the next phase of the resistance assistance effort as meaningful new settings become playable. The details are in [the map operations brief](GAZPRIMOV_MAP_OPERATIONS.md).

| Operation | Suggested evidence or regional request enabling it | Reason the Captain deploys |
| --- | --- | --- |
| **Bend in the River** | Alder Green's records, a Karska report or local force request after Inferno | Return a transport crossing to local control and enable supplies/equipment recovery |
| **Beacon Point** | Canal's Paper Trail / West Bank records or a corroborating shipping report | Recover maritime personnel, communications or concession evidence; boat departure |
| **The Green Channels** | Canal's Paper Trail / East Bank transmission or a regional maritime contact | Recover missing supplies/personnel and expose regional distribution; boat extraction |
| **Between the Lakes** | Karska's concession reports or verified Beacon Point records | Expose administrative control and recover records/personnel; airfield departure |
| **White Divide** | Karska's industrial/communications evidence or verified mountain-region contact | Help isolated valley communities, recover personnel, restore access; helicopter or road extraction |
| **The Silent Concession** | Verified Between the Lakes or Karska financing/industrial records, or a regional concession contact | Recover industrial records/personnel and support local capacity; light aircraft extraction |
| **Waterline** | Verified Between the Lakes or White Divide reports, or an authored regional power-assistance request | Protect legitimate hydroelectric operations, recover technicians and restore local control; boat or road extraction |

These are suggested alternative lead relationships; detailed unlock conditions are set only when their gameplay and regional consequences are implemented. Waterline is protection/recovery, never the destruction of the dam. The bridge, lighthouse, ravines, lakes, waterways and desert retain the stable fictional geography and organically changing variants specified in the map brief.

A player who wants to prioritize rescuing people, securing territory or recovering resources should have credible choices. Some of these future assignments will become available in parallel. No single map or intelligence document is the sole thread the whole campaign depends on.

## 7. Implementation handoff — first playable expansion, after design approval

### Integrate current work before adding the roster

The campaign branch was 7 commits ahead of and 77 behind main at the time of this review. The campaign intro, ledger and UI live on the campaign branch; the recent map assets, garrison logic and mission definitions are on main. Reconcile the branch with current main deliberately, using the latest commit state at implementation time. Preserve the approved opening, working campaign flow and all newer Commander/Studio features. Do not revert main's newer gameplay or copy map JSON without its asset/runtime dependencies. Inspect conflicts, build and run baseline checks before changing campaign logic. Keep the implementation on the designated campaign branch unless the creator directs otherwise.

### Separate strategic assignments from map files and scenario choices

A campaign assignment should reference a stable campaign ID, stable map ID and explicit operation/scenario selection. The same Canal Village map supports distinct operations. The same Karska map must keep its standalone Sixth Driver selections alongside a new Gazprimov scenario. Do not store roster-array slot indices or mutable scenario display names in saved progress. Resolve the actual operation identity in the current runtime; assign a stable ID if necessary through compatible shared schema. An invalid map/operation combination must fail clearly and not award a win.

Use a campaign-only authored variant of Karska, with the eight search goals, authored holds and required exit verified in solo with AI. Retain the original standalone narrative and variants. Add new story text as authored operation metadata, preserve existing goal geometry and walkability, and validate Studio export/headless parity. Add sufficient narrative metadata to Alder Green's search and Canal's operations to identify what each required recovered object means. The prose in this document is a brief; do not make up extra objectives to match it or automatically display secretly located objects.

### Expand the ledger and map eligibility safely

Replace the assumption that report count alone determines all future availability with explicit per-assignment eligibility over the existing validated ledger, retaining the original country-reveal paths for old progress and adding the explicit Alder Green alternative. Use the table in section 4. Keep old storage entries and wins valid; migrate any richer optional outcome data deterministically if needed. Apply enough validation to avoid accepting unknown, duplicate or locked results or giving credit from standalone, co-op/editor deployments. Use existing authority and mode isolation. If co-op campaign persistence is developed later, it must use shared verified objectives and its own approved save model; preserve current standalone co-op.

Verify that eligibility never depends on an unimplemented mission. Ensure the map can show multiple operations in a country (including multiple distinct variants of Canal Village), new actionable reports, and completed/replayable status without losing controller navigation, setup/armory, deployment and debrief behavior.

### Mission victory checks

- Retain the six legacy victory checks (including independent city victory not counting for Night Register).
- Alder Green: require successful completion of its actual designated search goal(s) and extraction in the selected scenario.
- Canal Village: require the selected scenario's required goals (searches, hold or secure as applicable) and verified extraction. The wrong scenario cannot earn credit for another.
- Karska: require the new Gazprimov-specific operation, all required authored evidence and objective stages, including successful north-gate extraction; a classic or standalone Sixth Driver deployment cannot grant campaign credit.
- Inferno: use existing territorial victory; do not require all enemies eliminated or a new narrative objective. Give the player credit only for the actual result.
- Record evidence in the notebook at discovery and persist only the qualified report/outcome as campaign progress according to existing save rules. Failure, choice of a different mode, retries and duplicate victories are not new unlocks.

### Acceptance tests

1. Fresh game: four existing initial assignments across two countries are selectable and deploy into the right real missions. Confirm intro and map controls.
2. Siesta-first and Night Register-first paths: check exact initial reveals, First Light, Alder Green and Canal eligibility as applicable, then test the two-report Bulgaria unlock and the alternative Alder Green report independently. Ensure Cinder Lane and Inferno remain available.
3. Test both Karska paths independently; test both Canal optional branches and choosing neither. Confirm no mandatory unrelated mission and no placeholder entries.
4. Deploy each integrated assignment through the campaign briefing and verify its actual selected scenario. Validate objectives, evidence text, AI squad behavior, full extraction/end-state, failure/abandonment and return to map. Run current map-specific Studio/Commander tests, including Canal geometry and Karska multi-village route/hold validation.
5. Replay a completed mission, reload an old six-operation campaign save, reload new progress, and retry failed missions; preserve valid credit and map choice. Test solo/editor/co-op isolation and standalone scenario availability.
6. Run the campaign/browser checks in [the playable rules](CAMPAIGN_INTRO.md#verification) and current main build/test guidance, then measure representative deployments. Test on practical browser hardware; fix blocker regressions, do not disable gameplay features to pretend performance success.
7. Only after a real playable implementation is verified, update the current roster/player documentation and report which operations and regional effects actually work. Keep future terrain maps and unimplemented transport systems off the playable board.

This plan honors the existing Gazprimov campaign, gives the Captain varied choices tied to the resistance's concrete needs, and turns the current maps into different pieces of one evolving conflict.
