import {padLayout,promptFor} from './bindings.js'
import {$,$$,btn,download,esc,head,ico,iconBtn,key,read,toast,write} from './ui.js'
import {actors,clamp,dist,emptyMap,fieldTypes,item,MAX_GUARDS,pos,round,singles,size,types} from './world.js'
import {canopyRadius,Chart,FOE,GOLD} from './cartography.js'
import {europeanForm,europeanTypes} from './europe-types.js'
import {isTheaterProp,streetTypes,regionalTypes,theaterTypes} from './theater.js'
import {EXFIL} from './sim.js'
import {isFoundation} from './foundations.js'
import {meshGround,placement,footprintRange,hasSkirt} from './grounding.js'
import {MapEdits,addTrail,cursorAt,editableMap,editorFields,editorJSON,exportMission,fileWarning,gridName,hit,importMap,insertBend,mapStatus,move,objectAt,place,remove,terrainBrush,uniqueName} from './editor-state.js'

const categories=[
  ['Mission',singles],
  ['Enemies',actors],
  ['Structures',['cabin','barn','chapel','shed','wall','fence','crate']],
  ['Vehicles',['truck','armor','jeep']],
  ['Terrain',['fir','rock','bush','road']]
]
const village=Object.keys(fieldTypes).filter(k=>!Object.hasOwn(types,k)&&!isTheaterProp(k))
const features={hill:'h',ridge:'r',valley:'v',unpaint:'.'}
const colors={h:'#f4d456',r:'#ff7853',v:'#52c9ff','.':'#f1f6f4'}
const radius=scale=>round(8*scale)
const studioCategories=[['Paint terrain',Object.keys(features)],...categories,['Siesta Village',village],
  ['European town',Object.keys(europeanTypes)],['Streets & cover',Object.keys(streetTypes)],['Regional scenery',Object.keys(regionalTypes)]]
const villageIcon={
  casa:'cabin',posada:'cabin',bodega:'barn',iglesia:'chapel',kiosk:'shed',
  fountain:'rock',tent:'shed',mast:'chapel',kiln:'chapel',barrier:'fence',
  desk:'crate',cactus:'fir',palm:'fir',adobe:'wall',sign:'fence'
}
const symbols={
  select:'M4 2 20 12l-7 1 4 7-3 2-4-7-5 5Z',
  erase:'M3 15 14 4l7 7-9 9H8Zm5-5 7 7m-3 3h10',
  alpha:'M4 20 12 3l8 17-8-4z',
  bravo:'M4 20 12 3l8 17-8-4zM10 12h4',
  prisoner:'M2 12 12 2l10 10-10 10ZM9 12l3-3 3 3-3 3Z',
  extract:'M3 12a9 9 0 0 1 18 0 9 9 0 0 1-18 0ZM8 8v8h3m2-8h4l-4 8h4',
  guard:'M3 19 12 3l9 16ZM12 10v4',
  patrol:'M4 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM14 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM7 10v3q0 4 4 4h3m-4-10h3q4 0 4 4v3',
  cabin:'M3 10 12 3l9 7M5 9v12h14V9m-9 12v-7h4v7M16 6V3h2v5',
  barn:'M2 11l3-5 7-3 7 3 3 5M4 9v12h16V9M8 21v-9h8v9m-8-9 8 9m-8 0 8-9M11 8h2',
  chapel:'M2 11l5-4 5 4m-8-1v11h15V9l-3-6-3 6v12M7 21v-6h3v6m6-9v3',
  shed:'M2 11 4 6h16l2 5ZM4 11v9h16v-9m-9 9v-6H7v6',
  wall:'M2 5h20v15H2zM2 10h20M2 15h20M8 5v5m8-5v5m-4 0v5m-4 0v5m8-5v5',
  fence:'M3 21V6l2-3 2 3v15m10 0V6l2-3 2 3v15M7 9h10M7 16h10',
  crate:'M3 5h14v14H3zM3 5l14 14M3 19 17 5m3-2h1v14',
  jeep:'M2 15V9h7l2-5h6l3 5h2v6h-2M14 15h-4M4 15H2M7 19a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM17 19a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM9 9h11M14 4v5',
  truck:'M2 16V6h12v10h-4m4-6h4l4 4v2h-2M7 16H2m12 0h2M6 18a2 2 0 1 1 4 0 2 2 0 1 1-4 0Zm10 0a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z',
  armor:'M3 15 1 10h5l3-4h6l3 4h2l3 5H3ZM4 15a3 3 0 0 0 3 5h10a3 3 0 0 0 3-5M13 6V3h5M8 17v1m4-1v1m4-1v1',
  fir:'M12 2 5 12h3l-5 7h18l-5-7h3ZM12 19v3',
  rock:'M2 18 6 8l8-4 8 8-2 7H6zM6 8l7 3 1-7m-1 7 7 8',
  bush:'M7 19a5 5 0 1 1-1-10 6 6 0 1 1 12 0 5 5 0 1 1-1 10zM12 19v-8m-4 2 4 3 3-3',
  road:'M2 20c0-6 13-5 13-9s-7-4-7-9m3 18c0-4 10-5 10-9s-9-5-9-9'
}
const tips={
  hill:'Raise a rounded hill. Paint a wider area for a higher crest.',
  ridge:'Drag a line to raise a high ridge. Paint over other colors to replace them.',
  valley:'Carve a low valley. Paint a wider area for a deeper floor.',
  unpaint:'Erase terrain paint to restore the original ground. Objects stay in place.',
  select:'Select an object to inspect it. Drag it to move it.',
  erase:'Remove a prop, enemy or trail. Required mission markers stay on the map.',
  alpha:'Start here with four squadmates in solo or two as the co-op host.',
  bravo:'Your co-op partner starts here with two squadmates.',
  prisoner:'Place the prisoner on open ground, with room for a rescue.',
  extract:'Bring the prisoner and a squad leader into this zone to finish the mission.',
  guard:'The red cone shows the guard’s initial facing direction.',
  patrol:'Set two points. This guard walks between them, using open paths.',
  cabin:'A solid chalet with a pitched roof. Leave a path past its walls.',
  barn:'A large barn blocks sight across a courtyard or road.',
  chapel:'A village landmark with a tall bell tower. The building is solid.',
  shed:'A small hut offers cover without blocking a whole street.',
  wall:'Stone blocks a crouched soldier’s line of sight.',
  fence:'Stops movement while leaving a clear view through the rails.',
  crate:'A low stack provides cover for crouching soldiers.',
  jeep:'Drive with up to four squadmates. Placed jeeps replace automatic parking at both starts. Leave room to board and pull away.',
  truck:'Unarmored, parked. One AT hit disables it. The wreck remains solid cover.',
  armor:'Parked armored carrier. Two light AT hits or one heavy AT hit disable it. The wreck remains cover.',
  fir:'Drag to plant a row of trees. Each trunk blocks movement.',
  rock:'A boulder gives solid cover on approaches to the village.',
  bush:'Drag to paint brush. Crouching inside reduces visibility.',
  road:'Draw a trail point by point. Choose Finish trail or tap the last point again to stop.'
}
for(const k of village){
  symbols[k]=symbols[villageIcon[k]]
  tips[k]=k==='desk'?'In an intel mission the first three cases are objectives. In a rescue they are scenery.':'Siesta Village · '+fieldTypes[k][0]
}
Object.assign(tips,{
  blaze:'Charred wood by day. Choose Packs to set when fires burn. Scale changes flame height. Fires do not hurt units.',
  lampPost:'A warm pool of light at night. Switch night fixtures in Mission.',
  crater:'Lower a shell hole in the ground. Moving or deleting the crater restores the surface.',
  casemate:'Walk up the concrete glacis to the roof of a sealed bunker. Leave ten metres clear on all sides.',
  redoubt:'Raise a walkable firing step. Leave the slopes free for access.',
  reeds:'Pass through the reed bed. Crouch for concealment.',
  banana:'Broad leaves conceal crouching units. Walk through the grove.',
  hedge:'Crouch in dense leaves for concealment. Extend a row in the inspector.',
  wreck:'Abandoned civilian car. Solid cover. Use a truck or carrier for a destructible vehicle.',
  wire:'A broken pole with hanging wire. Its stump blocks the path.',
  boat:'Beached boat. Place on dry land as cover along the shore.'
})
symbols.blaze='M10 2q3 6-1 10L6 8Q-2 20 12 22q12-2 6-14l-1 4Q17 6 10 2Z'
for(const [k,[label]] of Object.entries(theaterTypes)){
  const form=europeanForm(k)
  symbols[k]??=symbols[form?form.family==='church'?'chapel':form.family==='warehouse'?'barn':'cabin':
    ['oak','poplar','banana'].includes(k)?'fir':['hedge','reeds'].includes(k)?'bush':
    ['wreck','boat','cargo'].includes(k)?'truck':['gabion','sandbags'].includes(k)?'wall':'rock']
  tips[k]??=form?'Walk-in '+label.toLowerCase()+'. Select a building to change its damage.':label+' · Solid cover.'
}
// Extra paint actions are registered by the standalone editor only.
export function registerBrush(k,code,color,tip){
  if(!features[k])studioCategories[0][1].push(k)
  features[k]=code;colors[code]=color;tips[k]=tip
}
const toolName=k=>features[k]||k==='select'||k==='erase'||k==='armor'?k[0].toUpperCase()+k.slice(1):fieldTypes[k][0]
function glyph(k,px=20){
  const shape=features[k]?`<circle cx="12" cy="12" r="10" fill="${colors[features[k]]}" stroke="#172320"/>`:`<path d="${symbols[k]}"/>`
  return `<svg aria-hidden="true" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ed-svg ed-${k}">${shape}</svg>`
}
const toolButton=k=>`<button class="ed-tool" data-do="ed-tool" data-kind="${k}" aria-pressed="false" title="${esc(tips[k])}">${glyph(k)}<span>${toolName(k)}</span></button>`
export const maxRadius=bound=>bound>112?96:32
const maxScale=(k,bound)=>features[k]?maxRadius(bound)/8:2
const scalable=k=>k!=='jeep'&&(!!features[k]||!!fieldTypes[k]?.[3])
const rotatable=k=>k==='guard'||k==='jeep'||scalable(k)&&!brush(k)
const brush=k=>!!features[k]||k==='fir'||k==='bush'
const direction=['North','East','South','West']
const format=n=>Number(n.toFixed(1))
// Inspect the original ground when previewing a grade, including while
// dragging away from an existing pad. A steep site is advice, not a veto.
function groundInfo(el,k,o,terrain){
  const pad=isFoundation(k),skirt=hasSkirt(k),vehicle=k==='truck'||k==='armor'||k==='jeep'
  let text=pad?'Levels ground at doors':skirt?'Level foundation':vehicle?'Wheels follow terrain':
    ['wall','fence','adobe'].includes(k)?'Follows ground along span':
    ['crate','desk','barrier'].includes(k)?'Base follows slope':'Anchored to ground'
  let steep=false
  if(o){
    const ground=meshGround(pad&&terrain.base||terrain)
    if(pad||skirt){
      const {min,max}=footprintRange(o,ground)
      steep=max-min>3*o.s
      if(skirt)text=`Foundation · ${format(max-min)} m drop`
      else if(steep)text='Check door approaches'
    }else if(vehicle||['crate','desk','barrier'].includes(k)){
      steep=placement(o,ground).steep
      if(steep)text=vehicle?'Check wheels':'Check base'
    }else if(['wall','fence','adobe'].includes(k)){
      const {min,max}=footprintRange(o,ground)
      steep=max-min>3*o.s
      if(steep)text='Check span'
    }
  }
  if(steep)text='Steep site · '+text
  if(el.textContent!==text)el.textContent=text
  el.classList.toggle('steep',steep)
}
const statusIcon=(valid)=>ico(valid?'check':'alert',19)
// One texel per terrain sample. Decode the saved paint once, at most
// 1001² pixels, and redraw only the new stroke intervals during a drag.
function paintLayer(map,side){
  const page=document.createElement('canvas')
  page.width=page.height=side
  const c=page.getContext('2d')
  function fill(start,count,color){
    c.fillStyle=color
    while(count){
      const width=Math.min(count,side-start%side)
      c.fillRect(start%side,Math.floor(start/side),width,1)
      count-=width;start+=width
    }
  }
  if(map.landform){
    for(const [start,count,code] of map.terrainPaint??[])fill(start,count,colors[code])
    for(const run of map.landform.edits??[])fill(run[0],run.length-1,'#64e6cf')
  }else if(map.terrainPaint){
    for(let i=0;i<map.terrainPaint.length;i++){
      const code=map.terrainPaint[i]
      if(code!=='.')fill(i,1,colors[code])
    }
  }
  return page
}
function palette(studio){
  return `<aside class="ed-palette" aria-label="Map tools">
    <div class="ed-tools">${toolButton('select')}${toolButton('erase')}</div>
    ${(studio?studioCategories:categories).map(([label,items])=>`<section style="--rows:${Math.ceil(items.length/2)}">
      <div class="cap">${label}${items===actors?'<span id="ed-enemies"></span>':''}</div>
      <div class="ed-tools">${items.map(toolButton).join('')}</div>
    </section>`).join('')}
  </aside>`
}
function mapTools(s){
  const hint=(id,label,old)=>label+' ('+promptFor(s,id,false,old)+')'
  return `<div class="ed-map-tools">
    <div class="row">${iconBtn('undo','ed-undo',hint('undo','Undo','Ctrl + Z'))+iconBtn('redo','ed-redo',hint('redo','Redo','Ctrl + Shift + Z'))}</div>
    <button class="ed-snap" data-do="ed-snap" title="Toggle placement on a 1 m grid">${ico('target',17)} <span>Snap 1 m</span></button>
    <div class="row">${iconBtn('minus','ed-out',hint('zoomOut','Zoom out','−'))}<button class="ed-zoom" data-do="ed-fit" title="${hint('fit','Fit map','0')}">100%</button>${iconBtn('plus','ed-in',hint('zoomIn','Zoom in','+'))}</div>
  </div>`
}
const pressed=(el,active)=>el.setAttribute('aria-pressed',String(active))
const fieldName=id=>$('#ed-'+id)
const button=id=>$('[data-do="ed-'+id+'"]')

export class Editor{
  constructor(app,draftKey='editorDraft'){
    this.app=app
    this.draftKey=draftKey
    const draft=read(draftKey,null)
    if(draft){try{this.state=new MapEdits(draft)}catch{}}
    if(!this.state)this.state=new MapEdits({...app.original,teamRescue:false,name:uniqueName(app.original.name,app.library)})
    this.reset()
  }
  get map(){return this.state.map}
  get selection(){return this.sel?.line!=null?'road':objectAt(this.map,this.sel)?.k}
  get kind(){return this.selection||this.tool}
  reset(){
    this.tool='select';this.sel=null;this.draft=null;this.drag=null;this.trail=null
    this.rotation=0;this.scale=1;this.cursor=null;this.zoom=1;this.vx=0;this.vz=0;this.snap=true
    this.breakpoint=null;this.hadPad=null;this.fromStart=false
  }
  show(){
    const app=this.app
    app.playtest=false;this.drag=null;this.modal=false;this.hadPad=null
    this.padDir='';this.padWait=0;this.cursor=null
    const tools=btn('New','ed-new','plus','slim')+btn('Open','ed-open','map','slim')+btn('Save','ed-save','save','slim')+btn('Playtest','ed-test','play','primary slim')
    $('#screen').innerHTML=`${head(app.studio?'Ghost Studio':'Mission editor','',tools)}
      <div class="ed-body enters">
        ${palette(app.studio)}
        <section class="ed-workspace">
          ${mapTools(app.settings)}
          <div class="chart-wrap"><div class="ed-window"><canvas id="ed-map" tabindex="-1" aria-label="Mission map"></canvas></div></div>
          <div class="ed-readout mono"><span id="ed-pos"></span><span id="ed-count"></span></div>
        </section>
        <aside class="ed-inspector">
          <div class="ed-document">
            <label class="field">Mission name<input id="ed-name" maxlength="32" autocomplete="off" value="${esc(this.map.name)}"></label>
            <div class="ed-persist" id="ed-persist"></div>
          </div>
          <section id="ed-props"></section>
          <div class="ed-storage">
            <section id="ed-check" aria-live="polite"></section>
            <div class="ed-io">
              ${btn('Import','ed-import','upload','slim')+btn('Export','ed-export','download','slim')}
              <input type="file" id="ed-file" accept=".json,application/json" hidden>
            </div>
          </div>
        </aside>
      </div>
      <footer class="ed-footer" id="ed-hints"></footer>
      <div id="ed-modal" hidden></div>`
    if(app.studio)$('#screen .back').remove()
    this.canvas=fieldName('map')
    this.frame=$('.ed-window')
    const chart=this.chart=new Chart(this.canvas,this.map)
    this.displayedZoom=null
    for(const area of $('#screen').children)area.addEventListener('pointerdown',()=>{
      for(const el of $$('#screen .nav'))el.classList.remove('nav')
    })
    this.canvas.onpointerdown=e=>this.down(e)
    this.canvas.onpointermove=e=>this.dragged(e)
    this.canvas.onpointerup=e=>this.up(e)
    this.canvas.onpointercancel=()=>this.abortDrag()
    this.canvas.onpointerleave=()=>{if(!this.drag){delete this.canvas.dataset.hover;this.cursor=null;this.draw(true)}}
    const name=fieldName('name')
    name.onchange=()=>this.rename()
    name.onkeydown=e=>{
      if(e.key==='Enter'||(e.code==='KeyS'&&(e.ctrlKey||e.metaKey))){
        e.preventDefault();e.stopPropagation();name.blur()
        if(e.code==='KeyS')this.action('ed-save')
      }
    }
    fieldName('file').onchange=e=>this.import(e.target)
    this.setView();this.refresh(false)
    document.fonts?.ready.then(()=>{
      if(chart.canvas.isConnected){chart.editMap=null;this.draw()}
    })
  }
  rename(){
    const label=fieldName('name')
    const name=label.value.trim()
    if(name&&name!==this.map.name)this.change(d=>{d.name=name},true)
    else label.value=this.map.name
  }
  back(){
    if(this.modal){this.close();return}
    if(this.drag){this.abortDrag();return}
    if(this.draft||this.app.studio){this.choose('select');return}
    this.rename();this.app.show('menu')
  }
  change(fn,retain=false){
    try{
      if(!this.state.change(fn))return false
      if(!retain)this.sel=null
      this.refresh()
      return true
    }catch(err){toast(err.message);return false}
  }
  refresh(rebuild=true){
    // Moving a guard or a marker only touches the overlay. Keep the expensive
    // forest layer, and skip pathfinding when only a name or trail changed.
    const terrain=JSON.stringify([this.map.collectIntel,this.map.theater,this.map.landform,this.map.terrainPaint,this.map.roads,this.map.items.filter(o=>!singles.includes(o.k)&&!actors.includes(o.k))])
    // Repainting can tilt a vehicle far enough to change a walking route.
    const objects=JSON.stringify([this.map.collectIntel,this.map.landform,this.map.terrainPaint,this.map.items,this.map.operations,this.map.deployment,this.map.battlefield,this.map.forces])
    this.chart.map=this.map
    if(rebuild&&terrain!==this.lastTerrain){
      const previousBound=this.chart.bound
      this.chart.rebuild()
      if(this.chart.bound!==previousBound){
        this.cursor=null;this.zoom=1;this.vx=this.vz=0;this.displayedZoom=null
        this.scale=Math.min(this.scale,maxScale(this.tool,this.chart.bound))
        this.setView()
      }else if(this.chart.wide&&this.zoom>1)this.chart.editViewport(this.zoom,this.vx,this.vz,false)
    }
    this.chart.canvas.setAttribute('aria-label',`Mission map, ${2*this.chart.bound} m square`)
    if(!this.status||objects!==this.lastObjects)this.status=mapStatus(this.map)
    this.lastTerrain=terrain;this.lastObjects=objects
    this.breakpoint=this.status.point||null
    fieldName('name').value=this.map.name
    button('redo').disabled=!this.state.future.length
    fieldName('count').textContent=`${this.map.items.length} objects`
    fieldName('enemies').textContent=`${this.map.items.filter(o=>actors.includes(o.k)).length} / ${MAX_GUARDS}`
    const {ok,message,point}=this.status
    const check=fieldName('check')
    check.className=ok?'valid':'invalid'
    check.innerHTML=`<div class="row">${statusIcon(ok)}<h3>${ok?'Routes clear':'Route blocked'}</h3></div>
      <p>${esc(message)}</p>${point?btn('Locate · '+gridName(point,this.chart.bound),'ed-locate','pin','slim wide'):''}`
    this.snapshot()
    this.inspect()
    this.draw()
  }
  snapshot(){
    const ok=write(this.draftKey,this.map,editorFields)
    const stored=this.app.library.some((o,i)=>i>0&&o.name===this.map.name&&editorJSON(o)===editorJSON(this.map))
    const el=fieldName('persist')
    el.classList.toggle('sea',stored)
    el.textContent=stored?'Saved in your mission list':ok?'Local draft · Save to play later':'Temporary draft · Export before closing'
  }
  scroll(inward,e){
    if(this.drag||this.modal)return
    // Wheel bursts transform the canvas, but the frame stays put.
    const r=this.wheelRect??=this.frame.getBoundingClientRect()
    const u=e?.clientX==null?.5:(e.clientX-r.left)/r.width
    const v=e?.clientY==null?.5:(e.clientY-r.top)/r.height
    this.zoomAt(this.zoom*(inward?1.25:.8),u,v)
    this.cursor=this.snapPoint(this.mapPoint(u,v))
    this.requestDraw()
  }
  hints(){
    const active=this.app.pad
    if(active===this.hadPad)return
    this.hadPad=active
    const {settings:s}=this.app,h=(id,old)=>promptFor(s,id,active,old)
    const list=active?[[h('navUp navDown navLeft navRight confirm','D-pad / A'),'Tools'],[padLayout(s).scroll,'Cursor'],
      [h('editTool','RT'),'Place / drag'],[h('editPick','LT'),'Select'],[h('zoomOut zoomIn','LB / RB'),'Zoom'],
      [h('rotate','Y'),'Rotate'],[h('undo','X'),'Undo'],[h('back','B'),'Back']]:
      [[h('select','V'),'Select'],[h('erase','X'),'Erase'],[h('rotate','R'),'Rotate'],[h('smaller larger','[ ]'),'Resize'],
        [h('editScrollIn editScrollOut','Wheel'),'Zoom'],['Right drag','Pan'],[h('undo','Ctrl + Z'),'Undo']]
    fieldName('hints').innerHTML=list.map(([a,b])=>`<span class="hint">${key(a)} ${b}</span>`).join('')
  }
  inspect(){
    const k=this.kind,o=objectAt(this.map,this.sel),selected=!!this.sel
    const nav=$('#ed-props .nav')?.dataset.do
    const title=toolName(k)
    const rot=o?.r??this.rotation,scale=o?.s??this.scale
    const note=this.map.collectIntel&&k==='prisoner'?'Inactive in intel missions. Stored for rescue play.':
      this.map.collectIntel&&k==='extract'?'Copy all three files, then keep a leader here for 1.5 seconds.':
      this.map.collectIntel&&k==='desk'&&selected?(o?.code?'Case '+o.code+' · Leave 1.5 m clear in front. Rotate to move its search point.':'Decorative case. The first three are active.'):
      selected?(k==='road'?'Drag a point to move it. Select an end to extend the trail or a segment to add a bend.':k==='patrol'?'Drag the triangle or its destination ring to set this patrol’s route.':tips[k]):tips[k]
    const titleTag=selected?'Selected':features[k]?'Paint terrain':singles.includes(k)?'Move marker':k==='select'||k==='erase'?'Tool':'Place object'
    let prompt=''
    if(!selected){
      if(features[k])prompt='Drag to paint. Release to update contours.'
      else if(k==='patrol')prompt=this.draft?'Choose the patrol endpoint.':'Choose the patrol start.'
      else if(k==='road')prompt=this.draft?'Choose the next point.':'Choose the first point.'
      else if(singles.includes(k))prompt='Choose the new location.'
      else if(k!=='select'&&k!=='erase')prompt=this.app.pad?'Use '+this.app.input.label('editTool',true,true)+' on the map to place.':brush(k)?'Click or drag on the map.':'Click the map to place.'
    }else if(o&&!this.app.pad&&k!=='patrol'&&k!=='road'){
      prompt='Drag or use '+promptFor(this.app.settings,'navUp navDown navLeft navRight',false,'the arrow keys')+'.'
    }
    const point=this.sel?.end?o.to:o
    const coord=point?`${this.sel?.end?'End · ':''}${gridName(point,this.chart.bound)} · ${format(point.x)} / ${format(point.z)} m`:''
    const details=fieldTypes[k]?.[3]?size({k,r:rot,s:scale}):null
    const dimensions=features[k]?`${radius(scale)} m radius`:details?`${format(details.w)} × ${format(details.d)} m`:''
    let props=''
    if(rotatable(k))props+=`<div class="ed-prop-row">${btn('Rotate','ed-rotate','rotate','slim')}<span class="mono">${k==='guard'||k==='jeep'?direction[rot]:(rot*90)+'°'}</span></div>`
    if(k==='jeep')props+='<div class="ed-prop-row"><span>Fixed size</span><span class="ed-size">'+dimensions+'</span></div>'
    else if(scalable(k))props+=`<div class="ed-prop-row">
      <div class="row">${iconBtn('minus','ed-smaller','Smaller ('+this.app.input.label('smaller',false)+')',scale<=.5?'disabled':'')}
        <span class="mono">${Math.round(scale*100)}%</span>${iconBtn('plus','ed-larger','Larger ('+this.app.input.label('larger',false)+')',scale>=maxScale(k,this.chart.bound)?'disabled':'')}</div>
      <span class="ed-size">${dimensions}</span></div>`
    if(features[k])props+=btn('Preview terrain','ed-end','map','slim wide')
    if(k==='road'&&this.draft)props+=btn(this.trail!=null?'Finish trail':'Cancel','ed-end','check','slim wide')
    if(k==='patrol'&&this.draft)props+=btn('Cancel','ed-end','close','slim wide')
    if(selected){
      if(k==='road'){
        if(this.sel.node==null)props+=btn('Insert bend','ed-insert','plus','slim wide')
        if(this.sel.node!=null&&this.map.roads[this.sel.line].length>2)props+=btn('Remove point','ed-delete','minus','slim wide')
        props+=btn('Extend trail','ed-extend','route','slim wide')
        props+=btn('Delete trail','ed-delete-trail','bin','slim danger wide')
      }else if(!singles.includes(k)){
        props+=`<div class="ed-io">${btn('Copy','ed-copy','copy','slim')+btn('Delete','ed-delete','bin','slim danger')}</div>`
      }
    }
    fieldName('props').innerHTML=`<div class="cap">${titleTag}</div>
      <h2 class="row">${glyph(k,24)}${title}</h2>
      ${coord?`<div class="mono">${coord}</div>`:''}
      ${details?'<div id="ed-grounding"></div>':''}
      <p class="${selected&&prompt?'ed-detail':''}">${note}</p>${prompt?`<b class="orange">${prompt}</b>`:''}
      ${props?`<div class="ed-controls">${props}</div>`:''}`
    for(const el of $$('.ed-tool'))pressed(el,el.dataset.kind===this.tool)
    if(nav&&this.app.pad){
      const el=$('#ed-props [data-do="'+nav+'"]')
      if(el&&!el.disabled)el.classList.add('nav')
    }
    pressed(button('snap'),this.snap)
    button('undo').disabled=!this.state.past.length&&!this.draft
    this.canvas.dataset.mode=this.tool
    this.hints()
  }
  choose(k,sel=null){
    if(!features[k]||!features[this.tool])this.scale=1
    this.tool=k;this.sel=sel;this.draft=null;this.trail=null;this.drag=null
    this.fromStart=false;this.canvas.classList.remove('ed-panning')
    delete this.canvas.dataset.hover
    this.rotation=0
    this.inspect();this.draw()
  }
  get maxZoom(){return this.chart.wide?3*this.chart.bound/80:3}
  setView(){
    this.vx=clamp(this.vx,0,this.zoom-1);this.vz=clamp(this.vz,0,this.zoom-1)
    if(this.chart.wide){
      this.canvas.style.transform='none'
      this.viewDirty=true
      this.chart.editViewport(this.zoom,this.vx,this.vz,true)
      this.requestDraw()
      clearTimeout(this.sharpen)
      const chart=this.chart,view=chart.viewport
      if(view)this.sharpen=setTimeout(()=>{
        if(view!==chart.viewport||this.canvas!==chart.canvas||!this.canvas.isConnected)return
        view.fast=false;chart.editMap=null;this.viewDirty=true;this.requestDraw()
      },130)
    }else this.canvas.style.transform=`translate(${-this.vx*100}%,${-this.vz*100}%) scale(${this.zoom})`
    if(this.displayedZoom===this.zoom)return
    this.displayedZoom=this.zoom
    button('fit').textContent=Math.round(this.zoom*100)+'%'
    button('in').disabled=this.zoom>=this.maxZoom
    button('out').disabled=this.zoom<=1
  }
  zoomAt(z,u=.5,v=.5){
    const before=this.zoom
    this.zoom=clamp(z,1,this.maxZoom)
    this.vx=(this.vx+u)*this.zoom/before-u
    this.vz=(this.vz+v)*this.zoom/before-v
    this.setView()
  }
  snapPoint(p){return cursorAt(p,this.snap,this.chart.bound)}
  mapPoint(u,v){
    const b=this.chart.bound,span=2*b/this.zoom
    return pos((u+this.vx)*span-b,(v+this.vz)*span-b)
  }
  screenPoint(p){
    const b=this.chart.bound,s=this.zoom/(2*b)
    return {u:(p.x+b)*s-this.vx,v:(p.z+b)*s-this.vz}
  }
  locate(p,zoom){
    const b=this.chart.bound
    zoom=zoom==null?this.zoom:Math.max(zoom,b/80)
    this.zoom=zoom
    this.vx=(p.x+b)/(2*b)*zoom-.5;this.vz=(p.z+b)/(2*b)*zoom-.5
    this.setView()
  }

  // Keep every brush point and drag endpoint, but paint only the most
  // recent preview. A synchronous action (e.g. undo) supersedes it.
  requestDraw(){
    if(this.pendingPaint!=null)return
    this.pendingPaint=requestAnimationFrame(()=>{
      this.pendingPaint=null
      if(!this.canvas.isConnected)return
      if(!this.drag&&this.tool==='select'&&this.cursor){
        const hovered=this.at(this.cursor)
        const marker=hovered?.segment!=null?'line':hovered?'move':''
        if(this.canvas.dataset.hover!==marker)this.canvas.dataset.hover=marker
      }
      this.draw(true)
    })
  }
  groundInfo(o){
    const info=fieldName('grounding')
    if(info)groundInfo(info,this.kind,o,this.chart.terrain)
  }
  draw(pointerOnly=false){
    if(this.pendingPaint!=null){cancelAnimationFrame(this.pendingPaint);this.pendingPaint=null}
    this.wheelRect=null
    const {ctx:c,bound,viewport}=this.chart,{X:pixel,S}=viewport??this.chart
    const sel=this.sel,o=objectAt(this.map,sel)
    const raw=this.cursor,k=this.tool
    const p=raw&&k!=='select'&&k!=='erase'?this.snapPoint(raw):raw
    const dragging=this.drag?.type==='move'&&this.drag.moved
    const preview=p&&!features[k]&&!this.assetBrush&&k!=='select'&&k!=='erase'?item(k,p.x,p.z,this.rotation,this.scale):null
    const ghost=preview||dragging&&o?.k&&!sel.end&&o
    const cursor=dragging?this.drag.to:p&&(preview||features[k]||this.app.pad)?p:null
    this.groundInfo(dragging?{...o,...cursor}:preview||o)
    const q=dragging?cursor:p,readout=fieldName('pos')
    const text=q?`${gridName(q,bound)}   ${format(q.x)} / ${format(q.z)} m   ↑ ${round(this.chart.terrain.height(q.x,q.z))} m`:`${2*bound} × ${2*bound} m`
    if(readout.textContent!==text)readout.textContent=text
    if(pointerOnly&&!cursor&&!this.hadCursor&&!this.viewDirty)return
    this.viewDirty=false
    this.hadCursor=!!cursor
    this.chart.draw({edit:true,selected:o?.k?o:null,cursor,ghost,draft:this.draft})
    const circle=(q,r,color,fill=null)=>{
      c.beginPath();c.arc(pixel(q.x),pixel(q.z),r,0,Math.PI*2)
      if(fill){c.fillStyle=fill;c.fill()}
      c.strokeStyle=color;c.lineWidth=2.5;c.stroke()
    }
    const path=(points,color,width)=>{
      c.beginPath()
      for(const q of points)c.lineTo(pixel(q.x),pixel(q.z))
      c.lineWidth=width;c.strokeStyle=color;c.stroke()
    }
    if(sel?.line!=null){
      const line=this.map.roads[sel.line]
      path(line,GOLD,3.5)
      if(sel.segment!=null)path(line.slice(sel.segment-1,sel.segment+1),'#fff',5)
      line.forEach((q,j)=>circle(q,8,GOLD,j===sel.node?GOLD:'#10211e'))
      if(dragging){
        const i=sel.node
        path([line[i-1],cursor,line[i+1]].filter(Boolean),'#fff',2.5)
      }
    }
    if(o?.to){
      circle(o.to,11,GOLD)
      if(dragging)path([sel.end?o:o.to,cursor],GOLD,2)
    }
    if(this.draft)circle(this.draft,8,GOLD,'#261d13')
    if(ghost&&cursor){
      const {w,d}=size(ghost)
      if(ghost.k==='guard'){
        const a=ghost.r*Math.PI/2-Math.PI/2
        const x=pixel(cursor.x),y=pixel(cursor.z)
        c.fillStyle='#ff8a646b';c.beginPath();c.moveTo(x,y);c.arc(x,y,46,a-.82,a+.82);c.closePath();c.fill()
      }else if(ghost.k==='fir'||ghost.k==='bush'||ghost.k==='extract'){
        circle(cursor,ghost.k==='extract'?EXFIL*S:canopyRadius(ghost.k)*ghost.s*S,GOLD,'#74aa7955')
      }else if(ghost.k==='sign'){
        circle(cursor,4*ghost.s,GOLD)
      }else if(d>=.3&&w>=.3){
        c.strokeStyle=GOLD;c.lineWidth=2;c.strokeRect(pixel(cursor.x)-w*S/2,pixel(cursor.z)-d*S/2,w*S,d*S)
      }
    }
    if(features[k]){
      if(this.paintMap!==this.map){
        this.paintMap=this.map
        this.paintPage=paintLayer(this.map,bound+1)
      }
      let page=this.paintPage
      const d=this.drag
      if(d?.pending){
        if(!d.page){
          d.page=page.cloneNode()
          d.page.getContext('2d').drawImage(page,0,0)
        }
        page=d.page
        const layer=page.getContext('2d'),code=features[k]
        layer.fillStyle=colors[code]
        for(let i=0;i<d.pending.length;i+=3){
          const x=d.pending[i],y=d.pending[i+1],w=d.pending[i+2]
          if(code==='.')layer.clearRect(x,y,w,1)
          else layer.fillRect(x,y,w,1)
        }
        d.pending.length=0
      }
      // Blend the brush preview on smoothed walls. Turning smoothing off
      // reveals the exact two-metre marks for cell-by-cell corrections.
      c.save();c.globalAlpha=.53
      c.imageSmoothingEnabled=this.map.landform?.wallSmoothing!=='off'&&
        (k==='cliff'||k==='canyon'||this.map.landform&&this.map.terrainPaint?.some(run=>run[2]==='c'||run[2]==='y'))
      c.drawImage(page,-S,-S,2*S*page.width,2*S*page.height)
      c.restore()
      if(cursor)circle(cursor,radius(this.scale)*S,colors[features[k]])
    }else if(this.drag?.type==='brush')for(const q of this.drag.points)circle(q,canopyRadius(k)*this.scale*S,'#a2c297','#345b48cb')
    if(this.breakpoint)circle(this.breakpoint,24,FOE,'#c648303b')
  }
  at(p){
    const zoom=this.chart.viewport?.zoom??1
    const tolerance=clamp(16*this.chart.bound/(zoom*this.canvas.getBoundingClientRect().width),.85,this.chart.wide?10:2.9)
    if(this.sel?.line!=null){
      const line=this.map.roads[this.sel.line]
      const index=line.findIndex(q=>dist(q,p)<tolerance)
      if(index>=0)return {line:this.sel.line,node:index}
    }
    if(this.tool==='erase'){
      const underlying=hit(this.map,p,tolerance,true)
      if(underlying)return underlying
    }
    return hit(this.map,p,tolerance)
  }
  down(e){
    if(this.drag)return
    e.preventDefault()
    this.app.input?.device(false)
    this.canvas.focus({preventScroll:true})
    this.canvas.setPointerCapture(e.pointerId)
    if(e.button===2||e.button===1){
      this.drag={type:'pan',x:e.clientX,y:e.clientY,vx:this.vx,vz:this.vz,size:this.frame.getBoundingClientRect().width}
      this.canvas.classList.add('ed-panning')
      return
    }
    this.begin(this.chart.fromEvent(e))
  }
  startBrush(code,r,p){return terrainBrush(this.map,code,r,p)}
  begin(p){
    this.cursor=p
    const next=this.snapPoint(p)
    const k=this.tool
    if(k==='select'){
      const sel=this.at(p)
      this.sel=sel;this.inspect()
      const o=objectAt(this.map,sel)
      if(o)this.drag={type:'move',from:p,origin:sel.end?o.to:o,to:next,moved:false}
      else if(sel?.segment!=null)this.insertPoint=next
    }else if(k==='erase'){
      const sel=this.at(p)
      if(sel)this.change(m=>remove(m,sel))
    }else if(features[k])this.drag=this.startBrush(features[k],radius(this.scale),next)
    else if(brush(k))this.drag={type:'brush',points:[next]}
    else if(k==='patrol'||k==='road'){
      const start=this.draft
      if(!start)this.draft=next
      else if(k==='patrol'){
        if(this.change(m=>place(m,k,start,0,1,next)))this.draft=null
      }else if(dist(start,next)<.55&&this.trail!=null){this.choose('select',{line:this.trail,node:this.fromStart?0:this.map.roads[this.trail].length-1});return}
      else if(this.change(m=>addTrail(m,start,next,this.trail,this.fromStart))){
        this.trail??=this.map.roads.length-1
        this.draft=next
      }
      this.inspect()
    }else{
      const changed=this.change(m=>place(m,k,next,this.rotation,this.scale))
      if(changed&&singles.includes(k))this.choose('select',{index:this.map.items.findIndex(o=>o.k===k)})
    }
    this.draw()
  }
  dragged(e){
    const d=this.drag
    if(d?.type==='pan'){
      this.vx=d.vx+(d.x-e.clientX)/d.size;this.vz=d.vz+(d.y-e.clientY)/d.size
      if(Math.abs(d.x-e.clientX)+Math.abs(d.y-e.clientY)>3)d.moved=true
      this.setView()
      return
    }
    const r=this.canvas.getBoundingClientRect()
    if((d?.type==='brush'||d?.stroke)&&e.getCoalescedEvents){
      for(const sample of e.getCoalescedEvents())this.follow(this.chart.fromEvent(sample,r))
    }
    this.follow(this.chart.fromEvent(e,r))
    this.requestDraw()
  }
  follow(p){
    this.cursor=p
    const d=this.drag
    if(d?.type==='move'){
      if(dist(d.from,p)>.38/this.zoom)d.moved=true
      if(d.moved)d.to=this.snapPoint(pos(d.origin.x+p.x-d.from.x,d.origin.z+p.z-d.from.z))
    }
    if(d?.type==='brush'){
      if(d.cells){d.stroke(this.snapPoint(p));return}
      const q=this.snapPoint(p),spacing=(this.tool==='fir'?3.5:2.4)*this.scale
      if(d.points.every(o=>dist(o,q)>=spacing))d.points.push(q)
    }
  }
  up(e){
    if(this.drag&&this.drag.type!=='pan')this.follow(this.chart.fromEvent(e))
    if(this.canvas.hasPointerCapture(e.pointerId))this.canvas.releasePointerCapture(e.pointerId)
    this.finish()
  }
  finish(){
    const d=this.drag
    if(!d)return
    this.drag=null
    if(d.type==='pan'){
      this.canvas.classList.remove('ed-panning')
      if(!d.moved)this.choose('select')
      return
    }
    if(d.type==='move'&&d.moved&&this.change(m=>move(m,this.sel,d.to),true))return
    if(d.type==='brush'){
      const apply=d.apply??(m=>{for(const p of d.points)place(m,this.tool,p,0,this.scale)})
      if(this.change(apply))return
    }
    this.draw()
  }
  abortDrag(){
    this.drag=null;this.canvas.classList.remove('ed-panning');this.draw()
  }
  adjust(prop,delta){
    const rot=prop==='r',k=this.kind
    if(rot?!rotatable(k):!scalable(k))return
    const update=n=>rot?(n+delta+4)%4:clamp(features[k]?n+Math.sign(delta)/8:round(n+delta),.5,maxScale(k,this.chart.bound))
    if(this.sel)this.change(m=>{const o=objectAt(m,this.sel);o[prop]=update(o[prop])},true)
    else{
      if(rot)this.rotation=update(this.rotation)
      else this.scale=update(this.scale)
      this.inspect();this.draw()
    }
  }
  replace(next){
    this.reset();this.setView()
    if(!this.change(()=>next)){this.inspect();this.draw()}
  }
  doHistory(direction){
    if(direction==='undo'&&this.draft&&this.trail==null){
      this.draft=null;this.inspect();this.draw()
      return
    }
    if(!this.state[direction]())return
    this.drag=null;this.sel=null;this.draft=null;this.trail=null;this.fromStart=false
    this.canvas.classList.remove('ed-panning')
    this.refresh()
  }
  ready(){
    if(this.draft){toast('Finish the current trail or patrol before continuing.');return false}
    if(!this.status.ok){
      if(this.status.point)this.locate(this.status.point,2)
      toast(this.status.message,4500);return false
    }
    return true
  }
  export(){
    this.rename()
    if(!this.ready())return
    const name=this.map.name.replace(/[^\w.-]+/g,'-').replace(/^[.-]+|[.-]+$/g,'').toLowerCase()||'mission'
    const text=exportMission(this.map)
    download('ghost-commander-'+name+'.json',text)
    if(new Blob([text]).size>fileWarning)toast('Large JSON exported. Use an updated editor to open it.',5000)
  }
  import(input){
    const file=input.files?.[0]
    if(!file)return
    input.value=''
    if(file.size<=fileWarning)return this.readFile(file,input)
    // Only a local file chosen by the author can take this path. Ask
    // before reading any bytes. Co-op still has its own bounded manifest.
    this.pendingFile={file,input}
    this.dialog('Open large mission?',`
      <p>This file is ${Math.ceil(file.size/1024)} KiB. Files over 512 KiB may take time to load or exceed browser memory and storage. Keep the original file.</p>
      <div class="row wrap">${btn('Cancel','ed-close')+btn('Open file','ed-import-large','upload','primary')}</div>`)
  }
  async readFile(file,input){
    const before=this.map
    try{
      const map=importMap(await file.text())
      if(!input.isConnected||this.map!==before)return
      this.replace(map)
      toast(this.status.ok?'Imported. Save to add this map to your missions.':this.status.message)
    }catch(err){toast(err.message)}
  }
  dialog(title,body){
    const modal=fieldName('modal')
    this.modal=true
    this.currentFocus=document.activeElement
    for(const el of $('#screen').children)if(el!==modal)el.inert=true
    modal.hidden=false
    modal.innerHTML=`<div class="ed-dialog pane enters" role="dialog" aria-modal="true" aria-labelledby="ed-title">
      <div class="row between"><h2 id="ed-title">${esc(title)}</h2>${iconBtn('close','ed-close','Close')}</div>
      ${body}</div>`
    modal.onpointerdown=e=>{if(e.target===modal)this.close()}
    modal.querySelector('button').focus()
    if(this.app.pad)modal.querySelector('button').classList.add('nav')
  }
  close(){
    this.pendingFile=null
    const modal=fieldName('modal')
    this.modal=false;modal.hidden=true;modal.innerHTML=''
    for(const el of $('#screen').children)el.inert=false
    if(this.currentFocus?.isConnected)this.currentFocus.focus({preventScroll:true})
    this.currentFocus=null
  }
  syncLibrary(){
    // Another tab may have changed a mission. Revalidate the library only
    // if storage differs from our already checked copies.
    try{
      if(localStorage.getItem('ridgeline.maps')===editorJSON(this.app.library.slice(1)))return
    }catch{}
    this.app.reloadMaps()
  }
  openList(){
    this.syncLibrary()
    const list=this.app.library
    const enemies=m=>{
      const count=m.items.filter(o=>actors.includes(o.k)).length
      return `${count} ${count===1?'enemy':'enemies'}`
    }
    const rows=list.map((m,i)=>`<div class="ed-save-row">
      <button class="ed-load" data-do="ed-load" data-slot="${i}">
        ${ico(i?'map':'copy')}<span class="grow"><b>${esc(m.name)}</b>
        <span class="muted">${i?'Saved on this device':'Edit a copy of the original'} · ${enemies(m)}</span></span>
      </button>${i?iconBtn('bin','ed-forget','Delete saved map','data-slot="'+i+'"'):''}</div>`).join('')
    this.dialog('Open mission',`<div class="ed-saves">${rows}</div><p class="muted">Opening a mission replaces this draft. Undo restores it.</p>`)
  }
  save(mode='ask'){
    if(!this.ready())return
    const app=this.app
    this.syncLibrary()
    if(mode==='copy'||app.original.name.toLowerCase()===this.map.name.toLowerCase()){
      const name=uniqueName(this.map.name,app.library)
      this.change(m=>{m.name=name})
    }
    const maps=app.library.slice(1)
    const index=maps.findIndex(m=>m.name.toLowerCase()===this.map.name.toLowerCase())
    if(mode==='ask'&&index>=0&&editorJSON(this.map)!==editorJSON(maps[index])){
      this.dialog('Update saved mission?',`<p>You already have a saved mission named <b>${esc(maps[index].name)}</b>.</p>
        <div class="row wrap">${btn('Save a copy','ed-save-copy','copy')+btn('Update mission','ed-overwrite','save','primary')}</div>`)
      return
    }
    const saved=editableMap(this.map)
    if(index<0)maps.push(saved)
    else maps[index]=saved
    if(!write('maps',maps,editorFields)){toast('No browser storage available. Export a JSON file instead.');return}
    app.library=[app.original,...maps]
    app.choice=app.library.indexOf(saved)
    this.snapshot()
    toast('Mission saved. Select it in Solo or Online co-op.')
  }

  action(id,b){
    const slot=Number(b?.dataset.slot)
    const app=this.app
    switch(id){
      case 'ed-close':this.close();break
      case 'ed-tool':this.choose(b.dataset.kind);break
      case 'ed-new':{
        const m=emptyMap()
        m.name=uniqueName(m.name,[this.map,...app.library])
        this.replace(m);toast('New operation. Place enemies and cover on the map.');break
      }
      case 'ed-open':this.openList();break
      case 'ed-load':{
        const m=editableMap(app.library[slot])
        if(!slot){delete m.teamRescue;m.name=uniqueName(m.name,app.library)}
        this.close();this.replace(m);break
      }
      case 'ed-forget':{
        const saved=app.library[slot]
        if(!saved||!slot)break
        this.removing=saved
        this.dialog('Delete mission?',`<p>Remove <b>${esc(saved.name)}</b> from this device’s mission list? The current draft will stay open.</p>
          <div class="row">${btn('Cancel','ed-open')+btn('Delete mission','ed-confirm-delete','bin','danger')}</div>`)
        break
      }
      case 'ed-confirm-delete':{
        this.syncLibrary()
        const maps=app.library.slice(1),chosen=app.library[app.choice]
        const i=maps.findIndex(o=>editorJSON(o)===editorJSON(this.removing))
        if(i<0){toast('The saved copy has changed. Open the list again.');this.close();break}
        maps.splice(i,1)
        if(!write('maps',maps,editorFields)){toast('Could not update the mission list.');break}
        app.library=[app.original,...maps]
        app.choice=Math.max(0,maps.indexOf(chosen)+1)
        this.close();this.openList();this.snapshot();break
      }
      case 'ed-import':fieldName('file').click();break
      case 'ed-import-large':{
        if(!this.pendingFile)return
        const {file,input}=this.pendingFile
        this.close()
        this.readFile(file,input,true)
        break
      }
      case 'ed-export':this.export();break
      case 'ed-save':this.rename();this.save();break
      case 'ed-overwrite':this.close();this.save('replace');break
      case 'ed-save-copy':this.close();this.save('copy');break
      case 'ed-test':
        this.rename()
        if(this.ready()){app.playtest=true;app.visit('brief')}
        break
      case 'ed-undo':this.doHistory('undo');break
      case 'ed-redo':this.doHistory('redo');break
      case 'ed-in':this.zoomAt(this.zoom*1.25);break
      case 'ed-out':this.zoomAt(this.zoom*.8);break
      case 'ed-fit':this.zoomAt(1);break
      case 'ed-snap':this.snap=!this.snap;pressed(button('snap'),this.snap);this.draw();break
      case 'ed-locate':if(this.status.point)this.locate(this.status.point,2);break
      case 'ed-rotate':this.adjust('r',1);break
      case 'ed-smaller':this.adjust('s',-.1);break
      case 'ed-larger':this.adjust('s',.1);break
      case 'ed-delete':case 'ed-delete-trail':
        if(this.sel)this.change(m=>remove(m,this.sel,id==='ed-delete-trail'))
        break
      case 'ed-copy':{
        const o=objectAt(this.map,this.sel)
        if(!o?.k||singles.includes(o.k))break
        this.choose(o.k);this.rotation=o.r;this.scale=o.s
        this.inspect();this.draw();break
      }
      case 'ed-end':this.choose('select');break
      case 'ed-extend':{
        this.trail=this.sel.line
        this.fromStart=this.sel.node===0
        this.draft=this.map.roads[this.trail].at(this.fromStart?0:-1)
        this.sel=null;this.tool='road';this.inspect();this.draw()
        break
      }
      case 'ed-insert':{
        const {line,segment}=this.sel
        if(this.change(m=>insertBend(m,this.sel,this.insertPoint)))this.choose('select',{line,node:segment})
        break
      }
    }
  }
  modalNav(dir){
    const list=$$('#ed-modal button')
    const index=list.indexOf(document.activeElement)
    const next=list[(index+dir+list.length)%list.length]
    for(const el of list)el.classList.toggle('nav',el===next)
    next?.focus();next?.scrollIntoView({block:'nearest'})
  }
  key(e){
    if(this.modal){
      if(e.code.startsWith('Arrow')){
        e.preventDefault()
        this.modalNav(['ArrowLeft','ArrowUp'].includes(e.code)?-1:1)
      }else if(e.code==='Enter'||e.code==='NumpadEnter'){
        e.preventDefault();if(!e.repeat&&document.activeElement.closest('#ed-modal'))document.activeElement.click()
      }
      return true
    }
    const ctrl=e.ctrlKey||e.metaKey
    if(!ctrl&&this.sel&&e.code.startsWith('Arrow')&&(document.activeElement===this.canvas||document.activeElement===document.body)){
      const selected=objectAt(this.map,this.sel)
      if(selected){
        e.preventDefault()
        if(this.drag)return true
        const [dx,dz]=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]})[e.code]
        const o=this.sel.end?selected.to:selected,step=e.shiftKey?5:this.snap?1:.1
        const p=cursorAt(pos(o.x+dx*step,o.z+dz*step),false,this.chart.bound)
        if(this.change(m=>move(m,this.sel,p),true)&&this.zoom>1){
          const {u,v}=this.screenPoint(p)
          if(u<.04||u>.96||v<.04||v>.96)this.locate(p)
        }
        return true
      }
    }
    const id=ctrl?({KeyZ:e.shiftKey?'redo':'undo',KeyY:'redo',KeyS:'save'})[e.code]:
      ({KeyR:'rotate',KeyX:'erase',KeyV:'select',Delete:'delete',Backspace:'delete',
      BracketLeft:'smaller',BracketRight:'larger',Equal:'in',Minus:'out',Digit0:'fit',
      NumpadAdd:'in',NumpadSubtract:'out'})[e.code]
    if(!id)return false
    e.preventDefault()
    if(this.drag||e.repeat&&!['larger','smaller','in','out'].includes(id))return true
    if(id==='erase'||id==='select')this.choose(id)
    else this.action('ed-'+id)
    return true
  }
  // Follow the visible rows and columns rather than tabbing through every tool.
  navigate(dir){
    const list=$$('#screen button').filter(el=>!el.disabled&&el.offsetWidth>0&&el.offsetHeight>0)
    const active=list.find(el=>el.classList.contains('nav'))||$('.ed-tool[aria-pressed=true]')
    const a=active.getBoundingClientRect()
    const horizontal=dir===14||dir===15,sign=dir===14||dir===12?-1:1
    let best=Infinity,next=active
    for(const el of list){
      const r=el.getBoundingClientRect()
      const dx=r.x+(r.width-a.width)/2-a.x,dy=r.y+(r.height-a.height)/2-a.y
      const along=(horizontal?dx:dy)*sign,cross=Math.abs(horizontal?dy:dx)
      if(along<=3)continue
      const score=along+cross*2.5
      if(score<best){best=score;next=el}
    }
    for(const el of list)el.classList.toggle('nav',el===next)
    next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest'})
    this.app.sound.tick()
  }
  pad(axes,b,press,off,dt){
    if(this.app.pad!==this.hadPad){this.inspect();this.draw()}
    if(!this.app.pad)return false
    if(this.modal){
      if(press(1))this.close()
      else if(press(0)&&document.activeElement.closest('#ed-modal'))document.activeElement.click()
      else if(press(12)||press(14))this.modalNav(-1)
      else if(press(13)||press(15))this.modalNav(1)
      return true
    }
    if(press(1)&&(this.tool!=='select'||this.sel||this.drag)){this.choose('select');return true}
    if(press(1))return false
    if(press(0)&&!this.drag){
      const active=$('#screen button.nav:not(:disabled)')||$('.ed-tool[aria-pressed=true]')
      active.click()
      return true
    }
    const dir=b[12]||axes[1]<-.58?12:b[13]||axes[1]>.58?13:b[14]||axes[0]<-.58?14:b[15]||axes[0]>.58?15:0
    this.padWait=Math.max(0,this.padWait-dt)
    if(dir&&!this.drag&&(!this.padWait||dir!==this.padDir)){
      this.navigate(dir)
      this.padWait=dir===this.padDir?.14:.35
    }
    this.padDir=dir
    if(press(2)){this.doHistory('undo');return true}
    if(press(3)){this.adjust('r',1);return true}
    if(press(4)||press(5)){
      this.zoomAt(this.zoom*(press(4)?.8:1.25))
      if(this.cursor)this.locate(this.cursor)
      return true
    }
    const dx=axes[2],dz=axes[3]
    if(!this.cursor){this.cursor=this.mapPoint(.5,.5);this.draw()}
    if(dx||dz){
      const speed=67*dt*Math.max(1,this.chart.bound/80)/this.zoom
      const limit=this.chart.bound-1
      const p=pos(clamp(this.cursor.x+dx*speed,-limit,limit),clamp(this.cursor.z+dz*speed,-limit,limit))
      const {u,v}=this.screenPoint(p)
      if(u<.07||u>.93||v<.07||v>.93){
        this.vx+=u-clamp(u,.07,.93);this.vz+=v-clamp(v,.07,.93);this.setView()
      }
      this.follow(p);this.draw()
    }
    if(press(6)){
      this.insertPoint=this.snapPoint(this.cursor)
      this.choose('select',this.at(this.cursor));return true
    }
    if(press(7)){this.begin(this.cursor);return true}
    if(off(7)){this.finish();return true}
    return true
  }
}
