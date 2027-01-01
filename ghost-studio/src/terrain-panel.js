import {maxRadius,registerBrush} from '../../ridgeline/src/editor.js'
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {defaultWallSmoothing,mapSizes,terrainBases,wallSmoothingLevels} from '../../ridgeline/src/landform.js'
import {$,btn,ico,iconBtn,toast} from '../../ridgeline/src/ui.js'
import {terrainPreview} from './terrain-preview.js'
import {configureTerrain,levelHeight,padMargin,terrainSettings} from './terrain.js'

const names={valley:'Mountain valley',foothills:'Foothills',alpine:'Alpine',flat:'Flat',rolling:'Rolling hills',highlands:'Highlands',canyon:'Canyon'}
const manual='#64e6cf'
registerBrush('basin','b','#7288ff','Dig a broad depression. Use a larger radius for a deeper bowl.')
registerBrush('cliff','c','#efab76','Raise a shelf with a steep rock face along its edge. Drag to extend the rim.')
registerBrush('canyon','y','#c394ff','Cut a deep channel with steep walls. Drag along the canyon floor.')
registerBrush('flat','f',manual,'Drag to extend a level site. The dashed ring shows where it blends into the hillside.')
registerBrush('smooth','s',manual,'Soften rough ground while keeping the general slope. Repeat for a smoother site.')
registerBrush('raise','+',manual,'Lift the ground once per stroke. The brush tapers towards the edge.')
registerBrush('lower','-',manual,'Lower the ground once per stroke. The brush tapers towards the edge.')
registerBrush('unpaint','.','#f1f6f4','Clear features and manual heights to reveal the base terrain. Objects stay in place.')

function wallOptions(selected=defaultWallSmoothing){
  return wallSmoothingLevels.map(k=>
    `<option value="${k}" ${selected===k?'selected':''}>${k[0].toUpperCase()+k.slice(1)}</option>`).join('')
}

export function terrainButton(){
  return `<button class="ed-terrain" data-do="ed-terrain" title="Generate terrain or change map size">
    <svg width="25" height="24" viewBox="0 0 26 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M1 20 9 6l4 6 4-9 8 17H1ZM9 20l4-8m1-2 3 1 2-3M6 12l3 1 2-3"/>
    </svg><b>Terrain</b><span></span>${ico('sliders',17)}</button>`
}

export function terrainInspector(editor){
  const info=$('.ed-terrain span')
  if(info){
    const {base,size}=terrainSettings(editor.map)
    info.textContent=names[base]+' · '+size+' m'
  }
  const panel=$('#ed-props'),row=panel.querySelector('.ed-prop-row')
  if(!row||$('#ed-radius')||!panel.querySelector('[data-do=ed-end]'))return
  const radius=8*editor.scale,max=maxRadius(editor.chart.bound)
  row.querySelector('.mono').textContent=radius+' m'
  row.querySelector('.ed-size').textContent=editor.tool==='flat'?'Level radius':'Brush radius'
  row.insertAdjacentHTML('afterend',`<input id="ed-radius" aria-label="Brush radius in metres" type="range" min="4" max="${max}" step="1" value="${radius}">`)
  const slider=$('#ed-radius')
  slider.oninput=()=>{
    const r=slider.valueAsNumber
    editor.scale=r/8
    row.querySelector('.mono').textContent=r+' m'
    row.querySelector('[data-do=ed-smaller]').disabled=r<=4
    row.querySelector('[data-do=ed-larger]').disabled=r>=max
    editor.draw()
  }
  if(editor.tool==='flat')flatControls(editor,slider)
  if(['cliff','canyon'].includes(editor.tool)){
    const {wallSmoothing}=terrainSettings(editor.map)
    slider.insertAdjacentHTML('afterend',`<label class="ed-step">Wall smoothing<select id="ed-wall-brush" aria-describedby="ed-wall-note">${wallOptions(wallSmoothing)}</select></label>
      <small id="ed-wall-note" class="muted">Applies to all cliffs and canyons.</small>`)
    $('#ed-wall-brush').onchange=e=>{
      const level=e.target.value
      if(!editor.change(m=>configureTerrain(m,{...terrainSettings(m),wallSmoothing:level})))
        e.target.value=wallSmoothing??defaultWallSmoothing
    }
  }
  if(['raise','lower'].includes(editor.tool)){
    slider.insertAdjacentHTML('afterend',`<label class="ed-step">Metres per stroke<select id="ed-step">
      ${[.25,.5,1,2,5].map(n=>`<option value="${n}" ${n===(editor.gradeStep??1)?'selected':''}>${n} m</option>`).join('')}
    </select></label>`)
    $('#ed-step').onchange=e=>{editor.gradeStep=Number(e.target.value)}
  }
}

function flatControls(editor,slider){
  const grade=editor.padSettings??={mode:'start',fixed:0,blend:8}
  const pad=editor.lastPad
  slider.insertAdjacentHTML('afterend',`<div class="ed-flat-settings">
    <div class="ed-modes" role="group" aria-label="Clearing size">
      <button type="button" id="ed-camp-pad">Camp · 24 m</button>
      <button type="button" id="ed-village-pad">Village · 60 m</button>
    </div>
    <label class="ed-step">Elevation<select id="ed-level">
      <option value="start">First point</option><option value="average">Local average</option>
      <option value="fixed">Fixed height</option></select></label>
    <label class="ed-step" id="ed-fixed-row">Height (m)<input type="number" id="ed-fixed"
      min="-50" max="70" step=".01" value="${grade.fixed}" required></label>
    <label class="ed-step">Edge blend<select id="ed-blend">
      ${[4,8,14,22,32].map(v=>`<option value="${v}">${v} m</option>`).join('')}</select></label>
    <output id="ed-grade-info" class="mono"></output>
    ${pad?.map===editor.map&&pad.radius>=12?btn('Preview '+pad.kind+' here','ed-build-pad','layers','slim wide'):''}</div>`)
  const level=$('#ed-level'),fixed=$('#ed-fixed'),blend=$('#ed-blend')
  level.value=grade.mode;blend.value=grade.blend
  $('#ed-fixed-row').hidden=grade.mode!=='fixed'
  level.onchange=()=>{
    grade.mode=level.value
    $('#ed-fixed-row').hidden=grade.mode!=='fixed'
    if(grade.mode==='fixed'&&editor.lastLevel!=null)fixed.value=grade.fixed=editor.lastLevel
    editor.draw()
  }
  fixed.oninput=()=>{if(fixed.validity.valid)grade.fixed=fixed.valueAsNumber;editor.draw()}
  fixed.onchange=()=>{if(!fixed.reportValidity())fixed.value=grade.fixed}
  blend.onchange=()=>{grade.blend=Number(blend.value);editor.draw()}
  function preset(radius,width){
    slider.value=radius;grade.blend=width;blend.value=width
    slider.oninput()
    editor.canvas.focus({preventScroll:true})
  }
  $('#ed-camp-pad').onclick=()=>preset(12,8)
  $('#ed-village-pad').onclick=()=>preset(30,14)
}

export function flatGuide(editor){
  const info=$('#ed-grade-info')
  if(!info)return
  const {chart,drag,padSettings:{mode,fixed,blend}}=editor
  const c=chart.ctx,{X,S}=chart.viewport??chart,r=editor.scale*8
  const p=editor.cursor&&editor.snapPoint(editor.cursor)
  const y=drag?.level??(p?levelHeight(editor.map,p,r,mode,fixed):mode==='fixed'?fixed:editor.lastLevel)
  const text=2*r+' m across'+(y==null?'':' · '+(p||mode==='fixed'?'':'Last ')+y.toFixed(2)+' m ↑')
  if(info.textContent!==text)info.textContent=text
  if(!p)return
  c.save()
  c.beginPath();c.arc(X(p.x),X(p.z),S*r,0,Math.PI*2)
  c.fillStyle='#64e6cf24';c.fill()
  c.beginPath();c.arc(X(p.x),X(p.z),S*(r+padMargin+blend),0,Math.PI*2)
  c.setLineDash([9,6]);c.lineWidth=4;c.strokeStyle='#0c1716ac';c.stroke()
  c.lineWidth=2;c.strokeStyle='#cbf5e5';c.stroke()
  c.restore()
}

function settings(){
  return {size:Number($('#ed-size').value),base:$('#ed-base').value,wallSmoothing:$('#ed-wall-smoothing').value,
    grassDensity:$('#ed-grass-density').valueAsNumber,seed:$('#ed-terrain-seed').valueAsNumber,relief:$('#ed-relief').valueAsNumber}
}

export function terrainDialog(editor){
  if(editor.draft){toast('Finish the trail or patrol before changing the terrain.');return}
  const {size,base,seed,relief,wallSmoothing,grassDensity=100}=terrainSettings(editor.map)
  const waters=editor.map.landform?.waterBodies
  const circles=editor.map.landform?.grassZones?.length
  const painted=editor.map.terrainPaint||editor.map.landform?.edits
  editor.dialog('Generate terrain',`
    <div class="ed-generator">
      <div class="ed-recipe">
        <label class="field">Map size<select id="ed-size">
          ${mapSizes.map(n=>`<option value="${n}" ${size===n?'selected':''}>${n} × ${n} m</option>`).join('')}
        </select></label>
        <label class="field">Base terrain<select id="ed-base">
          ${terrainBases.map(k=>`<option value="${k}" ${base===k?'selected':''}>${names[k]}${k==='highlands'?' · Steep hills':''}</option>`).join('')}
        </select></label>
        <div class="row"><label class="field"><span id="ed-seed-label">Terrain seed</span><input id="ed-terrain-seed" type="number" min="0" max="4294967295" value="${seed}" step="1" required></label>
          ${iconBtn('rotate','ed-reroll','Choose a random terrain seed')}
        </div>
        <label class="field"><span class="row between">Relief <output for="ed-relief" id="ed-strength"></output></span>
          <input id="ed-relief" type="range" min="50" max="150" step="1" value="${relief}">
        </label>
        <label class="field">Cliff &amp; canyon smoothing<select id="ed-wall-smoothing">${wallOptions(wallSmoothing)}</select></label>
        <label class="field" title="Relative to the grass native to the biome in Packs. Grass circles keep their own density.">
          <span class="row between">Grass density <output for="ed-grass-density" id="ed-grass-value"></output></span>
          <input id="ed-grass-density" type="range" min="0" max="150" step="1" value="${grassDensity}">
        </label>
      </div>
      <div class="ed-sample-box">
        <div class="cap row between">Base preview
          <select id="ed-sample-area" aria-label="Preview area">
            <option value="full">Full map</option><option value="centre">Central 160 m</option>
          </select>
        </div>
        <canvas id="ed-sample" aria-label="Base terrain without paint, water or buildings" width="800" height="496"></canvas>
        <div class="row between mono"><span>Elevation</span><span id="ed-heights"></span></div>
        <label class="row between ed-gentle">
          <span class="row"><input type="checkbox" id="ed-gentle">Highlight slopes ≤ 12°</span>
          <output class="mono" id="ed-percent" title="Estimated area of gentle terrain"></output>
        </label>
      </div>
    </div>
    <p class="muted">Objects and trails stay in place. Manual grades keep their heights.
      ${circles?'Local grass circles keep their density. Edit them in Features → Grass ('+circles+').':'Grass density scales the natural cover of the biome selected in Packs.'}</p>
    ${waters?`<details class="ed-waters"><summary>Water features · ${waters.length}</summary>
      <p>Uncheck to remove a feature and restore the ground on Generate.</p>
      <div>${waters.map((w,i)=>`<label class="row">
        <input type="checkbox" id="ed-water-${i}" checked>
        ${w.kind[0].toUpperCase()+w.kind.slice(1)} · X ${w.x}, Z ${w.z} · ${w.level} m</label>`).join('')}</div>
    </details>`:''}
    ${painted?`<label class="row ed-clear"><input type="checkbox" id="ed-clear">Clear paint and manual heights when generating</label>`:''}
    <p id="ed-terrain-error" role="alert" hidden></p>
    <div class="row between wrap"><small class="muted">Play with the matching Commander build.</small>
      <div class="row">${btn('Cancel','ed-close','','slim')+btn('Generate','ed-generate','layers','primary slim')}</div></div>`)
  let pending=false,last
  const update=()=>{
    if(pending)return
    pending=true
    requestAnimationFrame(()=>{
      pending=false
      if(!$('#ed-sample'))return
      const config=settings()
      $('#ed-seed-label').textContent=['flat','alpine'].includes(config.base)?'Paint & cover seed':'Terrain seed'
      $('#ed-strength').textContent=config.relief+'%'
      $('#ed-grass-value').textContent=config.grassDensity?config.grassDensity+'%':'Off'
      const area=$('#ed-sample-area'),gentle=$('#ed-gentle').checked
      area.disabled=config.size<=160
      if(area.disabled)area.value='full'
      const key=JSON.stringify([config.size,config.base,config.seed,config.relief,config.wallSmoothing,area.value,gentle])
      if(last===key)return
      last=key
      const region=editor.map.theater?.region??'classic'
      const stats=terrainPreview($('#ed-sample'),config,region,area.value==='centre',gentle)
      $('#ed-heights').textContent=stats.min+' to '+stats.max+' m'
      $('#ed-percent').textContent='≈ '+stats.gentle+'%'
    })
  }
  $('.ed-generator').oninput=update
  update()
}

export function applyTerrain(editor){
  if(!$('#ed-terrain-seed').reportValidity())return
  const draft=editableMap(editor.map)
  if(draft.landform?.waterBodies){
    const kept=draft.landform.waterBodies.filter((w,i)=>$('#ed-water-'+i).checked)
    if(kept.length)draft.landform.waterBodies=kept
    else delete draft.landform.waterBodies
  }
  try{configureTerrain(draft,settings(),$('#ed-clear')?.checked)}
  catch(e){
    const error=$('#ed-terrain-error')
    error.hidden=false;error.textContent=e.message
    return
  }
  editor.close()
  editor.change(()=>draft)
  editor.choose('select')
  $('#ed-search').value=''
  editor.filterTools('Paint')
  editor.canvas.focus({preventScroll:true})
}
