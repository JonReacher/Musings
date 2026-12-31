import {$,ico,read,toast,write} from '../../ridgeline/src/ui.js'
import {fieldTypes,LEGACY_ITEMS,MAX_JEEPS,TAU} from '../../ridgeline/src/world.js'
import {ALPHA,FOE} from '../../ridgeline/src/cartography.js'
import {maxRadius} from '../../ridgeline/src/editor.js'

// Counts and preferences belong to the workspace, never to a level.
const preference='studioAssetWarning'
export function warningControl(ed){
  const saved=read(preference,LEGACY_ITEMS)
  ed.warnAt??=Number.isSafeInteger(saved)&&saved>=0?saved:LEGACY_ITEMS
  $('#ed-count').insertAdjacentHTML('afterend',`
    <label class="ed-warn" title="Warn at this many environmental assets. Set 0 to turn off.">
      Warn at <input id="ed-warning" aria-label="Asset warning threshold, zero turns it off" type="number" step="1" min="0" required value="${ed.warnAt}">
    </label>`)
  const input=$('#ed-warning')
  input.onchange=()=>{
    const n=input.valueAsNumber
    if(!Number.isSafeInteger(n)||n<0){
      input.value=ed.warnAt
      toast('Use a whole number or 0 to turn off the asset warning.')
      return
    }
    ed.warnAt=n
    if(!write(preference,n))toast('Asset warning changed for this session only.')
    updateCount(ed)
    ed.population?.updateCount()
  }
  input.onkeydown=e=>{
    if(e.key==='Enter'||e.key==='Escape'){
      e.preventDefault();e.stopPropagation()
      if(e.key==='Escape')input.value=ed.warnAt
      ed.canvas.focus({preventScroll:true})
    }
  }
  updateCount(ed)
}
export function updateCount(ed){
  ed.assetCount=ed.map.items.reduce((n,o)=>n+Number(!!fieldTypes[o.k][3]),0)
  const n=ed.assetCount,high=ed.warnAt>0&&n>=ed.warnAt
  const el=$('#ed-count')
  el.setAttribute('role','status')
  el.classList.toggle('orange',high)
  el.title=high?'Asset warning reached. Dense maps may run slowly.':'Environmental assets, excluding markers and trails'
  el.innerHTML=(high?ico('alert',15):'')+n+(n===1?' asset':' assets')
  el.setAttribute('aria-label',el.textContent+(high?' · Asset warning reached':''))
}

export function brushControls(ed,panel){
  const {brushMode,tool,assetBrush}=ed,name=fieldTypes[tool][0]
  const erase=brushMode==='erase'
  const modes=['place','paint','erase'].map(k=>`<button data-do="ed-asset-${k}" aria-pressed="${k===brushMode}"
    title="${k==='erase'?'Erase only '+name:k==='paint'?'Paint '+name:'Place '+name}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')
  const max=maxRadius(ed.chart.bound)
  ed.brushRadius=Math.min(max,ed.brushRadius)
  function range(k,label,value,max,step=1){
    return `<label>${label}<input type="range" id="ed-asset-${k}" min="1" max="${max}" step="${step}" value="${value}">
      <output for="ed-asset-${k}">${value} m</output></label>`
  }
  panel.querySelector('h2').insertAdjacentHTML('afterend',`
    <div class="ed-modes ed-asset-modes" role="group" aria-label="${name} tool">${modes}</div>`)
  if(!assetBrush)return
  panel.querySelector('.cap').firstChild.textContent=erase?'Erase by type':'Asset brush'
  panel.querySelector('p').remove()
  panel.querySelector('b.orange')?.remove()
  panel.querySelector('#ed-grounding').remove()
  panel.querySelector('#ed-site').remove()
  if(erase)panel.querySelector('.ed-controls').remove()
  else if(tool!=='jeep'){
    $('[data-do=ed-smaller]').title='Smaller asset'
    $('[data-do=ed-larger]').title='Larger asset'
  }
  panel.querySelector('.ed-asset-modes').insertAdjacentHTML('afterend',`
    <div class="ed-brush-options">
      ${range('radius','Radius',ed.brushRadius,max)}
      ${erase?'':range('spacing','Spacing',ed.brushSpacing,20,.5)}
      <p>${erase?'Erase only '+name+' centres inside the brush, at any size or rotation.':'Drag to paint. Trails and entrances stay clear.'}</p>
      <div class="mono" id="ed-brush-count" role="status"></div>
    </div>`)
  for(const [id,key] of [['radius','brushRadius'],['spacing','brushSpacing']]){
    const input=$('#ed-asset-'+id)
    if(input)input.oninput=()=>{
      ed[key]=input.valueAsNumber
      input.nextElementSibling.textContent=ed[key]+' m'
      ed.draw()
    }
  }
}

// Use a ground-projected ring in both views. Show the exact candidate
// centres, including every matching asset about to be erased on release.
export function brushGuides(ed,view){
  const cursor=ed.cursor&&ed.snapPoint(ed.cursor)
  const stroke=ed.drag?.type==='asset'?ed.drag:!ed.drag&&cursor?ed.brushAt(cursor):null
  const c=view?.ctx??ed.chart.ctx,{X,S}=ed.chart.viewport??ed.chart
  const erase=ed.brushMode==='erase',color=erase?FOE:ALPHA
  const info=$('#ed-brush-count'),count=stroke?.points.length
  const status=count==null?'Hover to preview':stroke.limit===0?'Limit of '+MAX_JEEPS+' jeeps reached':count===0?(erase?'No matches in brush':'No clear space here'):
    (erase?'Erase ':'Paint ')+count+' · '+(ed.drag?'Release or Esc':'Click or drag')
  if(info&&info.textContent!==status){info.textContent=status;info.style.color=color}
  if(!stroke)return
  c.save()
  if(cursor){
    c.beginPath()
    const r=ed.brushRadius
    if(view){
      let first=true
      for(let i=0;i<=96;i++){
        const p=view.project({x:cursor.x+r*Math.cos(i*TAU/96),z:cursor.z+r*Math.sin(i*TAU/96)})
        if(!p){first=true;continue}
        if(first)c.moveTo(p.x,p.y)
        else c.lineTo(p.x,p.y)
        first=false
      }
    }else{
      c.arc(X(cursor.x),X(cursor.z),r*S,0,TAU)
      c.fillStyle=color+'25';c.fill()
    }
    c.strokeStyle='#07191d';c.lineWidth=view?4:6;c.stroke()
    c.strokeStyle=color;c.lineWidth=view?2:3;c.stroke()
  }
  const r=view?4:Math.min(10,Math.max(4,S*.8))
  for(const o of stroke.points){
    const p=view?view.project(o):{x:X(o.x),y:X(o.z)}
    if(!p)continue
    const {x,y}=p
    c.beginPath()
    if(erase){
      c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x-r,y+r);c.lineTo(x+r,y-r)
      c.lineWidth=view?5:7;c.strokeStyle='#160f0c';c.stroke()
      c.lineWidth=view?2.5:4;c.strokeStyle=color;c.stroke()
    }else{
      c.arc(x,y,r,0,TAU)
      c.fillStyle=color;c.fill()
      c.strokeStyle='#0a1917';c.lineWidth=view?1.5:2.2;c.stroke()
    }
  }
  c.restore()
}
