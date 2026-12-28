import {PerspectiveCamera,Scene,MeshBasicMaterial,Vector3} from 'three'
import {braced} from './arsenal.js'
import {clamp,lerp} from './world.js'
import {disposeTree} from './mesh.js'
import {Software} from './software.js'
import {sleeveAtlas} from './infantry.js'
import {positionWeapon,weapon} from './models.js'
import {WeaponFeedback} from './weapon-feedback.js'
import {scopeSight,reflex,crosshair,railLight} from './hud.js'
import {sightFov} from './optic.js'
import {RangeSession,stations} from './range-session.js'
import {RangeScene,card} from './range-scene.js'
import {esc,key,logo} from './ui.js'

const pad2=x=>String(x).padStart(2,'0')
const action=(name,label,k,p)=>`<button data-range="${name}">${key(k,p)}${label}</button>`
const layout=(w,pending)=>`<header>
  <div class="range-title">${logo}<div><span>Test fire · ${pending?'Preview':'Equipped'}</span><h2>${esc(w.name)}</h2></div></div>
  <div class="range-stations" role="group" aria-label="Target distance">
    ${key('←','D-pad ←')}${stations.map((n,i)=>`<button data-range="${i}">${n} m</button>`).join('')}${key('→','→')}
  </div>
  ${action('back','Back','Esc','B')}
</header>
<div class="range-space">
  <canvas class="range-scene" aria-label="Fixed aim on a paper target"></canvas>
  <aside class="range-result">
    <canvas width="330" height="330" aria-label="Latest group on paper"></canvas>
    <div><small>On paper</small><strong></strong></div>
    ${action('clear','New card','G','Y')}
  </aside>
  <div class="range-readout">
    <span></span><div><b></b><em></em></div>
    <div class="range-track"><i></i></div>
    <small></small>
    <dl class="range-flight">
      <dt>Muzzle</dt><dd>${w.speed} m/s</dd>
      <dt>Zero</dt><dd>${w.zero} m</dd>
      <dt>Flight</dt><dd data-flight></dd>
      <dt>Impact</dt><dd data-impact></dd>
    </dl>
  </div>
</div>
<footer>
  ${action('fire','Fire','Click','RT')}
  ${action('aim','Aim','RMB','LT')}
  ${action('reload','Reload','R','X')}
  ${action('crouch',w.slots.under==='bipod'?'Brace':'Crouch','C','LS')}
  ${w.sight.low?action('power','Power','N','D-pad ↑'):''}
  <span>Fixed aim · Unlimited reserve</span>
</footer>`

// Kept wholly inside the Armory dialog. The field scene, game controls,
// co-op clock and mission audio listener can all remain untouched.
export class ArmoryRange{
  constructor(owner){
    this.owner=owner
    this.app=owner.setup.app
    this.settings=this.app.settings
    this.spec=owner.stage.gun
    const root=this.root=document.createElement('section')
    root.className='arm-range'
    root.tabIndex=-1
    root.setAttribute('aria-label','Test fire')
    root.innerHTML=layout(this.spec,owner.equipped.key!==this.spec.key)
    for(const child of owner.root.children)child.inert=true
    owner.root.append(root)
    this.el=query=>root.querySelector(query)
    this.canvas=this.el('.range-scene')
    this.readout=this.el('.range-readout')
    this.result=this.el('.range-result')
    this.panel=this.result.querySelector('canvas').getContext('2d')
    this.sim=new RangeSession(this.spec,event=>this.event(event))
    this.p=this.sim.p
    this.p.crouch=owner.stage.braced
    this.low=owner.stage.lowPower
    this.app.sound.start()
    this.feedback=new WeaponFeedback({sim:this.sim,side:0,sound:this.app.sound})
    this.gun=weapon(new MeshBasicMaterial(),owner.setup.side,this.spec)
    this.hands=new Scene()
    this.hands.add(this.gun)
    this.camera=new PerspectiveCamera()
    this.handcam=new PerspectiveCamera(53,1,.025,3)
    this.quality='high'
    this.renderer=new Software(this.canvas)
    this.renderer.handSun=new Vector3(-.4,.88,.23).normalize()
    this.renderer.handShade=.76
    this.cloth=sleeveAtlas()
    this.scene=new RangeScene()
    this.clock=this.aim=this.kick=this.acc=0
    this.blocked=!!(this.app.input.padButtons[7]||this.app.input.padButtons[6])
    this.bind()
    this.labels()
    root.focus({preventScroll:true})
    this.last=performance.now()
    const frame=now=>{
      if(!root.isConnected||!owner.setup.active){this.close();return}
      const dt=clamp((now-this.last)/1000,0,.1)
      this.last=now
      if(!document.hidden)this.update(dt)
      this.frame=requestAnimationFrame(frame)
    }
    this.update(0)
    this.frame=requestAnimationFrame(frame)
  }
  close(){
    cancelAnimationFrame(this.frame)
    this.abort.abort()
    this.feedback.reset()
    this.renderer.renderLists.dispose()
    disposeTree(this.hands)
    this.root.remove()
    const ui=this.owner
    ui.range=null
    if(!ui.active)return
    for(const child of ui.root.children)child.inert=false
    ui.setup.resetNavigation()
    ui.root.focus({preventScroll:true})
    ui.blockTrigger=true
    ui.resize()
  }
  event(e){
    this.feedback.event(e)
    if(e.type!=='shot')return
    this.kick=this.spec.kick*braced(this.spec,this.p)
    if(this.settings.motion)this.gun.userData.cases.fire(this.spec,this.p.id,this.clock)
  }
  station(index){
    this.sim.newCard(index)
    this.labels()
  }
  labels(){
    for(const [i,btn] of this.root.querySelectorAll('.range-stations button').entries())
      btn.setAttribute('aria-pressed',String(i===this.sim.station))
    this.el('[data-range=crouch]').setAttribute('aria-pressed',String(this.p.crouch))
    const {time,height}=this.sim.center,cm=Math.round(height*1000)/10
    this.el('[data-flight]').textContent=Math.round(time*1000)+' ms'
    this.el('[data-impact]').textContent=cm===0?'On zero':Math.abs(cm)+' cm '+(cm<0?'low':'high')
    this.aiming=null
    const power=this.el('[data-range=power]')
    if(power)power.lastChild.textContent=' '+(this.low?this.spec.sight.low:this.spec.power)+'×'
  }
  action(id){
    if(id==='back')return this.close()
    if(id==='clear')return this.station()
    if(id==='reload')return this.sim.reload()
    if(id==='fire'){this.tap=true;return}
    if(id==='crouch')this.p.crouch=!this.p.crouch
    else if(id==='power'&&this.spec.sight.low){
      this.low=!this.low
      this.feedback.optic(this.low)
    }else if(id==='aim')this.latch=!this.latch
    else if(Number.isInteger(+id))return this.station(+id)
    this.labels()
  }
  bind(){
    const root=this.root,signal=(this.abort=new AbortController()).signal
    const reset=()=>{
      this.space=this.held=this.tap=this.right=this.latch=false
      this.p.burst=0
      this.blocked=true
      this.labels()
    }
    window.addEventListener('blur',reset,{signal})
    document.addEventListener('visibilitychange',reset,{signal})
    window.addEventListener('keyup',e=>{if(e.code==='Space')this.space=false},{signal})
    root.oncontextmenu=e=>e.preventDefault()
    root.onwheel=e=>{
      e.preventDefault()
      if(e.deltaY&&this.spec.sight.low&&this.low!==(e.deltaY>0))this.action('power')
    }
    root.onclick=e=>{
      const id=e.target.closest('[data-range]')?.dataset.range
      if(id&&(id!=='fire'||!e.detail))this.action(id)
    }
    // Buttons use click for accessibility. The trigger also responds to
    // press duration, even if a quick tap occurs between two game ticks.
    const start=e=>{
      if(e.button===0){
        this.tap=this.held=true
      }else if(e.button===2)this.right=true
      else return
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    const end=e=>{
      if(!(e.buttons&1))this.held=false
      if(!(e.buttons&2))this.right=false
    }
    for(const el of [this.canvas,this.el('[data-range=fire]')]){
      el.onpointerdown=start
      el.onpointerup=el.onpointercancel=el.onlostpointercapture=end
    }
    // A mouse sends no second pointerdown while another button is held.
    this.canvas.onmousedown=e=>{
      if(e.button===0)this.tap=this.held=true
      if(e.button===2)this.right=true
    }
    window.addEventListener('mouseup',end,{signal})
  }
  key(e){
    const code=e.code
    if(!e.repeat){
      if(code==='Space')this.space=this.tap=true
      if(code==='KeyR')this.action('reload')
      if(code==='KeyG')this.action('clear')
      if(code==='KeyC')this.action('crouch')
      if(code==='KeyN')this.action('power')
      if(code==='KeyT')this.close()
      if(code==='KeyA')this.action('aim')
      if(code==='ArrowLeft'||code==='ArrowRight')this.station(this.sim.station+(code==='ArrowLeft'?-1:1))
      if(code==='Enter'||code==='NumpadEnter')e.target.closest('button')?.click()
    }
    e.preventDefault()
    return true
  }
  pad(b,press){
    if(press(1))return this.close()
    if(!b[6]&&!b[7])this.blocked=false
    if(press(7)&&!this.blocked)this.tap=true
    if(press(2))this.action('reload')
    if(press(3))this.action('clear')
    if(press(10))this.action('crouch')
    if(press(12))this.action('power')
    if(press(14)||press(15))this.station(this.sim.station+(press(14)?-1:1))
  }
  update(dt){
    const {sim,p,settings,spec:w,renderer:r,canvas}=this
    const width=canvas.clientWidth,height=canvas.clientHeight
    if(!width||!height)return
    if(this.width!==width||this.height!==height){
      this.width=width;this.height=height
      // Give metal edges more than one sample per CSS pixel at desktop
      // resolutions. Bound the work on a 4K screen or a JS-only browser.
      const budget=r.fast?1860000:520000
      const ratio=Math.min(2,Math.max(1.33,devicePixelRatio||1),Math.sqrt(budget/(width*height)))
      this.w=Math.round(width*ratio);this.h=Math.round(height*ratio)
      r.setSize(this.w,this.h)
      this.handcam.aspect=this.w/this.h
      this.handcam.updateProjectionMatrix()
    }
    const pad=this.blocked?[]:this.app.input.padButtons
    const fire=!!(this.held||this.space||pad[7]),aim=!!(this.latch||this.right||pad[6])
    this.acc+=dt
    const tick=1/30
    while(this.acc>=tick){
      sim.step({fire:fire||this.tap,aim},tick)
      this.tap=false
      this.acc-=tick
    }
    this.clock+=dt
    this.feedback.frame(p,dt)
    const ready=!p.reload,motion=settings.motion,raise=aim&&ready
    this.aim=lerp(this.aim,raise?1:0,1-Math.exp(-dt*(raise?18*w.handling:18)))
    const fov=this.camera.fov=sightFov(this,w,p,dt,this.low,ready,false,motion)
    positionWeapon(this.gun,this.aim,this.kick,0,0,p,this.clock,0,0,false,motion,this.low)
    const rig=this.gun.userData
    rig.cases.update(this.camera,rig,w,p.id,this.clock,motion&&!this.scoped)
    this.recoil=motion?this.kick:0
    this.kick*=Math.exp(-dt*19)
    r.clear();r.clearDepth();r.bindCloth(this.cloth)
    this.scene.draw(r,sim,fov)
    if(!this.scoped)r.weapon(this,'full')
    r.finish()
    const c=r.ctx,x=this.w/2,y=this.h/2
    if(ready&&(w.light||w.laser))railLight(c,x,y,this,w,sim.distance)
    if(this.scoped)scopeSight(c,this.w,this.h,w,this,this.app.pad,sim.distance,Infinity)
    else if(ready&&this.aim>.95&&rig.red.visible)reflex(c,x,y,this.h,w)
    else if(this.aim<.9)crosshair(c,x,y,w,p,this,ready&&w.laser&&sim.distance<54)
    this.status(aim)
  }
  status(aim){
    const {sim,spec:w,p,readout,result,panel}=this
    const text=(el,value)=>{if(el.textContent!==value)el.textContent=value}
    if(this.revision!==sim.revision){
      this.revision=sim.revision
      panel.setTransform(1,0,0,1,165,165)
      card(panel,sim,165,true)
    }
    result.classList.toggle('hit',sim.hitTime>0)
    text(result.querySelector('strong'),pad2(sim.stats.hits)+' / '+pad2(sim.stats.shots))
    text(readout.querySelector('span'),w.sight.name+' · '+this.power+'×')
    text(readout.querySelector('b'),pad2(p.ammo))
    text(readout.querySelector('em'),'/ '+pad2(w.mag))
    const state=p.reload?'Reloading':braced(w,p)<1?'Braced':p.crouch?'Crouched':w.mode
    text(readout.querySelector('small'),state+(w.suppressed?' · Suppressed':''))
    const value=p.reload?1-p.reload/w.reload:p.ammo/w.mag
    readout.querySelector('i').style.transform='scaleX('+value+')'
    this.root.classList.toggle('range-scoped',!!this.scoped)
    if(this.aiming!==aim){
      this.aiming=aim
      this.el('[data-range=aim]').setAttribute('aria-pressed',String(aim))
    }
  }
}
