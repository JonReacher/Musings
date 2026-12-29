# Ghost Studio roadmap

## Milestone 1 — Standalone editor foundation · Complete

- Reused Commander’s map editor, mission rules, assets, history, storage, import and playtest.
- Added a 3D editing view, searchable previews for all 27 environmental props, exact transforms, duplication and marker jumps. Retained the existing overhead paint tools and trails.
- Verified portable JSON, preservation of extra author fields, gameplay and collision. [Switchback](../examples/switchback.json) is the reference demo. See the [handoff](DEVELOPMENT_HANDOFF.md) for evidence.

## Milestone 2 — Assisted terrain generation · Complete

- Eight square dimensions from 128 m through 2 km. The default remains 160 m. Resizing checks existing content and preserves world positions.
- Alpine, flat, rolling, highland and canyon bases with deterministic controls. Added cliff, canyon and basin features, adjustable wall smoothing, site flattening, local smoothing, raising, lowering and reversible erasure.
- Version 2 terrain travels with the rescue mission. Both views and Commander use the same generated surface. Existing version 1 heights and files are preserved. [Rimrock Pass](../examples/rimrock-pass.json) demonstrates the 2 km workflow.

## Milestone 3 — Environmental population · Complete

- Six searchable groups, doorway and slope guides, overlap checks and aligned extensions for existing walls, fences and roadblocks.
- Five seeded vegetation and ground cover presets with area, density or count, spacing, slope and grade protection. Preview in Map or 3D, cancel, apply in one step or remove the unchanged members of a batch.
- Paint and erase one selected asset type at a time in either view. Set a personal warning in place of a scenery count limit. Matching Commander builds can import large local files with confirmation.
- [Pine Hollow](../examples/pine-hollow.json) demonstrates a rescue through a forest camp. The [quick start](../DEVELOPMENT_HANDOFF.md) covers the controls, sharing and storage considerations.

## Milestone 4 — Environment and mission configuration · Next

Expose further supported mission types and markers, environmental lighting, day and night settings, automatic artificial lighting where supported, fog by visibility distance, existing skyboxes and distant scenery. Refine validation and usability. Start with the [session brief](NEXT_SESSION_PROMPT.md).
