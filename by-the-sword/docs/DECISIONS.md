# By The Sword · Decisions

These constraints summarize the [campaign guide](GAME_DESIGN.md) and [roadmap](CAMPAIGN_ROADMAP.md) at `0e2212c`. They guide future development and do not imply every feature has shipped.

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

## 2026-12-19 · Match patrons to their place in early England

In this setting, only men serve as captains. [Lady Mara](GAME_DESIGN.md#2-a-commission-worth-remembering) pays for her brother’s retirement gift. He commands the river guard. Their family connection explains her introduction to Iven and keeps the buyer’s wishes distinct from the wearer’s duties. Apply the [role rule](GAME_DESIGN.md#roles-in-early-england) to authored and generated characters in the [campaign](CAMPAIGN_ROADMAP.md#first-playable-check).

## 2026-12-19 · Design for desktop only

Use the [desktop layout](GAME_DESIGN.md#desktop-only) to keep the workpiece, terms and actions legible together on a modest laptop. Test with keyboard and mouse, then with an Xbox controller. Existing touch controls and phone-sized test cases can stay, but phone playability is outside the [release checks](CAMPAIGN_ROADMAP.md#release-checks).

## 2026-12-19 · Turn weapons while browsing

Use the left stick or D-pad for menu focus. The right stick rotates a visible weapon immediately, so the smith can study the finish while browsing choices. B leaves the viewer in one press. Outside weapon views, the right stick scrolls long menus. Keep walking, map and timed controls in their own contexts.

In Stock, LT/RT still switch items. Hold X to zoom with the triggers or pan a close-up with the left stick. In the full viewer the triggers zoom directly. Wait for the left stick to center after panning so a release cannot move focus onto another item. See the [menu checks](../menus.browser.test.cjs) and [commission check](../gamepad.browser.test.cjs).
