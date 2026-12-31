# Xbox squad command design

[Quick start](README.md#play-with-an-xbox-controller) · [Weapon roster](ARMORY.md#weapon-roster) · [Squad field guide](SQUAD_SETUP.md) · [Route planning](README.md#plan-a-route)

This guide lists the default layout. Use **Settings → Bindings → Xbox** for primary and alternate buttons, combinations, Tap and Hold actions, and stick swaps for the field, map and menus. **Controls** shows the active layout. Assign **Show full HUD** for a quick look at all panels when using Simple or Off.

## Squad and Armory

Choose **Squad & armory** from the title screen. Use the D-pad or left stick to choose a soldier with up/down and a role with left/right. **X** cycles Engineer specialties. **RT** opens the selected soldier’s Armory.

| Action | Squad setup | Armory |
| --- | --- | --- |
| D-pad or left stick ↑ ↓ | Choose soldier | Preview item |
| D-pad or left stick ← → | Assign role | Choose weapon, fitting slot or presets |
| LB / RB | Apply to all / Reset squad | Previous / next tab |
| A | Done | Equip preview |
| B | Back | Exit inspection or return to setup |
| X | Cycle Engineer specialty | Open or close full inspection |
| Y | Undo last squad edit | Undo last Armory edit |
| RT | Open Armory | Zoom in |
| A in full inspection | — | Test the primary or sidearm on the range |
| D-pad down in full inspection | — | Switch between a selected part and its fitted view |
| D-pad up in full inspection | — | Flip the magnifier |
| Click the left stick in full inspection | — | Deploy or fold the bipod |
| Click the left stick in Presets | — | Save the equipped build |
| Press View twice in Presets | — | Remove the selected personal build |

Use **LB / RB** to move between **Primary**, **Sidearm**, **Gear** and **Enemy intel**. Equip a new firearm with **A** before choosing its attachments. Gear and Enemy intel are read-only. The [seven kits](SQUAD_SETUP.md#seven-kits) determine role equipment. Back in Squad setup, **LB** copies the full loadout to every soldier shown, including both weapons, attachments and finishes.

**Inspect a weapon.** Move the right stick to rotate, use LT / RT to zoom out or in, and click the right stick to reset. In full inspection the left stick pans. Try **Presets → Field patrol** on a Rifleman or Support primary, then press **X** and **D-pad up** to flip the magnifier. Press **B** once to return to the rack.

**Test fire.** Press **A** while inspecting a primary or sidearm. Hold **LT** to aim and use **RT** to fire. **X** reloads. Sierra Seca opens outdoors. Release LT and tap D-pad left or right for distance. Press A for paper or steel. Use RS to aim and click RS to center. Hold LB without LT and tap D-pad up / down for wind speed or left / right for direction. Hold LT to dial zero with up / down or windage with left / right. Use View for power. Menu opens the four-bench range lobby. RB switches between the desert and indoor ranges when playing solo. Click the left stick to crouch and brace a fitted bipod. **Y** gives you a fresh target. Press **B** to return to inspection. The preview leaves your equipped build and co-op readiness intact.

## Field shortcuts

| Action | Xbox |
| --- | --- |
| Draw the other firearm | Tap Y |
| Switch soldier | Double-tap Y |
| Execute staged orders | Release LT and hold Y for half a second |
| Change zero / windage on a scoped weapon | Hold LT and tap D-pad up / down or left / right |
| Change power on a variable sight | Hold LT and tap View |
| Change fire rule | Release LT and tap D-pad up |
| Raise binoculars | Release LT and hold D-pad up for half a second |
| Night vision / white-hot thermal / normal | Release LT and hold D-pad down for half a second |
| Hold position or regroup | Release LT and tap D-pad down |
| Lean without stepping | Hold LT + B and tilt LS left or right |
| Mount a fitted bipod | Stop at a flat waist-high ledge and hold LT |
| Brace away from cover | Crouch with B and stop moving |
| Vault low cover | A facing a barrier, sandbags, low wall or fence |
| Cycle ammunition and reload | Release LT and press X + Y together |
| Preview a hand grenade | Hold B |
| Choose a grenade | With the arc visible, tap D-pad left or right |
| Throw or cancel | Release B to throw, X to cancel |
| Reload | Release LT and tap X |
| Ready equipment | Release LT and hold X for 0.45 seconds |
| Use or stow equipment | RT to use, B or X to stow |

In the briefing, move to **Time of day** and press D-pad left or right to choose **Day** or **Night**. In co-op the host chooses the time. In the field, holding D-pad down changes only your view. At the Armory firing ranges, release LT and LB and tap D-pad down to cycle vision. With LT held, D-pad down still adjusts the zero on a scoped weapon.

The weapon display shows both firearms and their separate ammunition. A swap interrupts a reload. A scope power change stays with that soldier during the mission. On the map, **X** adds a waypoint. On the open field wheel, **X** edits the layout.

## First-person driving

Press **A** beside a jeep to board. Hold **RT** to accelerate and release it to brake. Hold **LT** to reverse. Steer with **LS**, look around with **RS** and press **A** again to dismount.

## Squad commands

The common decision in Ghost Commander is “who should do what at the spot I’m looking at?” The field HUD answers that question before the button press. One click handles a common task, the wheel handles deliberate orders, and the map handles routes and timing. All three use the same selection.

Press **D-pad left or right** to select an individual soldier in co-op. Alpha starts with Vega and Pike. Bravo starts with Vale and Knox. The names update when you switch soldiers. In solo play, left and right select Pair 1 and Pair 2. Repeat the selected direction to command everyone.

## What informed the design

| Reference | Useful behavior | Choice in Ghost Commander |
|---|---|---|
| [Brothers in Arms: Hell’s Highway, Xbox 360 manual pp. 14–15](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Brothers_In_Arms_-_Hell-s_Highway_-_2008_-_Ubisoft.pdf#page=9) and [Eurogamer review](https://www.eurogamer.net/brothers-in-arms-hells-highway-review) | Pick a team directly, watch the order icon change with the target and release to commit. The reviewer also describes the cost of repurposing the aim trigger. | Direct left/right pair selection, a visible verb and range, and release-to-order on LB. LT and RT retain aim and fire in the field. |
| [Star Wars Republic Commando, Xbox manual pp. 8–11](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox/Manual/formated/Star_Wars_-_Republic_Commando_-_2005_-_LucasArts.pdf#page=6) and [GameSpot review](https://www.gamespot.com/reviews/star-wars-republic-commando-review/1900-6119250/) | One context command handles enemy focus, tasks and downed teammates. | Click RS for terrain movement, a medic, help at the scout, Focus fire or Watch. The prompt names the casualty or the action. Explicit orders remain on the wheel. |
| [Mass Effect 2, Xbox 360 manual pp. 7–8](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Mass_Effect_2_-_2010_-_Electronic_Arts.pdf#page=5) and [EA manual](https://store.steampowered.com/manual/24980) | Left and right address individual squadmates. A radial interface gives the player thinking time for targeted choices. | Left and right select a soldier in co-op or a pair solo. Repeat a direction for everyone. Optional quarter speed leaves solo combat visible. Co-op always runs in real time. |
| [Ghost Recon Advanced Warfighter 2, Xbox 360 manual pp. 12, 14](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Ghost_Recon_Advanced_Warfighter_2_-_2007_-_Ubisoft.pdf#page=8) | Cross-Com separates recipient, command and engagement rules. Tactical orders carry across views. | Left and right select the same soldiers everywhere. Engagement on the map attaches a fire rule to a draft. In the field it changes the active order. |
| [Rainbow Six Vegas 2, Xbox 360 manual p. 4](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Rainbow_Six_Vegas_2_-_2008_-_Ubisoft.pdf#page=4) and [Eurogamer review](https://www.eurogamer.net/tom-clancys-rainbow-six-vegas-2-review) | A stable set of D-pad actions complements contextual move and recovery orders. | Down stops the selection. When all living recipients are holding, down regroups them. Mark stays separate from attack. |
| [Full Spectrum Warrior, GameSpot review](https://www.gamespot.com/reviews/full-spectrum-warrior-review/1900-6099719/) | Placement feedback shows the result of a move before committing. | The map previews routes, identifies recon stops and shows objective sightings. Staged field markers show which pair is waiting and where. |

The Xbox accessibility guidelines on [input](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input), [additional cues](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) and [haptics](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-110-haptic-feedback) informed the tap alternative, digital navigation, text for unavailable actions, and independent vibration setting. The references describe control patterns. Ghost Commander retains its own command set, saved layouts, assets and simulation.

## What should feel different

- **One press for a known pair.** With LT released, tap D-pad up to change the fire rule or hold for half a second to raise binoculars. A diagonal crossing two D-pad contacts selects a recipient once. Release before changing the fire rule. Pair cycling is available in Settings.
- **One click for the visible task.** RS performs a silent takedown while its prompt is visible. Otherwise quick order uses a forgiving targeting cone without changing weapon aim. A protected fire rule or lack of a firing line changes a guard order to Watch. The host rechecks the decision, including when a staged quick order executes. A stale casualty or guard ID cannot silently target a different person.
- **Time to choose.** Tap LB, step with D-pad up/down and confirm with A. Centering the stick retains the highlight for as long as needed. LS selects the order on every wheel. Use the D-pad to switch pairs without changing the highlighted sector. Separate engage/release thresholds and a small angular margin resist drift along slot boundaries. Center for longer than the brief spring return to cancel a highlighted direct order, or use B to back out.
- **One standby operation.** On the wheel, RB stages the highlighted eligible order for the selected recipients. A rejected staging gesture cannot execute a live order on LB release. A changed draft, failed path or wounded pair cannot destroy a staged plan. With LT released in the field, hold Y for half a second to execute both leaders’ staged orders. Tap Y to swap weapons or double-tap to switch soldiers. Partial results name the affected pairs.
- **Three planning menus.** Y cycles Movement, Engagement and Coordination. The fixed four-way controls keep each page in reach with LS. RS moves the cursor, LT reduces its speed to 16%, RT zooms and pressing RS undoes a stop. Held controls are isolated across views.
- **Predictable observation.** A routed pair can cross the map under Hold fire, scan at a recon stop and resume traveling. The pair reports guard counts and confirms objectives. Squadmates call out nearby contacts within 100 ft. A global alert cannot authorize an observing pair to shoot.
- **Numbered shots.** Hold LT to aim down sights and click LS to bind an ID to the selected soldiers. Clicking LS while moving forward without aiming starts a sprint. With one ID, every clear rifle shoots with you. With several, the squad reserves the target near your reticle and assigns one rifle to each remaining visible ID. You can mark up to three targets in co-op or five solo with a full squad. RB still marks a target. Roster order breaks ties. The host checks each shot again at trigger time, including whether a teammate or the scout has crossed the firing lane. A missed ID cannot start a sprint.
- **Multiple ways to confirm.** The wheel shows the target and who is available. Text, radio acknowledgments and optional short vibration distinguish selecting from sending. The field cards and map show the resulting assignment. Vibration depends on browser and device support.

## Verification

Run `npm test` and `npm run test:browser` from this directory. The command tests use the actual simulator, including an occlusion wall, a cooperative rescue and a downed teammate. The browser tests inject Xbox axes and button transitions through the Gamepad API and check the running game. Two connected tabs exchange real game packets over a local ordered queue. Co-op protocol 14 requires matching builds. The host shares both weapon builds, ammunition, the drawn weapon, sight movement and suppression settings alongside squad, mission and order state. The [direct WebRTC checks](README.md#build-and-measure) exercise guest equipment use, a volley, a switch to a squadmate and a casualty bleeding out.

### Hands-on controller checks

Use a standard Xbox pad for these checks. They cover thumb travel, vibration and physical stick return that simulated input cannot measure.

1. **From the ridge**, tap D-pad down to stop everyone. Tap left, aim along the trail and press RS once. Only Pair 1 should move. Tap right, then right again. The HUD should switch to Pair 2 and then all four.
2. **Open while moving.** Walk with LS, hold LB and center the stick. The wheel should have no inherited selection. Flick LS right and back, point down and release LB. On the default layout this orders Hold fire. Point at a visible guard and check that the prompt says Watch.
3. **Use only buttons.** Tap LB, then tap D-pad down to highlight the top slot. Wait a few seconds and press A. Repeat with B to cancel. With Always confirm enabled, releasing LB over a slot should leave it highlighted.
4. **Coordinate two pairs.** On the map, use X twice to plan, press RS to undo and add another stop. Add a recon stop with LS right and A. Press Y for Engagement, select Hold fire and press A. Press RB to stage the draft. Stage an order for the other pair. Close the map and check the waiting assignments before holding Y to execute. Repeat with a partner executing from the other machine.
5. **Check recovery.** While selecting an order, press RT and cancel. Keep RT held. The rifle should fire only after release and a fresh press. Disconnect while pointing at a slot. Reconnect with the sticks centered and resume. No order should have been issued.
6. **Check feedback.** Compare Light, Strong and Off. On a supported device, an accepted command should feel stronger than a slot change. Confirm that turning vibration and radio off leaves the text and markers sufficient to give an order.
7. **Check assignments.** Deploy Four Pines in Solo mission. Hold LT and click LS on each of the four sentries. Aim at the last sentry. Check that YOU # shows your target and the other three IDs appear once each beside the assigned shooters. Test removing one number, joining that ID from another pair and clearing just the selected pair. Fire once and check the previous fire rules return.
8. **Follow a recon route.** Plot a waypoint, a recon point and a final recon point. Check the countdown, return to the travel rule and final Defend only state. Tap RT to zoom and inspect a marker, then close the map with RT held. The rifle must remain silent.
9. **Coordinate a loadout.** Open Squad setup on both machines. Pick an Engineer with the D-pad and cycle specialties with X. Watch the selection move on the other screen. Press LB for three identical kits, Y to undo and RB to reset. Moving between soldiers keeps Ready. Changing a kit clears it.
10. **Try both launchers.** In Motor Pool, start with an Anti-vehicle Engineer. Assign Anti-armor to Pike. Release LT and hold X to raise the launcher, aim at the truck and press RT once. Keep RT held through the switch back to the primary. Check that its ammo count stays full. Order Pike to Suppress the armored carrier and check its status on both maps.
11. **Compare recoil.** Try the four issued primaries on Strong. Compare the HK MP7A2’s quick pulses with the M4A1, the M249 Para’s belt feed and the Mk 13 Mod 7’s bolt cycle. Release LT and tap X to reload and feel the magazine seat. Pause during the reload and check that vibration stops. Repeat with sound muted and then with vibration off.
12. **Check both controllers.** In co-op, stand apart and have each player fire into open ground. Only the shooter should feel recoil. Fire a launcher at a safe target closer to one player. That player should feel more of the blast. Try USB and Bluetooth if both are available.
13. **Inspect and equip.** With both players in the lobby and Bravo ready, open the Armory with RT. Browse the Rifleman’s optics. Preview the EOTech EXPS3 + G33, press X and flip it with D-pad up. Ready should stay intact. Press B and then A to equip it. The partner should see the confirmed change and Ready should clear.
14. **Check button combinations.** Deploy with that build. Hold LT, tap View and check the power changes between 1× and 3× while the fire rule stays put. Hold LT, press Y and release LT before Y. The same soldier should draw the pistol. Swap back and check both ammunition counts.
