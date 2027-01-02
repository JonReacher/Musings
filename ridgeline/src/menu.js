import {territoryReport} from './inferno/debrief.js'
import {territoryBrief,territoryLegend,territoryForces,territoryStatus} from './inferno/strip.js'
import {missionChoice,rosterOptions} from './roster.js'
import {actions,aimedLabel,buttonLabel,buttonList,isCustom,padLayout,promptFor} from './bindings.js'
import {groupName} from './squad.js'
import {actionLabel,keyHint} from './control-hints.js'
import {hudMenu,bindHudMenu,revealHint} from './hud-menu.js'
import {changeHudPart} from './hud-settings.js'
import {suppressionChoices} from './suppression.js'
import {mesa,landscapeReady} from './mesa.js'
import {loadout} from './kits.js'
import {operationFields,bindOperationFields,operationBrief,operationOrders} from './operation-picker.js'
import {issuedSquad,squadPlan} from './operation-plan.js'
import {operationLegend} from './operation-ui.js'
import {$,$$,ico,btn,head,logo,key,iconBtn,esc,read,write,toast,timeField,fogField,openingVisibility} from './ui.js'
import {siestaName} from './siesta.js'
import {intelCount} from './intel.js'
import {LEVELS} from './sim.js'
import {BLEED_OUT,REVIVE_TIME} from './combat.js'
import {MIN_SQUAD_RANGE,MAX_SQUAD_RANGE,DEFAULT_SQUAD_RANGE} from './engagement.js'
import {at,mapBound,rng} from './world.js'
import {gridName} from './editor-state.js'
import {Chart} from './cartography.js'
import {desertRange,practiceMap,practiceName,depotMap,depotName} from './practice.js'
import {PRESETS} from './view.js'
import {ASSET_QUALITY,defaultAssets} from './asset-quality.js'
import {setupButton,kitDebrief} from './setup.js'
import {recoveryPanel} from './diagnostics.js'
import {defaultTuning} from './bodycam.js'
import {tuningPanel,bindTuning} from './bodycam-tuning.js'
export const laptopGraphics={quality:'native',backend:'cpu',adaptive:true,fps:true}
export const defaults={quality:'enhanced',backend:'gpu',adaptive:false,fps:true,
  assetQuality:defaultAssets,windSpeed:0,windDirection:'2',motion:true,fov:67,volume:72,weaponVolume:100,blastHearing:true,
  voice:true,radioVolume:85,radioBrief:false,radioCaptions:false,shake:1,combatEffects:1,
  autoFullscreen:true,aimExpo:0,aimDeadzone:0,bodycam:true,cameraMovement:defaultTuning,
  bindings:{},swapSticks:false,swapMapSticks:false,swapMenuSticks:false,hudMode:'full',hudParts:{},humanSuppression:'full',aiSuppression:'full',
  sens:1,pad:1,deadzone:17,invert:false,toggle:false,squadRange:DEFAULT_SQUAD_RANGE,cyclePairs:false,wheelSlow:true,rumble:'strong',mute:false,difficulty:'regular',callsign:''}
export function padStatus(app){
  if(app.padUnavailable)return 'Controller access unavailable'
  if(app.padConnected)return app.pad?'Xbox controls active':'Controller connected'
  return 'Xbox · Press a button'
}
const items=[['cross','Solo mission','solo'],['group','Online co-op','online'],
  ...(__CAMPAIGN_PREVIEW__?[['play','Campaign preview','campaign-preview']]:[]),
  ['shield','Squad &amp; armory','setup'],['editor','Mission editor','editor'],['settings','Settings','settings']]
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
  const demo=app.bodycamDemo
  const options=demo?[['play','Deploy · Cinder Lane','bodycam-start'],['map','Choose mission','solo'],['sliders','Settings','settings']]:items
  return `<div class="top-tools">
    ${demo?'':`<div class="hint pad-status">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
    ${btn('GPU diagnostics','gpu-open','gpu','slim gpu-launch','aria-label="GPU diagnostics" title="GPU diagnostics"')}`}
    ${iconBtn(sound,'mute',sound==='mute'?'Enable audio':'Mute audio')}${iconBtn(full?'shrink':'full','full',full?'Exit fullscreen':'Fullscreen')}</div>
  <div class="menu-block">
    <div class="title-wrap">
      <div class="overline">${logo}<span class="cap">${demo?'Bodycam demo':'Tactical co-op'}</span></div>
      <h1><span>Ghost</span> <span>Commander</span></h1>
    </div>
    <nav class="menu-list" aria-label="Main menu">
      ${options.map(([i,label,id],j)=>`<button class="menu-option ${j===(app.selected||0)?'active':''}" data-do="${id}">${ico(i,26)}<span>${label}</span></button>`).join('')}
    </nav>
    ${demo?`<div class="bodycam-tip">Nudge to aim. Sweep to turn.<div class="hint">${key('K','Menu')} Toggle bodycam in mission</div></div>`:''}
  </div>
  ${demo?'':app.graphicsTrial?graphicsPreview(app.settings):
    `<div class="flare-label">${ico('pin')}<div><b>Karska Pass</b><div class="mono">05:40 &nbsp; / &nbsp; First light</div></div></div>`}
  <footer class="menu-footer"><div class="row" id="inputs">${hints(app.pad,app.settings)}</div><div class="mono build-text">${demo?(app.settings.bodycam?'Bodycam':'Classic')+' handling':'Demo &nbsp; v0.11.0'}</div></footer>`
}
export function hints(pad,settings={}){
  return `<div class="hint">${pad?key(promptFor(settings,'navUp navDown navLeft navRight',true,'D-pad')):key(buttonLabel(settings,'navUp'))+key(buttonLabel(settings,'navDown'))} Navigate</div><div class="hint">${key(buttonLabel(settings,'confirm',pad))} Select</div><button class="hint" data-do="controls">${key(buttonLabel(settings,'guide',pad))} Controls</button>`
}
export const mapOptions=(library,choice)=>library.map((m,j)=>`<option value="${j}" ${j===choice?'selected':''}>${esc(m.name)}${j===0?' · Original':m.version===5?' · Scenarios':''}</option>`).join('')
export const levels=setting=>Object.entries(LEVELS).map(([id,n])=>`<option value="${id}" ${id===setting?'selected':''}>${n}</option>`).join('')
const legend=intel=>`<div class="legend row wrap"><span class="orange">◇ ${intel?'Intel A–C':'Prisoner'}</span><span class="sea">◯ Extraction</span><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>`
function intelGoals(map,s){
  const exit=map.collectIntel?'Reach extraction':'Extract north'
  const detail=map.collectIntel?'One leader must stay in the green zone for 1.5 seconds.':'Break through two checkpoints and reach the green zone.'
  return `<div class="row">${ico('target')}<div><strong>Copy the three files in any order</strong><p>Press ${keyHint(s,'interact','E','A')} at a case with a teammate, or send a pair there with a final Recon order. Cover them for 3 seconds.</p></div></div>
    <div class="row">${ico('flag')}<div><strong>${exit}</strong><p>${detail}</p></div></div>`
}
function briefTime({map,briefMap,night,original,practice,fogOverride}){
  map=briefMap??map
  const time=night?'22:30':map.range?'16:30':map.intel?'06:40':'05:40'
  const location=map.operation?esc(map.operation.name):map.battlefield?.territory?'Territorial Supremacy':
    map.range||map.intel&&!map.collectIntel?'Sonora, Mexico':map===original||practice?'Karska Pass':map.collectIntel?'Intelligence':'Rescue'
  const distance=openingVisibility(map,fogOverride)
  return `${ico(night?'moon':'sun',18)} ${time} &nbsp; / &nbsp; ${location}${distance?' · Fog '+distance+' m':''}`
}
function missionBrief(app){
  const map=app.map
  if(map===app.original)return 'A scout is held east of the chapel. Follow the trail right through the rocks or slip through the trees. Send one pair to hold the road while the other moves in.'
  const sector=k=>gridName(at(map,k),mapBound(map))
  const roe='Your squad starts on Hold fire and will defend itself.'
  if(map.collectIntel){
    const sites=map.intel.map(o=>o.code+' in '+gridName(o,mapBound(map)))
    return `Collect ${sites[0]}, ${sites[1]} and ${sites[2]}. Extract in ${sector('extract')}. ${roe}`
  }
  return `Alpha deploys in ${sector('alpha')}. Find the ${map.teamRescue?'scout':'prisoner'} in ${sector('prisoner')} and escort them to ${sector('extract')}. ${roe}`
}
function briefHint({night,map,settings:s}){
  if(map.battlefield?.territory)return `${keyHint(s,'wheel','Q','LB')} Orders &nbsp; ${keyHint(s,'map','Tab','View')} Map ${night?'&nbsp; '+keyHint(s,'vision','O','Hold ↓')+' Vision':''}`
  if(night)return `${keyHint(s,map.range?'rangeVision':'vision','O',map.range?'↓':'Hold ↓')} Night vision / thermal / normal`
  if(map.range)return ''
  return `${keyHint(s,'wheel','Q','LB')} Orders &nbsp; ${keyHint(s,'map','Tab','View')} Map <span>${key(aimedLabel(s,'identify',false),aimedLabel(s,'identify',true))} ID</span><span>${key(buttonLabel(s,'quick'),aimedLabel(s,'quick',true))} Move</span>`
}
export function briefing(app){
  const s=app.settings
  const source=app.map,map=app.briefMap??source,op=map.operation,zone=map.battlefield?.territory
  const depot=app.practice?.name===depotName,range=map.range
  const slot=app.rangeSlot??Math.max(0,app.squad.findIndex(v=>loadout(v).kit.role==='recon'))
  const party=app.studio&&app.playtest&&squadPlan(source)?btn('Co-op','online','group','slim'):''
  return `${head('Mission briefing',app.playtest?'Editor test':range?'Range practice':app.practice?'Command practice':'Solo operation',party+btn('Controls','controls','pad','slim'))}
    <div class="brief-layout enters${source.version===5?' op-layout':zone?' territorial':''}">
      <div class="brief-panel">
        <div id="brief-time" class="eyebrow row">${briefTime(app)}</div>
        <h2 class="hero">${esc(map.name)}</h2>
        ${operationFields(source,app.selection)}
        <p class="brief-desc${app.practice?' practice':''}">${op?operationBrief(map):zone?territoryBrief(zone):map.battlefield&&!map.forces?
          'Rangers are fighting for three crossings. Watch from the ridge or join their advance. Your squad starts on Hold fire.':range?
          'Paper bullseyes and steel plates stand every 100 yards out to 1,000. Watch the windsocks and listen for the delayed ring of a steel hit.':map.intel&&!map.collectIntel?
          'Break through either camp, then push into Siesta. Watch for patrols in the agave field and the east wash.':depot?
          'Set up an Engineer. Try Anti-vehicle on the truck or Anti-armor on the carrier to its right. Lower your sights, equip with '+keyHint(s,'kit','X','Hold X')+' and fire with '+keyHint(s,'kitUse','Click','RT')+'.':
          app.practice?
          'Four sentries face away. Hold '+keyHint(s,'aim','Right click','LT')+' to aim and press '+keyHint(s,'identify','Z','LS')+' on each sentry. Check the red IDs beside your soldiers. Fire once to take the shots together.':
          missionBrief(app)}</p>
        <div class="goals">${op?.story?`
          <div class="row">${ico('layers')}<div><strong>Captain’s notebook</strong><p>Open the field menu with ${keyHint(s,'pause','P','Menu')} to review orders and intelligence.</p></div></div>
          <div class="row">${ico('flag')}<div><strong>Recover and extract</strong><p>Press ${keyHint(s,'interact','E','A')} to search and stay close. Once the material is secure, proceed to extraction.</p></div></div>`:op?operationOrders(map):zone?`
          <div class="row">${ico('target')}<div><strong>Control zone · ${zone.radius} m radius</strong><p>Only combat-ready infantry on foot count. Lose the advantage and the timer resets.</p></div></div>
          ${territoryForces(zone,map.forces)}`:range?`
          <div class="row">${ico('target')}<div><strong>Choose a target</strong><p>Use ${keyHint(s,'rangePrev rangeNext','← →','D-pad ← →')} for distance and ${keyHint(s,'rangeFace','F','A')} for paper or steel. Mount a fitted bipod with ${keyHint(s,'rangeCrouch','C','LS')}.</p></div></div>
          <div class="row">${ico('flag')}<div><strong>Dial the scope</strong><p>Hold ${keyHint(s,'rangeAim','RMB','LT')}. Use ${keyHint(s,'rangeDialUp rangeDialDown','↑ ↓','↑ ↓')} for zero and ${keyHint(s,'rangeDialLeft rangeDialRight','← →','← →')} for windage. Adjust wind with ${keyHint(s,'windDown windUp windLeft windRight','[ ] and , .','LB + D-pad')} while off the sights.</p></div></div>`:map.intel?intelGoals(map,s):`
          <div class="row">${ico('target')}<div><strong>${map.teamRescue?'Free the scout together':'Free the prisoner'}</strong><p>${map.teamRescue?'Bring a teammate close. Press '+keyHint(s,'interact','E','A')+' and stay for 2 seconds.':'Get close and press '+keyHint(s,'interact','E','A')+' to free them.'}</p></div></div>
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
          ${app.playtest&&app.villageMode?`<label class="field">Graphics<select id="village-mode">
            ${[['smooth','Smooth'],['low','Low power'],['saved','My settings']].map(([id,label])=>
              `<option value="${id}" ${id===app.villageMode?'selected':''}>${label}</option>`).join('')}
          </select></label>`:''}
          ${range?`<label class="field">Weapon<select id="range-slot">${app.squad.map((v,i)=>`<option value="${i}" ${i===slot?'selected':''}>${i+1} · ${esc(loadout(v).primary.name)}</option>`).join('')}</select></label>`:
            `<label class="field">Difficulty<select id="difficulty">${levels(op?app.operationLevel??op.level:app.settings.difficulty)}</select></label>` }
          ${app.choice==='inferno'&&!app.playtest&&map.battlefield?`<label class="field">Intensity<select id="battle-intensity">${['restrained','frontline','inferno'].map(id=>
            `<option value="${id}" ${id===(app.intensity||'frontline')?'selected':''}>${id[0].toUpperCase()+id.slice(1)}</option>`).join('')}</select></label>`:''}
          ${op?`<div class="field">Time of day<span class="op-time">${ico(app.night?'moon':'sun',18)} ${app.night?'Night':'Day'}</span></div>`:timeField(app.night)}
          ${fogField(map,app.fogOverride)}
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
      app.fogOverride=null
      if(!next.index)app.night=app.map.environment.time==='night'
    }
    app.show('brief')
    $('#screen').scrollTop=scroll
  })
  $('#village-mode')?.addEventListener('change',e=>{
    app.setVillageMode(e.target.value)
    write('villageMode',app.villageMode)
  })
  $('#fog').onchange=e=>{
    app.fogOverride=e.target.value==='map'?null:+e.target.value
    const distance=openingVisibility(map,app.fogOverride)
    $('.fog-distance').textContent=distance?distance+' m':'Off'
    $('#brief-time').innerHTML=briefTime(app)
    if(app.map.range)preview()
  }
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
    landscapeReady.then(()=>mesa(c,900,900,700,-.4,.05,app.night,app.settings.assetQuality==='high',app.fogOverride))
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
function bindings(s,app){
  const stick=padLayout(s)
  const rows=[['Movement','Move / look','Mouse & keys',stick.move+' / '+stick.look]]
  let last='Movement'
  for(const action of actions){
    const {id,section}=action
    let keyboard=buttonList(s,id,false),pad=buttonList(s,id,true),label=actionLabel(app,action)
    if(id==='back')keyboard=keyboard==='—'?'Esc':'Esc / '+keyboard
    if(id==='power'||id==='swap'){
      label=id==='power'?'Change scope power':'Swap primary and sidearm'
      if(id==='power')keyboard=promptFor(s,'power powerHigh powerLow',false,'N / Scroll while aiming')||keyboard
      if(id==='power')pad=aimedLabel(s,id,true)
    }
    if(id==='identify'||id==='clear'){
      if(id==='identify')keyboard=aimedLabel(s,id,false)
      if(pad!=='—')pad=buttonLabel(s,'aim',true)+' + '+pad
    }
    if(id==='grenade'){
      if(keyboard!=='—')keyboard='Hold '+keyboard
    }
    if(id==='grenadeThrow'){
      label='Throw grenade'
      if(buttonLabel(s,'grenade',true)!=='—')pad='Release '+buttonLabel(s,'grenade',true)+(pad==='—'?'':' / '+pad)
      const ready=buttonLabel(s,'grenade')
      if(ready!=='—')keyboard='Release '+ready+(keyboard==='—'?'':' / '+keyboard)
    }
    if(id==='grenadeCancel')keyboard=keyboard==='—'?'Esc':keyboard+' / Esc'
    if(id==='armory')label='Open from Squad setup'
    if(id==='inspect')label='Inspect full screen'
    if(id==='quick')pad=aimedLabel(s,id,true)
    if(id==='sprint'&&!isCustom(s,id,true))pad='Press LS moving forward'
    if(id==='pair1'||id==='pair2'){
      if(s.cyclePairs)pad='Cycle '+pad
    }
    rows.push([section===last?'':section,label,keyboard,pad])
    last=section
  }
  return rows
}
function rangeText(key,value){
  if(key==='squadRange')return Math.round(value)+' m'
  if(key==='aimDeadzone'||key==='aimExpo')return value?value+(key==='aimExpo'?'%':'°'):'Off'
  if(key==='shake'||key==='combatEffects')return Math.round(value*100)+'%'
  return value+({volume:'%',weaponVolume:'%',radioVolume:'%',deadzone:'%',fov:'°',windSpeed:' mph'}[key]||'')
}
export function settings(app,tab='settings'){
  const controls=tab==='controls',hud=tab==='hud',edit=tab==='bindings'
  // The selected operation can use different goals from the Classic map.
  const mission=app.briefMap??app.sim?.map??app.map
  const zone=mission?.operation?null:mission?.battlefield?.territory
  const coop=app.sim?.coop,recipient=i=>groupName(app.sim,app.side,i)
  const guest=app.side===1&&app.sim
  const s=guest?{...app.settings,humanSuppression:guest.humanSuppression,aiSuppression:guest.aiSuppression,squadRange:guest.squadRange}:app.settings
  const choice=(id,label,values)=>`<label class="pref"><span>${label}</span><select data-opt="${id}">${Object.entries(values).map(([value,text])=>`<option value="${value}" ${s[id]===value?'selected':''}>${text}</option>`).join('')}</select></label>`
  const range=(key,label,min,max,step)=>`<label class="pref"><span>${label}</span><div class="row"><input type="range" data-opt="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}"><output>${rangeText(key,s[key])}</output></div></label>`
  const toggle=(key,label)=>`<label class="pref"><span>${label}</span><input data-opt="${key}" type="checkbox" ${s[key]?'checked':''}></label>`
  return `${head(controls?'Controls':hud?'Field HUD':edit?'Bindings':'Settings','Preferences')}
    <div class="page settings-page">
    <div class="bind-tabs row">${btn('Settings','settings','sliders',tab==='settings'?'selected':'')+btn('HUD','hud','eye',hud?'selected':'')+btn('Bindings','bindings','key',edit?'selected':'')+btn('Controls','controls','pad',controls?'selected':'')}
      <span class="hint pad-key">${key(padLayout(s).scroll)} Scroll</span></div>
    ${hud?hudMenu(app):edit?app.bindingEditor.page():controls?`<div class="keyGrid enters">
      <section class="pane stack"><h2>Leading the squad</h2>
      <div class="row wrap">${btn('Edit bindings','bindings','key','slim')+btn('Field HUD','hud','eye','slim')}</div>
      <p><b>Automatic fire.</b> The muzzle climbs during sustained fire. Short bursts give the weapon time to settle. Incoming rounds close to the face affect both aim and awareness. In Settings you can adjust suppression separately for commanders and AI.</p>
      <p><b>Field HUD.</b> ${revealHint(s)}. Use HUD to choose Full, Simple, Off or a custom mix.</p>
      <p><b>Vision.</b> Use ${keyHint(s,'vision','O','Hold ↓ without LT')} to cycle through green night vision, white-hot thermal and normal sight. Thermal shows heat from friends and enemies alike. Use binoculars to identify and tag a guard.</p>
      ${app.sim?.notebook||mission?.operation?.story?`<p><b>Captain’s notebook.</b> Review orders, reports and recovered intelligence in the field menu.</p>`:zone?`<p><b>Territorial Supremacy.</b> ${territoryBrief(zone)} Use ${keyHint(s,'map','Tab','View')} to check the boundary and send your squad into the zone.</p>`:mission?.intel?`<p><b>${mission.collectIntel?'Intel sites':'Siesta Village'}.</b> Use ${keyHint(s,'mapZoom','Z','RT')} on the map to zoom in on doorways.${coop?'':` With the default squad, ${keyHint(s,'soldier2','6','Double tap Y to cycle','switch')} switches to Sato with the Mk 13 Mod 7.`}</p>
      <p><b>Copy intel.</b> Approach with a teammate, press ${keyHint(s,'interact','E','A')} near the case and stay close for 3 seconds. A guard watching the case pauses the copy. Break sight or suppress the guard.</p>
      <p><b>Cover the search.</b> On the map, select <b>Recon point</b>. Place the last stop on a gold case and send ${coop?'both soldiers':'the pair'} with <b>Move route</b>. Both soldiers must reach the case.</p>`:''}
      <p><b>Squad setup.</b> Give any role to yourself and your ${coop?'two':'four'} squadmates. In co-op, both leaders see changes live. Each soldier keeps their kit, health and ammo when you switch.</p>
      <p><b>Armory.</b> Select a soldier and press ${keyHint(s,'armory','W','RT')} to fit their primary and sidearm. In the field, swap with ${key(buttonLabel(s,'swap'),buttonLabel(s,'swap',true,true))}. Aim and use ${key(promptFor(s,'power powerHigh powerLow',false,'N or Scroll'),aimedLabel(s,'power',true))} to switch power on a variable scope. In ADS, use ${keyHint(s,'dialUp dialDown','↑ ↓','↑ ↓')} to set zero and ${keyHint(s,'dialLeft dialRight','← →','← →')} for windage (0.1 mil per click). Lower the rifle for squad commands. Hold aim for three seconds to settle your sights. Pace follow-up shots to let the muzzle settle.</p>
      <p><b>Ammunition.</b> On a controller, lower your sights first. Use ${keyHint(s,'ammo','I','X + Y')} to cycle loads and reload. Tracers reveal your firing lane. Match rounds tighten groups. CQB rounds do more damage up close and less at distance.</p>
      <p><b>Cover.</b> Press ${keyHint(s,'prone','G','X + B')} to go prone or rise. Crawl to break sight behind low cover. While aiming, hold ${key(buttonLabel(s,'sprint')+' + '+buttonLabel(s,'left')+' or '+buttonLabel(s,'right'),buttonLabel(s,'crouch',true)+' + '+padLayout(s).move+' ← →')} to peek. Aim while stationary at a flat ledge to mount a fitted bipod. Move, lean or lower the rifle to release it. Vault barriers and sandbags with ${keyHint(s,'vault','Space','A')} when the landing is clear.</p>
      <p><b>Bleeding.</b> Find cover, stop moving and hold ${keyHint(s,'bandage','K','X + A')} with sights down. Bandaging stops blood loss. A rifleman can treat stabilized wounds. At critical blood loss you drop your primary. After treatment, interact with it to recover it.</p>
      <p><b>Hand grenades.</b> ${key('Hold '+buttonLabel(s,'grenade'),buttonLabel(s,'grenade',true,true))} to preview the arc. Use ${keyHint(s,'grenadePrev grenadeNext','Scroll or N','← →')} to select frag, smoke, incendiary or phosphorus. ${key('Release '+buttonLabel(s,'grenade'),'Release '+buttonLabel(s,'grenade',true))} to throw or use ${keyHint(s,'grenadeCancel','RMB','X')} to cancel. Check the landing area for friendlies first.</p>
      <p><b>Squad jeeps.</b> Check the map near insertion. Press ${keyHint(s,'interact','E','A')} beside a jeep to drive. Nearby soldiers on Follow board with you. From the driver’s seat, use ${key(buttonLabel(s,'forward'),buttonLabel(s,'accelerate',true))} to accelerate and ${key(buttonLabel(s,'backward'),buttonLabel(s,'reverse',true))} to reverse. Steer with ${key(buttonLabel(s,'left')+' / '+buttonLabel(s,'right'),padLayout(s).move)} and look with ${key('Mouse',padLayout(s).look)}. Release to brake and interact again to dismount together.</p>
      <p><b>Role equipment.</b> On a controller, lower your sights first. Use ${keyHint(s,'kit','X','Hold X')} to ready it. Check the target and use ${keyHint(s,'kitUse','Click','RT')} to activate. Riflemen treat wounds and Support shares ammunition across both squads. After combat, teammates revive casualties and treat wounds automatically.</p>
      <p class="pad-key"><b>Choose ${coop?'a soldier':'a pair'}.</b> ${s.cyclePairs?'Cycle with '+buttonLabel(s,'pair1',true)+' or '+buttonLabel(s,'pair2',true)+'.':'Use '+buttonLabel(s,'pair1',true)+' for '+recipient(1)+' and '+buttonLabel(s,'pair2',true)+' for '+recipient(2)+'. Press the same button again for '+recipient(0).toLowerCase()+'.'} ${buttonLabel(s,'hold',true,true)} orders the selection to hold or regroup.</p>
      <p><b>Move here.</b> Aim at a destination and press ${key(buttonLabel(s,'quick'),aimedLabel(s,'quick',true))}. If the selected soldiers have waypoints, the same command starts their route.</p>
      <p><b>Cover direction.</b> Double-tap the Move button while facing a sector. On Xbox keep aim held and click the stick twice. Double-tap again for <b>Head on a swivel</b>. Both orders keep the current route and fire rule.</p>
      <p><b>Command wheel.</b> Tap ${keyHint(s,'wheel','Q','LB')}, point with ${key('Mouse',padLayout(s).move)} and press ${keyHint(s,'wheelConfirm','Click','A')}. ${s.toggle?'':'Or hold the wheel button and release on an order.'}</p>
      <p><b>Hold position or regroup.</b> Tap ${keyHint(s,'hold','H','↓')} with sights lowered to stop the selection. Tap again to bring them back.</p>
      <p><b>Fire rules.</b> Tap ${keyHint(s,'roe','T','↑')} with sights lowered to switch. <b>Hold fire</b> lets soldiers defend against incoming fire. <b>Weapons free</b> engages visible enemies within squad skill range. Both movement orders keep the current rule.</p>
      <p><b>Sync shots.</b> Aim and press ${keyHint(s,'identify','Z','LS')} to assign a numbered ID. Press again to remove it. Under either fire rule, assigned soldiers with a clear shot fire when you shoot. In co-op a plain diamond marks your partner’s contact. Only your own numbers assign shots.</p>
      <p><b>Plan a route.</b> Open the map with ${keyHint(s,'map','Tab','View')}. Choose who to send and add up to six stops with ${keyHint(s,'mapRoute','X','X')}. Select <b>Recon point</b> to scan for six seconds or keep watch at the final stop. Close the map and issue <b>Move route</b> with ${key(buttonLabel(s,'quick'),aimedLabel(s,'quick',true))}.</p>
      <p><b>Formation.</b> Crouch to tighten the wedge. Soldiers face their path and keep their heading at rest. The wedge shifts after about three seconds. Moving forward shortens the wait.</p>
      <p>Switch to a standing squadmate with ${keyHint(s,'switch','Z without aim','Double tap Y')}. Your previous soldier takes their place and follows their orders.</p>
      <p>Soldiers have 60 HP. Friendly fire counts. Head hits do triple damage. Chest hits can put either side down in one shot. You have up to ${BLEED_OUT} seconds to revive a downed soldier. Active bleeding can shorten this time. Hold ${keyHint(s,'interact','E','A')} nearby for ${REVIVE_TIME} seconds to revive. Another bullet kills a downed soldier immediately. On death you take over a surviving squadmate.</p>
      <p>Order <b>Hold fire</b> and approach from behind. When Silent takedown appears, press ${keyHint(s,'knife','V','RS')} to use the knife. Use ${keyHint(s,'binos','B','Hold ↑')} for binoculars and ${keyHint(s,'binTag','Click','RT')} to tag a guard. ${zone?'Cover the approaches as your squad moves in.':mission?.intel?'Mark sentries before sending soldiers to a case.':'If the scout is threatened, suppress or stop the attacker and move to cover.'}</p>
      <p>Adjust stick sensitivity and the dead zone in Settings.</p>
      <p class="keyboard-key">Click the game to capture the pointer. If blocked, drag to look and tap to fire, or use ${key(promptFor(s,'lookLeft lookRight lookUp lookDown',false,'the arrow keys'))} and ${key(promptFor(s,'fire',false,'Enter'))}. Press ${key(buttonLabel(s,'lock'))} to retry capture.</p>
      </section>
      <div class="bindings"><div class="bind-head"><span>Action</span><span>Mouse & keys</span><span>Xbox</span></div>
        ${bindings(s,app).map(([title,thing,k,p])=>`${title?`<h3>${title}</h3>`:''}<div class="binding"><span>${thing}</span><b>${k}</b><b>${p}</b></div>`).join('')}</div>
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
        ${toggle('autoFullscreen','Start in fullscreen')}
        <p class="muted small">Fullscreen starts on your first click or key press. In supported browsers, tap Esc to pause and hold Esc to exit fullscreen.</p>
        <div class="eyebrow gap">Combat feedback</div>
        ${range('combatEffects','Visual intensity',0,1,.05)+range('shake','Camera shake',0,1,.05)}
        <p class="muted small">Visual intensity adjusts flashes, dust and directional suppression haze. Turning off head bob also disables shake. Neither setting changes aim.</p>
        <div class="eyebrow gap">Suppression</div>
        ${choice('humanSuppression','Human players',suppressionChoices)+choice('aiSuppression','AI soldiers',suppressionChoices)}
        <p class="muted small">Near misses within 2 ft of the face have full effect. Out to 6 ft they have half effect. Repeated passes increase player sway and reduce AI accuracy. The host sets both levels in co-op.</p>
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
        ${range('aimExpo','Aim expo',0,100,5)+range('aimDeadzone','Aim deadzone',0,8,.5)}
        <p class="muted small">Expo slows fine mouse and stick movements. Inside the aim deadzone the weapon and reticle move while your view stays still. The camera follows at the edge.</p>
        <div class="row">${btn('Camera Movement','camera-movement','sliders','slim','aria-haspopup="dialog" aria-controls="camera-movement"')}</div>
        ${choice('rumble','Controller vibration',{off:'Off',light:'Light',strong:'Strong'})}
        <p class="muted small">Feel recoil, reloads, weapon swaps, scope changes, hits, blasts and orders on supported controllers. Vibration works with audio muted.</p>
        <div class="eyebrow gap">Squad orders</div>
        ${range('squadRange','Squad skill range',MIN_SQUAD_RANGE,MAX_SQUAD_RANGE,1)}
        <p class="muted small">Weapons free engages visible enemies up to this distance. The host sets the range for both squads.</p>
        ${toggle('cyclePairs',(coop?'Cycle soldiers with ':'Cycle pairs with ')+promptFor(s,'pair1 pair2',true,'D-pad left / right'))+toggle('toggle','Always confirm wheel orders')+toggle('wheelSlow','Slow time on the solo wheel')}
        <div class="line"></div>
        <div class="row">${ico('pad')}<span id="pad-state" role="status">${padStatus(app)}</span></div>
        <p class="muted small">Switch between keyboard and controller at any time. If you move or turn with the sticks at rest, raise the dead zone.</p>
        <div class="row wrap">${btn(document.fullscreenElement?'Exit fullscreen':'Fullscreen','full','full','slim')+btn('Reset settings','resetSettings','rotate','slim')}</div>
        ${!app.sim&&!app.net&&!app.playtest?`<div class="eyebrow gap">Graphics test</div>
        <div class="row wrap">${btn('GPU diagnostics','gpu-open','gpu')+btn('Run 60 s benchmark','bench-run','play')+btn('Camera views','bench-overlook','eye')}</div>
        <p class="muted small">Press ${key(buttonLabel(s,'stats'))} in a mission to inspect frame timing and resolution.</p>`:''}
      </section></div>${tuningPanel(app)}`}
    </div>`
}
export function bindPreferences(app){
  if(app.screen==='settings')bindTuning(app)
  if(app.screen==='hud')return bindHudMenu(app)
  if(app.screen==='bindings')app.bindingEditor.mount()
  if(app.side===1&&app.sim)for(const el of $$('[data-opt=humanSuppression],[data-opt=aiSuppression],[data-opt=squadRange]'))el.disabled=true
  for(const elem of $$('[data-opt]'))elem.oninput=()=>{
    const k=elem.dataset.opt
    let value=elem.type==='checkbox'?elem.checked:elem.type==='range'?+elem.value:elem.value
    if(elem.type==='range')elem.parentElement.querySelector('output').textContent=rangeText(k,value)
    if(k==='quality'&&value==='enhanced'&&app.settings.backend==='cpu'){
      app.settings.backend=$('[data-opt=backend]').value='gpu'
      app.persist('backend')
      toast('Enhanced uses WebGL 2 on your next deployment.')
    }
    app.settings[k]=value
    if(app.settings.hudMode==='custom'&&(k==='radioCaptions'||k==='fps'))
      changeHudPart(app.settings,k==='fps'?'fps':'captions',value?'full':'off')
    app.persist(k)
    if(k==='rumble'){
      app.input.stopRumble()
      if(value!=='off')app.input.rumble('carbine')
    }
  }
}
function runSummary(sim){
  if(sim.notebook)return '<div class="op-run"><strong>'+esc(sim.operation.name)+'</strong> · Seed '+sim.operation.seed+'</div>'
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
    <div class="stack">${btn('Resume','resume','play','primary big')}
    ${app.bodycamDemo&&!app.sim.coop?btn(app.settings.bodycam?'Switch to classic':'Switch to bodycam','toggle-bodycam','eye'):''}
    ${notebookButton(app.sim)+btn('Controls','controls','pad')+btn('Settings','settings','settings')}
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
    ${notebookButton(s)+replayOptions(app)}
    ${app.playtest?app.bench.playtestButton():''}
    ${btn(app.playtest?'Return to editor':'Main menu','leave',app.playtest?'editor':'home')}`
  if(s.territory&&!op)return territoryReport(s,clockText,kitDebrief(s),actions)
  const outcome={won:'Operation complete',time:'Time expired',position:'Position lost',team:'Squad down'}
  return `<div class="small-menu debrief enters${op?' op-report':''}"><div class="eyebrow">After action &nbsp; / &nbsp; ${esc(app.map.name)}</div>
    <h1 class="hero">${op?outcome[op.reason]:won?'Extracted':s.prisoner?.dead?'Prisoner lost':'Squad down'}</h1>
    ${op?runSummary(s):`<p>${s.intel?(won?'Ledger, manifest and radio codes secured.':intelCount(s)+' of '+s.intel.length+' files copied. The squad did not reach extraction.'):won?t.alarms===0?'The prisoner is safe. No alarms were raised.':'The prisoner is safe at extraction.':s.prisoner.dead?'A guard killed the scout. Break their line of sight or stop them before the countdown ends.':'No one is standing to complete the rescue.'}</p>`}
    <div class="results">${[['Mission time',clockText(s.time)],['Alarms raised',t.alarms],['Orders given',t.commands],['Guards down',t.neutralized],['Revives',t.revives],['Team accuracy',t.shots?Math.round(t.hits/t.shots*100)+'%':'—']].map(([k,n])=>`<div><span class="mono">${k}</span><b>${n}</b></div>`).join('')}</div>
    ${kitDebrief(s)}
    <div class="stack">${actions}</div></div>`
}
export function clockText(n){return Math.floor(n/60).toString().padStart(2,'0')+':'+Math.floor(n%60).toString().padStart(2,'0')}

const notebookButton=sim=>sim.notebook?btn('Captain’s notebook','notebook','layers'):''
export function notebookPage(app){
  const {sim,entryIndex:i}=app,entries=sim.notebook,e=entries[i]
  return `<div class="field-book">
    <header><div class="eyebrow">${esc(sim.map.name)} &nbsp; / &nbsp; ${esc(sim.operation.name)}</div>
      <h1 class="hero">Captain’s notebook</h1></header>
    <article aria-live="polite">
      <div class="mono row between"><strong>${e.kind}</strong><time>+${clockText(e.time)}</time></div>
      <h2>${esc(e.title)}</h2><div class="cap muted">${esc(e.source)}</div>
      <p>${esc(e.text)}</p>${e.orders?`<p>${esc(e.orders)}</p>`:''}
    </article>
    <div class="row wrap between">
      ${btn('Older','note-prev','','',i?'':'disabled')}
      <span class="mono">ENTRY ${i+1} / ${entries.length}</span>
      ${btn('Newer','note-next','','',i+1<entries.length?'':'disabled')}
    </div>
    <div class="row between">${btn('Back','back','back','slim')}
      ${sim.coop&&sim.status==='live'?'<span class="sea">Online · Mission continues</span>':''}</div>
  </div>`
}
