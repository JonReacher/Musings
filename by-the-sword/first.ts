import {optics,quality,workshopProbe} from './optics'
import {workshopGraphics} from './graphics-scale'
import {ambience} from './ambience'
import {playMusic,stopMusic} from './soundtrack'
import * as T from 'three'
import type {PadFrame} from './gamepad'
import {stations} from './stations'
import type {WorkshopDefinition} from './room'
import {follow,navigation,walkLimits} from './walking'
import {bedtime} from './dawn'

export {navigation}

export function firstPerson(room:WorkshopDefinition,root:HTMLElement,arrive,active,opened,close,enabled,sword,style,player,save){
 const {spawn,equipment}=room
 const {swayRadius,clear:walkable,route}=navigation(room)
 const marks=stations.map(station=>equipment[station.id])
 const lifetime=new AbortController()
 const {signal}=lifetime
 const observer=new ResizeObserver(resize)
 root.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><span id="lookHelp" role="status"></span><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>'
 const $=id=>document.getElementById(id)
 const canvas=$('walkCanvas') as HTMLCanvasElement,use=$('use') as HTMLButtonElement,stick=$('stick')
 // Account for the width of the painted labels without measuring layout on every turn.
 const widths=new Map<Element,number>()
 const labels=new ResizeObserver(entries=>{
   for(const entry of entries)if(entry.borderBoxSize[0]?.inlineSize)widths.set(entry.target,entry.borderBoxSize[0].inlineSize)
   dirty=true
 })
 const pins=stations.map(({name},i)=>{
 if(!marks[i])return null
 const el=document.createElement('button');el.className='pin';el.id='walk'+i;el.textContent=name
 el.onclick=()=>go(i);$('places').append(el);labels.observe(el);return el})
 let scene,camera,renderer,probe
 let mounted:ReturnType<WorkshopDefinition['mount']>,trial:typeof mounted.trial
 const gl=document.querySelector<HTMLCanvasElement>('#scene').getContext('webgl2')
 const ext=gl?.getExtension('WEBGL_debug_renderer_info')
 const mode=quality()
 let enhanced=false, draw, nativePixels=0
 const {baked:software,emulated,scale}=workshopGraphics(mode,ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'')
 const pos=new T.Vector3(...spawn.position),point=new T.Vector3()
 let lastRender=0,yaw=spawn.yaw,pitch=spawn.pitch,previous=0,raf=0,stride=.5,sway=0,nearest=-1
 let walk:{station:number, itemId?:number, onArrival?:()=>void, advance:ReturnType<typeof follow>} | undefined
 let night:ReturnType<typeof bedtime> | undefined
 let lastMinute:number|undefined
 let joyX=0,joyZ=0,drag=null,running=false,dirty=true,covered=false
 let padX=0,padZ=0,usingPad=false
 const keys=new Set<string>(),clamp=(a,b,c)=>Math.min(c,Math.max(b,a))
 const audio=ambience(enabled,room.sounds,signal)
 function unlock(event?:Event){
   // A first click on Mute shouldn't start loading either recording.
   if(event?.target instanceof Element && event.target.closest('#sound,#guideSound'))return
   playMusic()
   if(running&&active())audio.start()
 }
 document.addEventListener('pointerdown',unlock,{signal})
 document.addEventListener('keydown',unlock,{signal})
 $('sound').addEventListener('click',()=>{if(running)audio.start();audio.volume()},{signal})
 const size=new T.Vector2()
 function resize(){
   if(!renderer)return
   const w=canvas.clientWidth,h=canvas.clientHeight
   if(!w||!h)return
   const budget=software?(scale?.pixels??240000):enhanced?3300000:1650000
   const limit=Math.min(devicePixelRatio,1.55)
   nativePixels=w*h*limit*limit
   const ratio=Math.min(limit,Math.sqrt(budget/(w*h)))
   renderer.getSize(size)
   if(size.x===w&&size.y===h&&renderer.getPixelRatio()===ratio&&camera.aspect===w/h)return
   scale?.reset()
   camera.aspect=w/h
   camera.fov=clamp(89-17*w/h,56,82)
   camera.updateProjectionMatrix()
   renderer.setDrawingBufferSize(w,h,ratio)
   dirty=true
 }
 function init(){
 scene=new T.Scene()
 camera=new T.PerspectiveCamera(64,1,.038,78)
 renderer=new T.WebGLRenderer({canvas,antialias:!software,powerPreference:'high-performance'})
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 enhanced=!!(hdr&&!software&&(mode==='high'||mode==='auto'&&!matchMedia('(pointer: coarse)').matches))
 if(hdr&&!software){
 probe=workshopProbe(renderer)
 scene.environment=probe.texture
 scene.environmentIntensity=.22
 }
 draw=enhanced?optics(renderer,camera):s=>renderer.render(s,camera)
 mounted=room.mount({scene,camera,root,software,equipment,signal,sword,style,player,sound:audio.trial,save})
 trial=mounted.trial
 observer.observe(canvas)
 resize()}
 // Called in the same turn as mount. All room textures and the optional GLB
 // use Three's default manager. Failed requests still finish the batch.
 async function ready(){
   const manager=T.DefaultLoadingManager
   const assets=new Promise<void>(resolve=>{
     const previous=manager.onLoad
     manager.onLoad=()=>{
       manager.onLoad=previous
       previous?.()
       resolve()
     }
     // Also settle for a room made entirely from procedural geometry.
     manager.itemStart(room.id)
     manager.itemEnd(room.id)
   })
   const sheets=['binding','metalwork','stores'].map(name=>{
     const image=new Image()
     image.src='textures/guild/'+name+'.webp'
     return image.decode().catch(()=>{}) // The controls also work without the painted sheets.
   })
   await Promise.all([assets,document.fonts.ready,...sheets])
   // Gameplay is still inert. Present the loaded spawn view before uncovering it.
   resize()
   camera.position.copy(pos)
   render(performance.now())
   await new Promise(requestAnimationFrame)
 }
 function stopWalk(){walk=undefined;dirty=true}
 function clear(){scale?.reset();stopWalk();padX=padZ=0;keys.clear();drag=null;joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 let requesting=false, resumeLook=false
 const locked=()=>document.pointerLockElement===canvas
 const canLook=()=>running && active() && !opened() && !trial?.active && !walk
 function syncMouse(){
   root.classList.toggle('steering',locked())
   $('lookHelp').textContent=''
 }
 function release(){
   requesting=false
   if(locked())document.exitPointerLock()
   root.classList.remove('steering')
 }
 function unavailable(){
   requesting=resumeLook=false
   syncMouse()
   $('lookHelp').textContent='Mouse capture unavailable · Click to retry or drag to look'
 }
 function capture(){
   if(!canLook()||document.pointerLockElement||requesting)return
   if(!canvas.requestPointerLock)return unavailable()
   requesting=true
   try{canvas.requestPointerLock()?.catch?.(unavailable)}catch{unavailable()}
 }
 function restoreMouse(){
   if(resumeLook && navigator.userActivation?.isActive)capture()
 }
 function go(i:number,itemId?:number,onArrival?:()=>void){
 const mark=marks[i]
 if(!running||!mark)return
 close();clear()
 const [x,z]=mark.stand
 const path=route(pos.x,pos.z,x,z)
 if(path.length)walk={station:i,itemId,onArrival,advance:follow(pos,path,walkable)}}
 function enter(i:number,itemId?:number,onArrival?:()=>void){
 clear()
 release()
 if(i===-1)return arrive(-1)
 const mark=marks[i]
 if(!mark)return
 if(stations[i].id==='knight'){
 if(!trial||!player())return
 pos.set(mark.stand[0],spawn.position[1],mark.stand[1]);yaw=0;pitch=-.18;dirty=true
 trial.enter(itemId);return}
 arrive(stations[i].panel,onArrival)}
 function turn(dx,dy){
 if(!running||!active()||opened()||trial?.active)return
 stopWalk();yaw-=dx*.0036;pitch=clamp(pitch-dy*.0036,-1.24,1.27);dirty=true}
 function target(){if(nearest!==-1)enter(nearest)}
 use.onclick=target
 function hud(){
 nearest=-1;let best=Infinity
 const w=canvas.clientWidth,h=canvas.clientHeight
 for(let i=0;i<marks.length;i++){
 const mark=marks[i],b=pins[i]
 if(!mark||!b)continue
 if(stations[i].id==='knight'&&!player()){b.hidden=true;continue}
 const [x,y,z]=mark.at,d=Math.hypot(x-pos.x,z-pos.z)
 point.set(x,y,z).project(camera)
 const near=nearby(i)
 const score=Math.abs(point.x)+d*.13
 if(near&&point.z<1&&Math.abs(point.x)<1.18&&score<best){nearest=i;best=score}
 b.hidden=pos.z>(mark.maxZ??Infinity)||pos.z<(mark.minZ??-Infinity)||point.z>1||point.z<0||Math.abs(point.x)>.94||point.y>.84||point.y<-.88||!!walk
 if(!b.hidden){
 const inset=(widths.get(b)??84)/2+6
 b.style.left=clamp((point.x+1)*w/2,inset,w-inset)+'px'
 b.style.top=clamp((1-point.y)*h/2,70,h-96)+'px'}}
 if(nearest>=0)pins[nearest]!.hidden=true
 const visible=pins.filter((b):b is HTMLButtonElement=>!!b&&!b.hidden)
 for(let i=0;i<visible.length;i++)for(let j=0;j<i;j++){
 const a=visible[i],b=visible[j]
 const gap=((widths.get(a)??100)+(widths.get(b)??100))/2+6
 if(Math.abs(parseFloat(a.style.left)-parseFloat(b.style.left))<gap&&Math.abs(parseFloat(a.style.top)-parseFloat(b.style.top))<43)
 a.style.top=(parseFloat(b.style.top)+46)+'px'
 }
 use.hidden=!walk&&nearest<0
 if(!use.hidden){
   const label=walk?'Walking to '+stations[walk.station].name+'…':
     (usingPad?'A  ·  ':'E  ·  ')+stations[nearest].name
   if(use.textContent!==label)use.textContent=label
 }
 if(use.disabled!==!!walk)use.disabled=!!walk
 }
 function pad(input:PadFrame|null,sensitivity=1){
   if(!input){
     if(usingPad){padX=padZ=0;usingPad=false;dirty=true}
     return
   }
   if(!running||!active()||opened())return
   const {press,lx,ly,rx,ry,dt,lt}=input
   if(!usingPad){usingPad=true;dirty=true;unlock()}
   padX=lx;padZ=ly
   if(trial?.active){
     if(press==='b'){clear();trial.leave();dirty=true}
     if(press==='x'||press==='y'||press==='rt')trial.swing(press==='x'?0:press==='y'?1:2)
     if(press==='rb'||press==='lb')root.querySelector<HTMLButtonElement>('#cycle:not([hidden])')?.click()
     return
   }
   if(lx||ly||rx||ry){
     stopWalk()
     const gain=dt*sensitivity*(lt? .35:1)
     if(rx||ry)turn(rx*gain*580,ry*gain*420)
   }
   if(press==='rs'){pitch=spawn.pitch;dirty=true}
   if(press==='up')root.classList.toggle('showLabels')
   if(press==='b'){clear();dirty=true}
   if(press==='y')enter(-1)
   if(press==='x'){pause();arrive(5)}
   if(!walk&&(press==='a'||press==='rt'))target()
 }
 function sleep(advance:()=>void){
   if(!running||night||!equipment.rest||!active()||!opened())return
   pause()
   sway=0
   night=bedtime(equipment.rest,room,pos,yaw,pitch,advance)
 }
 function wake(){
   if(!night)return
   const view=night.close()
   night=undefined
   yaw=view.yaw;pitch=view.pitch
   clear();dirty=true
 }
 function tick(ms){
 if(!running)return
 raf=requestAnimationFrame(tick)
 if(night){
   previous=ms
   if(night.frame(ms,camera)){
     mounted.update(ms);draw(scene)
     return
   }
   wake()
 }
 if(!active()){
   if(!covered){release();clear();audio.volume();covered=true}
   previous=ms
   return
 }
 if(covered){covered=false;dirty=true;previous=ms}
 const dt=Math.max(0,Math.min(walk ? walkLimits.frame : .12,(ms-previous)/1000));previous=ms
 const held=k=>Number(keys.has(k))
 let x=held('d')-held('a')+joyX+padX,z=held('s')-held('w')+joyZ+padZ
 const oldX=pos.x,oldZ=pos.z
 let moving=false,finish=false,walked=0
 // A new shift minute needs its own sky even behind an idle journal.
 const minute=player()?.shift?.minute
 const inMotion=walk||keys.size||x||z||camera.rotation.x!==pitch||camera.rotation.y!==yaw
 if(scale){
   if(!inMotion||opened()||trial?.active||document.hidden||!document.hasFocus())scale.reset()
   else if(scale.sample(ms,nativePixels))resize()
 }
 if(software&&minute===lastMinute&&!trial?.active&&!dirty&&!inMotion&&ms-lastRender<(opened()?1500:emulated?160:32))return
 lastMinute=minute
 lastRender=ms
 if(trial?.active && equipment.knight){
 // Keep the dummy framed while circling and changing distance.
 x+=held('arrowright')-held('arrowleft')
 z+=held('arrowdown')-held('arrowup')
 const step=dt*1.35/Math.max(1,Math.hypot(x,z))
 const [kx,,kz]=equipment.knight.at
 const radius=clamp(Math.hypot(pos.x-kx,pos.z-kz)+z*step,1.41,3.25)
 yaw=clamp(yaw+x*step/radius,-.78,.78)
 pos.x=kx+radius*Math.sin(yaw)
 pos.z=kz+radius*Math.cos(yaw)
 pitch=-Math.atan2(.29,radius)
 moving=!!(x||z)
 }else if(!opened()){
 const dx=held('arrowright')-held('arrowleft'),dy=held('arrowdown')-held('arrowup')
 if(dx||dy)turn(dx*dt*500,dy*dt*400)
 if(walk){
 const {at:[a,,c],tilt=-.26}=marks[walk.station]!
 const {position,travelled,ahead,remaining,arrived}=walk.advance(dt)
 pos.x=position.x;pos.z=position.z;walked=travelled
 // Turn toward the work surface over the final 1.8 metres of the route.
 const approach=clamp(1-remaining/1.8,0,1)
 const face=Math.atan2(pos.x-a,pos.z-c)
 const heading=arrived?face:Math.atan2(pos.x-ahead.x,pos.z-ahead.z)
 const angle=v=>Math.atan2(Math.sin(v),Math.cos(v))
 const target=heading+angle(face-heading)*approach
 const blend=1-Math.exp(-dt*6)
 yaw+=angle(target-yaw)*blend
 pitch+=(-.12+(tilt+.12)*approach-pitch)*blend
 moving=true
 finish=arrived
 }else if(x||z){
 const speed=dt*2.35/Math.max(1,Math.hypot(x,z))
 const nx=pos.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,nz=pos.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*speed
 if(walkable(pos,{x:nx,z:nz})){pos.x=nx;pos.z=nz}
 else if(walkable(pos,{x:nx,z:pos.z}))pos.x=nx
 else if(walkable(pos,{x:pos.x,z:nz}))pos.z=nz
 moving=true}}
 const travelled=walked||Math.hypot(pos.x-oldX,pos.z-oldZ)
 // One phase drives both head motion and foot contact, including manual walks.
 const before=Math.floor(stride)
 stride+=travelled/.84
 const contact=Math.floor(stride)>before
 sway+=((travelled>0?1:0)-sway)*(1-Math.exp(-dt*12))
 const side=swayRadius(pos)*Math.sin(stride*Math.PI)*sway
 camera.position.copy(pos)
 camera.position.x+=side*Math.cos(yaw)
 camera.position.z-=side*Math.sin(yaw)
 camera.position.y-=.024*Math.cos(stride*2*Math.PI)*sway
 render(ms,moving,finish,contact)}
 function render(ms:number,moving=false,finish=false,contact=false){
 camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld()
 if(moving||dirty){hud();dirty=false}
 if(finish&&walk){
   const {station,itemId,onArrival}=walk
   enter(station,itemId,onArrival)
 }
 audio.update(contact,pos.x,pos.z,yaw);mounted.update(ms);draw(scene)}
 document.addEventListener('keydown',e=>{
 if(e.key==='Alt' && running && active() && !opened() && !trial?.active){
   e.preventDefault()
   if(e.repeat)return
   if(locked()||requesting){resumeLook=false;release()}
   else capture()
   return
 }
 if(e.defaultPrevented||document.getElementById('working')||!running||!active()||e.altKey||e.ctrlKey||e.metaKey)return
 const k=e.key.toLowerCase()
 const movement=['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)
 if(trial?.active){
 if(k==='escape'){clear();trial.leave();dirty=true}
 if(movement){e.preventDefault();keys.add(k)}
 const action=[' ','r','f'].indexOf(k)
 if(action>=0){e.preventDefault();if(!e.repeat)trial.swing(action)}
 return}
 if(k==='h'&&!e.repeat&&!opened()){root.classList.toggle('showLabels');return}
 if(k==='g'&&!opened()&&!e.repeat){$('masterRoute')?.click();return}
 if(k==='m'&&!opened()&&!e.repeat){pause();arrive(-3);return}
 if(k==='j'&&!opened()&&!e.repeat){enter(-1);return}
 if(k==='escape'){clear();close();return}
 if(opened()||['INPUT','SELECT'].includes((e.target as HTMLElement).tagName))return
 if(k==='e'&&!e.repeat&&!walk&&nearest>=0)target()
 if(movement){
 e.preventDefault();keys.add(k);stopWalk()}},{signal})
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()),{signal})
 window.addEventListener('blur',()=>{resumeLook=false;release();clear()},{signal})
 if(scale)document.addEventListener('visibilitychange',scale.reset,{signal})
 canvas.oncontextmenu=e=>{if(trial?.active)e.preventDefault()}
 canvas.onpointerdown=e=>{
 if(trial?.active){trial.swing(e.button===2?1:e.button===1?2:0);return}
 if(opened()){close();return}
 if(e.button!==0)return
 if(locked()){if(!walk)target();return}
 canvas.focus()
 // Pointer lock releases pointer capture and forbids requesting it again.
 canvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 if(e.pointerType==='mouse')capture()
 }
 root.onpointermove=e=>{
 if(locked()||drag?.id!==e.pointerId)return
 turn(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY}
 canvas.onlostpointercapture=()=>drag=null
 document.addEventListener('pointerlockchange',()=>{
   if(locked()){
     if(!requesting||!canLook())return release()
     drag=null
     resumeLook=true
   }else if(root.classList.contains('steering')){
     // Browser escape is an explicit release. Pausing for a desk is temporary.
     resumeLook=false
   }
   requesting=false
   syncMouse()
 },{signal})
 document.addEventListener('pointerlockerror',unavailable,{signal})
 document.addEventListener('mousemove',e=>{
   if(locked()&&canLook()&&!e.altKey)turn(e.movementX,e.movementY)
 },{signal})
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stopWalk();stick.onpointermove(e)}
 stick.onpointermove=e=>{
 if(!stick.hasPointerCapture(e.pointerId))return
 const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dz=e.clientY-b.top-b.height/2
 const d=Math.max(28,Math.hypot(dx,dz))
 joyX=dx/d;joyZ=dz/d;(stick.firstElementChild as HTMLElement).style.transform='translate('+joyX*27+'px,'+joyZ*27+'px)'}
 stick.onlostpointercapture=()=>{joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 function pause(){
   trial?.leave()
   release()
   clear();dirty=true
 }
 // The object viewer hides this room temporarily. Only a real exit releases it.
 function set(on:boolean){
   if(signal.aborted)return
   if(!on)wake()
   pause();audio.volume();cancelAnimationFrame(raf);running=on;covered=false
   if(on){
     if(!renderer)init()
     resize();previous=performance.now();raf=requestAnimationFrame(tick)
   }
 }
 function dispose(){
   if(signal.aborted)return
   set(false)
   lifetime.abort()
   stopMusic()
   observer.disconnect()
   labels.disconnect()
   mounted?.dispose()
   draw?.dispose?.()
   probe?.dispose()
   renderer?.dispose()
   root.onpointermove=root.onpointerleave=null
   root.replaceChildren()
 }
 function nearby(index:number){
   const mark=marks[index]
   return !!mark && Math.hypot(mark.at[0]-pos.x,mark.at[2]-pos.z)<2.18
 }
 return {go,pad,nearby,restoreMouse,exhibit(items){mounted?.exhibit(items)},set,pause,sleep,dispose,ready,listen:unlock}
}
