import {promptFor} from '../../ridgeline/src/bindings.js'
import {Editor as MissionEditor} from '../../ridgeline/src/editor.js'
import {editableMap,editorJSON,gridName,MapEdits,move,objectAt,uniqueName} from '../../ridgeline/src/editor-state.js'
import {actors,fieldTypes,pos,singles} from '../../ridgeline/src/world.js'
import {europeanForm} from '../../ridgeline/src/europe-types.js'
import {isTheaterProp} from '../../ridgeline/src/theater.js'
import {packButton} from './pack-controls.js'
import {isFoundation} from '../../ridgeline/src/foundations.js'
import {depotMap,practiceMap} from '../../ridgeline/src/practice.js'
import demo from '../examples/switchback.json'
import hillside from '../examples/hillside-check.json'
import rimrock from '../examples/rimrock-pass.json'
import hollow from '../examples/pine-hollow.json'
import lantern from '../examples/lantern-pass.json'
import fallow from '../examples/fallow-mill.json'
import ashDistrict from '../examples/ash-crossing-district/jeeps/ash-crossing-district-jeeps.json'
import timber from '../examples/timber-line.json'
import divide from '../examples/high-divide.json'
import tram from '../examples/last-tram.json'
import salt from '../examples/salt-yard.json'
import foundry from '../examples/foundry-row.json'
import hollowGrove from '../examples/green-hollow.json'
import quay from '../examples/north-quay.json'
import belfry from '../examples/belfry-crossing.json'
import cinder from '../examples/cinder-lane.json'
import cinderInferno from '../../ridgeline/missions/cinder-inferno.json' with {type:'json'}
import relay from '../examples/relay-station.json'
import priorVillage from '../examples/canal-village/previous.json'
import originalVillage from '../examples/canal-village/original.json'
import canalVillage from '../examples/canal-village/canal-village.json'
import firstLightBasin from '../examples/first-light-basin/first-light-basin.json'
import karskaXL from '../examples/karska-basin-xl/karska-basin-xl.json'
import larkspurPass from '../examples/larkspur-pass/larkspur-pass.json'
import junction from '../examples/iron-junction.json'
import emberSquare from '../examples/inferno/ember-square.json'
import whiteQuay from '../examples/inferno/white-quay.json'
import lastBell from '../examples/inferno/last-bell.json'
import {$,$$,btn,download,esc,ico,iconBtn,key,toast} from '../../ridgeline/src/ui.js'
import {protectedLibrary,readMission,sharingNotice} from './files.js'
import {ForcePanel} from './force-panel.js'
import {forceGuides} from './force-guides.js'
import {BattlePanel} from './battle-panel.js'
import {battleGuides} from './battle-guides.js'
import {infernoMap} from '../../ridgeline/src/inferno/map.js'
import {EffectPanel} from './effect-panel.js'
import {effectGuides} from './effect-guides.js'
import {EffectLibrary} from './effect-library.js'
import {Perspective} from './perspective.js'
import {thumbnail} from './thumbnails.js'
import {ASSET_QUALITY} from '../../ridgeline/src/asset-quality.js'
import {assetGroups,duplicate,normalize,toolKeywords} from './editing.js'
import {assetStroke} from './asset-brush.js'
import {brushControls,brushGuides,warningControl,updateCount} from './asset-controls.js'
import {performanceButton,PerformancePanel} from './performance-panel.js'
import {OperationPanel,operationSummary} from './operation-panel.js'
import {operationsButton} from './operation-controls.js'
import {pickOperation} from './operation-guides.js'
import {extendable,extendSpan} from './sites.js'
import {siteGuides,siteInfo} from './site-guides.js'
import {populationBatch,removePopulation} from './population.js'
import {PopulationPanel,populateButton} from './population-panel.js'
import {FeaturePanel,featureButton} from './feature-panel.js'
import {enemyList,markerList,missionButton,MissionPanel,missionSummary,objectiveInfo,routeWithMarker} from './mission-panel.js'
import {levelBrush,sculptBrush} from './terrain.js'
import {applyTerrain,flatGuide,terrainButton,terrainDialog,terrainInspector} from './terrain-panel.js'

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
    // A link into the live pack must never displace an unfinished Studio draft.
    // Standalone editions already have their own storage namespace.
    const mission=document.documentElement.matches('[data-basin],[data-village],[data-karska-xl]')?
      null:new URLSearchParams(location.search).get('mission')
    const xlLink=mission==='karska-basin-xl',larkspurLink=mission==='larkspur-pass'
    super(app,xlLink||larkspurLink?'editorDraft.'+mission:undefined)
    this.lastDraft=stored(this.draftKey)
    const village=document.documentElement.hasAttribute('data-village')
    // Upgrade the untouched starter only. Personal drafts stay exactly
    // where their author left them, with the new map available in Open.
    const upgrade=village&&this.lastDraft!=null&&this.map.landform?.site==='canal-village'&&
      [originalVillage,priorVillage].some(starter=>editorJSON(this.map)===editorJSON(new MapEdits(starter).map))
    if(village&&(this.lastDraft===null||upgrade))this.state=new MapEdits(canalVillage)
    if(village&&this.map.landform?.site==='canal-village'){
      this.restore3D=true
      this.savedPose={x:0,z:6,yaw:.28,tilt:.75,distance:103}
    }
    if(document.documentElement.hasAttribute('data-basin')){
      if(this.lastDraft===null)this.state=new MapEdits(firstLightBasin)
      if(this.map.name===firstLightBasin.name){
        this.restore3D=true
        this.savedPose={x:-3,z:-12,yaw:-.24,tilt:.45,distance:78}
      }
    }
    if(xlLink||document.documentElement.hasAttribute('data-karska-xl')){
      if(this.lastDraft===null)this.state=new MapEdits(karskaXL)
      if(this.map.name===karskaXL.name){
        this.restore3D=true
        this.savedPose={x:299,z:300,yaw:-1.59,tilt:.14,distance:38}
      }
    }
    if(larkspurLink){
      if(this.lastDraft===null)this.state=new MapEdits(larkspurPass)
      if(this.map.name===larkspurPass.name){
        this.restore3D=true
        this.savedPose={x:-10,z:34,yaw:-.3,tilt:.32,distance:50}
      }
    }
    if(this.lastDraft===null||upgrade)return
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
    this.status=routeWithMarker(this.map,this.status)
    updateCount(this)
    missionSummary(this.map)
    operationSummary(this.map)
    if(this.status.operation&&!this.status.point)$('#ed-check').insertAdjacentHTML('beforeend',
      btn('Review operation','ed-locate','pin','slim wide'))
    if(this.map.collectIntel&&this.map.intel.length<3)$('#ed-check').insertAdjacentHTML('beforeend',
      btn('Place intel case','ed-add-case','plus','slim wide'))
    const warning=sharingNotice(this.map)
    if(warning)$('#ed-check').insertAdjacentHTML('beforeend','<small class="orange" role="status">'+warning+'</small>')
  }
  snapshot(){
    if(!this.draftWarning&&stored(this.draftKey)!==this.lastDraft){
      this.draftWarning='Another tab changed the draft. Autosave paused.'
    }
    if(this.draftWarning){
      const saved=this.app.library.slice(1).some(m=>m.name===this.map.name&&editorJSON(m)===editorJSON(this.map))
      const el=$('#ed-persist')
      el.classList.remove('sea')
      el.innerHTML=esc(this.draftWarning)+' '+(saved?'Mission saved.':'<button data-do="ed-backup-working">Download working draft</button>')+
        (stored(this.draftKey)!==null?' · <button data-do="ed-backup-draft">Download stored draft</button>':'')
      return
    }
    super.snapshot()
    this.lastDraft=stored(this.draftKey)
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
  async readFile(file,input,confirmedLarge=false){
    const before=this.map
    try{
      const data=await file.arrayBuffer()
      if(!input.isConnected||this.map!==before)return
      let text,normalized=false
      try{text=new TextDecoder('utf-8',{fatal:true}).decode(data)}
      catch{throw Error('Save this mission as UTF-8 JSON before importing it.')}
      const map=readMission(text,{confirmedLarge,onNormalize:()=>{normalized=true}})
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
  get previewPanel(){return this.forcePanel??this.battlePanel??this.fxPanel??this.population??this.missionPanel??this.operationPanel}
  reset(){
    this.previewPanel?.close()
    this.lastPopulation=null
    this.lastFeature=null
    this.lastLevel=this.lastPad=null
    this.brushMode='place'
    this.brushRadius??=8
    this.brushSpacing??=4
    this.brushPreview=null
    super.reset()
    this.savedPose=null
    this.strokeFocus=null
    this.view?.reset()
    this.cache?.dispose();this.cache=null
  }
  shortcut(id,original){
    return promptFor(this.app.settings,id,false,original)
  }
  show(){
    super.show()
    warningControl(this)
    performanceButton()
    this.libraryTools()
    button('new').insertAdjacentHTML('beforebegin',iconBtn('key','ed-help','Controls and play guide ('+this.shortcut('help','?')+')'))
    $('.ed-map-tools .row').insertAdjacentHTML('afterend',`
      <div class="ed-modes" role="group" aria-label="Editing view">
        <button data-do="ed-map" aria-label="Overhead map" aria-pressed="true" title="Overhead map (${esc(this.shortcut('top','2'))})">${ico('map',17)} Map</button>
        <button data-do="ed-3d" aria-label="3D view" aria-pressed="false" title="Edit in perspective (${esc(this.shortcut('orbit','3'))})">${ico('cube',18)} 3D</button>
      </div>`)
    this.canvas.ondblclick=()=>{
      if(this.operationPanel)this.operationPanel.frame()
      else if(this.sel&&this.tool==='select')this.focusSelection()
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
        if(this.population)this.population.frame()
        else if(this.operationPanel?.draft.zone&&!this.restore3D)this.operationPanel.frame()
        else if(point&&!this.restore3D)view.framePoint(point)
        else if(this.chart.wide&&!this.restore3D&&this.strokeFocus){
          view.pose.x=view.within(this.strokeFocus.x)
          view.pose.z=view.within(this.strokeFocus.z)
        }
        this.strokeFocus=null
        view.update()
      }catch(e){this.fallback(e);return}
    }else this.releaseView()
    this.population?.updateArea()
    button('fit').title=(on?'Reset 3D view':'Fit map')+' ('+this.shortcut('fit','0')+')'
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
      if(this.forcePanel?.begin(view.pointer(e))||this.battlePanel?.begin(view.pointer(e))||this.fxPanel?.begin(view.pointer(e))||this.operationPanel?.begin(view.pointer(e)))return
      if(this.previewPanel){camera(false);return}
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
      const p=view.pointer(e,!this.previewPanel&&!this.drag&&(this.tool==='select'||this.tool==='erase'))
      if(p)this.follow(p)
      else{
        this.cursor=null
        if(this.drag?.type==='asset')this.drag.interrupted=true
      }
      const selected=this.operationPanel&&p?pickOperation(this.operationPanel,p):p?.picked
      canvas.dataset.hover=selected&&this.tool==='select'?'move':''
      view.request()
    }
    canvas.onpointerup=e=>{
      if(!e.isPrimary)return
      if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)
      if(this.drag?.type==='camera'){
        const {moved}=this.drag
        this.drag=null;canvas.classList.remove('ed-panning')
        if(!moved&&!this.previewPanel)this.choose('select')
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
    canvas.ondblclick=()=>{
      if(this.operationPanel)this.operationPanel.frame()
      else if(this.tool==='select')this.focusSelection()
    }
  }
  scroll(inward,e){
    if(!this.view)return super.scroll(inward,e)
    if(this.drag||this.modal)return
    this.cursor=null
    this.view.zoom(inward?1/.82:.82,e?.clientX==null?null:e)
  }
  abortDrag(){
    if(this.drag?.type==='force')this.forcePanel.cancelDrag()
    if(this.drag?.type==='battle')this.battlePanel.cancelDrag()
    if(this.drag?.type==='camera')this.view.update()
    if(this.drag?.type==='area')this.population.updateArea()
    if(this.drag?.type==='asset')this.cursor=null
    super.abortDrag()
  }
  back(){
    if(this.modal)return super.back()
    if(!this.drag&&this.operationPanel?.stop())return
    if(this.previewPanel&&!this.drag){this.previewPanel.close();return}
    super.back()
  }
  choose(k,sel=null){
    if(this.assetBrush)this.hadPad=null
    this.brushMode='place'
    this.brushPreview=null
    super.choose(k,sel)
  }
  get assetBrush(){return this.brushMode!=='place'&&!!fieldTypes[this.tool]?.[3]}
  brushAt(p){
    const {map,tool:kind,brushMode:mode,brushRadius:radius,brushSpacing:spacing,rotation,scale,snap}=this
    const key=[kind,mode,radius,spacing,rotation,scale,snap,p.x,p.z].join('/')
    if(this.brushPreview?.key!==key||this.brushPreview.map!==map){
      this.brushPreview={map,key,stroke:assetStroke(map,{kind,mode,radius,spacing,rotation,scale,snap},p)}
    }
    return this.brushPreview.stroke
  }
  begin(p){
    if(this.forcePanel)return this.forcePanel.begin(p)
    if(this.battlePanel)return this.battlePanel.begin(p)
    if(this.fxPanel)return this.fxPanel.begin(p)
    if(this.operationPanel)return this.operationPanel.begin(p)
    if(this.missionPanel){
      const sel=this.at(p),o=objectAt(this.map,sel)
      if(singles.includes(o?.k)||actors.includes(o?.k)||this.missionPanel.preview?.intel?.some(q=>q.index===sel?.index))this.missionPanel.frame(sel)
      return
    }
    if(this.population)return this.population.begin(p)
    if(this.assetBrush){
      this.cursor=p
      this.drag=this.brushAt(this.snapPoint(p))
      this.brushPreview=null
      this.draw()
      return
    }
    super.begin(p)
  }
  follow(p){
    if(this.drag?.type==='force')return this.forcePanel.follow(p)
    if(this.drag?.type==='battle')return this.battlePanel.follow(p)
    if(this.drag?.type==='layer')return this.fxPanel.follow(p)
    if(this.drag?.type==='operation')return this.operationPanel.follow(p)
    if(this.drag?.type==='area'){this.cursor=p;this.population.follow(p);return}
    if(this.drag?.type==='asset'){
      this.cursor=p
      this.drag.stroke(this.snapPoint(p),this.drag.interrupted)
      this.drag.interrupted=false
      return
    }
    super.follow(p)
  }
  groundInfo(o){
    super.groundInfo(o)
    this.site=siteInfo($('#ed-site'),this.map,o,this.sel?.index)
  }
  draw(pointerOnly=false){
    if(this.view){this.view.request();return}
    if(this.forcePanel||this.battlePanel||this.fxPanel||this.operationPanel?.draft.op){
      if(this.pendingPaint!=null){cancelAnimationFrame(this.pendingPaint);this.pendingPaint=null}
      this.wheelRect=null
      const p=this.cursor,b=this.chart.bound
      $('#ed-pos').textContent=p?gridName(p,b)+' · '+(+p.x.toFixed(1))+' / '+(+p.z.toFixed(1))+' m':(2*b)+' m'
      if(pointerOnly&&!this.viewDirty&&!this.drag?.moved)return
      this.viewDirty=false
      this.chart.draw({edit:true,markers:false})
      if(this.forcePanel)forceGuides(this.forcePanel)
      else if(this.battlePanel)battleGuides(this.battlePanel)
      else if(this.fxPanel)effectGuides(this.fxPanel)
      else this.operationPanel.draw()
      return
    }
    // The inherited chart skips a cursor-only repaint in Select. Its
    // transform already includes the large-map viewport when it does draw.
    const skip=pointerOnly&&!this.hadCursor&&!this.viewDirty&&this.tool==='select'&&!this.drag?.moved&&!this.app.pad
    if(this.assetBrush||this.population&&this.drag?.type==='area')pointerOnly=false
    super.draw(pointerOnly)
    if(skip&&pointerOnly)return
    if(this.assetBrush)brushGuides(this)
    else if(this.population)this.population.draw()
    else if(this.tool==='flat')flatGuide(this)
    else siteGuides(this)
  }
  at(p){
    if(this.operationPanel?.draft.op)return pickOperation(this.operationPanel,p)
    return this.view?p.picked:super.at(p)
  }
  startBrush(code,r,p){
    return code==='f'?levelBrush(this.map,r,p,this.padSettings):sculptBrush(this.map,code,r,p,this.gradeStep)
  }
  finish(){
    if(this.drag?.type==='force')return this.forcePanel.finish()
    if(this.drag?.type==='battle')return this.battlePanel.finish()
    if(this.drag?.type==='layer')return this.fxPanel.finish()
    if(this.drag?.type==='operation')return this.operationPanel.finish()
    if(this.drag?.type==='area')return this.population.finish()
    if(this.drag?.type==='asset'){
      const stroke=this.drag
      this.drag=null
      if(stroke.points.length&&this.change(m=>stroke.apply(m,this.status.ok))){
        if(!this.view)this.strokeFocus=this.cursor
      }else this.draw()
      return
    }
    // On large maps the last grade can be a kilometre from the camera.
    // Move the focus only after committing a stroke. Keep orbit and zoom.
    const focus=this.drag?.cells&&this.cursor&&this.snapPoint(this.cursor)
    const level=this.drag?.level,pad=this.drag?.pad
    const before=this.map
    super.finish()
    if(level!=null&&before!==this.map){
      this.lastLevel=level
      this.lastPad={...pad,map:this.map,kind:pad.radius>=40?'town':pad.radius>=30?'village':'camp'}
      this.inspect()
    }
    if(focus&&before!==this.map)this.strokeFocus=focus
  }
  setView(){
    if(this.view)this.viewTools()
    else{
      const resize=(this.forcePanel||this.battlePanel||this.fxPanel||this.operationPanel?.draft.op)&&!this.chart.wide&&this.displayedZoom!==this.zoom
      super.setView()
      if(resize){this.viewDirty=true;this.requestDraw()}
    }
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
    const h=(id,old)=>esc(this.shortcut(id,old))
    const zoom=h('editScrollIn editScrollOut','Wheel')
    if(this.assetBrush&&!this.app.pad){
      const action=this.brushMode==='erase'?'Paint':'Erase'
      $('#ed-hints').innerHTML=[[h('select','V'),'Select'],[h('erase','X'),action+' this type'],
        [h('smaller larger','[ ]'),'Radius'],[zoom,'Zoom'],['Esc','Cancel stroke'],[h('undo','Ctrl + Z'),'Undo']]
        .map(([a,b])=>`<span class="hint">${key(a)} ${b}</span>`).join('')
      this.hadPad=false
      return
    }
    if(this.previewPanel){
      const pan=this.view?'Orbit':'Pan'
      $('#ed-hints').innerHTML=[[h('top','2'),'Map'],[h('orbit','3'),'3D'],[h('frame','F'),this.population?'Frame area':'Frame marker'],
        [zoom,'Zoom'],['Right drag',pan],['Esc',this.fxPanel?'Done':'Cancel']]
        .map(([a,b])=>`<span class="hint">${key(a)} ${b}</span>`).join('')
      return
    }
    if(!this.view||this.app.pad){super.hints();return}
    if(this.hadPad===false)return
    this.hadPad=false
    $('#ed-hints').innerHTML=[[h('select','V'),'Select'],['Right drag','Orbit'],[h('studioUp studioLeft studioDown studioRight','WASD'),'Pan'],
      [zoom,'Zoom'],[h('frame','F'),'Frame'],[h('rotate','R'),'Rotate'],[h('smaller larger','[ ]'),'Resize']]
      .map(([a,b])=>`<span class="hint">${key(a)} ${b}</span>`).join('')
  }
  pad(axes,b,press,off,dt){
    if(this.forcePanel||this.battlePanel||this.fxPanel||this.operationPanel)return false // Use the standard form navigation.
    if(this.previewPanel){
      if(this.app.pad&&press(1))this.previewPanel.close()
      return true
    }
    if(this.app.pad&&this.view)this.switchView(false)
    return super.pad(axes,b,press,off,dt)
  }
  libraryTools(){
    const panel=$('.ed-palette')
    const single=panel.querySelector('[data-kind=erase]')
    single.querySelector('span').textContent='Erase one'
    single.title='Remove one prop, enemy or trail. For a specific type, pick an asset and choose Erase in its inspector.'
    panel.insertAdjacentHTML('beforeend',`
      ${terrainButton()}
      ${packButton()}
      <div class="ed-generators">${featureButton()}${populateButton()}</div>
      ${missionButton()}
      ${operationsButton()}
      <button class="ed-terrain" data-do="ed-forces">${ico('shield',17)}<b>AI &amp; Forces</b></button>
      <div class="fx-tools"><button class="ed-terrain" data-do="ed-effects" aria-label="Effects library">${ico('layers',17)}<b>Effects</b></button>
        <button class="ed-terrain" data-do="ed-battlefield">${ico('flag',17)}<b>Battlefield</b></button></div>
      <label class="ed-quality">Asset quality
        <select id="ed-quality" data-opt="assetQuality" title="Local models and materials in the library, 3D view and playtest">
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
    $('[data-filter=Paint]').title='Paint terrain. To paint scenery, choose an asset first.'
    terrainInspector(this)
    missionSummary(this.map)
    operationSummary(this.map)
    const brushes=panel.querySelector('[data-kind=hill]').parentNode
    for(const k of ['basin','cliff','canyon','flat','smooth','raise','lower','unpaint'])
      brushes.append(brushes.querySelector('[data-kind='+k+']'))
    // Reuse the original buttons and action handlers, grouping the
    // scenery kits by purpose. Keep source kit and kind searchable.
    for(const [title,kinds] of assetGroups){
      const group=document.createElement('section')
      group.innerHTML=`<div class="cap">${title}</div><div class="ed-tools"></div>`
      for(const k of kinds)group.lastElementChild.append(panel.querySelector('[data-kind='+k+']'))
      list.append(group)
    }
    for(const group of $$('.ed-palette>section'))if(!group.querySelector('button'))group.remove()
    const sections=$$('.ed-palette section')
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
        if(fieldTypes[k]?.[3]){
          if(isTheaterProp(k))b.dataset.pack='4'
          const [name,w,d]=fieldTypes[k]
          b.title=`${name} · ${w} × ${d} m${isFoundation(k)?' · Walk-in':''}\n${b.title}`
          previews.push(b)
        }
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
    const review=button('performance')
    if(review)review.disabled=!!(this.previewPanel||this.draft)
    if(this.previewPanel){
      this.missionPanel?.updateView()
      if(this.operationPanel)this.operationPanel.updateView()
      else this.canvas.dataset.mode=this.population?'populate':'mission'
      this.hints()
      return
    }
    // Keep both position fields mounted during a change so Tab, clicking
    // another property and drag selection all complete normally.
    if(this.typing){
      button('undo').disabled=!this.state.past.length
      this.readPosition()
      this.batchButton()
      return
    }
    super.inspect()
    terrainInspector(this)
    const panel=$('#ed-props'),sel=this.sel,o=objectAt(this.map,sel)
    if(!sel&&this.tool==='select'){
      panel.insertAdjacentHTML('beforeend',`
        ${markerList(this.map,this.chart.bound)}
        ${enemyList(this.map,this.chart.bound)}
        <label class="ed-seed" title="Controls scenery and foliage variation. Change the ground seed in Terrain.">
          Scenery seed <input id="ed-seed" type="number" min="0" max="4294967295" step="1" required value="${this.map.seed}">
        </label>`)
      this.numberField($('#ed-seed'),()=>this.map.seed,(m,n)=>{m.seed=n})
      return
    }
    panel.querySelector('.cap').insertAdjacentHTML('beforeend',iconBtn('close','ed-deselect','Return to Select ('+this.shortcut('select','V')+')'))
    if(fieldTypes[this.kind]?.[3]){
      const title=panel.querySelector('h2')
      title.classList.add('ed-asset-name')
      title.querySelector('svg').replaceWith(thumbnail(this.kind,o?.r??this.rotation,this.app.settings.assetQuality))
      $('#ed-grounding').insertAdjacentHTML('afterend','<div id="ed-site" hidden></div>')
      if(isFoundation(this.kind))panel.querySelector('p').textContent='Arrows show door approaches. Check red obstructions and amber slopes.'
      if(!o&&isTheaterProp(this.kind)&&this.map.version<4)panel.querySelector('p').insertAdjacentHTML('beforeend',
        ' <span class="orange">Placement upgrades to version 4. Undo restores your draft.</span>')
      const form=europeanForm(o?.k)
      if(form){
        panel.querySelector('.ed-controls').insertAdjacentHTML('afterbegin',
          '<label class="ed-seed ed-damage">Condition<select id="ed-damage"><option value="">Intact</option><option value="Hit">Damaged</option><option value="Ruin">Ruined</option></select></label>')
        const condition=$('#ed-damage')
        condition.selectedIndex=form.damage
        condition.onchange=()=>{
          const next=form.family+condition.value
          this.change(m=>{m.items[sel.index].k=next},true)
          focusCanvas()
        }
      }
      if(!o&&this.kind==='bush')panel.querySelector('.ed-controls').insertAdjacentHTML('beforeend',
        btn('Low ground cover · 55%','ed-low-cover','brush','slim wide'))
      if(!o)brushControls(this,panel)
    }
    objectiveInfo(this,o,panel)
    if(o){
      const bound=this.chart.bound+(sel.line!=null?16:-1)
      panel.querySelector('.mono').outerHTML=`<div class="ed-transform">
        <div class="ed-position">
          ${['x','z'].map(axis=>`<label>${axis.toUpperCase()}<input id="ed-${axis}" aria-label="${axis.toUpperCase()} position in metres" type="number" required step="0.01" min="-${bound}" max="${bound}"></label>`).join('')}
          ${iconBtn('target','ed-focus','Frame selection ('+this.shortcut('frame','F')+')')}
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
    if(o?.to){
      panel.querySelector('.ed-transform').insertAdjacentHTML('beforebegin',`
        <div class="ed-modes ed-patrol" role="group" aria-label="Patrol point">
          <button data-do="ed-patrol-start" aria-pressed="${!sel.end}">Start</button>
          <button data-do="ed-patrol-end" aria-pressed="${!!sel.end}">End</button>
        </div>`)
    }
    if(o?.k&&!singles.includes(o.k)){
      const copy=button('copy')
      copy.title='Use this type, size and rotation for more placements'
      copy.querySelector('span').textContent='Stamp'
      copy.parentNode.insertAdjacentHTML('beforebegin',btn('Duplicate','ed-duplicate','copy','slim wide','title="Duplicate selection ('+esc(this.shortcut('duplicate','Ctrl + D'))+')"'))
      if(extendable(o.k)){
        const [a,b]=o.r%2?['North','South']:['West','East']
        panel.querySelector('.ed-controls').insertAdjacentHTML('beforeend',`<div class="ed-extend"><span>Extend</span>
          ${btn(a,'ed-span-minus','','slim')+btn(b,'ed-span-plus','','slim')}</div>`)
      }
      this.batchButton()
    }
  }
  batchButton(){
    button('pop-remove')?.remove()
    const batch=populationBatch(this.map,this.sel?.index)
    if(batch)$('#ed-props .ed-controls').insertAdjacentHTML('beforeend',
      btn('Remove batch · '+batch.indices.length,'ed-pop-remove','bin','slim wide danger'))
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
    const h=(id,old)=>esc(this.shortcut(id,old))
    this.dialog('Studio controls',`
      <div class="ed-help">
        <p><a class="ed-field-guide" href="./guide/index.html" target="_blank" rel="noopener">Larkspur Pass field guide</a> · Rebuild the valley, place settlements and water, grow biome-specific cover and check performance. Opens in a new tab.</p>
        <p>Choose a tool and click the ground to place it. Use <kbd>${h('select','V')}</kbd> to select, drag to move, or type an exact X and Z. Press <kbd>Esc</kbd> to cancel. Each drag is one undo step.</p>
        <dl>
          <dt>Map · ${h('top','2')}</dt><dd>${h('editScrollIn editScrollOut','Scroll')} to zoom. Right-drag to pan. Terrain brushes switch here.</dd>
          <dt>3D · ${h('orbit','3')}</dt><dd>Right-drag to orbit. Middle-drag or use ${h('studioUp studioLeft studioDown studioRight','WASD')} to pan. Click the small map to jump. ${h('markers','H')} toggles guides.</dd>
          <dt>${h('frame','F')} · ${h('fit','0')}</dt><dd>Frame selection · reset view</dd>
          <dt>${h('rotate','R')} · ${h('smaller larger','[ ]')}</dt><dd>Rotate · resize</dd>
          <dt>${h('search','/')} · ${h('erase','X')}</dt><dd>Search tools · erase one object</dd>
          <dt>${h('duplicate','Ctrl + D')}</dt><dd>Duplicate selection</dd>
          <dt>${h('undo','Ctrl + Z')}</dt><dd>Undo</dd>
          <dt>${h('redo','Ctrl + Shift + Z')}</dt><dd>Redo</dd>
          <dt>${h('save','Ctrl + S')}</dt><dd>Save to this browser</dd>
        </dl>
        <p><b>Asset brush</b> works in both views. Pick an asset and choose Paint or Erase in its inspector. Use <kbd>${h('erase','X')}</kbd> to swap modes and <kbd>${h('smaller larger','[ ]')}</kbd> to change radius. Green dots preview additions and red crosses mark matching centres. Erase affects all scales of that type. Release to commit or press Esc to discard the stroke.</p>
        <p><b>Performance</b> below the view compares local density, shows overlapping placements and frames busy areas. Open it in 3D for measured scenery, grass and water triangles, grass buffer size and particle counts. The review is optional before export.</p>
        <p><b>Warn at</b> sets a personal asset count warning. Use 0 to turn it off. It never stops placement.</p>
        <p><b>Terrain</b> previews the base before paint or buildings. Try Mountain valley for passes or Foothills for more building space. Highlight gentle slopes while comparing seeds. Packs sets the biome for grass and new trees. Terrain adjusts grass density and removes water features.</p>
        <p><b>Paint → Flat</b> levels the full circle and blends to the dashed ring. Choose the first point, a local average or a fixed elevation. A 24 m camp or 60 m village stamp offers a building preview on that site. Teal shows manual grades. Unpaint restores the underlying terrain.</p>
        <p><b>Features</b> finds space for plants, rocks, settlements and shallow water. Choose a quantity and check the map or 3D preview. Turn off buildings for empty sites. Move generated cover can relocate unchanged plants and rocks to make room. Apply commits the preview in one undo step.</p>
        <p><b>Features → Trees or Shrubs</b> uses the biome in Packs. Turn on Habitat to see suitable ground in green. If you change biome, choose Replace generated trees or shrubs to regrow that layer. Hand edits stay in place.</p>
        <p><b>Features → Grass</b> sets a density relative to the local biome. Set the default with Whole map or drag a Circle on the map. New circles blend over earlier ones. Select a saved circle to adjust or remove it. Zoom in with 3D to check the grass.</p>
        <p><b>Packs</b> sets a region, pack decoration, roads and fire. Preview the same town by day and night. In 3D, use <b>Find fire</b> to cycle through local fires, <b>Play fire</b> to watch the embers and <b>Pause fire</b> to freeze the view. Pick a townhouse, shop, church, brick factory or warehouse on the map to switch damage. Place a Fire site near an exposed room. Use Mission for fog and lights.</p>
        <p><b>Populate</b> previews a biome in a circle or across the whole field. Click the map to move the circle or drag out its radius. Check the result in 3D before Apply. Undo the batch or select an unchanged plant and choose Remove batch. Edited plants stay.</p>
        <p><b>Walk-in buildings</b> show five-metre door approaches. Red marks overlaps or blocked entrances. Amber marks slopes over 25°. Select a fence, wall or roadblock and use Extend to add a matching span.</p>
        <p><b>Mission</b> sets objectives. Both squads start on Hold fire. Select Weapons free during play to let them engage. Collect intel uses the first three Intel cases. Press ${h('interact','E')} with an ally for a three-second search at each, then reach extraction. Switching back to rescue keeps the cases. Use <kbd>${h('select','V')}</kbd> to find guards and the two ends of each patrol.</p>
        <p><b>Mission → Environment → Fog</b> lets you choose a preset or type a visibility distance. Shorter distances give thicker fog. All maps use steady haze by default. Explicit weather overrides and Inferno scenes can use moving mist. On maps with moving mist, choose <b>Play fog</b> in <b>3D</b> or <b>Play effects</b> to animate mist and fire together. Choose Apply to keep your changes.</p>
        <p><b>Operations</b> adds up to eight missions on the same map. Select a template, then Add. Choose a start, enemy or objective. Drag its marker or choose Place and drag out a radius. Open a stage to edit its tasks. Compare <b>This seed</b> in solo and co-op. Apply sets the selected mission for Playtest. The original mission remains available as Classic.</p>
        <p><b>Try a mission</b> with Open → Larkspur Pass for a generated valley, Cinder Lane for a burning street, Iron Junction for five operations, Relay Station for intel, Lantern Pass for a night rescue, Pine Hollow for the forest rescue, Rimrock Pass for the 2 km canyon or Switchback for the alpine rescue. Choose Playtest → Deploy squad. Use Esc → Back to editor to continue editing.</p>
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
    this.templates=[
      [hollow,'Population demo · Forest trail and tent rescue'],
      [rimrock,'Terrain demo · 2 km canyon, camp and hill town'],
      [demo,'Studio demo · Rescue below the radio tower'],
      [hillside,'Grounding demo · Foundations and wheels on a slope'],
      [practiceMap(original),'Practice · A short approach through the pines'],
      [depotMap(original),'Practice · A depot with two vehicles'],
      [lantern,'Mission demo · Night rescue and automatic lighting'],
      [relay,'Mission demo · Three intel cases and extraction'],
      [ashDistrict,'1 km countryside · Three drivable jeeps, six villages and winding roads'],
      [belfry,'European town · Switch to night to ignite the ruins'],
      [cinder,'European town · Embers, a burning car and a warehouse rescue'],
      [cinderInferno,'Territorial Supremacy · Hold the burning city with finite reinforcements'],
      [fallow,'Countryside · A farm and hedged orchard'],
      [timber,'Temperate forest · 512 m patrol with 20 enemies'],
      [divide,'Alpine pass · Rescue in a mountain camp'],
      [tram,'Winter village · Rescue across the snow'],
      [salt,'Desert post · Find three cases in the compound'],
      [foundry,'Industrial district · Machine halls and a freight yard'],
      [hollowGrove,'Tropical settlement · A camp in the palms'],
      [quay,'Coastal harbor · Reach the boats on the north shore'],
      [canalVillage,'512 m · Jungle insertion, canal maze and extraction'],
      [firstLightBasin,'1 km · Recover five intel files in three occupied alpine towns'],
      [karskaXL,'1 km · Five villages, eight intel files and two checkpoints to hold with your squad'],
      [larkspurPass,'Terrain features · A lakeside rescue, forest village and hill town'],
      [junction,'Five operations · Search, defend, sabotage, split up or survive'],
      [infernoMap(),'Inferno · Territory, armor, barrages and events'],
      [emberSquare,'Inferno · A burning avenue under heavy combined-arms fire'],
      [whiteQuay,'Inferno · Smoke, a flyover and a burning lorry at the docks'],
      [lastBell,'Inferno · A street firefight and an alarm in the snow']
    ]
    const rows=this.templates.map(([m,description],i)=>`<div class="ed-save-row">
      <button class="ed-load" data-do="ed-template" data-template="${i}">
        ${ico('copy')}<span class="grow"><b>${esc(m.name)}</b>
        <span class="muted">${description}</span></span>
      </button>${m===larkspurPass?'<a class="ed-field-guide" href="./guide/index.html" target="_blank" rel="noopener" aria-label="Larkspur Pass field guide (opens in a new tab)">Field guide</a>':''}</div>`)
    const list=$('.ed-saves')
    const operations=this.templates.findIndex(([m])=>m===junction)
    list.insertAdjacentHTML('beforeend',`<section><div class="cap">Project Inferno</div>${rows.slice(operations+1).join('')}</section>
      <section><div class="cap">Operations</div>${rows[operations]}</section>
      <section><div class="cap">Environment packs</div>${rows.slice(8,operations).join('')}</section>
      <section><div class="cap">Practice &amp; editing examples</div>${rows.slice(0,8).join('')}</section>
      <p id="ed-no-maps" class="muted" hidden>No matching missions.</p>`)
    list.insertAdjacentHTML('beforebegin','<input type="search" id="ed-find-map" aria-label="Find a mission" placeholder="Search saved missions and examples" autocomplete="off">')
    const search=$('#ed-find-map')
    search.oninput=()=>{
      const words=normalize(search.value).split(/\s+/)
      let any=false
      for(const row of list.querySelectorAll('.ed-save-row')){
        const title=normalize(row.textContent)
        row.hidden=!words.every(w=>title.includes(w))
        if(!row.hidden)any=true
      }
      for(const group of list.querySelectorAll('section'))group.hidden=!group.querySelector('.ed-save-row:not([hidden])')
      $('#ed-no-maps').hidden=any
      list.scrollTop=0
    }
    search.onkeydown=e=>{
      if(e.key==='Enter'){
        e.preventDefault()
        list.querySelector('.ed-save-row:not([hidden]) button:enabled.ed-load')?.click()
      }
    }
  }
  close(){
    this.effects?.dispose();this.effects=null
    this.performancePanel=null
    super.close()
  }
  action(id,b){
    if(this.forcePanel){
      if(id.startsWith('ed-force-'))return this.forcePanel.action(id,b)
      if(id==='ed-undo'||id==='ed-redo')return this.forcePanel.history(id==='ed-redo')
    }
    if(this.battlePanel){
      if(id.startsWith('ed-battle-'))return this.battlePanel.action(id,b)
      if(id==='ed-undo'||id==='ed-redo')return this.battlePanel.history(id==='ed-redo')
    }
    if(this.fxPanel){
      if(id.startsWith('ed-layer-'))return this.fxPanel.action(id,b)
      if(id==='ed-undo'||id==='ed-redo')return this.fxPanel.history(id==='ed-redo')
      if(['ed-open','ed-new','ed-save','ed-test','ed-help'].includes(id))this.fxPanel.close()
    }
    if(this.previewPanel){
      if(this.population&&id.startsWith('ed-pop-'))return this.population.action(id)
      if(this.missionPanel&&id.startsWith('ed-mission-'))return this.missionPanel.action(id,b)
      if(this.operationPanel&&id.startsWith('ed-op-'))return this.operationPanel.action(id,b)
      if(!['ed-map','ed-3d','ed-guides','ed-north','ed-fire-preview','ed-fire-frame','ed-in','ed-out','ed-fit','ed-snap'].includes(id))return
    }
    if(id==='ed-fx-place'||id==='ed-fx-edit'){
      const record=id==='ed-fx-place'?this.effects.record:null
      if(record&&$$('.fx-fields input').some(el=>!el.reportValidity()))return
      const entry=record&&this.effects.entry
      this.close()
      if(entry?.section){
        const panel=new BattlePanel(this)
        if(!panel.battle)panel.action('ed-battle-enable')
        if(panel.battle){
          panel.action('ed-battle-tab',{dataset:{section:entry.section}})
          if(['vehicles','barrages'].includes(entry.section))$('#bf-kind').value=entry.kind
        }
      }else{
        const panel=new EffectPanel(this,entry?.preset?null:record)
        if(entry?.preset){
          $('#fx-preset').value=panel.groups.entries.indexOf(entry.preset)
          panel.groups.choice()
          panel.groups.action('place')
        }
      }
      return
    }
    if(id.startsWith('ed-fx-'))return this.effects?.action(id,b)
    if(id.startsWith('ed-performance-'))return this.performancePanel?.action(id,b)
    switch(id){
      case 'ed-forces':
        if(this.drag||this.draft){toast('Finish the current edit before configuring forces.');break}
        new ForcePanel(this)
        break
      case 'ed-battlefield':
        if(this.map.version===5&&!this.map.operations.every(op=>op.story)){toast('Battlefields use classic missions or Story operations. Keep your operations and open a classic layout.');break}
        if(this.drag||this.draft){toast('Finish the current edit before configuring a battlefield.');break}
        new BattlePanel(this)
        break
      case 'ed-effects':
        if(this.drag||this.draft){toast('Finish the current edit before opening Effects.');break}
        this.effects=new EffectLibrary(this)
        break
      case 'ed-performance':
        if(!this.modal&&!this.draft&&!this.drag)this.performancePanel=new PerformancePanel(this)
        break
      case 'ed-operations':
        if(this.draft||this.drag){toast('Finish the current edit before configuring operations.');break}
        new OperationPanel(this)
        break
      case 'ed-help':this.help();break
      case 'ed-asset-place':case 'ed-asset-paint':case 'ed-asset-erase':
        if(this.drag||!fieldTypes[this.tool]?.[3])break
        this.brushMode=id.slice('ed-asset-'.length)
        this.hadPad=null;this.brushPreview=null
        this.inspect();this.draw();focusCanvas()
        break
      case 'ed-packs':case 'ed-mission':
        if(this.draft||this.drag){toast('Finish the current edit before configuring the mission.');break}
        new MissionPanel(this,id==='ed-packs')
        break
      case 'ed-build-pad':
        if(!this.drag&&this.lastPad?.map===this.map)new FeaturePanel(this,this.lastPad)
        break
      case 'ed-features':case 'ed-populate':
        if(this.draft||this.drag){toast('Finish the current edit before populating the map.');break}
        if(id==='ed-features')new FeaturePanel(this)
        else new PopulationPanel(this)
        break
      case 'ed-pop-remove':{
        const batch=populationBatch(this.map,this.sel?.index)
        if(!batch)return
        this.dialog('Remove '+batch.name+' batch?',`
          <p>Remove ${batch.indices.length} unchanged objects from this batch? Other batches, moved or resized plants and hand-placed scenery stay in place.</p>
          <div class="row wrap">${btn('Cancel','ed-close')+btn('Remove batch','ed-pop-confirm','bin','danger')}</div>`)
        break
      }
      case 'ed-pop-confirm':
        this.close()
        this.change(m=>removePopulation(m,this.sel.index))
        break
      case 'ed-low-cover':
        this.scale=.55;this.inspect();this.draw();focusCanvas()
        break
      case 'ed-span-minus':case 'ed-span-plus':
        if(this.change(m=>extendSpan(m,this.sel.index,id==='ed-span-minus'?-1:1))){
          this.choose('select',{index:this.map.items.length-1})
          if(this.view)this.view.reveal(this.selectedPoint())
          else if(this.zoom>1)this.locate(this.selectedPoint())
        }
        break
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
        const k=id==='ed-backup-draft'?this.draftKey:'maps',raw=stored(k)
        if(raw!==null)download('ghost-commander-'+k+'-backup.json',raw)
        else toast('That browser copy is no longer available.')
        break
      }
      case 'ed-map':this.switchView(false);break
      case 'ed-3d':this.switchView(true);break
      case 'ed-guides':this.view.toggleMarkers();break
      case 'ed-fire-frame':this.view?.frameFire();break
      case 'ed-fire-preview':this.view?.setPlaying(!this.view.playing);break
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
      case 'ed-load':
        // Retain First Light's original team release on an explicit Open.
        if(Number(b.dataset.slot)!==0)return super.action(id,b)
        this.openTemplate(this.app.original);break
      case 'ed-template':this.openTemplate(this.templates[Number(b.dataset.template)][0]);break
      case 'ed-locate':{
        if(this.status.operation&&!this.draft&&!this.drag){new OperationPanel(this,true);break}
        const sel=this.status.marker
        if(!sel)return super.action(id,b)
        this.selectMarker(sel)
        break
      }
      case 'ed-enemy':this.selectMarker({index:Number(b.dataset.index),end:b.dataset.end==='true'});break
      case 'ed-patrol-start':case 'ed-patrol-end':
        this.selectMarker({index:this.sel.index,end:id==='ed-patrol-end'});break
      case 'ed-deselect':this.choose('select');break
      case 'ed-focus':this.focusSelection();break
      case 'ed-jump':this.selectMarker({index:Number(b.dataset.index)});break
      case 'ed-add-case':
        $('#ed-search').value='';this.filterTools('Assets')
        this.choose('desk')
        $('[data-kind=desk]').scrollIntoView({block:'nearest'})
        focusCanvas();break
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
  openTemplate(template){
    const m=editableMap(template)
    m.name=uniqueName(m.name,this.app.library)
    this.close();this.replace(m)
  }
  selectMarker(sel){
    this.view?.toggleMarkers(true)
    this.choose('select',sel)
    this.focusSelection()
  }
  key(e){
    if(this.modal)return super.key(e)
    const ctrl=e.ctrlKey||e.metaKey
    if(this.previewPanel){
      if((this.forcePanel||this.battlePanel||this.fxPanel||this.operationPanel)&&ctrl&&['KeyZ','KeyY'].includes(e.code)){
        e.preventDefault()
        if(!e.repeat&&!this.drag)this.previewPanel.history(e.shiftKey||e.code==='KeyY')
        return true
      }
      if(!ctrl&&e.code==='KeyF'){e.preventDefault();this.previewPanel.frame();return true}
      const viewKeys=['Digit2','Digit3','Equal','Minus','Digit0','NumpadAdd','NumpadSubtract','KeyW','KeyA','KeyS','KeyD','KeyH']
      if(ctrl||!viewKeys.includes(e.code)){
        if(ctrl&&['KeyZ','KeyY','KeyS','KeyD'].includes(e.code))e.preventDefault()
        return true
      }
    }
    if(!ctrl){
      const view=this.view
      if(this.assetBrush&&['KeyX','BracketLeft','BracketRight'].includes(e.code)){
        e.preventDefault()
        if(this.drag)return true
        if(e.code==='KeyX'){
          if(!e.repeat)this.action(this.brushMode==='erase'?'ed-asset-paint':'ed-asset-erase')
        }else{
          const radius=$('#ed-asset-radius')
          if(e.code==='BracketRight')radius.stepUp()
          else radius.stepDown()
          radius.dispatchEvent(new Event('input'))
        }
        return true
      }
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
