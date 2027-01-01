import {$,$$,btn,ico,iconBtn,toast} from '../../ridgeline/src/ui.js'
import {clamp,dist,fieldTypes,round,TAU} from '../../ridgeline/src/world.js'
import {biomes,populationArea,populationSettings,populationSteps} from './population.js'

const colors={fir:'#63f0cc',rock:'#ffbb79',bush:'#a7dc6b',cactus:'#e6da82',palm:'#77cfff',low:'#d1f993'}
const palette=['#b9dca7','#e0b794','#9acbf4','#ffc978','#9dd9c9','#f1f2de']
for(const k of Object.keys(fieldTypes))colors[k]??=palette[(k.charCodeAt(0)+k.length)%palette.length]
const kind=o=>o.k==='bush'&&o.s<.7?'low':o.k
const label=k=>k==='low'?'Low thicket':fieldTypes[k][0]
const field=k=>$('#ed-pop-'+k)
const numberKeys=['seed','density','spacing','slope','x','z','radius']
const circleValid=(s,bound)=>Math.max(Math.abs(s.x),Math.abs(s.z),s.radius)<=bound&&s.radius>=1
const trees=`<svg width="25" height="24" viewBox="0 0 26 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
  <path d="M8 3 2 13h3l-4 6h14l-4-6h3ZM8 19v4M16 17h9l-4-6h3L18 1l-4 7M18 17v5"/>
</svg>`
export function populateButton(){
  return `<button class="ed-terrain ed-populate" data-do="ed-populate" title="Preview a seeded mix of buildings, cover or vegetation">
    ${trees}<b>Populate</b></button>`
}

function settingsPanel(s){
  function range(key,title,min,max,step){
    return `<label class="field"><span class="row between">${title}<output id="ed-pop-${key}-value" for="ed-pop-${key}"></output></span>
      <input id="ed-pop-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${s[key]}"></label>`
  }
  return `<div class="ed-pop-settings">
    <h2 class="row">${trees}Populate</h2>
    <label class="field">Biome<select id="ed-pop-biome">
      ${Object.entries(biomes).map(([key,v])=>`<option value="${key}" ${key===s.biome?'selected':''}>${v.name}</option>`).join('')}
    </select></label>
    <div class="row ed-pop-seed">
      <label class="field">Scatter seed<input id="ed-pop-seed" type="number" min="0" max="4294967295" step="1" required value="${s.seed}"></label>
      ${iconBtn('rotate','ed-pop-reroll','Choose a random scatter seed')}
    </div>
    ${range('density','Density',0,100,.25)}
    <label class="ed-seed" title="Set an exact target or clear to use density">Target count<input id="ed-pop-target" type="number" min="1" step="1" value="${s.count??''}"></label>
    ${range('spacing','Min. spacing',1,20,.5)}
    ${range('slope','Max. slope',0,60,1)}
    <div class="ed-pop-options">
      <label class="row"><input id="ed-pop-cover" type="checkbox" ${s.cover?'checked':''}>Include low ground cover</label>
      <label class="row"><input id="ed-pop-grades" type="checkbox" ${s.keepGrades?'checked':''}>Avoid manual grades</label>
    </div>
    <p class="muted">Choose any mix. Change the regional look in Packs. Roads, doors, patrols and markers stay clear.</p>
  </div>`
}

function previewPanel(s,bound,features){
  const area=features?'Search area':'Scatter area'
  return `<div class="ed-pop-preview">
    <div class="cap row between">${area} ${iconBtn('target','ed-pop-frame','Frame '+area.toLowerCase()+' (F)')}</div>
    <div class="ed-modes" role="group" aria-label="${area}">
      <button data-do="ed-pop-circle">Circle</button><button data-do="ed-pop-whole">Whole map</button>
    </div>
    <div id="ed-pop-area">
      ${['x','z','radius'].map(k=>`<label class="field">${k==='radius'?'Radius':k.toUpperCase()} (m)
        <input id="ed-pop-${k}" type="number" min="${k==='radius'?1:-bound}" max="${bound}" value="${s[k]}" step=".01" required>
      </label>`).join('')}
    </div>
    <p class="muted" id="ed-pop-hint"></p>
    <div class="ed-pop-results" role="status" aria-live="polite">
      <div class="row between"><span class="cap" id="ed-pop-state">Preview</span>
        ${features?'<button data-do="ed-pop-compare" id="ed-pop-compare" hidden>Show original</button>':''}
      </div>
      <div class="ed-pop-counts">
        <div><strong id="ed-pop-count"></strong><span id="ed-pop-unit">${features?'placed':'proposed'}</span></div>
        <div><strong id="ed-pop-total"></strong>assets after</div>
      </div>
      <div id="ed-pop-breakdown"></div>
      <small id="ed-pop-warning" class="orange" hidden></small>
      <p id="ed-pop-status"></p>
      ${features?`<div id="ed-pop-focus" hidden></div><div id="ed-pop-resize" hidden></div>
        <button id="ed-pop-growth" data-do="ed-pop-growth" aria-pressed="false" hidden>
          ${ico('eye',16)} <span></span><small></small></button>`:''}
      <div id="ed-pop-run" hidden>${btn('Generate preview','ed-pop-run','eye','slim wide')}</div>
    </div>
    <div class="ed-pop-actions">
      <small class="muted">Apply in one undo step.${features?'':' Select an item later to remove its batch.'}</small>
      <div class="ed-io">${btn('Cancel','ed-pop-cancel','','slim')+btn('Apply','ed-pop-apply','check','primary slim')}</div>
    </div>
  </div>`
}

// This tool never replaces MapEdits.map until Apply. The regular map and
// camera controls remain live, including pan and zoom on a 2 km operation.
export class PopulationPanel{
  constructor(editor,features){
    const {bound}=editor.chart,point=editor.selectedPoint()??editor.view?.pose??editor.mapPoint(.5,.5)
    this.editor=editor
    this.original=editor.map
    this.result={items:[]}
    const s=this.settings=features?.settings??{...populationSettings(editor.map),...editor.lastPopulation}
    if(editor.selectedPoint()||!features&&!editor.lastPopulation){
      s.x=round(point.x);s.z=round(point.z)
      s.whole=false
    }
    s.x=clamp(s.x,-bound,bound);s.z=clamp(s.z,-bound,bound);s.radius=Math.min(s.radius,bound)
    editor.choose('select')
    editor.cursor=null
    this.locked=$$('#screen .bar button:not(:disabled),[data-do=ed-undo]:not(:disabled),[data-do=ed-redo]:not(:disabled)')
    for(const b of this.locked)b.disabled=true
    $('.ed-palette').insertAdjacentHTML('beforeend',features?.html??settingsPanel(s))
    $('.ed-inspector').insertAdjacentHTML('beforeend',previewPanel(s,bound,features))
    $('.ed-body').classList.add('ed-populating')
    for(const panel of $$('.ed-pop-settings,.ed-pop-preview')){
      panel.parentNode.scrollTop=0
      panel.oninput=e=>this.read(e.target)
      panel.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();editor.canvas.focus({preventScroll:true})}}
    }
    editor.population=this
    editor.hadPad=null
    editor.inspect()
    this.updateArea()
    this.read()
    editor.canvas.focus({preventScroll:true})
  }
  read(changed){
    const s=this.settings
    for(const k of numberKeys)s[k]=field(k).valueAsNumber
    s.biome=field('biome').value
    field('cover').disabled=s.biome==='low'
    if(s.biome==='low'||changed===field('biome'))field('cover').checked=s.biome==='low'||s.cover
    if(s.biome!=='low')s.cover=field('cover').checked
    s.keepGrades=field('grades').checked
    if(changed===field('density'))field('target').value=''
    s.count=field('target').value===''&&!field('target').validity.badInput?null:field('target').valueAsNumber
    const bound=this.editor.chart.bound
    const area=s.whole||circleValid(s,bound)?populationArea(s,bound):0
    const auto=Math.round(area*s.density/1000)
    field('target').placeholder='Auto · '+auto
    const density=area&&s.count>0?round(1000*s.count/area):s.density
    field('density-value').textContent=density+' / 1,000 m²'
    field('density').value=density
    this.target=s.count??auto
    field('spacing-value').textContent=s.spacing+' m'
    field('slope-value').textContent=s.slope+'°'
    this.queue(changed)
  }
  queue(changed){
    clearTimeout(this.pending)
    if(!changed){this.preview();return}
    this.waiting()
    // Coalesce slider movement and typing before running route checks or
    // rebuilding the full 3D scene. Never commit the previous preview.
    this.pending=setTimeout(()=>this.preview(),this.editor.view?240:90)
  }
  waiting(){
    this.pendingPreview=true
    $('[data-do=ed-pop-apply]').disabled=true
    field('status').textContent='Updating preview…'
  }
  updateCount(){
    const {assetCount,warnAt}=this.editor
    const total=assetCount+this.result.items.length-(this.result.replaced??0)
    field('total').textContent=total
    field('warning').hidden=!warnAt||total<warnAt
    field('warning').textContent='Asset warning reached · '+warnAt
  }
  preview(explicit=false){
    // A 2 km map can request hundreds of thousands of plants. Don't
    // rebuild that scene on every slider tick or partially typed number.
    const manual=!explicit&&!this.settings.kind&&this.target>(this.settings.biome==='block'?100:5000)
    field('run').hidden=!manual
    if(manual)return this.showResult({items:[],error:'Target '+this.target+'. Large previews take longer and may exceed browser memory.'})
    // Give the author a chance to cancel or revise a large scatter. Both
    // read() and close() clear the pending slice. No partial map is shown.
    const work=this.compute(this.original,{...this.settings})
    let reportAt=0
    const advance=()=>{
      const end=performance.now()+12
      let step
      try{
        do step=work.next()
        while(!step.done&&performance.now()<end)
      }catch(e){return this.showResult({items:[],error:e.message})}
      if(step.done)return this.showResult(step.value)
      if(!this.pendingPreview)this.waiting()
      if(end>=reportAt){
        field('status').textContent='Updating preview… '+step.value+' of '+this.target+' sites found.'
        reportAt=end+200
      }
      this.pending=setTimeout(advance,0)
    }
    advance()
  }
  compute(map,s){return populationSteps(map,s)}
  get previewMap(){return this.result.map}
  showResult(result){
    this.pendingPreview=false
    this.result=result
    const {items,target,error,warning,idle}=result
    field('count').textContent=result.found??items.length
    this.updateCount()
    const counts={}
    for(const o of items)counts[kind(o)]=(counts[kind(o)]??0)+1
    field('breakdown').innerHTML=Object.entries(counts).map(([k,n])=>
      `<div><i class="ed-symbol-${k}" style="background:${colors[k]}"></i>${label(k)}<span>${n}</span></div>`).join('')
    const partial=items.length<target?'Only '+items.length+' of '+target+' fit. ':''
    const note=error||idle||partial+(warning||'Both squads have clear routes.')
    field('status').textContent=note
    field('status').className=error||warning?'orange':idle?'muted':'sea'
    $('[data-do=ed-pop-apply]').disabled=!!(error||idle)
    this.editor.draw()
  }
  updateArea(){
    const s=this.settings
    for(const area of ['circle','whole'])$('[data-do=ed-pop-'+area+']').setAttribute('aria-pressed',String(s.whole===(area==='whole')))
    for(const k of ['x','z','radius'])field(k).value=s[k]
    field('area').hidden=s.whole
    field('hint').textContent=s.whole?'Set a target count or adjust density for the entire field.':
      this.editor.view?'Orbit or pan to check the scene. Switch to Map to drag a new circle.':
      'Click to move the centre. Drag out to set the radius.'
  }
  frame(s=this.settings){
    const ed=this.editor
    if(!s.whole&&!circleValid(s,ed.chart.bound))return
    if(ed.view){
      const p=s.whole?this.result?.items[0]??{x:0,z:0}:s
      const distance=s.whole?74:clamp(s.radius*2.6,18,240)
      Object.assign(ed.view.pose,{x:ed.view.within(p.x),z:ed.view.within(p.z),distance})
      ed.view.update()
    }else{
      ed.zoom=s.whole?1:clamp(ed.chart.bound/(s.radius*1.24),1,ed.maxZoom)
      ed.vx=s.whole?0:(s.x/ed.chart.bound+1)*ed.zoom/2-.5
      ed.vz=s.whole?0:(s.z/ed.chart.bound+1)*ed.zoom/2-.5
      ed.setView()
    }
    ed.cursor=null;ed.draw()
  }
  begin(p){
    if(this.settings.whole)return
    const q=this.editor.snapPoint(p)
    this.editor.drag={type:'area',...q,radius:this.settings.radius||1}
    this.editor.draw()
  }
  follow(p){
    const d=this.editor.drag
    if(dist(d,p)>.5)d.radius=clamp(round(dist(d,p)),1,this.editor.chart.bound)
    field('x').value=d.x;field('z').value=d.z;field('radius').value=d.radius
  }
  finish(){
    const {x,z,radius}=this.editor.drag
    this.editor.drag=null
    Object.assign(this.settings,{x,z,radius})
    this.updateArea();this.read()
  }
  action(id){
    const s=this.settings,ed=this.editor
    switch(id){
      case 'ed-pop-run':clearTimeout(this.pending);this.preview(true);break
      case 'ed-pop-reroll':
        field('seed').value=Math.floor(Math.random()*4294967296)
        this.read();break
      case 'ed-pop-circle':case 'ed-pop-whole':
        s.whole=id==='ed-pop-whole'
        this.updateArea();this.read();break
      case 'ed-pop-frame':this.frame();break
      case 'ed-pop-cancel':this.close();break
      case 'ed-pop-apply':{
        if(this.pendingPreview||this.result.error||this.result.idle||ed.map!==this.original||ed.drag)return
        const {items,map}=this.result
        const message=this.applied(s,items)
        if(!s.whole&&!ed.view)ed.strokeFocus={x:s.x,z:s.z}
        this.close()
        if(ed.change(()=>map)){
          if(ed.view?.indexed===map)ed.view.geometryKey=ed.lastTerrain
          toast(message)
        }
        break
      }
    }
  }
  applied(s,items){
    this.editor.lastPopulation={...s}
    return items.length+' objects added. Undo removes the batch.'
  }
  close(){
    const ed=this.editor
    clearTimeout(this.pending)
    ed.population=null
    for(const b of this.locked)b.disabled=false
    $('.ed-pop-settings').remove();$('.ed-pop-preview').remove()
    $('.ed-body').classList.remove('ed-populating')
    ed.cursor=null
    ed.choose('select')
    ed.canvas.focus({preventScroll:true})
  }
  draw(){
    const {chart,drag}=this.editor,c=chart.ctx
    const {X,S}=chart.viewport??chart
    const moving=drag?.type==='area',s=moving?drag:this.settings
    c.save()
    if(!s.whole&&circleValid(s,chart.bound)){
      const x=X(s.x),z=X(s.z),r=s.radius*S
      c.beginPath();c.rect(0,0,chart.bound*2*S,chart.bound*2*S)
      c.moveTo(x+r,z);c.arc(x,z,r,0,TAU)
      c.fillStyle='#08181870';c.fill('evenodd')
      c.beginPath();c.arc(x,z,r,0,TAU)
      c.lineWidth=6;c.strokeStyle='#0a241eb0';c.stroke()
      c.lineWidth=3;c.strokeStyle='#89fdda';c.setLineDash([12,6]);c.stroke();c.setLineDash([])
      c.beginPath();c.moveTo(x-9,z);c.lineTo(x+9,z);c.moveTo(x,z-9);c.lineTo(x,z+9);c.stroke()
    }
    if(!moving&&!this.pendingPreview){
      for(const o of this.result.items){
        const x=X(o.x),z=X(o.z),r=clamp(S*1.25*o.s,4,15)
        c.fillStyle=colors[kind(o)];c.lineWidth=1.8;c.strokeStyle='#0c1519'
        c.beginPath()
        if(o.k==='fir'||o.k==='palm'){
          c.moveTo(x,z-r);c.lineTo(x+r,z+r*.8);c.lineTo(x-r,z+r*.8);c.closePath()
        }else if(o.k==='rock')c.rect(x-.8*r,z-.8*r,1.6*r,1.6*r)
        else c.arc(x,z,r*.84,0,TAU)
        c.fill();c.stroke()
      }
    }
    c.restore()
  }
}
