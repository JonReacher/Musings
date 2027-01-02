# Ghost Commander campaign work

For Gazprimov campaign changes, read [the campaign design](GAZPRIMOV_CAMPAIGN.md) and [the playable rules](CAMPAIGN_INTRO.md) first. Use `campaign/gazprimov` for this work unless the user directs otherwise. Check the branch and the working tree before editing.

The player commands a US Special Forces team helping local resistance forces counter Yaroslav Maksim’s Gazprimov. Preserve the player’s choice among available operations. Intelligence reveals the network. Regional progress should make local forces more capable and change later deployments.

For expanded campaign work, read the [campaign story and branching implementation plan](GAZPRIMOV_CAMPAIGN_STORY.md) and the [terrain and extraction concepts](GAZPRIMOV_MAP_OPERATIONS.md). The corrected story defines exactly twelve intended maps, including all seven terrain-derived maps, Alder Green, Canal Village, Cinder Lane: Inferno, Karska Basin XL and a substantially rebuilt renamed Siesta Village (working title San Cordal). This roster and graph supersede the legacy six-map prototype; exclude other legacy missions from the planned Campaign while preserving standalone availability. Do not add or substitute maps or invent a separate future expansion without creator review. Review the graph and map-specific objectives before implementation. The story is a design/implementation plan, not a claim that the new roster is already playable.

For level and asset work, use [the campaign asset economy and distinctive map-authoring plan](GAZPRIMOV_ASSET_PLAN.md). Inventory the current reconciled catalog, use the map-specific palettes and terrain/settlement identities, block out and review before acquiring assets, and extend shared modules only for demonstrated gaps. Reused asset families must not become repetitive cloned settlement layouts; keep the existing Studio GUI/headless workflow and validation.

For implementation, use [the sequenced Gazprimov Codex prompts](GAZPRIMOV_CODEX_PROMPTS.md). Complete only the creator-requested milestone, follow its dependencies and acceptance checks, and update `GAZPRIMOV_IMPLEMENTATION_STATUS.md`; do not assume another session's incomplete work has passed. Do not merge into main or publish without creator approval.

Treat older Story Mode prompts as historical engineering notes. An individual clue, level sketch or generated prompt does not establish a new campaign plot or authorize implementation. Keep proposals separate from agreed direction and keep unbuilt assignments off the playable map.

When changing campaign behavior, verify both starting countries, the briefing and deployment path, intelligence recovery and extraction, saved progress, and return to the map. Keep Solo, co-op and editor behavior independent. See [verification](CAMPAIGN_INTRO.md#verification) for the relevant checks.
