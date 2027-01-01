# Prompt for the next maintenance session

For level creation start with [AGENTS.md](../AGENTS.md) and the [production examples](../examples/production/README.md). The following instructions cover source maintenance.

For terrain, procedural features or full-quality WebGL performance, start with [Reproducing Larkspur Pass](LARKSPUR_PASS_REPRODUCTION.md). Check the full mission and matching release pages before comparing a new build.

Work in JonReacher/Musings. Check the working tree, repository instructions, current remote main and merge history. Preserve unrelated work. The assigned Ghost Studio milestones 1–8 are complete. Stay within the requested change. Keep Commander and Studio playable and self-contained. Leave Ghost Engine alone.

Read the [handoff](DEVELOPMENT_HANDOFF.md), [architecture](ARCHITECTURE.md), [Commander reference](GHOST_COMMANDER_REFERENCE.md), [performance record](PERFORMANCE.md), [roadmap](DEVELOPMENT_ROADMAP.md) and [author guide](../DEVELOPMENT_HANDOFF.md). Reuse the findings and tests. Build both pages and the QA fixture before editing. Reproduce the issue on a specific map, seed, time and renderer.

Preserve mission versions 1–5. Check the original rescue and team intelligence workflows in addition to any operation edits. Keep Classic, author metadata, editor history and co-op transfer intact. Use the existing previews, per-map settings, renderer, lighting and asset batches. Do not require remote resources to play a downloaded page.

For operations, try Iron Junction in Studio and Commander. Compare Paper Trail at seeds 42 and 0. Verify shared progress, support, restart, weather, a solo stage retry and a late guest. Test both the ordered browser connection and direct WebRTC locally. For changes to the town, check the same Belfry Crossing route by day and night, including a doorway, fire from behind cover, airborne embers and the sky, on Basic and High in software and WebGL. Check the burning car and upper storey in Cinder Lane. In Studio, try **3 → Find fire → Play fire**. Pause and step through the nine Cinder Lane views, including the car and the factory. Frame Alpha and check the street is visible. Try wind, change the time under Packs and cancel. Keep the draft, collision, navigation, hearing and visibility consistent. Reuse `embers.js`, `fire-windows.js` and the existing particle paths. Run `ghost-studio/test-embers.py`, `ridgeline/tests/embers.test.js`, the pixel tests and `fire-browser.mjs`.

Run the applicable model and browser suites, compare the four fixed routes at the same settings, and exercise `--scenes ledger,blackout` on Iron Junction. Review any intentional differences in actual frames. Record performance, limits and hardware still needing verification. Build both release pages with `ridgeline/build.mjs`, update the guides and commit matching pages and source. Follow the requested branch and delivery scope.
