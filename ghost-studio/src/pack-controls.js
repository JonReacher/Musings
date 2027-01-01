import {$,btn,esc,ico,timeField} from '../../ridgeline/src/ui.js'
import {configureTheater,editableMap,environmentDefaults} from '../../ridgeline/src/editor-state.js'
import {fireNames,regionNames,roadNames} from '../../ridgeline/src/theater.js'
import {packs,packPreset} from './packs.js'

const field=k=>$('#ed-mission-'+k)
export function packButton(){
  return `<button class="ed-terrain ed-packs" data-do="ed-packs" title="Environment packs, decoration, road surface and fire">
    ${ico('cube',24)}<b>Packs</b><span></span>${ico('sliders',17)}</button>`
}
export function packSummary(map){
  const summary=$('.ed-packs span')
  if(summary)summary.textContent=map.theater?regionNames[map.theater.region]:'Region & detail'
}
export function packSettings(){
  const select=(key,title,options)=>`<label class="field">${title}<select id="ed-mission-${key}">${Object.entries(options).map(([id,name])=>
    `<option value="${id}">${esc(name)}</option>`).join('')}</select></label>`
  return `<div class="ed-mission-settings ed-pack-settings">
    <h2 class="row">${ico('cube')}Packs</h2>
    ${select('region','Environment',regionNames)}
    ${select('detail','Pack decoration',{basic:'Basic',high:'High'})}
    ${select('roads','Road surface',roadNames)}
    ${timeField(false,'ed-mission-time')}
    ${select('fire','Fire sites',fireNames)}
    <label class="row ed-lamps"><input id="ed-mission-skyline" type="checkbox">Distant fires</label>
    <label class="row ed-lamps"><input id="ed-mission-ambience" type="checkbox">Ambient sound</label>
    <small class="muted">The biome sets grass and new plants. To replant existing stands, use Features → Trees → Replace generated trees. Asset quality is local to this browser.</small>
    ${btn('Preview in 3D','ed-mission-view','cube','slim wide')}
    <small class="muted" id="ed-mission-camera">Frame a marker, then zoom in to see the detail.</small>
  </div>`
}

export function initializePack(panel){
  const map=panel.original,t=map.theater
  const preset=t?map:packPreset(map,'europe')
  panel.packEnvironment=preset.environment??environmentDefaults
  for(const k of ['region','roads','detail','fire'])field(k).value=preset.theater[k]
  field('time').value=panel.packEnvironment.time
  for(const k of ['skyline','ambience'])field(k).checked=preset.theater[k]
  field('region').oninput=()=>{
    const preset=packPreset(map,field('region').value)
    panel.packEnvironment=preset.environment
    field('roads').value=preset.theater.roads
    field('skyline').checked=preset.theater.skyline
  }
}

export function packPreview(panel,markers){
  const ed=panel.editor,map=panel.original
  const next=editableMap(map),theater={}
  for(const k of ['region','roads','detail','fire'])theater[k]=field(k).value
  for(const k of ['skyline','ambience'])theater[k]=field(k).checked
  const environment={...panel.packEnvironment,time:field('time').value}
  configureTheater(next,theater,environment)
  const {region,fire,skyline}=theater
  const sites=map.items.filter(o=>o.k==='blaze')
  const active=fire==='always'||fire==='night'&&environment.time==='night'
  const summary=$('.ed-mission-summary')
  summary.innerHTML=`<h3 class="row sea">${esc(regionNames[region])}</h3>
    <p class="ed-pack-description">${packs[region][4]}</p>
    <div class="ed-orders">
      <div class="cap">On this map</div>
      <p>${environment.sky==='alpine'?'Alpine':'Desert'} sky · ${environment.visibility?environment.visibility+' m visibility':'Normal haze'}</p>
      <p>${sites.length} fire site${sites.length===1?'':'s'} · ${active?'Burning':'Out'}${skyline&&active?' + skyline':''}</p>
      <p class="muted">Place a Fire site from Assets. Scale changes flame height.
        ${region==='europe'?'At scale 0.9 or above, a fire inside a damaged shop or townhouse reaches its upper windows.':''}
        ${active&&(sites.length||skyline)?'Choose Play '+(environment.visibility?'effects':'fire')+' in 3D.':''} Fire adds light and sound without causing injury.</p>
    </div>
    ${markers(map,ed.chart.bound,true)}
    <p class="muted">Apply to keep this look. Use Features or Populate to add scenery. Your objects and grades stay in place.</p>`
  panel.preview=next
  const roads=ed.chart.map.theater?.roads
  ed.chart.map=next
  if(roads!==theater.roads)refreshPackChart(ed)
  panel.updateView()
  ed.draw()
  ed.view?.update()
}

export function refreshPackChart(ed){
  ed.chart.rebuild()
  if(ed.chart.wide&&ed.zoom>1)ed.chart.editViewport(ed.zoom,ed.vx,ed.vz,false)
}
