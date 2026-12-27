import {$,$$,esc,head,ico,key,write} from './ui.js'
import {leaders,names} from './sim.js'
import {KITS,ROLES,TOOLS,WEAPONS,DEFAULT_SQUAD,validSquad,kitName} from './kits.js'
import {MEDICAL_HP,AMMO_MAGS,SCAN_SECONDS,ARM_SECONDS} from './equipment.js'
import {drawItem} from './armory.js'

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
const roleText={
  rifleman:`Restore ${MEDICAL_HP} HP to yourself and allies within ${TOOLS.medkit.radius} m. Riflemen treat critical wounds when it’s safe.`,
  support:`Share up to ${AMMO_MAGS} spare magazines within ${TOOLS.ammo.radius} m. Support soldiers refill low reserves automatically.`,
  recon:`Tag visible guards up to ${TOOLS.scanner.radius} m away for ${SCAN_SECONDS} s. Order Watch sector for a shared scan.`,
  engineer:'One hit disables a truck. Armor takes two. Order Suppress on a vehicle to request a shot.',
  heavy:'One heavy rocket disables an armored carrier or a truck. Order Suppress on a vehicle for a shot.',
  grenadier:'Fire an arcing explosive round. On Suppress, grenadiers target visible guards clear of friendlies.',
  miner:`Only guards trigger the mine. It arms in ${ARM_SECONDS} s. Switch to this soldier to place one.`
}
const hints={
  carbine:'Balanced fire',lmg:'Wide suppression',sniper:'Magnified sight',pdw:'Close range'
}
const buttons=(list,side)=>list.map((id,i)=>{
  const kit=KITS[id],title=esc(member(side,i)+' · '+kitName(kit))
  return `<span data-kit="${id}" title="${title}" aria-label="${title}">${badge(kit.role)}<span>${kit.short||ROLES[kit.role].short}</span></span>`
}).join('')

export function setupButton(squad){
  return `<button class="sq-open" data-do="setup" aria-label="Squad setup">
    <strong>Squad setup</strong><span class="sq-icons">${buttons(squad,0)}</span>${ico('right',20)}</button>`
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
function roster(side,remote){
  return `<section class="sq-roster ${remote?'sq-other':'sq-own'}" data-side="${side}" aria-label="${remote?'Partner’s squad':'Your squad'}">
      <div class="sq-heading"><h2>${leaders[side]}</h2><span class="mono">${remote?'Partner':'Your squad'}</span></div>
    ${[0,1,2,3,4].map(i=>{
      const label=i===0?'Lead':i%2?'Pair 0'+Math.ceil(i/2):''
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

export class SquadSetup {
  constructor(app){
    this.app=app
    window.addEventListener('resize',()=>{if(this.active)this.draw()})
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
      return `<div class="sq-line" data-side="${i}"><b>${leaders[i]}</b><span class="sq-icons">${buttons(team,i)}</span></div>`
    }
    return `<div class="sq-summary">${line(0)}${line(1)}</div>
      ${locked?`<span class="sq-locked">${ico('lock',16)} Kits locked</span>`:
        '<button class="btn slim" data-do="net-setup">Squad setup</button>'}`
  }
  show(net=null){
    // Incoming changes must never reset the partner's focus or scroll position.
    if(net&&$('#squad-setup')){this.partner(net);return}
    this.net=net
    this.side=Number(net?.role==='guest')
    const app=this.app,fromBrief=app.history.at(-1)==='brief'
    this.slot=0;this.undo=[];this.padWait=0;this.padDir=''
    const subtitle=net?net.map.name:fromBrief?app.map.name:'Pre-deployment'
    const extra=`<span class="sq-save mono" role="status"></span>`
    const option=(id,label,icon,shortcut)=>`<button data-do="sq-${id}" class="btn slim">${ico(icon,16)}${label}<span class="pad-key">${key(shortcut)}</span></button>`
    $('#screen').innerHTML=head('Squad setup',subtitle,extra)+`
      <div id="squad-setup" class="${net?'sq-coop':''} enters">
        <div class="sq-board">
          ${roster(this.side,false)}
          <section class="sq-kit" aria-label="Assigned kit">
            <div class="sq-heading"><h2>Role <span id="sq-for"></span></h2><span class="sq-any">No role limits</span></div>
            <div class="sq-roles" role="group" aria-label="Choose a role">
              ${roles.map(role=>`<button data-do="sq-role" data-role="${role}">${badge(role)}${ROLES[role].name}</button>`).join('')}
            </div>
            <div class="sq-details" aria-live="polite"></div>
          </section>
          ${net?roster(1-this.side,true):''}
        </div>
        <div class="sq-actions">
          ${option('all','Apply to all','group','LB')}
          ${option('default','Reset squad','rotate','RB')}
          ${option('undo','Undo','undo','Y')}
          <span class="sq-command">${key('↑ ↓','D-pad ↕')} Soldier ${key('← →','↔')} Role</span>
          <button data-do="sq-done" class="btn primary">${key('Esc','A')} Done ${ico('check',18)}</button>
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
        delete el.dataset.kit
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
  }
  person(el,id,remote=false){
    if(el.dataset.kit===id)return
    const k=KITS[id]
    if(remote&&el.dataset.kit&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      el.animate?.([{backgroundColor:'#92decd61'},{backgroundColor:'transparent'}],{duration:850})
    }
    el.dataset.kit=id
    el.querySelector('.sq-sign').innerHTML=badge(k.role)
    el.querySelector('.sq-role').innerHTML=ROLES[k.role].name+(k.specialty?
      `<span class="sq-long"> · ${k.specialty}</span><span class="sq-short"> ${k.short}</span>`:'')
  }
  paint(){
    const squad=this.app.squad,kit=KITS[squad[this.slot]],gun=WEAPONS[kit.weapon],tool=TOOLS[kit.tool]
    this.status()
    for(const el of $$('.sq-own .sq-person')){
      const i=+el.dataset.slot
      this.person(el,squad[i])
      el.setAttribute('aria-pressed',String(i===this.slot))
    }
    $('#sq-for').textContent=' / '+member(this.side,this.slot)
    for(const b of $$('.sq-roles button'))b.setAttribute('aria-pressed',String(b.dataset.role===kit.role))
    $('[data-do="sq-undo"]').disabled=!this.undo.length
    $('[data-do="sq-all"]').disabled=squad.every(id=>id===kit.id)
    $('[data-do="sq-default"]').disabled=same(squad,DEFAULT_SQUAD)
    const options=kit.specialty?`<div class="sq-special" role="group" aria-label="Engineer equipment">
      ${key('E','X')}${engineers.map(k=>`<button data-do="sq-gear" data-id="${k.id}" aria-pressed="${k===kit}">${k.specialty}</button>`).join('')}
    </div>`:''
    const detail=$('.sq-details')
    if(detail.dataset.kit===kit.id)return
    // Only replace equipment that changed. Keep the weapon preview in place
    // when changing the selected soldier to one with the same kit.
    const focus=document.activeElement?.dataset.id
    detail.dataset.kit=kit.id
    detail.innerHTML=`<div class="sq-primary">
      <div class="sq-weapon-title"><div><span class="mono">${gun.type}</span><h3>${gun.name}</h3></div><span>${hints[gun.id]}</span></div>
      <canvas data-model="${gun.id}" aria-label="${gun.name}"></canvas>
      <div class="sq-stats">${[['Magazine',gun.mag],['Reserve',gun.reserve],['Damage',gun.near+' → '+gun.far],['Reload',gun.reload+' s']].map(([label,v])=>`<div><span>${label}</span><b>${v}</b></div>`).join('')}</div>
    </div>
    ${options}
    <div class="sq-equipment"><canvas data-model="${kit.tool}" aria-label="${tool.name}"></canvas>
      <div><h3>${tool.name} <span>×${kit.charges}</span><small>${key('X','Hold X')} Equip</small></h3><p>${roleText[kit.id]}</p></div>
    </div>`
    if(focus&&kit.specialty)$('.sq-special [aria-pressed=true]').focus({preventScroll:true})
    this.draw()
  }
  draw(){
    for(const canvas of $$('.sq-details canvas'))drawItem(canvas,canvas.dataset.model)
  }
  select(slot){
    const next=(slot+5)%5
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
  }
  assign(id){
    const squad=this.app.squad.slice()
    if(id==='engineer'&&KITS[squad[this.slot]].role==='engineer')return
    squad[this.slot]=id;this.change(squad)
  }
  action(id,b){
    const squad=this.app.squad
    if(!this.active)return
    switch(id){
      case 'sq-member':this.select(+b.dataset.slot);break
      case 'sq-role':this.assign(b.dataset.role);break
      case 'sq-gear':{
        const next=squad.slice()
        next[this.slot]=b.dataset.id;this.change(next);break
      }
      case 'sq-all':this.change(squad.map(()=>squad[this.slot]));break
      case 'sq-default':this.change(DEFAULT_SQUAD.slice());break
      case 'sq-undo':if(this.undo.length)this.change(this.undo.pop(),false);break
      case 'sq-done':this.app.back();break
    }
  }
  step(dir){
    const kit=KITS[this.app.squad[this.slot]]
    const delta=dir==='Up'||dir==='Left'?-1:1
    if(dir==='Up'||dir==='Down')this.select(this.slot+delta)
    else this.assign(roles[(roles.indexOf(kit.role)+delta+roles.length)%roles.length])
    this.app.sound.tick()
  }
  key(e){
    if(e.code.startsWith('Arrow'))this.step(e.code.slice(5))
    else if(e.code==='KeyE'&&!e.repeat)this.cycleGear()
    else if(e.code==='KeyZ'&&e.ctrlKey&&!e.repeat)this.action('sq-undo')
    else return false
    e.preventDefault()
    return true
  }
  cycleGear(){
    const list=$$('.sq-special button')
    if(list.length)list[(list.findIndex(b=>b.getAttribute('aria-pressed')==='true')+1)%list.length].click()
  }
  pad(axes,b,press,dt){
    if(press(0)||press(1))return this.app.back()
    if(press(2))this.cycleGear()
    if(press(3))$('[data-do="sq-undo"]').click()
    if(press(4))$('[data-do="sq-all"]').click()
    if(press(5))$('[data-do="sq-default"]').click()
    const dir=b[12]||axes[1]<-.6?'Up':b[13]||axes[1]>.6?'Down':b[14]||axes[0]<-.6?'Left':b[15]||axes[0]>.6?'Right':''
    this.padWait=Math.max(0,this.padWait-dt)
    if(dir&&(!this.padWait||this.padDir!==dir)){
      this.step(dir);this.padWait=this.padDir===dir?.19:.4
    }
    this.padDir=dir
    if(axes[3])$('#screen').scrollTop+=axes[3]*dt*800
  }
}
