import {Editor as MissionEditor} from '../../ridgeline/src/editor.js'
import {editableMap,editorJSON,gridName,MapEdits,move,objectAt,uniqueName} from '../../ridgeline/src/editor-state.js'
import {actors,fieldTypes,pos,singles} from '../../ridgeline/src/world.js'
import {transferLimit} from '../../ridgeline/src/network.js'
import {depotMap,practiceMap} from '../../ridgeline/src/practice.js'
import demo from '../examples/switchback.json'
import hillside from '../examples/hillside-check.json'
import rimrock from '../examples/rimrock-pass.json'
import {$,$$,btn,download,esc,ico,iconBtn,key,toast} from '../../ridgeline/src/ui.js'
import {fileLimit,protectedLibrary,readMission} from './files.js'
import {Perspective} from './perspective.js'
import {thumbnail} from './thumbnails.js'
import {ASSET_QUALITY} from '../../ridgeline/src/asset-quality.js'
import {duplicate,normalize,toolKeywords} from './editing.js'
import {sculptBrush} from './terrain.js'
import {applyTerrain,terrainButton,terrainDialog,terrainInspector} from './terrain-panel.js'

function stored(key){
  try{return localStorage.getItem('ridgeline.'+key)}catch{return null}
}
const button=id=>$('[data-do="ed-'+id+'"]')
const focusCanvas=()=>($('#ed-overlay')||$('#ed-map')).focus({preventScroll:true})
const magnifier='<svg class="icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>'

// Keep the original mission editor in charge of placement, painting,
// history, storage, gamepad input and the full briefing/playtest loop.
export class Editor extends MissionEditor{
  constructor(app){
    super(app)
    this.lastDraft=stored('editorDraft')
    if(this.lastDraft===null)return
    try{
      const onNormalize=()=>{throw Error('The stored draft would change during import.')}
      this.state=new MapEdits(readMission(this.lastDraft,{draft:true,onNormalize}))
    }catch(e){
      // The base editor falls back to First Light and normally autosaves it
      // immediately. Keep the user's original bytes until explicitly replaced.
      this.draftWarning='Stored draft protected. '+e.message
      this.state=new MapEdits({...app.original,teamRescue:false,name:uniqueName(app.original.name,app.library)})
    }
  }
  refresh(rebuild){
    super.refresh(rebuild)
    if(this.map.version!==2)return
    // Files include the author's metadata. The co-op manifest only
    // carries the validated runtime data, measured in UTF-16 code units.
    const bytes=new Blob([editorJSON(this.map)]).size
    if(bytes<=transferLimit(this.map))return
    const warning=bytes>fileLimit?'Over 512 KiB. Reduce manual edits or file data to export.':
      JSON.stringify(this.map).length>transferLimit(this.map)?'Too large for co-op. Reduce terrain edits to share online.':''
    if(warning)$('#ed-check').insertAdjacentHTML('beforeend','<small class="orange" role="status">'+warning+'</small>')
  }
  snapshot(){
    if(!this.draftWarning&&stored('editorDraft')!==this.lastDraft){
      this.draftWarning='Another tab changed the draft. Autosave paused.'
    }
    if(this.draftWarning){
      const saved=this.app.library.slice(1).some(m=>m.name===this.map.name&&editorJSON(m)===editorJSON(this.map))
      const el=$('#ed-persist')
      el.classList.remove('sea')
      el.innerHTML=esc(this.draftWarning)+' '+(saved?'Mission saved.':'<button data-do="ed-backup-working">Download working draft</button>')+
        (stored('editorDraft')!==null?' · <button data-do="ed-backup-draft">Download stored draft</button>':'')
      return
    }
    super.snapshot()
    this.lastDraft=stored('editorDraft')
    const el=$('#ed-persist')
    if(!el.classList.contains('sea')&&this.lastDraft!==editorJSON(this.map)){
      el.insertAdjacentHTML('beforeend',' · <button data-do="ed-backup-working">Download working draft</button>')
    }
  }
  canWrite(){
    this.syncLibrary()
    if(!protectedLibrary(stored('maps'),this.app.library))return true
    this.dialog('Saved missions protected',`
      <p>Studio cannot safely rewrite every entry in this browser’s mission list. The list is unchanged. Use Export to keep your current mission as a playable JSON file.</p>
      ${btn('Download original list','ed-backup-library','download','slim wide')}`)
    return false
  }
  save(mode='ask'){
    if(!this.canWrite())return
    // A second tab can save the same name during the confirmation dialog.
    const target=this.app.library.slice(1).find(m=>m.name.toLowerCase()===this.map.name.toLowerCase())
    const revision=target&&editorJSON(target)
    if(mode==='replace'&&this.updating!==revision){
      this.dialog('Mission changed',`
        <p>The saved mission changed while you were deciding. Keep both copies or cancel and reopen the updated mission.</p>
        <div class="row wrap">${btn('Cancel','ed-close')}${btn('Save a copy','ed-save-copy','copy','primary')}</div>`)
      return
    }
    this.updating=mode==='ask'?revision:null
    super.save(mode)
  }
  async import(input){
    const file=input.files?.[0]
    if(!file)return
    input.value=''
    const before=this.map
    try{
      if(file.size>fileLimit)throw Error('Ghost Commander imports missions up to 512 KiB.')
      const data=await file.arrayBuffer()
      if(!input.isConnected||this.map!==before)return
      let text,normalized=false
      try{text=new TextDecoder('utf-8',{fatal:true}).decode(data)}
      catch{throw Error('Save this mission as UTF-8 JSON before importing it.')}
      const map=readMission(text,{onNormalize:()=>{normalized=true}})
      if(normalized){
        this.pendingImport=map
        this.dialog('Open a compatible copy?',`
          <p>Commander trims mission names to 32 characters and rounds coordinates and scale to two decimals. This file needs those changes. Keep the original file for its exact values.</p>
          <div class="row wrap">${btn('Cancel','ed-close')}${btn('Open copy','ed-open-copy','copy','primary')}</div>`)
      }else this.loadImport(map)
    }catch(e){toast(e.message,6000)}
  }
  loadImport(map){
    this.replace(map)
    const custom=editorJSON(map)!==JSON.stringify(map)
    toast(!this.status.ok?this.status.message:custom?'Imported. Extra fields stay in the file. Only supported mission features run in play.':'Imported. Save to add this map to your missions.',4500)
  }
  reset(){
    super.reset()
    this.savedPose=null
    this.strokeFocus=null
    this.view?.reset()
    this.cache?.dispose();this.cache=null
  }
  show(){
    super.show()
    this.libraryTools()
    button('new').insertAdjacentHTML('beforebegin',iconBtn('key','ed-help','Controls and play guide (?)'))
    $('.ed-map-tools .row').insertAdjacentHTML('afterend',`
      <div class="ed-modes" role="group" aria-label="Editing view">
        <button data-do="ed-map" aria-label="Overhead map" aria-pressed="true" title="Overhead map (2)">${ico('map',17)} Map</button>
        <button data-do="ed-3d" aria-label="3D view" aria-pressed="false" title="Edit in perspective (3)">${ico('cube',18)} 3D</button>
      </div>`)
    this.canvas.ondblclick=()=>{
      if(this.sel&&this.tool==='select')this.focusSelection()
    }
    if(this.restore3D)this.switchView(true)
    this.restore3D=false
    $('#screen').onkeydown=e=>{
      if(this.app.screen!=='editor'||this.modal)return
      // Commander reserves Command for the browser. On Mac handle just
      // the editor shortcuts while the editor itself has keyboard focus.
      if(e.metaKey&&!e.target.matches('input,select,textarea'))this.key(e)
    }
  }
  switchView(on){
    if(on===!!this.view)return
    if(this.drag)this.abortDrag()
    cancelAnimationFrame(this.pendingPaint);this.pendingPaint=null
    this.cursor=null
    this.hadPad=null
    this.displayedZoom=null
    $('.ed-workspace').classList.toggle('ed-3d',on)
    this.chart.canvas.hidden=on
    if(on){
      if(!Object.hasOwn(fieldTypes,this.tool)&&!['select','erase'].includes(this.tool))this.choose('select')
      try{
        const view=this.view=this.cache??new Perspective(this,this.savedPose)
        if(this.cache){this.cache=null;view.resume()}
        this.canvas=view.canvas
        this.bindView(view)
        const point=this.selectedPoint()
        if(point&&!this.restore3D)view.framePoint(point)
        else if(this.chart.wide&&!this.restore3D&&this.strokeFocus){
          view.pose.x=view.within(this.strokeFocus.x)
          view.pose.z=view.within(this.strokeFocus.z)
        }
        this.strokeFocus=null
        view.update()
      }catch(e){this.fallback(e);return}
    }else this.releaseView()
    button('fit').title=on?'Reset 3D view (0)':'Fit map (0)'
    button('map').setAttribute('aria-pressed',String(!on))
    button('3d').setAttribute('aria-pressed',String(on))
    for(const b of $$('.ed-library [data-group=Paint] button'))b.title=on?'Switch to the map to paint terrain':b.dataset.tip
    this.setView();this.inspect();this.draw()
    focusCanvas()
  }
  releaseView(keep=true){
    if(this.view){
      this.savedPose=this.view.pose
      if(keep){this.view.suspend();this.cache=this.view}
      else this.view.dispose()
      this.view=null
    }
    this.canvas=this.chart.canvas
  }
  fallback(error){
    console.warn('Perspective editor:',error)
    if(this.view){this.switchView(false);this.cache?.dispose();this.cache=null}
    else{
      this.frame.querySelector('.ed-perspective')?.remove()
      this.canvas.hidden=false
      $('.ed-workspace').classList.remove('ed-3d')
    }
    toast('3D view could not start. Your draft is still available on the map.',6000)
  }
  bindView(view){
    const canvas=view.canvas
    canvas.onpointerdown=e=>{
      if(this.drag||!e.isPrimary)return
      e.preventDefault()
      this.app.input.device(false)
      canvas.focus({preventScroll:true})
      canvas.setPointerCapture(e.pointerId)
      const camera=orbit=>{
        this.cursor=null
        this.drag={type:'camera',orbit,x:e.clientX,y:e.clientY,pose:{...view.pose}}
        canvas.classList.add('ed-panning')
      }
      if(e.button===2||e.button===1){camera(e.button===2&&!e.shiftKey);return}
      const p=view.pointer(e,this.tool==='select'||this.tool==='erase')
      if(this.tool==='select'&&!p?.picked){
        camera(false)
        return
      }
      if(p)this.begin(p)
    }
    canvas.onpointermove=e=>{
      if(!e.isPrimary)return
      if(this.drag?.type==='camera'){view.navigate(this.drag,e);return}
      const p=view.pointer(e,!this.drag&&(this.tool==='select'||this.tool==='erase'))
      if(p)this.follow(p)
      else this.cursor=null
      canvas.dataset.hover=p?.picked&&this.tool==='select'?'move':''
      view.request()
    }
    canvas.onpointerup=e=>{
      if(!e.isPrimary)return
      if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
      if(this.drag?.type==='camera'){
        const {moved}=this.drag
        this.drag=null;canvas.classList.remove('ed-panning')
        if(!moved)this.choose('select')
        view.update()
        return
      }
      if(this.drag){
        const p=view.pointer(e)
        if(p)this.follow(p)
        this.finish()
      }
    }
    canvas.onpointercancel=()=>this.abortDrag()
    canvas.onpointerleave=()=>{if(!this.drag){this.cursor=null;view.request()}}
    canvas.ondblclick=()=>{if(this.tool==='select')this.focusSelection()}
    canvas.onwheel=e=>{
      if(e.ctrlKey)return
      e.preventDefault()
      if(!this.drag){this.cursor=null;view.zoom(e.deltaY>0?.82:1/.82,e)}
    }
  }
  abortDrag(){
    if(this.drag?.type==='camera')this.view.update()
    super.abortDrag()
  }
  draw(pointerOnly=false){
    if(this.view){this.view.request();return}
    super.draw(pointerOnly)
  }
  at(p){return this.view?p.picked:super.at(p)}
  startBrush(code,r,p){return sculptBrush(this.map,code,r,p,this.gradeStep)}
  finish(){
    // On large maps the last grade can be a kilometre from the camera.
    // Move the focus only after committing a stroke. Keep orbit and zoom.
    const focus=this.drag?.cells&&this.cursor&&this.snapPoint(this.cursor)
    const before=this.map
    super.finish()
    if(focus&&before!==this.map)this.strokeFocus=focus
  }
  setView(){
    if(this.view)this.viewTools()
    else super.setView()
  }
  viewTools(){
    const percent=this.view.percent
    if(this.displayedZoom===percent)return
    this.displayedZoom=percent
    button('fit').textContent=percent+'%'
    button('in').disabled=this.view.pose.distance<=6
    button('out').disabled=this.view.pose.distance>=260
  }
  locate(p,zoom){
    if(!this.view)return super.locate(p,zoom)
    // Only explicit focus requests should change the perspective distance.
    // The base class can also call locate when p leaves the hidden 2D map.
    if(zoom!==undefined)this.view.framePoint(p)
    else this.view.reveal(p)
  }
  hints(){
    if(!this.view||this.app.pad){super.hints();return}
    if(this.hadPad===false)return
    this.hadPad=false
    $('#ed-hints').innerHTML=[['V','Select'],['Right drag','Orbit'],['WASD','Pan'],['Wheel','Zoom'],['F','Frame'],['R','Rotate'],['[ ]','Resize']]
      .map(([a,b])=>`<span class="hint">${key(a)} ${b}</span>`).join('')
  }
  pad(...args){
    if(this.app.pad&&this.view)this.switchView(false)
    return super.pad(...args)
  }
  libraryTools(){
    const panel=$('.ed-palette'),sections=$$('.ed-palette section')
    panel.insertAdjacentHTML('beforeend',`
      ${terrainButton()}
      <label class="ed-quality">Asset quality
        <select id="ed-quality" data-opt="assetQuality" title="Models and materials in the library, 3D view and playtest">
          ${Object.entries(ASSET_QUALITY).map(([v,label])=>`<option value="${v}" ${this.app.settings.assetQuality===v?'selected':''}>${label}</option>`).join('')}
        </select>
      </label>
      <div class="ed-search">${magnifier}
        <input id="ed-search" type="search" aria-label="Search tools and assets" placeholder="Search assets" autocomplete="off">
        <kbd>/</kbd>
      </div>
      <div class="ed-categories" role="group" aria-label="Tool categories">
        ${['All','Assets','Markers','Paint'].map(label=>`<button data-do="ed-filter" data-filter="${label}" aria-pressed="${label==='All'}">${label}</button>`).join('')}
      </div>
      <div class="ed-library"></div>
      <p id="ed-empty" role="status" hidden>No matches. Try a name or category.</p>`)
    const list=$('.ed-library'),search=$('#ed-search')
    terrainInspector(this)
    const brushes=panel.querySelector('[data-kind=hill]').parentNode
    for(const k of ['basin','cliff','canyon','flat','smooth','raise','lower','unpaint'])
      brushes.append(brushes.querySelector('[data-kind='+k+']'))
    const vehicles=panel.querySelector('[data-kind=truck]').closest('section')
    vehicles.querySelector('.ed-tools').append(panel.querySelector('[data-kind=crate]'))
    vehicles.querySelector('.cap').textContent='Vehicles & cargo'
    const previews=[]
    for(const group of sections){
      const title=group.querySelector('.cap').firstChild.textContent
      const first=group.querySelector('button').dataset.kind
      group.dataset.group=!fieldTypes[first]?'Paint':fieldTypes[first][3]?'Assets':'Markers'
      for(const b of group.querySelectorAll('.ed-tool')){
        const k=b.dataset.kind
        b.dataset.keywords=toolKeywords(k,b.textContent,title)
        if(group.dataset.group==='Paint')b.dataset.keywords+=' '+normalize(b.title)
        if(group.dataset.group==='Paint')b.dataset.tip=b.title
        if(fieldTypes[k]?.[3])previews.push(b)
      }
    }
    // The first search result, Tab order and visible order should agree.
    for(const category of ['Assets','Markers','Paint'])list.append(...sections.filter(g=>g.dataset.group===category))
    // Keep startup responsive. The original glyph stays usable while a
    // decorative preview is waiting for its frame.
    const refreshPreviews=()=>{
      cancelAnimationFrame(this.previewFrame)
      this.previewQueue=previews.slice()
      this.previewFrame=requestAnimationFrame(preview)
    }
    const preview=()=>{
      if(!panel.isConnected)return
      const start=performance.now()
      do{
        const b=this.previewQueue.shift()
        b.querySelector('svg,canvas,img').replaceWith(thumbnail(b.dataset.kind,0,this.app.settings.assetQuality))
      }while(this.previewQueue.length&&performance.now()-start<6)
      if(this.previewQueue.length)this.previewFrame=requestAnimationFrame(preview)
    }
    refreshPreviews()
    $('#ed-quality').onchange=e=>{
      this.app.settings.assetQuality=e.target.value
      this.app.persist('assetQuality')
      refreshPreviews()
      this.view?.update()
      this.inspect()
    }
    search.oninput=()=>this.filterTools('All')
    search.onkeydown=e=>{
      if(e.code==='Escape'){
        e.preventDefault();e.stopPropagation()
        search.value='';search.oninput();focusCanvas()
      }else if(e.key==='Enter'){
        e.preventDefault()
        const b=list.querySelector('section:not([hidden]) button:not([hidden])')
        if(b){b.click();focusCanvas()}
      }
    }
  }
  filterTools(category){
    const tokens=normalize($('#ed-search').value).split(/\s+/)
    for(const b of $$('.ed-categories button'))b.setAttribute('aria-pressed',String(b.dataset.filter===category))
    for(const b of $$('.ed-library .ed-tool'))b.hidden=!tokens.every(q=>b.dataset.keywords.includes(q))
    const groups=$$('.ed-library section')
    for(const g of groups)g.hidden=(category!=='All'&&g.dataset.group!==category)||!g.querySelector('button:not([hidden])')
    $('#ed-empty').hidden=groups.some(g=>!g.hidden)
    $('.ed-library').scrollTop=0
  }
  inspect(){
    // Keep both position fields mounted during a change so Tab, clicking
    // another property and drag selection all complete normally.
    if(this.typing){
      button('undo').disabled=!this.state.past.length
      this.readPosition()
      return
    }
    super.inspect()
    terrainInspector(this)
    const panel=$('#ed-props'),sel=this.sel,o=objectAt(this.map,sel)
    if(!sel&&this.tool==='select'){
      panel.insertAdjacentHTML('beforeend',`
        <div class="ed-jump">
          <div class="cap">Mission markers</div>
          ${singles.map(k=>{
            const p=this.map.items.find(o=>o.k===k)
            const glyph=$('[data-kind="'+k+'"] svg').outerHTML
            return `<button data-do="ed-jump" data-marker="${k}" title="Select and locate ${fieldTypes[k][0]}">
              ${glyph}<span>${fieldTypes[k][0]}</span><span class="mono">${gridName(p,this.chart.bound)}</span>${ico('target',16)}</button>`
          }).join('')}
        </div>
        <label class="ed-seed" title="Controls scenery and foliage variation. Change the ground seed in Terrain.">
          Scenery seed <input id="ed-seed" type="number" min="0" max="4294967295" step="1" required value="${this.map.seed}">
        </label>`)
      this.numberField($('#ed-seed'),()=>this.map.seed,(m,n)=>{m.seed=n})
      return
    }
    panel.querySelector('.cap').insertAdjacentHTML('beforeend',iconBtn('close','ed-deselect','Return to Select (V)'))
    if(fieldTypes[this.kind]?.[3]){
      const title=panel.querySelector('h2')
      title.classList.add('ed-asset-name')
      title.querySelector('svg').replaceWith(thumbnail(this.kind,o?.r??this.rotation,this.app.settings.assetQuality))
    }
    if(o){
      const bound=this.chart.bound+(sel.line!=null?16:-1)
      panel.querySelector('.mono').outerHTML=`<div class="ed-transform">
        <div class="ed-position">
          ${['x','z'].map(axis=>`<label>${axis.toUpperCase()}<input id="ed-${axis}" aria-label="${axis.toUpperCase()} position in metres" type="number" required step="0.01" min="-${bound}" max="${bound}"></label>`).join('')}
          ${iconBtn('target','ed-focus','Frame selection (F)')}
        </div>
        <div id="ed-ground" class="mono"></div>
      </div>`
      this.readPosition()
      for(const axis of ['x','z']){
        this.numberField($('#ed-'+axis),()=>this.selectedPoint()[axis],(m,n)=>{
          const {x,z}=this.selectedPoint()
          move(m,sel,{...pos(x,z),[axis]:n})
        })
      }
    }
    if(o?.k&&!singles.includes(o.k)){
      const copy=button('copy')
      copy.title='Use this type, size and rotation for more placements'
      copy.querySelector('span').textContent='Stamp'
      copy.parentNode.insertAdjacentHTML('beforebegin',btn('Duplicate','ed-duplicate','copy','slim wide','title="Duplicate selection (Ctrl + D)"'))
    }
  }
  numberField(field,read,update){
    field.onchange=()=>{
      const value=field.valueAsNumber
      if(!field.checkValidity()){
        toast(field.validationMessage);field.value=read()
        return
      }
      this.typing=true
      try{this.change(m=>update(m,value),true)}
      finally{this.typing=false}
      field.value=read()
    }
    field.onkeydown=e=>{
      if(e.key==='Escape'||e.key==='Enter'||(e.ctrlKey||e.metaKey)&&e.code==='KeyS'){
        e.stopPropagation();e.preventDefault()
        if(e.key==='Escape')field.value=read()
        focusCanvas()
        if(e.code==='KeyS')this.action('ed-save')
      }
    }
  }
  selectedPoint(){
    const o=objectAt(this.map,this.sel)
    return this.sel?.end?o?.to:o
  }
  readPosition(){
    const p=this.selectedPoint()
    if(!p)return
    $('#ed-x').value=p.x;$('#ed-z').value=p.z
    $('#ed-ground').textContent=(this.sel.end?'End · ':'')+gridName(p,this.chart.bound)+' · Ground '+this.chart.terrain.height(p.x,p.z).toFixed(2)+' m'
  }
  focusSelection(){
    const p=this.selectedPoint()
    if(!p)return
    this.locate(p,Math.max(2,this.zoom))
    this.cursor=null;this.draw();focusCanvas()
  }
  help(){
    this.dialog('Studio controls',`
      <div class="ed-help">
        <p>Choose a tool and click the ground to place it. Use <kbd>V</kbd> to select, drag to move, or type an exact X and Z. Press <kbd>Esc</kbd> to cancel. Each drag is one undo step.</p>
        <dl>
          <dt>Map · 2</dt><dd>Scroll to zoom. Right-drag to pan. Painting tools switch here.</dd>
          <dt>3D · 3</dt><dd>Right-drag to orbit. Middle-drag or use WASD to pan. Click the small map to jump. H toggles guides.</dd>
          <dt>F · 0</dt><dd>Frame selection · reset view</dd>
          <dt>R · [ ]</dt><dd>Rotate · resize</dd>
          <dt>/ · X</dt><dd>Search tools · erase</dd>
          <dt>Ctrl + D</dt><dd>Duplicate selection</dd>
          <dt>Ctrl + Z</dt><dd>Undo · add Shift to redo</dd>
          <dt>Ctrl + S</dt><dd>Save to this browser</dd>
        </dl>
        <p><b>Terrain</b> sets the field size, base, seed and relief. In Paint, draw a Cliff or Canyon, then use Smooth to soften the ground or Flat to level a site at the starting height. Teal shows manual grades. Unpaint restores the base.</p>
        <p><b>Try a mission</b> with Open → Rimrock Pass for the 2 km canyon or Switchback for the alpine rescue. Choose Playtest → Deploy squad. Use Esc → Back to editor to continue editing.</p>
        <p><b>Play in Ghost Commander</b> with Save, then reload Commander on the same site and choose Solo mission. For a different device, Export here, then use Mission editor → Import → Save in Commander.</p>
      </div>`)
  }
  openList(){
    super.openList()
    const readable=new Set([0])
    if(protectedLibrary(stored('maps'),this.app.library,readable)){
      $('.ed-saves').insertAdjacentHTML('beforebegin',
        '<p class="orange">Some saved entries could not be safely loaded. The list is read-only. <button data-do="ed-backup-library">Download original list</button></p>')
      for(const b of $$('.ed-saves [data-do=ed-forget]'))b.disabled=true
      for(const b of $$('.ed-saves [data-do=ed-load]'))if(!readable.has(Number(b.dataset.slot))){
        b.disabled=true
        b.querySelector('.muted').textContent='Protected · download the original list'
      }
    }
    const original=this.app.original
    this.templates=[rimrock,demo,hillside,practiceMap(original),depotMap(original)]
    const descriptions=['Terrain demo · 2 km canyon, camp and hill town','Studio demo · Rescue below the radio tower','Grounding demo · Foundations and wheels on a slope','Practice · A short approach through the pines','Practice · A depot with two vehicles']
    const rows=this.templates.map((m,i)=>`<div class="ed-save-row">
      <button class="ed-load" data-do="ed-template" data-template="${i}">
        ${ico('copy')}<span class="grow"><b>${esc(m.name)}</b>
        <span class="muted">${descriptions[i]}</span></span>
      </button></div>`).join('')
    $('.ed-saves').insertAdjacentHTML('beforeend',rows)
  }
  action(id,b){
    switch(id){
      case 'ed-help':this.help();break
      case 'ed-terrain':terrainDialog(this);break
      case 'ed-generate':applyTerrain(this);break
      case 'ed-reroll':{
        const seed=$('#ed-terrain-seed')
        seed.value=Math.floor(Math.random()*4294967296)
        seed.dispatchEvent(new Event('input',{bubbles:true}))
        break
      }
      case 'ed-filter':$('#ed-search').value='';this.filterTools(b.dataset.filter);break
      case 'ed-open-copy':this.close();this.loadImport(this.pendingImport);this.pendingImport=null;break
      case 'ed-confirm-delete':if(this.canWrite())super.action(id,b);break
      case 'ed-backup-working':download('mission-backup.json',editorJSON(this.map,2));break
      case 'ed-backup-draft':case 'ed-backup-library':{
        const k=id==='ed-backup-draft'?'editorDraft':'maps',raw=stored(k)
        if(raw!==null)download('ghost-commander-'+k+'-backup.json',raw)
        else toast('That browser copy is no longer available.')
        break
      }
      case 'ed-map':this.switchView(false);break
      case 'ed-3d':this.switchView(true);break
      case 'ed-guides':this.view.toggleMarkers();break
      case 'ed-north':this.view.pose.yaw=0;this.view.update();break
      case 'ed-in':case 'ed-out':case 'ed-fit':
        if(!this.view)return super.action(id,b)
        this.cursor=null
        if(id==='ed-fit')this.view.reset()
        else this.view.zoom(id==='ed-in'?1.25:.8)
        break
      case 'ed-tool':{
        const k=b.dataset.kind
        if(this.view&&!['select','erase'].includes(k)&&!Object.hasOwn(fieldTypes,k)){
          const focus=this.view.pose
          this.switchView(false)
          if(this.chart.wide)this.locate(focus,this.zoom)
        }
        if(singles.includes(k)||actors.includes(k))this.view?.toggleMarkers(true)
        super.action(id,b);break
      }
      case 'ed-test':
        super.action(id,b)
        if(this.app.screen!=='editor'){
          this.cache?.dispose();this.cache=null
          if(this.view){this.restore3D=true;this.releaseView(false)}
        }
        break
      case 'ed-template':{
        const m=editableMap(this.templates[Number(b.dataset.template)])
        m.name=uniqueName(m.name,this.app.library)
        this.close();this.replace(m);break
      }
      case 'ed-deselect':this.choose('select');break
      case 'ed-focus':this.focusSelection();break
      case 'ed-jump':
        this.view?.toggleMarkers(true)
        this.choose('select',{index:this.map.items.findIndex(o=>o.k===b.dataset.marker)})
        this.focusSelection();break
      case 'ed-duplicate':{
        const o=objectAt(this.map,this.sel)
        if(!o?.k||singles.includes(o.k))return
        if(this.change(m=>duplicate(m,this.sel.index))){
          this.choose('select',{index:this.map.items.length-1})
          if(this.view)this.view.reveal(this.selectedPoint(),true)
          else if(this.zoom>1)this.locate(this.selectedPoint())
          focusCanvas()
        }
        break
      }
      default:return super.action(id,b)
    }
  }
  key(e){
    if(this.modal)return super.key(e)
    const ctrl=e.ctrlKey||e.metaKey
    if(!ctrl){
      const view=this.view
      if(e.code==='Digit2'||e.code==='Digit3'){
        e.preventDefault()
        if(!e.repeat&&!this.drag)this.switchView(e.code==='Digit3')
        return true
      }
      const move={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]}[e.code]
      if(view&&(move||e.code==='KeyH')){
        e.preventDefault()
        if(this.drag)return true
        if(move){
          const step=view.pose.distance*(e.shiftKey?.17:.055)
          view.pan(move[0]*step,move[1]*step)
          this.cursor=null;view.update()
        }else if(!e.repeat)view.toggleMarkers()
        return true
      }
    }
    if(ctrl&&e.code==='KeyD'||!ctrl&&['KeyF','Slash'].includes(e.code)){
      e.preventDefault()
      if(!this.drag&&!e.repeat){
        if(ctrl)this.action('ed-duplicate')
        else if(e.code==='KeyF')this.focusSelection()
        else if(e.shiftKey)this.help()
        else{$('#ed-search').focus();$('#ed-search').select()}
      }
      return true
    }
    const handled=super.key(e)
    if(handled&&this.view&&e.code.startsWith('Arrow'))this.view.reveal(this.selectedPoint())
    return handled
  }
}
