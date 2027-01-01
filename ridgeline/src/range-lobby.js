import {keyHint} from './control-hints.js'
import {RangeRoom,benchProfile,benchTint} from './range-room.js'
import {ALPHABET,formatCode} from './network.js'
import {decodeBuild} from './arsenal.js'
import {plateEcho,benchSpacing,yardLines} from './range-session.js'
import {landscapeReady,firingLine} from './mesa.js'
import {esc} from './ui.js'

const number=i=>'0'+(i+1)
const nameOf=(member,i)=>member?.name||'Shooter '+(i+1)
const faceOf=t=>t.index*2+Number(t.steel)

export class RangeLobby{
  constructor(range){
    this.range=range
    this.sim=range.sim
    this.room=new RangeRoom(()=>this.refresh(),(...args)=>this.event(...args))
    this.badge=range.el('.range-party')
    this.panel=range.el('.range-lobby')
    this.panel.innerHTML=`<div class="lineup">
      <span class="eyebrow">Sierra Seca &nbsp; / &nbsp; Four shooters</span>
      <h2>Firing line</h2>
      <canvas class="firing-line" width="1680" height="300" aria-hidden="true"></canvas>
      <div class="bench-list"></div>
      <div class="range-entry">
        <label>Callsign<input class="range-name" maxlength="16" placeholder="Optional"></label>
        <button data-range="host">Host range</button>
        <label>Range code<input class="range-code" maxlength="9" autocomplete="off" spellcheck="false" placeholder="ABCD-EFGH"></label>
        <button data-range="join">Join</button>
      </div>
      <div class="range-invite">
        <div>Range code <b></b></div>
        <button data-range="leave">Leave</button>
      </div>
      <p class="code-hint">← → Change character &nbsp; ↑ ↓ Move between slots &nbsp; A Join</p>
      <p role="status"></p>
      <button data-range="resume">${keyHint(range.settings,'back','Esc','B')} Return to bench</button>
    </div>`
    this.name=range.el('.range-name')
    this.name.value=range.settings.callsign||''
    this.input=range.el('.range-code')
    this.input.onkeydown=e=>{
      if(e.code==='Enter'){e.preventDefault();e.stopPropagation();this.action('join')}
    }
    this.sim.onStrike=(card,x,y)=>this.room.local({t:'hit',face:faceOf(card),x,y})
    this.remote=[]
    this.refresh()
  }
  get visible(){return !this.panel.hidden}
  toggle(open){
    const r=this.range
    this.panel.hidden=!open
    for(const child of r.root.children)if(child!==this.panel)child.inert=open
    r.latch=r.right=r.held=r.tap=r.space=false
    r.p.burst=0
    r.blocked=true
    if(open)this.refresh()
    const focus=open?this.panel.querySelector('[data-range=resume]'):r.root
    focus.focus({preventScroll:true})
  }
  action(id){
    const {room,sim}=this
    if(id==='party')this.toggle(true)
    else if(id==='resume')this.toggle(false)
    else if(id==='leave')room.close('Disconnected. You can keep practicing solo.')
    else if(id.startsWith('bench')&&!room.active){
      sim.moveBench(+id.slice(5))
      room.seat=sim.bench
      this.refresh()
    }else if(id==='host'||id==='join'){
      room.open(benchProfile(this.name.value,sim.gun,faceOf(sim.card),this.mounted),
        sim.wind,id==='join'?this.input.value:null,sim.night,sim.fogOverride)
    }else return false
    return true
  }
  get mounted(){return this.sim.gun.slots.under==='bipod'&&this.sim.p.crouch}
  announce(){
    const face=faceOf(this.sim.card),mounted=this.mounted
    const me=this.room.members[this.room.seat]
    if(me&&(face!==me.face||mounted!==me.mounted))this.room.local({t:'post',face,mounted})
  }
  refresh(){
    const {range:r,sim,room,panel}=this
    const shared=room.ready&&!room.host
    const night=sim.desert&&(shared?room.night:r.app.night)
    const fogOverride=shared?room.fogOverride:sim.desert&&r.app.practice?.range?r.app.fogOverride:null
    if(sim.night!==night||sim.fogOverride!==fogOverride){
      sim.night=night
      sim.fogOverride=fogOverride
      sim.revision++
    }
    if(this.previewNight!==sim.night||this.previewFog!==fogOverride){
      this.previewNight=sim.night
      this.previewFog=fogOverride
      landscapeReady.then(()=>firingLine(r.el('.firing-line'),sim.night,r.scene.high,fogOverride))
    }
    if(room.ready&&sim.bench!==room.seat)sim.moveBench(room.seat)
    if(shared&&(sim.wind.mph!==room.wind.mph||sim.wind.heading!==room.wind.heading)){
      sim.wind=room.wind
      sim.predict()
      sim.revision++
    }
    if(this.lastMembers){
      for(let i=0;i<4;i++)if(this.lastMembers[i]&&!room.members[i])this.removeMarks(i)
    }
    this.lastMembers=room.members.slice()
    for(const el of r.root.querySelectorAll('.range-wind button'))el.disabled=shared
    r.el('[data-range=level]').disabled=room.active
    r.el('.range-wind label span').innerHTML=shared?'Host':keyHint(r.settings,'windDown windUp windLeft windRight','[ ]  , .','LB + D-pad')
    this.badge.innerHTML=keyHint(r.settings,'rangeLobby','P','Menu')+'Bench '+number(sim.bench)+' · '+(room.ready?room.members.filter(Boolean).length+' / 4':'Co-op')
    r.el('.range-entry').hidden=room.active
    r.el('.range-invite').hidden=!room.active
    r.el('.range-invite b').textContent=formatCode(room.code)
    if(this.visible){
      const people=room.members.map((u,i)=>{
        const me=i===sim.bench,gun=me?sim.gun:decodeBuild(u?.build)
        const name=u?nameOf(u,i):me?'You':'Open'
        const face=u?.face??faceOf(sim.card)
        return `<button data-range="bench${i}" style="--tint:${benchTint(i)}" aria-pressed="${me}" ${room.active?'disabled':''}>
          <small>Bench ${number(i)}${me?' · You':''}</small><b>${esc(name)}</b>
          <span>${gun?esc(gun.name):'Available'}${(me?this.mounted:u?.mounted)?' · Braced':''}</span>
          <span>${gun?yardLines[face>>1]+' yd · '+(face%2?'Steel':'Paper'):''}</span>
          <strong>${u?u.hits+' / '+u.shots+' hits':me?'Local':'—'}</strong>
        </button>`
      })
      const focus=document.activeElement?.dataset.range
      r.el('.bench-list').innerHTML=people.join('')
      if(focus?.startsWith('bench'))r.el('[data-range='+focus+']').focus()
    }
    r.el('.range-line').innerHTML=room.ready?room.members.map((m,i)=>m?
      `<span style="--tint:${benchTint(i)}">${number(i)} ${esc(m.name)} · ${m.hits}/${m.shots}</span>`:'').join(''):''
    panel.querySelector('[role=status]').textContent=room.status||(room.ready?
      (room.host?'Share this code with up to three friends. You control the wind.':'Connected. The host controls the wind. Each bench keeps its own score.')+
        (sim.fogOverride?' Fog visibility is '+sim.fogOverride+' m.':''):
      'Pick a bench or host a private WebRTC range. Anyone with the code can join. Only share it with people you trust.')
    r.labels()
  }
  removeMarks(seat,only){
    for(const t of only?[only]:this.sim.targets){
      for(let i=t.holes.length-1;i>=0;i--)if(t.holes[i].seat===seat)t.holes.splice(i,1)
    }
    this.sim.revision++
  }
  event(e,user,replay){
    const t=this.sim.targets[e.face],r=this.range
    if(e.t==='shot'){
      const x=e.seat*benchSpacing,gun=decodeBuild(user.build)
      let u=this.remote[e.seat]
      if(!u||u.primary!==gun)this.remote[e.seat]=u={x,z:0,kit:gun.role,primary:gun,sidearm:gun,drawn:gun.pistol}
      r.feedback.shot(r.p,u,{start:{x,y:1.56,z:0},yaw:t.angle})
    }else if(e.t==='hit'){
      if(t.holes.length>=120)t.holes.shift()
      t.holes.push({x:e.x,y:e.y,seat:e.seat,tint:benchTint(e.seat)})
      if(t.steel&&!replay)r.app.sound.steel(plateEcho(t.range,t.bearing-r.p.yaw))
      this.sim.revision++
    }else if(e.t==='clear')this.removeMarks(e.seat,t)
  }
  // Same alphabet and D-pad directions as mission pairing. Select one
  // character in the text field so typing and controller entry can mix.
  codeSlot(slot,delta=0){
    const input=this.input
    const letters=input.value.toUpperCase().replace(/[\s-]/g,'').padEnd(8,'_').slice(0,8).split('')
    if(delta){
      const choices='_'+ALPHABET,i=Math.max(0,choices.indexOf(letters[slot]))
      letters[slot]=choices[(i+delta+choices.length)%choices.length]
    }
    input.value=formatCode(letters.join(''))
    const pos=slot+(slot>=4?1:0)
    input.setSelectionRange(pos,pos+1)
  }
  pad(press,dir){
    if(press(1)||press(9))return this.toggle(false)
    const controls=[...this.panel.querySelectorAll('button:enabled,input')].filter(el=>el.offsetWidth)
    const i=controls.indexOf(document.activeElement)
    const step=dir==='Up'||dir==='Left'?-1:1
    if(document.activeElement===this.input){
      if(press(0))return this.action('join')
      if(!dir)return
      const pos=this.input.selectionStart,slot=Math.min(7,pos-(pos>4?1:0))
      if(dir==='Left'||dir==='Right')return this.codeSlot(slot,step)
      if(slot+step>=0&&slot+step<8)return this.codeSlot(slot+step)
    }
    if(dir){
      const next=controls[(i+step+controls.length)%controls.length]
      next?.focus()
      if(next===this.input)this.codeSlot(0)
    }else if(press(0))controls[i]?.click()
  }
}
