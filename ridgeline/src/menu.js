import {territoryReport} from './inferno/debrief.js'
import {territoryBrief,territoryLegend,territoryForces,territoryStatus} from './inferno/strip.js'
import {missionChoice,rosterOptions} from './roster.js'
import {mesa,landscapeReady} from './mesa.js'
import {loadout} from './kits.js'
import {operationFields,bindOperationFields,operationBrief,operationOrders} from './operation-picker.js'
import {issuedSquad} from './operation-plan.js'
import {operationLegend} from './operation-ui.js'
import {$,$$,ico,btn,head,logo,key,iconBtn,esc,read,write,toast,timeField} from './ui.js'
import {siestaName} from './siesta.js'
import {intelCount} from './intel.js'
import {LEVELS} from './sim.js'
import {padBindings} from './gamepad.js'
import {at,mapBound,rng} from './world.js'
import {gridName} from './editor-state.js'
import {Chart} from './cartography.js'
import {desertRange,practiceMap,practiceName,depotMap,depotName} from './practice.js'
import {PRESETS} from './view.js'
import {ASSET_QUALITY,defaultAssets} from './asset-quality.js'
import {setupButton,kitDebrief} from './setup.js'
import {recoveryPanel} from './diagnostics.js'
export const defaultGraphics={quality:'native',backend:'cpu',adaptive:true,fps:true}
export const defaults={...defaultGraphics,assetQuality:defaultAssets,windSpeed:0,windDirection:'2',motion:true,fov:67,volume:72,weaponVolume:100,blastHearing:true,
  voice:true,radioVolume:85,radioBrief:false,radioCaptions:false,shake:1,combatEffects:1,
  sens:1,pad:1,deadzone:17,invert:false,toggle:false,quickButton:'rs',cyclePairs:false,wheelSlow:true,rumble:'light',mute:false,difficulty:'regular',callsign:''}
export function padStatus(app){
  if(app.padUnavailable)return 'Controller access unavailable'
  if(app.padConnected)return app.pad?'Xbox controls active':'Controller connected'
  return 'Xbox · Press a button'
}
const items=[['cross','Solo mission','solo'],['group','Online co-op','online'],['shield','Squad &amp; armory','setup'],['editor','Mission editor','editor'],['wheel','Command wheel','layout'],['settings','Settings','settings']]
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
function graphicsPreview({quality,backend,adaptive}){
  const engine={gpu:'WebGL 2',cpu:'Software',auto:'Automatic'}[backend]
  return `<aside class="graphics-preview" aria-label="Graphics preview">
    <div class="eyebrow">Graphics preview</div>
    <div class="row between"><h2>${esc(PRESETS[quality])}</h2>
      <span class="mono">${esc(engine)} · ${adaptive?'Adaptive':'Fixed'}</span></div>
    <div class="row">${btn('Compare views','bench-valley','eye','slim')}
      ${btn('60 s benchmark','bench-run','play','slim')}</div>
  </aside>`
}
export function home(app){
  if(!document.documentElement.style.getPropertyValue('--grain'))distressed()
  const sound=app.settings.mute?'mute':'volume'
  const full=document.fullscreenElement
  return `<div class="top-tools"><div class="hint pad-status">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
    ${btn('GPU diagnostics','gpu-open','gpu','slim gpu-launch','aria-label="GPU diagnostics" title="GPU diagnostics"')}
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
  ${app.graphicsTrial?graphicsPreview(app.settings):
    `<div class="flare-label">${ico('pin')}<div><b>Karska Pass</b><div class="mono">05:40 &nbsp; / &nbsp; First light</div></div></div>`}
  <footer class="menu-footer"><div class="row" id="inputs">${hints(app.pad)}</div><div class="mono build-text">Demo &nbsp; v0.9.0</div></footer>`
}
export function hints(pad){
  return `<div class="hint">${pad?key('D-pad'):key('↑')+key('↓')} Navigate</div><div class="hint">${key(pad?'A':'Enter')} Select</div><button class="hint" data-do="controls">${key(pad?'Y':'F1')} Controls</button>`
}
export const mapOptions=(library,choice)=>library.map((m,j)=>`<option value="${j}" ${j===choice?'selected':''}>${esc(m.name)}${j===0?' · Original':m.version===5?' · Scenarios':''}</option>`).join('')
export const levels=setting=>Object.entries(LEVELS).map(([id,n])=>`<option value="${id}" ${id===setting?'selected':''}>${n}</option>`).join('')
const legend=intel=>`<div class="legend row wrap"><span class="orange">◇ ${intel?'Intel A–C':'Prisoner'}</span><span class="sea">◯ Extraction</span><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>`
function intelGoals(map){
  const exit=map.collectIntel?'Reach extraction':'Extract north'
  const detail=map.collectIntel?'One leader must stay in the green zone for 1.5 seconds.':'Break through two checkpoints and reach the green zone.'
  return `<div class="row">${ico('target')}<div><strong>Copy the three files in any order</strong><p>Press ${key('E','A')} at a case with a teammate, or send a pair there with a final Recon order. Cover them for 3 seconds.</p></div></div>
    <div class="row">${ico('flag')}<div><strong>${exit}</strong><p>${detail}</p></div></div>`
}
function briefTime({map,briefMap,night,original,practice}){
  map=briefMap??map
  const time=night?'22:30':map.range?'16:30':map.intel?'06:40':'05:40'
  const location=map.battlefield?.territory?'Territorial Supremacy':map.operation?esc(map.operation.name)+(map.environment.visibility?' · Fog '+map.environment.visibility+' m':''):
    map.range||map.intel&&!map.collectIntel?'Sonora, Mexico':map===original||practice?'Karska Pass':
    map.environment?.visibility?`Fog · ${map.environment.visibility} m`:map.collectIntel?'Intelligence':'Rescue'
  return `${ico(night?'moon':'sun',18)} ${time} &nbsp; / &nbsp; ${location}`
}
function missionBrief(app){
  const map=app.map
  if(map===app.original)return 'A scout is held east of the chapel. Follow the trail right through the rocks or slip through the trees. Send one pair to watch the road while the other moves in.'
  const sector=k=>gridName(at(map,k),mapBound(map))
  const roe=map.initialRoe==='return'?'Your squad will only return fire.':'Weapons free.'
  if(map.collectIntel){
    const sites=map.intel.map(o=>o.code+' in '+gridName(o,mapBound(map)))
    return `Collect ${sites[0]}, ${sites[1]} and ${sites[2]}. Extract in ${sector('extract')}. ${roe}`
  }
  return `Alpha deploys in ${sector('alpha')}. Find the ${map.teamRescue?'scout':'prisoner'} in ${sector('prisoner')} and escort them to ${sector('extract')}. ${roe}`
}
function briefHint({night,map,settings}){
  if(map.battlefield?.territory)return `${key('Q','LB')} Orders &nbsp; ${key('Tab','View')} Map ${night?'&nbsp; '+key('O','Hold ↓')+' Vision':''}`
  if(night)return `${key('O',map.range?'↓':'Hold ↓')} Night vision / thermal / normal`
  if(map.range)return ''
  return `${key('Q','LB')} Orders &nbsp; ${key('Tab','View')} Map <span>${key('RMB + Z','LT + LS')} ID</span><span class="pad-key">${key(padBindings(settings).quickKey)} Quick order</span>`
}
export function briefing(app){
  const source=app.map,map=app.briefMap??source,op=map.operation,zone=map.battlefield?.territory
  const depot=app.practice?.name===depotName,range=map.range
  const slot=app.rangeSlot??Math.max(0,app.squad.findIndex(v=>loadout(v).kit.role==='recon'))
  return `${head('Mission briefing',app.playtest?'Editor test':range?'Range practice':app.practice?'Command practice':'Solo operation',btn('Controls','controls','pad','slim'))}
    <div class="brief-layout enters${source.version===5?' op-layout':zone?' territorial':''}">
      <div class="brief-panel">
        <div id="brief-time" class="eyebrow row">${briefTime(app)}</div>
        <h2 class="hero">${esc(map.name)}</h2>
        ${operationFields(source,app.selection)}
        <p class="brief-desc${app.practice?' practice':''}">${op?operationBrief(map):zone?territoryBrief(zone):map.battlefield?
          'Rangers are fighting for three crossings. Watch from the ridge or join their advance. Your squad starts on return fire.':range?
          'Paper bullseyes and steel plates stand every 100 yards out to 1,000. Watch the windsocks and listen for the delayed ring of a steel hit.':map.intel&&!map.collectIntel?
          'Break through either camp, then push into Siesta. Watch for patrols in the agave field and the east wash.':depot?
          'Set up an Engineer. Try Anti-vehicle on the truck or Anti-armor on the carrier to its right. Equip with '+key('X','Hold X')+' and fire with '+key('Click','RT')+'.':
          app.practice?
          'Four sentries face away. Hold '+key('Right click','LT')+' to aim and press '+key('Z','LS')+' on each sentry. Check the red IDs beside your soldiers. Fire once to take the shots together.':
          missionBrief(app)}</p>
        <div class="goals">${op?operationOrders(map):zone?`
          <div class="row">${ico('target')}<div><strong>Control zone · ${zone.radius} m radius</strong><p>Only combat-ready infantry on foot count. Lose the advantage and the timer resets.</p></div></div>
          ${territoryForces(zone)}`:range?`
          <div class="row">${ico('target')}<div><strong>Choose a target</strong><p>Use ${key('← →','D-pad ← →')} for distance and ${key('F','A')} for paper or steel. Mount a fitted bipod with ${key('C','LS')}.</p></div></div>
          <div class="row">${ico('flag')}<div><strong>Dial the scope</strong><p>Hold ${key('RMB','LT')}. Use ↑ ↓ for zero and ← → for windage. Adjust wind with ${key('[ ] and , .','LB + D-pad')} while off the sights.</p></div></div>`:map.intel?intelGoals(map):`
          <div class="row">${ico('target')}<div><strong>${map.teamRescue?'Free the scout together':'Free the prisoner'}</strong><p>${map.teamRescue?'Bring a teammate close. Press '+key('E','A')+' and stay for 2 seconds.':'Get close and press '+key('E','A')+' to free them.'}</p></div></div>
          <div class="row">${ico('flag')}<div><strong>Reach extraction together</strong><p>Stay in the green zone with the prisoner for 1.5 seconds.</p></div></div>`}
        </div>
        ${setupButton(op?issuedSquad(op,app.squad).slice(0,op.support===0?3:5):app.squad)}
        <div class="formRow mission-options">
          ${!app.playtest?`<label class="field grow">Mission<select id="maps">${mapOptions(app.library,app.practice?-1:app.choice)}
            ${rosterOptions(app,!app.practice)}<option value="siesta" ${!app.practice&&app.choice==='siesta'?'selected':''}>${siestaName} · Intel</option>
            <option value="inferno" ${!app.practice&&app.choice==='inferno'?'selected':''}>Ash Crossing · Inferno</option>
            <option value="practice" ${app.practice&&!depot&&!range?'selected':''}>${practiceName} · Practice</option>
            <option value="kit" ${depot?'selected':''}>${depotName} · Kit practice</option>
            <option value="range" ${range?'selected':''}>Sierra Seca · Desert range</option>
          </select></label>`:''}
          ${range?`<label class="field">Weapon<select id="range-slot">${app.squad.map((v,i)=>`<option value="${i}" ${i===slot?'selected':''}>${i+1} · ${esc(loadout(v).primary.name)}</option>`).join('')}</select></label>`:
            `<label class="field">Difficulty<select id="difficulty">${levels(op?app.operationLevel??op.level:app.settings.difficulty)}</select></label>` }
          ${app.choice==='inferno'&&!app.playtest&&map.battlefield?`<label class="field">Intensity<select id="battle-intensity">${['restrained','frontline','inferno'].map(id=>
            `<option value="${id}" ${id===(app.intensity||'frontline')?'selected':''}>${id[0].toUpperCase()+id.slice(1)}</option>`).join('')}</select></label>`:''}
          ${op?`<div class="field">Time of day<span class="op-time">${ico(app.night?'moon':'sun',18)} ${app.night?'Night':'Day'}</span></div>`:timeField(app.night)}
        </div>
        ${btn(range?'Enter range':app.playtest?'Playtest':'Deploy squad','deploy','play','primary big wide')}
        <div class="hint brief-hint" ${range&&!app.night?'hidden':''}>${briefHint(app)}</div>
      </div>
      <div class="brief-map">
        ${range?`<div class="chart-wrap"><canvas id="range-preview" width="900" height="900" aria-label="Mountains above the desert range"></canvas></div>
        <span class="eyebrow">Sierra Seca &nbsp; / &nbsp; 100 – 1,000 yd</span>`:`<div class="chart-wrap"><canvas id="tactical" aria-label="Overview of ${op?'the opening objectives':zone?'the control zone and squad insertions':map.collectIntel?'the three intel cases and extraction':map.intel?'Siesta Village and the three intel sites':'the rescue area'}"></canvas></div>
        ${op?operationLegend(map):zone?territoryLegend:legend(map.intel)}`}
      </div>
    </div>`
}
export function drawBrief(app){
  const map=app.briefMap??app.map
  bindOperationFields(app.map,app.selection,'op',next=>{
    const previous=app.selection,scroll=$('#screen').scrollTop
    app.selection=next
    if(previous.index!==next.index){
      app.operationLevel=null
      if(!next.index)app.night=app.map.environment.time==='night'
    }
    app.show('brief')
    $('#screen').scrollTop=scroll
  })
  if(!map.operation)$('#time-of-day').onchange=e=>{
    app.night=e.target.value==='night'
    $('#brief-time').innerHTML=briefTime(app)
    const tip=$('.brief-hint')
    tip.innerHTML=briefHint(app)
    tip.hidden=app.map.range&&!app.night
    if(app.map.range)preview()
  }
  const preview=()=>{
    const c=$('#range-preview').getContext('2d')
    c.setTransform(1,0,0,1,450,450)
    landscapeReady.then(()=>mesa(c,900,900,700,-.4,.05,app.night,app.settings.assetQuality==='high'))
  }
  if(app.map.range){
    preview()
    $('#range-slot').onchange=e=>app.rangeSlot=+e.target.value
  }else new Chart($('#tactical'),map).draw()
  $('#maps')?.addEventListener('change',e=>{
    const value=e.target.value
    app.practice=value==='range'?desertRange:value==='practice'?practiceMap(app.original):value==='kit'?depotMap(app.original):null
    if(!app.practice)app.choice=missionChoice(value)
    app.show('brief')
  })
  $('#battle-intensity')?.addEventListener('change',e=>app.intensity=e.target.value)
  if(!map.range)$('#difficulty').onchange=e=>{
    if(map.operation)app.operationLevel=e.target.value
    else{app.settings.difficulty=e.target.value;app.persist()}
  }
}
function bindings(settings){
  const {quickKey,markKey}=padBindings(settings)
  return [
  ['Movement','Move','W A S D','Left stick'],['','Look','Mouse','Right stick'],['','Sprint','Hold Shift','Press LS moving forward'],['','Toggle crouch','C / Ctrl','B'],
  ['','Vault low wall or fence','Space','A near wall'],
  ['Combat','Fire','Left click / Enter','RT'],['','Aim down sight','Right click','LT'],['','Reload','R','Tap X'],['','Interact','E','A'],
  ['','Swap primary and sidearm','Y','LT + Y'],['','Change scope power','N / Scroll while aiming','LT + View'],
  ['','Night vision / thermal / normal','O','Hold ↓ without LT'],
  ['','ADS · Zero / windage','↑ ↓ / ← →','D-pad ↑ ↓ / ← →'],
  ['','Revive for 5 seconds','Hold E','Hold A'],['','Knife takedown','V','Press RS at prompt'],
  ['Equipment','Ready role equipment','X','Hold X'],['','Use or launch','Left click / Enter','RT'],['','Stow equipment','X / Esc','X / B'],
  ['Squad setup','Choose soldier','↑ ↓','D-pad ↑ ↓'],['','Assign role','← →','D-pad ← →'],['','Engineer specialty','E','X'],
  ['','Apply to all / Reset','Click button','LB / RB'],['','Undo change','Ctrl + Z','Y'],['','Finish setup','Esc','A / B'],
  ['Armory','Open from Squad setup','W','RT'],['','Change tab','Q / E','LB / RB'],
  ['','Select slot / item','← → / ↑ ↓','D-pad or LS'],['','Equip / Undo','Enter / Ctrl + Z','A / Y'],
  ['','Save equipped in Presets','S','Press LS'],['','Remove saved build · confirm twice','Delete','View'],
  ['','Inspect full screen','F','X'],['','Rotate model','Drag','RS'],['','Pan in full screen','Shift + Arrows','LS'],
  ['','Inspect fitted / detached part','V','D-pad ↓'],['','Flip magnifier in inspection','N','D-pad ↑'],
  ['','Deploy or fold bipod in inspection','B','Press LS'],
  ['','Zoom model','Scroll / + / −','LT / RT'],['','Reset view','R','Press RS'],['','Back to setup','Esc','B'],
  ['Binoculars','Raise or stow','B','Hold ↑ / B to stow'],['','Change zoom','Scroll / Right click','LT'],['','Tag a guard','Left click / F','RT / RB'],
  ['Squad','Switch soldier','Z without aim / 4–7','Tap Y without LT'],['','Quick order','—',quickKey],['','Command wheel','Q','LB'],
  ['','Pair 1 / Pair 2','2 / 3',settings.cyclePairs?'Cycle ← / →':'D-pad ← / →'],['','All four','1',settings.cyclePairs?'Cycle to All':'Same side again'],
  ['','ID or remove a guard','Right click + Z','Hold LT + press LS'],['','Clear IDs off target','Backspace','Hold LT + hold LS'],['','Release sync shots','Fire','RT'],
  ['','Mark guard or location','F / Middle click',markKey],['','Toggle hold and follow','H','Tap ↓ without LT'],['','Cycle fire rule','T','Tap ↑ without LT'],['','Tactical map','Tab / M','View'],['','Execute staged orders','G','Hold Y without LT'],
  ['Wheel','Choose order','Mouse','LS or D-pad ↑ ↓'],['','Confirm',settings.toggle?'Click / Enter':'Release Q / Click',settings.toggle?'A / LB':'Release LB / A'],
  ['','Pair 1 / All / Pair 2','Scroll','D-pad ← →'],['','Stage highlighted order','Stand by first','RB'],['','Change page','R','Y'],['','Back or cancel','Right click','B'],['','Edit wheel','V','X'],
  ['Map','Move cursor','Mouse','RS · LT for fine'],['','Zoom in or out','Z','RT'],['','Select squad','1 / 2 / 3','D-pad ← →'],
  ['','Next menu','Q or Y','Y'],['','Choose order','Arrows or scroll','LS or D-pad ↑ ↓'],['','Confirm','Enter / click',settings.toggle?'A':'A / Release LB'],
  ['','Add waypoint','X / Shift + click','X'],['','Add recon point','Movement → Enter','Movement → A'],
  ['','Set travel fire rule','Engagement · Enter','Engagement · A'],['','Move route now','R','Movement ↓ A'],
  ['','Undo last stop','Backspace','Press RS'],['','Stage route','V','RB'],['','Execute','G','Coordination ↑ A'],
  ['','Close map','Tab / M','View / B'],
  ['General','Pause or resume','Esc','Menu'],['','Navigate menus','↑ ↓ / Enter','D-pad / A'],['','Scroll menus','Mouse wheel','Right stick'],['','Go back','Esc','B']
  ]
}
function rangeText(key,value){
  if(key==='shake'||key==='combatEffects')return Math.round(value*100)+'%'
  return value+({volume:'%',weaponVolume:'%',radioVolume:'%',deadzone:'%',fov:'°',windSpeed:' mph'}[key]||'')
}
export function settings(app,controls=false){
  const s=app.settings
  const choice=(id,label,values)=>`<label class="pref"><span>${label}</span><select data-opt="${id}">${Object.entries(values).map(([value,text])=>`<option value="${value}" ${s[id]===value?'selected':''}>${text}</option>`).join('')}</select></label>`
  const range=(key,label,min,max,step)=>`<label class="pref"><span>${label}</span><div class="row"><input type="range" data-opt="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}"><output>${rangeText(key,s[key])}</output></div></label>`
  const toggle=(key,label)=>`<label class="pref"><span>${label}</span><input data-opt="${key}" type="checkbox" ${s[key]?'checked':''}></label>`
  return `${head(controls?'Controls':'Settings','Preferences',btn('Edit wheel','layout','wheel','slim'))}
    <div class="page settings-page">
    <div class="bind-tabs row">${btn('Settings','settings','sliders',controls?'':'selected')+btn('Controls','controls','pad',controls?'selected':'')}
      <span class="hint pad-key">${key('RS')} Scroll</span></div>
    ${controls?`<div class="keyGrid enters">
      <section class="pane stack"><h2>Leading the squad</h2>
      <p><b>Vision.</b> Use ${key('O','Hold ↓ without LT')} to cycle through green night vision, white-hot thermal and normal sight. Thermal shows heat from friends and enemies alike. Use binoculars to identify and tag a guard.</p>
      ${app.map?.battlefield?.territory?`<p><b>Territorial Supremacy.</b> ${territoryBrief(app.map.battlefield.territory)} Use ${key('Tab','View')} to check the boundary and send a pair into the zone.</p>`:app.map?.intel?`<p><b>${app.map.collectIntel?'Intel sites':'Siesta Village'}.</b> Use ${key('Z','RT')} on the map to zoom in on doorways. With the default squad, ${key('6','Tap Y to cycle')} switches to Sato with the Mk 13 Mod 7.</p>
      <p><b>Copy intel.</b> Approach with a teammate, press ${key('E','A')} near the case and stay close for 3 seconds. A guard watching the case pauses the copy. Break sight or suppress the guard.</p>
      <p><b>Cover a pair.</b> On the map, select <b>Recon point</b> in Movement. Place the last stop on a gold case and send the pair with <b>Move route</b>. Both soldiers must reach the case.</p>`:''}
      <p><b>Squad setup.</b> Give any role to each of your five soldiers, including yourself. In co-op, both leaders see changes live. Each soldier keeps their kit, health and ammo when you switch.</p>
      <p><b>Armory.</b> Select a soldier and press ${key('W','RT')} to fit their primary and sidearm. In the field, swap with ${key('Y','LT + Y')}. Aim and use ${key('N or Scroll','LT + View')} to switch power on a variable scope. In ADS, use up and down to set zero, left and right for windage (0.1 mil per click). Lower the rifle for squad commands. Hold aim for three seconds to settle your sights. Crouch and stay still to brace a fitted bipod. Pace follow-up shots to let the muzzle settle.</p>
      <p><b>Role equipment.</b> Press ${key('X','Hold X')} to ready it. Check the target and use ${key('Click','RT')} to activate. Riflemen treat wounds and Support shares ammunition across both squads. After combat, teammates revive casualties and treat wounds automatically.</p>
      <p class="pad-key"><b>Choose a pair.</b> ${s.cyclePairs?'Cycle with D-pad left or right.':'Use D-pad left for Pair 1, right for Pair 2. Press the same side again for all four.'} Down stops the selection or regroups a pair already holding.</p>
      <p class="pad-key"><b>Quick order.</b> ${key(padBindings(s).quickKey)} sends the order shown. Aim at ground to move, a casualty to send a medic or a guard to focus fire. Hold Fire, On My Shot or a blocked shot changes that to Watch.</p>
      <p><b>Command wheel.</b> Tap ${key('Q','LB')}, point with ${key('Mouse','LS')} and press ${key('Click','A')}. ${s.toggle?'':'Or hold the wheel button and release on an order.'}</p>
      <p><b>Sync shots.</b> Hold ${key('Right click','LT')} to aim down sights, then press ${key('Z','LS')} on a guard. Each red number pairs a rifle with a guard. Mark up to four. Your next shot releases all clear rifles. Press again to remove an ID.</p>
      <p><b>Plan a route.</b> Open the map with ${key('Tab','View')}. Move the cursor with ${key('Mouse','RS')} and add up to six stops with ${key('X')}. Select <b>Recon point</b> to scan for six seconds or keep watch at the final stop. Scouts report sightings and defend themselves.</p>
      <p>Use ${key('Q','Y')} for <b>Engagement</b>. Set a travel fire rule with ${key('Enter','A')}. Return to <b>Movement</b> and select <b>Move route</b> to start, or stage the route with ${key('V','RB')}. Use ${key('G','Hold Y')} in the field to execute.</p>
      <p>Use <b>Watch sector</b> to cover a crossing. Switch to Recon to mark guards with the spotting scope. <b>Suppress</b> pins enemies. Engineers may fire rockets at marked vehicles or grenades at visible guards if allies are clear. Switch to a soldier carrying mines to place one. Only guards trigger mines. All blasts can hurt your squad.</p>
      <p><b>Assault</b> keeps the pair advancing under fire. Lead moving targets. Check your sight zero and bullet drop in Armory → Test fire.</p>
      <p>Under <b>Coordination</b>, select <b>Stand by</b> before an order. Once both leaders are ready, either can use <b>Execute</b> to start all staged orders together.</p>
      <p>Crouch in bushes to hide. Sprinting and nearby shots draw attention. Your initial orders are <b>${app.map?.initialRoe==='return'?'Return fire':'Weapons free'}</b>. Use <b>Hold fire</b> for a quiet approach.</p>
      <p>Switch to a standing squadmate with ${key('Z without aim','Tap Y')}. Your previous soldier takes their place in the pair.</p>
      <p>Soldiers have 60 HP. Friendly fire counts. Head hits do triple damage. Chest hits can put either side down in one shot. Hold ${key('E','A')} nearby for 5 seconds to revive within 20 seconds. On death you take over a surviving squadmate.</p>
      <p>Order <b>Hold fire</b> and approach from behind. When Silent takedown appears, press ${key('V','RS')} to use the knife. Use ${key('B','Hold ↑')} for binoculars and ${key('Click','RT')} to tag a guard. ${app.map?.battlefield?.territory?'Cover the approaches as your squad moves in.':app.map?.intel?'Mark sentries before moving a pair to a case.':'If the scout is threatened, suppress or stop the attacker and move to cover.'}</p>
      <p>Adjust stick sensitivity and the dead zone in Settings.</p>
      <p class="keyboard-key">Click the game to capture the pointer. If blocked, drag to look and tap to fire, or use the arrow keys and Enter. Press L to retry capture.</p>
      </section>
      <div class="bindings"><div class="bind-head"><span>Action</span><span>Mouse & keys</span><span>Xbox</span></div>
        ${bindings(s).map(([title,thing,k,p])=>`${title?`<h3>${title}</h3>`:''}<div class="binding"><span>${thing}</span><b>${k}</b><b>${p}</b></div>`).join('')}</div>
      </div>`:`<div class="prefs enters">
      <section class="pane stack"><div class="eyebrow">Display</div>
        ${choice('assetQuality','Asset quality',ASSET_QUALITY)}
        <p class="muted small">High adds detail to models and materials. Basic uses the original assets for faster play.${app.sim?' Changes take effect on your next deployment.':''}</p>
        <label class="pref">Render quality<select data-opt="quality">${Object.entries(PRESETS).map(([k,v])=>`<option value="${k}" ${k===s.quality?'selected':''}>${v}</option>`).join('')}</select></label>
        <label class="pref">Renderer<select data-opt="backend"><option value="auto" ${s.backend==='auto'?'selected':''}>Automatic</option><option value="gpu" ${s.backend==='gpu'?'selected':''}>WebGL 2</option><option value="cpu" ${s.backend==='cpu'?'selected':''}>Software</option></select></label>
        ${toggle('adaptive','Adaptive resolution')}
        <p class="muted small">Enhanced uses WebGL 2 for finer materials, lighting and smoother edges up to 1080p. Software uses High · Fast instead. Turn off adaptation for fixed resolution. Renderer changes apply on deployment.</p>
        ${recoveryPanel(app)}
        ${range('fov','Field of view',56,85,1)+toggle('motion','Head bob and weapon animation')+toggle('fps','Show performance')}
        <div class="eyebrow gap">Combat feedback</div>
        ${range('combatEffects','Visual intensity',0,1,.05)+range('shake','Camera shake',0,1,.05)}
        <p class="muted small">Adjust flashes, dust and near misses separately from camera shake. Disabling head bob also disables shake. Weapon accuracy stays the same.</p>
        <div class="eyebrow gap">Wind</div>
        ${range('windSpeed','Wind speed',0,30,1)+choice('windDirection','Blowing toward',{0:'↑ North',1:'↗ Northeast',2:'→ East',3:'↘ Southeast',4:'↓ South',5:'↙ Southwest',6:'← West',7:'↖ Northwest'})}
        <p class="muted small">Wind affects bullets outdoors. The host sets co-op weather. Scope arrows show wind relative to your aim.</p>
        <div class="eyebrow gap">Sound</div>
        ${range('volume','Master volume',0,100,1)+range('weaponVolume','Weapon volume',0,100,1)}
        ${toggle('blastHearing','Blast ringing and muffling')+toggle('mute','Mute audio')}
        <div class="eyebrow gap">Squad radio</div>
        ${toggle('voice','Squad radio')+range('radioVolume','Radio volume',0,100,1)}
        ${toggle('radioBrief','Urgent calls only')+toggle('radioCaptions','Radio captions')}
        <p class="muted small">Urgent calls keep danger warnings, casualties and revives and silence nearby combat shouts. Directions follow your view. Captions work with audio muted.</p>
      </section>
      <section class="pane stack"><div class="eyebrow">Input</div>
        ${range('sens','Mouse sensitivity',.2,3,.1)+range('pad','Stick sensitivity',.3,2.5,.1)+range('deadzone','Stick dead zone',5,40,1)+toggle('invert','Invert look Y')}
        ${choice('rumble','Controller vibration',{off:'Off',light:'Light',strong:'Strong'})}
        <p class="muted small">Feel recoil, reloads, weapon swaps, scope changes, hits, blasts and orders on supported controllers. Vibration works with audio muted.</p>
        <div class="eyebrow gap">Squad orders</div>
        ${choice('quickButton','Quick order in the field',{rs:'Press RS',rb:'RB'})}
        <p class="muted small">The other button marks locations. A knife prompt takes priority on RS. Hold LT and press LS to assign sync shots. On the map, RB stages the route.</p>
        ${toggle('cyclePairs','Cycle pairs with D-pad left / right')+toggle('toggle','Always confirm wheel orders')+toggle('wheelSlow','Slow time on the solo wheel')}
        <div class="line"></div>
        <div class="row">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
        <p class="muted small">Switch between keyboard and controller at any time. If you move or turn with the sticks at rest, raise the dead zone.</p>
        <div class="row wrap">${btn('Fullscreen','full','full','slim')+btn('Reset settings','resetSettings','rotate','slim')}</div>
        ${!app.sim&&!app.net&&!app.playtest?`<div class="eyebrow gap">Graphics test</div>
        <div class="row wrap">${btn('GPU diagnostics','gpu-open','gpu')+btn('Run 60 s benchmark','bench-run','play')+btn('Camera views','bench-overlook','eye')}</div>
        <p class="muted small">Press F3 in a mission to inspect frame timing and resolution.</p>`:''}
      </section></div>`}
    </div>`
}
export function bindPreferences(app){
  for(const elem of $$('[data-opt]'))elem.oninput=()=>{
    const k=elem.dataset.opt
    let value=elem.type==='checkbox'?elem.checked:elem.type==='range'?+elem.value:elem.value
    if(elem.type==='range')elem.parentElement.querySelector('output').textContent=rangeText(k,value)
    if(k==='quality'&&value==='enhanced'&&app.settings.backend==='cpu'){
      app.settings.backend=$('[data-opt=backend]').value='gpu'
      app.persist('backend')
      toast('Enhanced uses WebGL 2 on your next deployment.')
    }
    app.settings[k]=value;app.persist(k)
    if(k==='rumble'){
      app.input.stopRumble()
      if(value!=='off')app.input.rumble('carbine')
    }
  }
}
function runSummary(sim){
  if(sim.territory){
    const {counts,reserves}=sim.territory
    return `<div class="op-run"><strong>${territoryStatus(sim)}</strong>
      <span class="sea">Friendly · ${counts[0]} inside · ${reserves[0]} reserves</span>
      <span class="red">Enemy · ${counts[1]} inside · ${reserves[1]} reserves</span></div>`
  }
  const op=sim.operation
  if(!op)return ''
  const stage=op.stages[op.stage]
  return `<div class="op-run"><strong>${esc(op.name)}</strong> · Seed ${op.seed}
    <span>Stage ${op.stage+1} / ${op.stages.length} · ${esc(stage.name)}${op.bonus?' · Bonus '+op.bonus:''}</span></div>`
}
function replayOptions(app){
  const sim=app.sim
  if(!app.run||sim.coop)return ''
  const retry=sim.status!=='won'&&sim.checkpoint
  return (retry?btn('Retry stage '+(retry.state.operation.stage+1),'op-retry','flag'):'')+
    (sim.operation?btn('Play another seed','op-new','rotate'):'')+
    btn('Change scenario','op-brief','map')
}
export function pause(app){
  return `<div class="small-menu enters"><span class="eyebrow">${esc(app.map.name)} &nbsp; / &nbsp; ${app.net?.connected?'Online · Mission continues':'Solo'}</span>
    <h1 class="hero">${app.net?.connected?'Field menu':'Paused'}</h1>
    ${runSummary(app.sim)}
    <div class="stack">${btn('Resume','resume','play','primary big')+btn('Command wheel','layout','wheel')+btn('Controls','controls','pad')+btn('Settings','settings','settings')}
    ${app.side===0?btn('Restart mission','restart','rotate'):''}
    ${replayOptions(app)}
    ${app.playtest?app.bench.playtestButton():''}
    ${btn(app.playtest?'Back to editor':'Leave mission','leave',app.playtest?'editor':'home','danger')}</div>
  </div>`
}
export function debrief(app){
  const s=app.sim,t=s.stats,won=s.status==='won',op=s.operation
  const actions=`
    ${app.side===0?btn('Replay mission','restart','rotate','primary big'):'<p class="sea">Waiting for the host to restart.</p>'}
    ${replayOptions(app)}
    ${app.playtest?app.bench.playtestButton():''}
    ${btn(app.playtest?'Return to editor':'Main menu','leave',app.playtest?'editor':'home')}`
  if(s.territory)return territoryReport(s,clockText,kitDebrief(s),actions)
  const outcome={won:'Operation complete',time:'Time expired',position:'Position lost',team:'Squad down'}
  return `<div class="small-menu debrief enters${op?' op-report':''}"><div class="eyebrow">After action &nbsp; / &nbsp; ${esc(app.map.name)}</div>
    <h1 class="hero">${op?outcome[op.reason]:won?'Extracted':s.prisoner?.dead?'Prisoner lost':'Squad down'}</h1>
    ${op?runSummary(s):`<p>${s.intel?(won?'Ledger, manifest and radio codes secured.':intelCount(s)+' of '+s.intel.length+' files copied. The squad did not reach extraction.'):won?t.alarms===0?'The prisoner is safe. No alarms were raised.':'The prisoner is safe at extraction.':s.prisoner.dead?'A guard killed the scout. Break their line of sight or stop them before the countdown ends.':'No one is standing to complete the rescue.'}</p>`}
    <div class="results">${[['Mission time',clockText(s.time)],['Alarms raised',t.alarms],['Orders given',t.commands],['Guards down',t.neutralized],['Revives',t.revives],['Team accuracy',t.shots?Math.round(t.hits/t.shots*100)+'%':'—']].map(([k,n])=>`<div><span class="mono">${k}</span><b>${n}</b></div>`).join('')}</div>
    ${kitDebrief(s)}
    <div class="stack">${actions}</div></div>`
}
export function clockText(n){return Math.floor(n/60).toString().padStart(2,'0')+':'+Math.floor(n%60).toString().padStart(2,'0')}
