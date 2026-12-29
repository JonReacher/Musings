# Ghost Studio roadmap

## Milestone 1 — Standalone editor foundation · Complete

- Reused Commander’s map editor, mission rules, assets, history, storage, import and playtest.
- Added a 3D editing view, searchable previews for all 27 environmental props, exact transforms, duplication and marker jumps. Retained the existing overhead paint tools and trails.
- Verified portable JSON, preservation of extra author fields, gameplay and collision. [Switchback](../examples/switchback.json) is the reference demo. See the [handoff](DEVELOPMENT_HANDOFF.md) for evidence.

## Milestone 2 — Assisted terrain generation · Next

- Configurable map dimensions, color-based geographical features, deterministic procedural generation and basic manual terrain editing.
- Flat terrain, rolling and steep hills, cliffs or escarpments, valleys and depressions. Preserve parity between rendering, movement and projectile collision.
- The inherited version 1 Hill, Ridge and Valley mask already exists. It adds fixed offsets to a fixed alpine field. Start with the [terrain session brief](NEXT_SESSION_PROMPT.md).

## Milestone 3 — Environmental population · Planned

Improve the existing asset library and placement of buildings and infrastructure. Add basic biome presets, procedural vegetation scattering, ground cover, density, spacing and slope restrictions.

## Milestone 4 — Environment and mission configuration · Planned

Expose further supported mission types and markers, environmental lighting, day and night settings, automatic artificial lighting where supported, fog by visibility distance, existing skyboxes and distant scenery. Refine validation and usability.
