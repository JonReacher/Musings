import {$,$$,btn,esc,ico,timeField,toast} from '../../ridgeline/src/ui.js'
import {configureMission,editableMap,environmentDefaults,gridName,mapStatus} from '../../ridgeline/src/editor-state.js'
import {fireFields,cleanFirefight} from '../../ridgeline/src/firefight.js'
import {fogPresets} from '../../ridgeline/src/fog.js'
import {actors,fieldTypes,MAX_GUARDS,singles} from '../../ridgeline/src/world.js'
import {EXFIL} from '../../ridgeline/src/sim.js'
import {initializePack,packPreview,packSettings,packSummary,refreshPackChart} from './pack-controls.js'
import {startTerritory} from './territory-draft.js'
import {battleMap} from './battle-draft.js'
import {SEARCH_SECONDS} from '../../ridgeline/src/intel.js'

const field=k=>$('#ed-mission-'+k)
const control=k=>$('[data-do="ed-mission-'+k+'"]')
const direction=['North','East','South','West']

export function missionButton(){
  return `<button class="ed-terrain ed-mission" data-do="ed-mission" title="Set objectives, fire orders, lighting, fog and distant scenery">
    ${ico('flag',24)}<b>Mission</b><span></span>${ico('sliders',17)}</button>`
}
export function missionSummary(map){
  packSummary(map)
  const summary=$('.ed-mission span')
  if(summary)summary.textContent=(map.battlefield?.territory?'Territory':map.collectIntel?'Intel':map.teamRescue?'Team':'Solo')+
    ' · '+(map.environment?.time==='night'?'Night':'Day')+(map.environment?.visibility?' · Fog':'')
}

export function markerList(map,bound,preview=false){
  const marker=(k,site)=>{
    const i=site?.index??map.items.findIndex(o=>o.k===k)
    const inactive=k==='prisoner'&&map.collectIntel
    const glyph=site?ico('flag',17):$('[data-kind="'+k+'"] svg').outerHTML
    const name=site?site.name+' · '+site.file:fieldTypes[k][0]+(inactive?' · rescue only':'')
    return `<button class="${inactive?'ed-inactive':site?'ed-case':''}" data-do="${preview?'ed-mission-frame':'ed-jump'}" data-index="${i}"
      data-marker="${k}" title="${preview?'Frame':'Select'} ${esc(name)}">
      ${glyph}<span>${esc(name)}</span><span class="mono">${gridName(site??map.items[i],bound)}</span>${ico('target',16)}</button>`
  }
  const rows=map.battlefield?.territory?[marker('alpha'),marker('bravo')]:map.collectIntel?
    [marker('alpha'),marker('bravo'),...map.intel.map(site=>marker('desk',site)),marker('extract'),marker('prisoner')]:
    singles.map(k=>marker(k))
  return `<div class="ed-jump">
    <div class="cap">${preview?'Frame a marker':map.version===5?'Classic markers':'Mission markers'}</div>${rows.join('')}
  </div>`
}

export function objectiveInfo(editor,object,panel){
  if(editor.map.battlefield?.territory&&(['desk','prisoner','extract'].includes(editor.kind)||
      !editor.map.forces&&actors.includes(editor.kind))){
    panel.querySelector('p').textContent='Inactive in Territorial Supremacy. Set the control zone in Battlefield.'
    return
  }
  if(!editor.map.collectIntel||!['desk','prisoner'].includes(editor.kind))return
  const text=panel.querySelector('p')
  text.className='ed-objective-note'
  if(editor.kind==='prisoner'){
    text.textContent='Rescue only. This marker stays in the file and is inactive during intel missions.'
    return
  }
  const site=editor.map.intel.find(q=>q.index===editor.sel?.index)
  if(site)panel.querySelector('h2').lastChild.textContent=site.name+' · '+site.file
  text.textContent=site?'Leave 1.5 m clear in front. Rotate the case to move its search point.':
    object||editor.map.intel.length===3?'Decorative case. Only the first three cases are objectives.':
    'Place an intel case on open ground. Leave room for two soldiers in front.'
}

// The same jump list works during preview and in the normal inspector.
// Use item indices, not proximity. An endpoint may share a grid square
// (or even its exact position) with another enemy.
export function enemyList(map,bound,preview=false){
  if(map.battlefield?.territory&&!map.forces)return ''
  const rows=[]
  let guards=0,patrols=0
  for(const [i,o] of map.items.entries()){
    if(!actors.includes(o.k))continue
    const label=o.to?'Patrol '+(++patrols):'Guard '+(++guards)
    const button=(text,end=false)=>`<button data-do="${preview?'ed-mission-frame':'ed-enemy'}" data-index="${i}" data-end="${end}"
      title="${preview?'Frame':'Select'} ${text}" aria-label="${text} at ${gridName(end?o.to:o,bound)}">
      ${ico(end?'route':'target',16)}${text}<span class="mono">${gridName(end?o.to:o,bound)}</span></button>`
    rows.push(o.to?button(label+' · Start')+button(label+' · End',true):button(label+' · '+direction[o.r]))
  }
  if(!rows.length)return ''
  return `<details class="ed-enemies"><summary>Guards &amp; patrols · ${rows.length} / ${MAX_GUARDS}</summary>
    <div class="ed-jump">${rows.join('')}</div></details>`
}

// A rename or a trail edit can reuse the route result with a newer copy of
// the same objects. Capture its index before that happens so Locate still
// selects the right case or patrol even when two markers overlap exactly.
export function routeWithMarker(map,status){
  if(!status.point||status.marker||status.operation)return status
  const end=!status.point.k
  const index=map.items.findIndex(o=>(end?o.to:o)===status.point)
  return index<0?status:{...status,marker:{index,end}}
}

function settings(staged){
  return `<div class="ed-mission-settings">
    <h2 class="row">${ico('flag')}Mission</h2>
    <label class="field">Objective<select id="ed-mission-release">
      <option value="solo">Rescue · Solo release</option><option value="team">Rescue · Team release</option>
      <option value="intel">Collect intel</option>
      <option value="territory"${staged?' disabled':''}>Territorial Supremacy</option>
    </select></label>
    ${staged?'<small>Add AI &amp; Forces to use a classic control objective alongside staged operations.</small>':''}
    <label class="field" title="This setting is for older releases. Both squads now start on Hold fire.">Legacy fire orders<select id="ed-mission-roe">
      <option value="free">Weapons free</option><option value="return">Return fire</option>
    </select></label>
    <div class="row between ed-light-heading"><h3>Environment</h3>
      ${btn('Reset','ed-mission-reset','undo','slim','title="Reset the environment only"')}</div>
    ${timeField(false,'ed-mission-time')}
    <label class="row ed-lamps"><input id="ed-mission-fixtures" type="checkbox">Automatic night lights</label>
    <label class="field"><span class="row between">Exposure<output id="ed-mission-percent" for="ed-mission-exposure"></output></span>
      <input id="ed-mission-exposure" type="range" min="60" max="140" step="1"></label>
    <div class="ed-fog" role="group" aria-labelledby="ed-fog-heading">
      <div class="row between">
        <span class="field" id="ed-fog-heading">Fog</span>
        <label class="ed-seed">Visibility (m)<input id="ed-mission-visibility" type="number" min="0" max="500" step="1" required aria-describedby="ed-fog-note"></label>
      </div>
      <div class="ed-fog-presets">
        ${fogPresets.map(({label,visibility})=>`<button data-do="ed-mission-fog" data-visibility="${visibility}"
          title="${visibility?visibility+' m visibility':'Normal haze'}">${esc(label)}</button>`).join('')}
      </div>
      <small class="muted" id="ed-fog-note">0 for haze, 25–500 m for fog. Fog limits AI sight. Thermal sees farther.</small>
    </div>
    <div class="ed-horizon">
      <label class="field">Sky<select id="ed-mission-sky" aria-label="Sky panorama">
        <option value="alpine">Alpine</option><option value="desert">Desert</option>
      </select></label>
      <label class="field">Horizon<select id="ed-mission-backdrop" aria-label="Scenery outside the map">
        <option value="pines">Pines</option><option value="open">Open</option>
      </select></label>
    </div>
    ${btn('Preview in 3D','ed-mission-view','cube','slim wide')}
    <small class="muted" id="ed-mission-camera">Zoom in or frame a marker to see through thick fog.</small>
    <details class="ed-enemies"><summary>Firefight tuning</summary>
      <small>Enemy precision sets the share of carefully aimed shots in the open. Cover and movement reduce it. Reassess silence sets the delay after the last shot. Area fire limits a covering burst at a reported position. Wound thresholds use incoming damage before trauma limits. Bandaging stops loss at the current blood level. Blank fields use the defaults shown.</small>
      ${Object.entries(fireFields).map(([k,[label,value,min,max]])=>
        `<label class="field">${label}<input id="ed-mission-${k}" type="number" min="${min}" max="${max}" step="any" placeholder="${value}"></label>`).join('')}
    </details>
  </div>`
}

function briefing(map,bound,status){
  const zone=map.battlefield?.territory
  if(zone)return `<h3 class="row ${status.ok?'sea':'red'}">${ico('flag',19)} Territorial Supremacy</h3>
    <p>${esc(status.message)}</p>
    <div class="ed-orders"><div class="cap">Victory conditions</div>
      <p>Maintain ${zone.ratio} to 1 inside the ${zone.radius} m circle for ${zone.hold} s. At least ${zone.minimum} infantry must occupy it.</p>
      <p>${zone.timeLimit?'Limit of '+zone.timeLimit+' s · '+(zone.resolution==='draw'?'draw':'majority in the zone'):'No round time limit'}</p>
      ${map.forces?'<p>All active infantry count. Edit deployments in AI &amp; Forces.</p>':`<p>Opening forces · ${zone.sides.map(s=>s.start).join(' / ')}<br>Extra reserves · ${zone.sides.map(s=>s.reserve).join(' / ')}</p>`}
    </div>
    ${markerList(map,bound,true)}
    ${map.forces?'<p>Select rescue or intel here to change the classic goal. Staged operations keep their own objectives.</p>'+enemyList(map,bound,true):
      '<p>Classic guards, cases, rescue and extraction stay in the file and are inactive. Use Battlefield for the zone, forces, support routes and pacing.</p>'}
    ${btn('Apply & edit battlefield','ed-mission-battle','pin','slim wide')}`
  const intel=map.collectIntel
  const task=intel?'The first three Intel cases become A, B and C. Leave 1.5 m clear in front. Press E with an ally to search each for '+SEARCH_SECONDS+' s.':
    map.teamRescue?'Press E with an ally. Both must keep the prisoner in sight and within 3.35 m for 2 s.':
    'A leader can free the prisoner alone. Get within 3.35 m, keep the prisoner in sight and press E.'
  return `<h3 class="row ${status.ok?'sea':'red'}">${ico(status.ok?'check':'alert',19)}${status.ok?'Routes clear':'Route blocked'}</h3>
    <p>${esc(status.message)}</p>
    ${map.version===5?'<p class="muted">These objectives and markers belong to Classic. Edit other missions in Operations.</p>':''}
    ${status.point&&!status.operation?btn('Locate · '+gridName(status.point,bound),'ed-mission-locate','pin','slim wide'):''}
    ${markerList(map,bound,true)}
    ${enemyList(map,bound,true)}
    <p class="muted">${intel?'Apply to place or move cases.':'Apply, then drag a marker to move it.'}</p>
    <div class="ed-orders">
      <div class="cap">${intel?'Intel':'Rescue'} briefing</div>
      <p class="ed-briefing-start">Alpha starts solo. Bravo joins in co-op. Players can change the time of day.</p>
      <p id="ed-mission-task">${task}</p>
      <p>Keep ${intel?'a living leader':'the freed prisoner and a living leader'} within ${EXFIL} m of extraction for 1.5 s.</p>
    </div>`
}

// Keep the mission and its history untouched until Apply. The perspective
// renderer reads only the validated working copy. Map and marker navigation
// still use the original document, whose positions cannot change here.
export class MissionPanel{
  constructor(editor,pack=false){
    this.pack=pack
    const map=this.original=editor.map
    this.editor=editor
    editor.choose('select',editor.sel)
    editor.cursor=null
    this.locked=$$('#screen .bar button:enabled,[data-do=ed-undo]:enabled,[data-do=ed-redo]:enabled')
    for(const b of this.locked)b.disabled=true
    $('.ed-palette').insertAdjacentHTML('beforeend',pack?packSettings():settings(map.version===5&&!map.forces&&!map.operations.every(op=>op.story)))
    $('.ed-inspector').insertAdjacentHTML('beforeend',`
      <div class="ed-mission-review">
        <div class="ed-mission-summary"></div>
        <div class="ed-mission-actions">
          <small id="ed-mission-status" role="status"></small>
          <div class="ed-io">${btn('Cancel','ed-mission-cancel','','slim')+btn('Apply','ed-mission-apply','check','primary slim')}</div>
        </div>
      </div>`)
    $('.ed-body').classList.add('ed-configuring')
    const panel=$('.ed-mission-settings')
    panel.parentNode.scrollTop=$('.ed-inspector').scrollTop=0
    if(pack)initializePack(this)
    else{
      field('release').value=map.battlefield?.territory?'territory':map.collectIntel?'intel':map.teamRescue?'team':'solo'
      field('roe').value=map.initialRoe??'free'
      this.setEnvironment(map.environment??environmentDefaults)
      for(const k of Object.keys(fireFields))field(k).value=map.firefight?.[k]??''
    }
    panel.oninput=()=>this.read()
    panel.onkeydown=e=>{
      if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();editor.canvas.focus({preventScroll:true})}
    }
    editor.missionPanel=this
    editor.hadPad=null
    // Lighting and fire orders never change reachability. Compute at most
    // one additional route check for the alternate objective on this map.
    this.routes=new Map([[map.battlefield?.territory?'territory':!!map.collectIntel,editor.status]])
    this.read()
    editor.inspect()
    editor.canvas.focus({preventScroll:true})
  }
  setEnvironment(environment){
    for(const k of ['time','visibility','exposure','sky','backdrop'])field(k).value=environment[k]
    field('fixtures').checked=environment.fixtures
  }
  read(){
    if(this.pack){
      const status=field('status'),apply=control('apply')
      try{
        packPreview(this,markerList)
        const upgrade=this.original.version<4
        status.className=upgrade?'orange':'muted'
        status.textContent=upgrade?'Apply upgrades to version 4. Use the matching Commander. Undo restores the draft.':
          'Version '+this.original.version+' · Apply in one undo step.'
        apply.disabled=false
      }catch(e){
        apply.disabled=true
        status.className='red'
        status.textContent='Preview paused. '+e.message
      }
      return
    }
    const ed=this.editor,visibility=field('visibility').valueAsNumber
    const mode=field('release').value,initialRoe=field('roe').value,collectIntel=mode==='intel'
    const environment={time:field('time').value,fixtures:field('fixtures').checked,visibility,
      exposure:field('exposure').valueAsNumber,sky:field('sky').value,backdrop:field('backdrop').value}
    field('percent').textContent=environment.exposure+'%'
    const status=field('status'),apply=control('apply')
    const valid=field('visibility').checkValidity()&&(visibility===0||visibility>=25)
    field('visibility').setAttribute('aria-invalid',String(!valid))
    for(const b of $$('[data-do=ed-mission-fog]'))
      b.setAttribute('aria-pressed',String(visibility===Number(b.dataset.visibility)))
    try{
      if(!valid)throw Error('Use 0 for standard haze or a whole distance from 25 to 500 m.')
      const overrides={}
      for(const k of Object.keys(fireFields)){
        const input=field(k)
        if(input.value||input.validity.badInput)overrides[k]=input.valueAsNumber
      }
      const firefight=cleanFirefight(overrides)
      // Reuse a validated preview while scrubbing exposure or fog. Rebuild
      // from the original for a rule change or a return to legacy settings.
      const custom=Object.keys(environmentDefaults).some(k=>environment[k]!==environmentDefaults[k])
      const key=[mode,initialRoe,custom].join('/')
      let next=key===this.key?this.preview:editableMap(this.original)
      if(mode==='territory'){
        if(!next.battlefield?.territory)next=battleMap(next,startTerritory(next,next.battlefield))
        configureMission(next,{initialRoe,environment})
      }else{
        if(next.battlefield?.territory)delete next.battlefield.territory
        configureMission(next,{teamRescue:collectIntel?undefined:mode==='team',initialRoe,collectIntel,environment})
        if(key!==this.key&&collectIntel!==!!this.original.collectIntel)next=editableMap(next)
      }
      if(Object.keys(firefight).length)next.firefight=firefight
      else delete next.firefight
      if(mode!==this.mode){
        const objective=mode==='territory'?mode:collectIntel
        if(!this.routes.has(objective))this.routes.set(objective,routeWithMarker(next,mapStatus(next)))
        this.route=this.routes.get(objective)
        $('.ed-mission-summary').innerHTML=briefing(next,ed.chart.bound,this.route)
        ed.breakpoint=this.route.point
        ed.chart.map=next
        this.mode=mode
        this.updateView()
        ed.draw()
      }
      this.preview=next
      this.key=key
      apply.disabled=false
      const upgrade=next.version!==this.original.version
      status.className=upgrade?'orange':'muted'
      status.textContent=upgrade?'Apply upgrades to version '+next.version+'. Use the matching Commander. Undo restores the draft.':
        next.version>=3?'Version '+next.version+' · Use the matching Commander.':'Version '+next.version+' · Apply in one undo step.'
      ed.view?.update()
    }catch(e){
      apply.disabled=true
      status.className='red'
      status.textContent='Preview paused. '+e.message
    }
  }
  updateView(){
    control('view').hidden=!!this.editor.view
    field('camera').hidden=!this.editor.view
    for(const b of $$('[data-do=ed-mission-frame]')){
      const sel=this.editor.sel
      b.setAttribute('aria-pressed',String(sel?.index===Number(b.dataset.index)&&!!sel.end===(b.dataset.end==='true')))
    }
  }
  frame(sel){
    const ed=this.editor
    if(sel)ed.selectMarker(sel)
    else ed.focusSelection()
  }
  action(id,b){
    const ed=this.editor
    switch(id){
      case 'ed-mission-fog':field('visibility').value=b.dataset.visibility;this.read();break
      case 'ed-mission-reset':this.setEnvironment(environmentDefaults);this.read();break
      case 'ed-mission-view':ed.switchView(true);break
      case 'ed-mission-locate':this.frame(this.route.marker);break
      case 'ed-mission-frame':this.frame({index:Number(b.dataset.index),end:b.dataset.end==='true'});break
      case 'ed-mission-cancel':this.close();break
      case 'ed-mission-battle':case 'ed-mission-apply':
        if(control('apply').disabled||!this.preview||ed.map!==this.original||ed.drag)return
        this.close()
        if(ed.change(()=>this.preview,true)){
          if(this.pack)ed.lastPopulation=ed.lastFeature=null
          toast((this.pack?'Pack':'Mission')+' settings applied. Undo restores the previous settings.')
        }
        if(id==='ed-mission-battle')ed.action('ed-battlefield')
        break
    }
  }
  close(){
    const ed=this.editor
    ed.missionPanel=null
    const refresh=this.pack&&ed.chart.map.theater?.roads!==ed.map.theater?.roads
    ed.chart.map=ed.map
    if(refresh)refreshPackChart(ed)
    ed.breakpoint=ed.status.point
    for(const b of this.locked)b.disabled=false
    $('.ed-mission-settings').remove();$('.ed-mission-review').remove()
    $('.ed-body').classList.remove('ed-configuring')
    ed.cursor=null
    ed.hadPad=null
    ed.choose('select',ed.sel)
    ed.view?.update()
    ed.canvas.focus({preventScroll:true})
  }
}
