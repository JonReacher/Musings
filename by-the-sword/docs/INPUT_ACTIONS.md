# By The Sword · Input actions

This inventory includes the [River Gate audio settings](../README.md#river-gate-audio), [materials](#session-12--materials), [set assembly](#session-13--build-a-set), [selling a set](#session-14--sell-a-set), [rework](#session-15--fit-and-rework) and [Wren, Wulfric and Second Watch](../README.md#wren-wulfric-and-second-watch). Start at [Forge](#three-ways-to-reach-forge) or jump to [walking](#walking-and-the-yard), [desk](#journal-and-stations), [orders and staff](#orders-and-staff), [saves](#rest-and-named-saves), [gallery](#design-tools-and-stock), [timed work](#timed-work), [inspection](#model-viewer-mark-and-delivery) or [travel](#map-and-correspondence).

## Reading the tables

- **Button** means focus the named control with Tab or Shift+Tab. Enter activates on press, Space on release. Click or tap activates on release. Holding does not repeat the action. A disabled or hidden control cannot activate. Where a row groups variants, each has the same binding and target rule. Other gestures and shortcuts are listed explicitly.
- **Focus** stays on a surviving button. The desk, gallery and inspection panel replace controls on render. A replaced control generally loses focus to the document. A selected part or highlighted station does not automatically get keyboard focus. Tab again to reach the next button. Native modal dialogs confine focus and normally return it to a surviving opener. Scroll long panels with wheel, touch drag or native keyboard scrolling where available.
- [main.ts](../main.ts) intercepts repeated Enter, Space and Escape before page shortcuts and button defaults, including through the map's shadow root. It leaves native fields, text editing, arrows and keyup alone. A fresh press can act immediately. Browser prompts own their own keys.
- **Checks** name a passing Chromium test by filename stem, e.g. `input` means [input.browser.test.cjs](../input.browser.test.cjs), `fp` means [fp.test.cjs](../fp.test.cjs). A name covers the stated example, not all devices, options or failure states. **Sim** means the rule ran in `npm run test:sim` without testing that UI. **Read** means source traced only. **Probe** means a separate scripted check recorded in the [log](DEVELOPMENT_LOG.md). Touch checks use Chromium emulation.
- **Xbox · check** is independent of the earlier device checks. **run** means a simulated Gamepad API path in [the opening run](../gamepad.browser.test.cjs). **menu** means [grid and device checks](../menus.browser.test.cjs). **room** means a simulated pad at the [moved Forge](../workshop.browser.test.cjs). **probe** means a separate Chromium check. **read** means traced only. No physical Xbox controller has been tested.

## Xbox controls

[One poller](../gamepad.ts) reads the first connected standard-mapped controller. Use HTTPS or localhost. Press and release a button with the game focused. Wait for neutral sticks and buttons on discovery, focus return or reconnect. The sticks have a radial 20% dead zone, then scale to full travel. A trigger engages at 55% and lifts below 30%. A button acts once on the press unless the row says hold. A held direction repeats after 380 ms, then every 115 ms. [Poller checks](../gamepad.test.cjs) use a controlled clock.

- **LB/RB** move the highlight between Workshop, Commissions, Assistants, Collection and Menu while walking. Press A to confirm. B or stick movement returns to walking. Inside a menu the bumpers change the current tab, journal category or Forge family, including Tools and Stock. **LT/RT** switch facing pages, the active weapon part, tool product or stock entry. Only bumpers wrap. LT stops at the first entry and RT stops at the last. The same limits apply to Z/C. A page change only moves focus. The journal keeps the current station available while browsing other categories.
- **A** in the tables means move with the D-pad or left stick, then select the named target. Left and right follow the row or adjust a focused value. Up and down move between rows and keep the column where possible. Hidden and disabled controls are skipped. Scroll long menus with the right stick. In a weapon viewer the right stick turns the model instead. Closing a dialog normally restores its opener. Rebuilt panels restore a safe control or choose an available action. The atlas surface and timed work have separate bindings below.
- **Keyboard and pointer** use the same panels. Q/E change the top category, Z/C change the second row, arrows or WASD move and Enter or Space selects a button. Tab remains available. Escape returns one layer. A focused field, the 3D canvas, the atlas surface and active challenges retain their own keys. Clicking or tapping a heading jumps to that page. Pointer input hides key and pad prompts. Controller input hides the cursor and workshop aim dot, including when switching from a mouse.
- **B** goes back one layer or cancels a route. **Menu** or **P** toggles the [settings menu](../start-menu.ts) outside other dialogs. From Settings press RB for Controls and again for Guide. Use the right stick or up/down to scroll either page. The look speed selector offers 0.6×, 1× or 1.5× for this visit. Change it with left/right or the normal picker. The sound setting toggles the same audio as the header. Graphics preferences still apply on reload.
- **Text grid** opens for save names or initials. D-pad or left stick moves, A enters one character, X erases, Y accepts and B discards. The same visible buttons take clicks, taps, Tab and Enter. Initials use A–Z and the current rank limit. Save names add digits and spaces. Blank save names cannot be submitted.
- **Confirm** means a separate in-game dialog starts on Cancel. Move to Confirm and press A again, or press B to cancel. The same buttons support keyboard, pointer and touch. Keyboard and pointer users starting a normal save operation still get the browser prompts below.
- **Timing** stays with the active stage. B can set work aside before heating and at the anvil or wheel. Confirm before discarding strikes or passes. Resume restarts the current stage with its paid materials. Once heating starts, quench or wait for the result. During routine work wait for the progress bar. Losing focus, disconnecting or changing input devices interrupts pad contact without scoring a lift.

See [controller dispatch](../controller.ts), [focus and values](../pad-focus.ts) and [text and confirmation dialogs](../pad-dialog.ts). The active screen owns each sample, including the atlas shadow root and its nested journal. Start leaves timed work and atlas input with their own dialogs.

## Title screen

[New Game, Load Game and Settings](../title-screen.ts) use the same grid controls as the journal. New Game starts selected. Move with up and down, W/S or the left stick or D-pad. Enter, Space, A or a click selects. Escape or B closes a save picker, confirmation or Settings. Confirmations start on Cancel. P and Menu open Settings from the title. Changing graphics before entering the workshop applies on entry.

Starting or restoring a career requests fullscreen on the final activation. Choosing a menu or cancelling a confirmation keeps the current display. While the painting covers the loading workshop, the game ignores input and the browser can still exit fullscreen. The [title check](../title.browser.test.cjs) delays a landscape texture, tries menu shortcuts and checks the order of the first workshop draw and audio activation.

## Session 21 · Freedom at River Gate

New Game opens **Work independently** and **Learn with the master** after any autosave confirmation. Up and down change the choice. Enter, Space, A or a click starts the selected career. Escape or B backs out. Automatic and named restores keep their opening.

In independent play, **Journal → Overview** offers each scrap lesson separately. Selecting one walks to the anvil. Choose **Open Forge** for the selected lesson. Escape, B or Back to work leaves even a first attempt. Completed sections stay saved. **Commissions → Decline for 3 days** puts only that patron brief aside for free. For a portrait, speak to the buyer first. Review later and B keep the offer. The [independent playthrough](../freedom.browser.test.cjs) covers both exits and the refusal with simulated Xbox input.

## Session 19 · Apprentice

| Context | Keyboard and mouse | Xbox | Effect and coverage |
| --- | --- | --- | --- |
| First Morning | Click or press Enter to take the job. G walks to the anvil. Open Forge → Tools → Nails and choose Make. | A accepts. Y opens journal routes. A opens the Forge and a new press makes the batch. B leaves Tools. | Only Make spends one ore, eight stamina and 45 minutes. Confirm the sale separately. Holding A and reloading preserve the first unfinished step. |
| Master’s lessons | Strike with Space or a click. At the wheel set 18°, 22° and 18° with ← / →. Hold Contact or Space and release at 50. Bronze on either gauge passes at a lower score. Enter confirms a result. | A confirms or retries. LS steers the bevel. RT strikes or holds Contact. Release RT to lift. | One Great blow and one acceptable pass per section. A miss offers Try again. Escape and B leave replays only. Successful sections survive reload. Continue from the hammer to the quench, grind and Tools → Nails within the Forge. Confirm Make separately. |
| Practice quench | Drag the bare blade to inspect. Click Heat Treat then Quench, or press Enter twice at the appropriate times. | RS turns the blade. A starts heat. RT quenches. A confirms, A or X retries. | Quench in gold to earn Excellent and continue to grinding. Early, late and timeout require another try. Paid heat treatment still commits the result. |
| Recipe book | J, then choose Recipe book or use Q/E. Z/C selects Forging or Refining. Use ↑/↓ to scroll a focused page. | Y, LB/RB, then LT/RT. Scroll with the right stick. | [Browse costs](../recipe-book.browser.test.cjs) without committing supplies or leaving the current station. |
| From ore to sale | Open from Overview. Click Next, Previous or Close. Escape returns to the journal. | Choose with LS or D-pad and A. B returns. | The master reviews the job in five pages using current supplies, skill and progress. No time passes. |
| Edwin and the letters | In Overview choose Take, Hand over, Accept or Decline. Close a portrait with Review later or Escape. | Move with the stick or D-pad and select with A. B closes a portrait. | Only acceptance sets a letter deadline. Returning later keeps the offer. Declining starts a quiet interval. |
| Master’s private replies | Click a reply or choose with arrows and Enter. | D-pad and A. | After a lost quench either reply keeps the materials spent. No timed action is interrupted. |

The [title check](../title.browser.test.cjs) starts fresh and restores older saves. The [apprenticeship check](../apprenticeship.browser.test.cjs) uses mouse and keyboard, with simulated Xbox for the required opening and hammer. The [controller-only regression](../gamepad.browser.test.cjs) starts from an earlier day-one save with the working knife available. Physical controller feel remains unverified.

## Session 20 · The disputed sale

| Context | Keyboard and mouse | Xbox | Effect and coverage |
| --- | --- | --- | --- |
| Osric’s payment, Overview and Collection | Click or select with arrows and Enter. Choose **Because of** to see the receipt. Later or Escape returns focus to the opener. | A opens the focused action. B closes the portrait. | The master interrupts once after payment. Reopen the same dagger’s warning or agreement. Reading leaves the career unchanged. |
| Make a plan | Choose Hammer, Help Osric or Supplies, then Confirm plan, Other choices or Later. | Move with the D-pad or left stick. Press A separately to confirm. | [Chromium](../incident.browser.test.cjs) checks a held A, B, keyboard, mouse, missing art, reload and named restores. Confirmation records one plan. Departure stays disabled. |

## Three ways to reach Forge

[stations.ts](../stations.ts) maps `forge` to index 3 and desk panel 3. [River Gate](../riverGate.ts) supplies its position and standing point. [first.ts](../first.ts) uses the same `enter` on arrival and manual interaction. [workshop.ts](../workshop.ts) opens the desk on that panel.

| Context and action | Binding and focus | Press, hold, release and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Walking · Forge pin | Button `#walk3` | One activation calls `go(3)`. The pin hides on approach, outside its view limits or when labels are hidden. Arrival opens the station desk. | workshop | Walk up and use A or RT, or use the journal · room, run |
| Journal · Walk to Forge | Station grid button `#visit3` or the master’s suggestion when Forge is next | Closes the desk, clears movement and routes to the same stand. Missing equipment removes the visit and blocks guidance. | workshop, fp | A · run |
| At the anvil · interact | E on the workshop document or button `#use` | E acts once on keydown while nearest and off route. The button is disabled in transit. No hold or release action. | workshop (E), button read | A or RT · room (held A) |
| Forge desk · Open forge or Tools | Buttons `#forgeStudio`, `#openTools`, `#forgeLesson` and `#forgeRework` | Opens [the Forge](../atelier.ts) for design, paid work, tools, a lesson or the selected extra pass. Browsing stock from elsewhere cannot start personal work. | fp, tools | A · run |

## Walking and the yard

[First person](../first.ts) handles the workshop document while visible and uncovered. The desk blocks movement. Alt, Ctrl and Meta combinations bypass gameplay shortcuts. [Trial controls](../trial.ts) replace walking actions at the straw knight.

| Context and action | Binding and focus | Press, hold, release and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Walk or strafe | W/S forward/back, A/D left/right on document. Drag `#stick` on touch or narrow screens | Hold to move, release or lose capture to stop. Movement takes over a route. Blur clears movement. Full speed 2.35 m/s. One step per 0.84 m, independent of Shift. | fp, workshop, probe. Stick read | Hold LS · room (dead zone) |
| Turn or tilt | Hold arrow keys, move locked mouse or drag from canvas | Keyup ends key turn. A free cursor can click labels without turning. Drag ends on capture loss. Manual turn cancels a route. Free mouse movement during a route is ignored. | fp, smith-save. Swipe read | Hold RS, LT slows, RS click levels · room (turn) |
| Follow the master | Click the workshop action or press G | Routes to the next task up to the first weapon. Purchases and sleep require a separate choice. | first-weapon | Choose his action from the desk |
| Show cursor or steer | Tap Alt to toggle. Click empty canvas to request pointer lock | While captured a click uses the nearby station. Escape releases capture. Menus release the cursor and a gesture on return can restore capture. If denied, drag to steer. | smith-save (Alt, journal, denied lock) | Direct stick control. No capture needed |
| Hide or restore labels | H on document | Once per press. Toggles pins, aim and purse. Nearby Use remains available. | input | D-pad up · room |
| Start a route or use nearby equipment | Station pin button or journal button. E or Use when near and in view | Same rules as Forge. Walking needs no hold. WASD or arrows take over. Escape stops the route. An unreachable stand clears the destination. A reload returns to the gate. | workshop (D, left arrow, Escape, reload), poster, fp, yard sim | A or RT at a nearby station. Y opens routes. B stops, either stick takes over · room. Station arrival · run |
| Open or close desk | J once on keydown to open, Journal button to toggle. Escape, Close button or pointer down on exposed canvas to close | Opening stops movement and exits the trial. J is inactive while reading or testing. Canvas down closes without also starting a drag. | smith-save, fp, workshop. Canvas read | Y opens, B closes · run |
| Knight · move or circle | W/S or ↑/↓ for distance, A/D or ←/→ to circle, or stick | Hold as for walking. Camera tracks the knight. Full speed 1.35 m/s, same stride. Shift has no effect. | trial, probe. Stick read | Hold LS · run |
| Knight · Sweep, Rise, Drop | Space/R/F on keydown, left/right/middle mouse down on canvas, tap canvas for Sweep, or respective toolbar buttons | One swing per press. Space means Sweep even with a toolbar button focused, use Enter for that button. Requires forged stock. Recovery can queue one swing. After three contacts, practice only. | trial (keys, mouse, toolbar), touch read | X / Y / RT · run |
| Knight · Next item or Leave | Buttons `#cycle`, `#leaveTrial` or Escape once to leave | Cycle only with multiple forged pieces. Changes test piece without equipping. Leave clears the current swing. | trial (cycle, Escape), Leave button read | LB/RB next, B leaves · run (leave) |

## Journal and stations

[Workshop desk](../workshop.ts) buttons use the active career. `#walkN` uses the station index below. The first five visit IDs use that same number. The last five use names. Only the knight has no desk panel.

| Context and action | Binding and focus | Effect and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Desk navigation | Overview, Inventory, Perks, Orders, Staff, Accounts, Recipe book, current station and Mark buttons. Walking HUD has Inventory and Smithing buttons | Change panel. Mark needs a signature. Next step opens the suggested panel or walks to equipment. Low stamina can offer a Rest route. | fp, trial, input. Low stamina read | LB/RB tabs, LT/RT pages, X Inventory, Y Overview, A links · run, menu |
| Accounts · cashbook and workshop | Q/E or select Accounts, Z/C between pages. Read the ledger, select Buy permanent rights and confirm or cancel. | Read-only until confirmation. Requires 240 silver, once. Collect at Trade leads to the stall. | [Accounts](../accounts.browser.test.cjs) | LB/RB tabs, RT to purchase, A then confirm, B cancels · simulated |
| Blackfen · Trade, Customers and Forge | Collect the weekly lot, compare Blackfen Masterwork, choose a price and select the billet at the Forge | Requires rights and 6 silver for pickup. One per week. Delivery checks the actual source, fittings, grade and handling. | [Accounts](../accounts.browser.test.cjs) | Focus, A to select, B to return · read |
| 0 Refine · `visit0` | Recipe buttons `ref0–7` | Make charcoal, crude iron, wrought iron, iron, steel, fine steel, Thamaskene or direct steel. Needs displayed skill, stamina and inputs including charcoal except for making charcoal. | fp, poster (charcoal), others read | A · run (charcoal) |
| 1 Smelt · `visit1` | Piece button `smeltN` | One firing per choice. Consumes selected relic or finished item, charcoal and stamina. | fp (relic), finished read | A then confirm · run (relic) |
| 2 Trade · `visit2` | Select a supply, type the number of lots or use − and +. Tab to Buy and press Enter, or Escape to cancel. | Check silver, price per lot, total, balance and finish time before paying. A dagger or Acworth billet uses the same metal allowance as ore. | [Supplies](../supplies.browser.test.cjs), fp, integrated, billets | Left/right on quantity, Down to Buy, A confirms, B cancels |
| Trade · recovery and travel | Go foraging (`forage`) or Travel for supplies (`tradeMap`) | When missing ingredients are unaffordable, forage six working hours for the shortfall. Travel opens the atlas. | proficiency, billets | A · read |
| Trade · Stable & supplies | Buy horse or Buy wagon on the facing page | Starts empty. Each purchase adds one, up to six of each. Shows free and owned counts. | [trip test](../trade-trips.browser.test.cjs) | RT to facing page, A · read |
| Trade · sell from stock | Sell from stock button | Opens Stock. Selecting Design here allows preview only. | Read | A · read |
| 3 Forge · `visit3` | [Forge buttons](#three-ways-to-reach-forge), Choose your mark, Production & staff | First mark needs nail practice and Smithing 5. Staff opens Production. | fp (mark), staff shortcut read | A · run (Tools, mark, gallery) |
| 4 Rest · `visit4` | [Rest and save buttons](#rest-and-named-saves) | Opens cot and named slots. | shift | A · run |
| 5 Guild poster · `visitPoster`, 6 Market rates · `visitMarket` | Route buttons, then scroll the desk | Read-only images. Use normal desk navigation to leave. | poster, market read | A then scroll RS · read |
| 7 Coffee & food · `visitFood` | Black coffee, Bread & cheese, Return to work buttons | Buy each once per day with sufficient silver below 120 stamina. Return closes desk. | Sim (meals), UI read | A · read |
| 8 Display · `visitDisplay` | Inspect stock button | Rack and table are previews only. Open Stock to choose an item. | Read | A · read |
| 9 Straw knight · `visitKnight` | Yard button or pin, also Inventory test button | Route starts [trial](#walking-and-the-yard) with requested ID, equipped piece or first forged piece. Empty stock shows a hint and Leave. | trial, empty read | A · run (via Inventory) |
| Inventory · item actions | Test / Continue test / Practice, Inspect, Equip / Unequip, Sell, Smelt buttons per row | Test needs knight and forged parts. Inspect requires forged sword or dagger. Equip requires an ID. Sale is immediate. Smelt routes to the station for a separate choice. | trial (test, practice), others read | A, confirm weapon sale · run (test, inspect) |
| Inventory · browse | Goods count or Browse stock in 3D buttons | Opens Production or Stock respectively. | Read | A · read |
| Perks · raise Endurance | Raise Endurance button | Spends one available point. Listed level perks are automatic. | Read | A · read |
| Routine work in progress | `#working` modal, no action or keyboard target inside | Blocks other input and cancels Escape. Wait for work or sleep to finish. Only the result is saved. | fp, delegation, tools | Wait · run |

## Orders and staff

[Workshop](../workshop.ts) owns patron offers and visitor popups. [Ledger](../ledger.ts) renders village orders and jobs using [shift.ts](../shift.ts). All controls here use the single-activation button rule.

| Context and action | Binding and focus | Effect and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Overview · Ask the master | Follow his suggestion, choose Back to journal or press Escape. | Return focus to the link or go to the suggested station or conversation. The player must accept a brief separately. | [portraits](../portraits.browser.test.cjs) | A, B · read |
| Trade or Inventory → Regional markets · independent | Choose a weapon from the list. Compare the two offers and confirm Sell locally or Export. Escape exits. | Browsing is free. Handover takes 30 minutes. Woolford shows the net price and closes its export wagon every seventh day. | [regional markets](../regional-markets.browser.test.cjs) | Left/right change stock, Down reaches the bids, A confirms, B backs out · simulated |
| Commissions → Customers · independent | Click a region or use Q/E. Arrows or WASD and Enter choose a buyer, contact, request or stock quote. Escape backs out. | Browsing is free. Confirm introductions, sales and requests. Accept fixes terms. Decline or release pauses ordinary requests for three days and closes a matching sword request permanently. Deliver pays once. | [customer book](../customers.browser.test.cjs), [introductions](../referrals.browser.test.cjs) and [repeat work](../requests.browser.test.cjs) | LB/RB change regions, D-pad and A select, B cancels · simulated |
| Collection · independent resale | Open a signed sword, choose Arrange sale and confirm. View matching sword request opens the buyer directly. | Cancel leaves the owner in possession. A confirmed resale pays the seller. The new owner can pay the smith for a separate matching sword. | [ownership](../ownership.browser.test.cjs) | D-pad and A choose, B cancels or returns to the receipt · simulated |
| Overview · Wren | Speak to Wren with a free dagger. Choose the guard reply or Later. | One press records one private demonstration. Escape returns to Wren. A missing portrait keeps both buttons. | [contacts](../contacts.browser.test.cjs) | Held A, B, A after release · simulated |
| Overview · Wren’s pair | Reopen Wren, review both IDs and the premium, choose Sell pair or Later. Ask for his name on the receipt. | Selling moves both pieces. The introduction can wait. Reopening keeps the receipt and returns focus to Wren. | contacts | A, B · read |
| Journal, board and Collection · patrol | Patrol report or Because of opens the dated letter. Because of · First Light opens the receipt. Back to report returns to the letter. | Reading has no cost. Escape closes to the original button. Second Watch uses the standard patron controls and a prefilled draft. | [patrol](../patrol.browser.test.cjs), [wharf](../wharf.browser.test.cjs) | A to receipt, B to journal · simulated |
| Overview · patron brief | Accept `briefN` or Release brief buttons. Last Crossing and First Light open conversations. | Accept each unlocked brief once. Review later keeps the invitation. Release appears from brief index 2 when that commission has no unfinished piece. It frees matching stock. | fp (Osric and Mara), release read | A, confirm release · run (accept Osric) |
| Overview · First Light | Speak to Quartermaster Iven. Accept brief has focus. Review later or Escape returns to the speaker button. | A held press cannot accept. Acceptance returns to the Commission heading. Missing art keeps both choices. | [integrated](../integrated.browser.test.cjs) · click, Enter, arrows, Escape, muted fallback | A opens, release and press again to accept. B returns · simulated |
| Journal · village business | Orders or Staff categories | Orders opens even when empty. Plan production opens staff. The Orders page links to Production. | shift, delegation. Order links read | LB/RB or A · read |
| Visitor popup | First focus on Accept order. Decline, Review later or Escape | At most one visit a day from Smithing 30, no busy or pending work. Accept or decline opens orders. Later or Escape leaves the offer available. | Sim (eligibility), UI read | A, confirm decline, B later · read |
| Village orders | Accept order, Decline, Deliver from stock buttons | Offer depends on Smithing, renown and trust. Accept fixes deadline and pay. Decline costs trust. Delivery needs enough goods or qualifying uncommitted weapons. | Sim (delivery), UI read | A, confirm decline · read |
| Assistants · open and close | Header → Assistants or Manage assistants from Trade or Staff. Close or Escape | Opens on Close. Arrow keys or Tab navigate enabled actions. Scroll the portrait list independently of the totals. | [assistants](../assistants.browser.test.cjs), menu | LB/RB then A, D-pad, B · menu, assistants. Right stick scroll · read |
| Assistants · hire or pay | Hire or Pay on the named row | One charge. Requires enough silver. After payment focus returns to that person’s work button. | assistants · keyboard and click | A · read |
| Assistants · fire | Fire, then confirm or cancel | Requires an empty queue and settled wages. Pointer and keyboard use browser confirmation. Cancel leaves employment unchanged. | assistants · cancel and confirm | A → Confirm → A. Cancel has initial focus · assistants |
| Assistants · assign or manage | Assign work or Manage work. Staff → name buttons switch workers. | Opens Staff on the chosen person. Switching resets quantity to one and leaves all queues intact. | assistants | A · read |
| Assistants · trade trip | Trade trip → Destination → choose lots → Send. Tab between fields and use arrows to change quantities. Escape or × to cancel. | Quote only until Send. Needs a free horse and, above two lots or three weapons per leg, a free wagon. Reserves silver and outgoing goods, then settles on return. | [trip test](../trade-trips.browser.test.cjs), [Sim](../trade-trips.test.ts) | D-pad up/down to move, left/right to change. A sends on Send, B closes · trip test |
| Production · repeats | Quantity buttons `qty1–10` with an assistant | Selects count for routine assignments and goods sales. Default one. Special tasks stay single. | delegation (3), assistants | A · read |
| Production · goods | Walk to Forge → Tools, Sell nails or horseshoes buttons | Walk opens Forge desk. Sell needs enough batches in stock. | delegation (walk), assistants (sale) | A · read |
| Staff · routine jobs | Assign nails, horseshoes or charcoal with `assign0–2` | Requires hire, energy, no arrears and applicable ore or wood. Reserves on assignment. | delegation, assistants (charcoal) | A · read |
| Staff · refine or smelt | Task buttons `jobN` | Requires hire, no debt, skill, stamina, inputs and unmarked salvage for smelting. | Sim, assistants (refine) | A · read |
| Staff · cancel or pay | Cancel `cancelJobN`, Pay arrears buttons | Cancel waiting jobs to refund purchases or return materials once. Restore local allowance only in the same week. Pay requires debt and enough silver. | assistants (cancellation), Sim | A · read |
| Staff · collect | Staff → quantity → `collect-ore`, `collect-wood`, `collect-charcoal` or `collect-dagger` | Reserve payment and weekly stock immediately. Delivery takes 30 minutes per lot after previous jobs. | delegation, supplies | A · read |

## Rest and named saves

[Ledger](../ledger.ts) uses `makers-slots-09`. Automatic saves use `makers-career-v2`. For non-pad controls the browser owns `prompt` and `confirm`, their focus, text editing and platform shortcuts. In each prompt choose OK or Cancel by click, tap or keyboard. Enter normally accepts, Escape cancels. Page repeat handling cannot see browser chrome. Tests answer these dialogs through Playwright.

[Portable saves](../README.md#move-a-saved-game-to-another-computer) add **Download JSON** to each title save row and each named save at Rest. Rest also offers **Download current game (.json)**. Use right from a title save to reach its download button. On the other computer select **Load Game → Import JSON** using a mouse or keyboard. The browser owns the file picker and may require a direct click or keypress. Confirmation starts on Cancel. The [transfer check](../save-file.browser.test.cjs) covers simulated Xbox focus, native file selection and reload.

| Context and action | Binding and focus | Effect and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Cot · sleep or leave | Rest until morning or Return to workshop buttons | Finish the final nails before sleeping. Exhausted older careers can recover early. After dawn, work or travel before resting again. Save, load and download stay available. Return clears the slot mode and closes the desk. | apprenticeship, contests, shift, tools (sleep), Return read | A or B to leave · run (sleep) |
| Cot · choose slot list | Save game or Load game buttons | Switches mode. Empty list reports no saves. Unreadable library shows an error. | shift, error read | A · run |
| Save · name a new slot | Name a new save button → native text prompt | Type, repeat, paste and edit. Trimmed to 48 code units. Blank or cancel does nothing. Duplicate name asks to overwrite. | shift (escaped name), duplicate read | A then text grid · run |
| Save · overwrite | Overwrite beside named slot → native confirmation | Replaces that snapshot only on OK. | shift | A then confirm · run |
| Load · restore | Load beside named slot → native confirmation | On OK replaces the automatic career and reloads at the gate. | shift | A then confirm · run |
| Either list · delete | Delete beside named slot → native confirmation | On OK removes just that slot. Storage errors show a message. Automatic save failure reports session-only play. | shift, errors read | A then confirm · run |

## Design, Tools and Stock

[Gallery](../atelier.ts) delegates clicks to the closest enabled button outside the model section. Busy and timed work block gallery actions. [Tool quotes](../toolGoods.ts) use one batch in this gallery.

| Context and action | Binding and focus | Effect and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Commissions · open and select | Header, Forge desk or Forge catalog → select a brief | Show active and available work. Start selects the order. In the yard walk to the Forge yourself. In the Forge it opens the matching family and draft. Make for stock clears the assignment. | [Commission board](../commission-board.browser.test.cjs), menus | LB/RB then A in yard, D-pad and A, B to return |
| Commissions · work | Resume or Scrap & restart, Test at straw knight, Sell or Deliver | Select the paid piece, then open the Forge and confirm Resume at the saved stage. Confirm sale or scrap. Test the selected ID. Review the finish before delivery. Village orders use stock. | Commission board | A, confirm destructive actions · read |
| Forge stages · set aside | Set aside at the anvil, before heating or at the wheel | Confirm at the anvil and wheel. Resume the current stage from the beginning. | Commission board, gamepad | B, confirm as prompted |
| Gallery · change page | Design, Stock, Tools, New design buttons | Stock selects first row. New design appears on an empty rack. | atelier, tools. Empty read | LB/RB or A · menu |
| Gallery · leave | Exit button or Escape on keydown | Returns to workshop. Escape consumes one layer and leaves the reopened desk up. A modal must close first. | workshop, atelier | B · run |
| Design · family | Sword, Axe, Polearm, Dagger, Mace buttons | Selects that family and first slot. Plans survive switching families within this visit. | atelier | LB/RB or A · run, menu |
| Design · part, tier, style | `data-slot`, All or I–V tier, `data-pattern` buttons | Only a selection adds a silhouette to the dark board and advances to the first empty slot. Focus and hover leave the plan unchanged. Selecting a locked pattern can show its shape. | atelier (parts, styles), tier read | LT/RT slots, A selects · run (slots, styles) |
| Design · Design specs | Sword and Mace button `designSpecs`, then a preset and three sliders. Inertia is calculated. Use Tab and arrow keys or drag. | ◆ marks requested styles. Changing a preset leaves the selected parts alone. Use plan keeps the draft with this commission or for the current stock design. Escape or Cancel discards edits. | [specs](../specs.browser.test.cjs), including 320 px | A opens or applies. Up and down move between sliders. Left and right change one step. B keeps a chosen preset. Otherwise it closes without applying · simulated in specs |
| Design · start forging | Forge button `makeA` | Needs Forge, all parts learned and selected, practice, mark, skill, 40–120 stamina, one charcoal, 2–4 bars and no pending group. Reserves and saves a separate plan before opening hammer. | career, atelier, delegation | A · run |
| Tools · select and make | Nails or Horseshoes buttons, Make button | Requires Forge, ore and stamina. Wait for work. Opening milestones may return to the journal. | tools, fp | LT/RT product, A makes · menu, run (nails) |
| Tools · sell | Sell button `sellTools` | Needs one batch in stock. Immediate sale. | Read | A · read |
| Stock · select or sell | Item row `data-stock` or Sell button `sellA` | Select to inspect model, sell current piece immediately. Empty stock has neither action. | atelier, career (sale), row read | LT/RT or A selects row, A on Sell then confirm · menu (row), sale read |
| Stock · handover | Commission button | Opens inspection for forged sword or dagger. | fp, grind | A · read |
| Desk · unfinished work | Resume, Rest to recover stamina, Scrap unfinished work buttons | Walk to the Forge, open it and choose Resume on the numbered piece. The saved stage restarts when there is enough stamina to finish. Rest routes to cot. Scrap asks native confirmation and never refunds supplies. | career (all stages), rest and scrap UI read | A, confirm scrap · run (resume, cancel scrap) |

## Timed work

[Hammer](../hammer-ui.ts), [heat](../heat.ts) and [grind](../grind-ui.ts) open modal dialogs. Escape cannot dismiss them. Reload returns to the journal with the last committed stage saved. Partial traces restart. Background tabs pause hammer and heat. Grind interrupts contact.

The [proficiency check](../proficiency.browser.test.cjs) compares the anvil, gold and Lift brackets after reload on unversioned and version 2 saves. The [simulation](../proficiency.test.ts) also replays version 1. New work shows gold at 16–24° and bronze out to 14–26°. Lift uses the saved timing fraction. Earlier reservations retain 18–22° gold. An oblique view shows the edge on the stone and a side view shows the tilt. Contact produces sparks. Xbox prompts follow the active device in all three dialogs. A simulated RT press tests the shortest anvil bracket. See the [hardware playtest](SKILL_AND_TIMING_BASELINE.md#session-09-proficiency) for timing on a physical controller.

| Context and action | Binding and focus | Press, hold, release and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Anvil · select zone | 1/2/3 on keydown or Base/Middle/Tip buttons | Selects only. Repeats reselect. Disabled at review. | hammer | LS or D-pad cycles · run |
| Anvil · strike | Space anywhere in active dialog on press, or Strike button with initial focus | Uses the press timestamp for keys and pointers and the poll time for RT. One strike, no repeated hit while held. Ignores first 200 ms of each sweep. Space overrides focused zone. A valid strike swings the hammer, plays a recorded hit when sound is on and moves to the next unfinished zone once this one is complete. | hammer (keyboard, touch, click, delayed dispatch) | RT · run |
| Hammer review · correct | Redo button | One offered replacement for surplus or imperfect timing. Refocuses Strike. | hammer | X · run |
| Hammer review · resolve | Commit & continue or Scrap button | Strike hides at review and the result action receives focus. Resolve once. Successful commit opens Heat Treat with focus but leaves timer stopped. | hammer (commit and held Enter), scrap UI read | A, confirm scrap · run (commit) |
| Heat · start and quench | Heat Treat button with initial focus becomes Quench | Only the blade or forged head appears. Two separate activations. Quench uses the press timestamp. Timeout at 4.4 s. Repeated Enter/Space and extra double-clicks cannot submit again. | heat, hammer, grind | A starts, RT quenches · run |
| Heat · leave result | Same button now Continue to Grind or Return to Design | Fresh activation after result. Success opens Contact. Loss returns to design. | grind, heat | A · run |
| Wheel · lower or raise | ←/→ keydown, or respective arrow buttons | Arrows repeat by 5, even during contact. Pointer down adjusts once, including second finger. Enter on focused arrow also adjusts. Bounded 0–100. | grind | LS or D-pad left/right · run |
| Wheel · grind and lift | Space down in active dialog or primary pointer down on Contact, initially focused | Hold for contact and release same key or captured pointer to lift. Enter alone cannot hold. Blur, capture loss or visibility change interrupts. Next pass refocuses Contact. Final lift focuses Finish. | grind (touch, keys, cancellation, reload) | Hold RT, release to lift · run |
| Wheel review · rework | Rework button | Offered once below 90, disabled without stamina. Replays the named pass at quoted cost. | grind | X · read |
| Wheel review · finish | Finish & stock button | One new activation commits the reviewed piece. Duplicate or stale submissions ignored. | grind | A · run |

## Model viewer, mark and delivery

[main.ts](../main.ts) owns the header, shared dialog, viewer and inspection panel. The live 3D canvas appears for Stock, heat treatment and full inspection. Design uses thumbnails. The guild recognition trial here is separate from the yard trial.

| Context and action | Binding and focus | Press, hold, release and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Header · Workshop | Workshop button | Returns to the room and leaves the viewer or gallery. | Read | B from gallery or viewer · run |
| Header · toggle sound | Speaker button or Menu → Settings → Workshop sound | Toggles music, birds, workshop effects and tones. The browser remembers the choice. A click or key may be required to start audio. Map music has its own toggle. | [audio](../audio.browser.test.cjs) | Menu → Workshop sound → A · read |
| Settings · music volume | Tab to Music volume and use the native picker | Off, Faint, Soft (default) or Full. Off keeps birds and effects. Muting Workshop sound disables this picker and preserves the selection. | audio | Left/right changes the value · [simulated](../audio.browser.test.cjs) |
| Yard · header | Workshop, Commissions, Assistants, Collection or Menu button | Use a heading directly or Tab and Enter. | menu, room | LB/RB wrap through the five headings. A selects, B cancels. No station routing · room, menu |
| Header · Menu | Menu button or P. Close receives keyboard focus. Q/E or click Settings, Controls or Guide | Scroll the bindings and guide with up/down or wheel. P closes Menu. | menu, input | Menu opens or closes, LB/RB change tabs · menu |
| Settings · fullscreen | Enter fullscreen button, click or Enter | Exit fullscreen returns to the window. Browser restrictions show a message. | menu (enter, exit and blocked) | A subject to browser activation policy · read |
| Settings · Start game in | Choose Fullscreen or Windowed | The browser remembers this preference across careers. If a fullscreen request fails, launch continues in the window. | title (mouse, Enter, windowed and blocked) | Left/right to change · read |
| Settings · change graphics | Tab to Workshop graphics select | Choose Automatic, Performance, Balanced or High with arrows or native picker. Change saves a local preference for reload, or reports storage failure. | input, graphics (High to Performance), failure read | Menu, left/right changes value · run (look speed) |
| Menu, register, trace, collection | Close button or Escape | Close once, normally returning focus to opener. Closing an incomplete trace discards its progress. | input (Menu), other close paths read | B · run (Menu) |
| Header · browse archive | Collection button → entry buttons | Hidden in gallery. Empty until delivery. Entry opens the saved piece. Eligible swords also show resale bids. Return to workshop button exits. | Read | D-pad down when walking, A for entry · read |
| Inspection panel · unlocks | Rank button, or View skill unlocks during first mark | Opens guild register in shared dialog. Tiers are read-only. | Read | A · read |
| Model · rotate | Focus `#scene` and use arrow keys, drag or swipe at 1×, Shift-drag when zoomed | Arrow presses repeat. Captured pointer moves rotate until released. | Read | RS rotates immediately while LS or D-pad moves focus. B exits the viewer. RS turns directly during heat · menu (Stock), run (inspection), heat read |
| Model · zoom and pan | Wheel, pinch, double-click canvas, − and + buttons. Drag or swipe when zoomed | Continuous wheel or pinch, one step per button. Double-click enlarges or resets. Zoom 1–10×. Release ends pan. Heat hides viewer buttons. | Read | LT/RT zoom in the full viewer. X + LT/RT zoom in Stock. Hold X and move LS to pan a close-up, then center LS to resume browsing · menu (Stock), run (viewer zoom) |
| Model · target a detail or reset | Hilt, Blade, Seal and reset buttons | One activation repositions view. Detail buttons only in full viewer. Reset also resets lighting. | Read | A · read |
| Model · lighting | Light direction slider | Drag or touch continuously or press/hold arrow keys on slider. Ends on release. Hidden in heat. | Read | Left/right on slider · probe |
| Mark editor · symbol | Unlocked symbol buttons | Selects draft and zooms to seal. Existing marks stay on earlier work. | Read | A · read |
| Mark editor · initials | `#letters` text input, physical or screen keyboard | Type, hold, edit or paste. Uppercase A–Z up to 1/2/3 letters at 3/8/15 guild points. No Enter submission. | input (repeated E and J) | A on field, text grid · probe |
| Mark editor · trace or cancel | Set / Update maker’s mark, Keep current mark buttons | Set/Update opens trace. Keep returns without saving a change. First mark offers unlocks instead of Keep. | fp, input (open trace), Keep read | A · run (Set) |
| Trace · follow points | Tap or press the lit SVG point and drag with pointer held, or Trace point button `step` | Each hit advances in order. Release stops dragging. One button activation per point. Returning to start saves the mark. | fp, input (steps and reload), drag read | A per point · run |
| Inspect · choose finish | Moonsteel, Midnight, River mist buttons | Accepted active brief only. Saves finish and restores button focus on rerender. | Read | A · run |
| Inspect · keep or hand over | Keep in stock, Deliver or Guild trial buttons | No acceptable active brief gives Keep only. Deliver completes immediately. Guild trial opens identification. Stock, inspection and Collection show the saved measurements. | fp, grind (delivery), specs (trial and return), Keep read | A · run (deliver) |
| Guild trial · inspect candidates | I, II, III buttons | First selected for comparison. Each choice updates model without committing. | Read | A · read |
| Guild trial · submit or leave | Identify & deliver or Return to workshop buttons | Wrong choice gives feedback and allows retry. Correct choice delivers once. Return leaves without delivery. | Read | A, B leaves · read |
| Delivery receipt · return or update mark | Return to workshop or promotion button | Promotion only on rank gain. Opens mark editor. | fp (return), promotion read | A · run (return) |
| Last Crossing demo · delivery | Deliver or a correct choice with Identify & deliver | Start the tournament final automatically. Read both replies after the fight, or select Report. Close to return to the receipt. | [Mara demo](../mara-demo.browser.test.cjs) | A · read |
| Delivery receipt or Collection · watch | Watch final or Watch fight on eligible archived swords | Open the replay dialog for Last Crossing or First Light. On close, restore the opener. Delivery pays once. | [encounters](../encounters.browser.test.cjs), [specs](../specs.browser.test.cjs) | A · read |
| Encounter · review | Pause, Resume or Replay, timeline, Sound on or Muted, Report and close | Move the timeline to pause on a frame. Report seeks to the end. Escape or close stops animation and audio. Hiding the page pauses play. | encounters (pointer and Escape), visibility read | A selects, adjust the slider with left/right, B closes · read |

## Map and correspondence

[regional-map.ts](../regional-map.ts) opens a modal containing the [atlas](../atlas/map.js) shadow root. Its travel journal and Gifts are separate modals. Each pauses a running trip and restores only a pause it introduced. Workshop keys are inactive here.

| Context and action | Binding and focus | Press, hold, release and limits | Checks | Xbox · check |
| --- | --- | --- | --- | --- |
| Overview · enter map | Regional map & gifts button | Focuses viewport. Restores current town or saved journey including deliberate pause. | regional-map, input | View from yard or desk, or A · run (View) |
| Map · preview route | Hover a town or Tab to it | Focus pans to town. Highlight, distance and arrival time clear on leave or blur. Inactive en route. | Read | Focus town · read |
| Map · pan | Arrow keys in atlas or primary drag/swipe on viewport | Repeat arrows in 95 px steps. Drag after 5 px. Release or cancel ends movement. Drag suppresses accidental travel for 120 ms. | Read | Hold RS · probe |
| Map · zoom | +, =, − keys, zoom buttons, wheel, pinch, double-click empty map | Keys repeat. Wheel and pinch zoom about pointer or midpoint. Double-click switches between 1× and 2×. Limits 1–3.5×. | Read | Hold LT/RT · probe |
| Map · locate | Find traveler button, Home or 0 key | Button follows moving wagon or centers town. Home/0 return to current town at 1×. | Read | A · read |
| Map · travel | Town button on painting or Kingdoms list | One choice starts route and focuses viewport. Towns and list rows disabled during travel. Arrival charges three minutes per road mile once, including Skip. | regional-map, input | A · run (list) |
| Map · current location | Current town or satchel → Kingdoms. Wulfhamstead reopens Nell. Hrafnaburh reopens Wulfric after introduction. Other current rows find the traveler. | Available at rest. Journal opens with Close focused. | input, regional-map (satchel), integrated (Wulfhamstead), contacts | RB focuses satchel, A opens · read |
| Wulfhamstead · trade | Move right from Gifts & letters to Buy charcoal. | Available on a new visit for 2 silver, once per day. Second trading day adds Wulfric if unknown. Back to map remains available. | contacts | D-pad, A or B · read |
| Away markets · supplies | Choose Trade · Buy supplies on the map or Buy supplies with Nell. Enter lots per good or use − and +. Buy or return to the map. | One mixed basket per arrival. The purse, total, balance and finish time stay visible while the list scrolls. Only Nell’s charcoal counts toward the introduction. Acworth returns to local Trade. | first-weapon, billets, [supplies](../supplies.browser.test.cjs) | Up/down through rows, left/right on quantity, A on Buy, B cancels |
| Hrafnaburh · iron | Arrive or select the marked town. Buy two or choose Later. | One lot per visit for 6 silver, at most once daily. A refusal leaves Back to map focused. Closing returns focus to the town. | contacts, wharf | B, A to reopen, A to buy · simulated |
| Wulfhamstead · Nell | Gifts & letters has focus and opens Woolford. Back to map or Escape returns to the town. | Finishing or skipping opens one visit. Reload during a visit restores it on map entry. Reading and reopening are free. | [integrated](../integrated.browser.test.cjs) · click, Escape, reload, reduced motion | A selects, B to town, B again to journal · simulated back |
| Travel journal · history and pages | Book button opens Journeys. Kingdoms or Journeys tab buttons switch pages | History is read-only. Choosing another town closes journal and starts travel. | regional-map, input | Y for book, LB/RB tabs · run |
| Travel journal · back | Close button, Escape or click/tap outside panel | One layer. Focus returns to opener if still present. Keyboard tab activation stays inside. | regional-map (Escape), input (tabs), backdrop read | B · probe |
| En route · pause or resume | Space on viewport at keydown or Pause / Resume button | Once per press. Space on a focused button uses normal button activation instead. | input, regional-map (pause and restore), manual resume read | A · run |
| En route · skip | Skip to arrival button | Completes same trip immediately, including when paused. Hidden at rest. | regional-map | A · run |
| Map · play or mute music | Map audio button | Toggle per activation. Initially off. Stops on map exit. | Read | A · read |
| Map · open post | Gifts button or one of five envelope buttons | Gifts selects local office or River Gate. Envelope targets its own office. Back to map receives focus. | regional-map, input | X or A · run (X) |
| Gifts · select address | River Gate, Woolford, Bellminster, Ashwick or Highcourt buttons | Refocuses selected address. Unknown contacts show introduction guidance. Correspondence and deliveries are read-only. | regional-map (Woolford, Ashwick) | LB/RB or A · run (RB) |
| Gifts · choose piece | Send from stock select via arrows or native picker | Change immediately previews terms and refocuses select. Only known contacts with eligible, uncommitted pieces. Blank choice clears preview. | regional-map | Left/right on list · read |
| Gifts · dispatch | Confirm gift button | Requires piece, fee and courier availability. Removes item and equipment if necessary. Returns focus to region and reports result. | regional-map, gifts sim | A · read |
| Gifts · back | Back to map button or Escape | Closes only post and restores map opener. | input, regional-map | B · run |
| Map · exit | Back to workshop journal button or Escape | Saves unfinished trip, closes map, refreshes desk and refocuses Regional map & gifts. | regional-map, input | B · run |

The twelve town targets are Acworth, Ashwold Keep, Bastards Haven, Brackenford, Dunstanmere, Eorlstan, Hrafnaburh, Oakhaven, Stanburh, Thornburh, Thorncastel and Wulfhamstead. The [road list](../atlas/roads.ts) drives both selectors.

## Physical controller check

Use a fresh browser profile so testing cannot overwrite a real career. Note the controller model, transport, browser, viewport and viewing distance.

1. At 1280 × 720 in Performance mode, connect the pad and release all controls. Press Menu. Try Fullscreen, then RB to Controls. Check legibility and scrolling. Return with LB and try both slow and fast look settings. Close it with B. Look for stick drift, runaway repeats and any label hidden behind the purse.
2. Move the mouse over a button, then use RT to reach Walk to. Check that the cursor disappears and another RT stays there. Try the D-pad and left stick in both columns. Scroll long menus with the right stick. Check the edges and return to the same place after switching categories with the bumpers. Use Q/E, Z/C and arrows, then move the mouse. Verify the prompts follow each device. Close the journal. Cycle the four header buttons in both directions. Confirm a selection with A. Walk to Forge with the left stick. Also start a journal route and stop it with B. At the anvil hold A and check that only the desk opens.
3. Follow Osric’s brief. In the Forge use LB/RB for families, LT/RT for parts and the left stick for styles. Check that no silhouette appears until you select a style and that the board shows only chosen parts. On a sword, open Design specs, select a preset with A and keep it with B. Reopen the panel, adjust a slider by one step and apply the plan. Check the plan still matches at inspection. Try diagonal movements and check repeat speed. Check whether each RT strike feels distinct, the gold quench band remains readable, and releasing RT lifts the blade when intended. Disconnect during contact and reconnect while holding RT. Release before starting again. In Stock and inspection, tilt the right stick without clicking and check that the piece turns while the left stick moves focus. Verify LT/RT browse Stock and X + LT/RT zoom. In inspection use LT/RT alone to zoom. Pan with X + left stick, release X before centering and check focus stays put. Press B once to leave. Try X/Y/RT at the straw knight and check final payment.
4. At Rest type a slot name, cancel a destructive choice and restore the slot. Visit the map, open Gifts and the book and return one layer at a time. Report the first unreadable hint or missed input with the screen and action.

## Recheck after an input change

Build and serve `dist/` on port 3000 following the [README](../README.md). Run `node test.cjs`, `npm run test:sim` and the affected focused suites. [Input](../input.browser.test.cjs) checks focus changes, held Enter, Escape and Space, text entry and reload. [Workshop](../workshop.browser.test.cjs) checks Forge routes, Escape returning to the desk, manual takeover and reload during a walk. [Yard](../yard.test.ts) samples full route segments and movement between frames. [Specs](../specs.browser.test.cjs) exercises the measured sword and replay. [Hammer](../hammer.browser.test.cjs) holds Enter across the stage boundary. [Grind](../grind.browser.test.cjs) checks intentional holds, interruption and lift. [Menus](../menus.browser.test.cjs) checks keyboard, mouse and simulated controller navigation on desktop and narrow viewports. [Gamepad](../gamepad.browser.test.cjs) follows the opening career through named restore and travel using simulated controller samples. Keep a separate record for physical devices.

## Session 12 · Materials

Choose an Acworth billet at Trade or a Wulfhamstead billet at Nell’s market, set the quantity and confirm with Buy. When you have a billet, choose ordinary bars or a named Tier I billet at the Forge. Otherwise the catalogue shows the bar requirement. The billet covers two bars. Forge stays disabled for missing supplies. The catalogue redraws on selection. [Chromium](../billets.browser.test.cjs) covered pointer and reload. Pad path read.

## Session 13 · Build a set

Choose Matched sets in Inventory or Display. Click two cards, use Button controls or move and press A. Name & reserve needs a shared guard or pommel. Type a name or use the pad text grid. Select a reserved card for 3D Stock and View set to return. Confirm Dismantle to release. Close, Escape or B returns to Inventory. [Browser check](../sets.browser.test.cjs) covered mouse and Enter. Pad grid traced.

## Session 14 · Sell a set

Open Matched sets from the board or Inventory. Use Button or A to accept terms, release a contract, review offers or select a qualifying price. Locked and refused quotes are disabled. Confirm to sell. [Set browser test](../sets.browser.test.cjs) covered commission acceptance, simulated pad naming, sale and Collection on reload.

## Session 15 · Fit and rework

Review the regular and extra finish times at the wheel. Select the numbered item in Stock or Matched sets. Outside the Forge, the button walks you to the anvil. Open the Forge for that item and choose Rework with a click or A. Missing pass evidence or a used retry hides the action. Low stamina disables it. The wheel focuses Contact. Use the same angle and lift controls as the original pass. Cancel rework or B before lift leaves the blade alone. Lifting commits the result and returns to Stock. Choose the set’s name to compare the new offers. [Chromium](../fit.browser.test.cjs) tested keyboard lift and pointer selection after a named restore. Physical controller feel remains open.
