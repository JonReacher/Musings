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
  ['Supply lots', 'Left / right on quantity', 'Type a number or use − / +'],
  ['Type / erase', 'A / X', 'Letters / Backspace'],
  ['Finish / cancel text', 'Y / B', 'Enter / Esc'],
  ['Workshop'],
  ['Walk / look', 'Left / right stick', 'WASD / mouse'],
  ['Fine aim / level view', 'Hold LT / click right stick', ''],
  ['Follow the master’s directions', '', 'G'],
  ['Cursor / release mouse', '', 'Alt / Esc'],
  ['Workshop, Commissions, Assistants, Collection, Menu', 'LB / RB then A', 'Click a heading'],
  ['Walk to a station', 'Y → Walk to', 'Click a label'],
  ['Use station / stop', 'A or RT / B', 'E / Esc'],
  ['Journal / inventory', 'Y / X', 'J / Inventory'],
  ['Labels / collection', 'D-pad up / down', 'H / Collection'],
  ['Map', 'View', 'Journal → Regional map'],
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

const guide = `<h2>Your first shift</h2>
<p>Work independently at River Gate with six ore, two hardwood and a full day’s stamina. Make nails or horseshoes at Forge → Tools and sell them there. Restock at Trade. Choose a mark at Smithing 5. Daggers open at 10, swords at 12. Choose a free scrap lesson in Journal → Overview and open the Forge at the anvil, or go straight to work.</p>
<p>Compare customers in Commissions. Osric offers a deposit. Nell pays more for a clean edge. You can decline a brief for three days or sell straight from Inventory. A marked Common or better dagger sold from stock earns one renown the first time. Lady Mara takes notice at one renown and Iven at two. Both offer work at Smithing 12 regardless of renown.</p>
<h2>Cutting contests</h2>
<p>Sell a sword through Customers. With 12 silver left, the buyer can enter a local contest at ten the next morning. A grip or pommel request calls for two quick cuts. Try Counterattack in Design specs. For a blade or guard request, try Long reach. Aim for 75 in the buyer’s chosen stage.</p>
<p>Keep the sword with its owner or arrange a resale in Collection before the contest. A new owner makes new plans. A local witness who likes a winning blade may offer you work. Check the journal and open the sword in Collection to follow the lead.</p>
<h2>Learning with the master</h2>
<p>Take Osric’s job. Click the master’s action or press G to walk to the anvil. Open Forge → Tools. Check the ore, stamina and finish time, then choose Make 10 Nails. Sell the batch to Osric.</p>
<p>Make two more batches of nails and four horseshoes at Forge → Tools. Make charcoal at Refine. Open the Forge for the return stroke, heat treatment and grinding. Start the base and tip at 18° and the center at 22°. Release at 50. Bronze passes with a lower score. Make ten more nails in Tools, then sleep at Rest. After waking, work or travel before resting again.</p>
<p>After your first rest, follow the master to the map and choose Wulfhamstead. Short on silver? Sell ten nails in Inventory. At Nell’s stall choose Buy supplies. One ore costs one silver and makes two bars at Refine. Buy two ore to keep a spare. Check the total, pay once and select Acworth for the road home. If you cancel or reload before paying, choose Nell · Buy supplies on the map.</p>
<p>The three scrap lessons earn 22 Smithing XP once. Back home, refine ore into crude iron, then into wrought bars. At Smithing 10, choose your mark and open Forge → Dagger. Fit four Tier I parts and choose Forge Dagger. Keep two bars, one charcoal and 40 stamina for each attempt. Finish two and sell a marked Common or better dagger from Stock to get word to the mill. Buy supplies at Trade. Local stock covers two swords a week. For more, travel to another town and choose Buy supplies. Nell in Wulfhamstead sells billets too. Each journey takes time, even if you skip the animation. Press B or Escape to leave the stall, then again to choose Travel home to Acworth or Stay here. On the road, B or Escape pauses the wagon. Bring your own materials for commissions and retries. If you can’t afford a dagger, go foraging at Trade.</p>
<h2>Buying supplies</h2>
<p>At Trade, choose one supply. In another town, fill a basket with everything you need for the trip. Type the number of lots or press left and right on a quantity with the controller. One lot of hardwood gives two pieces. Check your silver, total due, remaining silver and finish time. Select Buy to pay once. Cancel with B or Escape for free.</p>
<h2>Assistants</h2>
<p>All six assistants can do every kind of routine work. Their occupations tell you where they learned their trade. Choose Trade trip to send any idle hire to market. Pick a destination and the exact goods to buy and sell. Purchases are prepaid. Goods and proceeds arrive when the assistant returns.</p>
<p>Buy transport at Trade. A horse takes two lots or three weapons each way. Larger loads automatically use a wagon as well, up to ten lots each way. Both stay with the assistant until they return. Your own wagon stays on the map.</p>
<p>Hire an assistant for 30 silver. Each earns 4 silver at midnight. Choose Assign work to reserve materials and stamina. Everyone works while you work or sleep. In Journal → Staff you can switch assistants and cancel waiting jobs.</p>
<p>Open Assistants to check progress or pay overdue wages. To fire an assistant, settle their wages and let the current job finish. Hiring them again costs 30 silver.</p>
<p>Any assistant can collect paid supplies from the weekly stock through Staff. Each lot takes 30 minutes. These local pickups need no horse.</p>
<h2>Workshop accounts</h2>
<p>Open Journal → Accounts to see deposits, final payments and what remains after payroll. Goods on the road count toward your estimated wealth. You can spend the proceeds once your assistant returns.</p>
<p>Buy Blackfen iron rights once for 240 silver. Pick up an extra billet at Trade for 6 silver each week. It replaces two wrought iron bars at the Forge. Some returning customers will pay more for a Masterwork sword made with this iron. Check what the buyer can still afford before choosing a price.</p>
<h2>The maker’s mark</h2>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark to update it. Earlier pieces keep their original signatures.</p>
<h2>From forge to patron</h2>
<p>Open Journal → Recipe book to check forging and refining costs. The highest-tier part sets the metal and stamina cost. Choose parts at Forge and start work. For unfinished work, follow the journal’s route to the Forge. Open it and choose Resume on the numbered piece. Your materials are already paid for. Inspect or sell finished work in Stock.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron’s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<h2>Moving a saved game</h2>
<p>Progress is stored in this browser. Download your current game at Rest or choose Download JSON beside a save on the Load Game screen. Copy the file to your other computer. On the title screen, choose Load Game → Import JSON and check the day before you confirm.</p>
<h2>Reading a brief</h2>
<p>Take a sword with 80 hammer, 80 quench and 55 grind. Lady Mara values shaping and temper and sets no minimum for Last Crossing. Tide Line needs 60 grind. The same edge falls five points short. Lateness costs trust and the bonus. The blade keeps its grade.</p>
<p>A special commission can earn its own sword name at delivery. Forge for that order and reach Masterwork with at least 90 in every stage. Find the original mark, scores and owner in Collection.</p>
<h2>Making a pair</h2>
<p>Acworth and Wulfhamstead sell Tier I billets. Choose one at the Forge in place of two wrought iron bars. Use Make for stock in Commissions to make two daggers or a sword and dagger. Give them matching guards or pommels, then open Matched sets in Inventory.</p>
<p>Compare offers before selling. At four local standing, ask more for Fine work on both pieces. You can also agree a price with Aldith before you start. A weak edge gets one extra pass at the wheel. To do it later, select Rework in Stock or Matched sets, then open the Forge and confirm the pass. It replaces the weakest pass and can gain at most 12 points.</p>
<h2>Word of mouth</h2>
<p>Keep a dagger for stock and look for Wren in the journal. She’ll pay extra for two free daggers with the same blade and guard. Dismantle a named set first if you want to sell it to her. Ask her about Wulfric after the sale, or buy charcoal from Nell in Wulfhamstead on two different days. Wulfric sells two wrought iron bars at the wharf in Hrafnaburh.</p>
<p>After First Light, work or rest until the patrol report arrives. Choose Because of under Second Watch to trace the request back to your sword.</p>
<h2>Playing on your device</h2>
<p>Press and release a controller button to begin. Click the workshop floor to capture the mouse for continuous turning. Click again or press E to use a nearby station. Alt switches between looking and the cursor. Esc releases the mouse. On touchscreens use the left stick and swipe to look. Pinch a weapon to zoom, then drag to pan.</p>
<h2>Music credits</h2>
<p><a href="https://opengameart.org/content/medieval-the-bards-tale" target="_blank" rel="noopener">The Bard’s Tale</a> by RandomMind (CC0)<br>
<a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2600004" target="_blank" rel="noopener">The Britons</a> by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>Both recordings were trimmed, matched in volume and crossfaded for River Gate.</p>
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
  <div class="startPage">
    ${[settings,controls,guide].map((html,i) => `<div id="start${pages[i]}" hidden>${html}</div>`).join('')}
  </div>
</div>`

export function setupStart(dialog: HTMLDialogElement, speed: number, changeSpeed: (v:number)=>void, soundOn: ()=>boolean) {
  const get = (id:string) => document.getElementById(id)!
  const tabs = dialog.querySelectorAll<HTMLButtonElement>('.categoryBar button')
  const page = dialog.querySelector<HTMLElement>('.startPage')!
  function show(index:number) {
    tabs.forEach((button,i)=>{
      button.classList.toggle('lit', i === index)
      button.setAttribute('aria-pressed',String(i === index))
      get('start'+pages[i]).hidden = i !== index
    })
    page.scrollTop = 0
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
