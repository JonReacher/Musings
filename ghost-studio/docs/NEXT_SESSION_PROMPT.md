# Milestone 7 implementation prompt

Work in JonReacher/Musings. Confirm that the performance branch has merged to remote main before creating a dedicated Milestone 7 branch. Preserve unrelated work. Complete, test and merge this milestone only. Keep Ghost Commander and Ghost Studio playable and self-contained. Leave Ghost Engine alone.

Read the [handoff](DEVELOPMENT_HANDOFF.md), [architecture](ARCHITECTURE.md), [Commander reference](GHOST_COMMANDER_REFERENCE.md), [performance record](PERFORMANCE.md), [roadmap](DEVELOPMENT_ROADMAP.md) and [author guide](../DEVELOPMENT_HANDOFF.md). Reuse the findings and checks. Build both apps and the QA fixture. The starting point supports mission versions 1–4, team rescue, three-case intelligence searches, two human leaders, fixed vehicles, nine regional environments and the optional Studio performance review.

Create **at least three substantially different playable configurations on one detailed map**. Keep shared terrain, structures and scenery in one place. Let an author pick templates, place starts, objectives, patrols, extraction options and spawn regions visually, configure forces, equipment, vehicles, environmental alternatives and difficulty, save the draft and export portable JSON. Preserve unsupported author fields. Retain the existing rescue and intelligence workflows.

Give players a reproducible mission seed. Select only designer-approved variants and validate the resulting layout, capacity, clearance, patrols, objectives and extraction routes for both sides. Reject invalid setups with a useful repair location. Show why a seed cannot start. Keep variants bounded and avoid random difficulty spikes.

Support ordered and parallel stages, required, optional and alternative objectives, conditions, event-driven reinforcement, recovery periods, duration and end conditions. Use simple rules and existing assets. Include changing priorities or conditions during play. Preserve ordinary AI and equipment behavior. Avoid open-ended spawners, a new scripting language, a vehicle engine or a networking rewrite.

Keep the host authoritative. Use the existing lobby, feature negotiation, deployment, snapshots, HUD, field map and debrief. Verify complementary two-player goals and shared progress over a direct WebRTC connection. Handle replays, failure, restart, disconnects and older clients explicitly.

Use the editor’s existing preview, history and validation patterns. Review `world.js`, `editor-state.js`, `main.js`, `sim.js`, `network.js`, `view.js`, `hud.js`, `mapui.js` and Studio’s mission, pack, guide and file modules. Audit version comparisons before extending the format. Keep scenario data out of ordinary mission files. Update the scene key if a choice affects geometry. Check the lobby payload budget.

Demonstrate the different missions, repeated seeds and varied encounters. Run the model, browser, compatibility and co-op checks. Compare the unchanged performance routes against Milestone 6 at fixed quality and exercise the new map under load. Keep the tests, examples, matching standalone pages, practical author guide and technical handoff current. Record constraints and reproducible evidence. Push the branch, merge it into main, verify both remote pages and preserve an offline release.
