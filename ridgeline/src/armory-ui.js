import {keyHint} from './control-hints.js'
import {padLayout,promptFor} from './bindings.js'
import {$,$$,esc,ico,key,logo} from './ui.js'
import {loadout,seat,kitName,ROLES} from './kits.js'
import {ARMORY,SLOTS,partLabel,platformsFor} from './arsenal.js'
import {drawItem} from './armory.js'
import {ArmoryStage} from './armory-stage.js'
import {ArmoryRange} from './armory-range.js'
import {WeaponSaves,saveLimit} from './weapon-saves.js'
import {gearChoices,gearStats,label,shortLabel,modeName,partChoices,recognition,statLine,symbol,trait,weaponChoice} from './armory-details.js'

const tabs={primary:'Primary',sidearm:'Sidearm',gear:'Gear',guard:'Enemy intel'}
const cycle=(list,value,d)=>list[(list.indexOf(value)+d+list.length)%list.length]
const number=n=>String(n).padStart(2,'0')
// Keep the magnifier's model number together on a narrow rack.
const rackName=name=>esc(name).replace(/ (\+ .+)$/,' <span>$1</span>')
const control=(action,icon,title)=>`<button data-do="sq-arm-${action}" title="${title}" aria-label="${title}">${ico(icon,18)}</button>`
const layout=(name,kit,s)=>`<header class="arm-head">
  <div class="arm-id">${logo}<h1 id="arm-title">Armory</h1><div><b>${esc(name)}</b><span>${kitName(kit)}</span></div></div>
  <nav aria-label="Armory collections">${keyHint(s,'armPrev','Q','LB')}
    ${Object.entries(tabs).map(([tab,title])=>`<button data-do="sq-arm-tab" data-tab="${tab}">${title}</button>`).join('')}
    ${keyHint(s,'armNext','E','RB')}</nav>
  <div class="arm-inspection-actions" hidden>
    <button data-do="sq-arm-part" class="arm-part" hidden>${keyHint(s,'armPart','V','<i>D-pad&nbsp;</i>↓')}${ico('cube',18)}<b>View part</b></button>
    <button data-do="sq-arm-power" class="arm-power" hidden>${keyHint(s,'armPower','N','<i>D-pad&nbsp;</i>↑')}<b>Flip<i> magnifier</i></b>
      <span>1×</span>${ico('switch',16)}<span>3×</span></button>
    <button data-do="sq-arm-brace" class="arm-brace" hidden>${keyHint(s,'armBipod','B','LS<i>&nbsp;click</i>')}<b>Deploy bipod</b></button>
  </div>
  <button data-do="sq-arm-back" class="btn slim back">${keyHint(s,'back','Esc','B')} Back</button>
</header>
<div class="arm-workspace">
  <div class="arm-scene">
    <div class="arm-titlebar">
      <div class="arm-identity"><span class="arm-type"></span><h2></h2>
        <div class="arm-spec"></div>
      </div>
      <button data-do="sq-arm-inspect">${ico('full',17)}<span>Inspect</span>${keyHint(s,'inspect','F','X')}</button>
    </div>
    <div class="arm-bench">
      <div class="arm-floor"></div><div class="arm-shadow"></div>
      <canvas class="arm-view" aria-label="Weapon preview"></canvas>
    </div>
    <div class="arm-camera">
      <span class="keyboard-key">${ico('mouse',18)} Drag to rotate <span>· Shift to pan · ${promptFor(s,'armScrollIn armScrollOut',false,'Scroll')} to zoom</span></span>
      <span class="pad-key">${key(padLayout(s).scroll)} Rotate <span>${key(promptFor(s,'armOut armIn',true,'LT RT'))} Zoom</span></span>
      <span class="arm-current"></span>
      <div>${control('out','minus','Zoom out')}<b class="arm-zoom">100%</b>${control('in','plus','Zoom in')}
        ${control('home','rotate','Reset view ('+promptFor(s,'armReset',false,'R')+')')}</div>
    </div>
    <div class="arm-performance">
      <div class="arm-caption"><b></b><span></span></div>
      <div class="arm-stats"></div>
    </div>
    <div class="arm-mounts" role="group" aria-label="Weapon and attachment slots"></div>
  </div>
  <aside class="arm-rack">
    <div class="arm-rack-head"><h2 id="arm-rack-title"></h2><div class="arm-browse">
      ${control('prev','expand','Previous item')}<span></span>${control('next','expand','Next item')}</div></div>
    <div class="arm-saves" hidden>
      <button data-do="sq-arm-save">${keyHint(s,'armSave','S','LS')}<b>Save equipped</b></button>
      <span role="status"></span>
      <button data-do="sq-arm-remove" hidden>${keyHint(s,'armDelete','Del','View')}<b>Remove</b></button>
    </div>
    <div class="arm-list" role="group" aria-labelledby="arm-rack-title"></div>
    <div class="arm-equip">
      <button data-do="sq-arm-equip" class="btn primary">${keyHint(s,'armEquip','Enter','A')} Equip ${ico('check',20)}</button>
      <span role="status"></span>
    </div>
  </aside>
</div>
<footer class="arm-footer">
  <button data-do="sq-arm-undo">${ico('undo',16)} Undo ${keyHint(s,'armUndo','Ctrl+Z','Y')}</button>
  <button data-do="sq-arm-range">${keyHint(s,'test','T','A')} Test fire</button>
  <div class="arm-shortcuts"><span class="arm-slot-hint">${keyHint(s,'armLeft armRight','← →','<span>D-pad&nbsp;</span>↔')} Slot</span>
    <span>${keyHint(s,'armUp armDown','↑ ↓','<span>D-pad&nbsp;</span>↕')} Browse</span>
    <span class="arm-click keyboard-key">${ico('mouse',18)} Click to equip</span></div>
  <div class="arm-inspect-hint">${key(promptFor(s,'rotateLeft rotateUp rotateDown rotateRight',false,'← ↑ ↓ →'),padLayout(s).scroll)} Rotate
    <span>${key(promptFor(s,'panUp panDown panLeft panRight',false,'Shift + arrows'),padLayout(s).menu)} Pan</span>
    ${keyHint(s,'armOut armIn','− +','LT RT')} Zoom ${keyHint(s,'armReset','R','RS click')} Reset</div>
  <div class="arm-touch-hint">Pinch to zoom · Slide two fingers to pan</div>
  <span class="arm-status" role="status"></span>
</footer>`

// Previewing a different selection is local. A click or explicit Equip
// commits exactly one seat, using Squad setup's save, undo and co-op path.
export class ArmoryUI {
  constructor(setup){
    this.setup=setup
    this.saves=new WeaponSaves()
  }
  get active(){return !!this.root?.isConnected}
  get seat(){return loadout(this.setup.app.squad[this.setup.slot])}
  get intel(){return this.tab==='guard'}
  get fixed(){return this.intel||this.tab==='gear'}
  get equipped(){return this.fixed?this[this.tab]:this.seat[this.tab]}
  get attachment(){
    const row=this.options[this.index]
    if(!row?.gun.slots?.[this.slot]||this.slot==='finish'||['bare','iron','plain','integral'].includes(row.id))return null
    return row
  }
  get slots(){
    if(this.fixed)return ['weapon']
    const {compatible}=this.equipped
    return ['weapon',...SLOTS.filter(s=>compatible[s].length>1),'presets']
  }
  open(name,tab){
    this.tab=tab
    this.guard=ARMORY.ak47
    this.gear=gearChoices.find(row=>row.id===this.seat.kit.tool).gun
    this.remembered=new Map()
    this.undoCount=0
    this.setup.resetNavigation()
    const buttons=this.setup.app.input.padButtons||[]
    this.blockTrigger=buttons[6]||buttons[7]
    this.inspect=false
    const root=this.root=document.createElement('section')
    root.id='sq-armory'
    root.setAttribute('role','dialog')
    root.setAttribute('aria-modal','true')
    root.setAttribute('aria-labelledby','arm-title')
    root.tabIndex=-1
    root.innerHTML=layout(name,this.seat.kit,this.setup.app.settings)
    root.onpointerdown=e=>{root.classList.toggle('arm-touch',e.pointerType==='touch')}
    for(const child of $('#screen').children)child.inert=true
    $('#screen').append(root)
    this.stage=new ArmoryStage($('.arm-view'),this.setup.app.settings.assetQuality)
    const list=$('.arm-list')
    list.onpointermove=e=>{
      if(e.pointerType!=='mouse'||this.fixed)return
      const row=e.target.closest('[data-option]')
      if(row===this.hover)return
      this.cancelHover()
      if(!row)return
      this.hover=row
      this.hoverDelay=setTimeout(()=>this.preview(+row.dataset.option),130)
    }
    list.onpointerleave=list.onscroll=()=>this.cancelHover()
    list.onfocusin=e=>{
      if(e.target.matches('[data-option]:focus-visible'))this.preview(+e.target.dataset.option)
    }
    this.browse('weapon')
    root.focus({preventScroll:true})
  }
  cancelHover(){
    clearTimeout(this.hoverDelay)
    this.hover=null
  }
  testFire(){
    if(this.fixed||this.range||this.stage.part)return
    this.cancelHover()
    this.cancelRemoval()
    this.stage.stop()
    this.setup.resetNavigation()
    this.range=new ArmoryRange(this)
  }
  back(){
    if(this.range)return this.range.close()
    if(this.removing)return this.cancelRemoval()
    if(this.inspect)return this.toggleInspect()
    this.setup.resetNavigation()
    this.cancelHover()
    this.stage.stop()
    this.root.remove()
    this.root=this.stage=null
    for(const child of $('#screen').children)child.inert=false
    this.setup.draw()
    const target=this.tab==='sidearm'?'sq-sidearm':this.tab==='gear'?'sq-equipment':'sq-armory'
    $('[data-do="'+target+'"]').focus({preventScroll:true})
  }
  status(text){
    const preview=this.root.classList.contains('arm-pending')
    $('.arm-status').textContent=this.setup.net?.approved?text:this.intel?'Enemy intel':
      this.tab==='gear'?'Field guide':preview?'Preview only':text
  }
  toggleInspect(){
    this.cancelRemoval()
    this.setup.resetNavigation()
    this.cancelHover()
    this.inspect=!this.inspect
    this.root.classList.toggle('inspecting',this.inspect)
    if(!this.inspect)this.stage.endInspection()
    this.inspectionControls()
    this.root.focus({preventScroll:true})
    this.resize()
  }
  inspectionControls(gun=this.stage.gun){
    const {part,lowPower,braced}=this.stage
    const fitting=this.attachment
    this.root.classList.toggle('arm-detached',!!part)
    const heading=part?fitting.name:gun.name
    $('.arm-type').textContent=part?label(part,gun):gun.type
    // Keep paired model numbers together when a phone wraps the title.
    $('.arm-identity h2').innerHTML=esc(heading).replace(/(\S+ \+ \S+)$/,'<span>$1</span>')
    this.stage.canvas.setAttribute('aria-label',heading+' · 3D inspection')
    if(this.inspect&&fitting){
      const slot=label(this.slot,gun)
      const detail=part?partLabel(gun,part,fitting.id)[1]:fitting.detail
      $('.arm-spec').innerHTML=`<b>${esc(part?gun.name:fitting.name)}</b><span>${esc(detail)}</span>`
      $('.arm-current').textContent=slot+(part?' · Detached':' · Fitted')
    }else if(this.tab==='gear'){
      $('.arm-spec').textContent=gun.detail
    }else{
      $('.arm-spec').innerHTML=`<b>${gun.caliber}</b><span>${gun.automatic?'Auto · '+gun.automatic.rpm+' RPM':modeName[gun.mode]}</span><span>${trait(gun)}</span>`
    }
    const button=$('[data-do="sq-arm-inspect"]')
    button.querySelector('span').textContent=this.inspect?'Exit inspection':gun.sight?.flip?'Inspect & flip':'Inspect'
    button.setAttribute('aria-pressed',String(this.inspect))
    button.title=this.inspect?'Return to the rack':fitting?'Inspect '+gun.name+' and '+fitting.name:'Inspect '+gun.name
    const view=$('.arm-part')
    view.hidden=!this.inspect||!fitting
    view.setAttribute('aria-pressed',String(!!part))
    view.querySelector('b').textContent=part?'Show weapon':'View part'
    view.title=part?'Return to '+gun.name:'Inspect '+(fitting?.name||'part')+' on its own'
    const flip=$('.arm-power')
    flip.hidden=!this.inspect||!!part||!gun.sight?.flip
    flip.setAttribute('aria-pressed',String(lowPower))
    flip.title='Flip magnifier · '+(lowPower?gun.sight.low:gun.power)+'×'
    const brace=$('.arm-brace')
    brace.hidden=!this.inspect||gun.slots?.under!=='bipod'||!!part&&part!=='under'
    brace.setAttribute('aria-pressed',String(!!braced))
    brace.querySelector('b').textContent=braced?'Fold bipod':'Deploy bipod'
    const actions=$('.arm-inspection-actions')
    actions.hidden=view.hidden&&flip.hidden&&brace.hidden
    actions.classList.toggle('arm-three',!view.hidden&&!flip.hidden&&!brace.hidden)
  }
  togglePart(){
    if(!this.inspect||!this.attachment)return
    this.stage.viewPart(this.stage.part?null:this.slot)
    this.inspectionControls()
    this.stage.draw()
  }
  flip(){
    if(!this.inspect||this.stage.part||!this.stage.gun.sight?.flip)return
    this.stage.lowPower=!this.stage.lowPower
    this.inspectionControls()
    this.stage.draw()
  }
  brace(){
    if($('.arm-brace').hidden)return
    this.stage.braced=!this.stage.braced
    this.inspectionControls()
    this.stage.draw()
  }
  rackControls(){
    const list=$('.arm-list')
    $('.arm-browse').classList.toggle('scrolls',list.scrollHeight>list.clientHeight+1)
  }
  resize(){
    if(this.range)return
    this.stage.draw()
    if(!this.inspect){
      this.rackControls()
      this.reveal()
      this.detail(this.stage.gun)
      this.thumbnails()
    }
  }
  // A short rack leaves room for a second look at a detached part.
  // Fixed features and bare rails have no independent model.
  detail(gun){
    const canvas=$('.arm-detail canvas')
    if(!canvas?.clientHeight)return
    const visible=drawItem(canvas,gun,{thumbnail:true,part:this.slot,angle:.53,tilt:.29,assetQuality:this.stage.assetQuality})
    canvas.parentNode.classList.toggle('drawn',visible)
  }
  // Thumbnail work is split between frames. The large model and all
  // controls are available immediately, even on slower CPU renderers.
  thumbnails(){
    if(this.slot==='finish'||this.slot==='presets')return
    const items=this.options,rows=$$('.arm-sample canvas')
    const options=this.slot==='weapon'?{thumbnail:true,angle:0,tilt:.08}:
      {thumbnail:true,part:this.slot,angle:.3,tilt:.16}
    let i=0
    const render=()=>{
      if(!this.active||items!==this.options||this.inspect)return
      const start=performance.now()
      while(i<rows.length){
        const canvas=rows[i]
        if(!canvas.clientWidth)return
        const {gun}=items[i]
        const visible=drawItem(canvas,gun.model||gun,{...options,assetQuality:this.stage.assetQuality})
        canvas.classList.toggle('drawn',!!visible)
        if(!visible&&canvas.nextElementSibling)canvas.nextElementSibling.hidden=false
        i++
        if(performance.now()-start>7)break
      }
      if(i<rows.length)requestAnimationFrame(render)
    }
    requestAnimationFrame(render)
  }
  savedRows(gun){
    this.personal=this.saves.get(gun.role)
    return this.personal.map((w,i)=>{
      const sight=shortLabel('optic',w,w.sight.name)
      const finish=partLabel(w,'finish',w.slots.finish)[0]
      const title=[w.name,...SLOTS.map(s=>partLabel(w,s,w.slots[s])[0])].join(' · ')
      return {id:'saved-'+(i+1),name:w.name,detail:sight+' · '+finish,gun:w,saved:true,title}
    })
  }
  saveControls(){
    const panel=$('.arm-saves')
    panel.hidden=this.slot!=='presets'
    if(panel.hidden)return
    const w=this.equipped,save=$('[data-do="sq-arm-save"]'),remove=$('[data-do="sq-arm-remove"]')
    const saved=this.personal.some(g=>g.key===w.key),full=this.personal.length>=saveLimit
    save.disabled=!this.removing&&(saved||full)
    save.querySelector('b').textContent=this.removing?'Cancel':saved?'Saved':full?'List full':'Save equipped'
    save.title=this.removing?'Cancel removal':saved?'Already saved':full?'Remove a saved build to free a slot':'Save equipped '+w.name
    const selected=this.options[this.index]
    remove.hidden=!selected?.saved
    remove.querySelector('b').textContent=this.removing?'Confirm':'Remove'
    remove.title='Remove '+(selected?.name||'')+' from saved builds'
    panel.classList.toggle('confirm',!!this.removing)
    const temporary=this.saves.fallback.has(w.role)
    panel.querySelector('span').textContent=this.removing?'Remove?':
      (temporary?'Session · ':'')+this.personal.length+' / '+saveLimit
    panel.title=temporary?'Device storage unavailable. Saved builds last for this session.':'Personal builds · '+(w.pistol?'Sidearms':ROLES[w.role].name)
  }
  cancelRemoval(){
    if(!this.removing)return
    this.removing=null
    this.saveControls()
  }
  personalAction(remove){
    if(this.slot!=='presets'||this.inspect)return
    this.cancelHover()
    const selected=this.options[this.index]
    if(remove){
      if(!selected?.saved)return
      if(this.removing!==selected.gun.key){
        this.removing=selected.gun.key
        this.saveControls()
        return
      }
    }else if(this.removing)return this.cancelRemoval()
    this.saves.save(remove?selected.gun:this.equipped,remove)
    this.browse('presets')
    this.root.focus({preventScroll:true})
    this.setup.app.sound.tick(true)
  }
  browse(slot,compare=null){
    this.removing=null
    this.cancelHover()
    const gun=this.equipped
    const reuse=slot!=='presets'&&compare&&compare.id===gun.id&&this.slot===slot&&this.root.dataset.tab===this.tab
    this.slot=slot
    this.root.dataset.tab=this.tab
    this.root.dataset.part=slot
    for(const btn of $$('.arm-head [data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===this.tab))
    const heading=this.tab==='gear'?'Field gear':slot==='weapon'?this.intel?'Enemy weapons':
      gun.pistol?'Sidearms':ROLES[gun.role].name+' primaries':label(slot,gun)
    $('#arm-rack-title').textContent=heading
    $('.arm-mounts').innerHTML=this.fixed?
      `<div class="arm-intel">${ico(this.intel?'eye':'shield')}<b>${this.intel?'Identification':'Field notes'}</b><span></span></div>`:
      this.slots.map(part=>{
        const name=label(part,gun)
        const short=({under:'Grip',rail:'Rail',feed:'Ammo',presets:'Builds'})[part]||name
        const icon=part==='weapon'?gun.role:part==='finish'?gun.slots.finish:null
        const current=part==='weapon'?gun.name:part==='presets'?'Quick builds':partLabel(gun,part,gun.slots[part])[0]
        return `<button data-do="sq-arm-slot" data-part="${part}" aria-pressed="${slot===part}" title="${esc(name+' · '+current)}">
          ${symbol(part,icon)}<b data-short="${short}">${name}</b><span>${esc(shortLabel(part,gun,current))}</span></button>`
      }).join('')
    this.options=this.tab==='gear'?gearChoices:slot==='weapon'?platformsFor(gun.role).map(({id})=>weaponChoice(
      id===gun.id?gun:this.remembered.get(id)||ARMORY[id])):partChoices(slot,gun)
    if(slot==='presets')this.options=[...this.savedRows(gun),...this.options]
    const list=$('.arm-list')
    // Equipping a part never changes the compatible parts for this
    // platform. Leave those rows and their rendered thumbnails in place.
    if(!reuse){
      const previous=list.scrollTop
      list.innerHTML=this.options.map(({id,name,detail,gun:option,saved,title},i)=>{
        const image=saved?`<em class="arm-bookmark"><svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 1 12.8 7 19 7.7 14.4 12 15.7 18.6 10 15.3 4.3 18.6 5.6 12 1 7.7 7.2 7Z"/></svg>${number(i+1)}</em>`:
          slot==='finish'||slot==='presets'?symbol(slot,id,option):
          `<canvas aria-hidden="true"></canvas><span hidden>${slot==='optic'?symbol(slot,id,option):ico('minus')}</span>`
        return `<button data-do="sq-arm-option" data-option="${i}" data-value="${id}"${saved?' title="'+esc(title)+'" aria-label="Saved '+number(i+1)+' · '+esc(title)+'"':''}>
          <span class="arm-sample">${image}</span><span class="arm-description"><b>${rackName(name)}</b><small>${esc(detail)}</small></span>
          ${ico(this.fixed?'eye':'check',18)}</button>`
      }).join('')
      if(this.options.length<7&&['optic','muzzle','under','rail','feed'].includes(slot))
        list.insertAdjacentHTML('beforeend','<div class="arm-detail" aria-hidden="true"><div><canvas></canvas></div></div>')
      list.scrollTop=compare?previous:0
    }
    const index=this.options.findIndex(o=>o.gun.key===gun.key)
    for(const row of $$('.arm-list button'))row.setAttribute('aria-pressed',String(+row.dataset.option===index))
    this.preview(index,compare)
    this.reveal()
    this.rackControls()
    this.thumbnails()
  }
  reveal(focus=false){
    const row=$('.arm-list .arm-preview')
    if(!row)return
    row.scrollIntoView({block:'nearest',inline:'nearest'})
    if(focus)row.focus({preventScroll:true})
  }
  preview(index,compare){
    if(!this.active)return
    if(index!==this.index)this.removing=null
    this.index=index
    this.saveControls()
    const fitted=this.equipped
    const option=this.options[index]
    const gun=option?.gun||fitted
    const pending=!this.fixed&&gun.key!==fitted.key
    if(pending)compare=fitted
    this.root.classList.toggle('arm-pending',pending)
    this.setup.status()
    for(const row of $$('.arm-list button'))row.classList.toggle('arm-preview',+row.dataset.option===index)
    $('.arm-rack-head span').textContent=(index<0?'—':number(index+1))+' / '+number(this.options.length)
    $('[data-do="sq-arm-equip"]').hidden=!pending
    const status=$('.arm-equip span')
    status.hidden=pending
    $('[data-do="sq-arm-undo"]').disabled=!this.undoCount
    if(this.tab==='gear')this.gearPreview(gun,status)
    else this.weaponPreview(gun,option,status,compare,pending)
    this.inspectionControls(gun)
    this.stage.set(gun)
    this.detail(gun)
  }
  weaponPreview(gun,option,status,compare,pending){
    status.innerHTML=this.intel?ico('eye',19)+' Intel only':ico('check',19)+' Equipped'
    if(this.intel)$('.arm-intel span').textContent=recognition[gun.id]
    const caption=$('.arm-caption')
    const range=(gun.sight.low?gun.sight.low+' / ':'')+gun.power+'×'
    const part=this.slot==='weapon'?gun.sight.name+' · '+range:
      option?.saved?'Saved '+number(this.index+1):option?.name||'Custom build'
    const reticle=this.slot==='optic'?symbol('optic',gun.slots.optic,gun):''
    $('.arm-current').textContent=part
    caption.querySelector('b').innerHTML=reticle+esc(part)
    const other=compare&&(compare.id!==gun.id?compare.name:this.slot==='weapon'||this.slot==='presets'?
      pending?'Equipped build':'Previous build':partLabel(compare,this.slot,compare.slots[this.slot])[0])
    caption.querySelector('span').textContent=other?'vs '+other:this.intel?gun.belt?'Belt-fed':'Box magazine':this.slot==='finish'?'Cosmetic only':
      this.slot==='weapon'?partLabel(gun,'muzzle',gun.slots.muzzle)[0]:option?.detail||''
    $('.arm-stats').innerHTML=statLine(gun,this.intel?'guard':this.slot,compare)
  }
  gearPreview(item,status){
    const {id,kit,detail,note}=item
    const issued=kit===this.seat.kit||id==='knife'
    $('.arm-current').textContent=detail
    $('.arm-intel span').textContent=note
    $('.arm-caption b').textContent=kit?'Role equipment':id==='knife'?'Silent takedown':'Enemy intel'
    const action=kit?.specialty?'Choose specialty in Squad':'Choose role in Squad'
    $('.arm-caption span').innerHTML=kit?issued?keyHint(this.setup.app.settings,'kit','X','Hold X')+' Equip in field':action:
      id==='knife'?keyHint(this.setup.app.settings,'knife','V','RS')+' On prompt':'Patrol issue'
    $('.arm-stats').innerHTML=gearStats(kit)
    status.innerHTML=issued?ico('check',19)+' Issued':ico('eye',19)+' Inspect only'
  }
  equip(index=this.index){
    this.cancelHover()
    this.cancelRemoval()
    const gun=this.options[index]?.gun,old=this.equipped
    if(!gun)return
    if(this.fixed){
      this[this.tab]=gun
      for(const row of $$('.arm-list button'))row.setAttribute('aria-pressed',String(+row.dataset.option===index))
      this.preview(index)
      return
    }
    if(gun.key===old.key){this.preview(index);return}
    const {kit,primary,sidearm}=this.seat
    const next=this.setup.app.squad.slice()
    next[this.setup.slot]=seat(kit,gun.pistol?primary:gun,gun.pistol?gun:sidearm)
    if(!this.setup.change(next))return
    this.undoCount=Math.min(this.undoCount+1,this.setup.undo.length)
    this.remembered.set(old.id,old)
    this.remembered.set(gun.id,gun)
    this.browse(this.slot,old)
    this.root.focus({preventScroll:true})
  }
  undo(){
    if(!this.undoCount||this.fixed)return
    const before=this.seat
    if(!this.setup.undoChange())return
    this.undoCount--
    const tab=before.primary.key===this.seat.primary.key?'sidearm':'primary'
    this.tab=tab
    const gun=this.seat[tab],old=before[tab]
    const changes=SLOTS.filter(s=>gun.slots[s]!==old.slots[s])
    this.browse(gun.id!==old.id?'weapon':changes.length===1?changes[0]:'presets',old)
  }
  selectTab(tab){
    this.setup.resetNavigation()
    this.tab=tab
    this.browse('weapon')
  }
  step(dir){
    this.cancelHover()
    const d=dir==='Up'||dir==='Left'?-1:1
    if(dir==='Left'||dir==='Right'){
      if(this.fixed)return
      this.browse(cycle(this.slots,this.slot,d))
      $('.arm-mounts [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
      this.root.focus({preventScroll:true})
    }else{
      const n=this.options.length
      const index=this.index<0?d>0?0:n-1:(this.index+d+n)%n
      if(this.fixed)this.equip(index)
      else this.preview(index)
      this.reveal(true)
    }
    this.setup.app.sound.tick()
  }
  action(id,b){
    if(this.range)return
    switch(id){
      case 'sq-arm-range':this.testFire();break
      case 'sq-arm-save':this.personalAction(false);break
      case 'sq-arm-remove':this.personalAction(true);break
      case 'sq-arm-tab':this.selectTab(b.dataset.tab);break
      case 'sq-arm-slot':this.browse(b.dataset.part);break
      case 'sq-arm-prev':this.step('Up');break
      case 'sq-arm-next':this.step('Down');break
      case 'sq-arm-option':this.equip(+b.dataset.option);break
      case 'sq-arm-equip':this.equip();break
      case 'sq-arm-undo':this.undo();break
      case 'sq-arm-home':this.stage.reset();break
      case 'sq-arm-in':this.stage.move({zoom:1.25});break
      case 'sq-arm-out':this.stage.move({zoom:.8});break
      case 'sq-arm-inspect':this.toggleInspect();break
      case 'sq-arm-part':this.togglePart();break
      case 'sq-arm-power':this.flip();break
      case 'sq-arm-brace':this.brace();break
      case 'sq-arm-back':this.back();break
    }
  }
  key(e){
    this.root.classList.remove('arm-touch')
    const {code,repeat}=e
    if(this.range&&code!=='Tab')return this.range.key(e)
    if(e.ctrlKey){
      if(code!=='KeyZ')return false
      if(!repeat&&!this.inspect)this.undo()
    }else if(code==='Tab'){
      // The modal can switch between the full rack and an inspection
      // with only camera controls. Cycle through visible actions only.
      const buttons=$$('#sq-armory button:enabled,#sq-armory .range-lobby input').filter(b=>b.offsetWidth>0&&!b.closest('[inert]'))
      const here=document.activeElement
      const next=buttons.includes(here)?cycle(buttons,here,e.shiftKey?-1:1):buttons.at(e.shiftKey?-1:0)
      next?.focus()
    }else if(code.startsWith('Arrow')){
      const dir=code.slice(5)
      if(this.inspect){
        const x=dir==='Left'?-1:dir==='Right'?1:0,y=dir==='Up'?-1:dir==='Down'?1:0
        this.stage.move(e.shiftKey?{panX:25*x,panY:25*y}:{angle:.1*x,tilt:.08*y})
      }else this.step(dir)
    }else if(code==='KeyF'){if(!repeat)this.toggleInspect()}
    else if(code==='KeyT'){if(!repeat)this.testFire()}
    else if(!this.inspect&&this.slot==='presets'&&(code==='KeyS'||code==='Delete')){
      if(!repeat)this.personalAction(code==='Delete')
    }
    else if(code==='KeyV'&&this.inspect){if(!repeat)$('.arm-part:not([hidden])')?.click()}
    else if(code==='KeyN'&&this.inspect){if(!repeat)$('.arm-power:not([hidden])')?.click()}
    else if(code==='KeyB'&&this.inspect){if(!repeat)this.brace()}
    else if(code==='KeyR'){if(!repeat)this.stage.reset()}
    else if(code==='Equal'||code==='NumpadAdd')this.stage.move({zoom:1.12})
    else if(code==='Minus'||code==='NumpadSubtract')this.stage.move({zoom:1/1.12})
    else if((code==='KeyQ'||code==='KeyE')&&!this.inspect){
      if(!repeat){
        this.selectTab(cycle(Object.keys(tabs),this.tab,code==='KeyQ'?-1:1))
        this.root.focus({preventScroll:true})
      }
    }else if(code==='Enter'||code==='NumpadEnter'){
      if(e.target.matches('button:focus-visible:not([data-option])'))return false
      if(!repeat&&!this.inspect)$('[data-do="sq-arm-equip"]:not([hidden])')?.click()
    }else return false
    e.preventDefault()
    return true
  }
  pad(axes,b,press,dt){
    if(this.range)return this.range.pad(b,press,axes,dt)
    if(this.inspect&&press(0))return this.testFire()
    if(press(1))return this.back()
    if(press(2))return this.toggleInspect()
    if(press(11))return this.stage.reset()
    if(this.inspect&&press(13))return $('.arm-part:not([hidden])')?.click()
    if(this.inspect&&press(12))return $('.arm-power:not([hidden])')?.click()
    if(this.inspect&&press(10))return this.brace()
    if(!this.inspect&&this.slot==='presets'&&(press(10)||press(8)))return this.personalAction(press(8))
    const dir=this.setup.navigation(axes,b,dt)
    if(!b[6]&&!b[7])this.blockTrigger=false
    const zoom=this.blockTrigger?0:(b[7]?1:0)-(b[6]?1:0)
    const pan=this.inspect&&!this.setup.awaitNeutral?dt*480:0
    if(axes[2]||axes[3]||zoom||pan&&(axes[0]||axes[1])){
      this.stage.move({angle:axes[2]*dt*2.5,tilt:axes[3]*dt*1.8,zoom:Math.exp(zoom*dt*1.25),
        panX:axes[0]*pan,panY:axes[1]*pan})
    }
    if(this.inspect)return
    if(press(4)||press(5))return this.selectTab(cycle(Object.keys(tabs),this.tab,press(4)?-1:1))
    if(press(0))return $('[data-do="sq-arm-equip"]:not([hidden])')?.click()
    if(press(3))return this.undo()
    if(dir)this.step(dir)
  }
}
