import {actionLabel} from './control-hints.js'
import {$,$$,esc,ico,toast} from './ui.js'
import {actions,byId,allowedTriggers,bindingName,codeName,chord,conflicts,deviceNames,editBinding,
  gestures,isCustom,modifiers,resetBinding,slotDefault,slotValue,validCode,wheelCode} from './bindings.js'

const sections=[...new Set(actions.map(a=>a.section))]
const name=i=>i%2?'Alternate':'Primary'
const cancel='<button class="btn slim" data-edit="cancel">Cancel</button>'
const dialogButton=(key,label,primary=false)=>`<button class="btn slim ${primary?'primary':''}" data-edit="${key}">${label}</button>`
const notes={
  sprint:'Hold to run or toggle while moving forward.',
  crouch:'On Xbox, aim and push the stick sideways as you press crouch to peek.',
  ammo:'Changes ammunition for the equipped weapon. Lower the sights on Xbox.',
  grenade:'Hold to preview the arc. Release to throw.',
  grenadeCancel:'Escape also cancels the throw.',
  swap:'Tap to draw the other firearm. Double tap switches soldier by default.',
  power:'On Xbox, press while aiming with a variable optic.',
  quick:'Aim first on Xbox. Press once for Move or a planned route. Double tap to cover your heading or resume scanning.',
  identify:'While aiming at a guard.',
  clear:'Hold off target while aiming on Xbox.',
  dialUp:'While aiming with a scope.',dialDown:'While aiming with a scope.',
  dialLeft:'While aiming with a scope.',dialRight:'While aiming with a scope.',
  knife:'On Xbox, lower the sights to perform a takedown.',
  interact:'With A shared, an available interaction takes priority over vaulting.',
  mapPan:'Drag to pan a zoomed map.',
  wheel:'Press for tap or release selection. Toggle always waits for confirmation.',
  back:'Escape remains available to cancel and unlock the pointer.',
  hud:'Temporary Full view over Simple, Custom or Off.'
}
export class BindingEditor{
  constructor(app){
    this.app=app;this.device=0;this.section='';this.query='';this.changed=false
    this.padKeys=new Set()
  }
  get settings(){return this.app.settings}
  page(){
    return `<div class="input-page enters stack">
      <div class="input-filters row wrap">
        <div class="row input-devices" aria-label="Device">${deviceNames.map((text,i)=>
          `<button data-device="${i}">${ico(i?'pad':'key',19)}${text}</button>`).join('')}</div>
        <select id="bind-section" aria-label="Control category"><option value="">All categories</option>
          ${sections.map(section=>`<option ${this.section===section?'selected':''}>${esc(section)}</option>`).join('')}</select>
        <input type="search" id="bind-search" placeholder="Search actions or keys" aria-label="Search actions or keys" value="${esc(this.query)}">
        <label class="row"><input type="checkbox" id="bind-changes" ${this.changed?'checked':''}>Changed</label>
        <button class="btn slim" id="bind-reset">${ico('rotate')}Reset all</button>
      </div>
      <div id="stick-layout" class="row wrap"><span class="eyebrow">Swap sticks</span>
        ${[['swapSticks','Field & wheel'],['swapMapSticks','Tactical map'],['swapMenuSticks','Menus, editor & range']].map(([prop,label])=>
          `<label class="row"><input type="checkbox" data-opt="${prop}" ${this.settings[prop]?'checked':''}>${label}</label>`).join('')}
      </div>
      <div class="input-intro row wrap between"><p id="bind-help"></p><span class="hint" id="bind-count" aria-live="polite"></span></div>
      <div class="input-list" id="bind-list"></div>
      <dialog id="bind-dialog" aria-labelledby="bind-title"></dialog>
    </div>`
  }
  mount(){
    this.dialog=$('#bind-dialog')
    this.dialog.oncancel=e=>{e.preventDefault();this.close()}
    this.dialog.onclick=e=>{
      const choice=e.target.closest('button')?.dataset.edit
      if(choice)this.choose(choice)
    }
    this.dialog.oncontextmenu=e=>e.preventDefault()
    for(const b of $$('[data-device]'))b.onclick=()=>{this.device=+b.dataset.device;this.paint()}
    $('#bind-section').oninput=e=>{this.section=e.target.value;this.paint()}
    $('#bind-search').oninput=e=>{this.query=e.target.value;this.paint()}
    $('#bind-changes').oninput=e=>{this.changed=e.target.checked;this.paint()}
    $('#bind-reset').onclick=()=>this.confirmReset()
    $('#bind-list').onclick=e=>{
      const b=e.target.closest('button')
      if(!b)return
      if(b.dataset.restore)this.confirmReset(b.dataset.restore)
      else this.open(b.dataset.bind,+b.dataset.slot)
    }
    this.paint()
  }
  paint(){
    const s=this.settings,device=this.device
    for(const b of $$('[data-device]'))b.setAttribute('aria-pressed',+b.dataset.device===device)
    $('#stick-layout').hidden=!device
    $('#bind-help').textContent=device?'Select a slot, then press a button or hold two together. Tap and Hold can share a button.':
      'Select a slot, then press a key, click or scroll. Combine with Ctrl, Alt or Shift. Esc always cancels.'
    const slots=[device*2,device*2+1],query=this.query.trim().toLowerCase()
    let html='',last='',count=0
    for(const a of actions){
      const {id,section}=a,label=actionLabel(this.app,a)
      if(this.section&&this.section!==section||this.changed&&!isCustom(s,id,device))continue
      const values=slots.map(i=>bindingName(slotValue(s,id,i)))
      if(![label,section,...values].join(' ').toLowerCase().includes(query))continue
      if(section!==last){
        if(last)html+='</section>'
        last=section
        html+=`<section><div class="input-row input-head"><h3>${esc(section)}</h3><span>Primary</span><span>Alternate</span></div>`
      }
      count++
      const modified=isCustom(s,id,0)||isCustom(s,id,1)
      const note=notes[id]||''
      html+=`<div class="input-row ${modified?'modified':''}">
        <span class="input-label">${esc(label)}${note?`<small>${esc(note)}</small>`:''}</span>
        ${slots.map((i,j)=>{
          const current=values[j],changed=current!==bindingName(slotDefault(s,id,i))
          return `<button data-bind="${id}" data-slot="${i}" class="input-slot ${changed?'edited':''} ${current==='—'?'empty':''}"
            aria-label="${esc(label+' · '+name(i)+' · '+(current==='—'?'Unbound':current))}">${esc(current)}</button>`
        }).join('')}
        <button data-restore="${id}" class="input-reset" aria-label="Reset ${esc(label)}" title="Reset this action" ${modified?'':'disabled'}>${ico('rotate',17)}</button>
      </div>`
    }
    $('#bind-list').innerHTML=html?html+'</section>':'<p class="pane">No matching actions. Try another category or clear the filters.</p>'
    $('#bind-count').textContent=count+' action'+(count===1?'':'s')
  }
  get active(){return this.dialog?.open&&this.dialog.isConnected}
  start(){
    this.app.input.router.reset()
    this.padKeys.clear()
    this.dialog.showModal()
  }
  confirmReset(id){
    this.resetId=id
    this.current=null;this.listening=false
    const title=id?'Reset '+actionLabel(this.app,byId[id])+'?':'Reset all bindings?'
    this.dialog.innerHTML=`<div class="eyebrow">Controls</div><h2 id="bind-title">${esc(title)}</h2>
      <p>${id?'Restore both devices for this action. Any conflicting assignments will be cleared.':'Restore the default keyboard, mouse and Xbox bindings and stick layout.'}</p>
      <div class="row end">${cancel+dialogButton('reset','Restore defaults',true)}</div>`
    this.start()
  }
  open(id,i){
    const value=slotValue(this.settings,id,i),fallback=slotDefault(this.settings,id,i)||byId[id].defaults[i>>1][0]
    this.current={id,i,code:value?.code,trigger:(value||fallback)?.trigger||'press'}
    this.listen();this.start()
  }
  listen(){
    this.listening=true;this.padKeys.clear()
    this.paintDialog()
  }
  paintDialog(){
    const {id,i,code,trigger}=this.current,action=byId[id],pad=i>1
    const value=code?{code,trigger}:null
    const collisions=code?conflicts(this.settings,id,i,value):[]
    const swap=collisions.length===1&&editBinding(this.settings,id,i,value,'swap')
    const prompt=pad?'Press an Xbox button or combination':'Press a key, click here or scroll'
    const current=bindingName(slotValue(this.settings,id,i))
    const choices=allowedTriggers(action,code||'')
    const warning=collisions.length?`<div class="bind-conflict" role="alert">Already used by <b>${collisions.map(c=>esc(actionLabel(this.app,byId[c.id]))+' · '+esc(byId[c.id].section)).join(', ')}</b>. Replace clears ${collisions.length===1?'that slot':'those slots'}.</div>`:''
    this.dialog.innerHTML=`<div class="eyebrow">${esc(deviceNames[i>>1])} &nbsp; / &nbsp; ${esc(action.section)} &nbsp; / &nbsp; ${name(i)}</div>
      <h2 id="bind-title">${esc(actionLabel(this.app,action))}</h2>
      <div class="bind-capture ${this.listening?'listening':''}" role="status">
        <span>${this.listening?prompt:'New binding'}</span><strong>${this.listening?esc(current):esc(codeName(code))}</strong>
        <small>${this.listening?'Current assignment':'Replaces '+esc(current)}</small>
      </div>
      <div class="bind-modes row wrap">${choices.map(mode=>`<button class="tab" aria-pressed="${mode===trigger}" data-edit="${mode}">${gestures[mode]}</button>`).join('')}</div>
      <p class="muted">${trigger==='press'?'Starts immediately and stays active while held.':trigger==='toggle'?'Press once to enable, again to disable.':trigger==='tap'?'Activates on release unless a paired hold has already fired.':'Activates after '+(action.delay??.5)+' seconds. Can share an input with Tap.'}</p>
      ${pad&&code?.includes('+')?'<p class="muted">Press the buttons in order. Held actions such as Aim and Fire stay active in combinations.</p>':''}
      ${warning}
      <div class="row wrap end bind-buttons">${dialogButton('clear','Unbind')}${this.listening?'':dialogButton('listen','Try again')}${cancel}
      ${swap?dialogButton('swap','Swap'):''}${code?dialogButton(collisions.length?'replace':'save',collisions.length?'Replace':'Apply',true):''}</div>`
    if(this.active)this.dialog.querySelector(this.listening?'[data-edit=cancel]':'.primary')?.focus({preventScroll:true})
  }
  close(){
    this.listening=false;this.current=null;this.padKeys.clear()
    if(this.active)this.dialog.close()
  }
  choose(choice){
    if(choice==='cancel')return this.close()
    if(choice==='reset'){
      if(this.resetId)this.settings.bindings=resetBinding(this.settings,this.resetId)
      else Object.assign(this.settings,{bindings:{},swapSticks:false,swapMapSticks:false,swapMenuSticks:false})
      for(const b of $$('#stick-layout input'))b.checked=this.settings[b.dataset.opt]
    }else{
      const state=this.current
      if(!state)return
      if(choice==='listen')return this.listen()
      if(Object.hasOwn(gestures,choice)){
        state.trigger=choice
        this.paintDialog();return
      }
      const {id,i,code,trigger}=state
      const changes=editBinding(this.settings,id,i,choice==='clear'?null:{code,trigger},choice)
      if(!changes)return
      this.settings.bindings=changes
    }
    const focus=this.current
    this.app.persist('bindings')
    this.close();this.paint()
    if(focus)$(`[data-bind="${focus.id}"][data-slot="${focus.i}"]`)?.focus({preventScroll:true})
    toast(choice==='reset'?'Default bindings restored':choice==='clear'?'Binding cleared':'Binding saved',1450)
  }
  record(code){
    const st=this.current
    if(!validCode(code,st.i>>1)){
      this.dialog.querySelector('.bind-capture span').textContent='Try a different key or button'
      return
    }
    const choices=allowedTriggers(byId[st.id],code)
    if(!choices.length){
      this.dialog.querySelector('.bind-capture span').textContent='Use a key or button you can hold'
      return
    }
    st.code=code
    if(!choices.includes(st.trigger))st.trigger=choices[0]
    this.listening=false;this.paintDialog()
  }
  captureKey(e,down){
    if(!this.active)return false
    if(e.code==='Escape'){
      e.preventDefault()
      if(down)this.close()
      return true
    }
    if(!this.listening||this.current.i>1)return true
    e.preventDefault()
    if(e.repeat||e.metaKey)return true
    if(down?!modifiers[e.code]:modifiers[e.code])
      this.record(chord(e.code,this.app.input.modifiers(e)))
    return true
  }
  captureMouse(e,down){
    if(!this.active)return false
    if(this.listening&&this.current.i<2&&down&&!e.target.closest('button')){
      e.preventDefault()
      this.record(chord('Mouse'+e.button,this.app.input.modifiers(e)))
    }
    return true
  }
  captureWheel(e){
    if(!this.active)return false
    if(this.listening&&this.current.i<2){
      e.preventDefault();this.record(chord(wheelCode(e),this.app.input.modifiers(e)))
    }
    return true
  }
  capturePad(raw,last){
    if(!this.active)return false
    const press=i=>raw[i]&&!last[i]
    if(this.listening&&this.current.i>1){
      for(let i=0;i<raw.length;i++)if(press(i))this.padKeys.add('Pad'+i)
      const names=[...this.padKeys]
      if(names.some(k=>!raw[+k.slice(3)])){
        this.record(chord(names.at(-1),names));this.padKeys.clear()
      }else if(names.length)this.dialog.querySelector('.bind-capture strong').textContent=codeName(names.join('+'))
      return true
    }
    // Use fixed dialog navigation so a user can always repair a broken
    // menu binding. Ignore the release of the button that opened capture.
    if(press(1))this.close()
    else if(press(0))this.dialog.querySelector('button:focus')?.click()
    else if(press(12)||press(13)||press(14)||press(15)){
      const buttons=[...this.dialog.querySelectorAll('button')]
      const index=buttons.indexOf(document.activeElement),step=press(12)||press(14)?-1:1
      buttons[(index+buttons.length+step)%buttons.length].focus()
    }
    return true
  }
}
