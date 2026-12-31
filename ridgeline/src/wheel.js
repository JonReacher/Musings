import {padLayout,promptFor} from './bindings.js'
import {$,$$,key,head,btn,ico,write,toast,esc} from './ui.js'
import {actions,pages,presets,defaults,validLayout,assign,sector,canStage} from './orders.js'
import {wheelDirection} from './gamepad.js'
import {aimedCasualty,orderProblem,specialistHint} from './command-target.js'
import {liveSoldiers,livePairs} from './commands.js'
import {leaders,activeRule,seesGuard} from './sim.js'
import {groupName} from './squad.js'
import {dist,PI,TAU} from './world.js'

const pageNames=Object.keys(pages)
const compass=['Top','Upper right','Right','Lower right','Bottom','Lower left','Left','Upper left']
const filters={movement:'Move',contact:'Engage',formation:'Formation',signals:'Coordinate',menus:'Submenus'}
// Short catalog copy for laptop screens. Retain the full hints on hover.
const summaries={
  move:'Go now. Keep your draft.',
  hold:'Stop. Keep the current fire rule.',
  follow:'Form up and follow me.',
  route:'Plan a stop without moving.',
  recon:'Scan a stop and report contacts.',
  moveRoute:'Start the planned route.',
  undoPoint:'Remove the last planned stop.',
  clearDraft:'Erase all planned stops.',
  pauseRoute:'Pause or resume movement.',
  mark:'Share a location or guard.',
  flankL:'Take a wide arc to the left.',
  flankR:'Take a wide arc to the right.',
  slip:'Advance low and hold fire.',
  push:'Advance with weapons free.',
  cover:'Find cover from this direction.'
}
const pagesAfter=p=>pageNames[(pageNames.indexOf(p)+1)%pageNames.length]
const round=x=>Math.round(x*100)/100
const polar=(theta,r)=>[round(300+r*Math.sin(theta)),round(300-r*Math.cos(theta))]
const labelAt=(direction,radius)=>polar(direction*PI/4,radius)
function slice(i,outer,inner,gap=2.4,step=PI/4){
  const lo=(i-.5)*step,hi=(i+.5)*step
  const start=polar(lo+gap/outer,outer),end=polar(hi-gap/outer,outer)
  const a=polar(hi-gap/inner,inner),b=polar(lo+gap/inner,inner)
  return `M${start}A${outer} ${outer} 0 0 1 ${end}L${a}A${inner} ${inner} 0 0 0 ${b}Z`
}
function ringSegment(i,radius,step=PI/4){
  const a=polar((i-.5)*step+0.02,radius),b=polar((i+.5)*step-0.02,radius)
  return `M${a}A${radius} ${radius} 0 0 1 ${b}`
}
// Planning uses four generous cardinal sectors. The field and editor share
// the same compass, annular hit areas and selection marker with eight slots.
export function dial(ids,{edit=false,selection=-1,planning=null}={}){
  const root=planning?'tm':edit?'wh':'rw',step=TAU/ids.length
  return `<div class="rw-disc ${edit?'rw-preview':''}">
  <svg class="rw-dial" viewBox="0 0 600 600" role="group" aria-label="${edit?'Command slots':'Orders'}">
    <defs>
      <radialGradient id="${root}-base" gradientUnits="userSpaceOnUse" cx="300" cy="300" r="300">
        <stop offset=".39" stop-color="#0e1918" stop-opacity=".96"/>
        <stop offset=".94" stop-color="#172727" stop-opacity=".95"/>
      </radialGradient>
      <radialGradient id="${root}-pick" gradientUnits="userSpaceOnUse" cx="300" cy="300" r="300">
        <stop offset=".39" stop-color="#f49a40"/>
        <stop offset=".94" stop-color="#ffbd6a"/>
      </radialGradient>
    </defs>
    <circle class="rw-circle" cx="300" cy="300" r="295"/>
    <circle class="rw-circle" cx="300" cy="300" r="120"/>
    <g class="rw-index">${Array.from({length:80},(_,i)=>`<path d="M${polar(i*TAU/80,294)}L${polar(i*TAU/80,i%10===0?284:290)}"/>`).join('')}</g>
    ${ids.map((id,i)=>{
      const label=planning?.[id]?.label||actions[id][0],icon=actions[id][1]
      const direction=i*8/ids.length
      const [x,y]=labelAt(direction,planning?205:210)
      const multi=label.includes(' ')&&(planning||label.length>10||id==='flankL')
      const lines=multi?label.split(/ (?=[^ ]+$)/):[label]
      const size=planning?29:multi?21:label.length>11?18:label.length>=10?20:22
      const menu=id.startsWith('@')
      const attributes=planning?`data-do="map-order" data-cmd="${id}" tabindex="0"`:edit?'data-do="wh-slot" tabindex="0"':''
      return `<g data-slot="${i}" class="rw-sector ${selection===i?'is-picked':''} ${menu?'rw-sub':''}" role="button" aria-label="${compass[direction]} · ${label}" aria-pressed="${selection===i}" ${attributes}>
        <path class="rw-plate" d="${slice(i,283,128,2.4,step)}" fill="url(#${root}-base)"/>
        <path class="rw-selection" d="${slice(i,283,128,2.4,step)}" fill="url(#${root}-pick)"/>
        <path class="rw-accent" d="${ringSegment(i,287,step)}"/>
        <g class="rw-label" transform="translate(${x} ${y})">
          <g transform="translate(${planning?-20:-16} ${planning?(multi?-54:-42):multi?-38:-30})">${ico(icon,planning?40:32)}</g>
          ${lines.map((s,k)=>`<text font-size="${size}" y="${(multi?16:28)+k*(planning?29:22)}">${s.toUpperCase()}</text>`).join('')}
        </g>
        ${edit||menu?'':`<g class="rw-lock" transform="translate(${labelAt(direction,268)})"><g transform="translate(-8 -8)">${ico('lock',16)}</g></g>`}
        ${menu?`<g class="rw-menu-dots" transform="rotate(${45*i} 300 300)"><circle cx="293" cy="33" r="2.2"/><circle cx="300" cy="33" r="2.2"/><circle cx="307" cy="33" r="2.2"/></g>`:''}
      </g>`
    }).join('')}
    ${edit||planning?'<circle cx="300" cy="300" r="113" class="rw-center-bg"/>':
      '<path class="rw-center-bg" fill-rule="evenodd" d="M300 187a113 113 0 1 0 0 226a113 113 0 1 0 0-226 M300 261a39 39 0 1 1 0 78a39 39 0 1 1 0-78"/>'}
    <path class="rw-indicator" d="M291 187L300 173L309 187Z" hidden/>
  </svg>
  <div class="rw-center"></div>
  </div>`
}
export function selectSector(disc,slot){
  for(const node of disc.querySelectorAll('.rw-sector')){
    const selected=Number(node.dataset.slot)===slot
    node.classList.toggle('is-picked',selected)
    node.setAttribute('aria-pressed',String(selected))
  }
  const tip=disc.querySelector('.rw-indicator')
  tip.toggleAttribute('hidden',slot===-1)
  if(slot>=0)tip.setAttribute('transform',`rotate(${slot*360/disc.querySelectorAll('.rw-sector').length} 300 300)`)
}
export function groupButtons(app,prefix){
  const direct=app.pad&&!app.settings.cyclePairs
  const directions=['','←','→']
  return `<div class="rw-pairs" role="group" aria-label="Recipients">
    ${(direct?[1,0,2]:[0,1,2]).map(i=>{
      const active=app.group===i
      const id=i?'pair'+i:'all'
      const shortcut=!app.pad?key(app.input.label(id)):direct&&directions[i]?key(app.input.label(id)):''
      return `<button data-do="${prefix}-group" data-group="${i}" class="rw-pair ${active?'chosen':''}" aria-pressed="${active}">${shortcut}<span>${groupName(app.sim,app.side,i)}</span></button>`
    }).join('')}
    </div>`
}
// A leader swap or reinforcements can change recipients while the map or wheel stays open.
export function refreshGroupButtons(root,sim,side){
  if(!sim.coop&&!sim.operation)return
  for(const button of root.querySelectorAll('.rw-pair')){
    const name=groupName(sim,side,+button.dataset.group)
    if(button.lastElementChild.textContent!==name)button.lastElementChild.textContent=name
  }
}
export function slotAt(e,box,relative=false){
  const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5
  const d=Math.hypot(x,y)
  return d>(relative?.57:.505)?-1:sector(x,y,relative?.105:.20)
}
const statusOf=o=>o.ready?'Next on standby':o.staged?'On standby':o.draft.length?o.draft.length+' planned':
  o.paused?'Paused':o.mode==='focus'?'Target only':o.mode==='suppress'?'Suppressing':activeRule(o)
const aimName=(app,p)=>{
  const sim=app.sim,g=sim.units[p.id]
  if(g?.role==='guard'&&g.hp>0)return 'Guard'
  if(p.offMap)return 'Off map'
  const site=sim.intel?.find(site=>dist(p,site)<4)
  if(site)return site.name+(site.done?' · Secured':' · Intel')
  if(sim.prisoner&&dist(p,sim.prisoner)<=1.75)return sim.map.teamRescue?'Scout':'Prisoner'
  if(sim.notebook)return app.screen==='map'?'Map point':'Target'
  if(sim.operation){
    const op=sim.operation,task=op.stages[op.stage].goals.find(g=>g.active&&dist(p,g)<=4.8)
    if(task)return 'Objective '+task.code
  }else if(dist(p,sim.extract)<=4.8)return 'Extraction'
  return app.screen==='map'?'Map point':'Target'
}

export class Radial {
  constructor(app){
    this.app=app;this.root=$('#wheel');this.active=false
    this.root.addEventListener('pointerdown',e=>{
      if(!this.active||app.input.locked||e.button!==0||e.target.closest('button'))return
      this.pointer(e,false)
    })
    this.root.addEventListener('click',e=>{
      const control=e.target.closest('button')
      if(!this.active||!control)return
      switch(control.dataset.do){
        case 'rw-group':app.setGroup(+control.dataset.group);break
        case 'rw-back':this.back();break
        case 'rw-setup':this.configure();break
        case 'rw-page':this.openPage(control.dataset.page);break
      }
    })
  }
  get slow(){
    const app=this.app
    return this.active&&app.settings.wheelSlow&&!app.sim.coop&&!app.net?.connected
  }
  toggle(source,prior=[0,0,0,0]){
    const app=this.app
    if(this.active){this.choose();return}
    if(app.screen!=='game'||!app.sim||app.waiting)return
    if(app.sim.players[app.side].hp<=0){app.feedback('Wait for a revive to issue orders.');return}
    this.active=true;this.source=source
    this.held=true;this.latched=app.settings.toggle||source==='click'
    this.page='main';this.stack=[];this.target={...app.target()}
    const {yaw,pitch}=app.input.sight()
    this.casualty=app.screen==='game'?aimedCasualty(app.sim,app.side,yaw,pitch,this.target):null
    this.timer=0;this.clearInput()
    // A stride already in progress must never become an order.
    this.waitCentered=source==='pad'&&Math.hypot(prior[0],prior[1])>.2
    app.input.mouseFire=false;app.input.padSprint=false
    if(source!=='pad')app.input.mouseAim=false
    app.input.drag=null;app.input.reviveId=null;app.tapFire=false
    this.root.classList.add('on');this.paint();app.sound.tick()
  }
  clearInput(){
    this.index=-1;this.dx=0;this.dy=0;this.lastStick=-1;this.rest=0
    this.waitCentered=false;this.moved=false;this.strongFlick=false;this.stageBlocked=false
  }
  release(source){
    if(!this.active||this.source!==source||!this.held)return
    this.held=false
    if(this.latched)return
    if(this.index>=0){this.choose();return}
    // A key tap must latch even when a long render frame delays keyup.
    if(this.moved){this.close();return}
    this.latch()
  }
  latch(){
    this.latched=true;this.instructions();this.describe()
  }
  close(){
    this.active=false;this.held=false;this.stack=[]
    this.root.classList.remove('on');this.root.replaceChildren()
    this.clearInput()
  }
  back(){
    if(!this.active)return
    if(this.stack.length){this.openPage(this.stack.pop(),false);return}
    this.close()
  }
  configure(){
    const app=this.app
    app.wheelEditor.page=this.page
    app.wheelEditor.slot=Math.max(0,this.index)
    this.close();app.visit('layout')
  }
  nextPage(){this.openPage(pagesAfter(this.page))}
  openPage(page,add=true){
    if(this.page===page||!this.active||!pageNames.includes(page))return
    if(add){
      const pos=this.stack.indexOf(page)
      if(pos>=0)this.stack.length=pos
      else this.stack.push(this.page)
    }
    // A submenu reached on key release stays up until explicitly confirmed.
    this.latched=!this.held||this.latched
    this.page=page;this.clearInput()
    const axes=this.app.input.previousAxes
    this.waitCentered=this.app.pad&&Math.hypot(axes[0],axes[1])>.2
    this.paint();this.app.sound.tick(true)
  }
  problem(id){
    const {sim,side,group}=this.app
    if(id==='help'&&this.casualty){
      const patient=sim.units[this.casualty.point.id]
      if(!patient||patient.dead)return 'Teammate lost. Select another casualty.'
      if(patient.hp>0)return 'Teammate already revived.'
    }
    return orderProblem(sim,side,group,id,this.target)
  }
  choose(standby=false){
    if(!this.active)return
    if(this.app.waiting){this.close();return}
    if(this.index===-1){this.close();return}
    const app=this.app,cmd=app.layout[this.page][this.index]
    if(cmd.startsWith('@')){this.openPage(cmd.slice(1));return}
    const queue=cmd==='move'&&app.input.queueing()
    const why=this.problem(queue?'route':cmd)
    if(why){
      if(standby||this.latched){this.latch();return}
      this.close();app.feedback(why);return
    }
    let dest=this.target
    const g=app.sim.units[dest.id]
    if(g?.hp>0&&g.role==='guard'&&['mark','focus'].includes(cmd)&&
      (g.known>0||seesGuard(app.sim.world,app.sim.players[app.side],g)))dest={x:g.x,z:g.z,id:g.id}
    if(cmd==='help')dest=this.casualty?.point??null
    this.close()
    app.order(cmd,dest,queue,standby)
  }
  pointer(e,locked){
    if(!this.active)return
    if(locked){
      this.dx+=e.movementX;this.dy+=e.movementY
      const length=Math.hypot(this.dx,this.dy)
      if(length>86){this.dx*=86/length;this.dy*=86/length}
      this.hover(sector(this.dx,this.dy,12))
    }else{
      if(e.target.closest?.('button')){this.hover(-1);return}
      this.hover(slotAt(e,this.disc.getBoundingClientRect(),true))
    }
  }
  pad(axes,press,off,direction,dt=0){
    // Only time that passed *after* a spring return counts as neutral.
    if(this.rest>0&&(this.rest-=dt)<=0)this.hover(-1)
    if(press(1))this.back()
    else if(press(2))this.configure()
    else if(press(3))this.nextPage()
    else{
      this.aimSticks(axes)
      if(direction===14||direction===15)this.app.input.selectPair(direction)
      // Digital alternative to pointing at an octant. A latched choice has
      // no time limit, including the trip from the stick to the A button.
      if(direction===12||direction===13)this.cycle(direction===12?-1:1)
      if(press(5))this.stage()
      else if(press(0)||press(4))this.choose()
    }
    // Page changes and recipient changes can coincide with the release.
    // Never leave an open wheel expecting a second release of the same LB.
    if(off(4))this.release('pad')
  }
  cycle(step){
    this.hover(this.index<0?0:(this.index+step+8)%8)
    this.waitCentered||=this.lastStick>=0;this.lastStick=-1;this.rest=0
  }
  stage(){
    const cmd=this.app.layout[this.page][this.index]
    if(canStage(cmd))this.choose(true)
    // A failed attempt to stage must never turn into a live action on
    // release, even if both bumpers change in the same sample.
    else{this.stageBlocked=true;this.latch()}
  }
  aimSticks([h,v]){
    if(!this.active)return
    if(this.waitCentered){
      if(Math.hypot(h,v)<.2){this.waitCentered=false;this.describe()}
      return
    }
    const n=wheelDirection(h,v,this.lastStick),returning=n<0&&this.lastStick>=0
    this.lastStick=n
    if(n>=0){
      if(n!==this.index)this.strongFlick=false
      if(Math.hypot(h,v)>.62)this.strongFlick=true
      this.rest=0;this.hover(n)
    }else if(returning&&this.held&&!this.latched){
      // Out and back on a category drills in without lifting either thumb.
      // Never auto-issue an order. A short spring return still counts on LB up.
      const cmd=this.app.layout[this.page][this.index]
      if(this.strongFlick&&cmd?.startsWith('@'))this.openPage(cmd.slice(1))
      else this.rest=.16
    }
  }
  hover(index){
    if(!this.active||index===this.index)return
    this.index=index;this.stageBlocked=false
    if(index!==-1){
      this.moved=true;this.app.sound.tick()
      if(this.app.pad)this.app.input.rumble()
    }
    selectSector(this.disc,index)
    this.describe()
  }
  frame(dt){
    if(!this.active)return
    this.timer+=dt
    if(this.timer<.12)return
    this.timer=0
    if(!this.app.sim||this.app.waiting||this.app.sim.players[this.app.side].hp<=0){this.close();return}
    this.status()
    if(this.index>=0)this.describe()
  }
  paint(){
    if(!this.active)return
    const app=this.app
    this.root.innerHTML=`<section class="rw-layer" aria-label="Command wheel">
      <div class="rw-dock">
        <div class="rw-bar">
          <span class="rw-switch">${key(promptFor(app.settings,app.pad?'pair1 pair2':'wheelPrevPair wheelNextPair',app.pad,app.pad?'← →':'Scroll'))} <span>${app.pad&&app.settings.cyclePairs?'Cycle':'Squad'}</span></span>
          ${groupButtons(app,'rw')}
          <span class="rw-speed ${this.slow?'slow':''}">${this.slow?'25% speed':'Live'}</span>
        </div>
        <div class="rw-pages">${app.pad?key(app.input.label('wheelNext')):''}${pageNames.map(id=>`<button class="${this.page===id?'current':''}" data-do="rw-page" data-page="${id}" aria-pressed="${this.page===id}">${pages[id]}</button>`).join('')}</div>
      </div>
      ${dial(app.layout[this.page],{selection:this.index})}
      <div class="rw-help">
        <div class="rw-detail" aria-live="polite"></div>
        <div class="rw-keys"></div>
      </div>
    </section>`
    this.disc=this.root.querySelector('.rw-disc')
    this.center=this.disc.querySelector('.rw-center')
    this.info=this.root.querySelector('.rw-detail')
    this.hints=this.root.querySelector('.rw-keys')
    this.lastStatus=''
    selectSector(this.disc,this.index)
    this.status();this.instructions();this.describe()
  }
  instructions(){
    const {pad,settings}=this.app
    const hint=(id,original)=>key(promptFor(settings,id,pad,original))
    if(pad){
      this.hints.innerHTML=`<span>${key(padLayout(settings).move)} Point</span><span>${hint('wheelPrevItem wheelNextItem','↑ ↓')} Step</span>
        <span class="rw-send${this.latched?' confirm':''}">${this.latched?hint('wheelConfirm','A'):'Release '+hint('wheel','LB')} Select</span>
        <span class="rw-stage">${hint('wheelStage','RB')} Stage</span>
        <button data-do="rw-setup">${hint('wheelEdit','X')} Edit</button>
        <button data-do="rw-back">${hint('wheelBack','B')} ${this.stack.length?'Back':'Cancel'}</button>`
      this.stageHint=this.hints.querySelector('.rw-stage')
      this.stageHint.hidden=true
      return
    }
    this.stageHint=null
    this.hints.innerHTML=`<span>${key('Mouse')} Point</span><span>${this.latched?hint('wheelConfirm','Click'):'Release '+hint('wheel','Q')} Select</span>
      <span>${hint('wheelNext','R')} Page</span><button data-do="rw-setup">${hint('wheelEdit','V')} Edit wheel</button>
      <button data-do="rw-back">${hint('wheelBack','RMB')} ${this.stack.length?'Back':'Cancel'}</button>`
  }
  describe(){
    const app=this.app
    const id=app.layout[this.page][this.index]
    if(this.stageBlocked){
      this.info.innerHTML='<span class="rw-order-title">Cannot stage</span><span>Point to an order with a Stage prompt and use '+app.input.label('wheelStage',app.pad,true)+'.</span>'
      return
    }
    if(!id){
      if(this.stageHint)this.stageHint.hidden=true
      const hasMenu=app.layout[this.page].some(cmd=>cmd.startsWith('@'))
      const stick=padLayout(app.settings).move
      const help=app.pad&&this.waitCentered?'Center the '+(stick==='LS'?'left':'right')+' stick to select a new order.':
        app.pad&&this.latched?'Point with '+stick+' or step with '+promptFor(app.settings,'wheelPrevItem wheelNextItem',true,'D-pad up and down')+'.':
        app.pad&&hasMenu?'Flick '+stick+' out and back on a category to open it.':
        app.pad?'Point with '+stick+' and release '+app.input.label('wheel')+' to give an order.':
        hasMenu?'Point at an order or open a submenu with three dots.':'Point at an order to see its effect.'
      this.info.innerHTML=`<span class="rw-order-title">${pages[this.page]}</span> <span>${help}</span>`
      return
    }
    const pairs=livePairs(app.sim,app.side,app.group)
    const [label,,hint]=actions[id]
    const name=id==='pauseRoute'&&pairs.some(o=>o.paused)?'Resume route':
      id==='help'&&this.casualty?this.casualty.label:label
    const sub=id.startsWith('@')
    const queue=id==='move'&&app.input.queueing()
    const why=this.problem(queue?'route':id)
    const help=sub?app.layout[id.slice(1)].slice(0,3).map(k=>actions[k][0]).join(' · ')+' and more':
      queue?actions.route[2]:specialistHint(app.sim,app.side,app.group,id,this.target)||hint
    const stage=canStage(id)&&!queue&&!why
    if(this.stageHint)this.stageHint.hidden=!stage
    const waiting=stage&&pairs.some(o=>o.ready)
    const prefix=waiting?(pairs.every(o=>o.ready)?'Stage · ':'Split · '):''
    const html=`<span class="rw-order-title ${why?'red':''}">${sub?name:queue?'Add waypoint':prefix+name}</span> <span>${why||help}</span>`
    if(this.info.innerHTML!==html)this.info.innerHTML=html
  }
  status(){
    const {sim,side,group}=this.app
    const pairs=livePairs(sim,side,group)
    refreshGroupButtons(this.root,sim,side)
    for(const node of this.disc.querySelectorAll('.rw-sector')){
      const id=this.app.layout[this.page][node.dataset.slot]
      const disabled=!!this.problem(id)
      if(node.getAttribute('aria-disabled')!==String(disabled))node.setAttribute('aria-disabled',String(disabled))
      if(id==='pauseRoute'){
        const text=node.querySelector('text'),word=pairs.some(o=>o.paused)?'RESUME':'PAUSE'
        if(text.textContent!==word)text.textContent=word
      }
    }
    const live=liveSoldiers(sim,side,group)
    const mode=!pairs.length?'Unavailable':pairs.every(o=>statusOf(o)===statusOf(pairs[0]))?statusOf(pairs[0]):'Split orders'
    const target=aimName(this.app,this.target)
    const range=target==='Off map'?'':' · '+Math.round(dist(this.target,sim.players[side]))+' m'
    const html=`<div class="rw-recipients"><small>${leaders[side]} · ${live.length} up</small><strong>${groupName(sim,side,group)}</strong></div>
      <div class="rw-mark"><i></i></div>
      <div class="rw-position"><b class="${target==='Guard'?'red':''}">${target}${range}</b><small>${live.length?mode:'Unavailable'}</small></div>`
    if(this.lastStatus!==html){this.center.innerHTML=html;this.lastStatus=html}
  }
}

// Palette categories are independent of the five destination pages.
function catalogKeys(page,category){
  return Object.keys(actions).filter(id=>actions[id][3]===category&&id!=='@'+page)
}
function same(a,b){return a.every((x,i)=>x===b[i])}
function resetChoice(app,ed){
  const allowed=ed.page==='main'?Object.keys(presets):[]
  return !allowed.length
    ?btn('Restore this page','wh-default','rotate','slim')
    :`<div class="wh-presets row wrap"><span>Presets</span>${allowed.map(label=>{
      const isCurrent=same(presets[label],app.layout.main)
      return btn(label,'wh-preset','',`slim${isCurrent?' selected':''}`,`data-preset="${label}" aria-pressed="${isCurrent}"`)
    }).join('')}</div>`
}

export class WheelEditor {
  constructor(app){
    this.app=app;this.page='main';this.slot=0;this.history=[]
  }
  show(){
    this.clearDrag()
    const app=this.app
    this.filter=actions[app.layout[this.page][this.slot]][3]
    $('#screen').innerHTML=`${head('Command wheel','Customize orders',
      btn('Undo','wh-undo','undo','slim',this.history.length?'':'disabled')+
      btn('Use defaults','wh-reset','rotate','slim'))}
      <div class="wh-wrap enters">
        <nav class="wh-pages" aria-label="Wheel page">${pageNames.map(id=>`<button data-do="wh-page" data-page="${id}" aria-pressed="${this.page===id}">${ico(id==='main'?'wheel':actions['@'+id][1])}<span>${pages[id]}</span></button>`).join('')}</nav>
        <div class="wh-work">
          <div class="wh-work-left">
            <div class="wh-visual"></div>
            <div class="wh-layout-preset"></div>
          </div>
          <section class="wh-tools">
            <div class="wh-selector">
              <div class="wh-assign"><div class="eyebrow">Selected slot</div><h2 id="wh-title"></h2></div>
              <span class="wh-saved" aria-live="polite"></span>
            </div>
            <p class="wh-intro"></p>
            <nav class="wh-filters" aria-label="Command categories">${Object.entries(filters).map(([id,label])=>`<button data-do="wh-filter" data-filter="${id}">${label}</button>`).join('')}</nav>
            <div class="wh-catalog"></div>
          </section>
        </div>
        <div class="wh-help"></div>
      </div>`
    this.visual=$('.wh-visual')
    this.catalog=$('.wh-catalog')
    this.wrap=$('.wh-wrap')
    this.visual.addEventListener('pointerdown',e=>this.dragStart(e))
    this.visual.addEventListener('pointermove',e=>this.dragMove(e))
    this.visual.addEventListener('pointerup',e=>this.dragEnd(e))
    this.visual.addEventListener('pointercancel',()=>this.clearDrag())
    this.visual.addEventListener('dragover',e=>this.externalDrag(e))
    this.visual.addEventListener('drop',e=>this.externalDrop(e))
    this.catalog.addEventListener('dragstart',e=>{
      const src=e.target.closest('[data-order]')
      if(!src)return
      this.dragOrder=src.dataset.order
      e.dataTransfer.setData('text/plain',this.dragOrder)
      e.dataTransfer.effectAllowed='copy'
    })
    this.catalog.addEventListener('dragend',()=>this.clearDrag())
    this.draw()
    this.status()
    this.hints()
    if(app.pad)this.followFocus('[data-order="'+this.current[this.slot]+'"]')
  }
  hints(){
    this.usingPad=this.app.pad
    const hint=id=>key(this.app.input.label(id))
    $('.wh-intro').textContent=this.usingPad?'Pick a slot with '+padLayout(this.app.settings).menu+'. Choose an order with '+promptFor(this.app.settings,'navUp navDown navLeft navRight',true,'the D-pad')+' and '+this.app.input.label('confirm')+'.':'Pick a wheel slot, then choose an order below. Drag two slots to swap them.'
    $('.wh-help').innerHTML=`<span class="hint">${this.usingPad?hint('layoutPrev')+hint('layoutNext')+' Category':hint('wheel')+' Open in mission'}</span>
      <span class="hint">${hint('layoutPage')} Cycle pages</span>
      ${this.usingPad?'<span class="hint">'+hint('layoutUndo')+' Undo</span>':''}
      <span class="wh-tip">Assigning a command already on this page swaps its position.</span>`
  }
  get current(){return this.app.layout[this.page]}
  draw(){
    for(const node of this.wrap.querySelectorAll('[data-page]'))node.setAttribute('aria-pressed',String(this.page===node.dataset.page))
    const layout=this.current
    this.visual.innerHTML=dial(layout,{edit:true,selection:this.slot})
    this.disc=this.visual.querySelector('.rw-disc')
    const undo=$('[data-do="wh-undo"]')
    undo.disabled=!this.history.length
    this.drawSlots()
    $('.wh-layout-preset').innerHTML=resetChoice(this.app,this)
    this.drawCatalog()
  }
  drawSlots(){
    const id=this.current[this.slot]
    const [label,icon]=actions[id]
    $('#wh-title').innerHTML=`<span>${compass[this.slot]}</span><span class="wh-dash"> / </span> <span class="orange">${label}</span>`
    selectSector(this.disc,this.slot)
    const center=this.disc.querySelector('.rw-center')
    center.innerHTML=`${ico(icon,36)}<strong>${label}</strong><small>${compass[this.slot]}</small>`
  }
  drawCatalog(){
    for(const node of this.wrap.querySelectorAll('[data-filter]'))node.setAttribute('aria-pressed',String(this.filter===node.dataset.filter))
    this.catalog.innerHTML=catalogKeys(this.page,this.filter).map(id=>{
      const [label,icon,hint]=actions[id],slot=this.current.indexOf(id),picked=slot===this.slot
      return `<button class="wh-choice ${picked?'assigned':''}" data-do="wh-assign" data-order="${id}" draggable="true" aria-pressed="${picked}" title="${esc(hint)}">
        <span class="wh-key">${ico(icon)}<strong>${label}</strong>${picked?ico('check',17):slot>=0?`<span class="wh-swap" title="Swap with ${compass[slot]}" aria-label="Currently assigned to ${compass[slot]}">${ico('switch',17)}</span>`:''}</span>
        <span>${summaries[id]||hint}</span>
      </button>`
    }).join('')
  }
  status(saved){
    $('.wh-saved').innerHTML=saved===false?`${ico('alert',16)} This session only`:
      saved?`${ico('check',16)} Saved locally`:`${ico('save',16)} Auto-save`
  }
  selectPage(page){
    if(!pageNames.includes(page)||this.page===page)return
    this.page=page
    this.slot=0
    this.filter=actions[this.current[this.slot]][3]
    this.draw()
  }
  select(slot,keepFilter=false){
    if(!Number.isInteger(slot)||slot<0||slot>7)return
    this.slot=slot
    this.drawSlots()
    if(!keepFilter)this.filter=actions[this.current[slot]][3]
    this.drawCatalog()
  }
  followFocus(key){
    if(!key)return
    const node=typeof key==='string'?this.wrap.querySelector(key):key
    if(!node)return
    for(const el of $$('#screen .nav'))el.classList.remove('nav')
    node.classList.add('nav');node.focus({preventScroll:true})
    node.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  navigate(dir){
    const buttons=$$('#screen button:not([disabled])').filter(b=>b.offsetWidth)
    const focused=buttons.find(b=>b===document.activeElement)||buttons.find(b=>b.classList.contains('nav'))
    if(!focused)return this.followFocus($('.wh-choice.assigned')||$('.wh-choice'))
    const rows=[]
    for(const button of buttons){
      const y=button.offsetTop
      const row=rows.at(-1)
      if(!row||Math.abs(row[0].offsetTop-y)>6)rows.push([button])
      else row.push(button)
    }
    const index=rows.findIndex(r=>r.includes(focused)),row=rows[index]
    const delta=dir==='Up'||dir==='Left'?-1:1
    if(dir==='Left'||dir==='Right'){
      this.followFocus(row[(row.indexOf(focused)+delta+row.length)%row.length])
    }else{
      const next=rows[(index+delta+rows.length)%rows.length]
      const col=(row.indexOf(focused)+.5)/row.length
      this.followFocus(next[Math.floor(col*next.length)])
    }
    this.app.sound.tick()
  }
  pad(axes,b,press,off,dt){
    if(this.app.pad!==this.usingPad)this.hints()
    if(!this.app.pad)return false
    if(press(1))return false
    if(!document.activeElement?.matches('button:enabled'))this.followFocus($('.wh-choice.assigned')||$('.wh-choice'))
    if(press(3)){this.selectPage(pagesAfter(this.page));this.followFocus('.wh-choice.assigned');return true}
    if(press(2)){this.undo();this.followFocus('.wh-choice.assigned');return true}
    if(press(4)||press(5)){this.stepFilter(press(5)?1:-1);return true}
    if(Math.hypot(axes[0],axes[1])>.5)this.padPick(sector(axes[0],axes[1]))
    if(press(0))return false
    this.padWait=Math.max(0,(this.padWait||0)-dt)
    const dir=b[12]?'Up':b[13]?'Down':b[14]?'Left':b[15]?'Right':''
    if(dir&&(!this.padWait||dir!==this.padDir)){
      this.navigate(dir)
      this.padWait=this.padDir===dir?.15:.38
    }
    this.padDir=dir
    return true
  }
  stepFilter(step){
    const keys=Object.keys(filters),index=keys.indexOf(this.filter)
    this.filter=keys[(index+step+keys.length)%keys.length]
    this.drawCatalog();this.followFocus('.wh-choice:first-child')
  }
  padPick(slot){
    if(slot===this.slot||slot===-1)return
    const focused=document.activeElement?.dataset?.order
    this.select(slot,true)
    this.app.sound.tick()
    if(focused)this.followFocus('[data-order="'+focused+'"]')
  }
  change(fn,focus=''){
    const app=this.app
    const before={layout:validLayout(app.layout),slot:this.slot,page:this.page,filter:this.filter}
    fn()
    if(pageNames.every(k=>same(app.layout[k],before.layout[k])))return
    this.history.push(before)
    if(this.history.length>60)this.history.shift()
    this.save(focus)
  }
  save(focus){
    this.draw()
    this.status(write('wheel',this.app.layout))
    this.followFocus(focus)
  }
  undo(){
    const previous=this.history.pop()
    if(!previous)return
    this.app.layout=previous.layout;this.page=previous.page;this.slot=previous.slot;this.filter=previous.filter
    this.save()
  }
  setOrder(id,slot=this.slot,focus=false){
    if(!Object.hasOwn(actions,id)||id==='@'+this.page||slot<0||slot>=8)return
    if(this.current[slot]===id){this.select(slot);return}
    this.change(()=>{
      assign(this.app.layout,this.page,slot,id)
      this.slot=slot;this.filter=actions[id][3]
    },focus?'[data-order="'+id+'"]':'')
  }
  key(e){
    if(this.app.pad!==this.usingPad)this.hints()
    const slot=e.target.closest?.('[data-slot]')?.dataset.slot
    if((e.code==='Enter'||e.code==='Space')&&slot!=null){e.preventDefault();if(!e.repeat)this.select(+slot);return true}
    if(e.code==='KeyZ'&&(e.ctrlKey||e.metaKey)){e.preventDefault();if(!e.repeat)this.undo();return true}
    if(e.code==='KeyR'){e.preventDefault();if(!e.repeat)this.selectPage(pagesAfter(this.page));return true}
    if(e.code.startsWith('Arrow')){e.preventDefault();this.navigate(e.code.slice(5));return true}
    return false
  }
  action(id,b){
    if(this.app.pad!==this.usingPad)this.hints()
    const data=b.dataset
    switch(id){
      case 'wh-page':this.selectPage(data.page);break
      case 'wh-slot':
        if(performance.now()<(this.skipClick||0))return
        this.select(+data.slot)
        break
      case 'wh-filter':
        if(Object.hasOwn(filters,data.filter)){this.filter=data.filter;this.drawCatalog()}
        break
      case 'wh-assign':
        this.setOrder(data.order,this.slot,this.app.pad||b.classList.contains('nav')||b.matches(':focus-visible'))
        break
      case 'wh-preset':
        if(!Object.hasOwn(presets,data.preset))break
        this.change(()=>{this.app.layout.main=[...presets[data.preset]];this.filter=actions[this.current[this.slot]][3]})
        break
      case 'wh-default':
        this.change(()=>{this.app.layout[this.page]=[...defaults[this.page]];this.filter=actions[this.current[this.slot]][3]})
        break
      case 'wh-reset':
        this.change(()=>{this.app.layout=validLayout(null);this.filter=actions[this.current[this.slot]][3]})
        break
      case 'wh-undo':this.undo();break
    }
  }
  dragStart(e){
    const hit=e.target.closest('[data-slot]')
    if(e.button!==0||!hit)return
    this.skipClick=0
    hit.setPointerCapture(e.pointerId)
    this.drag={slot:+hit.dataset.slot,x:e.clientX,y:e.clientY,id:e.pointerId}
  }
  dragMove(e){
    const d=this.drag
    if(!d||d.id!==e.pointerId)return
    if(!d.active&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return
    if(!d.active){
      d.active=true
      this.visual.setPointerCapture(e.pointerId)
      this.disc.querySelector('[data-slot="'+d.slot+'"]').classList.add('wh-dragging')
    }
    this.dragGuide(e)
  }
  dragGuide(e){
    const slot=slotAt(e,this.disc.getBoundingClientRect())
    for(const node of this.disc.querySelectorAll('.rw-sector')){
      node.classList.toggle('wh-drop',Number(node.dataset.slot)===slot)
    }
    return slot
  }
  dragEnd(e){
    const d=this.drag
    if(!d||d.id!==e.pointerId)return
    if(d.active){
      this.skipClick=performance.now()+120
      const to=this.dragGuide(e)
      if(to!==-1&&to!==d.slot)this.setOrder(this.current[d.slot],to)
    }
    this.clearDrag()
  }
  externalDrag(e){
    if(!this.dragOrder)return
    e.preventDefault();e.dataTransfer.dropEffect='copy';this.dragGuide(e)
  }
  externalDrop(e){
    if(!this.dragOrder)return
    e.preventDefault()
    const to=this.dragGuide(e)
    if(to!==-1)this.setOrder(this.dragOrder,to)
    this.clearDrag()
  }
  clearDrag(){
    this.drag=null;this.dragOrder=null
    for(const node of this.disc?.querySelectorAll('.rw-sector')||[])node.classList.remove('wh-dragging','wh-drop')
  }
}
