# Project Inferno • Part 1

[Play Commander](https://jonragland.com/ridgeline/) · [Open Studio](https://jonragland.com/ghost-studio/) · [Controls](README.md) · [Mission format](../ghost-studio/docs/GHOST_COMMANDER_REFERENCE.md) · [Engine and editor](../ghost-studio/docs/ARCHITECTURE.md)

## Combat effects

Try [Motor Pool](https://jonragland.com/ridgeline/?practice=kit) with an Engineer lead. Press X and fire at the truck. Compare the white core, expanding pressure ring, rolling smoke and sparks with a lighter grenade. Shoot at the ground and into a wall. Then try Cinder Lane in Studio with its authored night setting. Under **Settings → Display → Combat feedback**, Visual intensity controls flashes, transient particles, lens effects and impact marks. Camera shake controls camera motion independently. Both save locally from 0 to 100% in steps of 5%. Disabling head bob disables shake. **Input → Controller vibration** keeps Off, Light and Strong. Controller and browser motor support varies.

### Runtime contract

The 30 Hz mission owns combat outcomes. The view consumes existing local, predicted and replicated events. [Inferno](src/inferno.js) translates them to stable IDs in the [catalog](src/effect-catalog.js). Points are finite world coordinates in metres, +Y up, +Z south. Use radians and seconds. Call `view.inferno.trigger(id, event, scale)` on a loaded view to preview a world effect. For example, use `trigger('combat.blast', {x, y, z, kind:'rocket'}, 1)` at the sampled ground height. Unknown IDs and incomplete points return false. Preview calls produce no damage, vibration, sound, commands or changes to the mission seed. The live event path adds listener feedback and audio separately.

| Identifier | Trigger and parameters | Result and lifetime |
| --- | --- | --- |
| `combat.muzzle` | Shot start point and yaw. Scale follows the issued weapon, brake, flash hider or suppressor. | Local light for 107 ms. The two weapon rigs separately pose hot gas at their actual bores. |
| `combat.round` | Impact with start, end, shooter id, solid, optional unit normal and material. | 115 ms tracer plus 840 ms of grit, chips, sparks or glass. Pellets share a streak within a frame. Dirt, stone, wood, metal and glass reuse the collision material. |
| `combat.launch` | Tool owner id and kind rocket, heavyrocket or grenade. | Follow shells or bridge sparse guest snapshots. Smoke samples expire after 1.09 s. Looking along a trail attenuates stacked puffs. |
| `combat.blast` | x, y, z, optional normal, owner id and kind. Live scales are grenade 0.72, mine 0.8, rocket 1, heavyrocket 1.28, truck 1.5 and armor 1.7. | 2.45 s burst, soot and ballistic fragments. Depth-tested illumination and refractive wave. Ground hits leave a raised, dark crater. Elevated hits with a normal leave a wall scar. |

- The two local preferences are `combatEffects` and `shake` in `ridgeline.options`, both 0–1. [CombatFeedback](src/combat-feedback.js) receives shot, tool, pass, impact and blast events. It blends the strongest pressure wave, recoil and incoming cracks. Pressure travels at 343 m/s to 36 × scale metres. Cover reduces pressure to 42% and blocks glare and grit. A fast kick gives way to lower-frequency ground movement. Vibration uses the existing [weapon feedback](src/weapon-feedback.js) path even when muted.
- [FieldEffects](src/field-effects.js) owns 768 instanced billboards, 48 streaks, 48 impacts, 12 bursts and 128 wake samples. Pools recycle the oldest records. Camera distance, zoom, projected size and frustum select visible detail. Both software paths and WebGL consume the same particle records. A separate 32-slot pool draws local dust on the HUD. No geometry is created per bullet.
- [CombatLights](src/combat-light.js) prioritizes four pulses and two pressure rings. Each pulse uses at most one cached occlusion ray. The software renderer limits reads to screen bounds and depth slabs. WebGL reuses the resolve pass and a depth attachment after the first flash. Low skips the idle pass. Thermal bypasses glare and distortion. Occlusion approximates shadowing and can leak around close corners.
- [ImpactMarks](src/impact-marks.js) keeps 20 crater and 64 small decal transforms, within 115 and 28 m respectively. Two instanced WebGL batches and the software geometry cache share the meshes. Collision supplies the optional face normal on impact and blast messages. Old events still work. Decals approximate a tangent plane and can clip on uneven ground. They do not change terrain, movement or cover.
- Each deployment resets the pools, including cached restarts. Scene disposal releases instance buffers, shared meshes and renderer targets. The mission file format, checkpoint contents and player controls are unchanged. Local short-lived effects and marks are not replayed to a reconnecting guest.

## Measurements and validation

From `ridgeline/` use Node 24, `npm ci`, `npm test`, `npm run build:qa`, then the commands below. `npm run build` regenerates **both** standalone pages. Test the published pages after the merge using `node tests/inferno-browser.mjs --live`. This compares both responses with the local release files before deploying and firing in Motor Pool.

```sh
node tests/inferno-browser.mjs
node tests/inferno-browser.mjs --gpu
node tests/feedback-browser.mjs
node tests/network-operations-browser.mjs
node tests/profile-battlefields.mjs --scenes town,fire,battle --assets high --frames 144 --warmup 24
```

Each cell gives average FPS and P95 frame time in ms. Chromium 156 used the High assets, High · Fast software renderer, Wasm SIMD and scenery worker at fixed 960 × 540 on a shared four-core Linux quota. Each run replays the same 144 game ticks per route after 24 warm-ups. These are uncapped short runs with variable host load. Compare actor states, ammunition, rounds and mission results separately from pixels. The GPU test uses SwiftShader to check rendering. It cannot estimate physical GPU performance.

| Build | Belfry day | Belfry burning night | Crossfire, two squads |
| --- | --- | --- | --- |
| Main `0d40f85` | 21.1 / 78.5 | 14.2 / 128.5 | 26.7 / 61.3 |
| Combat | 27.3 / 67.8 | 12.4 / 172.3 | 19.1 / 79.0 |

### Combat validation

The day, night and Crossfire replays matched all 12 samples of actors, rounds, status and statistics per route. Cinder Lane passed walking, sustained fire and tactical map resume. Motor Pool passed an Engineer launch and truck kill on both renderers. Inspect `reports/inferno` after the browser runs. Chromium also exercised the two-player operation picker, deployment, handoff and replacement guest with a local transport. The audio and vibration checks use real Web Audio and a simulated controller. Physical rumble strength still needs a hardware check.

For an interleaved comparison, keep a copy of the original QA build and run `node tests/inferno-paired.mjs /absolute/path/to/baseline.html`. It alternates 12-tick blocks, checks both battles for matching game state and prints timing for each build. Keep the hardware, viewport and browser fixed across builds.

The second night trial ran at 13.6 FPS (116.5 ms P95) on main and 16.3 FPS (103.6 ms) with combat effects. Interleaved Crossfire measured 18.6 FPS (99.3 ms) on main and 22.6 FPS (71.0 ms) with effects. The ordering reversed between runs. These samples show substantial host variability and do not establish a speedup. Keep adaptive resolution on for play and recheck dense night scenes on target hardware.

### Next work

Part 1 still needs the battlefield sound layers and interactive environmental effects. Later combined-arms simulation should supply real event positions, dimensions and velocities. Studio should preview the same runtime catalog without creating live ordnance or sending network events. No Effects Library UI or new scenario has been added.
