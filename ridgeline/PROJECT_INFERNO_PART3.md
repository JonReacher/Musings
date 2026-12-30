# Project Inferno · Ghost Studio

[Open Studio](https://jonragland.com/ghost-studio/) · [Commander](https://jonragland.com/ridgeline/) · [Effects contract](PROJECT_INFERNO.md) · [Battlefield contract](PROJECT_INFERNO_PART2.md)

## 1. Browse and audition

Choose **Effects** above Asset quality. Type a material, effect or use in the search box, or choose a category. Select a thumbnail and change the values beside it. **Preview** runs the actual Commander effect in a separate night street or plays a sound through a separate Web Audio listener. Short flashes repeat so you can see them. Long visual previews stop after nine seconds. **Stop**, another effect or switching tabs stops playback. Closing the library releases the stage. Local volume and hearing preferences apply. Wind is the editor's current setting. Preview changes stay out of history and mission files.

| Category | Available cues |
| --- | --- |
| Combat | Explosion, tracer with optional impact, muzzle flash |
| Environment | Building and vehicle fires with plumes and embers, sparks, power outage, glass shards, secondary explosion |
| Atmosphere | Drifting smoke, dust, illumination flare |
| Audio | Distant artillery, mortar whistle, tank cannon, snap, echo, falling debris, flyover, tracks, blast ringing |

[The registry adapter](src/studio-effects.js) checks IDs against [the shared catalog](src/effect-catalog.js), supplies field definitions, bounds and defaults and converts headings clockwise from north into radians or normals. Add a row and bind its supported fields to a real trigger. The shelf, search and controls read those definitions. The small seeded illustrations identify the cue. Use [the stage](../ghost-studio/src/effect-preview.js) to judge the actual result. The launch trail needs a live owner. Actor dialogue, sky flashes, sirens and structural creaks have no independent placement hook. Mission lighting, fog and regional ambience retain their existing Mission and Packs controls.

From the repository root use Node 24, `npm --prefix ridgeline ci` and `npm --prefix ridgeline run build`. Run `node --test ghost-studio/test-effect-catalog.mjs` and `python3 ghost-studio/test-effects.py` with Chromium installed. Keep both release pages in sync.
