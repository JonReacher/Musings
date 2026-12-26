# Xbox squad command design

[Controls and quick start](README.md#play-with-an-xbox-controller) · [Route planning](README.md#plan-a-route)

The common decision in Ghost Commander is “who should do what at the spot I’m looking at?” The field HUD answers that question before the button press. One click handles a common task, the wheel handles deliberate orders, and the map handles routes and timing. All three use the same pair selection.

## What informed the design

| Reference | Useful behavior | Choice in Ghost Commander |
|---|---|---|
| [Brothers in Arms: Hell’s Highway, Xbox 360 manual pp. 14–15](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Brothers_In_Arms_-_Hell-s_Highway_-_2008_-_Ubisoft.pdf#page=9) and [Eurogamer review](https://www.eurogamer.net/brothers-in-arms-hells-highway-review) | Pick a team directly, watch the order icon change with the target and release to commit. The reviewer also describes the cost of repurposing the aim trigger. | Direct left/right pair selection, a visible verb and range, and release-to-order on LB. LT and RT retain aim and fire in the field. |
| [Star Wars Republic Commando, Xbox manual pp. 8–11](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox/Manual/formated/Star_Wars_-_Republic_Commando_-_2005_-_LucasArts.pdf#page=6) and [GameSpot review](https://www.gamespot.com/reviews/star-wars-republic-commando-review/1900-6119250/) | One context command handles enemy focus, tasks and downed teammates. | Click RS for terrain movement, a medic, help at the scout, Focus fire or Watch. The prompt names the casualty or the action. Explicit orders remain on the wheel. |
| [Mass Effect 2, Xbox 360 manual pp. 7–8](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Mass_Effect_2_-_2010_-_Electronic_Arts.pdf#page=5) and [EA manual](https://store.steampowered.com/manual/24980) | Left and right address individual squadmates. A radial interface gives the player thinking time for targeted choices. | Left and right address pairs. Repeat a direction for all four. Optional quarter speed leaves solo combat visible. Co-op always runs in real time. |
| [Ghost Recon Advanced Warfighter 2, Xbox 360 manual pp. 12, 14](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Ghost_Recon_Advanced_Warfighter_2_-_2007_-_Ubisoft.pdf#page=8) | Cross-Com separates recipient, command and engagement rules. Tactical orders carry across views. | The same D-pad directions control recipients, fire rule and Hold/Regroup in the field and on the map. The wheel captures the current reticle or map position. |
| [Rainbow Six Vegas 2, Xbox 360 manual p. 4](https://www.gamesdatabase.org/Media/SYSTEM/Microsoft_Xbox_360/Manual/formated/Rainbow_Six_Vegas_2_-_2008_-_Ubisoft.pdf#page=4) and [Eurogamer review](https://www.eurogamer.net/tom-clancys-rainbow-six-vegas-2-review) | A stable set of D-pad actions complements contextual move and recovery orders. | Down stops the selection. When all living recipients are holding, down regroups them. Mark stays separate from attack. |
| [Full Spectrum Warrior, GameSpot review](https://www.gamespot.com/reviews/full-spectrum-warrior-review/1900-6099719/) | Placement feedback shows the result of a move before committing. | The map previews the destination, path or sector. Staged field markers show which pair is waiting and where. |

The Xbox accessibility guidelines on [input](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input), [additional cues](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) and [haptics](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-110-haptic-feedback) informed the tap alternative, digital navigation, text for unavailable actions, and independent vibration setting. The references describe control patterns. Ghost Commander retains its own command set, saved layouts, assets and simulation.

## What should feel different

- **One press for a known pair.** A diagonal crossing two D-pad contacts selects a recipient once. Release before changing the fire rule. The old cycle is available in Settings.
- **One click for the visible task.** Quick order uses a forgiving targeting cone without changing weapon aim. A protected fire rule or lack of a firing line changes a guard order to Watch. The host rechecks the decision, including when a staged quick order executes. A stale casualty or guard ID cannot silently target a different person.
- **Time to choose.** Tap LB, step with D-pad up/down and confirm with A. Centering the stick retains the highlight for as long as needed. In held mode, the two sticks independently choose the pair and the order. Separate engage/release thresholds and a small angular margin resist drift along slot boundaries. Center for longer than the brief spring return to cancel a highlighted direct order, or use B to back out.
- **One standby operation.** On the wheel, RB stages the highlighted eligible order for the selected recipients. A rejected staging gesture cannot execute a live order on LB release. A changed draft, failed path or wounded pair cannot destroy a staged plan. Y in the field executes both leaders’ staged orders. Partial results name the affected pairs.
- **One map for both sticks.** LS moves across the valley. RS takes over at 16% of that speed for small adjustments. Pressing LS starts a route and pressing RS undoes a stop. Held triggers and sticks must return to neutral after changing views, so a map gesture cannot fire a shot or start a sprint.
- **Multiple ways to confirm.** The wheel shows the target and who is available. Text, radio acknowledgments and optional short vibration distinguish selecting from sending. The field cards and map show the resulting assignment. Vibration depends on browser and device support.

## Verification

Run `npm test` and `npm run test:browser` from this directory. The command tests use the actual simulator, including an occlusion wall, a cooperative rescue and a downed teammate. The browser tests inject Xbox axes and button transitions through the Gamepad API and check the running game. Two connected tabs exchange real game packets over a local ordered queue. Co-op protocol 3 requires the same build on both ends because it carries the intent of quick orders, hold toggles and atomic staging.

### Hands-on controller checks

Use a standard Xbox pad for these checks. They cover thumb travel, vibration and physical stick return that simulated input cannot measure.

1. **From the ridge**, tap D-pad down to stop everyone. Tap left, aim along the trail and press RS once. Only Pair 1 should move. Tap right, then right again. The HUD should switch to Pair 2 and then all four.
2. **Open while turning.** Tilt the right stick to turn without clicking it, hold LB and center the stick. The wheel should have no inherited selection. Flick RS right and back, point down and release LB. On the default layout this orders Hold fire. Point at a visible guard and check that the prompt says Watch.
3. **Use only buttons.** Tap LB, then tap D-pad down to highlight the top slot. Wait a few seconds and press A. Repeat with B to cancel. With Always confirm enabled, releasing LB over a slot should leave it highlighted.
4. **Coordinate two pairs.** On the map, use X twice to plan, press RS to undo and add another stop. Open LB, highlight Move route and press RB. Stage an order for the other pair. Close the map and check the waiting assignments before pressing Y. Repeat with a partner executing from the other machine.
5. **Check recovery.** While selecting an order, press RT and cancel. Keep RT held. The rifle should fire only after release and a fresh press. Disconnect while pointing at a slot. Reconnect with the sticks centered and resume. No order should have been issued.
6. **Check feedback.** Compare Light, Strong and Off. On a supported device, an accepted command should feel stronger than a slot change. Confirm that turning vibration and radio off leaves the text and markers sufficient to give an order.
