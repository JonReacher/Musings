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

## Battlefield audio

Under **Settings → Sound**, Weapon volume controls the new effects. **Blast ringing and muffling** is a separate switch (`blastHearing`, on by default). **Squad radio** and Radio volume control both nearby voices and headset traffic. Urgent calls only suppresses incidental chatter. Radio captions work while muted. The game embeds [eight new takes](assets/shouts.json) created with OpenAI Sound alongside the existing 491 radio cues and weapon banks. See [credits](assets/CREDITS.txt). No external audio requests are needed.

### Routing and placement

With the mixer unlocked and a live player, call `sound.battle.trigger(id, {x, y, z})` for the IDs in [audioCatalog](src/effect-catalog.js). For example, a cannon 25 m east of a player at the origin can use `{x:25,y:2,z:0}`. It plays only on that listener. Repeated calls inside the indicated cooldown may be dropped. Play from a user gesture and stop with `sound.stopWeapons()`. Source and listener positions are metres in mission space.

| ID | Binding and optional parameters |
| --- | --- |
| `audio.snap` | Bullet passing the local listener. Strongest within 2.8 m. 45 ms cooldown. |
| `audio.mortar` | Descending grenade or external shell with `remaining` seconds, 0.26–0.8. One whistle per matched flight inside 84 m. 140 ms cooldown. |
| `audio.cannon` | Tank fire, heavy launcher or armor rupture. 110 ms cooldown. |
| `audio.debris` | Solid impacts and blasts within 36 m. Uses the combat material and event type. 150 ms cooldown. |
| `audio.echo` | Facade reflection. Uses a cached survey of nearby hard walls. Skips suppressed weapons. Explicit position is the reflecting wall. 120 ms cooldown. |
| `audio.artillery` | Blast tail or distant rumble. `horizon:true` lowers pitch and skips the local obstruction ray. 780 ms cooldown. |
| `audio.concussion` | Pressure reaches the listener after distance / 343 s. `scale` 0.1–2 or blast kind. Inside 18 × scale metres, the first transient cuts through, then hearing narrows and recovers over 0.65–2.7 s. Cover reduces the response. One quiet ringing oscillator bypasses the low-pass filter. |
| `audio.tracks` | Ground pass from x,z. Speed 0.5–34 m/s, default 5. Default duration 3 s. Live vehicles use observed motion. |
| `audio.flyover` | Pass centred at x,z. Speed 40–230 m/s, default 115. Altitude 25–800 m, default 75. Default duration 9 s. Both pass types take heading clockwise from north, duration 0.5–30 s and gain 0–1.25. |

[Ordnance](src/battle-ordnance.js) caches six synthesized mono buffers at 22.05 kHz under 450 KiB. Near sounds use a direct transient, middle distances roll off treble with travel delay and panning, distant blasts add a wider low tail. Solid occlusion still uses the weapon trace. An exterior voice crossing a shelter threshold ramps to 82% and 6.4 kHz under canvas or 56% and 2.2 kHz in masonry. Same-room voices stay clear. The headset bypasses the hearing filter. The existing shared soft ceiling protects the final stereo mix.

[Machines](src/battle-machines.js) select two engines within 95 m, one moving tread set, a wreck within 54 m and one aircraft channel. Five lazily generated loops at 16 kHz use up to 0.89 MiB. Selection runs at most about 13 times per second with normal frames. Loops stop within 740 ms without updates. Idle trucks use engines only. Large combat zones can produce occasional distant reports and a flyover during contact. These ambience cues have no physical ordnance. The theatre ambience setting gates them. The real helicopter channel uses nearby active aircraft when available.

[BattleVoices](src/battle-voices.js) selects a local voice within 34 m or a friendly radio report on a wave or capture. The shout keys are `friendly` or `enemy` followed by `.engage`, `.suppress`, `.incoming` or `.reload`. Allow one extra line every 2.85 s, 9 s per actor, 18 s per faction and phrase and 14 s between Ranger radio messages. A command can interrupt at once. [Sound](src/sound.js) prioritizes 48 short voices including shots and new lines, retaining up to 24 idle strips each for direct and filtered effects and one per line route. Music, map data, AI hearing and simulation randomness are unchanged.

### Integration with Part 2

See the separate [combined-arms handoff](PROJECT_INFERNO_PART2.md). Use `battle` notifications with a vehicle index, world origin and `vehicle.fire`, `vehicle.hit` or `vehicle.loss`. Tank fire receives the cannon layer. Preserve the existing weapon report in presentation. The mixer observes `sim.battlefield.vehicles` when present and tracks position changes across guest snapshots. A future dedicated mortar should provide a descending shell or call the whistle with time to impact. Avoid replaying old events on join. Keep all cue selection local to each listener.

## Measurements and validation

From `ridgeline/` use Node 24, `npm ci`, `npm test`, `npm run build:qa`, then the commands below. `npm run build` regenerates **both** standalone pages. Test the published pages after the merge using `node --use-env-proxy --use-system-ca tests/inferno-browser.mjs --live`. This compares both responses with the local release files before deploying and firing in Motor Pool.

```sh
node tests/inferno-browser.mjs
node tests/inferno-browser.mjs --gpu
node tests/feedback-browser.mjs
node tests/radio-browser.mjs
node tests/battle-voices-browser.mjs
node tests/battle-audio-browser.mjs
node tests/network-operations-browser.mjs
node tests/profile-battlefields.mjs --scenes town,fire,battle --assets high --frames 144 --warmup 24
```

Each cell gives average FPS and P95 frame time in ms. Chromium 156 used the High assets, High · Fast software renderer, Wasm SIMD and scenery worker at fixed 960 × 540 on a shared four-core Linux quota. Each run replays the same 144 game ticks per route after 24 warm-ups. These are uncapped short runs with variable host load. Compare actor states, ammunition, rounds and mission results separately from pixels. The GPU test uses SwiftShader to check rendering. It cannot estimate physical GPU performance.

| Build | Belfry day | Belfry burning night | Crossfire, two squads |
| --- | --- | --- | --- |
| Main `0d40f85` | 21.1 / 78.5 | 14.2 / 128.5 | 26.7 / 61.3 |
| Combat | 27.3 / 67.8 | 12.4 / 172.3 | 19.1 / 79.0 |
| Combat and audio | 26.6 / 54.0 | 13.9 / 113.3 | 22.7 / 72.1 |

### Combat validation

The day, night and Crossfire replays matched all 12 samples of actors, rounds, status and statistics per route. Cinder Lane passed walking, sustained fire and tactical map resume. Motor Pool passed an Engineer launch and truck kill on both renderers. Inspect `reports/inferno` after the browser runs. Chromium also exercised the two-player operation picker, deployment, handoff and replacement guest with a local transport. The audio and vibration checks use real Web Audio and a simulated controller. Physical rumble strength still needs a hardware check.

For an interleaved comparison, keep a copy of the original QA build and run `node tests/inferno-paired.mjs /absolute/path/to/baseline.html`. It alternates 12-tick blocks, checks both battles for matching game state and prints timing for each build. Keep the hardware, viewport and browser fixed across builds.

The second night trial ran at 13.6 FPS (116.5 ms P95) on main and 16.3 FPS (103.6 ms) with combat effects. Interleaved Crossfire measured 18.6 FPS (99.3 ms) on main and 22.6 FPS (71.0 ms) with effects. The ordering reversed between runs. These samples show substantial host variability and do not establish a speedup. Keep adaptive resolution on for play and recheck dense night scenes on target hardware.

### Audio validation

All 730 Node tests passed. Each route matched all 12 baseline simulation samples. The replay measures the render path. Audio was exercised separately in active gameplay and offline stereo renders. Chromium rendered the production graph with a shout, five weapon samples, all six new transient layers and a near blast. A 48 kHz trial measured first-second peaks of 0.10 left and 0.61 right with the source on the right. The separate 60-shot overload case held below 0.95. The blast filter reached 624 Hz at 210 ms and recovered to unity by 3.1 s. Moving through a doorway during a sound reduced exterior gain to 0.56, preserved interior brightness and restored gain on exit. Motor Pool started both engine slots, switched on wreck fire and rendered debris and artillery on the truck kill. Chromium decoded all eight new shouts and the original radio, interrupted speech for commands and retained captions while muted. Check final loudness on target speakers and headphones.

### Next work

Part 1 still needs interactive environmental effects. Later combined-arms simulation should supply real event positions, dimensions and velocities. Studio should preview the same runtime catalog without creating live ordnance or sending network events. No Effects Library UI or new scenario has been added.
