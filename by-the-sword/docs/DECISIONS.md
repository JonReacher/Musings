# By The Sword · Decisions

**Current direction · [A replayable smithing sandbox](#2026-12-21--a-replayable-smithing-sandbox).** Start with the [design](GAME_DESIGN.md#sandbox-career) and [active roadmap](CAMPAIGN_ROADMAP.md#sandbox-development). Earlier entries document decisions at their original revisions. References to post-20 session numbers before this decision use the retired plan.

The original constraints at `0e2212c` below still apply.

| Choice | Reason |
| --- | --- |
| Prove the first interactions at River Gate. Aim for three workshops, with five as the ceiling. | Test whether players remember their work before investing in more rooms. |
| Keep one active workshop, illustrated conversations and player-icon travel on the Twelve Kingdoms map. | Keep first-person detail focused on smithing and reuse the atlas for travel. |
| Preserve automatic and named saves, existing inputs and Performance mode. | Players need to keep their careers and controls as the game evolves. Verify migration before changing paths or origins. |

For a new decision, append the date, choice, reason and affected files or tests. Mark any superseded decision and link its replacement. Keep proposals in the handoff until decided.

## 2026-12-19 · Follow the numbered roadmap

Start with 01 · Identity. Track one shared position across all topics so a new chat resumes unfinished checks without skipping a row. The optional Mara experiment moves to the first integrated pass in 10. See [session instructions](SESSIONS.md).

## 2026-12-19 · Keep the game on the Musings origin

Use `by-the-sword/` for the game and keep `makers-mark/index.html` as a forwarding page for bookmarks. Replace the history entry and carry the query and fragment through. The path shares browser storage with the old game, so retain `makers-career-v2`, `makers-slots-09` and legacy reads. A separate origin would require save transfer. See the [path check](../README.md#checking-a-path-change).

## 2026-12-19 · Keep the workshop separate from the career

Put station identities and desk tabs in [stations.ts](../stations.ts). Put their locations and available equipment in the [room definition](../riverGate.ts). Walking and journal routes can now follow a relocated bench without changing work rules or storing a second inventory. Suspend the room during inspection and release it on exit so a return to the bench keeps the same camera and controls. See the [moved Forge check](../workshop.browser.test.cjs).

## 2026-12-19 · Require a fresh press after a screen change

A dialog can focus its first button while the key that opened it is still down. [main.ts](../main.ts) blocks repeated confirmation and dismissal keys before they reach a new page control. Leave text editing, movement, angle adjustments and the release that lifts a blade intact. Keep the [action inventory](INPUT_ACTIONS.md) current as controls change. See the [focus and reload checks](../input.browser.test.cjs) and [hammer to heat transition](../hammer.browser.test.cjs).
## 2026-12-19 · Keep input edges across screens

Use one [Gamepad API poller](../gamepad.ts) for the entire page. Route presses to the current control or stage, preserving held state when a dialog takes focus. Require a neutral sample on reconnect so picking up the controller cannot confirm a save or start grinding. Interruption discards an incomplete contact. Keep the current challenge and save rules when returning from a bench.

Browsers own their native prompts, so controller users get [in-page text entry and confirmation](../pad-dialog.ts) with Cancel selected first for destructive actions. Both paths use the existing save functions. [The opening run](../gamepad.browser.test.cjs) verifies dispatch with simulated samples. Physical trigger feel requires hardware.

## 2026-12-19 · Match navigation to the visible menu

Use one layout for pointer, keyboard and controller. [Journal pages](../journal.ts) and [Forge categories](../atelier.ts) expose the same buttons on every device. Bumpers and Q/E select a category. Triggers and Z/C move between the related pages, parts, products or stock. Only include actions that can be safely browsed without accepting work, starting a journey or spending supplies. Keep the station available until the player leaves its desk.

See the [updated stick bindings](#2026-12-19--turn-weapons-while-browsing) for [spatial movement](../pad-focus.ts) and reading long pages. A visible row can change length when the window resizes or lose a disabled action. Use control positions and remember the column through a wide button. The atlas surface, workshop and timed challenges still own their analog controls. Verify the device changes in the [menu check](../menus.browser.test.cjs). The [desktop-only decision](#2026-12-19--design-for-desktop-only) supersedes the phone-width requirement.

## 2026-12-19 · Stop the secondary row at each end

The two pages are spatial destinations. LT and Z go left, RT and C go right. At an edge leave the section, focus and scroll position alone. Keep bumper cycling and continuous zoom in their own contexts. Hide the pointer and aim dot when controller input takes over. Use [painted assets](../textures/guild/) behind native controls so labels, keyboard access and grid geometry remain independent of the artwork.

## 2026-12-19 · Keep controls in Start and reserve the right stick for one task at a time

Keep the [bindings table](../start-menu.ts) one bumper press from Settings so the yard, work stages and map can use the full height of the screen. Keep the navigation cues on the rows they operate. Request fullscreen on the document root so the same canvas and dialog remain available across screen changes. Show a retry message if the browser requires a click or key.

The [direct rotation decision](#2026-12-19--turn-weapons-while-browsing) supersedes the stick-click toggle in Stock and inspection. The dark Forge board keeps the pale design legible and preserves the finished metal reveal.

## 2026-12-19 · Confirm header choices and Forge parts explicitly

In the yard, bumpers move the highlight across Workshop, Collection and Menu. Wait for A so a player can pass over Collection to reach Menu without entering a dialog. Inside a menu the bumpers still switch its categories. A nearby station uses A or RT and longer routes remain available from the journal or station pins.

A focused style is a browsing position. Only the chosen parts belong on the Forge drawing. This keeps an untouched plan empty when focus first lands on a blade or the pointer crosses a thumbnail.

## 2026-12-19 · Keep commission rewards independent of playback

[Delivery](../career.ts) grants standing and records the customer’s recommendation. Use those same results for the spoken promise. A fighter can lose with an excellent sword. A player who skips or replays the scene must receive the same outcome and payment.

[Commission fights](../commission-fights.ts) read the inspection geometry and existing archive details. Keep the experimental four measurements and alternate commissions in the [demo](../encounters/README.md) until the Forge can persist them through all work stages. This avoids treating the current abstract ratings as measured quantities or changing older saves. Check both routes in [Chromium](../encounters.browser.test.cjs).

## 2026-12-19 · Save the brief, the plan and the finished dimensions separately

This supersedes the estimate for new work in [the original playback decision](#2026-12-19--keep-commission-rewards-independent-of-playback). The rule that delivery owns all rewards stands. Keep the customer's parts and tactical request with the accepted brief. [Reserve](../workpiece.ts) an independent plan alongside the metal and challenges. Carry it and the finished values through Stock, delivery and Collection. Earlier work has no recorded plan, so its viewer keeps the rating conversion and its delivery keeps the original terms. These additions are optional within save version 14.

The existing stages tell the smith where the steel went. The anvil redistributes a fixed mass. The wheel changes mass, balance and inertia together, using only the final pass on each section. Temper determines how the edge holds up. Keep the original timing, retry cost and grading rules. Use the same dimensions for the blade in inspection and the fight. [Calibration](FORGE_TUNING.md) records the game approximations, limits and reproducible inputs.

## 2026-12-19 · Judge a commission independently of its owner’s victory

For a new measured fight order, keep the fee, trust and standing rules. Require the requested parts and the ability to carry out the requested move for a strong delivery to earn an introduction. Show a mismatch before the player spends the sword. A precise guard breaker still earns its price when Mara needed a fast return. A quick sword can earn her recommendation even when Beran wins.

Use a single capped adjustment to the fighters’ skill difference for the requested move. Extra points for choosing a preset or repeating stage penalties would obscure the difference between fit and execution. Preserve the tempo, models, venues and sound. The replay reads the recorded promise and award. A surviving scout reports a patrol death. See the [example fights](../forge-specs.test.ts) and [browser checks](../specs.browser.test.cjs).

## 2026-12-19 · Show the fighter’s response on delivery in Mara’s demo

A player testing `/last-crossing.html` wants to see the sword in use immediately. Open the [final](../commission-fights.ts) once the delivery is saved, through either delivery button. Give the fighter a line based on the [bout](../sword-bout.ts) and quote Mara’s archived verdict separately. She hired the smith and makes any recommendation. Her brother fought Beran. Keep Collection and regular career playback optional so revisiting a sword leaves the player in control.

Generate both [practice pages](../commission-demos.cjs) with the same game bundle. Use separate [session storage](../storage.ts) keys so refreshing preserves work in progress and a practice run cannot overwrite the regular career or named saves.

## 2026-12-19 · Keep the commission attached to the work

The [Commissions screen](../commission-board.ts) lists accepted work and unlocked offers separately. Keep the story gates for Osric, Mara and Iven in existing guided saves. [Superseded for new sandbox careers](#2026-12-21--a-replayable-smithing-sandbox). A player may take several different briefs once the career offers a choice. The customer and weapon family alone cannot identify a job, especially when Iven requests two swords. Assign a permanent letter ID on acceptance and check that ID before delivery or release. Give a village order first claim on its own eligible items. Selling one pays its stock price and keeps the request open.

Preserve complete [reserved groups](../commission-work.ts) while switching jobs. Restore the original stage, results, serial and spending. Checking every saved group prevents a switch from issuing free replacement metal. Store an unreserved draft on its own brief so the player can return to an unfinished design. In the yard, selecting work leaves the player in place. At the Forge, open the selected design or resume the stage. Keep ordinary station navigation separate from the customer’s instructions.

## 2026-12-19 · Derive planned inertia and keep a controller preset on Back

Length, mass and balance now determine a game estimate of rotational inertia. The [calibration](FORGE_TUNING.md) uses a family-specific mass distribution and distance to the hand. The wheel still removes metal at a specific radius. Keep that information and earlier saved measurements in the finished weapon. On the design sheet, pressing B after choosing a preset applies it. Explicit Cancel and Escape still restore the previous plan.

## 2026-12-19 · Match patrons to their place in early England

In this setting, only men serve as captains. [Lady Mara](GAME_DESIGN.md#2-a-commission-worth-remembering) pays for her brother’s retirement gift. He commands the river guard. Their family connection explains her introduction to Iven and keeps the buyer’s wishes distinct from the wearer’s duties. Apply the [role rule](GAME_DESIGN.md#roles-in-early-england) to authored and generated characters in the [campaign](CAMPAIGN_ROADMAP.md#first-playable-check).

## 2026-12-19 · Design for desktop only

Use the [desktop layout](GAME_DESIGN.md#desktop-only) to keep the workpiece, terms and actions legible together on a modest laptop. Test with keyboard and mouse, then with an Xbox controller. Existing touch controls and phone-sized test cases can stay, but phone playability is outside the [release checks](CAMPAIGN_ROADMAP.md#release-checks).

## 2026-12-19 · Turn weapons while browsing

Use the left stick or D-pad for menu focus. The right stick rotates a visible weapon immediately, so the smith can study the finish while browsing choices. B leaves the viewer in one press. Outside weapon views, the right stick scrolls long menus. Keep walking, map and timed controls in their own contexts.

In Stock, LT/RT still switch items. Hold X to zoom with the triggers or pan a close-up with the left stick. In the full viewer the triggers zoom directly. Wait for the left stick to center after panning so a release cannot move focus onto another item. See the [menu checks](../menus.browser.test.cjs) and [commission check](../gamepad.browser.test.cjs).

## 2026-12-19 · Keep B specific to the open dialog

Handle B for the [commission board](../commission-board.ts) and [Design specs](../specs-ui.ts) only when their own dialog is active. This lets the smith step back to the orders list or keep a selected preset in one press. The weapon viewer retains its immediate exit and both sticks remain available for simultaneous rotation and navigation.

## 2026-12-19 · Check the whole walk through the workshop

Two reachable grid points can straddle a doorpost. [Walking](../walking.ts) checks the full line against the floor and padded obstacles for both manual steps and station routes. Walk directly when possible. Otherwise keep the 16 cm grid, skip visible intermediate stops and round bends only where each new segment fits. If a slow frame would cut across a corner, stop at the last safe point for that frame. Reduce sideways head motion near edges so the camera clears the same opening.

The grid and the rounded turns have different point spacing. Measure [camera movement](../first.ts) and footsteps in metres along the route. Look 1.35 m ahead and turn toward the work surface over the last 1.8 m. A bench across a wall can be close in a straight line while still a long walk away. See the [yard checks](../yard.test.ts).

## 2026-12-19 · Keep the River Gate valley beyond the playable fence

The view out of the Forge needs an open strip of daylight. Keep the [six homes](../meadow.ts) off the routes and cluster trees at the two overlaps of the painted valley. Feather the painting across each overlap as well. A trunk can move clear of a join when the smith walks sideways. The closed gate explains where a cart would pass while [River Gate](../riverGate.ts) continues to define the walkable yard.

Use a common ground height for the slopes, footings, tree roots and grass. Ease the slope under each house, extend the masonry underground and surround it with shadow and planting. The [three house forms](../cottages.ts) reuse the village's material batches. The porch cottage carries most of the detail in the view from the gate.

Paint [wheel paths](../cart-roads.ts) into the existing ground texture alongside shadows. Red stores light, green stores wear and blue stores the wheel marks. Read the marks once when planting grass. Keep undistorted shadows anchored to the geometry while the [ground shader](../terrain.ts) varies the road edges. Drawing the marks on the soil avoids two surfaces competing at shallow angles. See the [matched views and check](river-gate/README.md).

## 2026-12-19 · Keep River Gate music separate from the workshop sounds

Use [two complete pieces and a stereo bird recording](../audio/README.md). One [music player](../soundtrack.ts) streams the current piece from the game after input. Opening the Forge or changing a design keeps the phrase going. Pause the player when the map or a commission film takes over sound, then resume from the same position. A hidden tab also pauses playback.

Run the birds through the existing [workshop audio context](../ambience.ts). Their level follows distance from the hearth, so the yard carries more birdsong and the benches leave room for the fire. A player can turn off music and still hear the birds, footsteps and trial cues. Store sound and music preferences through [the same storage adapter as graphics](../storage.ts) so changing careers keeps those choices and practice tabs stay isolated.

## 2026-12-19 · Loop both songs in one stream

The original recordings ended with several seconds of near silence. Overlap the ringing notes with the next piece and loop [one music file](../audio/README.md) so neither transition needs a new playback request. If playback pauses unexpectedly, [check again after 250 ms](../soundtrack.ts) and resume only while music is enabled, the tab is visible and no map or fight owns the sound. Scale each audible preset to 60% of its original gain so saved choices still work and the birds stay at their existing level.

## 2026-12-19 · Version the public game files by content

GitHub Pages served an older checked-in build after source changes. [publish.sh](../publish.sh) now rebuilds both files and updates their URLs in the release HTML using the first twelve characters of each file’s SHA-256 digest. Each URL changes only when its file changes. Keep the public path and storage keys stable so existing bookmarks and careers continue to work.

## 2026-12-19 · Publish from the existing Pages branch

Keep GitHub Pages on `main` at the repository root to preserve the domain, HTTPS and every project path. The [release workflow](../../.github/workflows/pages.yml) checks the game on each push. It stages only release outputs, skips an unchanged build and uses a fast-forward push. A newer merge takes priority. Check the Pages build for the target commit before requesting another build, since this repository can start one automatically even on a bot push.

## 2026-12-19 · Reveal River Gate after the first loaded frame

Keep the [title painting](../textures/title.webp) separate from the [live menu buttons](../title-screen.ts). Wait for the button fade before constructing the scene so a slow device can finish the animation. The [first-person view](../first.ts) waits for Three's loader, the journal sheets and fonts, draws the spawn view, then yields a frame before revealing it. Reduced motion removes the animation time while keeping the loading checks.

Use one [music player](../soundtrack.ts) across this transition. Keep the workshop inert until the painting clears so no footsteps, birds, menu tones, visitors or movement leak through. Start the play clock at entry. Preserve the existing autosave and named slot keys. Confirm replacement and wait for the new scene to render before writing the autosave. The existing Rest flow already asks for confirmation and selects a save. Let its own reload pass straight through to the chosen career.

## 2026-12-19 · Request fullscreen at career launch

Browsers generally require a recent user action to enter fullscreen. Make the request on the [final start or load action](../title-screen.ts) before the first fade. Opening the save picker or cancelling a dialog leaves the display alone. Let loading continue if the browser denies fullscreen or a controller supplies no activation. Respect manual exits and keep the [startup preference](../start-menu.ts) separate from the current display and the career.

## 2026-12-19 · Save proficiency when materials are reserved

Keep tier, possible grade and timing separate. [Reservation](../workpiece.ts) stores the current fraction of the mastered window on each challenge. Use that fraction and its version in the [anvil](../hammer.ts), [heat](../heat.ts) and [wheel](../grind.ts) dialogs and scorers. Missing timing means the original rules. A smith can set a commission aside, train on another job and return to the same paid challenge. The [save format](CAREER_INTERFACES.md#forge-stages-for-b-c-and-d) stays at version 14.

For the [first experiment](SKILL_AND_TIMING_BASELINE.md#session-09-proficiency), scale full credit in milliseconds. Compute both ends of gold from the accelerating arrow. Keep the novice bronze limits so a grade promotion cannot scrap a formerly usable quench. A fixed wheel speed lets players practice one lift rhythm. Keep the existing half-credit hammer limit and partial lift scoring. Scaling those penalties as well changed the length and mass of the [poor Counterattack control](FORGE_TUNING.md#repeatable-controls). The shortest full-credit windows still need a hardware playtest.

## 2026-12-19 · Use the first proficiency curve for daggers

The first playtest still produced a highly accurate novice longsword. Keep the familiar dagger timing and give new swords, axes, polearms and maces a [second curve](SKILL_AND_TIMING_BASELINE.md#harder-opening-for-longer-weapons). Halve the full-credit windows at unlock. Scale partial credit as well so a miss can affect measurements and grade. Accept the change to the poor Counterattack control. The safe quench band still protects recoverable work. Use a separate timing version so paid orders keep their original scoring after reload.

Measure training relative to the design requirement. Adding 88 levels puts the original novice timing at Smithing 100 on a Tier I sword and retains the extra challenge of later designs. Leave progression, XP and prices for a timed career playtest.

Advance the hammer at each zone’s target and preserve manual selection for corrections. The heat view uses the existing forged part in isolation. The wheel shows a 0–40° bevel over the original 0–100 input range. The side view and the oblique blade use the same angle. Only the player’s recorded turns and lift time affect the score. Sound, sparks and hammer motion are feedback.

## 2026-12-19 · River Gate music selection

Keep *The Bard’s Tale* first and follow it with *The Britons*, the player’s choice for a longer second piece. Match the recordings before mixing so existing volume preferences keep their meaning. Version the [score URL](../soundtrack.ts) when the audio changes so returning players hear the new mix. *The Britons* requires attribution under CC BY 4.0. Keep the artist, source, license and edits in the [Guide](../start-menu.ts), the MP3 metadata and the [recording notes](../audio/README.md).

## 2026-12-19 · River Gate rendering and input timing

Compare fixed cameras and a stocked rack before changing quality settings. The [performance review](PERFORMANCE_REVIEW.md) found substantial submission and allocation costs at identical detail. Batch parts with matching transforms and materials, retain normals across creases and keep mutable guard geometry separate from displayed copies. Share textures only when color space and sampling match. Dispose shared resources within their owning scene.

The weapon viewer, Stock and design drawings use the same model. Submit a stock image before restoring the live pose. Only the pixel transfer and encoding can continue after the pose changes. Drop superseded design requests and match late results by image identity. The journal limits outstanding reads so leaving Display does not queue an inventory's worth of work before the next walking frame.

Use event time for keyboard and click strikes, as for quenching. A delayed frame should not change the measured interval between strikes. A gamepad press is still sampled at the poll. Keep timing windows and save versions unchanged. Verify physical trigger latency and the frame target on native hardware.

## 2026-12-20 · Remember a recommendation and an unfinished visit

Use the archived referral for Iven’s first introduction. Trust, standing and even a winning fight can coexist with the wrong sword. They cannot tell us whether Mara wrote to him. Keep acceptance in the existing career transaction and use the [portrait](../conversation.ts) to present its terms. Both Iven and Nell can speak without an image or sound.

Save a pending visit in the same write as the [wagon’s arrival](../atlas/map.js). Rebuilding the journey list only restores geography. Answering Nell clears the pending visit. A later conversation can reopen her existing Woolford counter without creating a second journey, a new reward or a workshop.

## 2026-12-20 · Let the conversation reveal the work

**Art direction superseded by [12 portrait sheets](#2026-12-26--12-portrait-sheets).** The conversation decisions still apply.

The player chose the sculpted 3D portrait sample for Iven and Nell. Use the same approach for later still portraits. The journal and board should introduce Iven, credit Lady Mara when the archive supports it and let him describe the job himself. An accepted letter keeps the details for reference.

Let Iven inspect the sword once at handover. Save his praise for the successful patrol report. Reading or skipping the report cannot change the settlement. Keep the full technical diagnosis in inspection. For the [apprenticeship proposal](GAME_DESIGN.md#river-gate-apprenticeship), let an honest week of tool work and a few dagger sales establish the smith before offering a sword commission. Specific days and quantities need playtesting.

## 2026-12-20 · Let the master teach the first improvements

The player endorsed the slower opening. Have [the master blacksmith](GAME_DESIGN.md#the-master-blacksmith) assign occasional work, tease the apprentice in private and give them more say as customers learn their name. Make his demonstrations the source of the [first lasting improvements](GAME_DESIGN.md#the-first-skill-upgrades). The size of each timing change needs testing. A player should be able to explain who taught them and feel the difference on the next piece.

Write each speaker around a private concern and something they can observe. Iven sets the [visual standard](GAME_DESIGN.md#meeting-someone) across the cast. The current merchant portrait drifted toward photographic detail. Keep Nell’s scales and Lady Mara’s family story distinct. The guide includes a proposed study for Nell. Her playable portrait awaits a separate art decision.

## 2026-12-20 · Nell at the Woolford market

The player approved [Nell’s revised portrait](../textures/portraits/nell.webp). Use that same image in the game and the guide. Her sculpted curls, simpler facial planes and knowing expression carry Iven’s style into a different role. Keep his portrait unchanged.

## 2026-12-20 · The master’s hammer and Mara’s letter

Use the [approved portraits](GAME_DESIGN.md#meeting-someone) in the shared conversation window. Let the player ask the master for advice between tasks so he can react to the work without interrupting a timed strike. His first appearance leaves the career rules intact. The slower opening and skill lessons need a separate playtest.

Give Lady Mara the same chance to speak as Iven. The invitation can name a buyer who actually recommended the smith. Leave the details and price for the conversation. Reviewing the offer leaves the deadline, deposit and supplies untouched.

## 2026-12-20 · Earn the right to negotiate

Use standing with the buyer’s group to unlock [price negotiation](GAME_DESIGN.md#negotiating-a-sale). Raising the price raises the minimum acceptable quality. Keep the original offer available until agreement so the player can weigh a certain sale against the time and cost of better work.

## 2026-12-20 · Name special swords at the forge

Rank the [60 names](SPECIAL_SWORDS.md) by preciousness and reserve Excalibur for a High King. Give the name to the individual blade when it is made. This lets a player recognize their work after a change of owner while leaving its reputation to events in that career.

## 2026-12-20 · A successful delivery can leave a sword unnamed

Apply the [naming rules](GAME_DESIGN.md#when-a-sword-earns-a-name) at the first handover. A buyer may care most about the finish. To earn a name, the smith must make a Masterwork for a significant patron’s special commission and score at least 90 in every stage. That preserves the buyer’s terms while recognizing the whole blade. Use each name once per career so later letters, repairs and changes of owner point to the same sword.

## 2026-12-20 · Vary the hammer and soften the footsteps

Use the player’s two [forge recordings](../audio/README.md#hammer-and-footsteps), A from the Lokomo anvil and F from Molenbeek. Choose the first sound at random for each sequence, then alternate so adjacent strikes differ. Small pitch changes keep repeated blows in the same zone varied. Keep sound selection independent of scoring and preserve the quieter walking mix by halving the gain of the ten boot sounds alone.

## 2026-12-20 · Match the quench to the piece and the wheel to contact

Use [Q1](../audio/quench-knife.wav) for daggers and spearheads. Both current polearm styles, leaf and winged, are spears. All other weapons use [Q4](../audio/quench-metal.wav). Keep the failure cue if the smith runs out of time without quenching.

Start [G2](../audio/grindstone.wav) when the steel touches the wheel. Repeat the steady part of the recording so a long hold sounds like one pass. Lift, interruption or setting the piece aside ends contact immediately, even if the recording is still loading. Only an actual new contact should play the opening scrape again.

## 2026-12-20 · Provenance

Freeze the occasion on acceptance. Use the signed item as the versioned design and record its original commission separately from the releasable reservation. This keeps an old letter or a resale from rewriting the maker’s history. Retain the title for referrals. Use each rank once, within its group, leaving Excalibur unused.

## 2026-12-20 · Materials

The [supply update](#paid-supplies-and-travel) supersedes free salvage and remote delivery.

Use a cheaper local billet and a faster delivery from Wulfhamstead. Both must work for the same Tier I recipe. Keep ordinary bars and free salvage available. Separate bundle counts preserve the lot indices for nails and horseshoes.

## 2026-12-20 · Build a set

Reserve existing signed stock by ID. Allow different grips with a shared guard or pommel. Unlinking a commission and dismantling a set are independent. Block individual disposal at the claim boundary as well as in the menus.

## 2026-12-20 · Sell a set

Use four local standing for a 10% increase and require Fine on both pieces. Aldith pays a quarter extra for matching guards on unsolicited offers. Iven pays the individual sum for consistency. A separate fixed 100 or 110 silver pair commission freezes terms without competing for the selected forge letter. Keep set receipts out of individual referrals and court progress.

## 2026-12-20 · Fit and rework

A deferred pass uses the same three recorded passes, timing settings and skill ceiling as an immediate retry. Apply the result on lift, even when worse. Either path consumes the one retry and caps improvement at 12. Omit the action on older stock without pass evidence. A late piece retains its scores and grade.

## 2026-12-20 · Consistent item records

List a weapon by its saved ID. An older receipt without an ID stays unnumbered because its position in Collection can coincide with another weapon’s ID. Use the same finished mass in Stock, Matched sets and sale quotes. The appraisal weight remains available for daggers and older items without measurements.

## 2026-12-20 · Wren, Nell and the wharf

Give [Wren](../contact-ui.ts) a reason to remember a guard before she buys anything. A private demonstration changes only her trust. The player can keep the dagger. Her one immediate pair offer uses two finished stock IDs and an explicit premium. It avoids leaving a reservation behind when the player chooses Later. Only free stock is eligible. A named set must be dismantled before Wren can buy its members. Her private sale now uses the same deal counter and Collection entries as other pairs while leaving public standing and Aldith’s terms alone.

Either buyer can introduce the [iron merchant](../contacts.ts). Keep the first introduction, mark one town and check stock and funds separately on each visit. Two ordinary market days give players a path even when they keep the pair. Both sellers use the current material slots so an introduction never becomes a requirement for forging. The prices, premium and daily limits are playtest values.

## 2026-12-20 · News follows the shop clock

Resolve [the duel](../sword-bout.ts) once for the letter at handover and apply its public consequence six shop hours later. A saved outcome keeps the letter independent of when the player watches the film. The watch can gain or lose one point of River Gate standing. Keep the original delivery terms, trust and payment intact. The [matching order](../patrol.test.ts) uses the sold sword’s actual fittings, even when Iven originally requested something else. Preserve Tide Line for anyone who makes the matching sword first.

## 2026-12-20 · Wulfric at the wharf

The owner chose a male iron merchant for Hrafnaburh, asked for direct eye contact and approved the final portraits of Wren and Wulfric. [Wulfric](GAME_DESIGN.md#meeting-someone) holds up the two iron bars and looks straight at the player. Vary the gaze across the cast so the speakers have different poses. Keep Iven as the reference for the sculpted style.

Both routes still introduce the same supplier. The [saved introduction](CAREER_INTERFACES.md) records the source of the referral and the game stores the last purchase separately. Changing the merchant’s name and portrait leaves both records intact.

The two bars at Wulfric’s stall go into ordinary stock. Reserve the word “billet” in the trading interface for the single regional bundle that replaces two bars at the Forge. The same Tier I design can use either supply.

## 2026-12-20 · Session 19 · Earning the first commission

[Superseded as a mandatory opening](#2026-12-21--a-replayable-smithing-sandbox). Retain this behavior for guided saves.

The [guided opening](#guided-opening) supersedes the lesson schedule and completion rules below.

Start new games with the master’s good hammer, an empty order book, zero silver and zero renown. Make the nail batch and its first payment part of [First Morning](../apprentice-ui.ts). The sale belongs to the shop. Give the apprentice room to spend the rest of the day. The first two lessons can wait for a quiet moment. Grant each improvement on trying it once, keep the earlier timing on paid work and leave skill, quality and costs alone.

[Track the actual work](../apprenticeship.ts) alongside the shop calendar. Three days of personal tool work, including horseshoes, open dagger practice from day eight. The first public sale of a Common or better dagger earns one renown. Keep the sold mark and physical ID. Finish two practice daggers before Osric asks for one. His first on-time knife earns the trust Mara needs. An early stock sword still gets the master’s private reaction. The [supply update](#paid-supplies-and-travel) retires the previous replacement on a lost quench.

Use one outstanding invitation through First Light. A refusal or handover leaves at least three game days before another approach. Keep Edwin’s four shoes separate from the large village orders. Hold those orders and Aldith’s commission until the First Light delivery so the board and journal agree. Keep ordinary stock sales, Wren’s private trade and salvage available. The dates, nine-silver stable payment and five-level timing step are [playtest values](../apprenticeship.test.ts). Preserve the existing rules on saves without the apprenticeship record.

## 2026-12-20 · The master at the bench

The [guided opening](#guided-opening) supersedes the lesson schedule and completion rules below.

Keep the [master’s portrait](GAME_DESIGN.md#the-master-blacksmith) beside the timing bar so the apprentice can see who is giving the instruction. Choose the reply and the expression from the same attempt. A miss still teaches the move. Keep the same tool for the demonstration and both reactions. The end of the short dagger grip sits inside the master’s fist. Showing a second piece below it made the grip look broken. If a pose fails to load, try his original portrait and then keep the lesson playable with text alone.

## 2026-12-20 · Teach each move at its station

The [guided opening](#guided-opening) supersedes the lesson schedule and completion rules below.

Give the apprentice the career [anvil](../hammer-ui.ts) and [wheel](../grind-ui.ts) from the first attempt. A separate timing strip hid the choice of zone and let the player lift without learning to hold a bevel. The master asks for one base strike or one base pass. All sections stay visible so the next step on a paid blade looks familiar. Start with the angle on a still wheel and enable Contact once aligned. Use the normal drift, timing windows and scoring for a plain dagger at that skill with the lesson applied.

Offer the wheel as soon as dagger practice opens so a novice can try the whole motion before spending iron. Allow free retries on scrap. Completing the first attempt still gives the one timing improvement even when the master corrects the player. Repeating the lesson never advances the calendar or the skill curve.

## 2026-12-20 · A complete first dagger

The [guided opening](#guided-opening) supersedes the lesson schedule and completion rules below.

Require one attempt on scrap at each of the three career stations before an apprentice reserves the first dagger. A miss gives the master something to teach. A timeout without a plunge does not demonstrate the second action. Let the player defer a lesson, return to their selected parts and choose when to pay for the dagger. Keep the earlier rules for careers without an apprenticeship record and let smiths with a finished or lost first dagger opt into the new lesson.

Use the same [heat treatment](../heat.ts) viewer, controls, timing, scoring and sound on scrap. The existing dagger poses let the master respond while the player can still see the stopped marker. The quench lesson gives the same five-level timing step as the other two lessons, only on future work. Keep the bronze limits and paid reservations unchanged.

Let the apprentice ask about the entire job through [From ore to sale](../apprentice-ui.ts). Daily work, sourcing, design and selling already use their normal workshop controls. The master can explain those choices against live stock and skill without turning every sale into a tutorial.

## Guided opening

The [opening playtest plan](#2026-12-22--opening-playtest-sessions) supersedes the proposed sleep schedule below for future work.

**2026-12-20.** The first playthrough jumped from Osric’s payment to a grip correction before the player had swung the hammer. Return to the workshop after that sale and name Osric as the miller when he places the order. Use the usual [Tools costs](../shift.ts) to set the starting stamina for three batches of nails and four shoes. Walk to Rest, learn to make charcoal with real supplies, then meet the master at the anvil. Sleep again before heat treatment and grinding. The [workshop task](../workshop.ts) and journal share one instruction so the player can walk or follow a route.

Keep the [master and feedback](../station-lesson.ts) beside the stopped result. Require full credit in each of the three anvil zones, gold on the quench and a steady bevel with a gold lift in all three wheel sections. Save each success so a mistake costs only the current section. The [browser playthrough](../apprenticeship.browser.test.cjs) checks retries and both sleeps. Completed lessons remain available for voluntary practice. Retain previous awards and the original terms of paid work.

## Forge costs and recipe book

**2026-12-20.** The owner set the Tier I costs at two bars and 40 stamina for daggers and polearms, three and 60 for axes and maces, and four and 80 for swords. The highest part tier changes the metal and adds 10 stamina per tier above I. Keep one charcoal per piece and the original relative effort of the three stages. Charge 40% at the hammer and 30% each at the quench and wheel. This keeps failure and the optional half-price grind pass proportional. Keep saved stages intact.

Read [costs](../smithy.ts) in the journal, the Forge and the reservation checks. Use the same refining quantities and perks in the [book](../recipe-book.ts) and at Refine. A regional billet still represents two bars, leaving a balance on heavier weapons. The [supply update](#paid-supplies-and-travel) supersedes the original commission and retry grants. Wulfric still sells two bars a day.

## Paid supplies and travel

**2026-12-20.** The owner wants silver to buy materials and save time. Keep the [forge costs](#forge-costs-and-recipe-book) from `e9b2db1`. Only the teaching ore and wood come with a new career. Preserve existing inventory and silver deposits. End daily salvage, free wood gathering and all commission and retry supplies. Replace the old recovery grant with a deliberate [foraging trip](../supplies.ts) for one dagger’s shortfall. The six-hour duration is a playtest value.

Use the unmodified Tier I sword recipe twice to size weekly Acworth stock. Charge ore, scrap and regional metal against the same local allowance so changing form cannot increase the metal supply. Price two wrought bars at three silver including purchased fuel on either ordinary route. Quote the price at every purchase. Mira reserves the same stock and cash on assignment to prevent double spending. [Simulations](../supplies.test.ts) cover the two swords, day eight, an empty purse and a cancelled pickup.

Charge every [journey](../atlas/map.js) once at arrival, including a skipped animation. Start with three minutes per road mile and one [market basket](../market.ts) per completed visit so buying beyond the allowance takes real game time. Retain the player’s independent travel. The [staff plan](GAME_DESIGN.md#paid-assistants-and-trade-routes) requires a horse for each traveling worker and a wagon above three weapons, with separate queues and transport reservations so hiring several people pays off.

## 2026-12-20 · Six workshop assistants

The owner requested five hires alongside Mira and one [Assistants roster](../assistant-roster.ts) for checking work, hiring and firing. Keep Commissions beside Workshop. Put Assistants immediately before Collection. Trade and Staff open the roster so each hiring action uses the same price and saving rules. Reuse the Staff production pages for assigning work.

Use Mira’s 30 silver fee and 4 silver daily wage as playtest values for each worker. Give each person separate stamina, general Smithing experience, debt and a queue. Keep [Mira’s saved fields](CAREER_INTERFACES.md#assistant-records) in place to preserve older careers. Advance the queues together and put graded output into inventory in finish order. Use roster order for ties and for paying a short purse. Show the daily total before the player sleeps.

Require payment of arrears and an empty queue before confirming dismissal. This protects reserved goods and earned wages. Retain experience and stamina so rehiring cannot reset fatigue. The six occupations give each portrait a background. Keep specialist training, master patterns, shared bench limits and account reconciliation in [Sessions 26–28](CAMPAIGN_ROADMAP.md#2631--staff-trade-and-politics).

## 2026-12-21 · Assistant trade trips

The owner wants all six assistants to travel and trade regardless of occupation. Give the smith control of the destination and exact goods on every [trip](GAME_DESIGN.md#assistant-trade-trips). Keep public stock sales separate from commissions, gifts and set deals. Use actual tool grades and weapon IDs so a trip cannot also leave those goods available for another sale.

Start the workshop with zero horses and wagons. The owner wants each purchased at Trade. Keep the smith’s map marker independent so an existing journey never grants free transport or loses its place. A free horse is required for every assistant trip. Count each leg separately because an assistant sells the outbound load before collecting the return load. Derive availability from the [saved queue heads](CAREER_INTERFACES.md#trade-trips) so a reload cannot free a horse twice.

Use 40 silver per horse and 25 per wagon, with two or ten lots per leg, as playtest values. Prepay purchases at dispatch to reserve supplier stock once. Bring back goods and sale proceeds on the workshop clock. Process returns through midnight before paying wages so sleeping and working in small steps agree. Keep these returns guaranteed as the comparison for [financed cargo in Session 29](CAMPAIGN_ROADMAP.md#2631--staff-trade-and-politics).

## 2026-12-21 · Combining assistant trips and paid supplies

Use the [weekly supply rules](#paid-supplies-and-travel) and [road clock](../atlas/roads.ts) from `main` for all six assistants. Keep local collection in Staff available without a horse. Replace new free wood gathering with paid pickups. Already booked woodlot jobs can finish. A local mixed order and personal purchases draw from the same metal and fuel allowances.

Use two lots for ordinary and mixed loads. The [three-weapon rule](GAME_DESIGN.md#paid-assistants-and-trade-routes) applies to a leg carrying weapons alone, including worn daggers bought for scrap. Four weapons need a wagon. An assistant uses their own trip for supplier eligibility. Keep the smith’s last visit intact while sharing the daily lot and introduction history. This preserves the price, stock and timing choices on both routes.

## 2026-12-21 · The mill knife and the ferry rope

[Superseded as a route to mandatory departure](#2026-12-21--a-replayable-smithing-sandbox). Preserve the decisions and evidence already recorded.

The master saw Osric pay. Let him dispute the reeve’s accusation on the strength of [that handover](../incident.ts). The earlier public knife earned the invitation and may have been sold by a rider. The commissioned knife may have come straight from Stock. Follow the physical ID, order and deal on the receipt to identify it. The first new payment counts even when late, so a second chance to win trust cannot change the evidence.

Give the smith one bundle and time to decide. As playtest terms, the master will lend his hammer for eight silver after the first sale away. Carrying the mill tallies earns Osric’s help. One ore and three charcoal from the smith’s own stock cover a plain dagger. Show these costs before commitment and preserve the [chosen terms](CAREER_INTERFACES.md#session-20--the-disputed-sale) in the career. The choice should never take supplies needed for the next sword or spend wages while the smith still works at River Gate.

Keep departure in the [test fixture](../campaign-fixture.ts) until the second workshop and a path back from minimal supplies work. A load failure needs a recoverable snapshot, including prepaid goods and workers on the road. The [simulation](../incident.test.ts) compares the same crew’s next morning with and without a departure.

## 2026-12-21 · The first weapon

The [opening playtest plan](#2026-12-22--opening-playtest-sessions) revises the first dagger requirements below. Keep the station controls and scoring.

Count Strike and Quench at press time. Releasing a held button can land much later and can hit the next action if the lesson changes under the pointer. Use actual browser capture for continuous turning. With the cursor free, hovering over workshop controls leaves the view still. A refused capture leaves drag and keyboard turning available.

A student following the master’s starting angles should be able to finish the pass at 50 without steering. The wheel drifts 4.8° by then. Use the same [bands](../grind.ts) to draw and judge the whole pass. Gold now covers 16–24° and doubles the Lift interval on new work. Bronze reaches 14–26° and extends Lift by six gauge units on either side. Passing in bronze lets the student move on and leaves room for a finer paid edge. Save the wheel setting with each new reservation so old work and rework keep their original scores.

The first weapon keeps its existing gates in guided play. See the [sandbox decision](#2026-12-21--a-replayable-smithing-sandbox) for new careers. Show the [master’s next task](../apprentice-ui.ts) and the remaining conditions together in the workshop. Read inventory, tool days, lessons and the calendar again after transactions and reloads. Inventory and Stock use the existing graded batches so a sale, delivery or staff reservation changes the same supply. Present billets as a choice of iron from stock. A town name alone looks like a travel button.

Make personal supply trips possible at the same ordinary markets that staff use. Separate the trade button from the one-time greeting so dismissing a conversation cannot strand the player. Keep one mixed basket per arrival, Acworth’s weekly stock, Nell’s regional billet and the supplier introductions separate.

## 2026-12-21 · A replayable smithing sandbox

The owner wants the pleasure of making a sword by hand to sustain a whole career. A fixed sequence risks feeling stale on the next playthrough. Give the smith freedom to build a reputation in several regions, work for noble or infamous customers and use a fortune to pursue more ambitious work. A lifelong local smith remains viable.

**Supersedes the old campaign order after Session 20.** Start with [21 · Freedom at River Gate](CAMPAIGN_ROADMAP.md#sandbox-development). Make guidance optional in the sandbox. End compulsory story progression and relocation. Retain voices, relationships, workshops as opportunities, and the behavior of existing careers. Preserve recorded evidence and leave the departure fixture isolated.

Prototype [15 recurring customers](GAME_DESIGN.md#customers-and-introductions) before growing toward 100 with four contacts each. Keep older relationships useful for later referrals and repeat work. Let changing ownership, independent decisions, regional trade and access to capital affect what a smith can make next. The numbers and composition of contacts are tuning targets.

Compare [diverging choices and repeat play](GAME_DESIGN.md#replayability-tests) before expanding the roster and again in a wealthy career. The [interface plan](CAREER_INTERFACES.md#sandbox-interfaces) describes continuity and evidence to verify. This decision changes the plan alone.

## 2026-12-21 · Freedom at River Gate

Keep the two starts explicit. [Work independently](../new-career.ts) receives the same six ore and two hardwood once, with a full shift. Personal Smithing 5 earns the right to sign even for a smith who never made nails. Let every scrap lesson stand on its own. A saved success can change a future timing window. Walking away confers no award. A novice can forage for enough ore to make tools even if the last ore went into bars. This keeps recovery possible before the smith can forge a weapon.

Keep [the apprenticeship](../apprenticeship.ts) as an opt-in guided career. Preserve its requirements and incident. Older careers with neither record retain their access. Making the absence of an apprenticeship imply independence would change the order book on existing saves.

Open with two plausible sales for the same knife. Osric offers a deposit, easier terms and River Gate standing. Nell offers more for good grinding, pays on delivery and builds Woolford standing. A local smith can instead earn a living from stock. Sword orders can come from craft or standing, and Iven considers his own trust for parade work. [Show the reason](../commission-board.ts) and keep recommendations tied to real deliveries. Declining a brief buys three quiet days for that request alone, using the guided interval without blocking unrelated work. This limited comparison uses existing customers. Test the seeded network separately in Session 22.

## 2026-12-21 · Fifteen customers

Place the [first fifteen buyers](../customers.ts) in three markets with enough people for two local acquaintances each. Keep ten familiar IDs, including Aldith’s existing `collector` ID. Add Wyn and Ulf at Woolford, and Cenric, Sæwyn and Leof at the Wharf. The court, guild and estate retain their existing orders outside this sample. A working relationship stays fixed alongside the local ties. The fourth contact crosses regions and varies with the world, as do spending limits and the parts a buyer would pay extra for. Save the actual choices so tuning the next world cannot redraw a current one.

Use [loose stock](../customer-trade.ts) for the first test. The smith can choose a fitting and a customer without taking a letter or accepting a deadline. A small purse can limit the value of chasing a better grade. The player can keep the work instead. One purchase per person gives a clear stopping point for the comparison. A dated sale can tell the smith which blade to make before the journey. Keep the buyer’s hint separate from permission to trade, supplier introductions, witnessed recommendations and repeat business.

The network belongs to independent careers. Use a common starting world for older independent saves without a seed so restoring a named branch cannot reroll the market. Preserve the guided visits, old order terms, private sales and trips. The [comparisons](../customers.test.ts) show that a choice of fitting can change the best buyer, and a choice of buyer can change what the smith learns. Test these incentives with players before expanding the cast.

## 2026-12-21 · Word of mouth

Let the smith [choose whom to ask](../customer-book.ts). Reading a taste hint stays free. A willing buyer can speak once per day, so securing a new outlet for an axe can mean waiting until tomorrow to reach a sword buyer. An earlier customer can still help after a newer acquaintance runs out of leads. Choosing a particular contact and knowing what that person values gives the smith a reason to aim for more than the immediate sale bonus.

Use the [original piece](../referrals.ts) as evidence. The buyer needs 75 in the stage they care about. Require 75 in the contact’s stage as well, raised to 90 for the distant tie. These are starting values for playtesting, drawn from the existing strong and excellent thresholds. Respect private purchases, commission verdicts and the patrol result. Neither regional standing nor the sight of a name proves someone can vouch.

A recommendation opens one existing stock purchase. Keep the source, time and deal of every endorsement with that invitation. Declining closes the invitation and preserves independent ways to trade. Closing it after a sale uses the existing work records, so no second payment or invented trust is possible. Wulfric can buy from the smith without agreeing to supply iron. Keep past customers available for later repeat business.

## 2026-12-21 · Requests and repeat work

Make the buyer’s favorite detail and stage a choice for the smith. A [stock offer](../customer-trade.ts) rewards either preference. A fixed request needs both and can pay more for a carefully made Common piece. Start the fee at the existing Fine Tier I value plus the two bonuses. An excellent example raises the minimum from 75 to 90 and adds six silver where the purse allows. A recommendation can therefore make the work harder. Let players compare actual pieces, release the agreement, rework an edge or sell elsewhere.

Keep requests in the [customer book](../customer-book.ts). The smith can satisfy one from free stock, so taking a letter, reserving materials, taking a deposit or promising a date would add pressure to an optional choice. Copy the accepted terms and keep the agreed money and fittings through both save paths. Use the familiar three-day refusal interval for this request alone.

Keep the first receipt in place for older saves and earlier introductions. Let the buyer return the next morning with their other purpose. If the previous piece already meets that preference, ask for a visible difference based on the piece itself. This keeps a single design from satisfying successive requests. Two purposes per person and a one-day turnaround are starting points for playtesting. Check whether people recognize why an old buyer returned and whether they still want to make the next weapon by hand.

## 2026-12-21 · A blade changes hands

Give the smith a reason to remember who bought a sword. An owner willing to sell can receive a bid through [Collection](../ownership-ui.ts). Leave it alone and the owner keeps the weapon. Arrange the sale and the buyer may pay the smith for a second sword. A working sword reaches people the owner knows. A name earned on a special commission can carry a design beyond that circle. Use the actual fitting, workmanship, spending money and current need to distinguish interest from a guaranteed follow-up.

Keep [the transfer](../ownership.ts) separate from the smith’s receipt. The payer, first owner and later owner can be three people, as with Lady Mara’s retirement gift. One dated entry moves ownership and accounts for both sides of the resale. A second copy of the weapon in Collection would obscure its identity and risk counting the original deal twice. Keep other customers’ trust, introductions and the smith’s pay unchanged.

Limit this step to one resale per sword. A buyer has a separate purse for second-hand trade so one bid can rule out a later purchase without reducing a promised commission fee. Test the prices and the scope of named swords’ reach with players. Keep the [matching request](../customer-trade.ts) voluntary and specific to that transfer. The four part choices give the smith a clear design to follow. The smith still chooses how to balance the blade and how to earn the finish. Passing on this opportunity restores ordinary work without undoing the new ownership.

## 2026-12-21 · Regional markets

Judge similarity by weapon family and the first visible part. Putting a flax grip on the fourth straight dagger still leaves the town full of straight daggers. Changing the blade gives the smith a real alternative. Opposite tastes drawn from the saved seed let the best route change across careers. Let each sale age out in seven days so a week boundary cannot instantly clear a glut. Keep the stock value as a floor, protect agreed prices and leave private buyers outside the public tally.

Let the traders [buy at River Gate](../regional-markets.ts) so a smith can export without hiring a rider or leaving the workshop. The wagon takes freight out of the offer. It takes a day off each week. This tests a visible closure and a local fallback while keeping personal journeys, prepaid cargo and gifts intact. The ordinary quick sale is still available when the smith cannot spare half an hour.

Give Wulfhamstead’s cloth trade more fuel and less metal than Acworth. Keep its weekly stock common to assistants and personal visits, with Nell’s own daily offer separate. Leave the other towns and foraging available for recovery. The starting prices, weekly quantities and recovery interval need player feedback.

## 2026-12-21 · Independent lives

Let the customer choose a cutting contest from the fitting they wanted. Grip and pommel buyers try a double cut. Blade and guard buyers try a distant rope. Reuse the measured sword and the same recovery and reach tests as the Forge. A change of balance can make a sword useful to a different owner even with the same scores. The smith can still specialize in ordinary work.

Charge 12 silver from what the buyer has left at ten the next morning. The timing leaves a morning to consider a resale. The price gives the smith a reason to compare a full-price request with a less lucrative stock sale. An earlier transfer changes the plan. A later transfer preserves the result, including a missed entry. Keep one decision per physical sword and one paid entry per carrier that morning. Do not charge the smith, issue a prize to the workshop or disturb a promised order.

Separate what happened from what the smith hears. Use one local contact interested in the relevant stage. The witness can report a loss or a win. A good enough score in their own specialty on a winning sword gives them a reason to trade directly. Keep this distinct from a recommendation so it consumes no daily introduction. Attach the sighting to their first request and leave acceptance optional. Ask players whether the next job is worth the lower first payment and whether the two courses suggest different designs.

## 2026-12-21 · Replayability and scale

Give the existing customers more work before adding names. In the first eight [career comparisons](../replayability.test.ts), seven repeat offers in ten duplicated a previous job. Keep the first two purposes and the opening seed draws. Give each person a third purpose and let the actual pieces the smith supplied influence a second fitting. Favor unfamiliar combinations without making any Tier I part mandatory for every career. Keep agreed prices, deadlines, existing receipts and the numbered weapons intact.

A Tier I Masterwork sword is worth 170 silver. No regular repeat price covered it. Keep the ordinary request open and offer a separate price when a buyer has seen excellent work and has room in the budget. Ask for the length or recovery they would need at the ropes. This gives a skilled smith a reason to make the next sword personally and a reason to consider the cost of entry. Test the 14-silver maximum premium and the trade between pay and news with players.

Keep the [100-buyer test](../replay-fixture.ts) out of normal careers. It exercises the book, contact graph, day changes, receipts and storage. Duplicating profiles measures capacity without supplying new voices or proving that players want a larger circle. Get feedback on the current incentives before expanding the cast.

## 2026-12-21 · Accounts and investment

Record silver at the point of payment. Reading Collection cannot reconstruct a historical purse because it omits earlier purchases, refunds and payroll. Keep the starting balance and running totals beside twelve recent entries. Use the existing queues, workers and item records for [current assets and liabilities](../accounts.ts). This keeps a prepaid lot from becoming a second bill on delivery. Quote unsold cargo separately from available silver. Show the next payroll before the smith commits money and count only actual arrears as debt.

Give a prosperous smith [a separate weekly source](../README.md#accounts-and-blackfen-iron). Rights cost 240 silver once and each Blackfen billet costs 6. With no automatic purchase the player can walk away for a season. The allotment leaves ordinary trade and assistant routes available. Use the existing two-bar substitution and preserve the supplied iron through the same personal hammer, quench and grind.

Keep both earlier prices. A third price buys specific iron and can leave the customer short of the entry fee. In seed 22, Agnes pays up to 18 extra. That leaves 12 after the billet price, before considering the two bars saved, labor or lost introductions. Ask players whether that trade makes the rights worth buying. These are initial prices for playtesting.

## 2026-12-21 · Portable saves

Move one [career snapshot](CAREER_INTERFACES.md#portable-saves) at a time. Players can take a particular branch of a career to another computer without sharing their whole library or changing its graphics and audio settings. Keep the regular career version and migrations. Rest can download the running game even when the browser cannot store it.

Allow import from the title with an empty library. Show the name and progress first and focus Cancel. Load through the same first render as a named restore so the old autosave survives a failed start. Keep named saves intact even when names match. Each machine can take the same workshop in a different direction after the transfer.

## 2026-12-22 · Opening playtest sessions

Give [debug sessions](DEBUG_SESSIONS.md) their own IDs, checks and [resume instructions](SESSIONS.md#debug-sessions). A playtest fix can span several parts of the game without advancing the [sandbox development sequence](CAMPAIGN_ROADMAP.md#sandbox-development). Track each in the handoff so either can resume independently.

The player wants all personal forging to happen inside the Forge, including training. [First Morning](../apprentice-ui.ts) should teach the same action the player will use for the next order. Keep the first stretch of lessons together through the next nails. Replace calendar waiting with a real trip, a basic purchase with Nell and a return home. Closing the map cannot stand in for that journey.

This changes the intended [guided schedule](#guided-opening) and [dagger requirements](#2026-12-21--the-first-weapon). The [sample budget](DEBUG_SESSIONS.md#a-route-to-test) is a proposal to test. Keep independent instruction optional and preserve existing careers. The published behavior remains in [the current design](GAME_DESIGN.md#from-knife-to-sword) until the relevant checks pass.

## 2026-12-22 · D01 · First nails at the Forge

Use one place to confirm personal work. Osric’s request, a journal lesson and a commission can all help a player find the anvil. The player opens the [Forge](../atelier.ts) there. Browsing Stock from Inventory, Trade or a set uses the same display, so the window remembers how it opened. Choosing a different category cannot turn a stock visit into a Forge visit. A linked lesson can continue in the open Forge.

Use the ordinary [Tools batch](../toolGoods.ts) for Osric. Save acceptance before production, then save production and the right to collect payment together. Older [First Morning steps](CAREER_INTERFACES.md#session-19--first-morning-and-the-apprenticeship) still identify the next unpaid action. A paid weapon shows its existing number and fittings. Resume uses its original reservation and challenge. Keep the current sleep stops until [D02](DEBUG_SESSIONS.md#d02--one-stretch-of-lessons).

## 2026-12-22 · D02 · One stretch of lessons

Set the starting stamina for a new apprentice from the [unfinished jobs](../opening.ts). Both tool orders cost the same. Saving the shoes for Edwin leaves a nine-silver opportunity. Selling them early gives the smith working silver and means making another batch to fill his order. Reserve the supplies and strength needed to finish the lesson route, including the last ten nails. Keep scrap free and leave the dagger requirements and lesson XP to [D07](DEBUG_SESSIONS.md#d07--make-the-first-dagger).

The [saved training step](CAREER_INTERFACES.md#session-19--first-morning-and-the-apprenticeship) records the next action. Keep the final nails pending through a reload until the player chooses Make. Older apprentices can take a recovery night if the next job exceeds their stamina. Keep the old clock, stock, paid orders and passed sections.

Save whether a rest just ended. Using the time of day alone would also disable Rest for a new independent smith at 07:00 or someone arriving at that hour. Work and travel advance the common clock, so they both release the guard. Menus, save operations and focus changes take no time. Keep the cot’s save controls accessible throughout.

## 2026-12-22 · D03 · Buy a quantity and see the cost

Choose one supply at Acworth and set the number of lots before paying. Away from home, put several kinds of goods in the same basket because the smith can check out only once per arrival. [Both counters](../supply-shop.ts) keep the purse, total, remaining silver and finish time together while the list scrolls. A two-piece hardwood lot uses three fuel. Show the quantity the smith will receive on the local Buy button and in the cashbook.

Charge the smith's time once for collecting the order. Three ore cost three silver and 15 minutes, leaving one of Acworth’s four metal lots for a worn dagger or billet. Taking all four saves a later collection but uses that opportunity. Collecting Acworth billets takes 45 minutes. Keep Blackfen’s separate weekly lot, personal supplier introductions and assistant time per lot intact.

Keep the draft in the dialog. The [local checkout](../shift.ts) and [away checkout](../market.ts) check the minute, full price and shared allowance again before making one reservation and posting one receipt. Cancelling a draft needs no refund or saved field. The existing arrival record prevents another away checkout after reload.

## 2026-12-22 · D04 · Travel all the way home

Keep the [atlas](../atlas/map.js) open until the wagon reaches Acworth. Closing a stall, reading a letter or loading a save must never move the smith to River Gate. On the road, Back pauses and focuses Resume. Away from home, show the same route time as the map and focus **Stay here** so a second press cannot start a trip. A smith can still visit another market before returning.

Use the [existing log](../atlas/roads.ts) to recover the last valid town and unfinished journey when entering a career. The map remains modal so the workshop stays inaccessible. Reuse the ordinary journey for the return, including Skip. The arrival alone advances the calendar, staff and deadlines. Keep the existing counters for one basket and one supplier visit per arrival.

## 2026-12-22 · D05 · Choose a town on Xbox

Use the [unscaled painting](../atlas/roads.ts) for directional selection. Prefer nearby towns in front and penalize sideways distance. Panning, screen size and zoom cannot change which town is next. Route the journey by actual road miles from the wagon. The player can preview several towns without making a visit or spending time.

The [input poller](../gamepad.ts) reports the first direction after neutral as well as the usual menu repeat. Use the first direction on the painting so a held stick or diagonal wobble cannot cross several towns. Keep LB/RB for deliberately choosing controls, including a market after cancelling. The [map](../atlas/map.js) keeps the preview in memory while the player consults the book or Gifts. A new map starts at the saved location. No preview enters the save.

## 2026-12-22 · D06 · Nell teaches one purchase

Send a new apprentice to Wulfhamstead while Acworth still has all four metal lots. The trip teaches the cost of a journey and preserves local stock for later work. A smith who already has the ingredients can go straight to Refine. Prefer selling spare nails so the four shoes can still earn Edwin’s nine silver.

Use [the foraging calculation](../supplies.ts) for what the blade needs. Nell and the master count usable wood, fuel and iron already in the shop. The [market](../supply-shop.ts) shows just the missing kinds of goods and lets the player buy extra. Keep the full stall under Other business. Keep ordinary markets, the daily charcoal purchase and Wulfric’s introduction available.

Record the [paid arrival](CAREER_INTERFACES.md#session-19--first-morning-and-the-apprenticeship) with the receipt. A player may spend the ore later or visit another market. Neither should bring back a completed lesson. The existing log shows where the wagon is. Only arrival in Acworth opens River Gate. Leave earlier graduates, XP and dagger eligibility alone.

## 2026-12-23 · D07 · Make the first dagger

Pay 22 Smithing XP once for completing the three guided scrap lessons. The last nails and both iron recipes then bring the apprentice to Smithing 10. More practice still improves a player’s technique. Replaying a passed section gives no further XP. Keep independent lessons optional and preserve the timing and costs of reserved work.

Use [Nell’s receipt](../market.ts) and the [journey log](../atlas/roads.ts) to check the first guided purchase and actual return to Acworth. A new apprentice who bought ore locally may refine it first, then learn checkout with a spare charcoal. A smith who spent the last silver can sell nails. Keep emergency foraging available when the rack is empty. Earlier graduates keep their access. Losing a blank spends its materials and leaves both the lessons and the trip complete.

Keep Edwin’s visit separate from the mill’s reaction to a public sale. The first personal horseshoe batch gives him a reason to call from day four, even when both tool orders fit into the same morning. Selling the shoes now can fund the trip. Saving them lets the smith take his nine silver later without making another batch. His offer can wait while the smith forges.

## 2026-12-23 · D08 · Explain every job

Keep each customer’s words and follow them with the actual job. Keep the invitation short for patrons who speak in person. Reading the terms, leaving and coming back should never accept the work, pay a deposit or start a clock.

Use [one description](../job-terms.ts) for each named commission across the conversation, journal and board. Show what the smith must deliver, what helps a recommendation and which finish earns extra silver. Count the deposit within the fee. Show the remaining payment at Inspect. Use the agreed due date after acceptance. A village order expires at the start of its saved date, so display the previous day as the last chance to deliver.

Keep a customer’s fixed request separate from the changing stock offer. A particular fitting can be essential to one and earn a bonus on the other. Show required fittings, grade, score and price with the request before contest news or history. Use the existing agreement after reload. Keep the same prices, rules and save format.

## 2026-12-23 · D09 · A Guide for a first playthrough

Show both starts together before describing the apprenticeship. Keep the Guide available on the title screen, where a reader may have no career yet. Use the journal for advice about the current save. Reading instructions must leave that save alone.

Keep one continuous page so the reader can follow the first shift through to a dagger. Give Jobs and Contests their own shortcuts so a smith checking a score or following a sword can go straight there. Reuse the second row of controls for jumps and keep the current topic in step with scrolling. Explain the decision first, then give the numbers. A grind of 55 can prevent delivery. A high price can leave the owner too little to compete.

## 2026-12-23 · D10 · Nightfall and waking up

Use the saved shift minute for daylight at River Gate. A smith reading the journal can take as long as needed. Arriving home at the same time should show the same sky after work, travel or reload. Keep fire and lamplight separate from the sky, including in the Performance lighting bake. Keep station labels outside the lighting pass.

At the cot, move only the camera. Keep the smith on walkable ground and turn toward the anvil and hearth under cover of black. Use the same [rest action](../shift.ts) for both motion settings. Save the result during the blackout, before the rise. Reloading before that point leaves the earlier shift available. Reloading afterwards preserves the first morning and its guard. The animation has no calendar of its own.

## 2026-12-23 · D11 · Confirm JSON downloads

The browser chooses where to put a file and can still cancel or rename it. Report the request and the suggested filename from the [download link](../save-file.ts). Keep an announced status with each button so a smith can distinguish the current workshop from an earlier named copy. Reuse that button for retry. Rebuilding the desk would risk losing the selection, scroll position or a storage warning.

Start River Gate with floating names hidden. Show only the station labels when the player asks for them. The mouse hint, aiming dot, nearby action and journal still help a new smith find the Forge. Keep the choice on the workshop for this visit so it works from the title and stays out of saved careers. [Settings](../start-menu.ts) gives mouse and touch players the same choice as H and D-pad Up.

## 2026-12-23 · 30 · Specialists and patterns

Teach through a paid blade. A smith risking an order needs to know the cost of an apprentice’s first mistake. Show the warning before assignment. The first attempt costs time and stamina and leaves the same stage open. Correct it personally or let the pupil try again. Each stage has its own XP so an experienced charcoal burner still has to learn the wheel.

Save a drawing of the smith’s work, including the planned measurements and billet source. A sale can move the actual sword to another owner without taking away the drawing. Staff make their own measurements through the normal appraisal rules. Cap their work at Fine to keep Masterwork requests and the creation of new patterns in the smith’s hands.

One staff bench admits one active copy and one waiting copy. The smith can still use the Forge. Reserve the team through each person’s last pass and keep the bill on the final queue. This gives Accounts one place to count the inputs and cancellation one set of grades to return. Keep the stage scores quoted at booking, even when an earlier copy earns more XP. A cancelled serial remains spent to avoid reusing a number the player has seen.

## 2026-12-23 · 31 · Cargo and favors

A patron judges the work when the rider arrives. Use the buyer’s town and allow an hour each way for household calls within River Gate. The finish belongs to the blade. The smith can change another sword, work for another buyer or sleep without changing the terms on the road. Personal handover keeps the option of a guild trial.

Reserve enough room on the return leg for a refusal. A buyer who turns down one of Aldith’s daggers sends both home. The player gets the same set back and keeps every prepaid purchase. Ownership can change before the money gets home. Use the original deal record and put the balance in the purse only when the rider returns.

Keep ordinary purchases predictable. Nell risks one shipment a week, so a smith can buy ore safely while deciding whether to put wages at risk. Set the outcome by world and departure week. A delay occupies the same rider and horse until the next day. Even after total loss they both return, and a penniless smith can forage. A first success earns one call on Nell’s private supply. Keeping the earned and spent days lets later ventures keep their own results without renewing that promise.

## 2026-12-23 · 32 · Allegiance and influence

Let the smith choose the witnesses when handing over a signed piece. One guest can know the right person. Sponsorship buys a larger audience, so it can attract two offers or expose a sale the smith would prefer to keep quiet. Keep the exact people and deal on record. A new connection tomorrow cannot report yesterday’s work.

Tie service to one customer request. The buyer offers the full budget for a piece made by the smith and first call ahead of a rival. The player can still sell elsewhere or take regular work. If a witness reports a competing sale, the faction can withhold its next premium. Preserve agreed prices and separate personal trust and public standing. Earn back the faction’s trust with another paid piece at the anvil.

## 2026-12-23 · 33 · Seasons and kingdoms

Give the independent smith three weekly restocks to respond to each season. The summer levy pays more for one family of weapons and competes with the smith for metal. Change the shared weekly supply and public bids together. Keep ordinary work, paid cargo and personal promises viable. A levy can change the best design for stock while a buyer still expects exactly the blade they ordered.

Use Blackfen because a returning buyer can already pay for its origin. A billet bought in spring stays on the rack. The independent Haven counter asks 14 silver during the embargo, eight more than Trade. That leaves some of the usual 18-silver premium, but a long round trip may cost wages or another sale. A smith can wait for autumn without losing the order. Both counters use the same weekly right.

Let the world seed and year choose the town, weapon and neighbouring crowns. Keep one record of the actual outcomes each year. An autumn ally supplies metal under its own flag. A winter union can put both territories under one flag. Keep the town, roads, customers and their memories in place. Bastards Reach can trade across the border but can never gain or lose territory. Preserve Bastards Haven as the saved seat.

## 2026-12-23 · 34 · Return

Let the smith spend a fortune on a particular piece of their own work. A witness can bring news of a loss as well as a win. An earned name and a public pair receipt give other routes back to the workshop. Keep refusal specific to the present owner. If Iven buys the sword later, he can name his own price. The original witness still saw Leof compete.

Use the seller as the creditor. Paying half now leaves money for iron or wages, at a fixed cost of six silver. Show the debt immediately, keep wages separate and let the player decide when to settle it. The owner can spend only the silver already received. Keep a paid receipt even after the cashbook’s recent entries turn over.

Return the numbered original to Inventory as an heirloom. Let a player equip it, save an eligible pattern or forge a companion for display. Reserving or dismantling an old pair cannot generate a new premium. Keep new orders available for fresh work. A finished letter stays in Collection and can never reclaim the recovered blade.

## 2026-12-23 · 35 · Succession

Give the improved bench a tool worth passing on. Its master’s hammer keeps the existing benefit and cost. A smith who already bought the bench owes nothing extra. Let a named or reported sword serve as the family piece, whether the smith bought it for cash or on credit. Nobody has to borrow to see the handover.

Let a former apprentice take over without drawing a worker away from an active job. Eadric starts with another mark. An old blank and a staff drawing retain the signature under which the workshop reserved them. Keep the same stock, workshop skill, workers, history and calendar. The heir gets every obligation even when the player chooses a different sword for the ceremony.

Use a named recovery save so the player can load the former career from either familiar menu or download it separately. Check that save before writing the new owner. One handover is enough to test a generation. Record the balance on that day because the seller’s letter should still make sense years after repayment. The link beside it follows the current job, so reading the letter cannot reopen a refused order.

## 2026-12-23 · 36 · Integration

Use the courier’s arrival time to decide when a gift earns standing. At River Gate that can change who comes to the door. Count a gift delivered at midnight in the visit check, alongside other news through midnight. A later arrival waits for the next check. Sleeping through the delivery, pausing work to read a letter and restoring a save must give the same opportunities.

Keep the last sandbox step as an integration check. The [comparison](../integration.test.ts) ties credit, succession, timed deliveries and payroll to one summer morning. Use the [independent career](../freedom.test.ts) to check that a smith can still prosper locally across seasons. Player feedback on those choices and the physical control and laptop checks remain the next evidence to collect.

## 2026-12-23 · Customer roster

Count 100 potential buyers. Keep the master, employees, heir and incidental witnesses separate so the roster can support 100 purchasing relationships. Preserve the original script names and customer IDs alongside proposed titles. An existing appearance in a fight gives a character a history to respect. It does not make the person a current customer.

Keep [three purposes per buyer](CHARACTERS.md) with one Tier I fitting each. Use the same identity on every return and base later variations on the pieces actually sold. Keep personal purchases separate from named letters, gifts, set offers, demo rewards and survival checks. Preserve the existing 15-person network on load while evaluating an expanded version for new careers.

## 2026-12-23 · More knights, professional fighters and outlaws

Expand the [customer roster](CHARACTERS.md#the-50-additions) to 150. The first 100 remain in place. Mark the 20 new knights, 10 professional fighters and 20 outlaws in the `addition` field so each group can be reviewed independently of the broader occupations.

Give each new outlaw three different weapon types. Use each trio twice across the 20 people so a smith can meet customers for every weapon family among the outlaws. Their jobs, households and crews explain the orders. These counts describe the draft, with no quota on the offers a player sees.

Connect the additions through revised distant choices for Baldric, Lark and Alys in future expanded careers. Preserve their fixed ties and all saved contacts. Keep the synthetic 100-person test available as a benchmark.

## 2026-12-24 · Commission dialogue and twelve towns

**Opening choice superseded by [one shared customer network](#2026-12-24--one-shared-customer-network).** Let players choose [Work across twelve towns](https://github.com/JonReacher/Musings/blob/e66fed6/by-the-sword/README.md#work-across-twelve-towns) when starting an independent workshop. Use the [same profile catalogue](CHARACTERS.json) for both books. Tag the larger customer world `expanded-v1` and draw the distant contact on a separate stream. This keeps the original need and purse sequence, protects existing saves and leaves a smaller opening available while the larger economy gets playtested. Keep witnesses, introductions, patrol outcomes and court letters tied to actual career events.

Choose the order first. Use the resulting weapon and fitting, the trade and the speaker’s own words to describe it. Give a repeat customer a chance to remember the previous item from that family, including a part freely chosen by the smith. Show the comparison on the receipt so the player can trace it. Adapt anecdotes to the available designs, single-item prices and actual village quantities. Keep the accepted line with the agreement.

Vary openings with the saved seed and rotate readings on purchases or deliveries. Looking at a buyer, declining, changing pages and reloading must never spend a roll or rewrite a promise. Keep the named gift, patrol and matching-sword evidence specific to the event.

## 2026-12-24 · One shared customer network

[New Game](../title-screen.ts) asks how the smith will learn. Every smith gets all [150 buyers](CHARACTERS.md), their 450 needs and all twelve towns. Use one [network](../customers.ts) for sales, introductions and repeat work. Earlier save formats are secondary to developing one coherent sandbox. Retire the separate roster choice and keep compatibility work outside the rules of play.

Give the apprentice the same chance to build a reputation through personal work. The master still guides the opening letters. A sale to a shipwright might lead the smith to a distant contact before the next lesson. Keep existing agreements and relationships when [First Light](../apprenticeship.ts) ends the guidance. Skills, introductions, visits and story evidence determine access. A buyer’s presence in the book alone grants no audience or royal letter.

Vary the fourth contact, first need and purse with the seed. Keep the two neighbours and professional or story connection fixed. Include familiar introductions among each person’s possible distant contacts. Test with [actual buyers and their receipts](../replayability.test.ts) so that scale checks exercise the same relationships as the game.

## 2026-12-24 · Buyer portraits

Use the [buyer’s saved ID](CHARACTERS.md#buyer-portraits) to choose a portrait across the book, board and workshop. The story can introduce Beorn as Iven’s patrolman and still show the right face. Keep the artwork in individual 3∶4 WebPs and the assignment in the roster so an existing career picks up new art without a save migration. Load only the people on the current page. A failed image leaves the terms and actions in place.

Reserve the master’s portrait for his own lines. The master introduces Osric as the village carpenter working on the mill door. Osric checks the nail and speaks when he pays. This keeps the same trade, lesson and single payment.

## 2026-12-24 · Complete buyer portraits

Keep a single active portrait per buyer so the same face follows the saved ID. [Sheet 9](CHARACTERS.md#buyer-portraits) gives six people three poses each. Use the top row. Sir Everard faces the smith in worn mail with a plain shield. His commission still describes the orchard estate. Keep the alternatives on the source sheet to avoid shipping unused art.

## 2026-12-24 · Higher tiers for customer requests

Give the smith a reason to learn another part at Smelt. Use [the existing designs](../smithy.ts) and keep the fitting that explains the buyer’s request. An open slot lets the smith choose how to reach the [minimum tier](GAME_DESIGN.md#requests-and-repeat-work). Ask only for designs the smith can make, even on a repeat that names two parts. Leave the search for supplies to the smith.

Let buyers hear of work through River Gate renown or the standing earned in their own region. Taking the higher of the two lets a smith work from home and lets a regional specialist earn better offers. Keep the stage score tied to the buyer’s evidence. The base purse captures differences within a trade, such as a carpenter and a guildmaster. Use it to limit ambition, then check the full ordinary price against the actual purse. This keeps each upgrade worth more without adding silver to the world’s budgets.

Accepting now locks the deal. Waiting can earn a higher price after learning a design or building standing. An immediate stock sale can still fill the first need. Keep matching swords faithful to the original and the contest option priced for a Tier I Masterwork, so a Blackfen billet always fits that alternative.

## 2026-12-24 · Household funds

The richest personal draw was 258 silver. Even a Tier IV polearm costs 282. Give the [named buyers](CHARACTERS.md#household-funds) funds for the people they represent. Place the three crowns above the estates even on lean draws. Let a prosperous estate pay for a Tier V sword. Hroth can equip his guard and Adela has a royal warrant for gifts. Both have less to spend than a reigning monarch. The Royal Steward can draw on Highcourt for ceremonies. Court employment and a knight’s title alone carry no such warrant.

Add a fixed sum after the draw to keep the existing differences between careers and preserve all contacts, purposes and accepted prices. Use the resulting budget for stock, requests and the usual ownership rules. Keep [first call](../influence.ts) worth more at each tier without spending the entire estate allowance on Mara’s first iron sword.

## 2026-12-24 · Merchant consignment

Give both openings the same [three choices](../README.md#selling-a-weapon). Selling outright pays 45% immediately. Apply it to Stock, Inventory, ordinary assistant weapon sales and selling a rejected commission piece. A weapon already on a stall can take the same cash offer. Keep the existing two timed wholesale counters useful for reading demand. Start them at 40% and cap the net at 80%. Their old guaranteed full appraisal plus a premium left little reason to wait. Keep job, set, tool and supply prices separate. Give personal stock handovers one trust so a direct sale has value beyond the extra silver.

Limit the whole workshop to three pieces including outbound work. Every extra town gives a different audience without adding more places to empty the rack. Show current odds and net proceeds. Fix the next sale and buyer draws by seed, weapon, town and day. A price change alters demand and affordability without buying another roll. Keep each day’s report until the next market day.

Use the shared customer book. Residents have the best chance to buy, while travellers let a remote smith find a new patron. Record the buyer’s full payment and the smith’s net separately. The owner can seek service, refer a friend, compete or sell the blade. Allow a back alley sale to reach a rival. Only a real contact can carry news of it. Check the original owner before paying for sharpening.

## 2026-12-24 · Career pacing

Measure [first personal offers and both progression goals](CAREER_PACING.md) from the saved visible-play clock. Use actual handovers, skill and drawings to unlock work. A timer would reward leaving the game open. The first 12 levels and early contact requirements stay in place. Keep personal trust, guild rank and assistant XP independent.

With free diagrams, the proposed 10/15/30/45/80 curve allowed 85 weapons to Smithing 100. Raise the last three bands to 36, 50 and 155. Gate discovery and new designs at 50/70/80/100 while preserving the old difficulty inputs to paid work. Cap refining and salvage at 30. Require every stage by hand for personal XP, so delegating two stages and repeating the grind cannot earn a whole weapon’s credit.

Keep 15/30/50/85 standing for higher tiers and a limit of 14 gains a week per region. Unlimited routine stock could still reach 100 with no forged weapons. Let each region recognize ten points immediately, then require a body of personal work for more. The limit is the higher of ten and five plus half the number forged by hand, rounded down, to a maximum of 100. It allows 85 at 160 completions and full recognition at 190. Apply the same limit to gifts and merchant sales. Award standing at the location of the sale. Keep previously earned standing and learned parts when upgrading saves. Check the point at which this limit makes players repeat work or ignore assistants during human testing.

## 2026-12-24 · Treat visual UX references as intent, not specifications

The [UX reference gallery](ux-examples/reference-images/README.md) uses existing project art and typefaces in annotated, illustrative concept boards to communicate hierarchy, physical context and period feel. It adds no new mechanic or mandatory artwork. Use live item/state/offer data and preserve the written acceptance checks. No future contact or social graph may appear before actual unsolicited contact; no town/station action may bypass presence or existing explicit remote rules. Verify UX-00A–H before the visual series, and keep the numbered sandbox roadmap separate.

## 2026-12-24 · Workshop HUD and Forge scope refinement

The owner selected the bottom-left [UX-01 workshop HUD concept](ux-examples/reference-images/UX-01-workshop-hud.png): preserve the current top menu and show only live silver and local reputation in the persistent info box. Other exploration stats belong in relevant accessible information screens or contextual warnings. The owner also requested crafting-only Forge controls, recorded in [UX-02](UX_ROADMAP.md#ux-02--navigation-audit-and-route-consolidation); retain craft choices and requirements while moving business/stock controls to their proper contexts. Exact Forge layout is pending review. These are design decisions, not verified implementation.

## 2026-12-24 · Approve crafting-only Forge and retain silhouette

The owner approved the simplified [Forge layout](ux-examples/reference-images/UX-02-forge-crafting.png) subject to placing categories in the order Dagger, Axe, Polearm, Mace, Sword, Tools and preserving the pre-forge silhouette. The visual reference now reflects both refinements. This is a UI display ordering, not a change to persistent family IDs. Use the real selected-part projection, not the mockup outline. The player should see the finished weapon only after completing its craft; retain stage-specific views necessary for actual work. UX-02 and UX-07 govern the implementation.

## 2026-12-24 · Approve Forge and Commissions menu references

The owner approved both the updated [crafting-only Forge](ux-examples/reference-images/UX-02-forge-crafting.png) and [Commissions board](ux-examples/reference-images/UX-03-commissions.png). Keep the Forge's category order and silhouette rules from the previous decision. Commissions focuses on actual received offers, accepted work and read-only past orders; the selected job surfaces the person's voice, requirements, price, delivery and relevant actions. Do not recreate a customer roster, reveal impending introductions or make remote work or transactions possible. The prior UX-03 customer encounter reference remains supplemental, not a competing board. The owner authorized merging the reference/documentation changes to main. No production UI has been implemented.

## 2026-12-24 · Refine quantities and multi-item Smelt

The owner approved the Forge-style station layouts, requesting quantity selection for Refine (a popup keeps the base view clean), multi-select for Smelt, and limits based on current available stamina. Record all live fuel/input/eligibility/reservation limits with stamina. Confirm quantities/selection before spending, show total production, time and cost, and process normal per-unit operations sequentially, preserving progression, discovery rolls, clock, item ownership and save integrity. This explicitly adds batch functionality under UX-05; it is not permission to rebalance formulas or bypass station presence.

## 2026-12-24 · Approve station batching; preserve existing playable crafting stages

The owner confirmed the [Refine quantity popup](ux-examples/reference-images/UX-05-refine-batch.png) and [Smelt multi-select](ux-examples/reference-images/UX-05-smelt-batch.png) references. Implement under UX-05 with the existing stamina, material/fuel, eligibility and reservation limits and sequential batch rules.

The owner explicitly wants the currently playable forging stages and minigames left as they are. This includes stage appearance, interactive layout, feedback, graphics, controls, timing and scoring, lessons, tool work, rework and persistence. This supersedes the old UX-09 feedback concept and the separately reviewed stage redesign mockups; the latter are not added to the repo. A better surrounding wrapper is optional only: compare actual screenshots, keep the stage content and behavior untouched, and request owner approval before making any wrapper changes. If that is not possible or not worthwhile, keep the current shell. The approved pre-forge crafting-only menu, station batching and post-completion presentation are separate. No changes to the playable stage are authorized through any UX ticket.


## 2026-12-24 · Approve open-book Guild Ledger

The owner selected the [open-book Guild Ledger](ux-examples/reference-images/UX-04-guild-ledger.png) over the dark overview and cashbook-first concepts. Retain a parchment two-page Overview (Daybook and Work in Hand) with navigation to Accounts, Orders, Staff, Correspondence and Reference. Focus the Ledger on actual business records, current obligations and received news. Show accepted order progress and staff summaries with links to the dedicated Commissions and Assistants screens instead of duplicate management controls. Keep complete financial and career records, instructional materials, legitimate actions and presence/discovery rules. No requirement for an animated book, literal mockup dimensions, or new gameplay. UX-04 remains proposed.

## 2026-12-24 · Workshop interfaces

- The owner prioritized the HUD, Forge, Commissions, Refine and Smelt before wider UX-00 work. The HUD shows two passive values. Journal, Inventory and Perks join the original header buttons so the same actions are available by mouse and bumper navigation.
- Keep family IDs in saves and order only their display. The drawing shows selected parts. The playable stage boundary, scoring and timing remain unchanged. Inventory handles stock and sales. Regional markets compares unmade designs.
- Project the existing business onto a board. Keep patron letters, village orders, Edwin’s invitation and the standing matched-pair offer. Show personal work when there is an agreement, matching request or an available request backed by correspondence, prior business, a service approach or a witnessed win. A town visit, unlocked profile or pending recommendation alone cannot populate the list. No new invitation generator or save schema. Wren can volunteer directions after her sale.
- Refine projects the existing recipe function on private stock to include unlocks and yield changes. Smelt keeps the selected item objects so unnumbered salvage remains distinct even when earlier items leave the rack. Recheck each firing, roll per unit and advance the world before saving. Keep the unprocessed selection in memory only. A reload cannot resume or repay the queue. The master’s charcoal lesson hands control back after one firing.

[Gameplay comparisons](ux-checks/README.md)

## 2026-12-24 · Smithing XP rebalance

- Use the requested per-level rates of 20, 30, 50, 50 and 155 in [progression](../progression.ts). Keep the level 50 boundary explicit. The player plans a restart, so no new save migration is needed. Manufacturing, lessons and personal practice keep their rewards and limits.
- The apprentice returns from Nell and refines to 100 XP. At Smithing 5 the smith can sign work but still needs 100 XP for a dagger. The ordinary four metal lots cannot cover that many tools. Use the existing village order book for small jobs until the first blade unlocks. Preserve accepted terms through the unlock.
- Osric pays ten silver for thirty nails and recommends Edwin, who pays eight for four horseshoes. Each order pays one silver above the base loose price. On delivery the carter restocks the spent metal at Trade. Buying it still takes time and silver. This keeps local work self-funding even after the weekly standing allowance is spent. The standing cap stays in force.
- Apply the existing family and tier checks to new weapon offers. Reputation, referrals and previous business determine who approaches. They cannot waive required skill. Keep the existing customer board, private contacts and personal forging stages.

## 2026-12-24 · Knife family

- Put Knife on the far left before Dagger. Keep the display order in [craft](../craft.ts) separate from the family IDs. Appending ID 5 gives knives their own discovery, market demand and item records while retaining the other five IDs and their market preferences.
- Smithing 7 (140 XP) places the first knife between choosing a mark at 5 and daggers at 10. Keep the [revised curve](../progression.ts) and leave repeat nail and shoe orders available until 10. A smith who skips the first knife can still earn dagger skill through paid tool work.
- Use the existing short blade timing and recipe. Two bars match both billet size and ordinary metal recovery. One charcoal and 40 stamina fit the opening supplies. A Common Tier I knife starts at 14 silver, below a dagger’s 19. The existing tier, workmanship, training and stamina formulas still apply.
- Check the exact family for Osric’s mill knife and Nell’s market dagger. Six customers buy everyday knives to give stock and consignment a market. Count either short blade toward the apprentice’s two practice edges and first sale, with only one public renown award. Preserve dagger requirements for Wren and matched pairs.

## 2026-12-24 · Physical stations, receipts and first signatures

- A route may carry an intention such as reading commissions. Only arrival executes it. Stopping the walk discards it. Station close and map back restore the physical context without rebuilding a Journal page.
- Inventory owns sales. Tools retain their graded quantities and prices. Weapons retain individual IDs. Commission fulfillment, merchant settlement and delegated work keep their original transaction rules. The two completed-weapon exits never store or sell a second copy.
- The Journal reads past events. The notification queue uses received offers, never possible contacts. Save a stable key once the portrait appears. An unrelated acceptance can change a provisional order number, so a patron letter uses the job and delivery history instead.
- Compute the first-signature prompt from the existing saved level and signature. A separate pending flag could disagree with an older save. Wait for the player to finish the action before displaying the mark editor.

## 2026-12-25 · Economic foundation

- Keep four places across all forms of outstanding work. Count the saved promises themselves so a finished item, a draft and a delivery never consume additional places. Retain signed obligations on crowded older saves to protect deposits and work already paid for. Drop excess unsigned offers and wait for vacancies.
- Separate qualifying for a job from receiving it. Spend the ordinary draw at midnight, including on full days. This keeps long journeys and split play consistent and prevents refusal or reload from producing a new draw. Preserve Osric’s independent opening and space for the master’s next visit so either start remains viable.
- Charge local demand to a product family across all merchant channels. Track recent design preferences separately so different fittings can still affect the price. Reserve a rider’s sale on dispatch to prevent two riders taking the same bid. Check stall demand only on sale because a listing has no buyer yet.
- Keep the ordinary material and smithing rules. Charge one extra silver for exhausting a town’s weekly metal allowance in independent play. Each market recovers gradually, giving the smith reasons to hold reserves, diversify or travel. Keep prices and arrival rates open to player feedback.
- Preserve the [four-phase brief](GAMEPLAY_EXPANSION.md) separately from completed sandbox numbers and the UX and debug sequences. Phase 1 may grant an actual drawing with an order. Regional access and a separate blueprint collection begin with Phase 2.

## 2026-12-25 · Trading rights and individual designs

- Start the [two openings](../new-career.ts) under one compact so guided smiths can still reach Nell and independent smiths can sell surplus. Keep private correspondence open so the smith can earn a third market without paying. Apply commercial permissions at the transaction and destination as well as in the menus. Local teachers and visiting traders require an in-person visit.
- [Keep old workshop rights](../discovery.ts) on v14 load. An existing wagon can be underway and a paid order can depend on either style of an old tier. New drawings grant one exact style. Maintain the old tier index for progression and use the same ownership check at the Forge and when reserving work.
- Separate [daily stock](../exchange.ts), conversation and commission draws. Stable daily opportunities make saving and returning fair. A tale can be true even if the goods have already left. Record successful exchanges and paid claims, with no queue of missed goods.
- Keep [special material](../rare-stock.ts) optional. Standard recipes still work on a quiet week. Transfer the lot’s cost from inventory to the blank when work begins. A failed attempt spends it and a staff pattern cannot multiply it. [Tests](../discovery.test.ts) compare keeping, selling and consuming the same lot.

## 2026-12-25 · Professional identity and a change of trade

- Keep lifetime practice and public recognition separate. Only a personal finish trains the hand. Make each rank useful on the next reservation without raising the grade ceiling or changing a paid attempt. A smith can master several weapons without losing earlier skills.
- Use the last 32 personal finishes and last 32 public weapon results for the two specialty labels. Lifetime ratios made a late change of direction too slow. Preserve lifetime totals for retained skill and the price of established work. Two ordinary sound sales in a fresh family cover the four-point uncertainty discount.
- Protect variety within the existing four places. Set aside one third of successful draws for a feasible family outside the commercial lead when available. Weight first meetings and limit the combined personal pool so old patrons, new senders and everyday work can compete. Compare exposure across [seven histories](CAREER_PACING.md#phase-3-with-different-manufacturing-histories) before adjusting the odds.
- Keep regional pacing, personal trust and overall recognition independent. Give utility work a finite contribution and pay prestige for demonstrated workmanship. The workshop owns the value of the mark through a change of stamp. A visitor can cite a real public example without acquiring a second copy of the weapon.
- Derive circumstances from a separate stream and lock the visitor’s purse on arrival. Never announce prospective senders. A collector trade needs an explicit decision because it removes an exceptional piece and ends the request. Store the surrendered weapon once, protect the towns’ exclusive drawings and retain the paid alternative until the player chooses.

## 2026-12-26 · Illustrated blueprints

- Use the weapon, component and exact style as the [image key](../exchange-book.ts). Both variants of each tier need distinct illustrations. The regional seal belongs to the design. Use the career record for the actual seller or teacher, date and ownership so a gift and a purchase can share the same art.
- Load drawings on demand and derive training cards from existing knowledge. This keeps images out of saves and lets older careers retain their dated training records. Separate inspection from the purchase control so the smith can examine a drawing even when short of silver.

## 2026-12-26 · Collector illustrations

Use the [same preview](../exchange-book.ts) for a collector’s lesson, a regional drawing and an owned style. A preview must leave the offer, silver, weapon and drawing ownership untouched. Successful barter files the exact style in the existing archive.

## 2026-12-26 · 12 portrait sheets

[Sheet 1](portrait-sheets/Sheet-01.png) replaces Iven as the visual reference for the entire cast, including the five story portraits the December 20 decisions originally preserved. The player chose Earl leaning on his sack. Posture, grooming, age and tools should help a smith understand who is asking for work. Keep the varied expressions and natural wear in the [portrait guide](GAME_DESIGN.md#meeting-someone).

Keep the [source sheets and export order](portrait-sheets/README.md) together under docs. The [game portraits](../textures/portraits/) retain their IDs and dimensions so that the same people appear in existing careers. The master keeps his six distinct lesson reactions. Check both fallback paths with the [portrait test](../portrait-assets.browser.test.cjs).

## 2026-12-26 · River Gate graphics and laptop frame times

- Keep the [farrier’s shed](GAME_DESIGN.md#13-a-working-farriers-shed) recognizable from the gate and the apprentice’s bench. Use the hearth, sunlight on the earth and lights at work surfaces to guide the eye. Keep a complete iron hood and brick firebox on Performance and during a failed masonry load.
- Bake static lighting when the room opens. Keep the fire, lamps and sky separate so the saved hour still changes the room. Limit [outdoor drawing](../workshop-view.ts) only when walls bound the view. Test the resulting pixels against the whole landscape.
- Use the smith’s real patterns on the [display](../rack-geometry.ts). Simplify fittings only on the stand, where ten full models used to dominate the opening view. Preserve the detailed models in hand and in inspection.
- Choose the lighting path at entry. Change only the [drawing resolution](../graphics-scale.ts) during ordinary movement. Automatic can use spare time on integrated graphics. Keep explicit presets, control sizes, timing windows and saves independent of the adaptation.
- Dim the design behind the three timed Forge panels with a still gradient. A full-screen blur cost frames even when the covered workshop drew nothing. Check [the four walks and the three timed stages](river-gate/workshop.md#test-a-laptop) separately. Only hardware measurements can close the laptop target.

## 2026-12-26 · Lives of Steel

- A signed sale, a copy and a design are different records. Otherwise a large house can train its owner without a single stroke or wipe out a master’s skill with its rough copies. Track commercial confidence separately.
- Model one owner’s report per shipment. Base the piece’s performance on its real construction. Give its bearer independent luck. An illustrated page stays available without running a simulation on every frame.
- Give one-bench players late decisions. A proving needs repeated good work and an example in public. Founding a school and reserving the pattern are mutually exclusive. Neither requires running a regional chain.
- Let costs matter without trapping a failed business. Missed rent stops further rent while the shutters are down. Free personal collection and paid freight are separate routes. Aggregate only quoted shop copies. Never automatically sell an original.
- Keep synchronous autosave for exit. Use immutable named volumes, a lightweight index and portable validated JSON. Never retire a previous volume until the new index commits.
- Integrate the workshop from `ed3edfe`. Keep its lighting, station positions, frame scaling and batched rack. Carry treatment coordinates and finish through the batch so opening Inventory does not change the appearance of a piece.

## 2026-12-26 · First pay, workshop history and new art

- Let either merchant close the first lesson. A valid sale is final even if the player leaves through the atlas. A recovery must never pay twice.
- Derive the Collection view from records already held. Keep one payment per deal and one history per numbered piece. Reserve public guild evidence for public work. Keep the hand-forged premium for personal effort at every stage.
- A later grind can lower the best grade as well as raise it. Preserve just the competing impressions needed for that decision and keep previously earned invitations.
- Keep rivals and pupils separate from the 150 buyers. Draw their portrait when the player actually meets them. Match the established dialogue sheets and keep source art, alternate poses and speculative scenes outside the playable build.

## 2026-12-27 · Acworth opening stock

Seed the shared Acworth market in newCareer for both routes. The first week offers 20 ore and 20 charcoal to support more local work. Using the existing market record preserves purchases on reload and leaves older careers, workshop inventory and later weekly allowances unchanged.

## 2026-12-31 · Forge in motion

- Keep one Forge interaction at River Gate. The camera moves into a close view of each tool within its existing mini-game. Gameplay still uses the time of the input. A slow frame, paused animation or failed model download cannot change a score.
- Build the bare blade or head with the Collection geometry and finish functions. Take the drawing from the reserved design, the achieved length from the hammer result and repair measurements from the saved piece. Independent geometry and uniforms keep the hot metal separate from the Collection. Use a plain dagger only for lessons. If an old record lacks the drawing, keep the gauges playable without inventing a blade.
- Sample the metal along its length so the hammer meets the selected section and the wheel supports the tilted edge. Borrow the viewer’s WebGL context while the station is open. Share model data with the workshop and release it when the last view closes. Keep the two source credits, changes and license with the models and in the Guide.

## 2027-01-01 · Music on the regional map

Keep the same player and volume when the map opens. Pausing for the whole dialog cut the score even when the map tune was off. Give the map tune playback only when the player selects it. Switching back releases the pause immediately and removes the close listener. Closing the map also releases it. Commission films, mute and tab visibility still govern playback.
