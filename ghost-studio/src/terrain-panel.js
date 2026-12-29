import {maxRadius,registerBrush} from '../../ridgeline/src/editor.js'
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {baseHeight,defaultWallSmoothing,mapSizes,maxGrade,minGrade,terrainBases,wallSmoothingLevels} from '../../ridgeline/src/landform.js'
import {$,btn,ico,iconBtn,toast} from '../../ridgeline/src/ui.js'
import {configureTerrain,terrainSettings} from './terrain.js'

const names={alpine:'Alpine',flat:'Flat',rolling:'Rolling hills',highlands:'Highlands',canyon:'Canyon'}
const manual='#64e6cf'
registerBrush('basin','b','#7288ff','Dig a broad depression. Use a larger radius for a deeper bowl.')
registerBrush('cliff','c','#efab76','Raise a shelf with a steep rock face along its edge. Drag to extend the rim.')
registerBrush('canyon','y','#c394ff','Cut a deep channel with steep walls. Drag along the canyon floor.')
registerBrush('flat','f',manual,'Start at the elevation you want. Drag to level a site with gently blended edges.')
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
  row.querySelector('.ed-size').textContent='Brush radius'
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

// A small oblique view of the centre samples only the base recipe. It can
// update while dragging relief without rebuilding a full scene or a 2 km grid.
function preview({size,base,seed,relief,wallSmoothing}){
  const span=Math.min(size,160),n=span/2,recipe={base,seed,wallSmoothing}
  const canvas=$('#ed-sample'),c=canvas.getContext('2d')
  c.clearRect(0,0,canvas.width,canvas.height)
  const grid=[]
  let min=Infinity,max=-Infinity
  for(let j=0;j<=n;j++){
    const row=[]
    for(let i=0;i<=n;i++){
      const y=Math.min(maxGrade,Math.max(minGrade,baseHeight(recipe,2*i-n,2*j-n)*relief))/100
      min=Math.min(min,y);max=Math.max(max,y)
      row.push(y)
    }
    grid.push(row)
  }
  // Draw the furthest cells first. Rock colour and shading follow grade.
  const pitch=410/n
  const point=(i,j,y)=>c.lineTo(296+pitch*(i-n/2-.32*(j-n/2)),170+pitch*(.14*(i-n/2)+.41*(j-n/2))-3.3*(y-(max+min)/2))
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const a=grid[j][i],b=grid[j][i+1],d=grid[j+1][i],e=grid[j+1][i+1]
    const dx=(b+e-a-d)/4,dz=(d+e-a-b)/4
    const shade=(.6*dx+.55*dz+.58)/Math.hypot(dx,dz,1)
    const light=32+32*shade+a*.62
    c.beginPath()
    point(i,j,a);point(i+1,j,b);point(i+1,j+1,e);point(i,j+1,d)
    c.closePath()
    const rock=Math.min(1,Math.max(0,(Math.hypot(dx,dz)-.65)/1.25))
    c.fillStyle=c.strokeStyle=`rgb(${light*(1.94+1.3*rock)} ${light*(3.16-.61*rock)} ${light*(2.7-.84*rock)})`
    c.fill();c.stroke()
  }
  $('#ed-heights').textContent=Math.round(min)+' to '+Math.round(max)+' m'
  $('#ed-sample-area').textContent=span<size?'Central '+span+' m':'Full map'
}
function settings(){
  return {size:Number($('#ed-size').value),base:$('#ed-base').value,wallSmoothing:$('#ed-wall-smoothing').value,
    seed:$('#ed-terrain-seed').valueAsNumber,relief:$('#ed-relief').valueAsNumber}
}

export function terrainDialog(editor){
  if(editor.draft){toast('Finish the trail or patrol before changing the terrain.');return}
  const {size,base,seed,relief,wallSmoothing}=terrainSettings(editor.map)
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
      </div>
      <div class="ed-sample-box">
        <div class="cap row between">Base preview <span id="ed-sample-area"></span></div>
        <canvas id="ed-sample" aria-label="Base terrain without paint or buildings" width="592" height="340"></canvas>
        <div class="row between mono"><span>Elevation</span><span id="ed-heights"></span></div>
      </div>
    </div>
    <p class="muted">Objects and trails keep their coordinates. Manual grades keep their heights. Steep faces block sight and shots. Squads can still climb them.</p>
    ${painted?`<label class="row ed-clear"><input type="checkbox" id="ed-clear">Clear paint and manual heights when generating</label>`:''}
    <p id="ed-terrain-error" role="alert" hidden></p>
    <div class="row between wrap"><small class="muted">Requires a version ${Math.max(2,editor.map.version)} compatible Commander.</small>
      <div class="row">${btn('Cancel','ed-close','','slim')+btn('Generate','ed-generate','layers','primary slim')}</div></div>`)
  let pending=false
  const update=()=>{
    if(pending)return
    pending=true
    requestAnimationFrame(()=>{
      pending=false
      if(!$('#ed-sample'))return
      const config=settings()
      $('#ed-seed-label').textContent=['flat','alpine'].includes(config.base)?'Cliff & canyon paint seed':'Terrain seed'
      $('#ed-strength').textContent=config.relief+'%'
      preview(config)
    })
  }
  $('.ed-recipe').oninput=update
  update()
}

export function applyTerrain(editor){
  if(!$('#ed-terrain-seed').reportValidity())return
  const draft=editableMap(editor.map)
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
