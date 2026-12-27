import {$,$$,toast} from './ui.js'
import {clamp,PI} from './world.js'
import {neutral} from './sim.js'
import {hints,padStatus} from './menu.js'
import {readPad,dpadPress,padGroup,padBindings,pulse} from './gamepad.js'
import {quickOrder} from './command-target.js'
const movement=new Set(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','KeyQ','Tab','KeyM','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ControlLeft','ControlRight'])
export class Controls{
  constructor(app){
    this.app=app;this.keys=new Set();this.yaw=0;this.pitch=0;this.mouseX=0;this.mouseY=0
    this.crouch=false;this.locked=false;this.was=[];this.padIndex=null
    this.resetPad()
    this.mouseFire=false;this.mouseAim=false;this.drag=null;this.unlocked=false
    window.addEventListener('keydown',e=>this.keyDown(e))
    window.addEventListener('keyup',e=>this.keyUp(e))
    document.addEventListener('pointerlockchange',()=>{
      const was=this.locked
      this.locked=document.pointerLockElement===$('#app')
      if(!this.locked&&was&&app.screen==='game'&&!this.releaseExpected&&!app.pad){
        app.pause()
      }
      if(this.locked)this.unlocked=false
      this.releaseExpected=false
    })
    document.addEventListener('pointerlockerror',()=>this.fallback())
    window.addEventListener('mousemove',e=>this.mouseMove(e))
    window.addEventListener('mousedown',e=>this.down(e))
    window.addEventListener('mouseup',e=>this.up(e))
    window.addEventListener('contextmenu',e=>{if(['game','map','editor'].includes(app.screen))e.preventDefault()})
    window.addEventListener('wheel',e=>{
      if(app.radial?.active){app.groupBy(Math.sign(e.deltaY));e.preventDefault()}
      else if(app.screen==='map'&&e.target.closest?.('.tm-chart')){app.mapUI.cycle(Math.sign(e.deltaY));e.preventDefault()}
    },{passive:false})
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
    this.padSprint=false;this.sticks=[0,0,0,0];this.previousAxes=this.sticks;this.padButtons=[]
    this.runWindow=0;this.runReady=false;this.clearHold=null
    this.padWait=0;this.padDir=''
  }
  reset(){
    this.keys.clear();this.mouseFire=false;this.mouseAim=false;this.drag=null
    this.mouseX=this.mouseY=0;this.resetPad()
  }
  suspend(){
    this.reset();this.app.tapFire=false
    this.app.mapUI?.cancelFlick()
    this.waitNeutral=this.padIndex!=null
    this.cancelPadAction()
  }
  cancelPadAction(){
    const app=this.app
    app.mapUI?.cancelFlick()
    if(app.radial?.active&&app.radial.source==='pad')app.radial.close()
    if(app.screen==='editor'&&app.pad&&app.editor.drag)app.editor.abortDrag()
  }
  disconnect(){
    const app=this.app
    this.cancelPadAction()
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
  heading(p){this.yaw=p.yaw;this.pitch=p.pitch;this.crouch=p.crouch;this.reset()}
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
    toast('Drag to look and click to fire. Press L to retry mouse capture.',4600)
  }
  device(isPad){
    if(isPad===this.app.pad)return
    this.app.pad=isPad
    $('#app').classList.toggle('using-pad',isPad)
    this.updateLabels()
  }
  updateLabels(){
    if(this.app.radial?.active)this.app.radial.paint()
    if(this.app.screen==='map')this.app.mapUI?.update()
    if(this.app.screen==='layout')this.app.wheelEditor.hints()
    if(this.app.screen==='editor'){this.app.editor.inspect();this.app.editor.draw()}
    const el=$('#inputs')
    if(el)el.innerHTML=hints(this.app.pad)
    this.updatePadStatus()
  }
  updatePadStatus(){
    const pad=$('#pad-state');if(pad)pad.textContent=padStatus(this.app)
  }
  keyDown(e){
    if(e.metaKey||e.altKey)return
    const app=this.app,code=e.code,live=app.screen==='game'
    if(code==='F3'){e.preventDefault();if(!e.repeat)app.bench.toggle();return}
    this.device(false)
    if(code==='Escape'){
      e.preventDefault()
      if(!e.repeat)app.back()
      return
    }
    if(e.target.matches?.('input,textarea,select,[contenteditable]')&&!live&&!app.radial?.active){
      if(code==='Enter'&&e.target.dataset.enter){e.preventDefault();app.action(e.target.dataset.enter)}
      else if(e.target.matches('input[type=range],input[type=checkbox],select')&&e.target.classList.contains('nav')&&code.startsWith('Arrow')){
        e.preventDefault();this.nav(code.slice(5))
      }
      return
    }
    if(code==='F1'){e.preventDefault();if(!e.repeat&&app.screen==='menu')app.action('controls');return}
    if(!live&&!app.radial?.active&&app.screen!=='map'){
      if(app.screen==='editor'&&app.editor.key(e))return
      if(app.screen==='layout'&&app.wheelEditor.key?.(e))return
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(code)){e.preventDefault();this.nav(code.replace('Arrow',''));return}
      if(code==='Enter'||code==='NumpadEnter'){
        if(!e.repeat&&!e.target.matches('button:focus-visible')){e.preventDefault();this.pressNav()}
      }
      return
    }
    if(movement.has(code)||code.startsWith('Key')||code.startsWith('Digit'))e.preventDefault()
    if(e.repeat)return
    // Map confirmation and wheel shortcuts must not turn into a shot,
    // sidestep or camera movement if still held when the overlay closes.
    if(live&&!app.radial?.active||code.startsWith('Shift'))this.keys.add(code)
    if(/^Digit[123]$/.test(code)){app.setGroup(+code.at(-1)-1);return}
    if(code==='KeyQ'){if(live)app.radial.toggle('key');else app.mapUI.nextPage();return}
    if(app.radial?.active){
      if(code==='KeyR')app.radial.nextPage()
      else if(code==='KeyV')app.radial.configure()
      else if(code==='Enter'||code==='Space')app.radial.choose()
      else if(code.startsWith('Arrow'))app.radial.hover({ArrowUp:0,ArrowRight:2,ArrowDown:4,ArrowLeft:6}[code])
      return
    }
    if(code==='Tab'||code==='KeyM'){app.toggleMap();return}
    if(!live){
      const ui=app.mapUI
      if(code==='KeyR')ui.issue('moveRoute')
      if(code==='KeyX')ui.issue('route')
      if(code==='Backspace'){e.preventDefault();ui.issue('undoPoint')}
      if(code==='KeyG')ui.issue('go')
      if(code==='KeyV')ui.issue('stage')
      if(code==='KeyF')app.order('mark')
      if(code==='KeyY')ui.nextPage()
      if(code==='KeyZ')ui.toggleZoom()
      if(code.startsWith('Arrow'))ui.select({ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[code])
      if(code==='Space'||code==='Enter'){e.preventDefault();ui.issue(e.shiftKey?'route':undefined)}
      return
    }
    if(code==='KeyC'||code==='ControlLeft'||code==='ControlRight')this.crouch=!this.crouch
    if(code==='KeyR')app.command('reload')
    if(code==='KeyE')app.command('interact')
    if(code==='KeyH')app.hold()
    if(code==='KeyT')app.order('roe')
    if(code==='KeyG')app.order('go')
    if(code==='KeyF')app.order('mark')
    if(code==='KeyZ')this.identify()
    if(code==='Backspace'){e.preventDefault();app.command('clearSync',app.group)}
    if(code==='KeyP')app.pause()
    if(code==='KeyL')this.lock(true)
  }
  keyUp(e){
    this.keys.delete(e.code)
    if(e.code==='KeyQ')this.app.radial?.release('key')
  }
  down(e){
    const app=this.app
    this.device(false)
    if(app.radial?.active){
      e.preventDefault()
      if(e.target.closest?.('button'))return
      if(e.button===2)app.radial.back()
      else if(e.button===0)app.radial.choose()
      return
    }
    if(app.screen!=='game'||(!this.locked&&e.target!==$('#world')))return
    app.sound.start()
    if(!this.locked&&!this.unlocked){this.lock();return}
    e.preventDefault()
    if(e.button===0){
      if(this.unlocked)this.drag={x:e.clientX,y:e.clientY,travel:0}
      else{this.mouseFire=true;app.shotTap()}
    }else if(e.button===2)this.mouseAim=true
    else if(e.button===1)app.order('mark')
  }
  up(e){
    if(e.button===0){
      if(this.drag&&this.drag.travel<5&&this.app.screen==='game'&&!this.app.radial?.active)this.app.shotTap()
      this.mouseFire=false;this.drag=null
    }
    if(e.button===2)this.mouseAim=false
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
    const gain=.00218*app.settings.sens*(this.mouseAim?.52:1)
    this.look(x*gain,-y*gain)
  }
  look(x,y){
    this.yaw=(this.yaw+x)%(2*PI);this.pitch=clamp(this.pitch+(this.app.settings.invert?-y:y),-1.37,1.29)
  }
  sample(dt){
    const i=neutral(),k=code=>Number(this.keys.has(code))
    const app=this.app,live=app.screen==='game'&&!app.radial?.active&&!app.waiting
    if(live){
      const [x,z,h,v]=this.sticks
      const p=this.padButtons
      i.x=clamp(k('KeyD')-k('KeyA')+x,-1,1)
      i.z=clamp(k('KeyW')-k('KeyS')-z,-1,1)
      i.fire=!!(this.mouseFire||k('Space')||p[7]&&!this.fireBlocked)
      i.aim=!!(this.mouseAim||p[6]&&!this.aimBlocked)
      if(i.z<.1)this.padSprint=false
      i.sprint=!!(k('ShiftLeft')||k('ShiftRight')||this.padSprint)
      const gain=(i.aim?.48:1)*dt,turn=n=>n*Math.abs(n)*.76+n*.24
      this.look((turn(h)*2.83*app.settings.pad+(k('ArrowRight')-k('ArrowLeft'))*1.95)*gain,
        (-turn(v)*2.24*app.settings.pad+(k('ArrowUp')-k('ArrowDown'))*1.3)*gain)
    }
    i.crouch=this.crouch;i.yaw=this.yaw;i.pitch=this.pitch
    this.mouseX*=Math.exp(-dt*14);this.mouseY*=Math.exp(-dt*14)
    return i
  }
  navButtons(){
    const scope=this.app.screen==='menu'?'.menu-list button':'#screen button,#screen select,#screen input'
    return $$(scope).filter(b=>!b.disabled&&b.offsetWidth>0&&b.offsetHeight>0)
  }
  pressNav(){
    const list=this.navButtons(),b=list.find(b=>b.classList.contains('nav'))||list.find(b=>b.classList.contains('active'))||list.find(b=>b===document.activeElement)||list.find(b=>b.classList.contains('primary'))||list[0]
    if(!b)return
    if(b.tagName==='SELECT'){this.adjust(b,1);return}
    if(b.type==='text'){b.focus();return}
    b.click()
  }
  adjust(el,dir){
    if(el.tagName==='SELECT'){
      el.selectedIndex=(el.selectedIndex+dir+el.options.length)%el.options.length
      el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))
    }else if(el.type==='range'){
      if(dir>0)el.stepUp();else el.stepDown();el.dispatchEvent(new Event('input'))
    }else el.click()
  }
  nav(dir){
    const app=this.app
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
  rumble(confirm=false){
    if(this.app.pad&&!this.blurred&&!document.hidden)pulse(this.hardware,this.app.settings.rumble,confirm)
  }
  selectPair(direction){
    const app=this.app
    app.setGroup(padGroup(app.group,direction,app.settings.cyclePairs))
    this.rumble()
  }
  quick(){
    const {sim,side,group}=this.app
    return quickOrder(sim,side,group,this.yaw,this.pitch)
  }
  identify(){
    const app=this.app,point=app.target()
    if(point.id==null)return app.feedback('Aim at a visible guard to assign an ID')
    app.command('identify',app.group,'identify',point)
  }
  // Sprint requires two deliberate forward pushes. A missed ID or a single
  // push out of cover can never turn into an accidental sprint.
  stride(z,dt){
    this.runWindow=Math.max(0,this.runWindow-dt)
    if(z>-.25)this.runReady=true
    if(z>-.1)this.padSprint=false
    if(this.runReady&&z<-.77){
      this.padSprint=this.runWindow>0
      this.runWindow=this.padSprint?0:.36
      this.runReady=false
    }
  }
  fieldPad(press,direction,dt){
    const app=this.app,{quick,mark}=padBindings(app.settings)
    this.stride(this.sticks[1],dt)
    if(this.clearHold!=null){
      if(!this.padButtons[10]||direction||press(7))this.clearHold=null
      else if((this.clearHold+=dt)>=.55){
        this.clearHold=null
        app.command('clearSync',app.group)
      }
    }
    if(press(1))this.crouch=!this.crouch
    if(press(0))app.command('interact')
    if(press(2))app.command('reload')
    if(press(7)&&!this.fireBlocked)app.shotTap()
    if(press(10)){
      const plan=app.sim.sync[app.side]
      if(app.target().id==null&&plan.targets.some(t=>t.mask & (app.group||3))){
        this.clearHold=0
        app.feedback('Hold LS off target to clear selected IDs')
      }else this.identify()
    }
    else if(press(3))app.order('go')
    else if(press(mark))app.order('mark')
    else if(press(quick)){
      const order=this.quick()
      if(order.reason)app.feedback(order.reason)
      else app.command('quick',app.group,order.id,order.point)
    }else if(direction===12)app.order('roe')
    else if(direction===13)app.hold()
  }
  poll(dt){
    if(this.blurred||document.hidden)return
    const app=this.app,p=this.controller()
    if(!p)return
    const {buttons:b,axes}=p,prior=this.previousAxes,direction=dpadPress(b,this.was)
    this.previousAxes=axes
    const press=i=>b[i]&&!this.was[i],off=i=>!b[i]&&this.was[i]
    if(p.active){
      if(!app.pad||b.some((_,i)=>press(i)))app.sound.start()
      this.device(true)
    }
    const live=app.screen==='game',map=app.screen==='map'
    // Ignore held controls on exit, including the exact frame we close the
    // wheel or map. The map's planning wheel is permanently on screen.
    const free=!app.radial?.active&&!(live&&press(4))&&!app.waiting
    const inField=live&&free,inMap=map&&free
    this.mapLeftBlocked=Math.hypot(axes[0],axes[1])>.1&&(!inMap||this.mapLeftBlocked)
    this.mapRightBlocked=Math.hypot(axes[2],axes[3])>.1&&(!inMap||this.mapRightBlocked)
    this.fireBlocked=b[7]&&(!inField||this.fireBlocked)
    // LT already held to aim can resume. Fine aiming begun on the map
    // must not raise the rifle when the player closes the map.
    this.aimBlocked=b[6]&&(this.aimBlocked||!inField&&press(6))
    this.lookBlocked=Math.hypot(axes[2],axes[3])>.1&&(!inField||this.lookBlocked)
    this.moveBlocked=Math.hypot(axes[0],axes[1])>.1&&(!inField||this.moveBlocked)
    this.padButtons=b
    this.sticks=[this.moveBlocked?0:axes[0],this.moveBlocked?0:axes[1],this.lookBlocked?0:axes[2],this.lookBlocked?0:axes[3]]
    if(!inField){this.padSprint=false;this.runReady=false;this.runWindow=0;this.clearHold=null}
    if((live||map)&&press(9))app.pause()
    else if((live||map)&&app.waiting){if(app.radial.active)app.radial.close()}
    else if(app.radial?.active){
      if(app.pad)app.radial.pad(axes,press,off,direction,dt)
      else if(off(4))app.radial.release('pad')
    }else if(live||map){
      if(press(8)||map&&press(1))app.toggleMap()
      else if(map){
        if(direction===14||direction===15)this.selectPair(direction)
        app.mapUI.pad(axes,b,press,off,direction,dt,this.mapLeftBlocked,this.mapRightBlocked)
      }else if(press(4)){
        app.radial.toggle('pad',prior)
        // Include a simultaneous recipient, cancel or Stage. The opening LB
        // itself must not be interpreted as a second press to confirm.
        if(app.radial.active)app.radial.pad(axes,i=>i!==4&&press(i),off,direction)
      }else{
        if(direction===14||direction===15)this.selectPair(direction)
        this.fieldPad(press,direction,dt)
      }
    }else if(app.screen==='layout'&&app.wheelEditor.pad?.(axes,b,press,off,dt)){
      this.was=b;return
    }else if(app.screen==='editor'&&app.editor.pad?.(axes,b,press,off,dt)){
      this.was=b;return
    }else{
      this.padWait=Math.max(0,(this.padWait||0)-dt)
      if(press(1)||press(9)&&app.screen==='pause')app.back()
      else if(press(0))this.pressNav()
      else if(press(3)&&app.screen==='menu')app.action('controls')
      else{
        if(axes[3])$('#screen').scrollTop+=axes[3]*dt*800
        const d=b[12]||axes[1]<-.58?'Up':b[13]||axes[1]>.58?'Down':b[14]||axes[0]<-.58?'Left':b[15]||axes[0]>.58?'Right':''
        if(d&&(!this.padWait||this.padDir!==d)){this.nav(d);this.padWait=this.padDir===d?.14:.35}
        this.padDir=d
      }
    }
    this.was=b
  }
}
