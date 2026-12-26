# By The Sword · Gameplay expansion

This seven-phase plan follows [sandbox session 36](CAMPAIGN_ROADMAP.md#sandbox-development). Implement and verify one phase at a time. The [game design](GAME_DESIGN.md#current-career--v014) describes the current build. The original brief below covers the first four phases. The later enterprise and legacy goals follow the expanded December brief. The [handoff](SESSION_HANDOFF.md) records what was tested.

| Phase | Status | Player decision and evidence to collect |
| --- | --- | --- |
| 1 · [Economic foundation](#phase-1--economic-foundation) | Implemented, balance awaiting player feedback | Take a job, speculate on stock or save the iron. Compare a saturated market with a second town, then reload both routes. |
| 2 · [Exploration and technical discovery](#phase-2--exploration--technical-discovery) | Implemented, balance awaiting player feedback | Start with two trading locations. Earn access through people or events. Check every route to trade, including staff. Verify that new drawings and rare stock can change what the smith knows without revealing undiscovered designs. |
| 3 · [Reputation and professional identity](#phase-3--reputation--professional-identity) | Implemented, balance awaiting player feedback | [Compare seven histories](CAREER_PACING.md#phase-3-with-different-manufacturing-histories). Check mark premiums, collectors, repeat work and changing specialties. Reserve room for variety within the same four places. |
| 4 · [Living world and weapon outcomes](#phase-4--living-world--weapon-outcomes) | Implemented, player testing open | Follow one marked weapon through a delayed report, a change of owner and a response. Compare timelines across a reload and check the history against the actual weapon. |
| 5 · Workshop and business expansion | Implemented | Compare hand forging for a regular buyer with a signed quantity, balance owed, crew and running costs. |
| 6 · Regional economy | Implemented | Compare a carter’s delay with local supplies, a failed experiment with preserving a specimen, and a rival hire with a raise. |
| 7 · Empire and legacy | Implemented, long playtest open | Keep one forge or operate distant shops. Bring back a blade, receive a patron, prove a personal design and decide who may learn it. |

### Current boundaries

- The [River Gate compact](GAME_DESIGN.md#exploration-and-technical-discovery) gives new smiths in both openings two markets. Earlier saves retain their established trade and designs. The 150 customers can still meet a smith through personal contacts.
- The Craft exchange records rights and drawings. Stock, teaching and shipments require a visit. The Forge lists only usable designs. Test [different choices in one world](../discovery.test.ts) and [the trip to a new market](../discovery.browser.test.cjs).
- [Phase 3](GAME_DESIGN.md#reputation-and-professional-identity) adds lifetime recognition and six personal practice records. Recent work guides specialty and customer interest. The existing patrol and witnessed contest can change recognition. [Lives of Steel](GAME_DESIGN.md#lives-of-steel) connects later outcomes to working conditions and the actual receipt.
- The [identity simulation](../identity.test.ts) checks earned practice, different offers, commercial recovery, migration and single settlement. [Chromium](../identity.browser.test.cjs) covers the record, received offers, collector choices and reload.
- See [career pacing](CAREER_PACING.md#first-blade) for the distinction between a controlled run with scheduled orders and an actual first week. Treat prices and odds as tuning values. Keep the four-place limit fixed.

---

## 1. Core Game Identity & Design Principles

### 1.1 Game Vision

By The Sword is an open-ended bladesmithing career and empire-building simulation set in a living medieval world. Through craftsmanship, commerce, exploration and relationships, the player transforms a humble workshop into a renowned smithing house.

Wealth creates opportunity, knowledge creates capability, and reputation creates influence. Success is earned through meaningful decisions rather than predetermined progression, and the world always holds something yet to be discovered.

### 1.2 Core Design Pillars

- **Craftsmanship:** Smithing remains the central gameplay activity.
- **Empire Building:** Wealth, knowledge and relationships should contribute to the long-term development of a successful smithing enterprise.
- **Emergent Gameplay:** Interconnected systems should generate unscripted opportunities, consequences and stories.
- **Replayability:** Each career should develop differently based on player decisions, discoveries, relationships and world conditions.
- **Scarcity:** Materials, knowledge, demand and commercial opportunities should be limited.
- **Discovery:** The player should never know the full extent of what exists within the game.
- **Consequence:** Decisions should produce meaningful benefits, risks and setbacks.
- **Persistence:** Characters, markets, relationships and significant weapons should have persistent histories.
- **Player Freedom:** Players should develop their own professional identities and commercial strategies without predetermined career paths.
- **Financial Motivation:** Provide compelling reasons to accumulate, retain and spend silver throughout the career.
- **Living World:** The world should feel as though it exists independently of the player.

### 1.3 Development Guardrails

- Preserve the existing crafting mechanics and minigames.
- Add depth through the circumstances surrounding smithing rather than making crafting unnecessarily cumbersome.
- Preserve physical workshop navigation and world travel.
- Avoid introducing unrelated gameplay systems that detract from the bladesmithing career.
- Avoid predetermined character progression and mandatory questlines wherever possible.
- Avoid artificial progression inflation.
- Avoid revealing undiscovered content through menus, catalogues or progression trees.
- Prioritize meaningful decisions over repetitive tasks.
- Ensure new systems interact with existing systems rather than operating as isolated features.

### 1.4 Emergent Gameplay Requirements

Emergent gameplay is a fundamental architectural requirement, not an optional feature.

- Opportunities should arise from combinations of player history, world conditions, character motivations and controlled randomness.
- Meeting an eligibility requirement should make an opportunity possible, not inevitable.
- Player decisions should influence future opportunities and consequences.
- Random events should be connected to persistent world conditions.
- Characters should respond to what the player has actually accomplished.
- Markets should respond to previous commercial activity.
- New content should interact with existing gameplay systems without requiring individually scripted questlines.
- Different playthroughs should produce different commercial opportunities, relationships, discoveries and professional identities.
- Preserve consistent geography, cultural identity and core lore while allowing circumstances to vary.

---

## PHASE 1 — ECONOMIC FOUNDATION

### 2. Commission Availability & Generation

#### 2.1 Commission Limits

- Establish a hard maximum of four outstanding commissions at any given time.
- Available, accepted, in-production and awaiting-delivery commissions all occupy commission slots.
- Accepting a commission does not free a slot.
- Completing and delivering a commission frees a slot.
- Declining or otherwise resolving a commission frees a slot.
- New commissions cannot be generated when all four slots are occupied.
- Freeing a slot should not guarantee an immediate replacement.
- Prevent hidden commission backlogs from accumulating.

#### 2.2 Commission Frequency

- Reduce overall commission generation frequency.
- Early-game commissions should be relatively infrequent.
- Early-game commissions should primarily originate from local villagers.
- Allow periods when few or no commissions are available.
- Generate new commissions organically as game time progresses.
- Prevent players from repeatedly declining commissions to generate more desirable ones.
- Allow reputation and relationships to influence commission availability without exceeding the four-slot limit.

#### 2.3 Commission Progression

- Only generate commissions the player is technically capable of fulfilling.
- Preserve the intended progression from basic utility goods and knives to daggers and eventually swords.
- Increase commission value, complexity and prestige as the player's career develops.
- Increase commission significance rather than continually increasing frequency.
- Allow satisfied customers to return with additional requests.
- Allow successful commissions to generate organic referrals.
- Allow customers to provide unfamiliar blueprints when requesting specific designs.

### 3. Speculative Manufacturing & Sales

#### 3.1 Early-Game Commercial Grind

- Make speculative manufacturing and sales a significant component of the early game.
- Require players to manufacture goods without guaranteed buyers.
- Encourage production of nails, horseshoes, knives, axes and other accessible goods.
- Allow players to determine what products to manufacture and in what quantities.
- Make commissions valuable opportunities rather than a guaranteed primary source of income.
- Introduce meaningful decisions regarding inventory, material purchases and available silver.
- Require players to build wealth through sustained commercial activity.

#### 3.2 Market Demand & Saturation

- Introduce finite merchant purchasing demand.
- Prevent merchants from purchasing unlimited quantities of goods.
- Allow local markets to become saturated with particular products.
- Replenish demand gradually as game time progresses.
- Vary demand according to settlement size, customer demographics and regional characteristics.
- Allow merchants to offer reduced prices or refuse additional quantities when demand is satisfied.
- Make unsold inventory a genuine commercial risk.
- Encourage production diversification and travel between markets.
- Prevent repetitive production of a single inexpensive item from becoming an unlimited wealth exploit.

#### 3.3 Commercial Pricing

- Introduce meaningful regional price differences.
- Allow supply and demand to influence purchasing and selling prices.
- Allow craftsmanship to influence selling prices.
- Allow rare materials and advanced designs to command premiums.
- Allow reputation to influence commercial value.
- Make material costs and manufacturing efficiency important to profitability.

### 4. Early-Game Economic Balance

- Slow the rate at which the player accumulates wealth where necessary.
- Ensure silver remains valuable throughout early progression.
- Require players to make meaningful purchasing decisions.
- Encourage maintaining financial reserves.
- Allow inventory to tie up available silver.
- Avoid guaranteed profitability from every manufacturing decision.
- Preserve the satisfaction of gradually earning access to better materials, designs and commercial opportunities.
- Balance speculative sales and commissions so both remain commercially relevant.

---

## PHASE 2 — EXPLORATION & TECHNICAL DISCOVERY

### 5. World Travel & Regional Access

#### 5.1 Starting Trading Restrictions

- Limit the player to two accessible trading locations at the beginning of their career.
- Establish a believable narrative explanation for restricted commercial access.
- Prevent players from immediately accessing every major commercial centre.
- Make gaining access to additional markets a meaningful career achievement.
- Avoid unlocking locations solely through smithing level progression.

Potential narrative explanations include:

- Local trading rights.
- Guild regulations.
- Merchant charters.
- Regional commercial restrictions.
- Sponsorship requirements.

#### 5.2 Unlocking Additional Locations

Allow new trading locations to become accessible through multiple mechanisms:

- Merchant sponsorship.
- Organic customer referrals.
- Guild membership.
- Trading charter purchases.
- Noble patronage.
- Demonstrated craftsmanship.
- Commercial opportunities.
- Personal invitations.

Access should emerge through the player's career rather than following a single predetermined sequence.

#### 5.3 Regional Identity

- Give every settlement a distinct commercial identity.
- Introduce location-specific materials, blueprints and craftsmen.
- Vary purchasing demand and customer demographics by location.
- Introduce regional preferences for particular weapon types and designs.
- Give players meaningful reasons to revisit earlier locations.
- Avoid making later locations universally superior to earlier locations.
- Preserve physical travel as a requirement for accessing local opportunities.
- Avoid replacing exploration with global menu browsing.

### 6. Blueprint & Design Knowledge System

#### 6.1 Separate Knowledge from Smithing Skill

- General smithing proficiency should determine technical capability.
- Blueprint ownership should determine which specific designs the player knows.
- Reaching a smithing milestone should not automatically unlock every associated weapon part.
- Preserve general weapon-category progression while separating individual design acquisition.
- Require appropriate smithing proficiency to manufacture advanced designs.
- Allow players to acquire blueprints before possessing the skill required to use them.

#### 6.2 Conceal Locked & Undiscovered Parts

- Completely hide locked and undiscovered weapon parts from the forge.
- Remove visible locked part tiers.
- Do not display silhouettes, question marks or empty discovery slots.
- Do not reveal the number of undiscovered designs.
- Do not provide a complete blueprint catalogue.
- Do not reveal future part designs through premature unlock notifications.
- Only display acquired and usable designs in the forge.
- Maintain acquired but currently unusable knowledge separately where appropriate.

This requirement applies to blade profiles, guards, pommels, grips, decorative treatments and other design components.

#### 6.3 Blueprint Acquisition

Allow blueprints to be acquired through multiple methods:

- Direct purchase with silver.
- Instruction from master craftsmen.
- Customer-provided commission designs.
- Bartering weapons or other valuable goods.
- Rewards for exceptional craftsmanship.
- Gifts from influential patrons.
- Rare merchant inventories.
- Technical exchanges.
- Location-specific discoveries.
- Personal experimentation where appropriate.

Blueprint acquisition should be connected to exploration, commerce and relationships rather than relying exclusively on level-based unlocks.

#### 6.4 Blueprint Economics

- Make blueprint acquisition a significant use for silver.
- Introduce increasingly expensive and commercially valuable designs.
- Allow exceptionally rare blueprints to require substantial financial investment.
- Introduce designs that cannot be acquired through silver alone.
- Allow blueprint purchasing to compete with material purchases and other investments.
- Make acquiring advanced designs a meaningful business decision.
- Ensure blueprint ownership permanently expands the player's manufacturing capabilities.
- Avoid making lower-tier designs obsolete.

#### 6.5 Design Value

- Allow advanced designs to influence weapon value and customer interest.
- Allow designs to vary in manufacturing difficulty and material requirements.
- Introduce regional and character-specific design preferences.
- Allow simple designs to remain commercially relevant.
- Avoid making higher-tier designs universally superior in every application.
- Allow exceptional designs to attract increasingly influential customers.

#### 6.6 Blueprint Archive

- Maintain a record of acquired blueprints.
- Record the origin of significant designs.
- Record the character or location associated with acquisition.
- Record acquisition circumstances where appropriate.
- Never reveal undiscovered blueprints or collection completion percentages.

### 7. Rare Materials

#### 7.1 Material Diversity

- Introduce additional grades and varieties of iron and steel.
- Introduce rare materials for blades, guards, pommels, grips and decorative fittings.
- Give materials distinct physical, manufacturing and aesthetic properties.
- Introduce geographically specific materials.
- Allow material selection to affect weapon performance, manufacturing difficulty and value.
- Keep materials consistent with believable metallurgy and the established game world.

#### 7.2 Material Scarcity

- Introduce uncommon, rare and exceptionally rare materials.
- Limit the quantities available from merchants.
- Allow rare shipments to appear unpredictably.
- Prevent rare materials from having guaranteed replenishment cycles.
- Allow some materials to be available only through particular characters or locations.
- Allow customers to provide rare materials for specific commissions.
- Introduce materials that may not be encountered during every playthrough.
- Make using rare materials a consequential commercial and craftsmanship decision.

#### 7.3 Rare Material Economics

- Make exceptional materials a significant use for accumulated silver.
- Allow rare materials to command substantial premiums.
- Encourage players to maintain silver reserves for unexpected opportunities.
- Allow players to purchase rare materials before having an immediate use for them.
- Make the decision to sell, retain or use rare materials meaningful.
- Allow exceptional materials to contribute to the prestige of completed weapons.

### 8. Rumours, Mystery & Exploration

#### 8.1 Rumour Generation

- Allow characters to occasionally reference rare materials, blueprints, craftsmen and unusual weapons.
- Introduce rumours naturally during ordinary conversations and commercial interactions.
- Allow characters to describe things they have personally witnessed or heard about.
- Provide enough information to create curiosity without revealing complete acquisition requirements.
- Allow rumours to reference distant settlements, historical craftsmen and unusual trade goods.
- Ensure rumours reference actual implemented game content.
- Allow rumours to appear throughout the career, including the early game.

#### 8.2 Discovery Rules

- Do not automatically convert rumours into quests.
- Do not provide objective markers revealing the location of rare discoveries.
- Do not guarantee that hearing a rumour will lead to an acquisition opportunity.
- Allow players to encounter rare discoveries without previously hearing about them.
- Allow rumours to remain unresolved for extended periods.
- Prevent repeated conversations from being used to farm rumours.
- Make extraordinary discoveries infrequent enough to remain memorable.
- Never reveal the full extent of rare content available within the game.

#### 8.3 Unexpected Opportunities

- Introduce unexpected offers involving rare materials and blueprints.
- Allow opportunities to be temporary or limited in quantity.
- Allow players to miss opportunities because of insufficient silver or earlier decisions.
- Create competing purchasing decisions.
- Allow previously heard rumours to become relevant much later in a career.
- Make rare discoveries a source of anticipation and long-term motivation.

---

## PHASE 3 — REPUTATION & PROFESSIONAL IDENTITY

### 9. Reputation & Maker's Mark

#### 9.1 Uncapped Reputation

- Remove the hard cap on overall reputation.
- Allow recognition to continue growing throughout the player's career.
- Introduce diminishing reputation gains from repetitive low-value work.
- Prevent manufacturing basic utility goods from eventually generating unlimited prestigious opportunities.
- Reward exceptional craftsmanship, advanced designs and successful high-value commissions.
- Allow reputation to decrease following meaningful failures.

#### 9.2 Reputation Dimensions

Consider separate measures of reputation for:

- Overall recognition.
- Regional recognition.
- Individual customer trust.
- Craftsmanship.
- Commercial reliability.
- Weapon-specific renown.
- Prestige.

Overall reputation should remain uncapped. Individual trust and other bounded relationship measures may operate independently.

#### 9.3 Reputation Generation

- Generate reputation through completed and publicly recognized work.
- Increase reputation gains for exceptional craftsmanship.
- Increase potential reputation gains for rare materials and advanced designs.
- Reward successful work for influential customers.
- Allow significant weapon outcomes to generate additional reputation after delivery.
- Allow poor workmanship and commercial failures to damage reputation.
- Do not award reputation merely for purchasing rare materials or blueprints.

#### 9.4 Reputation-Based Opportunities

- Allow reputation to influence customer quality and social standing.
- Allow advanced weapon designs to attract higher-level characters.
- Allow exceptional work to generate rare blueprint offers.
- Allow recognition to influence regional trading access.
- Allow reputation to increase the commercial value of the player's maker's mark.
- Treat reputation thresholds as eligibility requirements rather than guaranteed unlocks.
- Allow individual notable weapons to attract characters with relevant interests.

### 10. Weapon-Specific Proficiency & Emergent Specialization

#### 10.1 Weapon-Specific Proficiency

- Retain general smithing proficiency.
- Introduce independent proficiency for individual weapon categories.
- Increase category-specific proficiency through actual manufacturing experience.
- Allow general smithing knowledge to transfer between weapon categories.
- Require additional experience to master unfamiliar weapon types.

Potential proficiency categories include:

- Knives.
- Daggers.
- Axes.
- Swords.
- Polearms.

#### 10.2 Organic Specialization Detection

- Detect specialization based on actual manufacturing history.
- Consider both absolute proficiency and relative proficiency between categories.
- Consider recognizing specialization when proficiency in one category is approximately twice that of the next highest category.
- Require sufficient experience before recognizing a specialization.
- Avoid premature specialization during the earliest stages of the game.
- Allow specialization to evolve over time.
- Allow players to become recognized generalists or masters of multiple categories.
- Do not require players to select a predetermined specialization.

#### 10.3 Technical Benefits

Potential weapon-specific proficiency bonuses include:

- Improved material efficiency.
- Reduced stamina consumption.
- Improved manufacturing consistency.
- Higher achievable craftsmanship.
- Reduced rework costs.
- Improved production efficiency.
- Easier adoption of advanced designs.

Proficiency bonuses should not eliminate the importance of player execution in the existing crafting minigames.

#### 10.4 Commercial Benefits

- Increase the likelihood of commissions involving the player's specialty.
- Increase the likelihood of prestigious specialist commissions.
- Attract relevant collectors and influential customers.
- Increase opportunities to acquire specialist blueprints.
- Increase opportunities to acquire relevant rare materials.
- Introduce potential selling-price premiums.
- Allow characters to recommend the player based on demonstrated specialization.
- Allow specialist craftsmen to offer relevant technical knowledge.

#### 10.5 Commercial Disadvantages

- Reduce demand for weapons outside the player's recognized specialty where appropriate.
- Allow merchants to offer less favourable prices or purchase smaller quantities of unfamiliar product categories.
- Allow customers to express reservations about the player's experience with other weapon types.
- Create economic vulnerability when demand for a specialized product declines.
- Require players to establish commercial credibility when entering unfamiliar product categories.
- Avoid universally prohibiting the sale of weapons outside the player's specialty.

Specialization should create both competitive advantages and limitations.

#### 10.6 Technical Skill vs. Market Recognition

- Track actual weapon proficiency separately from weapon-specific reputation.
- Allow players to be technically capable in a category without being commercially recognized for it.
- Allow market recognition to evolve through demonstrated work.
- Allow speculative sales to help establish recognition in new weapon categories.
- Allow characters to acknowledge the player's specialization through dialogue.
- Allow established customers to discover the player's developing capabilities.

#### 10.7 Specialization & Commission Generation

- Allow specialization to influence the composition and prestige of available commissions.
- Maintain the four-commission maximum regardless of specialization.
- Allow specialists to attract increasingly sophisticated requests within their discipline.
- Allow generalists to receive a wider variety of requests.
- Ensure specialization does not permanently prevent players from changing their professional direction.

### 11. Character Relationships & Organic Introductions

#### 11.1 Character Discovery

- Do not expose a pre-existing database of potential customers.
- Characters should only become known when they naturally approach or encounter the player.
- Allow introductions through career milestones, commercial activity and world events.
- Prioritize emergent referrals from existing characters.
- Do not allow players to browse character relationship networks.
- Do not allow players to directly request introductions to undiscovered characters.
- Allow introductions to depend on demonstrated craftsmanship and relevant professional reputation.

#### 11.2 Character Individuality

Give characters persistent attributes that influence their behaviour:

- Wealth and purchasing power.
- Social influence.
- Profession.
- Weapon preferences.
- Material and design preferences.
- Loyalty.
- Generosity.
- Commercial ambition.
- Risk tolerance.
- Personal relationships.
- Current circumstances.

Keep underlying character attributes and relationship networks largely hidden from the player.

#### 11.3 Evolving Relationships

- Allow characters to return with additional commissions.
- Allow characters' wealth, status and circumstances to change over time.
- Allow successful relationships to generate referrals.
- Allow characters to offer commercial opportunities, knowledge or materials.
- Allow dissatisfied characters to damage the player's reputation.
- Allow relationships to develop across extended periods of gameplay.
- Allow existing characters to acknowledge the player's growing reputation and changing professional identity.

#### 11.4 Influential Characters & Collectors

- Introduce characters interested in exceptional craftsmanship.
- Introduce collectors interested in rare materials and unusual designs.
- Allow influential characters to respond to specific weapons the player has manufactured.
- Allow prestigious customers to provide rare blueprints or materials.
- Allow characters to barter valuable knowledge for exceptional weapons.
- Allow high-level characters to generate access to new markets and commercial opportunities.
- Avoid revealing influential characters before they become relevant to the player's career.

---

## PHASE 4 — LIVING WORLD & WEAPON OUTCOMES

### 12. Illustrated Commission Outcomes — Echoes of the Forge

#### 12.1 Presentation Format

- Expand the number and variety of existing commission outcomes.
- Replace or supplement animated outcomes with illustrated narrative scenes.
- Use a single atmospheric image accompanied by a colourful description of what occurred.
- Maintain a consistent visual style appropriate to the game.
- Describe how the weapon or product performed.
- Communicate emotional, commercial and reputational consequences.
- Present outcomes as news, letters, personal visits or stories brought by travellers.
- Make outcomes feel like events occurring in the world rather than conventional achievement notifications.

#### 12.2 Outcome Categories

Potential outcomes include:

- Tournament victories and defeats.
- Battlefield performance.
- Successful hunting expeditions.
- Weapon failures.
- Customer injuries or deaths.
- Widows or relatives returning damaged weapons.
- Successful merchant journeys.
- Agricultural and woodworking successes.
- Successful construction projects.
- Ceremonial occasions.
- Collector exhibitions.
- Noble gifts.
- Family heirlooms.
- Restoration requests.
- Public recognition of exceptional craftsmanship.

Include meaningful outcomes for early-game utility goods as well as prestigious late-game weapons.

#### 12.3 Emergent Outcome Resolution

Determine outcomes using relevant factors such as:

- Actual weapon craftsmanship.
- Material properties.
- Heat treatment quality.
- Blade geometry.
- Weapon balance.
- Construction quality.
- Intended application.
- Owner experience.
- Circumstances of use.
- Controlled randomness.

Outcomes should not be predetermined solely by commission type.

Separate weapon performance from the owner's personal outcome. An excellent weapon should not guarantee victory or survival, and a poor weapon should not guarantee defeat.

#### 12.4 Outcome Timing & Frequency

- Allow outcomes to occur days, months or years after delivery.
- Include outcomes throughout the entire career.
- Make prestigious and exceptional weapons more likely to generate significant stories.
- Allow some weapons to generate multiple events throughout their existence.
- Avoid excessive repetition and notification fatigue.
- Allow some outcomes to provide narrative satisfaction without mechanical rewards.
- Expand outcome frequency sufficiently to make the world feel alive without making every sale generate an event.

#### 12.5 Gameplay Consequences

Potential consequences include:

- Reputation gains or losses.
- New customer referrals.
- Additional commissions.
- Rare blueprint offers.
- Material acquisition opportunities.
- Regional trading access.
- Repair and restoration requests.
- Compensation or replacement decisions.
- Changes in customer trust.
- Invitations from influential characters.
- Recognition of the player's weapon specialization.

Any resulting commissions must respect the existing four-commission limit.

#### 12.6 Failure & Responsibility

- Allow weapons to perform poorly or fail after delivery.
- Allow customers or their relatives to return damaged weapons.
- Allow failures to generate commercial and emotional consequences.
- Distinguish manufacturing failures from circumstances beyond the smith's control.
- Allow uncertainty regarding the cause of a failure where appropriate.
- Provide meaningful responses rather than automatic penalties.

Potential player responses include:

- Repairing the weapon.
- Restoring a damaged heirloom.
- Offering compensation.
- Forging a replacement.
- Investigating the failure.
- Declining responsibility.

These decisions should affect silver, reputation and customer relationships.

#### 12.7 Practical Implementation

- Create a reusable library of illustrated outcome scenes.
- Generate illustrations during development and bundle them with the game.
- Categorize illustrations by weapon type, setting, social class, emotional tone and compatible outcomes.
- Use modular narrative templates with contextual variation.
- Reference actual weapon properties and manufacturing history.
- Prevent contradictions between the illustration, narrative and resolved outcome.
- Introduce repetition controls.
- Avoid requiring runtime AI generation or external API costs.
- Expand the illustration and narrative library over time.

### 13. Persistent Weapon Histories & Legacy

#### 13.1 Weapon Persistence

- Allow significant weapons to continue existing in the world after being sold.
- Track original manufacture, ownership and notable events.
- Preserve relevant weapon properties after delivery.
- Allow weapons to change ownership.
- Allow weapons to become family heirlooms.
- Allow weapons to return for repair or restoration.
- Allow notable weapons to become damaged, lost or destroyed.
- Allow exceptional weapons to generate recognition long after their original sale.

#### 13.2 Weapon Legacy

- Allow famous weapons to generate recognition in additional regions.
- Allow collectors to seek weapons produced earlier in the player's career.
- Allow influential characters to discover the player through notable weapons.
- Allow the player to reacquire significant creations.
- Allow a weapon's history to contribute to its prestige and commercial value.
- Allow the player's maker's mark to become associated with legendary creations.
- Provide reasons to care about individual weapons beyond their immediate selling price.

#### 13.3 Historical Records

- Maintain a chronicle of historically significant weapons.
- Record important events involving the player's creations.
- Preserve previously witnessed illustrated outcomes.
- Allow the player to revisit significant moments from their career.
- Avoid recording every routine manufactured item.
- Use the existing journal for historical records where appropriate.
- Avoid duplicating inventory, trade or workshop functionality within the journal.

### 14. Living World & Persistent State

#### 14.1 World Persistence

- Maintain persistent merchant inventories.
- Maintain persistent regional purchasing demand.
- Maintain character relationships and histories.
- Maintain ownership and availability of rare materials and blueprints.
- Maintain significant weapon histories.
- Preserve the consequences of player decisions.
- Prevent world state from resetting when locations or interfaces are reopened.
- Prevent repeatedly entering locations from refreshing commercial opportunities.

#### 14.2 Independent World Activity

- Allow merchants to acquire and sell goods independently of the player.
- Allow rare shipments to arrive and sell out.
- Allow characters' personal circumstances to change.
- Allow craftsmen to retire or otherwise become unavailable.
- Allow customers' interests and purchasing requirements to evolve.
- Allow significant events to occur without direct player involvement.
- Communicate relevant changes through character interactions, letters and rumours.

#### 14.3 Opportunity Generation

Generate opportunities using combinations of:

- Player manufacturing history.
- General smithing proficiency.
- Weapon-specific proficiency.
- Overall reputation.
- Weapon-specific reputation.
- Regional recognition.
- Character relationships.
- Character motivations.
- Regional conditions.
- Material availability.
- Blueprint ownership.
- Previous commission outcomes.
- Commercial history.
- Available commission slots.
- Controlled randomness.

Opportunities should arise from interactions between these systems rather than isolated scripted triggers.

#### 14.4 Replayability

- Allow different careers to develop different professional identities.
- Vary commercial opportunities between playthroughs.
- Vary rare material availability.
- Vary blueprint acquisition opportunities.
- Vary character introduction and referral chains.
- Vary the outcomes and histories of significant weapons.
- Preserve consistent geography, cultural identity and core lore.
- Avoid identical predetermined progression routes.
- Use seeded randomness and persistent state where appropriate.
- Prevent players from rerolling outcomes simply by reopening interfaces or reloading the same state.

#### 14.5 Extensible Content Architecture

- Make materials, blueprints, characters and settlements data-driven where practical.
- Allow new content to interact with existing gameplay systems automatically.
- Use reusable event eligibility rules.
- Use modular narrative templates.
- Avoid requiring individually scripted questlines for every discovery.
- Prioritize interactions between systems over isolated content additions.
- Establish foundations that can support future empire-building expansions without requiring extensive redesign.

---

## 15. Implementation Summary

### Phase 1 — Economic Foundation

**Objective:** Establish a satisfying early-game commercial grind and make silver meaningful.

- Four-slot commission limit.
- Reduced commission frequency.
- Speculative manufacturing and sales.
- Finite merchant demand.
- Market saturation.
- Regional pricing differences.
- Early-game economic balancing.

### Phase 2 — Exploration & Technical Discovery

**Objective:** Make exploration, accumulated wealth and technical knowledge central to progression.

- Two starting trading locations.
- Narrative-driven regional access.
- Distinct regional commercial identities.
- Hidden locked and undiscovered parts.
- Blueprint ownership independent of smithing proficiency.
- Blueprint purchasing, bartering and commission-based acquisition.
- Rare materials and blueprints.
- Location-specific discoveries.
- Rumours and unexpected opportunities.

### Phase 3 — Reputation & Professional Identity

**Objective:** Allow the player's professional identity to emerge naturally and influence the world.

- Uncapped overall reputation.
- Weapon-specific proficiency.
- Weapon-specific reputation.
- Emergent specialization.
- Technical and commercial specialization benefits.
- Commercial disadvantages associated with specialization.
- Higher-tier designs attracting influential characters.
- Expanded organic referrals.
- Persistent character preferences and relationships.

### Phase 4 — Living World & Weapon Outcomes

**Objective:** Make the player's creations consequential and generate memorable, unscripted stories.

- Expanded illustrated commission outcomes.
- Context-sensitive weapon performance resolution.
- Delayed outcomes.
- Commercial, emotional and reputational consequences.
- Repair, restoration and compensation opportunities.
- Persistent weapon histories.
- Evolving character circumstances.
- Persistent world state.
- Interconnected opportunity generation.
- Increased replayability.

---

## 16. Development Acceptance Criteria

Every major gameplay addition should satisfy one or more of the following objectives:

- Creates meaningful player decisions.
- Creates satisfying uses for silver.
- Strengthens the bladesmithing career fantasy.
- Encourages exploration.
- Generates emergent gameplay.
- Improves replayability.
- Creates believable consequences.
- Makes the world feel alive.
- Supports long-term empire building.
- Interacts meaningfully with existing systems.
- Preserves mystery and discovery.
- Provides long-term motivation without artificial progression inflation.

Features that merely add repetitive tasks, increase numerical requirements or expand the game beyond its central identity should be reconsidered.

## 17. Scope & Balancing Notes

This roadmap is limited to Phases 1–4. Workshop expansion, employees, production delegation, large-scale commercial contracts, rival smithing houses, advanced business management and multi-workshop empire expansion are deferred to subsequent development phases.

Existing implementations should be reviewed before development to avoid duplicating or unnecessarily replacing systems that already work.

The four-commission maximum, two starting trading locations, concealment of undiscovered parts, organic character introductions and uncapped overall reputation are core design requirements.

Specific economic values, specialization thresholds, proficiency bonuses, commission arrival intervals, rarity probabilities and outcome frequencies remain subject to implementation review and playtesting.
