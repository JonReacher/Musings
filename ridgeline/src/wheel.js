import {padLayout,promptFor} from './bindings.js'
import {$,key,ico} from './ui.js'
import {actions,defaults,sector} from './orders.js'
import {wheelDirection} from './gamepad.js'
import {orderProblem} from './command-target.js'
import {liveSoldiers,livePairs} from './commands.js'
import {leaders,activeRule,modes} from './sim.js'
import {groupName} from './squad.js'
import {PI,TAU} from './world.js'

const compass=['Top','Right','Bottom','Left']
const commands=defaults.main
const round=x=>Math.round(x*100)/100
const polar=(theta,r)=>[round(300+r*Math.sin(theta)),round(300-r*Math.cos(theta))]
const labelAt=(direction,radius)=>polar(direction*PI/2,radius)
function slice(i,outer,inner,gap=2.4){
  const lo=(i-.5)*PI/2,hi=(i+.5)*PI/2
  const start=polar(lo+gap/outer,outer),end=polar(hi-gap/outer,outer)
  const a=polar(hi-gap/inner,inner),b=polar(lo+gap/inner,inner)
  return `M${start}A${outer} ${outer} 0 0 1 ${end}L${a}A${inner} ${inner} 0 0 0 ${b}Z`
}
function ringSegment(i,radius){
  const a=polar((i-.5)*PI/2+0.02,radius),b=polar((i+.5)*PI/2-0.02,radius)
  return `M${a}A${radius} ${radius} 0 0 1 ${b}`
}
// The tactical map and field wheel use the same four cardinal hit areas.
export function dial(ids,{selection=-1,planning=null}={}){
  const root=planning?'tm':'rw'
  return `<div class="rw-disc">
  <svg class="rw-dial" viewBox="0 0 600 600" role="group" aria-label="Orders">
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
      const [x,y]=labelAt(i,205),lines=label.split(/ (?=[^ ]+$)/)
      const multi=lines.length>1
      const attributes=planning?`data-do="map-order" tabindex="0"`:''
      return `<g data-slot="${i}" data-cmd="${id}" class="rw-sector ${selection===i?'is-picked':''}" role="button" aria-label="${compass[i]} · ${label}" aria-pressed="${selection===i}" ${attributes}>
        <path class="rw-plate" d="${slice(i,283,128)}" fill="url(#${root}-base)"/>
        <path class="rw-selection" d="${slice(i,283,128)}" fill="url(#${root}-pick)"/>
        <path class="rw-accent" d="${ringSegment(i,287)}"/>
        <g class="rw-label" transform="translate(${x} ${y})">
          <g transform="translate(-20 ${multi?-54:-42})">${ico(icon,40)}</g>
          ${lines.map((s,k)=>`<text font-size="29" y="${(multi?16:28)+k*29}">${s.toUpperCase()}</text>`).join('')}
        </g>
        <g class="rw-lock" transform="translate(${labelAt(i,268)})"><g transform="translate(-8 -8)">${ico('lock',16)}</g></g>
      </g>`
    }).join('')}
    <circle cx="300" cy="300" r="113" class="rw-center-bg"/>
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
  if(slot>=0)tip.setAttribute('transform',`rotate(${slot*90} 300 300)`)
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
    this.waitCentered=false;this.moved=false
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
    this.active=false;this.held=false
    this.root.classList.remove('on');this.root.replaceChildren()
    this.clearInput()
  }
  back(){this.close()}
  problem(id){
    const {sim,side,group}=this.app
    return orderProblem(sim,side,group,id)
  }
  choose(){
    if(!this.active)return
    if(this.app.waiting||this.index===-1){this.close();return}
    const cmd=commands[this.index],why=this.problem(cmd)
    if(why&&this.latched){this.describe();return}
    this.close()
    if(why)this.app.feedback(why)
    else this.app.order(cmd)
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
    else{
      this.aimSticks(axes)
      if(direction===14||direction===15)this.app.input.selectPair(direction)
      if(direction===12||direction===13)this.cycle(direction===12?-1:1)
      if(press(0)||press(4))this.choose()
    }
    if(off(4))this.release('pad')
  }
  cycle(step){
    this.hover(this.index<0?0:(this.index+step+commands.length)%commands.length)
    this.waitCentered||=this.lastStick>=0;this.lastStick=-1;this.rest=0
  }
  aimSticks([h,v]){
    if(!this.active)return
    if(this.waitCentered){
      if(Math.hypot(h,v)<.2){this.waitCentered=false;this.describe()}
      return
    }
    const n=wheelDirection(h,v,this.lastStick)
    if(n>=0){
      this.rest=0;this.hover(n)
    }else if(this.lastStick>=0&&this.held&&!this.latched){
      // Let the stick spring back just before LB releases.
      this.rest=.16
    }
    this.lastStick=n
  }
  hover(index){
    if(!this.active||index===this.index)return
    this.index=index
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
      </div>
      ${dial(commands,{selection:this.index})}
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
    const controls=pad?`<span>${key(padLayout(settings).move)} Point</span><span>${hint('wheelPrevItem wheelNextItem','↑ ↓')} Step</span>`:
      `<span>${key('Mouse')} Point</span><span>${hint('wheelLeft wheelUp wheelDown wheelRight','← ↑ ↓ →')} Select</span>`
    const confirm=this.latched?hint('wheelConfirm',pad?'A':'Click'):'Release '+hint('wheel',pad?'LB':'Q')
    this.hints.innerHTML=`${controls}
      <span class="rw-send${this.latched?' confirm':''}">${confirm} Send</span>
      <button data-do="rw-back">${hint('wheelBack',pad?'B':'RMB')} Cancel</button>`
  }
  describe(){
    const {pad,settings}=this.app,stick=padLayout(settings).move
    const id=commands[this.index],why=id&&this.problem(id)
    const title=id?actions[id][0]:'Quick orders'
    const help=id?why||actions[id][2]:
      !pad?'Point at an order or use the arrow keys.':
      this.waitCentered?'Center the '+(stick==='LS'?'left':'right')+' stick to select a new order.':
      this.latched?'Point with '+stick+' or step with '+promptFor(settings,'wheelPrevItem wheelNextItem',true,'D-pad up and down')+'.':
      'Point with '+stick+' and release '+this.app.input.label('wheel')+' to give an order.'
    const html=`<span class="rw-order-title ${why?'red':''}">${title}</span> <span>${help}</span>`
    if(this.info.innerHTML!==html)this.info.innerHTML=html
  }
  status(){
    const {sim,side,group}=this.app
    const pairs=livePairs(sim,side,group),live=liveSoldiers(sim,side,group)
    refreshGroupButtons(this.root,sim,side)
    for(const node of this.disc.querySelectorAll('.rw-sector')){
      const disabled=String(!!this.problem(node.dataset.cmd))
      if(node.getAttribute('aria-disabled')!==disabled)node.setAttribute('aria-disabled',disabled)
    }
    const shared=(fn,mixed)=>pairs.every(o=>fn(o)===fn(pairs[0]))?fn(pairs[0]):mixed
    const mode=live.length?shared(o=>modes[o.mode],'Split orders'):'Unavailable'
    const rule=live.length?shared(activeRule,'Mixed rules'):''
    const html=`<div class="rw-recipients"><small>${leaders[side]} · ${live.length} up</small><strong>${groupName(sim,side,group)}</strong></div>
      <div class="rw-position"><b>${mode}</b><small>${rule}</small></div>`
    if(this.lastStatus!==html){this.center.innerHTML=html;this.lastStatus=html}
  }
}
