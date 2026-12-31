import {keyHint} from './control-hints.js'
import {padLayout,promptFor} from './bindings.js'
import {RangeLobby} from './range-lobby.js'
import {dpadPress} from './gamepad.js'
import {compass,arrows,windageLabel,windFor} from './scope.js'
import {PerspectiveCamera,Scene,MeshBasicMaterial,Vector3} from 'three'
import {braced} from './arsenal.js'
import {clamp,lerp} from './world.js'
import {disposeTree} from './mesh.js'
import {Software} from './software.js'
import {sleeveAtlas} from './infantry.js'
import {positionWeapon,weapon} from './models.js'
import {WeaponFeedback} from './weapon-feedback.js'
import {scopeSight,reflex,crosshair,railLight} from './hud.js'
import {aimCamera,sightFov} from './optic.js'
import {mouseResponse,response} from './aim.js'
import {sightAngles} from './handling.js'
import {NORMAL,NIGHT,THERMAL,darkGain,nextVision,visionNames} from './vision.js'
import {RangeSession,stations,yardLines} from './range-session.js'
import {RangeScene,card,steelFace} from './range-scene.js'
import {esc,logo} from './ui.js'

const pad2=x=>String(x).padStart(2,'0')
const action=(s,name,label,k,p)=>`<button data-range="${name}">${keyHint(s,name==='back'?'back':'range'+name[0].toUpperCase()+name.slice(1),k,p)}${label}</button>`
const layout=(s,w,pending)=>`<header>
  <div class="range-title">${logo}<div><span>Indoor · ${pending?'Preview':'Equipped'}</span><h2>${esc(w.name)}</h2></div></div>
  <div class="range-selector">
    ${action(s,'level','Switch range','D','RB')}
    <div class="range-stations" role="group" aria-label="Target distance"></div>
  </div>
  ${action(s,'back','Back','Esc','B')}
</header>
<div class="range-space">
  <button class="range-party" data-range="party"></button>
  <div class="range-line"></div>
  <canvas class="range-scene" aria-label="Fixed aim on a paper target"></canvas>
  <aside class="range-result">
    <canvas width="330" height="330" aria-label="Latest group on target"></canvas>
    <div><small>On paper</small><strong></strong></div>
    <output data-findings></output>
    ${action(s,'clear','New card','G','Y')}
  </aside>
  <div class="range-readout">
    <span></span><div><b></b><em></em></div>
    <div class="range-track"><i></i></div>
    <small></small>
    <dl class="range-flight">
      <dt>Muzzle</dt><dd>${w.speed} m/s</dd>
      <dt>Zero</dt><dd data-zero></dd>
      <dt>Windage</dt><dd data-clicks></dd>
      <dt>Flight</dt><dd data-flight></dd>
      <dt class="range-indoor">Impact</dt><dd data-impact></dd>
    </dl>
    <section class="range-wind" aria-label="Practice wind">
      <label>Wind toward <span>${keyHint(s,'windDown windUp windLeft windRight','[ ]  , .','LB + D-pad')}</span></label>
      <div><button data-range="wind13" aria-label="Reduce wind">−</button><b data-speed></b><button data-range="wind12" aria-label="Increase wind">+</button></div>
      <div><button data-range="wind14" aria-label="Rotate wind left">‹</button><b data-direction></b><button data-range="wind15" aria-label="Rotate wind right">›</button></div>
    </section>
    ${w.power>1?`<section class="range-turrets" aria-label="Scope turrets">
      <button data-range="dial14" aria-label="Windage left">←</button>
      <button data-range="dial15" aria-label="Windage right">→</button>
      <button data-range="dial12" aria-label="Increase zero">↑</button>
      <button data-range="dial13" aria-label="Decrease zero">↓</button>
    </section>`:''}
  </div>
</div>
<footer>
  ${action(s,'fire','Fire','Click','RT')}
  ${action(s,'aim','Aim','RMB','LT')}
  ${action(s,'reload','Reload','R','X')}
  ${action(s,'crouch',w.slots.under==='bipod'?'Brace':'Crouch','C','LS')}
  ${w.sight.low?action(s,'power','Power','N','View'):''}
  ${action(s,'center','Center','H','RS')}
  ${action(s,'vision','Vision','O','↓')}
  <span class="range-help"></span>
</footer>
<div class="range-lobby" role="dialog" aria-modal="true" aria-label="Sierra Seca firing line" hidden></div>`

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
    root.innerHTML=layout(this.settings,this.spec,owner.equipped.key!==this.spec.key)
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
    this.feedback=new WeaponFeedback({sim:this.sim,side:0,sound:this.app.sound,input:this.app.input,screen:'range'})
    const material=new MeshBasicMaterial()
    material.userData.highAssets=this.settings.assetQuality==='high'
    this.gun=weapon(material,owner.setup.side,this.spec)
    this.hands=new Scene()
    this.hands.add(this.gun)
    this.camera=new PerspectiveCamera()
    this.handcam=new PerspectiveCamera(53,1,.025,3)
    this.quality='high'
    this.vision=NORMAL
    this.renderer=new Software(this.canvas)
    this.renderer.handSun=new Vector3(-.4,.88,.23).normalize()
    this.renderer.handShade=.76
    this.cloth=sleeveAtlas(material.userData.highAssets)
    this.scene=new RangeScene(material.userData.highAssets)
    this.clock=this.aim=this.kick=this.acc=0
    this.blocked=!!(this.app.input.padButtons[7]||this.app.input.padButtons[6])
    this.indoorLabel=this.el('.range-title span').textContent
    this.bind()
    this.setRange(true)
    this.lobby=new RangeLobby(this)
    window.addEventListener('pagehide',()=>this.lobby.room.close(),{signal:this.abort.signal})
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
    if(this.lobby.visible&&this.root.isConnected&&this.owner.setup.active)return this.lobby.toggle(false)
    this.lobby.room.close()
    cancelAnimationFrame(this.frame)
    this.abort.abort()
    this.feedback.reset()
    this.app.input.stopRumble()
    this.app.sound.ambience(false)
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
    if(e.type==='steel')return this.app.sound.steel(e)
    this.feedback.event(e)
    if(e.type!=='shot')return
    this.lobby?.room.local({t:'shot',face:2*this.sim.station+Number(this.sim.card.steel)})
    this.kick=this.spec.kick*braced(this.spec,this.p)
    if(this.settings.motion)this.gun.userData.cases.fire(this.spec,this.p.id,this.clock)
  }
  setRange(desert){
    const {app,sim,settings:s,root}=this
    this.feedback.reset()
    app.input.stopRumble()
    app.sound.ambience(desert)
    sim.night=desert&&app.night
    sim.setRange(desert,this.practiceWind??windFor(s.windSpeed,+s.windDirection))
    root.classList.toggle('range-outdoor',desert)
    if(!desert)this.el('.range-title span').textContent=this.indoorLabel
    const switcher=this.el('[data-range=level]')
    switcher.title=desert?'Switch to the indoor lane · 8–200 m':'Switch to Sierra Seca · 100–1,000 yd'
    switcher.lastChild.textContent=desert?' Switch range':' Go outdoors'
    this.el('.range-stations').innerHTML=desert?
      '<button data-range="prev" aria-label="Previous distance">‹</button><b></b><button data-range="next" aria-label="Next distance">›</button>'+action(s,'face','Paper','F','A'):
      keyHint(s,'rangePrev','←','D-pad ←')+stations.map((n,i)=>`<button data-range="${i}">${n} m</button>`).join('')+keyHint(s,'rangeNext','→','→')
    this.canvas.setAttribute('aria-label',desert?'Sierra Seca desert range, paper and steel, 100 to 1,000 yards':'Fixed aim on a paper target')
    this.labels()
  }
  station(index,steel=this.sim.card.steel){
    if(this.sim.desert)this.sim.select(index,steel)
    else this.sim.newCard(index)
    this.labels()
  }
  wind(direction){
    const {sim}=this
    const room=this.lobby.room
    if(!sim.desert||room.active&&!room.host)return
    const {mph,heading}=sim.wind
    const change=direction===14?-1:direction===15?1:0
    sim.wind=this.practiceWind=windFor(mph+(direction===12?1:direction===13?-1:0),(heading+change+8)%8)
    if(room.host){room.wind=sim.wind;room.publish()}
    sim.revision++
    sim.predict()
    this.labels()
  }
  adjust(direction){
    if(this.sim.dial(direction)){
      this.app.sound.tick()
      this.labels()
    }
  }
  labels(){
    const {sim,spec:w,p}=this
    if(sim.desert){
      this.el('.range-title span').textContent=sim.night?'Sierra Seca · Night range':'Sierra Seca · Desert range'
      this.el('.range-stations b').textContent=yardLines[sim.station]+' yd'
      const face=this.el('[data-range=face]')
      face.lastChild.textContent=sim.card.steel?' Steel':' Paper'
      face.title='Switch to '+(sim.card.steel?'paper':'steel')
      this.el('[data-speed]').textContent=sim.wind.mph+' mph'
      this.el('[data-direction]').textContent=arrows[sim.wind.heading]+' '+compass[sim.wind.heading]
    }else for(const [i,btn] of this.root.querySelectorAll('.range-stations button').entries())
      btn.setAttribute('aria-pressed',String(i===sim.station))
    this.el('[data-range=crouch]').setAttribute('aria-pressed',String(p.crouch))
    const vision=this.el('[data-range=vision]')
    vision.setAttribute('aria-pressed',String(this.vision!==NORMAL))
    vision.lastChild.textContent=this.vision===NORMAL?'Vision':this.vision===NIGHT?'Night':'Thermal'
    vision.title='Switch to '+visionNames[nextVision(this.vision)].toLowerCase()
    this.el('[data-zero]').textContent=p.dial?p.dial.zero+(sim.desert?' yd':' m'):w.zero+' m'
    this.el('[data-clicks]').textContent=windageLabel(p.dial)+' mil'
    this.el('[data-flight]').textContent=sim.center?Math.round(sim.center.time*1000)+' ms':'Out of range'
    const cm=Math.round((sim.center?.height??0)*1000)/10
    this.el('[data-impact]').textContent=cm===0?'On zero':Math.abs(cm)+' cm '+(cm<0?'low':'high')
    this.el('.range-result small').textContent=sim.card.steel?'Steel':'On paper'
    this.aiming=null
    const power=this.el('[data-range=power]')
    this.lobby?.announce()
    if(power)power.lastChild.textContent=' '+(this.low?w.sight.low:w.power)+'×'
  }
  action(id){
    if(id==='back')return this.close()
    const {sim}=this
    if(this.lobby.action(id))return
    if(this.lobby.visible)return
    if(id==='level'&&!this.lobby.room.active){
      this.setRange(!sim.desert)
      this.lobby.room.seat=0
      return this.lobby.refresh()
    }
    if(id==='clear'){
      this.lobby.room.local({t:'clear',face:2*sim.station+Number(sim.card.steel)})
      sim.newCard();this.labels();return
    }
    if(id==='center'&&sim.desert)return this.station(sim.station)
    if(id==='face'&&sim.desert)return this.station(sim.station,!sim.card.steel)
    if(id==='prev'||id==='next')return this.station(sim.station+(id==='prev'?-1:1))
    if(id.startsWith('wind'))return this.wind(+id.slice(4))
    if(id.startsWith('dial'))return this.adjust(+id.slice(4))
    if(id==='reload')return this.sim.reload()
    if(id==='fire'){this.tap=true;return}
    if(id==='crouch'){this.p.crouch=!this.p.crouch;sim.revision++}
    else if(id==='vision'){
      this.vision=nextVision(this.vision)
      this.app.sound.tick()
    }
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
    root.oncontextmenu=e=>e.preventDefault()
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
    for(const el of [this.el('[data-range=fire]')]){
      el.onpointerdown=start
      el.onpointerup=el.onpointercancel=el.onlostpointercapture=end
    }
    // The canvas uses remappable mouse actions. The dedicated on-screen
    // trigger above also works with touch and keyboard activation.
    this.canvas.onpointerdown=e=>{
      if(e.pointerType==='touch'){this.tap=this.held=true;this.canvas.setPointerCapture(e.pointerId)}
    }
    this.canvas.onpointerup=this.canvas.onpointercancel=e=>{
      if(e.pointerType==='touch')this.held=false
    }
    this.canvas.onpointermove=e=>{
      if(!this.right)return
      const expo=mouseResponse(this,e,e.movementX,e.movementY,this.settings.aimExpo)
      const gain=.0011*this.settings.sens*expo/Math.max(1,this.power)
      this.sim.look(e.movementX*gain,e.movementY*gain*(this.settings.invert?1:-1),this.settings.aimDeadzone,this.camera.fov)
    }
    window.addEventListener('mouseup',()=>{this.held=false},{signal})
  }
  key(e){
    const code=e.code
    if(this.lobby.visible){
      if(code==='Enter'||code==='Space'){e.preventDefault();if(!e.repeat)e.target.closest('button')?.click()}
      if(code==='KeyP'&&!e.repeat)this.lobby.toggle(false)
      return true
    }
    if(this.sim.desert&&code==='KeyP'&&!e.repeat){this.lobby.toggle(true);return true}
    const dir={ArrowUp:12,ArrowDown:13,ArrowLeft:14,ArrowRight:15}[code]
    const wind={BracketRight:12,BracketLeft:13,Comma:14,Period:15}[code]
    if(dir&&(this.right||this.latch||this.app.input.padButtons[6]))this.adjust(dir)
    else if(wind)this.wind(wind)
    else if(!e.repeat){
      if(code==='Space')this.space=this.tap=true
      const id={KeyR:'reload',KeyG:'clear',KeyC:'crouch',KeyN:'power',KeyA:'aim',KeyF:'face',KeyD:'level',
        KeyH:'center',KeyO:'vision',ArrowLeft:'prev',ArrowRight:'next'}[code]
      if(id)this.action(id)
      if(code==='KeyT')this.close()
      if(code==='Enter'||code==='NumpadEnter')e.target.closest('button')?.click()
    }
    e.preventDefault()
    return true
  }
  pad(b,press,axes,dt){
    if(this.lobby.visible)return this.lobby.pad(press,this.owner.setup.navigation(axes,b,dt))
    if(this.sim.desert&&press(9))return this.lobby.toggle(true)
    if(press(1))return this.close()
    if(!b[6]&&!b[7])this.blocked=false
    if(press(7)&&!this.blocked)this.tap=true
    if(press(2))this.action('reload')
    if(press(3))this.action('clear')
    if(press(10))this.action('crouch')
    if(press(11))this.action('center')
    if(press(8))this.action('power')
    if(press(5))this.action('level')
    if(press(0))this.action('face')
    const dir=dpadPress(b,this.app.input.was)
    if(dir){
      if(b[6]||this.right||this.latch)this.adjust(dir)
      else if(b[4])this.wind(dir)
      else if(dir===13)this.action('vision')
      else if(dir===14||dir===15)this.action(dir===14?'prev':'next')
    }
    const expo=response(Math.hypot(axes[2],axes[3]),this.settings.aimExpo)
    const gain=dt*this.settings.pad*.85*expo/(this.aim>.5?this.power:1)
    const turn=n=>n*(.04+.96*n*n)*gain
    if(axes[2]||axes[3])this.sim.look(turn(axes[2]),turn(axes[3])*(this.settings.invert?1:-1),this.settings.aimDeadzone,this.camera.fov)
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
    const pad=this.blocked||this.lobby.visible?[]:this.app.input.padButtons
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
    this.camera.aspect=this.handcam.aspect
    this.camera.updateProjectionMatrix()
    const {yaw,pitch}=sightAngles(p)
    aimCamera(this,yaw,pitch,p)
    positionWeapon(this.gun,this.aim,this.kick,0,0,p,this.clock,0,0,false,motion,this.low)
    const rig=this.gun.userData
    rig.cases.update(this.camera,rig,w,p.id,this.clock,motion&&!this.scoped)
    this.recoil=motion?this.kick:0
    this.kick*=Math.exp(-dt*19)
    r.clear(this.vision);r.clearDepth();r.bindCloth(this.cloth)
    this.scene.draw(r,sim,fov)
    if(!this.scoped)r.weapon(this,'full')
    const night=sim.night&&this.vision!==THERMAL
    if(night&&!this.scoped){
      // Only the weapon writes depth at the bench. Give it the warm
      // task-light exposure without changing the paper or the sight dot.
      const {rgb,depth}=r
      for(let i=0;i<rgb.length;i++)if(depth[i]&&(rgb[i]&255)<250){
        const c=rgb[i]
        rgb[i]=0xff000000|((c&255)*119>>8)|((c&0xff00)*108>>>8&0xff00)|((c>>>16&255)*95>>8)<<16
      }
    }
    r.finish(this.clock,night?darkGain:1)
    const c=r.ctx,x=this.w/2*(1+this.aimX),y=this.h/2*(1-this.aimY)
    if(ready&&(w.light||w.laser))railLight(c,x,y,this,w,sim.distance,this.h/2)
    if(this.scoped)scopeSight(c,this.w,this.h,w,this,this.app.pad,sim.distance,Infinity,'full',true,this.settings)
    else if(ready&&this.aim>.95&&rig.red.visible)reflex(c,x,y,this.h,w)
    else if(this.aim<.9)crosshair(c,x,y,w,p,this,ready&&w.laser&&sim.distance<54,this.h/2)
    this.status(aim)
  }
  status(aim){
    const {sim,spec:w,p,readout,result,panel}=this
    const text=(el,value)=>{if(el.textContent!==value)el.textContent=value}
    if(this.revision!==sim.revision){
      this.revision=sim.revision
      panel.setTransform(1,0,0,1,165,165)
      if(sim.card.steel)steelFace(panel,sim,165,true)
      else card(panel,sim,165,true)
    }
    const mark=sim.card.last
    if(sim.desert){
      const offset=(n,a,b)=>Math.abs(n)<.005?'0':Math.round(Math.abs(n)*100)+(n<0?a:b)
      text(result.querySelector('output'),!mark?'Last shot · cm':mark.short?'Fell short':
        (mark.hit?'':'Miss · ')+offset(mark.x,'L','R')+' '+offset(mark.y,'↑','↓')+' cm')
    }
    result.classList.toggle('hit',sim.hitTime>0)
    text(result.querySelector('strong'),pad2(sim.stats.hits)+' / '+pad2(sim.stats.shots))
    text(readout.querySelector('span'),w.sight.name+' · '+this.power+'×')
    text(readout.querySelector('b'),pad2(p.ammo))
    text(readout.querySelector('em'),'/ '+pad2(w.mag))
    const state=p.reload?'Reloading':braced(w,p)<1?sim.desert?'Bipod mounted':'Braced':p.crouch?'Crouched':w.mode
    text(readout.querySelector('small'),state+(w.suppressed?' · Suppressed':''))
    const value=p.reload?1-p.reload/w.reload:p.ammo/w.mag
    readout.querySelector('i').style.transform='scaleX('+value+')'
    this.root.classList.toggle('range-scoped',!!this.scoped)
    if(this.aiming!==aim||this.padHint!==this.app.pad){
      this.padHint=this.app.pad
      this.aiming=aim
      const hint=(id,label)=>promptFor(this.settings,id,this.app.pad,label)
      const turn=this.app.pad?padLayout(this.settings).scroll:hint('rangeAim','RMB')+' drag'
      text(this.el('.range-help'),aim&&w.power>1?
        hint('rangeDialLeft rangeDialRight','← →')+' Windage  ·  '+hint('rangeDialUp rangeDialDown','↑ ↓')+' Zero':
        sim.desert?hint('rangePrev rangeNext','← →')+' Distance  ·  '+turn+' to aim':'Fixed aim · Unlimited reserve')
      this.el('[data-range=aim]').setAttribute('aria-pressed',String(aim))
    }
  }
}
