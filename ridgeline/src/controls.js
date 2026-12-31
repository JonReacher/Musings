import {buttonLabel,wheelCode} from './bindings.js'
import {InputRouter} from './input-router.js'
import {inputContext,triggerAction,sendShortcut} from './input-actions.js'
import {sightAngles} from './handling.js'
import {moveAim,response,mouseResponse} from './aim.js'
import {Bodycam} from './bodycam.js'
import {adjustDial} from './scope.js'
import {$,$$,toast} from './ui.js'
import {clamp,PI} from './world.js'
import {neutral} from './sim.js'
import {OPTICS,takedownTarget} from './combat.js'
import {KITS,TOOLS,weaponFor} from './kits.js'
import {fovFor,powerFor} from './arsenal.js'
import {toolPreview} from './equipment.js'
import {grenadePreview,nextGrenade} from './grenades.js'
import {hints,padStatus} from './menu.js'
import {readPad,dpadPress,padGroup,pulse,advancePulse,stopPulse} from './gamepad.js'
import {quickOrder} from './command-target.js'
import {nextVision} from './vision.js'
export class Controls{
  constructor(app){
    this.app=app;this.keys=new Set();this.yaw=0;this.pitch=0;this.mouseX=0;this.mouseY=0
    this.crouch=false;this.locked=false;this.was=[];this.padIndex=null
    this.vibration={}
    this.router=new InputRouter(this);this.pulses=new Set();this.rawWas=[];this.reveal=false
    this.physical=new Set();this.sprintLatch=false
    this.zoom=0;this.reviveId=null;this.tool=false
    // Variable optics keep their setting on the soldier whose gun carries
    // them. Looking through a scope is a local view choice, like sensitivity.
    this.lowPower=new WeakSet()
    this.resetPad()
    this.mouseFire=false;this.mouseAim=false;this.drag=null;this.unlocked=false
    window.addEventListener('keydown',e=>this.keyDown(e))
    window.addEventListener('keyup',e=>this.keyUp(e))
    document.addEventListener('pointerlockchange',()=>{
      const was=this.locked
      this.locked=document.pointerLockElement===$('#app')
      // Tab or Escape can open a menu before a delayed capture resolves.
      if(this.locked&&app.screen!=='game'){this.unlock();return}
      if(!this.locked&&was&&app.screen==='game'&&!this.releaseExpected&&!app.pad){
        app.pause()
      }
      if(this.locked)this.unlocked=false
      this.releaseExpected=false
    })
    document.addEventListener('pointerlockerror',()=>this.fallback())
    window.addEventListener('mousemove',e=>this.mouseMove(e))
    // Editor and inspection canvases implement drag gestures on pointerdown.
    // Let an explicitly assigned mouse button reach the router instead of
    // also moving an object or rotating the preview. Touch stays native.
    window.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.target.tagName!=='CANVAS')return
      const viewport=app.screen==='editor'?app.editor.view?.canvas||app.editor.canvas:app.setup.armory.stage?.canvas
      if(e.target===viewport&&this.router.lookup('Mouse'+e.button,this.context(),this.modifiers(e)).length)
        e.stopPropagation()
    },true)
    window.addEventListener('mousedown',e=>this.down(e))
    window.addEventListener('mouseup',e=>this.up(e))
    // Browsers can still issue context-menu or navigation clicks after a
    // handled mousedown. Leave unassigned buttons alone in menus.
    const assigned=e=>app.bindingEditor?.active||
      this.router.lookup('Mouse'+e.button,this.context(),this.modifiers(e)).length
    window.addEventListener('contextmenu',e=>{
      if(['game','map','editor'].includes(app.screen)||assigned(e))e.preventDefault()
    })
    window.addEventListener('auxclick',e=>{if(assigned(e))e.preventDefault()})
    window.addEventListener('wheel',e=>this.wheel(e),{passive:false})
    window.addEventListener('blur',()=>{
      this.blurred=true;this.suspend()
      if(app.screen==='game'&&!app.net?.connected)app.pause()
    })
    window.addEventListener('focus',()=>{this.blurred=false})
    document.addEventListener('visibilitychange',()=>{
      app.view?.budget.resetClock();app.sound.set()
      if(document.hidden)this.suspend()
    })
    window.addEventListener('gamepaddisconnected',e=>{
      if(e.gamepad?.index===this.padIndex)this.disconnect()
    })
  }
  resetPad(){
    this.leanButton=false;this.padDuck=false
    this.padSprint=false;this.sticks=[0,0,0,0];this.previousAxes=this.sticks;this.padButtons=[]
    this.padWait=0;this.padDir=''
  }
  releaseShoulder(){
    // Don't bake the current breath offset into the next resting aim.
    if(this.shoulder){
      this.yaw=this.shoulder.yaw%(2*Math.PI)
      this.pitch=this.shoulder.pitch
    }
    this.shoulder=null
    this.freeYaw=this.freePitch=0
  }
  reset(){
    this.stopRumble()
    this.releaseShoulder()
    this.lastMouse=0
    this.grenade=this.throwAge=null
    this.router.reset();this.physical.clear();this.sprintLatch=this.reveal=false
    this.keys.clear();this.mouseFire=false;this.mouseAim=false;this.drag=null
    this.zoom=0;this.reviveId=null;this.tool=false
    this.mouseX=this.mouseY=0;this.resetPad()
  }
  suspend(){
    this.reset();this.app.tapFire=false
    if(this.app.mapUI)this.app.mapUI.pan=null
    this.waitNeutral=this.padIndex!=null
    this.cancelPadAction()
  }
  cancelPadAction(){
    const app=this.app
    this.stopRumble()
    app.mapUI?.cancelFlick()
    if(app.radial?.active&&app.radial.source==='pad')app.radial.close()
    if(app.screen==='editor'&&app.pad&&app.editor.drag)app.editor.abortDrag()
  }
  disconnect(){
    const app=this.app
    this.cancelPadAction()
    this.router.reset();this.physical.clear();this.rawWas=[];this.mouseFire=this.mouseAim=this.sprintLatch=this.reveal=false;this.keys.clear()
    this.padIndex=null;this.hardware=null;this.was=[];this.waitNeutral=app.pad;this.resetPad()
    app.padConnected=false
    if(app.pad){
      app.tapFire=false;this.device(false)
      if(app.screen==='game'||app.screen==='map'){
        app.pause()
        toast('Controller disconnected. Reconnect or use the keyboard and mouse.')
      }
    }else this.updatePadStatus()
  }
  heading(p){
    this.reset()
    this.actor=p.id;this.transport=p.transport;this.orbit=this.lookDelay=0;this.yaw=p.yaw;this.pitch=p.pitch;this.crouch=p.crouch
  }
  // The tool is a local aiming mode. Only one deliberate trigger edge sends
  // a use command. Never convert a held launcher trigger into rifle fire.
  setTool(ready,used=false,grenade=null){
    const app=this.app,p=app.sim?.players[app.side]
    this.router.cancelPending()
    if(ready){
      if(!p?.hp||this.zoom||p.melee||p.vault||app.waiting||this.reviveId!=null)return
      if(grenade==null&&!p.charges)return app.feedback(TOOLS[KITS[p.kit].tool].name+' empty')
      this.throwAge=null
    }
    this.grenade=grenade
    this.tool=ready;this.padSprint=false
    this.mouseFire=false;this.drag=null;app.tapFire=false
    if(!used)app.weapons.ready(KITS[p.kit].tool,ready)
  }
  readyGrenade(){
    const {sim,side}=this.app,p=sim.players[side]
    if(!p.hp||p.id!==this.actor||this.tool)return
    const index=nextGrenade(p.grenades)
    if(index==null)return this.app.feedback('No hand grenades left')
    this.setTool(true,false,index)
  }
  cycleGrenade(direction){
    const {sim,side,sound}=this.app
    const index=nextGrenade(sim.players[side].grenades,this.grenade,direction)
    if(index!=null&&index!==this.grenade){this.grenade=index;sound.tick()}
  }
  useTool(){
    const app=this.app,p=app.sim.players[app.side]
    // A switch or a guest snapshot can change the leader between input
    // events. Never spend that soldier's charge using the previous view.
    if(!this.tool||app.waiting||!p.hp||this.actor!==p.id)return
    if(this.grenade!=null){
      const {reason}=grenadePreview(app.sim,p,this.grenade,this.yaw,this.pitch,false)
      if(reason){app.feedback(reason);return}
      app.command('throw',this.grenade,this.yaw,this.pitch)
      app.sound.cue('swipe',.3,{rate:.8})
      this.throwAge=0
      this.setTool(false,true)
      return
    }
    const at=toolPreview(app.sim,p,this.yaw,this.pitch)
    if(at.reason){app.feedback(at.reason);return}
    app.command('tool',this.yaw,this.pitch)
    this.setTool(false,true)
  }
  optics(on){
    const p=this.app.sim.players[this.app.side]
    if(on&&(p.hp<=0||p.vault||p.melee))return
    this.tool=false;this.grenade=null;this.router.cancelPending()
    this.zoom=on?OPTICS[0]:0;this.padSprint=false
    this.mouseFire=false;this.mouseAim=false;this.app.tapFire=false;this.reviveId=null
    this.app.sound.tick()
  }
  magnify(direction){
    if(!this.zoom)return
    const n=OPTICS.indexOf(this.zoom)
    this.zoom=OPTICS[direction==null?(n+1)%OPTICS.length:clamp(n+direction,0,OPTICS.length-1)]
    this.app.sound.tick()
  }
  cycleVision(){
    const {sim,side,waiting,view,sound}=this.app
    if(waiting||sim.status!=='live'||sim.players[side].hp<=0)return
    // Keep the selection on this camera through pauses and soldier changes.
    // No equipment use, shared marker or network input is involved.
    view.vision=nextVision(view.vision)
    sound.tick()
  }
  adjustScope(direction){
    const {sim,side,sound}=this.app,p=sim.players[side]
    if(this.tool||p.id!==this.actor||!adjustDial(p,weaponFor(p),direction))return false
    sound.tick()
    return true
  }
  setPower(low){
    const app=this.app,p=app.sim.players[app.side],gun=weaponFor(p)
    if(!gun.sight.low||this.tool||this.zoom||p.hp<=0||app.waiting||p.id!==this.actor||p.melee||p.vault)return false
    const previous=this.lowPower.has(p)
    low??=!previous
    if(low===previous)return true
    if(low)this.lowPower.add(p)
    else this.lowPower.delete(p)
    app.weapons.optic(low)
    if(!this.aiming())app.feedback(gun.sight.name+' · '+powerFor(gun,low)+'×')
    return true
  }
  swap(){
    const app=this.app,p=app.sim.players[app.side]
    if(app.waiting||p.hp<=0||p.id!==this.actor||this.zoom||this.tool||p.melee||p.vault||this.reviveId!=null)return
    this.router.cancelPending()
    this.mouseFire=false;this.drag=null;app.tapFire=false
    app.command('swap')
  }
  interact(vault=false){
    const app=this.app,action=app.sim.nextInteraction(app.side)
    if(this.zoom||app.waiting)return
    if(this.tool)this.setTool(false)
    if(action?.action==='revive'){
      this.reviveId=action.u.id;this.padSprint=false
    }else if(!action&&vault)app.command('vault',this.yaw)
    else app.command('interact')
  }
  lock(force=false){
    if(this.locked||this.app.pad||this.unlocked&&!force)return
    if(!force&&navigator.userActivation&&!navigator.userActivation.isActive)return
    this.unlocked=false
    try{
      // Keep pointer lock when Automatic replaces a stalled WebGL canvas.
      const c=$('#app')
      if(c.requestPointerLock)c.requestPointerLock()?.catch(()=>this.fallback())
      else this.fallback()
    }catch{this.fallback()}
  }
  unlock(){
    if(document.pointerLockElement){this.releaseExpected=true;document.exitPointerLock()}
    this.reset()
  }
  fallback(){
    if(this.locked||this.unlocked||this.app.screen!=='game')return
    this.unlocked=true
    toast('Drag to look. Use '+this.label('fire',false)+' to fire or '+this.label('lock',false)+' to retry mouse capture.',4600)
  }
  device(isPad){
    if(isPad===this.app.pad)return
    if(!isPad)this.stopRumble()
    this.app.pad=isPad
    $('#app').classList.toggle('using-pad',isPad)
    this.updateLabels()
  }
  backHint(){
    const el=$('.back[data-do=back]')
    if(!el)return
    for(const pad of [true,false]){
      const tag=el.querySelector(pad?'.pad-key':'.keyboard-key')
      if(!tag)continue
      const chosen=this.label('back',pad,true)
      tag.textContent=pad||chosen!=='—'?chosen:'Esc'
    }
  }
  updateLabels(){
    if(this.app.radial?.active)this.app.radial.paint()
    if(this.app.screen==='map')this.app.mapUI?.update()
    if(this.app.screen==='layout')this.app.wheelEditor.hints()
    if(this.app.screen==='editor'){this.app.editor.inspect();this.app.editor.draw()}
    const el=$('#inputs')
    if(el)el.innerHTML=hints(this.app.pad,this.app.settings)
    this.updatePadStatus()
  }
  updatePadStatus(){
    const pad=$('#pad-state');if(pad)pad.textContent=padStatus(this.app)
  }
  context(){return inputContext(this)}
  // A modifier may already be held when the wheel opens. Resolve its
  // actual assignment in the wheel, independently of sprint in the field.
  queueing(){
    if(this.router.held('queue'))return true
    const held=[...this.physical,...this.rawWas.flatMap((v,i)=>v?['Pad'+i]:[])]
    return held.some(code=>this.router.lookup(code,'wheel',held).some(b=>b.action.id==='queue'&&b.trigger==='press'))
  }
  label(id,pad=this.app.pad,detail=false){return buttonLabel(this.app.settings,id,pad,detail)}
  trigger(entry,down){triggerAction(this,entry,down)}
  repeat(entry){
    if(this.app.setup.active||['menu','editor','layout'].includes(entry.context))sendShortcut(this,entry)
  }
  // Use physical positions and preserve the browser's typing shortcuts
  // inside text fields. Escape always remains available for pointer unlock.
  keyDown(e){
    if(this.app.bindingEditor?.captureKey(e,true))return
    if(e.metaKey||e.isComposing||!e.code)return
    this.device(false)
    if(this.app.screen==='intro'&&this.app.campaign.film.key(e))return
    if(e.code==='Escape'){
      e.preventDefault()
      if(!e.repeat)this.app.back()
      return
    }
    if(e.target.matches?.('input,textarea,select,[contenteditable]')&&this.app.screen!=='game'){
      if(e.code==='Enter'&&e.target.dataset.enter){e.preventDefault();this.app.action(e.target.dataset.enter)}
      else if(e.target.matches('input[type=range],input[type=checkbox],select')&&e.target.classList.contains('nav')){
        const match=this.router.lookup(e.code,'menu',this.modifiers(e))[0]
        if(match?.action.id.startsWith('nav')){e.preventDefault();this.nav(match.action.id.slice(3))}
      }
      return
    }
    const live=this.app.screen==='game'||this.app.screen==='map'
    if(e.code==='KeyK'&&this.app.bodycamDemo&&this.app.screen==='game'&&!this.app.radial.active&&
      !e.ctrlKey&&!e.altKey&&!this.router.lookup(e.code,this.context(),this.modifiers(e)).length){
      e.preventDefault()
      if(!e.repeat)this.app.action('toggle-bodycam')
      return
    }
    if(!e.repeat)this.physical.add(e.code)
    const handled=e.repeat?this.router.repeat(e.code,e):this.router.press(e.code,this.modifiers(e),e)
    if(handled||live&&!e.ctrlKey&&!e.altKey)e.preventDefault()
  }
  keyUp(e){
    this.physical.delete(e.code)
    if(this.app.bindingEditor?.captureKey(e,false))return
    this.router.release(e.code)
  }
  modifiers(e){
    const result=[]
    if(e.ctrlKey)result.push('ControlLeft')
    if(e.shiftKey)result.push('ShiftLeft')
    if(e.altKey)result.push('AltLeft')
    return result
  }
  down(e){
    const app=this.app
    if(app.bindingEditor?.captureMouse(e,true))return
    this.device(false)
    if(app.radial?.active){
      if(e.target.closest?.('button'))return
    }else if(app.screen==='game'){
      if(!this.locked&&e.target!==$('#world'))return
      app.sound.start()
      if(!this.locked&&!this.unlocked){this.lock();return}
    }else if(app.screen==='map'&&(e.button<3||e.target.id==='tm-canvas')){
      // The chart owns plotting and panning via pointerdown. The same
      // buttons over the planning dial belong to its click handler.
      // Keep side-button shortcuts available outside the chart.
      return
    }else if(e.target.closest?.('button,[data-do],input,select,textarea,[contenteditable],a,label'))return
    if(this.pointerDown(e))e.preventDefault()
    else if(app.screen==='game'&&!app.radial.active&&this.unlocked&&e.button===0){
      this.drag={x:e.clientX,y:e.clientY,travel:0,lookOnly:true}
      e.preventDefault()
    }
  }
  pointerDown(e){
    this.physical.add('Mouse'+e.button)
    return this.router.press('Mouse'+e.button,this.modifiers(e),e)
  }
  up(e){
    this.physical.delete('Mouse'+e.button)
    if(e.button>=3&&(this.app.bindingEditor?.active||this.router.down.has('Mouse'+e.button)))e.preventDefault()
    if(this.app.bindingEditor?.captureMouse(e,false))return
    if(this.drag?.lookOnly&&e.button===0)this.drag=null
    this.router.release('Mouse'+e.button)
  }
  wheel(e){
    if(!e.deltaX&&!e.deltaY)return
    if(this.app.bindingEditor?.captureWheel(e))return
    const app=this.app
    if(app.screen==='map'&&!e.target.closest?.('.tm-chart'))return
    // The editor and Armory have long scrollable side panels. Only zoom
    // over the viewport, preserving browser Ctrl+wheel outside play.
    if(app.screen==='editor'&&e.target!==(app.editor.view?.canvas||app.editor.canvas))return
    if(app.setup.armory.active&&e.target!==(app.setup.armory.range?.canvas||app.setup.armory.stage?.canvas))return
    if(e.target.closest?.('input,select,textarea,[contenteditable]'))return
    const key=wheelCode(e),held=this.modifiers(e)
    if(e.ctrlKey&&app.screen!=='game'&&!this.router.lookup(key,this.context(),held).some(b=>b.parts.includes('Ctrl')))return
    if(this.router.press(key,held,e)){
      this.router.release(key)
      e.preventDefault()
    }
  }
  mouseMove(e){
    const app=this.app
    // A mouse nudged on the desk cannot steal a gamepad's held order.
    if(app.pad&&app.radial?.active&&app.radial.source==='pad')return
    if(e.movementX||e.movementY)this.device(false)
    if(app.radial?.active){app.radial.pointer(e,this.locked);return}
    if(app.screen!=='game'||(!this.locked&&!this.drag))return
    let x=e.movementX,y=e.movementY
    if(this.drag){x=e.clientX-this.drag.x;y=e.clientY-this.drag.y;this.drag.x=e.clientX;this.drag.y=e.clientY;this.drag.travel+=Math.abs(x)+Math.abs(y)}
    if(Math.abs(x)>1200||Math.abs(y)>1200)return
    this.mouseX=clamp(this.mouseX+x,-70,70);this.mouseY=clamp(this.mouseY+y,-70,70)
    const expo=mouseResponse(this,e,x,y,app.settings.aimExpo)
    const gain=.00218*app.settings.sens*expo*(this.zoom?1/this.zoom:this.mouseAim?this.aimGain(.52):1)
    this.look(x*gain,-y*gain)
  }
  look(x,y){
    if(this.transport!=null){
      this.orbit=clamp(this.orbit+x,-2.18,2.18)
      if(x||y)this.lookDelay=.8
      this.pitch=clamp(this.pitch+(this.app.settings.invert?-y:y),-.95,.32)
      return
    }
    const {settings,view}=this.app
    if(settings.bodycam&&!this.zoom&&!this.tool){
      const p=this.app.sim.players[this.app.side]
      if(p.hp>0&&!p.vault&&!p.melee){
        // A scripted camera pose can replace either angle between samples.
        if(!this.shoulder||this.yaw!==this.shoulder.sampleYaw||this.pitch!==this.shoulder.samplePitch)
          this.shoulder=new Bodycam(this.yaw,this.pitch,settings.cameraMovement)
        this.shoulder.look(x,settings.invert?-y:y)
        return
      }
    }
    moveAim(this,x,settings.invert?-y:y,this.zoom||this.tool?0:settings.aimDeadzone,view?.camera?.fov||67)
  }
  aimGain(standard){
    if(this.tool)return standard
    const {sim,side,view}=this.app,p=sim.players[side],gun=weaponFor(p)
    const fov=view?.aim>.65&&view.opticOwner===p.id&&view.opticKey===gun.key?
      view.opticFov:fovFor(gun,this.lowPower.has(p))
    return standard*Math.min(1,fov/34)
  }
  sample(dt){
    const i=neutral(),k=code=>Number(this.keys.has(code))
    const app=this.app,live=app.screen==='game'&&!app.radial?.active&&!app.waiting
    const down=app.sim?.players[app.side].hp<=0
    if(down){
      this.grenade=this.throwAge=null
      this.zoom=0;this.reviveId=null;this.mouseFire=false;this.tool=false
      app.tapFire=false
    }
    if(live&&!down){
      const [x,z,h,v]=this.sticks
      i.x=clamp(k('KeyD')-k('KeyA')+x,-1,1)
      const throttle=this.transport==null?-z:this.router.value('accelerate')-this.router.value('reverse')
      i.z=clamp(k('KeyW')-k('KeyS')+throttle,-1,1)
      i.zoom=this.zoom
      i.tool=this.tool
      if(this.grenade!=null)i.grenade=this.grenade
      if(this.throwAge!=null){
        i.throwAge=this.throwAge
        if((this.throwAge+=dt)>=.36)this.throwAge=null
      }
      i.lowPower=this.lowPower.has(app.sim.players[app.side])
      i.fire=!i.tool&&!i.zoom&&!!this.mouseFire
      i.aim=this.aiming()
      if(this.reviveId!=null&&k('KeyE'))i.revive=this.reviveId
      if(i.z<.1||i.aim||i.zoom)this.padSprint=false
      i.sprint=!i.tool&&!!(k('ShiftLeft')||this.sprintLatch||this.padSprint)
      const leanKeys=i.aim&&!i.tool&&k('ShiftLeft')
      const leanPad=i.aim&&!i.tool&&this.leanButton
      i.lean=clamp(k('leanRight')-k('leanLeft')+(leanKeys?k('KeyD')-k('KeyA'):0)+
        (leanPad&&Math.abs(x)>.24?Math.sign(x):0),-1,1)
      if(leanKeys||leanPad)i.x=0
      if(leanPad)i.z=0
      const gain=(i.zoom?1/i.zoom:i.aim?this.aimGain(.48):1)*dt
      const expo=response(Math.hypot(h,v),app.settings.aimExpo)
      const turn=n=>(n*Math.abs(n)*.76+n*.24)*expo
      this.look((turn(h)*2.83*app.settings.pad+(k('ArrowRight')-k('ArrowLeft'))*1.95)*gain,
        (-turn(v)*2.24*app.settings.pad+(k('ArrowUp')-k('ArrowDown'))*1.3)*gain)
    }
    const actor=app.sim.players[app.side]
    if(down||actor.transport!=null||actor.vault||actor.melee||i.tool||i.zoom||(!live&&this.shoulder)){
      this.releaseShoulder()
    }
    if(app.side===1&&!actor.drawn&&actor.primary.power>1){
      // Send absolute settings, including the defaults after a rejoin.
      i.zero=actor.dial?.zero??actor.primary.zero
      i.clicks=actor.dial?.clicks??0
    }
    if(actor.transport!=null){
      const speed=Math.abs(app.sim.jeeps[actor.transport].speed)
      this.lookDelay=Math.max(0,this.lookDelay-dt)
      const follow=this.lookDelay?1:Math.exp(-dt*Math.min(4,speed*.75))
      this.orbit*=follow;this.pitch*=follow
      this.yaw=actor.yaw+this.orbit
    }
    i.crouch=this.crouch
    if(this.shoulder){
      this.shoulder.advance(dt,i,actor,app.settings.motion,app.settings.aimDeadzone)
      // Only local aim and the lens are personal in co-op. Both peers
      // use the same movement and recoil rules for prediction and replay.
      if(app.sim.coop)delete i.bodycamMove
      this.yaw=i.yaw;this.pitch=i.pitch
      this.freeYaw=i.freeYaw;this.freePitch=i.freePitch
    }else{
      i.yaw=this.yaw;i.pitch=this.pitch
      i.freeYaw=this.freeYaw;i.freePitch=this.freePitch
    }
    this.mouseX*=Math.exp(-dt*14);this.mouseY*=Math.exp(-dt*14)
    return i
  }
  navButtons(){
    const scope=this.app.screen==='menu'?'.menu-list button':
      $('#camera-movement[open]')?'#camera-movement :is(button,input)':'#screen button,#screen select,#screen input'
    return $$(scope).filter(b=>!b.disabled&&b.offsetWidth>0&&b.offsetHeight>0)
  }
  pressNav(){
    const list=this.navButtons(),b=list.find(b=>b.classList.contains('nav'))||list.find(b=>b.classList.contains('active'))||list.find(b=>b===document.activeElement)||list.find(b=>b.classList.contains('primary'))||list[0]
    if(!b)return
    if(b.tagName==='SELECT'){this.adjust(b,1);return}
    if(b.type==='text'){b.focus();return}
    if(b.type==='range'&&this.app.screen==='intro')return this.app.campaign.film.action('gc-play')
    b.click()
  }
  adjust(el,dir){
    if(el.tagName==='SELECT'){
      el.selectedIndex=(el.selectedIndex+dir+el.options.length)%el.options.length
      el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))
    }else if(el.type==='range'){
      if(this.app.screen==='intro'&&el===this.app.campaign.film.seek){
        const film=this.app.campaign.film
        return film.jump(film.track.time+dir*5)
      }
      if(dir>0)el.stepUp();else el.stepDown();el.dispatchEvent(new Event('input'))
    }else el.click()
  }
  nav(dir){
    const app=this.app
    if(app.screen==='intro')app.campaign.film.reveal()
    if(app.radial?.active)return
    const list=this.navButtons()
    if(!list.length)return
    let n=list.findIndex(b=>b.classList.contains('nav'))
    if(n<0)n=list.findIndex(b=>b.classList.contains('active'))
    const delta=dir==='Up'||dir==='Left'?-1:1
    if(app.screen==='menu'){
      app.selected=(app.selected+delta+itemsLength())%itemsLength()
      list.forEach((b,i)=>b.classList.toggle('active',i===app.selected));app.sound.tick();return
    }
    function itemsLength(){return list.length}
    if(n<0)n=list.indexOf(document.activeElement)
    if(n<0)n=list.findIndex(b=>b.classList.contains('primary'))
    const focused=list[n]
    if((dir==='Left'||dir==='Right')&&focused&&(focused.type==='range'||focused.tagName==='SELECT'))return this.adjust(focused,delta)
    const next=list[n<0?0:(n+delta+list.length)%list.length]
    list.forEach(b=>b.classList.toggle('nav',b===next))
    next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest'});app.sound.tick()
  }
  controller(){
    const app=this.app
    let pads
    try{pads=navigator.getGamepads?.()}catch{} // Browser or iframe can deny access.
    const p=pads&&readPad(pads,this.padIndex,app.settings.deadzone)
    if(this.padIndex!=null&&p?.index!==this.padIndex){
      // A disconnected pad can disappear from the list before its event.
      const previous=pads?.[this.padIndex]
      if(!previous||previous.connected===false||!p)this.disconnect()
      else this.cancelPadAction()
    }
    const connected=!!p,unavailable=!pads
    if(app.padConnected!==connected||app.padUnavailable!==unavailable){
      app.padConnected=connected;app.padUnavailable=unavailable;this.updatePadStatus()
    }
    if(!p)return
    if(this.waitNeutral){
      if(p.active)return
      this.was=[];this.waitNeutral=false
    }
    if(this.padIndex!==p.index){
      this.resetPad();this.was=[];this.padIndex=p.index
    }
    this.hardware=pads[p.index]
    return p
  }
  stopRumble(){stopPulse(this.vibration)}
  rumble(action=false,amount=1,source){
    const app=this.app
    if(app.pad&&!this.blurred&&!this.waitNeutral&&!document.hidden&&!app.waiting)
      pulse(this.hardware,app.settings.rumble,action,amount,this.vibration,source)
  }
  selectPair(direction){
    const app=this.app
    app.setGroup(padGroup(app.group,direction,app.settings.cyclePairs))
    this.rumble()
  }
  sight(){return sightAngles(this.app.sim.players[this.app.side],this)}
  quick(){
    const {sim,side,group}=this.app
    const {yaw,pitch}=this.sight()
    return quickOrder(sim,side,group,yaw,pitch)
  }
  // Use the current input sample so LT and LS can arrive together. Optics
  // and a trigger held through the map never count as rifle aim.
  aiming(){
    const {sim,side}=this.app,p=sim.players[side]
    return p.hp>0&&!this.zoom&&this.grenade==null&&!p.melee&&!p.vault&&!!this.mouseAim
  }
  knife(){
    const {sim,side}=this.app
    return !this.tool&&!this.zoom&&this.reviveId==null&&takedownTarget(sim,sim.players[side],this.yaw)
  }
  identify(){
    if(this.tool||!this.aiming())return
    const app=this.app,point=app.target()
    if(point.id==null)return app.feedback('Aim at a visible guard to assign an ID')
    app.command('identify',app.group,'identify',point)
  }
  poll(dt){
    if(this.blurred||document.hidden)return
    const app=this.app,p=this.controller()
    if(!p){this.router.advance(dt);return}
    if(this.vibration.tail)advancePulse(this.vibration)
    const raw=p.buttons,last=this.rawWas
    this.pressure=p.pressure
    if(this.transport!=null)for(const i of [6,7])raw[i]=p.pressure[i]>.05
    this.rawWas=raw
    const rising=raw.map((down,i)=>down&&!last[i])
    if(p.active){
      if(!app.pad||rising.some(Boolean))app.sound.start()
      this.device(true)
    }
    if(app.bindingEditor?.capturePad(raw,last))return
    // A gamepad button alone may not count as a browser audio gesture.
    if(app.pad&&app.screen!=='intro'&&!this.audioHint&&app.sound.ctx?.state==='suspended'&&!app.settings.mute&&app.settings.volume){
      this.silentTime=(this.silentTime||0)+dt
      if(this.silentTime>1){
        this.audioHint=true
        toast('Click the game or press a key once to enable audio.',5000)
      }
    }else this.silentTime=0
    const screen=app.screen,live=screen==='game',map=screen==='map',wheel=app.radial.active
    const swap=app.settings[map?'swapMapSticks':live?'swapSticks':'swapMenuSticks']
    const axes=swap?[...p.axes.slice(2),...p.axes.slice(0,2)]:p.axes
    this.priorAxes=this.previousAxes;this.previousAxes=axes
    const held=raw.flatMap((v,i)=>v?['Pad'+i]:[])
    const ids=i=>this.router.lookup('Pad'+i,this.context(),held).map(m=>m.action.id)
    // Resolve simultaneous inputs in the current context. A raised sight
    // owns the D-pad, and opening the wheel owns the rest of this frame.
    const edge=i=>rising[i]&&(!live||wheel||i<12||i>15||dpadPress(raw,last)===i)
    const buttons=raw.flatMap((v,i)=>edge(i)?[i]:[])
    const pending=new Set(buttons)
    const dispatch=i=>{
      pending.delete(i)
      this.router.press('Pad'+i,held,null)
    }
    const route=id=>{
      for(const i of pending)if(ids(i).includes(id))dispatch(i)
    }
    this.pulses.clear()
    if((live||map)&&!wheel)route('pause')
    if(screen!==app.screen)return
    if((live||map)&&app.waiting){
      this.router.reset();this.sticks=[0,0,0,0]
      this.mouseAim=this.mouseFire=false
      if(app.radial.active)app.radial.close()
      return
    }
    if(live&&!wheel){
      route('aim')
      route('map')
      if(screen!==app.screen)return
      route('wheel')
    }
    if(app.setup.armory.range)route('rangeAim')
    const inField=live&&!app.radial.active
    this.mapLeftBlocked=Math.hypot(axes[0],axes[1])>.1&&(!map||this.mapLeftBlocked)
    this.mapRightBlocked=Math.hypot(axes[2],axes[3])>.1&&(!map||this.mapRightBlocked)
    this.lookBlocked=Math.hypot(axes[2],axes[3])>.1&&(!inField||this.lookBlocked)
    this.moveBlocked=Math.hypot(axes[0],axes[1])>.1&&(!inField||this.moveBlocked)
    this.sticks=[this.moveBlocked?0:axes[0],this.moveBlocked?0:axes[1],this.lookBlocked?0:axes[2],this.lookBlocked?0:axes[3]]
    const tool=this.tool,zoom=!!this.zoom,actor=app.sim?.players[app.side]?.id
    this.router.advance(dt,raw,rising)
    // Cancellation wins when B is released on the same poll that X is pressed.
    if(this.grenade!=null)route('grenadeCancel')
    for(let i=0;i<last.length;i++)if(last[i]&&!raw[i])this.router.release('Pad'+i)
    if(screen!==app.screen)return
    for(const i of pending){
      // A simultaneous trigger belongs to the item that was out at
      // sample time. Stowing a tool must never discharge the rifle.
      if(live&&(this.tool!==tool||!!this.zoom!==zoom||app.sim.players[app.side].id!==actor))break
      dispatch(i)
      if(screen!==app.screen)return
    }
    // The crouch toggle doubles as a peek modifier while aiming. Releasing
    // the button before centering the stick must not send us out of cover.
    if(this.leanButton){
      if(!inField||this.tool||this.zoom)this.leanButton=this.padDuck=false
      else{
        if(Math.abs(this.sticks[0])>.24)this.padDuck=false
        if(!this.router.held('crouch')||!this.aiming()){
          if(this.padDuck)this.crouch=!this.crouch
          else if(Math.hypot(this.sticks[0],this.sticks[1])>.1){
            this.moveBlocked=true
            this.sticks[0]=this.sticks[1]=0
          }
          this.leanButton=this.padDuck=false
        }
      }
    }
    const b=Array(17).fill(false)
    for(const i of this.pulses)b[i]=true
    for(const e of this.router.down.values())if(e.button!=null)b[e.button]=true
    // Existing screen-specific code consumes logical Xbox buttons. Keep
    // the previous logical sample separate from the physical edge history.
    const press=i=>b[i]&&!this.was[i],off=i=>!b[i]&&this.was[i],direction=dpadPress(b,this.was)
    this.padButtons=b
    if(app.radial.active){
      if(app.pad)app.radial.pad(axes,i=>(wheel||i!==4)&&press(i),off,direction,dt)
      else if(off(4))app.radial.release('pad')
    }else if(map){
      if(press(8)||press(1))app.toggleMap()
      else{
        if(direction===14||direction===15)this.selectPair(direction)
        b[6]||=this.router.held('mapFine')
        app.mapUI.pad(axes,b,press,off,direction,dt,this.mapLeftBlocked,this.mapRightBlocked)
      }
    }else if(!live){
      if(app.setup.active)app.setup.pad(axes,b,press,dt)
      else{
        const editor=app.screen==='layout'?app.wheelEditor:app.screen==='editor'?app.editor:null
        if(editor?.pad(axes,b,press,off,dt)){this.was=b;return}
        this.padWait=Math.max(0,(this.padWait||0)-dt)
        if(press(1)||press(9)&&app.screen==='pause')app.back()
        else if(press(0))this.pressNav()
        else if(press(3)&&app.screen==='menu')app.action('controls')
        else{
          if(axes[3])($('#camera-movement[open]')||$('#screen')).scrollTop+=axes[3]*dt*800
          const d=b[12]||axes[1]<-.58?'Up':b[13]||axes[1]>.58?'Down':b[14]||axes[0]<-.58?'Left':b[15]||axes[0]>.58?'Right':''
          if(d&&(!this.padWait||this.padDir!==d)){this.nav(d);this.padWait=this.padDir===d?.14:.35}
          this.padDir=d
        }
      }
    }
    this.was=b
  }
}
