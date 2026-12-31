import {storage} from './storage'
import {musicLevel, setMusicLevel} from './soundtrack'
import {graphicsKey, quality} from './optics'

const displayKey = 'makers-start-display'
let startDisplay = 'fullscreen'
try {
  if (storage.getItem(displayKey) === 'windowed') startDisplay = 'windowed'
} catch { /* Use the default for this visit. */ }

export async function requestStartFullscreen() {
  if (startDisplay !== 'fullscreen' || !document.fullscreenEnabled || document.fullscreenElement) return
  if (navigator.userActivation?.isActive === false) return
  try {
    await document.documentElement.requestFullscreen()
  } catch { /* Embedded views and controller input can be restricted. Keep playing in the window. */ }
}

const bindings = [
  ['Menus'],
  ['Open menu', 'Menu', 'P or Menu'],
  ['Categories', 'LB / RB', 'Q / E'],
  ['Pages, parts & stock', 'LT / RT', 'Z / C'],
  ['Move selection', 'Left stick or D-pad', 'Arrows or WASD'],
  ['Keep selected Forge preset', 'B', 'Use plan'],
  ['Select / go back', 'A / B', 'Enter / Esc'],
  ['Scroll lists', 'Right stick', 'Mouse wheel'],
  ['Scroll Controls or Guide', 'Right stick or up / down', '↑ / ↓ or mouse wheel'],
  ['Guide topics', 'LT / RT', 'Z / C'],
  ['Supply lots', 'Left / right on quantity', 'Type a number or use − / +'],
  ['Type / erase', 'A / X', 'Letters / Backspace'],
  ['Finish / cancel text', 'Y / B', 'Enter / Esc'],
  ['Workshop'],
  ['Walk / look', 'Left / right stick', 'WASD / mouse'],
  ['Fine aim / level view', 'Hold LT / click right stick', ''],
  ['Follow the master’s directions', '', 'G'],
  ['Cursor / release mouse', '', 'Alt / Esc'],
  ['Workshop, Commissions, Assistants, Collection, Journal, Inventory, Perks, Menu', 'LB / RB then A', 'Click a heading'],
  ['Walk to a station', 'Workshop → Walk to', 'Workshop → Walk to or click a label'],
  ['Use station / stop', 'A or RT / B', 'E / Esc'],
  ['Journal / inventory', 'Y / X', 'J / Inventory'],
  ['Station labels / collection', 'D-pad up / down', 'H / Collection'],
  ['Map', 'View', 'M / Workshop → World map'],
  ['Weapon inspection'],
  ['Turn the weapon', 'Right stick', 'Drag or use arrows'],
  ['Zoom in Stock', 'Hold X + LT / RT', 'Wheel'],
  ['Zoom in full viewer', 'LT / RT', 'Wheel'],
  ['Pan close-up', 'Hold X + left stick', 'Drag'],
  ['Turn close-up', 'Right stick', 'Shift-drag'],
  ['At the forge'],
  ['Trace a mark', 'A', 'Trace with pointer'],
  ['Zone / strike', 'D-pad / RT', '1, 2, 3 / Space'],
  ['Rotate at the hearth', 'Right stick', 'Drag'],
  ['Heat / quench', 'A / RT', 'Enter / Enter'],
  ['Angle / grind', 'Left stick / hold RT', '← → / hold Space'],
  ['Lift from wheel', 'Release RT', 'Release Space'],
  ['Redo / accept result', 'X / A', 'Click Redo / Enter'],
  ['Set work aside', 'B before heating, at anvil or wheel', ''],
  ['Practice knight'],
  ['Sweep / rise / drop', 'X / Y / RT', 'Space / R / F'],
  ['Next item / leave', 'RB / B', 'Next item / Esc'],
  ['Regional map'],
  ['Preview a town / travel', 'D-pad or left stick / A', 'Tab / Enter'],
  ['Map controls / market', 'LB or RB / A', 'Tab / Enter'],
  ['Pan / zoom', 'Right stick / LT or RT', 'Drag / wheel'],
  ['Book / gifts', 'Y / X', 'Click book / gifts'],
  ['Back / pause / return home', 'B', 'Esc / Close']
]

const controls = `<table aria-label="Controls">
  <thead><tr><th>Action</th><th>Xbox</th><th>Keyboard &amp; mouse</th></tr></thead>
  <tbody>${bindings.map(([action, pad, keys]) => pad == null ?
    `<tr><th colspan="3">${action}</th></tr>` :
    `<tr><th scope="row">${action}</th><td>${pad || '—'}</td><td>${keys || '—'}</td></tr>`).join('')}</tbody>
</table>`

const guide = `<h2 data-topic="Start">Your first shift</h2>
<p><strong>Work independently.</strong> Walk to the anvil and open <strong>Forge → Tools</strong>. Take nail and horseshoe orders in Commissions. Deliver from stock and buy more ore at Trade. You can stay at River Gate and skip the lessons.</p>
<p><strong>Learn with the master.</strong> Take the hammer and accept Osric’s job. Press G or follow the master’s prompt to the anvil. Open <strong>Forge → Tools → Nails</strong>, choose <strong>Make 10 Nails</strong>, then open Inventory and sell the batch to Osric.</p>
<p>Choose <strong>Workshop</strong> to walk to a station. J or Xbox Y opens your career records. At a station, press E or Xbox A. To show station labels, press H or D-pad Up or turn them on in Settings. Scroll this guide with ↑ and ↓, the mouse wheel or the right stick.</p>

<h2 data-topic="Lessons">Learning with the master</h2>
<p>After Osric’s sale, make <strong>20 more nails and 4 horseshoes</strong> at Forge → Tools. You started with six ore and 53 stamina. A batch of ten nails takes one ore and eight stamina. Four shoes take two ore and 11 stamina.</p>
<p>At <strong>Refine</strong>, turn two hardwood into three charcoal for fuel. That costs 10 stamina. Save your last ore and eight stamina for after the lessons.</p>
<p>Go back to the anvil and <strong>open the Forge</strong> to practise on scrap for free. If you miss, choose Try again. You keep the sections you passed. Working independently? Pick any lesson in <strong>Workshop</strong> to walk to the Forge. Leave with Esc or B.</p>

<h2>Three skills at the anvil</h2>
<p><strong>Hammer</strong> to shape the blade. Press Space or RT as the line crosses gold. Land a Great strike at the base, middle and tip.</p>
<p><strong>Quench</strong> to harden the hot steel. Start Heat Treat with Enter, then press Enter again when the arrow reaches gold. On Xbox use A, then RT. Aim for Excellent.</p>
<p><strong>Grind</strong> to sharpen the edge. Set the edge angle with ← and → or the left stick. Start at 18° for the base, 22° for the middle and 18° for the tip. Hold Space or RT against the wheel and release at 50 on the Lift gauge. Keep the angle in gold (16–24°). Bronze still passes for fewer points.</p>

<h2>When to rest</h2>
<p>Finish all three guided lessons for 22 Smithing experience points, earned once. Choose <strong>Back to Tools → Nails</strong> and make ten more. With a 07:00 start you can finish at 11:30.</p>
<p>Sleep at the cot at <strong>Rest</strong>. You wake at 07:00 with 120 stamina. Work or travel before sleeping again. You can still save there. A night on the road leaves your stamina unchanged.</p>

<h2 data-topic="Trade">Buying supplies</h2>
<p><strong>As an apprentice</strong>, buy supplies from Nell and return home before forging your first blade. After resting, choose <strong>Trade → Buy → Travel for supplies</strong> and select Wulfhamstead. Short of silver? Sell ten nails in Inventory first.</p>
<p>At Nell’s stall choose <strong>Buy supplies</strong>. Set iron ore to 1 for one silver, or 2 for two silver to keep a spare. If you already refined enough iron, buy the spare charcoal she suggests.</p>
<p><strong>Working independently</strong>, you can buy locally at Trade. Order one kind of supply at a time. In other towns you can mix supplies in one basket per visit. If you can’t afford a dagger, check <strong>Trade → Buy → Go foraging</strong>.</p>

<h2>Pay once and travel home</h2>
<p>Supplies come in bundles called lots. One lot of hardwood gives two pieces. Type the number of lots or press left or right on the quantity with the controller. Check the total, silver left and finish time before choosing <strong>Buy</strong>. Esc or B cancels for free. After cancelling or reloading, choose <strong>Nell · Buy supplies</strong> on the map to start a fresh basket.</p>
<p>Choose <strong>Acworth</strong> to travel home. On the map, use Tab then Enter, or tap the D-pad to preview a town and A to travel. From Acworth tap left for Wulfhamstead, then right for the return trip.</p>
<p>Esc or B closes the stall, offers the trip home on the map or pauses the wagon on the road. Skipping the ride still takes time. Leave at 07:00, spend 15 minutes buying ore and ride 3 hours 24 minutes each way to get home at <strong>14:03</strong>.</p>

<h2 data-topic="Forge">Your first blade</h2>
<p>At <strong>Refine</strong>, turn one ore into two crude iron, then those into two wrought iron bars. Each step burns one charcoal. Keep a third for the Forge. The guided route brings you to Smithing 5. Make tools for stock or orders until Smithing 7 for knives or Smithing 10 for daggers. Delivering a local tool order brings more ore to Trade.</p>
<p><strong>Choose your mark</strong> at the anvil. This is your signature. Trace it once with the pointer or use A to follow the points. New weapons carry it automatically. Change it later with Mark. Earlier pieces keep their signatures.</p>
<p>At Smithing 7, open <strong>Forge → Knife</strong> for Osric’s working knife. At Smithing 10, choose <strong>Forge → Dagger</strong> for Nell. Fit a blade, guard, grip and pommel (the weight at the end of the grip). Choose the simplest parts, marked Tier I, then select <strong>Forge Knife</strong> or <strong>Forge Dagger</strong>.</p>

<h2>Finish a blade or come back later</h2>
<p>Allow <strong>two wrought bars, one charcoal and 40 stamina</strong> for a plain knife or dagger. Strike each section twice, quench in gold and grind all three sections. A clean run takes 4 hours 30 minutes. If you spoil the blade, replace the materials at Trade. Your lessons and trip still count.</p>
<p>To pause paid work, choose <strong>Set aside</strong>. Return to the Forge, check the piece number and choose <strong>Resume</strong>. You restart the unfinished stage with the materials you paid for.</p>
<p>Check <strong>Workshop → Recipe book</strong> before changing parts. The highest tier sets the cost. Nails train Smithing to 10 and horseshoes to 25. You can sign at 5 and forge a sword at 12. Refining and smelting train to 30. From there, do all three stages yourself. A design gives XP up to 50 levels above its difficulty. Raise Endurance in Perks to keep learning.</p>

<h2>Keep or sell your work</h2>
<p>At Smithing 5, finish your current batch or visit the Forge to trace your mark. A finished weapon goes straight into Inventory. Turn it in the viewer, then return to the Forge or workshop.</p>
<p>When an order is selected, choose <strong>Make for stock</strong> at Trade → Inventory → Commissions to forge for yourself. Stock is what you keep on the rack. Sell from Inventory or save a blade for a customer. Its grade tells you how well you made it, from Rough through Common and Fine to Masterwork.</p>
<p>Choose <strong>Inventory</strong> or <strong>Trade → Sell</strong>. Select a weapon in 3D. Check the local cash price or review a customer’s bid for full pay and one personal trust. For consignment, pick a town and choose Quick, Fair or Ambitious. The merchant shows the daily chance and what you’ll keep after the 15% cut.</p>
<p>Leave the piece here, travel with it or send a paid assistant on a free horse. You have three spaces across all towns. Each morning, check <strong>Inventory → Consignments</strong> for reports and receipts. Change the price for free, spend time collecting the weapon or take the cash offer. A buyer may later bring it back for sharpening.</p>
<p>Your first public sale of a signed knife or dagger graded Common or better earns one point of local reputation, called renown. Independent smiths can take sword work from Lady Mara and Iven at Smithing 12.</p>
<p>As an apprentice, finish two knives or daggers and sell one that qualifies to get word to the mill. From day four, look for Edwin in <strong>Trade → Inventory → Commissions</strong>. Hand over four horseshoes there for nine silver. There’s no deadline. You can sell the shoes earlier and make more or decline the job.</p>

<h2 data-topic="Jobs">Reading a brief</h2>
<p>A brief describes the job a customer is offering. Open <strong>Commissions</strong> to see what to make, what the customer will pay and when it’s due. Read the terms below their words before you accept.</p>
<p><strong>Preferred</strong> means the customer values that work. A customer who prefers even shaping and well-hardened steel may recommend you for high hammer and quench scores without setting a minimum.</p>
<p><strong>Required</strong> sets the lowest score the customer will accept in each listed stage. Tide Line needs a grind score of at least <strong>60</strong> for the edge. A grind of <strong>55</strong> falls <strong>five points short</strong>. Even 80 in both hammer and quench can’t make up the difference.</p>

<h2>Delivering a commission</h2>
<p>Choose <strong>Review later</strong> to keep an invitation open. The clock starts when you accept. A deposit is part of the fee paid up front. Lady Mara pays six of her 30 silver when you accept. At handover she pays the other 24 plus the sword’s stock value, the price shown in Inventory.</p>
<p>Walk to Trade, select the order in <strong>Commissions</strong> and review the blade. If it falls short, try another piece or check Stock for Rework. If it passes, choose <strong>Deliver</strong>. Match Mara’s River mist finish on time for five extra silver. Late delivery still pays the balance and stock value but earns no finish bonus or trust.</p>
<p>Four places cover all offers and accepted commissions. A new day can bring work or leave the board empty. Delivering or declining frees a place. Make goods for stock between jobs. Local merchants pay less as you sell and recover one batch or weapon per family each day. Try Sell tools at another town’s merchant.</p>

<h2>Other orders and customers</h2>
<p><strong>Village orders.</strong> Open <strong>Trade → Inventory → Commissions</strong> to compare the quantity with your stock. Choose <strong>Deliver from stock</strong> by the end of the day shown. The order expires the next morning.</p>
<p><strong>Personal requests.</strong> Open <strong>Commissions</strong> from either start. Check the required parts, grade and scores. Compare the fixed price with the separate offer to buy from stock. Choose <strong>Make for stock</strong> at the Forge and leave the piece unequipped and outside any set. Deliver it in Commissions for the agreed total. There’s no deadline.</p>
<p><strong>Renown and standing.</strong> A village delivery or a Fine customer sale earns one point, Masterwork two. Consignments earn standing where the piece sells. Personal trust stays with the buyer. Each region can gain 14 points a week, up to 100.</p>
<p>Your first ten points are open. After that, your limit is five plus one for every two weapons forged entirely by hand. Check your limit in <strong>Perks</strong>. A sale at the limit still pays.</p>
<p><strong>Perks → Maker’s mark.</strong> Each four weapons you finish by hand in a family make it easier to work in that family. Sell signed work for recognition. These separate records let you master several trades or change direction. A strong name earns better bids and brings more requests for that weapon. Buyers still come for other work.</p>
<p><strong>Customers.</strong> A sale or a recommendation can lead to another visit. Collectors may remember the number of a rare piece. Check their terms before accepting. Some offer materials on delivery or a separate trade of a drawing for a Masterwork. Trading closes the request without silver.</p>
<p><strong>Trading rights.</strong> The River Gate compact covers Acworth and Wulfhamstead. Select a town on the map to check its seal. Clients, sponsors and guild craftsmen can open other markets. At home you can also buy charters under <strong>Trade → Buy → Craft exchange</strong>.</p>
<p><strong>Local drawings.</strong> Visit a town and open its <strong>Craft exchange</strong> on the map. Buy a drawing, trade a signed weapon for a lesson or watch for special stock. The <strong>Blueprint archive</strong> shows what you own and when you can use it. Smithing alone teaches no new fitting.</p>
<p><strong>Special materials.</strong> Keep a lot, sell it at an exchange or add it to a compatible weapon at the Forge. It adds difficulty and is spent as work begins, even if you scrap the piece. Common or better work earns a higher appraisal.</p>
<p><strong>Higher tiers.</strong> Improve Smithing and earn renown at River Gate or standing in the buyer’s region. Buyers ask for higher tiers and pay more when their purse allows. For tiers II, III, IV and V, you need at least Smithing 50, 70, 80 and 100. Smelting can teach an ordinary pattern. Some customers bring their own drawings. Orders need 15, 30, 50 and 85 standing respectively. Keep the requested fittings and put one higher-tier part in a free slot. Your highest part sets the weapon’s tier. Accepting fixes both the tier and the pay.</p>

<p>Received requests appear under <strong>Awaiting reply</strong>. Agreements and unfinished pieces stay with you after First Light. Past orders show completed transactions.</p>

<h2>Who sees the sale?</h2>
<p>Choose a witness in <strong>Inventory</strong> for a bid or at <strong>Trade</strong> for a delivery. Invite a local guest for free or spend 12 silver to host a showing. Word of a witnessed sale may spread. Some buyers prefer privacy.</p>
<p>Score 75 in a patron’s preferred stage, or 90 for a distant introduction. A witnessed sale may bring a <strong>Service</strong> offer. Compare it with the regular request. You can decline and keep trading.</p>
<p>Pledge one job to earn the higher fee. Forge it yourself and reach 90 in their stage. Selling to the rival in Commissions first can cost you the faction’s trust if word reaches your patron. Your fee stands. Earn trust back with a regular request forged by hand at 90 or better in the same stage.</p>

<h2 data-topic="Contests">Cutting contests</h2>
<p>A customer who buys your sword may compete with it at 10:00 the next morning. <strong>The owner pays the 12 silver entry fee.</strong> Check your journal for news. If a witness reports the result, open the sword by number in <strong>Collection</strong>.</p>
<p>Before selling, check the buyer’s remaining silver in <strong>Inventory → Compare bids</strong>. A lower price can leave enough to enter. Aim for at least 75 in the buyer’s chosen stage and try a plan in <strong>Forge → Design specs</strong>.</p>
<p><strong>Double cut.</strong> Try Counterattack. A sword balanced for a quick return can strike the second rope sooner.</p>
<p><strong>Far cut.</strong> Try Long reach. A longer blade helps the owner reach a distant rope.</p>

<h2>Choosing a sword for the contest</h2>
<p>Check the finished sword before selling. If the buyer asks for a grip or pommel, plan for the double cut. The time between cuts, called recovery, should be 372 milliseconds or less. For a blade or guard request, plan for the far cut and a length of at least 86 cm.</p>
<p>Check <strong>Collection</strong> before arranging a resale. Passing the sword on before the contest gives its new owner a different plan. After a win, a witness who likes your work may send a request to <strong>Trade → Commissions</strong>.</p>
<p>To bring a blade home, open a reported sword, a named sword or either piece of a sold set in <strong>Collection</strong>. Pay the current owner in full or take credit for an extra 6 silver. Repay in <strong>Workshop → Accounts</strong>. Equip your heirloom or forge a companion with the same guard or pommel and pair them in <strong>Inventory → Matched sets</strong>.</p>

<h2 data-topic="Career">Making a pair</h2>
<p>Once you can forge daggers (normally Smithing 10), Aldith may order two with matching guards. Apprentices must also deliver First Light. When her offer arrives, select <strong>Aldith</strong> in <strong>Trade → Inventory → Commissions</strong> and choose <strong>Review matched sets</strong>.</p>
<p>To make a pair for stock, give two daggers or a sword and dagger matching guards or pommels. Select both in <strong>Inventory → Matched sets</strong> to compare offers. Your reputation in the buyer’s region is your standing there. At four standing, ask for more if both pieces are Fine or better.</p>
<p>To improve a weak edge, look for <strong>Rework</strong> in Stock or Matched sets. Open the Forge and check the cost before confirming. One extra pass replaces the weakest section. You can gain up to 12 points or lose ground.</p>

<h2>Word of mouth</h2>
<p>A good sale can bring repeat work. Check Commissions for new requests.</p>
<p>Show Wren a dagger in <strong>Inventory</strong>. She pays extra for two Common or better daggers with matching blades and guards. Both must be free to sell. Dismantle a set first if needed.</p>
<p>Read Wren’s offer after the sale, or buy charcoal from Nell on two different days. Visit Wulfric at the wharf in <strong>Hrafnaburh</strong> for two wrought iron bars.</p>
<p>After delivering First Light, work or rest until the patrol report arrives. Choose <strong>Because of</strong> under Second Watch to trace the request back to your sword.</p>

<h2>Guild rank and named swords</h2>
<p>Select your <strong>rank</strong> to see which marks you can use. Delivering a new commission earns one guild point toward your next rank. Pass the optional <strong>Guild trial</strong> for a second point.</p>
<p>To earn a name for a sword, forge it for an eligible commission. Aim for Masterwork with 90 or more in every stage. Inspect it before delivery, then look up its name, mark and owner in <strong>Collection</strong>.</p>

<h2>Assistants</h2>
<p>Open <strong>Assistants</strong> when you need help with routine work. Each hire costs 30 silver and earns four more at midnight. Choose <strong>Assign work</strong> to set aside supplies and stamina. Work, travel or sleep to move their jobs along.</p>
<p>In <strong>Assistants → Assign work</strong>, switch workers, cancel waiting jobs or pay overdue wages. Any worker can pick up local supplies in 30 minutes per lot without a horse. Clear the queue and pay all wages before choosing Fire. Hiring again costs 30 silver.</p>
<p>To buy or sell farther away, get a horse at <strong>Trade</strong> and choose <strong>Trade trip</strong> for an idle worker. A horse carries two lots or three weapons each way. Add a wagon for up to ten lots. You pay for purchases now and receive goods and sale money on return.</p>

<p>Use <strong>Assistants → Trade trip</strong> to send a numbered weapon from a patron’s commission. Check Commissions for the destination. The buyer judges the work when the rider arrives. Late work loses the finish bonus and trust. Refused work comes home. For Aldith’s pair choose Wulfhamstead. Leave room on the return leg for both daggers.</p>
<p>At Wulfhamstead, you can instead fund Nell’s wool shipment. Risk 24 silver for a return of 36. The shipment can cost another day or lose the whole stake. After the first success, open <strong>Trade</strong> to call in Nell’s favor for one free billet.</p>

<p>In independent play or after First Light, choose <strong>Set aside</strong> during a paid Forge stage. In <strong>Staff → Specialists and patterns</strong>, pick a worker and teach that stage. A first mistake leaves the blade ready for another try. Every attempt earns 10 stage XP.</p>
<p>Once the team has 20 XP at each of hammer, quench and grind, open <strong>Inventory → Equipment &amp; supplies</strong> and choose <strong>Designate as master</strong> on a weapon you made entirely by hand. Return to Staff to order a copy. The team shares one bench. Cancel a waiting copy to recover its supplies. Copies use fresh materials and can reach Fine. Forge by hand for Masterwork.</p>

<h2>Workshop accounts</h2>
<p>Open <strong>Workshop → Accounts</strong> to check deposits, final payments and silver left after wages. Goods on the road count toward your wealth. You can spend the proceeds when your worker returns.</p>
<p>A <strong>billet</strong> is a block of metal that replaces two wrought iron bars at the Forge. Buy one in Acworth or Wulfhamstead. For another source, pay 240 silver once for Blackfen rights in Accounts. Collect one extra billet a week for six silver at Trade when deliveries are open. Some returning buyers pay more for a Masterwork sword made with this iron.</p>

<p>When working independently or after First Light, seasons last 21 days. Check <strong>Trade → Regional markets</strong> for the summer levy. One town reserves metal for its troops and pays more for swords or polearms. Agreed prices hold. During the embargo, use your own Blackfen iron, collect your weekly billet in person at <strong>Bastards Haven</strong> for 14 silver or wait for autumn. Ordinary iron still trades.</p>
<p>On the atlas, allies keep separate flags. A union gives both castles the same flag. Bastards Reach stays independent. Your journeys, contacts and standing still belong to the same places.</p>

<h2>What becomes of your work</h2>
<p>Try keeping one favourite design. After your first weapon, choose <strong>Forge → Pattern book</strong>. Give the shape a name, trace it onto the bench and work every stage by hand. The book remembers your best example. Selling a signed piece can put the design in someone else’s story.</p>
<p>Look in the journal for <strong>Echoes of the Forge</strong>. A buyer may write days or years later. Open a letter to see which part of your work mattered. A request waits fourteen days. Check the damage before accepting blame, or take a repair to the wheel. In <strong>Collection</strong>, search for the number on a receipt.</p>
<p>At home, <strong>Refine → Proof hearth</strong> lets an independent smith study a signed piece from Smithing 8. Apprentices finish First Light first. Leave the piece loose, unequipped and out of sets. You can pay for fresh bars or sacrifice the original to improve your odds.</p>

<h2>Keeping a house</h2>
<p>After your first personal weapon, look under <strong>Workshop → Smithing house</strong>. At a town’s Craft exchange, visit the local forge. A good example can open a lesson. Customers and carters can vouch for you when you’re ready to rent a shop.</p>
<p>Check <strong>Trade → Buy → Craft exchange → Carters’ post</strong> from day eight after going independent. The cheapest cart can arrive late. A supply order takes one place in the book. Put the advance aside until you can cover the work. If old enquiries fill the book, you can ask the clerk to return routine mail.</p>
<p><strong>Assistants</strong> can earn a trade and attract rival offers. Wages and rent are due at midnight. Shop copies build the house’s reputation. To build your own, work at the anvil and let people see the result.</p>

<h2>Succession</h2>
<p>Working independently or finished First Light? To pass on the forge, buy back a named or reported sword in <strong>Collection</strong> and improve the bench at Trade. Open <strong>Workshop → Accounts → Review succession</strong>. Eadric takes the master’s hammer, the sword and all debts. Choose his mark or stay as smith. Load Game keeps the former career as a named save.</p>

<h2 data-topic="Saves">Moving a saved game</h2>
<p>Keep one game tab open. The active career and named saves stay in this browser. Download a copy before clearing site data. To play on another computer, take a copy of your save as a JSON file. At <strong>Rest</strong>, choose Download current game. Or open <strong>Load Game</strong> on the title screen and choose Download JSON beside a save.</p>
<p>Look for the filename below the button. Check your browser’s downloads to make sure the file was saved. If the request fails, choose <strong>Retry download</strong>.</p>
<p>Copy the .json save file to the other computer. Choose <strong>Load Game → Import JSON</strong> there. Check the name, day and silver before replacing that browser’s autosave. Named saves stay in the library.</p>

<h2>Playing on your device</h2>
<p>Open <strong>Menu → Controls</strong> for all bindings. Press P or Xbox Menu, then E or RB for Controls. Use Q/E or LB/RB to change categories and Z/C or LT/RT to jump between Guide topics.</p>
<p>Walk with WASD. Click the floor to look around with the mouse. Use Alt to switch to the cursor or Esc to release it. Press and release a controller button to connect, then walk with the left stick and look with the right.</p>
<p>On a touchscreen, use the left stick and swipe to look. Pinch a weapon to zoom and drag to pan.</p>

<h2 data-topic="Credits">Music credits</h2>
<p><a href="https://opengameart.org/content/medieval-the-bards-tale" target="_blank" rel="noopener">The Bard’s Tale</a> by RandomMind (CC0)<br>
<a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2600004" target="_blank" rel="noopener">The Britons</a> by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>Both recordings were trimmed, matched in volume and crossfaded for River Gate.</p>
<h2>Forge models</h2>
<p><a href="https://sketchfab.com/3d-models/anvil-nature-morte-970427a0aff3465689ac509f4fde9d94" target="_blank" rel="noopener">Anvil Nature Morte</a> by seenoise and <a href="https://sketchfab.com/3d-models/medieval-grinding-wheel-lowpoly-downloadable-15a25770184b4842a0e9a3e5ad98fa07" target="_blank" rel="noopener">Medieval Grinding Wheel</a> by nathdec are licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>We scaled the models for River Gate, separated the moving parts and compressed the textures. We lengthened the hammer grip and adjusted how the metal catches light.</p>
<h2>Forge recordings</h2>
<p><a href="https://freesound.org/people/ldezem/sounds/386122/" target="_blank" rel="noopener">White-hot steel on a Lokomo anvil</a> by ldezem (CC0)<br>
<a href="https://commons.wikimedia.org/wiki/File:WWS_Blacksmith8217sanvil.ogg" target="_blank" rel="noopener">Blacksmith’s anvil</a> by Work With Sounds / La Fonderie, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>We trimmed both strikes, mixed them to mono, faded the edges and matched their volume. Pitch varies with each blow.</p>
<p><a href="https://freesound.org/people/Clearwavsound/sounds/541035/" target="_blank" rel="noopener">Hot Knife Quenched in Water</a> by Clearwavsound, licensed under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>.<br>
<a href="https://freesound.org/people/vibe_crc/sounds/50620/" target="_blank" rel="noopener">metal_hissing.wav</a> by vibe_crc (CC0)</p>
<p><a href="https://commons.wikimedia.org/wiki/File:WWS_Sharpeningthewoodplanerlutherie.ogg" target="_blank" rel="noopener">Sharpening the wood planer</a> by Gaëlle Courtois, Work With Sounds / La Fonderie, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>We trimmed the quenches and grindstone, mixed them to mono, faded the edges and matched their volume. We crossfaded the stone to loop during contact.</p>`

const settings = `<div class="settingsPage">
  <h2>Workshop settings</h2>
  <label>Current display <button id="fullscreen"></button></label>
  <div id="screenStatus" role="status"></div>
  <label>Start game in <select id="startDisplay"><option value="fullscreen">Fullscreen</option><option value="windowed">Windowed</option></select></label>
  <label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label>
  <div id="graphicsStatus" role="status"></div>
  <label>Station labels <select id="stationLabels"><option value="off">Off</option><option value="on">On</option></select></label>
  <label>Controller look speed <select id="lookSpeed"><option value="0.6">Slow</option><option value="1">Normal</option><option value="1.5">Fast</option></select></label>
  <label>Workshop sound <button id="guideSound"></button></label>
  <label>Music volume <select id="musicVolume"><option value="off">Off</option><option value="faint">Faint</option><option value="soft">Soft</option><option value="full">Full</option></select></label>
</div>`

const pages = ['Settings','Controls','Guide']
export const startMenu = `<div id="startMenu">
  <div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <h1>By The Sword</h1>
  <div class="categoryBar" role="group" aria-label="Menu categories">
    ${pages.map(name => `<button aria-controls="start${name}">${name}</button>`).join('')}
  </div>
  <div class="guideIndex slotbar" role="group" aria-label="Guide topics" hidden></div>
  <div class="startPage">
    ${[settings,controls,guide].map((html,i) => `<div id="start${pages[i]}" hidden>${html}</div>`).join('')}
  </div>
</div>`

export function setupStart(dialog: HTMLDialogElement, speed: number, changeSpeed: (v:number)=>void, soundOn: ()=>boolean) {
  const get = (id:string) => document.getElementById(id)!
  const tabs = dialog.querySelectorAll<HTMLButtonElement>('.categoryBar button')
  const page = dialog.querySelector<HTMLElement>('.startPage')!
  const indexBar = dialog.querySelector<HTMLElement>('.guideIndex')!
  const topics = Array.from(dialog.querySelectorAll<HTMLElement>('#startGuide h2[data-topic]'))
  // Shortcuts and ordinary scrolling share one continuous page.
  const inset = 16
  const links = topics.map((heading,i)=>{
    const button = document.createElement('button')
    button.textContent = heading.dataset.topic!
    button.onclick = () => {
      page.scrollTop = i ? heading.offsetTop - inset : 0
      markTopic()
    }
    indexBar.append(button)
    return button
  })
  function markTopic() {
    if (indexBar.hidden) return
    const top = Math.round(page.scrollTop) + inset
    const current = links[Math.max(0,topics.findLastIndex(h=>h.offsetTop <= top))]
    if (current.hasAttribute('aria-current')) return
    indexBar.querySelector('[aria-current]')?.removeAttribute('aria-current')
    current.setAttribute('aria-current','location')
  }
  page.onscroll = markTopic
  function show(index:number) {
    tabs.forEach((button,i)=>{
      button.classList.toggle('lit', i === index)
      button.setAttribute('aria-pressed',String(i === index))
      get('start'+pages[i]).hidden = i !== index
    })
    indexBar.hidden = pages[index] !== 'Guide'
    page.scrollTop = 0
    markTopic()
  }
  tabs.forEach((button,i)=>button.onclick=()=>show(i))
  show(0)

  const screen = get('fullscreen') as HTMLButtonElement
  const status = get('screenStatus')
  const display = get('startDisplay') as HTMLSelectElement
  display.value = startDisplay
  display.disabled = !document.fullscreenEnabled
  display.onchange = () => {
    startDisplay = display.value
    try { storage.setItem(displayKey, startDisplay) }
    catch { status.textContent = 'Display preference applies to this visit only.' }
  }
  const update = () => {
    screen.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen'
    screen.setAttribute('aria-label',screen.textContent)
    screen.disabled = !document.fullscreenEnabled
    status.textContent = screen.disabled ? 'Fullscreen is unavailable in this browser or embedded view.' : ''
  }
  update()
  document.addEventListener('fullscreenchange',update)
  dialog.addEventListener('close',()=>document.removeEventListener('fullscreenchange',update),{once:true})
  screen.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      status.textContent = 'Browser blocked fullscreen. Click the button or press Enter to try again.'
    }
  }
  const sound = get('guideSound')
  const music = get('musicVolume') as HTMLSelectElement
  music.value = musicLevel
  music.onchange = () => setMusicLevel(music.value as typeof musicLevel)
  const soundLabel = () => {
    music.disabled = !soundOn()
    sound.textContent = soundOn() ? 'On' : 'Off'
    sound.setAttribute('aria-pressed',String(soundOn()))
  }
  soundLabel()
  sound.onclick = () => {get('sound').click();soundLabel()}
  const labels = get('stationLabels') as HTMLSelectElement
  const world = get('world')
  labels.value = world.classList.contains('showLabels') ? 'on' : 'off'
  labels.onchange = () => world.classList.toggle('showLabels', labels.value === 'on')
  const look = get('lookSpeed') as HTMLSelectElement
  look.value = String(speed)
  look.onchange = () => changeSpeed(Number(look.value))
  const select = get('graphics') as HTMLSelectElement
  select.value = quality()
  select.onchange = () => {
    try {storage.setItem(graphicsKey,select.value); get('graphicsStatus').textContent=get('titleScreen')?'Applies when you start the game.':'Applies on reload.'}
    catch {get('graphicsStatus').textContent='Storage unavailable.'}
  }
}
