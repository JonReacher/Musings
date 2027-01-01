import {keyHint} from './control-hints.js'
import {promptFor} from './bindings.js'
import {$,$$,esc,head,ico,key,write} from './ui.js'
import {leaders,names} from './sim.js'
import {COOP_ROSTER_SIZE} from './squad.js'
import {KITS,ROLES,TOOLS,DEFAULT_SQUAD,validSquad,kitName,loadout,seat} from './kits.js'
import {roleText} from './armory-details.js'
import {drawItem} from './armory.js'
import {ArmoryUI} from './armory-ui.js'
import {ARMORY,SLOTS,partLabel} from './arsenal.js'

const roles=Object.keys(ROLES)
const engineers=Object.values(KITS).filter(k=>k.role==='engineer')
const insignia={
  rifleman:'M4 17V12L16 5L28 12V17L16 10Z M4 26V21L16 14L28 21V26L16 19Z',
  support:'M5 24V11L8 6L11 11V24Z M13 24V8L16 3L19 8V24Z M21 24V11L24 6L27 11V24Z M5 27H27V29H5Z',
  recon:'M16 4A12 12 0 1 0 16 28A12 12 0 1 0 16 4 M16 7A9 9 0 1 1 16 25A9 9 0 1 1 16 7 M15 1H17V11H15Z M21 15H31V17H21Z M15 21H17V31H15Z M1 15H11V17H1Z M14 14H18V18H14Z',
  engineer:'M28 9A8 8 0 0 1 18 19L8 29A3.6 3.6 0 0 1 3 24L13 14A8 8 0 0 1 23 4L18 9L23 14Z M5 26A1.5 1.5 0 1 0 8 26A1.5 1.5 0 1 0 5 26'
}
const badge=role=>`<svg class="sq-badge" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="${insignia[role]}"/></svg>`
const member=(side,i)=>i===0?leaders[side]:names[side][i-1]
function weaponSummary(gun){
  const fitted=SLOTS.filter(s=>gun.slots[s]!==ARMORY[gun.id].slots[s])
  return fitted.length?[gun.name,...fitted.map(s=>partLabel(gun,s,gun.slots[s])[0])].join(' · '):''
}
const buttons=(list,side)=>list.map((value,i)=>{
  const {kit,primary,sidearm}=loadout(value)
  const title=esc([member(side,i),kitName(kit),primary.name,sidearm.name].join(' · '))
  return `<span data-kit="${kit.id}" title="${title}" aria-label="${title}">${badge(kit.role)}<span>${kit.short||ROLES[kit.role].short}</span></span>`
}).join('')

export function setupButton(squad){
  return `<button class="sq-open" data-do="setup" aria-label="Squad setup">
    <strong>Squad setup <small>&amp; Armory</small></strong><span class="sq-icons">${buttons(squad,0)}</span>${ico('right',20)}</button>`
}
export function kitDebrief(sim){
  const used=sim.friendlies.reduce((sum,u)=>sum+KITS[u.kit].charges-u.charges,0)
  if(!used)return ''
  const {healedHP,roundsShared,scanTags,blastKills}=sim.stats
  const disabled=sim.vehicles.filter(v=>!v.integrity).length
  const lines=[
    ['rifleman',healedHP,'HP restored'],
    ['support',roundsShared,roundsShared===1?'round shared':'rounds shared'],
    ['recon',scanTags,scanTags===1?'scan tag':'scan tags'],
    ['engineer',disabled,disabled===1?'vehicle disabled':'vehicles disabled'],
    ['engineer',blastKills,blastKills===1?'blast kill':'blast kills']
  ]
  return `<section class="sq-results" aria-label="Equipment results">
    <div class="mono"><span>${sim.coop?'Both squads':'Squad equipment'}</span>
      <span>${used} ${used===1?'charge':'charges'} used</span></div>
    ${lines.filter(([,n])=>n>0).map(([role,n,label])=>
      `<span>${badge(role)}<b>${n}</b> ${label}</span>`).join('')}
  </section>`
}
function roster(side,remote,size){
  const sections=size===COOP_ROSTER_SIZE?['Lead','Squadmates']:['Lead','Pair 01','','Pair 02']
  return `<section class="sq-roster ${remote?'sq-other':'sq-own'}" data-side="${side}" aria-label="${remote?'Partner’s squad':'Your squad'}">
      <div class="sq-heading"><h2>${leaders[side]}</h2><span class="mono">${remote?'Partner':'Your squad'}</span></div>
    ${Array.from({length:size},(_,i)=>{
      const label=sections[i]
      const tag=remote?'div':'button'
      return `${label?`<div class="sq-section">${label}</div>`:''}
        <${tag} class="sq-person" data-slot="${i}" ${remote?'aria-live="polite" aria-atomic="true"':'data-do="sq-member"'}>
          <span class="sq-sign"></span><span class="sq-name"><strong>${member(side,i)}</strong>
          ${!i&&!remote?'<small>You</small>':''}</span><span class="sq-role"></span>
          ${remote?'':ico('right',18)}
        </${tag}>`
    }).join('')}
  </section>`
}
const same=(a,b)=>a.every((id,i)=>id===b[i])
const direction=(axes,b)=>b[12]||axes[1]<-.6?'Up':b[13]||axes[1]>.6?'Down':
  b[14]||axes[0]<-.6?'Left':b[15]||axes[0]>.6?'Right':''

export class SquadSetup {
  constructor(app){
    this.app=app
    this.armory=new ArmoryUI(this)
    window.addEventListener('resize',()=>{
      if(this.active)this.armory.active?this.armory.resize():this.draw()
    })
  }
  get active(){
    return this.app.screen==='setup'||this.app.screen==='online'&&this.app.net?.editing
  }
  // Keep the lobby informative even when only the other player is editing.
  lobby(net){
    const side=Number(net.role==='guest')
    const locked=net.suspended
    const line=i=>{
      const team=net.squads[i]||(i===side?this.app.squad:null)
      if(!team||i!==side&&!net.approved&&!locked)return ''
      return `<div class="sq-line" data-side="${i}"><b>${leaders[i]}</b><span class="sq-icons">${buttons(team.slice(0,COOP_ROSTER_SIZE),i)}</span></div>`
    }
    return `<div class="sq-summary">${line(0)}${line(1)}</div>
      ${locked?`<span class="sq-locked">${ico('lock',16)} Kits locked</span>`:
        '<button class="btn slim" data-do="net-setup">Squad setup</button>'}`
  }
  show(net=null){
    // Incoming changes must never reset the partner's focus or scroll position.
    if(net&&$('#squad-setup')){this.partner(net);return}
    this.net=net
    this.size=net?COOP_ROSTER_SIZE:DEFAULT_SQUAD.length
    this.side=Number(net?.role==='guest')
    const app=this.app,fromBrief=app.history.at(-1)==='brief'
    this.slot=0;this.undo=[];this.resetNavigation()
    const subtitle=net?net.map.name:fromBrief?app.map.name:'Pre-deployment'
    const extra=`<span class="sq-save mono" role="status"></span>`
    const option=(id,label,icon,shortcut)=>`<button data-do="sq-${id}" class="btn slim">${ico(icon,16)}${label}<span class="pad-key">${key(promptFor(app.settings,{all:'setupAll',default:'setupReset',undo:'setupUndo'}[id],true,shortcut))}</span></button>`
    $('#screen').innerHTML=head('Squad setup',subtitle,extra)+`
      <div id="squad-setup" class="${net?'sq-coop':''} enters">
        <div class="sq-board">
          ${roster(this.side,false,this.size)}
          <section class="sq-kit" aria-label="Assigned kit">
            <div class="sq-heading"><h2>Role <span id="sq-for"></span></h2><span class="sq-any">No role limits</span></div>
            <div class="sq-roles" role="group" aria-label="Choose a role">
              ${roles.map(role=>`<button data-do="sq-role" data-role="${role}">${badge(role)}${ROLES[role].name}</button>`).join('')}
            </div>
            <div class="sq-details" aria-live="polite"></div>
          </section>
          ${net?roster(1-this.side,true,this.size):''}
        </div>
        <div class="sq-actions">
          ${option('all','Apply to all','group','LB')}
          ${option('default','Reset squad','rotate','RB')}
          ${option('undo','Undo','undo','Y')}
          <span class="sq-command">${keyHint(this.app.settings,'setupUp setupDown','↑ ↓','D-pad ↕')} Soldier ${keyHint(this.app.settings,'setupLeft setupRight','← →','↔')} Role</span>
          <button data-do="sq-done" class="btn primary">${keyHint(this.app.settings,'setupDone','Esc','A')} Done ${ico('check',18)}</button>
        </div>
      </div>`
    this.paint()
    if(net)this.partner(net)
  }
  partner(net){
    const other=1-this.side,team=net.approved&&net.squads[other]
    $('.bar-sub').textContent=net.map.name
    const column=$('.sq-other')
    column.classList.toggle('waiting',!team)
    column.querySelector('.sq-heading .mono').textContent=team?'Live':'Waiting'
    for(const el of $$('.sq-other .sq-person')){
      const id=team?.[+el.dataset.slot]
      if(!id){
        delete el.dataset.kit;delete el.dataset.loadout
        el.removeAttribute('title');el.removeAttribute('data-custom')
        el.querySelector('.sq-sign').innerHTML=ico('person')
        el.querySelector('.sq-role').textContent='—'
      }else this.person(el,id,true)
    }
    this.highlight(net)
    this.status()
  }
  highlight(net){
    const other=net.role==='host'?1:0
    const slot=net.approved&&net.squads[other]?net.partnerSlot:-1
    const label=$('.sq-other .sq-heading .mono')
    if(label&&net.approved&&net.squads[other])label.textContent=slot>=0?'Editing':'Live'
    const selector=net.editing?'.sq-other .sq-person':'.sq-line[data-side="'+other+'"] [data-kit]'
    for(const [i,el] of $$(selector).entries())el.toggleAttribute('data-selecting',i===slot)
  }
  status(){
    const el=$('.sq-save'),n=this.net
    el.textContent=this.localOnly?'Session only':n?.approved?n.ready?'Both ready':'Live updates':'Saved on device'
    if(this.armory.active)this.armory.status(el.textContent)
  }
  person(el,value,remote=false){
    if(el.dataset.loadout===value)return
    const {kit:k,primary,sidearm}=loadout(value)
    if(remote&&el.dataset.kit&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      el.animate?.([{backgroundColor:'#92decd61'},{backgroundColor:'transparent'}],{duration:850})
    }
    el.dataset.kit=k.id
    el.dataset.loadout=value
    el.toggleAttribute('data-custom',value!==k.id)
    const summary=[kitName(k),primary.name,sidearm.name].join(' · ')
    el.title=[summary,weaponSummary(primary),weaponSummary(sidearm)].filter(Boolean).join('\n')
    el.querySelector('.sq-sign').innerHTML=badge(k.role)
    el.querySelector('.sq-role').innerHTML=ROLES[k.role].name+(k.specialty?
      `<span class="sq-long"> · ${k.specialty}</span><span class="sq-short"> ${k.short}</span>`:'')+
      `<span class="sq-guns">${esc(primary.name)}<span> · ${esc(sidearm.name)}</span></span>`
  }
  paint(){
    const squad=this.app.squad.slice(0,this.size),value=squad[this.slot]
    const {kit,primary:gun,sidearm}=loadout(value),tool=TOOLS[kit.tool]
    this.status()
    for(const el of $$('.sq-own .sq-person')){
      const i=+el.dataset.slot
      this.person(el,squad[i])
      el.setAttribute('aria-pressed',String(i===this.slot))
    }
    $('#sq-for').textContent=' / '+member(this.side,this.slot)
    for(const b of $$('.sq-roles button'))b.setAttribute('aria-pressed',String(b.dataset.role===kit.role))
    $('[data-do="sq-undo"]').disabled=!this.undo.length
    $('[data-do="sq-all"]').disabled=squad.every(id=>id===value)
    $('[data-do="sq-default"]').disabled=same(squad,DEFAULT_SQUAD)
    const options=kit.specialty?`<div class="sq-special" role="group" aria-label="Engineer equipment">
      ${keyHint(this.app.settings,'specialty','E','X')}${engineers.map(k=>`<button data-do="sq-gear" data-id="${k.id}" aria-pressed="${k===kit}">${k.specialty}</button>`).join('')}
    </div>`:''
    const detail=$('.sq-details')
    if(detail.dataset.loadout===value)return
    // Only replace equipment that changed. Keep the weapon preview in place
    // when changing the selected soldier to one with the same kit.
    const focus=document.activeElement?.dataset.id
    detail.dataset.kit=kit.id
    detail.dataset.loadout=value
    detail.innerHTML=`<div class="sq-primary">
      <div class="sq-weapon-title"><div><span class="mono">${gun.type}</span><h3>${esc(gun.name)}</h3></div>
        <button data-do="sq-armory" class="btn sq-open-armory">${keyHint(this.app.settings,'armory','W','RT')}<span>Armory<small>Weapons &amp; attachments</small></span>${ico('right',18)}</button></div>
      <canvas data-do="sq-inspect" data-model="${gun.id}" aria-label="${esc(gun.name)}"></canvas>
      <div class="sq-stats">${[[gun.belt?'Belt':'Magazine',gun.mag+' / '+gun.reserve],
        ['DMG 10 / 100 m',gun.near*(gun.pellets||1)+' → '+gun.far*(gun.pellets||1)],
        [gun.pellets?'Per shell':'Reload',gun.reload+' s']].map(([label,v])=>`<div><span>${label}</span><b>${v}</b></div>`).join('')}
        <button data-do="sq-sidearm" title="Customize sidearm"><span>Sidearm ${ico('right',13)}</span><b>${esc(sidearm.name)}</b></button></div>
    </div>
    ${options}
    <div class="sq-equipment"><button data-do="sq-equipment" title="Inspect field gear" aria-label="Inspect ${tool.name} in Armory">
      <canvas data-model="${kit.tool}" aria-label="${tool.name}"></canvas>${ico('full',15)}</button>
      <div><h3>${tool.name} <span>×${kit.charges}</span><small>${keyHint(this.app.settings,'kit','X','Hold X')} Equip</small></h3><p>${roleText[kit.id]}</p></div>
    </div>`
    if(focus&&kit.specialty)$('.sq-special [aria-pressed=true]').focus({preventScroll:true})
    if(!this.armory.active)this.draw()
  }
  draw(){
    const {primary}=loadout(this.app.squad[this.slot])
    for(const canvas of $$('.sq-details canvas'))drawItem(canvas,canvas.dataset.model===primary.id?primary:canvas.dataset.model,
      {assetQuality:this.app.settings.assetQuality})
  }
  select(slot){
    const next=(slot+this.size)%this.size
    if(next===this.slot)return
    this.slot=next
    this.net?.publishSlot()
    this.paint()
    $('.sq-own [aria-pressed=true]').scrollIntoView({block:'nearest'})
  }
  change(squad,remember=true){
    const previous=this.app.squad
    if(!validSquad(squad)||same(previous,squad))return
    if(this.net&&!this.net.setSquad(squad))return
    if(remember){
      this.undo.push(previous)
      if(this.undo.length>25)this.undo.shift()
    }
    this.app.squad=squad
    this.localOnly=!write('squad',squad)
    this.paint()
    return true
  }
  undoChange(){
    if(!this.undo.length)return false
    const previous=this.undo.pop()
    if(this.change(previous,false))return true
    this.undo.push(previous)
    return false
  }
  assign(id,specialty=false){
    const squad=this.app.squad.slice()
    const {kit,primary,sidearm}=loadout(squad[this.slot])
    if(!specialty&&id===kit.role)return
    const next=KITS[id]
    squad[this.slot]=seat(next,next.role===kit.role?primary:undefined,sidearm)
    this.change(squad)
  }
  action(id,b){
    const squad=this.app.squad
    if(!this.active)return
    if(this.armory.active)return this.armory.action(id,b)
    switch(id){
      case 'sq-armory':case 'sq-inspect':case 'sq-sidearm':case 'sq-equipment':
        this.armory.open(member(this.side,this.slot),id==='sq-sidearm'?'sidearm':id==='sq-equipment'?'gear':'primary');break
      case 'sq-member':this.select(+b.dataset.slot);break
      case 'sq-role':this.assign(b.dataset.role);break
      case 'sq-gear':this.assign(b.dataset.id,true);break
      case 'sq-all':this.change(squad.slice().fill(squad[this.slot],0,this.size));break
      case 'sq-default':this.change(squad.map((kit,i)=>i<this.size?DEFAULT_SQUAD[i]:kit));break
      case 'sq-undo':this.undoChange();break
      case 'sq-done':this.app.back();break
    }
  }
  step(dir){
    const {kit}=loadout(this.app.squad[this.slot])
    const delta=dir==='Up'||dir==='Left'?-1:1
    if(dir==='Up'||dir==='Down')this.select(this.slot+delta)
    else this.assign(roles[(roles.indexOf(kit.role)+delta+roles.length)%roles.length])
    this.app.sound.tick()
  }
  key(e){
    if(e.code.startsWith('Arrow')){
      if(e.repeat&&this.awaitArrow){e.preventDefault();return true}
      this.awaitArrow=false
    }
    if(this.armory.active)return this.armory.key(e)
    if(e.code.startsWith('Arrow'))this.step(e.code.slice(5))
    else if(e.code==='KeyE'&&!e.repeat)this.cycleGear()
    else if(e.code==='KeyW'&&!e.repeat&&!e.ctrlKey)$('[data-do="sq-armory"]').click()
    else if(e.code==='KeyZ'&&e.ctrlKey&&!e.repeat)this.action('sq-undo')
    else return false
    e.preventDefault()
    return true
  }
  cycleGear(){
    const list=$$('.sq-special button')
    if(list.length)list[(list.findIndex(b=>b.getAttribute('aria-pressed')==='true')+1)%list.length].click()
  }
  // A stick or arrow held while inspecting a fitting must never change
  // the soldier's role when the player returns to Squad setup.
  resetNavigation(){
    const input=this.app.input
    this.awaitArrow=true
    this.awaitNeutral=!!direction(input.previousAxes||[],input.padButtons||[])
    this.padWait=0;this.padDir=''
  }
  navigation(axes,b,dt){
    const dir=direction(axes,b)
    if(this.awaitNeutral){this.awaitNeutral=!!dir;return}
    this.padWait=Math.max(0,this.padWait-dt)
    if(!dir){this.padDir='';return}
    if(this.padWait&&this.padDir===dir)return
    this.padWait=this.padDir===dir?.19:.4
    this.padDir=dir
    return dir
  }
  pad(axes,b,press,dt){
    if(this.armory.active)return this.armory.pad(axes,b,press,dt)
    if(press(0)||press(1))return this.app.back()
    if(press(7))return $('[data-do="sq-armory"]').click()
    if(press(2))this.cycleGear()
    if(press(3))$('[data-do="sq-undo"]').click()
    if(press(4))$('[data-do="sq-all"]').click()
    if(press(5))$('[data-do="sq-default"]').click()
    const dir=this.navigation(axes,b,dt)
    if(dir)this.step(dir)
    if(axes[3])$('#screen').scrollTop+=axes[3]*dt*800
  }
}
