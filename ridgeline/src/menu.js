import {$,$$,ico,btn,head,logo,key,iconBtn,esc,read,write,toast} from './ui.js'
import {LEVELS} from './sim.js'
import {padBindings} from './gamepad.js'
import {rng} from './world.js'
import {Chart} from './cartography.js'
import {PRESETS} from './view.js'
export const defaults={quality:'medium',adaptive:true,backend:'auto',motion:true,fov:67,volume:72,voice:true,sens:1,pad:1,deadzone:17,invert:false,fps:false,toggle:false,quickButton:'rs',cyclePairs:false,wheelSlow:true,rumble:'light',mute:false,difficulty:'regular',callsign:''}
export function padStatus(app){
  if(app.padUnavailable)return 'Controller access unavailable'
  if(app.padConnected)return app.pad?'Xbox controls active':'Controller connected'
  return 'Xbox · Press a button'
}
const items=[['cross','Solo mission','solo'],['group','Online co-op','online'],['editor','Mission editor','editor'],['wheel','Command wheel','layout'],['settings','Settings','settings']]
function distressed(){
  const c=document.createElement('canvas')
  c.width=670;c.height=164
  const g=c.getContext('2d'),random=rng(19682)
  g.fillRect(0,0,670,164);g.globalCompositeOperation='destination-out'
  for(let j=0;j<4820;j++){
    const a=random(),size=.23+random()**5*2.24
    g.fillStyle=`rgba(0,0,0,${a*.93})`;g.fillRect(random()*670,random()*164,size,.42+random()*size)
  }
  for(let i=0;i<91;i++){
    const x=random()*670,y=random()*164
    g.strokeStyle=`rgba(0,0,0,${random()*.81})`;g.lineWidth=random()*1.38;g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*14,y-random()*9);g.stroke()
  }
  document.documentElement.style.setProperty('--grain','url('+c.toDataURL()+')')
}
export function home(app){
  if(!document.documentElement.style.getPropertyValue('--grain'))distressed()
  const sound=app.settings.mute?'mute':'volume'
  const full=document.fullscreenElement
  return `<div class="top-tools"><div class="hint pad-status">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
    ${iconBtn(sound,'mute',sound==='mute'?'Enable audio':'Mute audio')}${iconBtn(full?'shrink':'full','full',full?'Exit fullscreen':'Fullscreen')}</div>
  <div class="menu-block">
    <div class="title-wrap">
      <div class="overline">${logo}<span class="cap">Tactical co-op</span></div>
      <h1><span>Ghost</span> <span>Commander</span></h1>
    </div>
    <nav class="menu-list" aria-label="Main menu">
      ${items.map(([i,label,id],j)=>`<button class="menu-option ${j===(app.selected||0)?'active':''}" data-do="${id}">${ico(i,26)}<span>${label}</span></button>`).join('')}
    </nav>
  </div>
  <div class="flare-label">${ico('pin')}<div><b>Karska Pass</b><div class="mono">05:40 &nbsp; / &nbsp; First light</div></div></div>
  <footer class="menu-footer"><div class="row" id="inputs">${hints(app.pad)}</div><div class="mono build-text">Demo &nbsp; v0.5</div></footer>`
}
export function hints(pad){
  return `<div class="hint">${pad?key('D-pad'):key('↑')+key('↓')} Navigate</div><div class="hint">${key(pad?'A':'Enter')} Select</div><button class="hint" data-do="controls">${key(pad?'Y':'F1')} Controls</button>`
}
export const mapOptions=(library,choice)=>library.map((m,j)=>`<option value="${j}" ${j===choice?'selected':''}>${esc(m.name)}${j===0?' · Original':''}</option>`).join('')
export const levels=setting=>Object.entries(LEVELS).map(([id,n])=>`<option value="${id}" ${id===setting?'selected':''}>${n}</option>`).join('')
export const legend=`<div class="legend row wrap"><span class="orange">◇ Prisoner</span><span class="sea">◯ Extraction</span><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>`
export function briefing(app){
  const map=app.map
  return `${head('Mission briefing',app.playtest?'Editor test':'Solo operation',btn('Controls','controls','pad','slim'))}
    <div class="brief-layout enters">
      <div class="brief-panel">
        <div class="eyebrow row">${ico('sun',18)} 05:40 &nbsp; / &nbsp; Karska Pass</div>
        <h2 class="hero">${esc(map.name)}</h2>
        <p class="brief-desc">${map.teamRescue?'A scout is held east of the chapel. Follow the trail right through the rocks or slip through the trees. Send one pair to watch the road while the other moves in.':'Reach the captive and lead them back to the extraction zone. You can complete the rescue without eliminating every guard.'}</p>
        <div class="goals">
          <div class="row">${ico('target')}<div><strong>${map.teamRescue?'Free the scout together':'Free the prisoner'}</strong><p>${map.teamRescue?'Bring a teammate close. Press '+key('E','A')+' and stay for 2 seconds.':'Get close and press '+key('E','A')+' to free them.'}</p></div></div>
          <div class="row">${ico('flag')}<div><strong>Reach extraction together</strong><p>Stay in the green zone with the prisoner.</p></div></div>
        </div>
        <div class="formRow">
          ${!app.playtest?`<label class="field grow">Mission<select id="maps">${mapOptions(app.library,app.choice)}</select></label>`:''}
          <label class="field">Difficulty<select id="difficulty">${levels(app.settings.difficulty)}</select></label>
        </div>
        ${btn(app.playtest?'Playtest':'Deploy squad','deploy','play','primary big wide')}
        <div class="hint brief-hint">${key('Q','LB')} Orders &nbsp; ${key('Tab','View')} Map <span class="keyboard-key">${key('C')} Crouch</span><span class="pad-key">${key(padBindings(app.settings).quickKey)} Quick order</span></div>
      </div>
      <div class="brief-map">
        <div class="chart-wrap"><canvas id="tactical" aria-label="Overview of the rescue area"></canvas></div>
        ${legend}
      </div>
    </div>`
}
export function drawBrief(app){
  const chart=new Chart($('#tactical'),app.map);chart.draw()
  $('#maps')?.addEventListener('change',e=>{app.choice=+e.target.value;app.show('brief')})
  $('#difficulty').onchange=e=>{app.settings.difficulty=e.target.value;app.persist()}
}
function bindings(settings){
  const {quickKey,markKey}=padBindings(settings)
  return [
  ['Movement','Move','W A S D','Left stick'],['','Look','Mouse','Right stick'],['','Sprint','Hold Shift','Press LS'],['','Toggle crouch','C / Ctrl','B'],
  ['Combat','Fire','Left click','RT'],['','Aim down sight','Right click','LT'],['','Reload','R','X'],['','Interact or revive','E','A'],
  ['Squad','Quick order','—',quickKey],['','Command wheel','Q','LB'],
  ['','Pair 1 / Pair 2','2 / 3',settings.cyclePairs?'Cycle ← / →':'D-pad ← / →'],['','All four','1',settings.cyclePairs?'Cycle to All':'Same side again'],
  ['','Mark guard or location','F / Middle click',markKey],['','Toggle hold and follow','H','D-pad ↓'],['','Cycle fire rule','T','D-pad ↑'],['','Tactical map','Tab / M','View'],['','Execute staged orders','G','Y'],
  ['Wheel','Choose order','Mouse','RS or D-pad ↑ ↓'],['','Confirm',settings.toggle?'Click / Enter':'Release Q / Click',settings.toggle?'A / LB':'Release LB / A'],
  ['','Pair 1 / All / Pair 2','Scroll','LS ← / ↑ / →'],['','Stage highlighted order','Stand by first','RB'],['','Change page','R','Y'],['','Back or cancel','Right click','B'],['','Edit wheel','V','X'],
  ['Map','Move cursor','Mouse','LS / RS fine'],['','Issue order','Click','A'],['','Add waypoint','Shift + click','X'],['','Move route','R','Press LS'],['','Undo waypoint','Backspace','Press RS'],['','Mark','Right click','RB'],['','Change order','Scroll','LT / RT or Y'],['','All wheel orders','Q','LB'],
  ['General','Pause or resume','Esc','Menu'],['','Navigate menus','↑ ↓ / Enter','D-pad / A'],['','Scroll menus','Mouse wheel','Right stick'],['','Go back','Esc','B']
  ]
}
export function settings(app,controls=false){
  const s=app.settings
  const choice=(id,label,values)=>`<label class="pref"><span>${label}</span><select data-opt="${id}">${Object.entries(values).map(([value,text])=>`<option value="${value}" ${s[id]===value?'selected':''}>${text}</option>`).join('')}</select></label>`
  const range=(key,label,min,max,step,unit='')=>`<label class="pref"><span>${label}</span><div class="row"><input type="range" data-opt="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}"><output>${s[key]}${unit}</output></div></label>`
  const toggle=(key,label)=>`<label class="pref"><span>${label}</span><input data-opt="${key}" type="checkbox" ${s[key]?'checked':''}></label>`
  return `${head(controls?'Controls':'Settings','Preferences',btn('Edit wheel','layout','wheel','slim'))}
    <div class="page settings-page">
    <div class="bind-tabs row">${btn('Settings','settings','sliders',controls?'':'selected')+btn('Controls','controls','pad',controls?'selected':'')}
      <span class="hint pad-key">${key('RS')} Scroll</span></div>
    ${controls?`<div class="keyGrid enters">
      <section class="pane stack"><h2>Leading the squad</h2>
      <p class="pad-key"><b>Choose a pair.</b> ${s.cyclePairs?'Cycle with D-pad left or right.':'Use D-pad left for Pair 1, right for Pair 2. Press the same side again for all four.'} Down stops the selection or regroups a pair already holding.</p>
      <p class="pad-key"><b>Quick order.</b> ${key(padBindings(s).quickKey)} sends the order shown. Aim at ground to move, a casualty to send a medic or a guard to focus fire. Hold Fire, On My Shot or a blocked shot changes that to Watch.</p>
      <p>Tap ${key('Q','LB')} to open orders, point and confirm with ${key('Click','A')}. ${s.toggle?'Releasing the wheel button keeps it open.':'You can also hold the wheel button and release on an order.'}</p>
      <p class="pad-key">${s.toggle?'':'While holding LB, flick RS out and back on a category to open it. '}Use LS left, up or right to select Pair 1, all four or Pair 2. Press ${key('RB')} on an order to stage it, then ${key('Y')} in the field to execute.</p>
      <p><b>Add waypoint</b> plans up to six stops per pair. <b>Move route</b> starts the numbered route. <b>Move here</b> sends the pair directly to your marker and keeps the draft.</p>
      <p>Use <b>Watch sector</b> to cover a crossing or <b>Suppress</b> to pin guards. <b>Assault</b> keeps the pair advancing under fire. Lead moving targets and allow for bullet drop.</p>
      <p>Under <b>Coordination</b>, select <b>Stand by</b> before an order. Once both leaders are ready, either can use <b>Execute</b> to start all staged orders together.</p>
      <p>Crouch in bushes to hide. Sprinting and nearby shots draw attention. Your squad starts on <b>Return fire</b>. Use <b>Hold fire</b> for a quiet rescue.</p>
      <p>Adjust stick sensitivity and the dead zone in Settings.</p>
      <p class="keyboard-key">Click the game to capture the pointer. If blocked, drag to look and tap to fire, or use the arrow keys and Space. Press L to retry capture.</p>
      </section>
      <div class="bindings"><div class="bind-head"><span>Action</span><span>Mouse & keys</span><span>Xbox</span></div>
        ${bindings(s).map(([title,thing,k,p])=>`${title?`<h3>${title}</h3>`:''}<div class="binding"><span>${thing}</span><b>${k}</b><b>${p}</b></div>`).join('')}</div>
      </div>`:`<div class="prefs enters">
      <section class="pane stack"><div class="eyebrow">Display</div>
        <label class="pref">Render quality<select data-opt="quality">${Object.entries(PRESETS).map(([k,v])=>`<option value="${k}" ${k===s.quality?'selected':''}>${v}</option>`).join('')}</select></label>
        <label class="pref">Renderer<select data-opt="backend"><option value="auto" ${s.backend==='auto'?'selected':''}>Automatic</option><option value="gpu" ${s.backend==='gpu'?'selected':''}>WebGL 2</option><option value="cpu" ${s.backend==='cpu'?'selected':''}>Software</option></select></label>
        ${toggle('adaptive','Adaptive resolution')}
        <p class="muted small">Balanced allows 720p in WebGL and 540p in Software. Adaptive resolution targets 60 FPS and switches to Software if WebGL stalls. To force WebGL, select it and turn adaptation off. Renderer changes apply on deployment.</p>
        ${range('fov','Field of view',56,85,1,'°')+toggle('motion','Head bob and weapon sway')+toggle('fps','Show performance')}
        <div class="eyebrow gap">Sound</div>
        ${range('volume','Volume',0,100,1,'%')+toggle('voice','Radio acknowledgments')+toggle('mute','Mute audio')}
      </section>
      <section class="pane stack"><div class="eyebrow">Input</div>
        ${range('sens','Mouse sensitivity',.2,3,.1)+range('pad','Stick sensitivity',.3,2.5,.1)+range('deadzone','Stick dead zone',5,40,1,'%')+toggle('invert','Invert look Y')}
        <div class="eyebrow gap">Squad orders</div>
        ${choice('quickButton','Quick order in the field',{rs:'Press RS',rb:'RB'})}
        <p class="muted small">The other button marks targets. The map always uses RB to mark.</p>
        ${toggle('cyclePairs','Cycle pairs with D-pad left / right')+toggle('toggle','Always confirm wheel orders')+toggle('wheelSlow','Slow time on the solo wheel')}
        ${choice('rumble','Order vibration',{off:'Off',light:'Light',strong:'Strong'})}
        <div class="line"></div>
        <div class="row">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
        <p class="muted small">Switch between keyboard and controller at any time. If you move or turn with the sticks at rest, raise the dead zone.</p>
        <div class="row wrap">${btn('Fullscreen','full','full','slim')+btn('Reset settings','resetSettings','rotate','slim')}</div>
        ${!app.sim&&!app.net&&!app.playtest?`<div class="eyebrow gap">Graphics test</div>
        <div class="row wrap">${btn('Run 60 s benchmark','bench-run','play')+btn('Camera views','bench-overlook','eye')}</div>
        <p class="muted small">Press F3 in a mission to inspect frame timing and resolution.</p>`:''}
      </section></div>`}
    </div>`
}
export function bindPreferences(app){
  for(const elem of $$('[data-opt]'))elem.oninput=()=>{
    const k=elem.dataset.opt
    let value=elem.type==='checkbox'?elem.checked:elem.type==='range'?+elem.value:elem.value
    if(elem.type==='range')elem.parentElement.querySelector('output').textContent=value+({volume:'%',deadzone:'%',fov:'°'}[k]||'')
    app.settings[k]=value;app.persist()
  }
}
export function pause(app){
  return `<div class="small-menu enters"><span class="eyebrow">${esc(app.map.name)} &nbsp; / &nbsp; ${app.net?.connected?'Online · Mission continues':'Solo'}</span>
    <h1 class="hero">${app.net?.connected?'Field menu':'Paused'}</h1>
    <div class="stack">${btn('Resume','resume','play','primary big')+btn('Command wheel','layout','wheel')+btn('Controls','controls','pad')+btn('Settings','settings','settings')}
    ${app.side===0?btn('Restart mission','restart','rotate'):''}
    ${app.playtest?app.bench.playtestButton():''}
    ${btn(app.playtest?'Back to editor':'Leave mission','leave',app.playtest?'editor':'home','danger')}</div>
  </div>`
}
export function debrief(app){
  const s=app.sim,t=s.stats,won=s.status==='won'
  return `<div class="small-menu debrief enters"><div class="eyebrow">After action &nbsp; / &nbsp; ${esc(app.map.name)}</div>
    <h1 class="hero">${won?'Extracted':'Squad down'}</h1>
    <p>${won?t.alarms===0?'The prisoner is safe. No alarms were raised.':'The prisoner is safe at extraction.':'All squad leaders are down. The rescue is incomplete.'}</p>
    <div class="results">${[['Mission time',clockText(s.time)],['Alarms raised',t.alarms],['Orders given',t.commands],['Guards down',t.neutralized],['Revives',t.revives],['Team accuracy',t.shots?Math.round(t.hits/t.shots*100)+'%':'—']].map(([k,n])=>`<div><span class="mono">${k}</span><b>${n}</b></div>`).join('')}</div>
    <div class="stack">
    ${app.side===0?btn('Replay mission','restart','rotate','primary big'):'<p class="sea">Waiting for the host to restart.</p>'}
    ${app.playtest?app.bench.playtestButton():''}
    ${btn(app.playtest?'Return to editor':'Main menu','leave',app.playtest?'editor':'home')}</div></div>`
}
export function clockText(n){return Math.floor(n/60).toString().padStart(2,'0')+':'+Math.floor(n%60).toString().padStart(2,'0')}
