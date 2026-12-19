import {optics,quality,workshopProbe} from './optics'
import {ambience} from './ambience'
import * as T from 'three'
import type {PadFrame} from './gamepad'
import {stations} from './stations'
import type {WorkshopDefinition} from './room'

export function navigation({floor, obstacles, equipment}: WorkshopDefinition) {
  const blocks = [...obstacles]
  for (const station of Object.values(equipment)) {
    if (station?.obstacle) blocks.push(station.obstacle)
  }
  function free(x: number, z: number) {
    return floor.some(([a,b,c,d]) => x>a && x<b && z>c && z<d)
      && !blocks.some(([a,b,c,d]) => x>a-.22 && x<b+.22 && z>c-.22 && z<d+.22)
  }

  // Flood fill on the workshop floor for accessible tap-to-walk navigation.
  type Node = { x: number, z: number, prev: Node | null }
  function route(x: number, z: number, tx: number, tz: number) {
    if (!free(tx,tz)) return []
    const step = .16, queue: Node[] = [{x,z,prev:null}], seen = new Set<number>()
    for (let i=0; i<queue.length; i++) {
      const u = queue[i]
      if (Math.hypot(u.x-tx,u.z-tz)<.15) {
        const result = [{x:tx,z:tz}]
        for (let p=u; p.prev; p=p.prev) result.push(p)
        return result.reverse()
      }
      for (let dx=-1; dx<=1; dx++) for (let dz=-1; dz<=1; dz++) {
        const a=u.x+step*dx, b=u.z+step*dz
        const id=Math.round(a/step)*100+Math.round(b/step)
        if (!seen.has(id) && free(a,b)) {
          seen.add(id)
          queue.push({x:a,z:b,prev:u})
        }
      }
    }
    return []
  }
  return {free,route}
}

export function firstPerson(room:WorkshopDefinition,root,arrive,active,opened,close,enabled,sword,style,player,save){
 const {spawn,equipment}=room
 const {free,route}=navigation(room)
 const marks=stations.map(station=>equipment[station.id])
 const lifetime=new AbortController()
 const {signal}=lifetime
 const observer=new ResizeObserver(resize)
 root.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>'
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
 let enhanced=false, draw
 const emulated=ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 const software=mode==='low'||(mode==='auto'&&emulated)
 const pos=new T.Vector3(...spawn.position),point=new T.Vector3()
 let lastRender=0,yaw=spawn.yaw,pitch=spawn.pitch,previous=0,raf=0,stride=.5,sway=0,walkSpeed=0,nearest=-1
 let path=[],destination=-1,joyX=0,joyZ=0,drag=null,running=false,dirty=true
 let padX=0,padZ=0,selected=-1,usingPad=false
 const keys=new Set<string>(),clamp=(a,b,c)=>Math.min(c,Math.max(b,a))
 const audio=ambience(enabled,room.sounds,signal)
 function unlock(){if(running&&active())audio.start()}
 document.addEventListener('pointerdown',unlock,{signal})
 document.addEventListener('keydown',unlock,{signal})
 $('sound').addEventListener('click',()=>{unlock();audio.volume()},{signal})
 function resize(){
 if(!renderer||!canvas.clientWidth)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 camera.aspect=w/h;camera.fov=clamp(89-17*w/h,56,82);camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((software?(emulated?240000:610000):enhanced?3300000:1650000)/(w*h))))
 renderer.setSize(w,h,false);dirty=true}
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
 function clear(){padX=padZ=0;selected=-1;edge=0;root.classList.remove('steering');walkSpeed=0;keys.clear();path=[];destination=-1;drag=null;joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 let cursor=false, edge=0
 function capture(){
   if (!cursor && !opened() && !trial?.active && destination<0 && !document.pointerLockElement)
     canvas.requestPointerLock?.()?.catch?.(()=>{})
 }
 let selectedPiece
 function go(i:number,itemId?:number){
 const mark=marks[i]
 if(!running||!mark)return
 close();clear();destination=i;selectedPiece=itemId
 const [x,z]=mark.stand
 path=route(pos.x,pos.z,x,z)
 if(!path.length){destination=-1;dirty=true}}
 function enter(i){
 clear()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 if(i===-1)return arrive(-1)
 const mark=marks[i]
 if(!mark)return
 if(stations[i].id==='knight'){
 if(!trial||!player())return
 pos.set(mark.stand[0],spawn.position[1],mark.stand[1]);yaw=0;pitch=-.18;dirty=true
 trial.enter(selectedPiece);selectedPiece=undefined;return}
 arrive(stations[i].panel)}
 function turn(dx,dy){
 if(!running||!active()||opened()||trial?.active)return
 path=[];destination=-1;yaw-=dx*.0036;pitch=clamp(pitch-dy*.0036,-1.24,1.27);dirty=true}
 function target(){
 if(nearest!==-1)enter(nearest)
 else if(use.dataset.station)go(+use.dataset.station)
 }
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
 const near=d<2.18
 const score=Math.abs(point.x)+d*.13
 if(near&&point.z<1&&Math.abs(point.x)<1.18&&score<best){nearest=i;best=score}
 b.hidden=pos.z>(mark.maxZ??Infinity)||pos.z<(mark.minZ??-Infinity)||point.z>1||point.z<0||Math.abs(point.x)>.94||point.y>.84||point.y<-.88||destination>=0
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
 const focus=selected<0?nearest:selected
 use.hidden=destination<0&&focus<0
 if(!use.hidden)use.textContent=destination>=0?'Walking to '+stations[destination].name+'…':
   (usingPad?'A  ·  '+(selected>=0&&selected!==nearest?'Walk to ':''):'E  ·  ')+stations[focus].name
 use.disabled=destination>=0
 }
 function pad(input:PadFrame|null,sensitivity=1){
   if(!input){
     if(usingPad){padX=padZ=0;selected=-1;usingPad=false;dirty=true}
     return
   }
   if(!running||!active()||opened())return
   const {press,lx,ly,rx,ry,dt,lt}=input
   if(!usingPad){usingPad=true;edge=0;dirty=true;unlock()}
   padX=lx;padZ=ly
   if(trial?.active){
     if(press==='b'){clear();trial.leave();dirty=true}
     if(press==='x'||press==='y'||press==='rt')trial.swing(press==='x'?0:press==='y'?1:2)
     if(press==='rb'||press==='lb')root.querySelector<HTMLButtonElement>('#cycle:not([hidden])')?.click()
     return
   }
   if(lx||ly||rx||ry){
     destination=selected=-1;path=[];dirty=true
     const gain=dt*sensitivity*(lt? .35:1)
     if(rx||ry)turn(rx*gain*580,ry*gain*420)
   }
   if(press==='rs'){pitch=spawn.pitch;dirty=true}
   if(press==='up')root.classList.toggle('quiet')
   if(press==='b'){clear();dirty=true}
   if(press==='y')enter(-1)
   if(press==='x'){pause();arrive(5)}
   if(destination>=0)return
   if(press==='lb'||press==='rb'){
     const step=press==='lb'?-1:1
     let i=selected>=0?selected:nearest>=0?nearest:step>0?-1:0
     for(let n=0;n<marks.length;n++){
       i=(i+step+marks.length)%marks.length
       if(marks[i]){selected=i;dirty=true;break}
     }
   }
   if(press==='a'||press==='rt'){
     if(selected>=0&&selected!==nearest)go(selected)
     else if(nearest>=0)target()
   }
 }
 function tick(ms){
 if(!running)return
 raf=requestAnimationFrame(tick)
 if(!active()){clear();audio.volume();dirty=true;previous=ms;return}
 const dt=Math.max(0,Math.min(path.length?.42:.12,(ms-previous)/1000));previous=ms
 const held=k=>Number(keys.has(k))
 let x=held('d')-held('a')+joyX+padX,z=held('s')-held('w')+joyZ+padZ
 const oldX=pos.x,oldZ=pos.z
 let moving=false,finish=-1
 if(software&&!edge&&!trial?.active&&!dirty&&!path.length&&!keys.size&&!joyX&&!joyZ&&!padX&&!padZ&&ms-lastRender<(opened()?1500:160))return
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
 if(dx||dy||edge)turn((dx+edge)*dt*500,dy*dt*400)
 if(path.length){
 // Ease into the walk and slow for the last half metre.
 const {at:[a,,c],stand:[tx,tz],tilt=-.26}=marks[destination]!
 const remaining=Math.hypot(pos.x-tx,pos.z-tz)
 walkSpeed=Math.min(1.9,walkSpeed+dt*6,.55+remaining*2.6)
 let left=dt*walkSpeed
 while(path.length&&left>0){
 const next=path[0],d=Math.hypot(next.x-pos.x,next.z-pos.z)
 if(d<=left){pos.x=next.x;pos.z=next.z;left-=d;path.shift()}
 else{pos.x+=(next.x-pos.x)*left/d;pos.z+=(next.z-pos.z)*left/d;left=0}}
 // Look ahead along the route, then turn toward the work surface on approach.
 const ahead=path[Math.min(path.length-1,7)]
 const approach=clamp(1-remaining/1.8,0,1)
 const face=Math.atan2(pos.x-a,pos.z-c)
 const heading=ahead?Math.atan2(pos.x-ahead.x,pos.z-ahead.z):face
 const angle=v=>Math.atan2(Math.sin(v),Math.cos(v))
 const target=heading+angle(face-heading)*approach
 const blend=1-Math.exp(-dt*6)
 yaw+=angle(target-yaw)*blend
 pitch+=(-.12+(tilt+.12)*approach-pitch)*blend
 moving=true
 if(!path.length)finish=destination
 }else if(x||z){
 const speed=dt*2.35/Math.max(1,Math.hypot(x,z))
 const nx=pos.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,nz=pos.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*speed
 if(free(nx,pos.z))pos.x=nx
 if(free(pos.x,nz))pos.z=nz
 moving=true}}
 const travelled=Math.hypot(pos.x-oldX,pos.z-oldZ)
 // One phase drives both head motion and foot contact, including manual walks.
 const before=Math.floor(stride)
 stride+=travelled/.84
 const contact=Math.floor(stride)>before
 sway+=((travelled>0?1:0)-sway)*(1-Math.exp(-dt*12))
 const side=.018*Math.sin(stride*Math.PI)*sway
 camera.position.copy(pos)
 camera.position.x+=side*Math.cos(yaw)
 camera.position.z-=side*Math.sin(yaw)
 camera.position.y-=.024*Math.cos(stride*2*Math.PI)*sway
 camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld()
 if(moving||dirty||finish>=0){hud();dirty=false}
 if(finish>=0){enter(finish);dirty=true}
 audio.update(contact,pos.x,pos.z,yaw);mounted.update(ms);draw(scene)}
 document.addEventListener('keydown',e=>{
 if(e.key==='Alt' && running && active() && !opened() && !trial?.active){
   e.preventDefault()
   if(e.repeat)return
   cursor=!cursor
   edge=0
   root.classList.toggle('steering',!cursor)
   if(cursor){if(document.pointerLockElement===canvas)document.exitPointerLock()}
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
 if(k==='h'&&!e.repeat&&!opened()){root.classList.toggle('quiet');return}
 if(k==='j'&&!opened()&&!e.repeat){enter(-1);return}
 if(k==='escape'){clear();close();return}
 if(opened()||['INPUT','SELECT'].includes((e.target as HTMLElement).tagName))return
 if(k==='e'&&!e.repeat&&destination<0&&nearest>=0)target()
 if(movement){
 e.preventDefault();keys.add(k);destination=-1;path=[];dirty=true}},{signal})
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()),{signal})
 window.addEventListener('blur',clear,{signal})
 canvas.oncontextmenu=e=>{if(trial?.active)e.preventDefault()}
 canvas.onpointerdown=e=>{
 if(trial?.active){trial.swing(e.button===2?1:e.button===1?2:0);return}
 if(opened()){close();return}
 if(e.pointerType==='mouse')capture()
 canvas.focus();canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}}
 root.onpointermove=e=>{
 if(document.pointerLockElement===canvas)return
 if(e.pointerType==='mouse'){
   const steering=!cursor&&!e.altKey&&destination<0&&running&&active()&&!opened()&&!trial?.active
   root.classList.toggle('steering',steering)
   edge=steering?(e.clientX<=4?-1:e.clientX>=innerWidth-5?1:0):0
   if(steering)turn(e.movementX,e.movementY)
   return
 }
 if(drag?.id!==e.pointerId)return
 turn(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY}
 root.onpointerleave=()=>{edge=0;root.classList.remove('steering')}
 canvas.onlostpointercapture=()=>drag=null
 canvas.ondblclick=capture
 document.addEventListener('pointerlockchange',()=>{
   edge=0
   if(document.pointerLockElement===canvas && (cursor||opened()||!active()||!running))document.exitPointerLock()
 },{signal})
 document.addEventListener('mousemove',e=>{if(!cursor&&document.pointerLockElement===canvas&&destination<0&&!e.altKey)turn(e.movementX,e.movementY)},{signal})
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);path=[];destination=-1;stick.onpointermove(e)}
 stick.onpointermove=e=>{
 if(!stick.hasPointerCapture(e.pointerId))return
 const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dz=e.clientY-b.top-b.height/2
 const d=Math.max(28,Math.hypot(dx,dz))
 joyX=dx/d;joyZ=dz/d;(stick.firstElementChild as HTMLElement).style.transform='translate('+joyX*27+'px,'+joyZ*27+'px)'}
 stick.onlostpointercapture=()=>{joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 function pause(){
   trial?.leave()
   if(document.pointerLockElement===canvas)document.exitPointerLock()
   clear();dirty=true
 }
 // The object viewer hides this room temporarily. Only a real exit releases it.
 function set(on:boolean){
   if(signal.aborted)return
   pause();audio.volume();cancelAnimationFrame(raf);running=on
   if(on){
     if(!renderer)init()
     resize();previous=performance.now();raf=requestAnimationFrame(tick)
   }
 }
 function dispose(){
   if(signal.aborted)return
   set(false)
   lifetime.abort()
   observer.disconnect()
   labels.disconnect()
   mounted?.dispose()
   draw?.dispose?.()
   probe?.dispose()
   renderer?.dispose()
   root.onpointermove=root.onpointerleave=null
   root.replaceChildren()
 }
 return {go,pad,exhibit(items){mounted?.exhibit(items)},set,pause,dispose}
}
