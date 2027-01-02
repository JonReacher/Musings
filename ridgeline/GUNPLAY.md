# Ghost Commander gunplay

[Field guide](README.md#customize-your-game) · [Armory](ARMORY.md) · [Cover and concealment](COMBAT_COVER.md) · [Profiles](src/arsenal.js) · [Sight motion](src/handling.js) · [Suppression](src/suppression.js)

## Automatic fire

The first shot leaves along the current sight line before recoil is applied. The quick kick decays between shots. Holding the trigger adds a second, slower upward movement from the second round onward. A long string approaches a soft ceiling. Releasing the trigger lets most of the movement settle, leaving 15% of peak climb, capped at 5 milliradians. You can correct the aim at any time. Isolated taps add no lasting movement. The M16A4’s fixed burst and the semi-automatic, bolt and pump actions keep their own triggers.

Each automatic has a cyclic rate, initial kick, recovery rate, climb per follow-up, ceiling and lateral movement. At 30 simulation steps per second a shot may land between two ticks. The next automatic cycle carries that fraction forward so two different rates stay distinct. The field, the indoor lane, Sierra Seca and the guest’s predicted sight share this behavior. The bullets follow the moving sight. Stance, grips, brakes and fitted bipods affect the result.

### Comparison on the indoor lane

**RPM** is the game's chosen cyclic rate. Published data in the linked references informed each choice. Where sources give a range, a related model or a family figure, the game uses a representative rate. The M7 and Rattler in particular use estimates. Recoil depends on setup, ammunition and the person holding the firearm. The climb curves are gameplay choices informed by the cartridge, mass, action and fittings.

**Rise** is the vertical difference in centimetres between impacts 1 and 10 **in the game**. With the issued build, settle the sights for 100 ticks, hold for ten shots at 25 m without correcting, and compare standing with crouching. This [repeatable test](tests/handling.test.js) centres random spread and keeps normal breathing and trajectory. Crouching also braces a fitted bipod. Ordinary play includes random spread.

| Issued build | RPM | Standing rise (cm) | Crouched rise (cm) | Reference |
| --- | ---: | ---: | ---: | --- |
| M4A1 | 800 | 18.6 | 14.9 | [FN America, 700–950](https://fnamerica.com/products/rifles/fn-m4a1/) |
| Mk 18 CQBR | 850 | 24.5 | 19.6 | [Daniel Defense, short barrel](https://danieldefense.com/mk18-sbr.html) · [CQBR family](https://en.wikipedia.org/wiki/Close_Quarters_Battle_Receiver) |
| HK416 A5 | 850 | 16.3 | 13.0 | [HK416][hk416] |
| Mk 17 SCAR-H | 600 | 31.0 | 24.8 | [FN America](https://fnamerica.com/products/rifles/fn-mk-17/) |
| M7 | 750 | 32.7 | 26.2 | [SIG MCX Spear](https://www.sigsauer.com/sig-mcx-spear.html) · [M7](https://en.wikipedia.org/wiki/M7_rifle) |
| CZ BREN 2 | 850 | 14.9 | 11.9 | [BREN family](https://en.wikipedia.org/wiki/CZ_BREN_2) |
| Steyr AUG A3 | 680 | 17.2 | 13.8 | [Steyr, 650–720](https://www.steyr-arms.com/en/military-law-enforcement/assault-rifles/aug-a3/) |
| M249 Para | 775 | 30.2 | 14.0 | [FN America](https://fnamerica.com/products/machine-guns/fn-m249-para/) |
| M240B | 600 | 35.6 | 16.5 | [FN America, 550–650](https://fnamerica.com/products/machine-guns/fn-m240b/) |
| Mk 46 Mod 1 | 730 | 22.0 | 17.6 | [FN America](https://fnamerica.com/products/machine-guns/fn-mk-46-mod-1/) |
| Mk 48 Mod 1 | 730 | 35.2 | 16.3 | [FN America](https://fnamerica.com/products/machine-guns/fn-mk-48-mod-1/) |
| M27 IAR | 800 | 15.6 | 7.3 | [M27](https://en.wikipedia.org/wiki/M27_Infantry_Automatic_Rifle) · [HK416 family][hk416] |
| M250 | 775 | 27.9 | 12.9 | [M250 and recoil mitigation](https://en.wikipedia.org/wiki/M250_light_machine_gun) |
| HK MG5 | 720 | 29.6 | 13.7 | [HK, middle gas setting][mg5] |
| Negev NG7 | 700 | 24.4 | 19.5 | [Negev family](https://en.wikipedia.org/wiki/IWI_Negev) |
| HK MP7A2 | 950 | 12.3 | 9.8 | [HK MP7][mp7] |
| HK MP5A5 | 800 | 9.1 | 7.3 | [HK MP5, roller-delayed action][mp5] |
| HK MP5SD6 | 800 | 7.8 | 6.2 | [HK MP5 family][mp5] |
| HK UMP45 | 600 | 19.5 | 15.6 | [HK UMP family][ump] |
| FN P90 | 900 | 11.2 | 9.0 | [FN Herstal](https://fnherstal.com/en/defence/portable-weapons/fn-p90/) · [P90](https://en.wikipedia.org/wiki/FN_P90) |
| B&T APC9K | 1080 | 15.2 | 12.1 | [B&T, hydraulic buffer](https://bt-usa.com/product-category/apc-smg/) · [APC variants](https://en.wikipedia.org/wiki/B%26T_APC) |
| MCX Rattler | 800 | 19.6 | 15.7 | [SIG MCX family](https://en.wikipedia.org/wiki/SIG_MCX) |

[hk416]: https://www.heckler-koch.com/en/Products/Military%20and%20Law%20Enforcement/Assault%20rifles/HK416
[mg5]: https://www.heckler-koch.com/en/Products/Military%20and%20Law%20Enforcement/Machine%20guns/MG5
[mp7]: https://www.heckler-koch.com/en/Products/Military%20and%20Law%20Enforcement/Submachine%20guns/MP7
[mp5]: https://www.heckler-koch.com/en/Products/Military%20and%20Law%20Enforcement/Submachine%20guns/MP5
[ump]: https://www.heckler-koch.com/en/Products/Military%20and%20Law%20Enforcement/Submachine%20guns/UMP

### What to look for in the profiles

- **Carbines and rifles.** The M4A1 is the reference. The shorter Mk 18 has a sharper kick. The HK416 and BREN 2 settle more quickly, while the AUG spaces its impulses farther apart. The larger cartridges in the Mk 17 and M7 produce a more pronounced step between shots. These comparisons use each gun’s issued fittings.
- **Support guns.** FN describes hydraulic buffers on the Mk 46 and Mk 48. Both share a 730 RPM cadence. The heavier cartridge still gives the Mk 48 a larger impulse. The M240B has a slower rhythm and the strongest unsupported movement in this group. The M250 profile reflects the reported recoil mitigation system. A crouched Mk 46 or NG7 needs a fitted bipod to get the same bracing benefit as the issued M249.
- **Compact weapons.** The MP5’s roller-delayed action and FN’s description of low P90 recoil informed their gentler climb. The APC9K has a small individual kick with less time to recover between shots. The .45 UMP has a slower, more distinct kick. The Rattler uses a carbine profile in the Engineer catalog.

The patrol armory also includes profiles for the [AK-47](https://en.wikipedia.org/wiki/AK-47), [AK-74M and AKS-74U](https://en.wikipedia.org/wiki/AK-74), [RPK-74](https://en.wikipedia.org/wiki/RPK) and [PKM](https://en.wikipedia.org/wiki/PK_machine_gun). Patrols choose their own shot intervals. Squadmates following a **Suppress** order against infantry fire short strings, checking the firing lane before each shot. Sync shots stay single.

## Firefight tuning

A guard starts tracking once the rifle turns onto a visible opponent. The initial settle delay runs inside the opening window. Every shot still uses the same muzzle, spread, cover, projectile and damage rules. Precision is the share of shots in the narrow aim band. Actual hits depend on the trajectory and what it crosses. An exposed soldier can still take a lethal first hit. Player fire, quiet takedowns and prepared squad volleys retain their immediate lethality.

| Difficulty | Opening duration | Settled precision | Earliest full precision in the open |
| --- | ---: | ---: | ---: |
| Scout | 6 s | 40% | 11 s |
| Regular (default) | 4 s | 55% | 9 s |
| Veteran | 3 s | 70% | 8 s |

[Engagement](src/engagement.js) keeps separate sight time for each shooter and target. Only live tracking advances it. After the opening, a smooth curve approaches the ceiling. Movement on either side, weapon dispersion at range, weak contrast and suppression slow the correction and erode established aim. The [six exposure samples](COMBAT_COVER.md) at discharge limit both retained progress and current precision. Changing targets gives no transferable aim. Time away decays the previous solution exponentially, with a fresh start after 1.5 seconds. A radio report can direct covering fire to a location without building aim.

- **Break the silhouette.** Press **G**, **Alt + middle click** or **X + B** with sights down to go prone. Crawl at 0.85 m/s with the eyes at 0.46 m. Head, torso and leg volumes follow the facing and terrain. Lean and ledge mounting are unavailable. Dropping to crouch retains 78% of tracked time. Dropping prone retains 22% and reduces precision while low. Each transition rearms after five seconds continuously above that stance.
- **Concentrated fire.** Each autonomous shooter gets full precision up to two recent shooters on one body. Beyond that, multiply by two divided by the number firing at that target in the past two seconds. Rounds still pass, strike scenery and endanger nearby soldiers. Autonomous friendly sections share the timing with a 60% ceiling. Ordered squadmates keep their normal preparation and remain vulnerable to suppression. Mounted guns use the same progression against infantry. Vehicle duels and explosive damage keep their own rules.
- **Co-op.** Protocol 17 requires matching builds. The host owns aim history, flight, injury, suppression and AI reactions. Both peers load the same map overrides. Bravo predicts crawling and recovery with the shared rules. Snapshots correct stance, intensity, hold time and incoming direction. Solo Story checkpoints preserve tracking, and replacement soldiers start fresh.

Followers crawl with a prone leader. Wounded squadmates under pressure and heavily suppressed patrols can also drop on their own. Independent infantry in Project Inferno can go prone under intense suppression. The engine checks space for shoulders, hips and boots around solid obstacles. In Canal Village the crawl profile clears low openings down to 0.62 m, and the soldier stays low until there is room to rise.

### Enemy fire and movement

Unseen shots make defenders get low and face an estimated position. A burst narrows that estimate. Moving under concealment leaves them looking at old ground until they hear another shot or make visual contact. Nearby soldiers can share a report, cover a short bound or check a different angle after a pause. Suppressive rounds can still hit anyone who crosses their path.

See [Enemy response](ENEMY_RESPONSE.md) for timing, role selection, reinforcement limits and repeatable checks.

### Wounds and treatment

Alpha and Bravo track impact trauma (60 HP) and blood (100%) separately. The [engine](src/injury.js) uses damage after range, cover and hit zone adjustments to classify each wound. For hostile gunfire up to 25 damage, the full amount comes off HP. Above that, add 16% of the excess to 25, rounded to the nearest point, up to 35 HP total. Body hits of 120 or more, friendly fire and blasts retain full trauma. Surviving a friendly round or blast can also start bleeding. By default 5% of hostile head hits kill outright. Patrols and independent battlefield infantry retain direct damage and existing stealth lethality, without running additional treatment logic for every combatant.

| Wound from full blood | Initial loss | Loss per second | Time to death without care |
| --- | ---: | ---: | ---: |
| Light, below 35 damage | 5 | 1.5 | 63.3 s |
| Serious, 35 to below 70 | 10 | 3 | 30 s |
| Severe, 70 or above or a surviving head hit | 16 | 4.8 | 17.5 s |

A fresh hit adds its initial loss and rate to the existing wound. The serious rate is 90 divided by `bleedSeconds`, with light and severe rates scaled by 0.5 and 1.6. The HUD shows remaining blood and rounds the time left up to whole seconds. Zero blood kills immediately. A soldier downed by trauma has the shorter of the remaining blood window and the 60-second rescue window. A five-second revive restores HP and stops bleeding at the current blood level.

- **Stabilize.** Leave vehicles, find cover, lower sights and hold **K**, **Alt + Mouse 4** or Xbox **X then A** together for three seconds. Movement, firing, aiming, equipment use, reviving, a new wound or releasing the control interrupts progress. Blood continues to drain until treatment finishes. AI squadmates can bandage during a lull, while ducking behind cover or at critical blood once immediate stress subsides.
- **Manage the injury.** Lost blood linearly increases sway and slows movement up to the critical threshold. A primary takes longer to aim and has extra recoil and sway. Bandaging is available to every kit and leaves these penalties in place. There is no passive recovery. A separate [Rifleman field dressing](SQUAD_SETUP.md#equipment-and-orders) restores up to 30 HP and 30 blood points to stabilized soldiers in reach.
- **Recover the primary.** At 30% blood a conscious soldier drops the primary and draws the sidearm. The host keeps the exact weapon build, load, magazine and reserve with the owner. Resupply cannot refill a detached weapon. Stabilize and get above critical blood, then use **E** or Xbox **A** within 1.8 m with a clear path to the weapon. Squad AI can pick up its own weapon in reach.
- **Co-op.** Health, bleeding, treatment progress and drops belong to the soldier through handoffs and reconnects. The guest sends held input. The host validates actions and sends the resulting state over protocol 17. Both builds must match.

### Authoring

Open **Ghost Studio → Mission → Firefight tuning**. Blank fields inherit [the engine defaults](src/firefight.js). Use **Apply** to save all changes together. Level CLI accepts the same optional top-level `firefight` object on recipes and existing missions. Old maps need no edits.

| Field | Default | Accepted range |
| --- | ---: | ---: |
| `scoutSeconds`, `regularSeconds`, `veteranSeconds` | 6, 4, 3 seconds | 1–15 |
| `scoutMax`, `regularMax`, `veteranMax` | 40, 55, 70 percent | 5–95 |
| `opening` | 1 percent | 0–5 |
| `ramp` | 5 seconds | 1–20 |
| `recovery` | 1.45 seconds | 0.25–5 |
| `silenceSeconds` | 5 seconds | 3–9 |
| `suppressSeconds` | 3.5 seconds | 1–6 |
| `bleedSeconds` | 30 seconds | 10–90 |
| `bandageSeconds` | 3 seconds | 1–8 |
| `seriousHit` | 35 damage | 20–45 |
| `severeHit` | 70 damage | 50–120 |
| `fatalHead` | 5 percent | 0–100 |
| `criticalBlood` | 30 percent | 10–50 |
| `slowPercent` | 45 percent | 0–75 |
| `swayMrad` | 9 milliradians | 0–25 |
| `primaryPenalty` | 65 percent | 0–100 |

From the repository root, use Node 24 to inspect the limits or tune a copy.

```sh
node ghost-studio/level.mjs catalog firefight
node ghost-studio/level.mjs edit ridgeline/missions/alder-green.json --set firefight.regularMax=48 --set firefight.ramp=6 -o tuned.json
node ghost-studio/level.mjs validate tuned.json --budget '{"coop":true}'
```

## Suppression

The closest approach to the moving soldier’s face determines the weight of each hostile pass. The game tests actual flight segments in three dimensions, including elevation and crouching. A solid barrier blocks the effect. A shell counts once per soldier using the closest pellet. Friendly fire, rounds that stop short and direct hits do not add a near miss.

| Distance from the face | Weight of one pass | Passes to reach the cap before recovery |
| --- | ---: | ---: |
| Up to and including 2 ft (0.6096 m) | Full | 3 |
| Over 2 ft through 6 ft (1.8288 m) | Half | 6 |
| Beyond 6 ft | None | — |

Each pass has an immediate effect. Repeated passes add up. After 0.32 seconds without another pass, the effect fades linearly over at most 1.45 seconds by default. **Full**, **½** and **Off** scale both the contribution and the maximum effect. Human and AI settings are independent. Both default to Full. The co-op host controls these rules, while HUD and bindings remain personal.

- **Players** see a localized patch of haze toward the latest incoming fire. Opacity peaks at 28% at full pressure and falls with the squared cosine of the viewing angle. Turning away clears the patch. One in three aimed enemy infantry rounds gets a brighter tracer. Spatial cracks follow the actual pass, while nearby solid impacts produce material sounds and debris. The sound mix muffles the surroundings while preserving incoming cracks and radio calls. Extra sway moves the visible aim and the shot together. Ordinary bullet sounds and damage reactions remain when suppression is Off. The [original DICE description of Battlefield 3 suppression](https://web.archive.org/web/20110710162639/http://blogs.battlefield.ea.com/battlefield_bad_company/archive/2011/07/07/battleblog-2-with-a-bit-of-class.aspx) informed the effect. Ghost Commander uses its own rendering and audio.
- **AI** takes longer to settle and loses precision as close passes accumulate. At maximum effect the angular error range is 2.4 times the soldier’s usual range. The penalty also applies to coordinated shots. Suppressing a guard can briefly protect a rescue or a search.

In Project Inferno the same rules apply to independent infantry on both sides and to near misses from mounted machine guns, including helicopter fire. A direct hit, an artillery blast and a tank shell each have separate effects. Turning suppression off leaves those reactions intact. **Visual intensity** adjusts the haze without changing aim. **Blast ringing and muffling** controls the hearing effect from explosions.

Run `node --test tests/handling.test.js tests/suppression.test.js tests/inferno-gunplay.test.js tests/controls.test.js` from this directory to check the profiles, boundaries, host and guest behavior, HUD presets and binding rules.

## Firefight regression checks

From the repository root run `node --test ridgeline/tests/{injury,firefight,engagement,suppression,cover,network,motion,village-traversal}.test.js ghost-studio/test-firefight.mjs`. From `ridgeline/` run `npm run build:qa`, `node tests/preferences-browser.mjs` and `python3 tests/network-browser.py` for the controller, HUD and two-browser scenarios. With the native test runtime installed, run `node tests/network-live.mjs --direct --injury` for local WebRTC.

The [retreat trial](tests/injury.test.js) starts a lone commander on Regular facing alerted patrols at 25 m. After the first live hit, allow 10 ticks to react (one third of a second), sprint toward a wall about 6 m away for 34 ticks, drop prone and bandage for 90 ticks. Success requires survival, no active bleeding and full cover from every guard. The comparison trial keeps the commander exposed and stationary.

| Guards | Survived first hit | Reached cover and stabilized | Mean time until down if stationary |
| ---: | ---: | ---: | ---: |
| 1 | 40/40 | 36/40 | 8.78 s |
| 8 | 40/40 | 33/40 | 8.13 s |
| 32 | 40/40 | 31/40 | 8.15 s |

Every stationary run ended in a casualty within 20 seconds. None fell in the first four seconds. Another 20 runs with a scripted serious wound, movement to cover and a squad order all ended in stabilization. These are fixed-seed checks of one encounter. Spacing, terrain, weapons and difficulty can change the outcome.

In two Phase 2 AI-only Cinder Lane runs, seeds 47 and 48 ended in enemy holds after 4:11 and 8:13. The same seeds on Phase 1 ended after 2:17 and 2:30. Both revised runs remain shorter than the original city pacing goal. These two runs cannot establish a win rate. Replay with `node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 47 --rounds 2 --jobs 2 --seconds 2700` from `ridgeline/`.

## Historical Cinder Lane balance check before progressive aim

In 40 AI-only battles at Full suppression, the enemy won 30 (75%). All 40 ended with a two-minute hold. The shortest lasted 17:53 and the longest 24:34. These results fall within [Project Inferno’s target for battles without player squads](PROJECT_INFERNO_PART4.md#full-city-ai-trials). Both armies started with 40 soldiers. The map, reserves, reinforcement schedule and victory rules stayed the same.

| Battle seeds | Enemy wins before | Enemy wins with gunplay | Median time with gunplay |
| --- | ---: | ---: | ---: |
| 47–58 and 101–108 | 14 / 20 | 17 / 20 | 20:03 |
| 201–220 | 13 / 20 | 13 / 20 | 19:10 |

The first comparison uses the published Inferno results. For the second, both [Inferno at 7a7a592](https://github.com/JonReacher/Musings/commit/7a7a592f6ae2928eea1d044ae876c702e06d660c) and the integrated build ran on the same fresh seeds. Eight of those battles changed winners. The median duration fell from 22:10 to 19:10. Player orders and shooting can change these outcomes.

To repeat the simulation, run these commands from `ridgeline/` with Node 24. The 45-minute cutoff belongs to the test. A battle still in progress at that point counts as unfinished.

```sh
node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 47 --rounds 12 --jobs 3 --seconds 2700
node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 101 --rounds 8 --jobs 3 --seconds 2700
node tests/territory-trials.mjs --map missions/cinder-inferno.json --modes ai --seed 201 --rounds 20 --jobs 3 --seconds 2700
```
