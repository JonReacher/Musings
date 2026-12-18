import {stationIcon} from './guild'
import {optics,quality,workshopProbe} from './optics'
import {strawKnight,knightMark} from './trial'
import {furnishings,showcase} from './exhibits'
import {ambience} from './ambience'
import * as T from 'three'
import {interior} from './interior'
import {stations as original} from './stations'
import {hang} from './broadside'
const stations=[...original,'Guild poster','Market rates','Coffee & food','Display','Straw knight']

const marks=[
 [-3.23,1.45,-3.52,-3.22,-2.13],
 [0,1.85,-3.1,0,-1.62],
 [3.28,1.55,-3.62,3.28,-2.18],
 [-1.74,1.32,.46,-1.72,1.85],
 [4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],knightMark
]
const blocks=[[-4.33,-3.07,6,7],
 [3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],
 [-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],
 [-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],
 [-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],
 [-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]]
export function free(x,z){
 const indoors=Math.abs(x)<4.56&&z> -3.78&&z<3.95
 const opening=Math.abs(x)<1.2&&z>=3.9&&z<4.85
 const yard=Math.abs(x)<7.26&&z>4.63&&z<11.22
 return (indoors||opening||yard)&&!blocks.some(([a,b,c,d])=>x>a-.22&&x<b+.22&&z>c-.22&&z<d+.22)
}
// Flood fill on the workshop floor for accessible tap-to-walk navigation.
export function route(x,z,tx,tz){
 const step=.16,q=[{x,z,prev:null}],seen=new Set()
 for(let i=0;i<q.length;i++){
 const u=q[i]
 if(Math.hypot(u.x-tx,u.z-tz)<.15){
 const result=[{x:tx,z:tz}]
 for(let p=u;p.prev;p=p.prev)result.push(p)
 return result.reverse()}
 for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
 const a=u.x+step*dx,b=u.z+step*dz,id=Math.round(a/step)*100+Math.round(b/step)
 if(!seen.has(id)&&free(a,b)){seen.add(id);q.push({x:a,z:b,prev:u})}}
 }
 return []
}
export function firstPerson(root,arrive,active,opened,close,enabled,sword,style,player,save){
 root.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips"><kbd>WASD</kbd> Walk <kbd>Mouse</kbd> Look <kbd>Alt</kbd> Cursor <kbd>E</kbd> Interact <kbd>J</kbd> Journal <kbd>H</kbd> Labels</div>'
 const $=id=>document.getElementById(id)
 const canvas=$('walkCanvas') as HTMLCanvasElement,use=$('use') as HTMLButtonElement,stick=$('stick')
 const pins=stations.map((name,i)=>{
 const el=document.createElement('button');el.className='pin';el.id='walk'+i;el.innerHTML=stationIcon(i)+name
 el.onclick=()=>go(i);$('places').append(el);return el})
 let scene,camera,renderer,animate,steam,display,trial
 const gl=document.querySelector<HTMLCanvasElement>('#scene').getContext('webgl2')
 const ext=gl?.getExtension('WEBGL_debug_renderer_info')
 const mode=quality()
 let enhanced=false, draw
 const emulated=ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 const software=mode==='low'||(mode==='auto'&&emulated)
 const pos=new T.Vector3(-1.48,1.59,10.43),point=new T.Vector3()
 let lastRender=0,yaw=-.202,pitch=-.058,previous=0,raf=0,stride=.5,sway=0,walkSpeed=0,nearest=-1
 let path=[],destination=-1,joyX=0,joyZ=0,drag=null,running=false,dirty=true
 const keys=new Set<string>(),clamp=(a,b,c)=>Math.min(c,Math.max(b,a))
 const audio=ambience(enabled)
 function unlock(){if(running&&active())audio.start()}
 document.addEventListener('pointerdown',unlock)
 document.addEventListener('keydown',unlock)
 $('sound').addEventListener('click',()=>{unlock();audio.volume()})
 function resize(){
 if(!renderer||!canvas.clientWidth)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 camera.aspect=w/h;camera.fov=clamp(89-17*w/h,56,82);camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((software?(emulated?240000:610000):enhanced?3300000:1650000)/(w*h))))
 renderer.setSize(w,h,false);dirty=true}
 function init(){
 scene=new T.Scene();scene.background=new T.Color(0x241911);scene.fog=new T.FogExp2(0x30211c,.037)
 camera=new T.PerspectiveCamera(64,1,.038,78)
 renderer=new T.WebGLRenderer({canvas,antialias:!software,powerPreference:'high-performance'})
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 enhanced=!!(hdr&&!software&&(mode==='high'||mode==='auto'&&!matchMedia('(pointer: coarse)').matches))
 if(hdr&&!software){
 scene.environment=workshopProbe(renderer)
 scene.environmentIntensity=.22
 }
 draw=enhanced?optics(renderer,camera):s=>renderer.render(s,camera)
 animate=interior(scene,software);hang(scene);steam=furnishings(scene);display=showcase(scene,sword,style);trial=strawKnight(scene,camera,root,sword,style,player,audio.trial,save)
 new ResizeObserver(resize).observe(canvas)
 resize()}
 function clear(){edge=0;root.classList.remove('steering');walkSpeed=0;keys.clear();path=[];destination=-1;drag=null;joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 let cursor=false, edge=0
 function capture(){
   if (!cursor && !opened() && !trial.active && destination<0 && !document.pointerLockElement)
     canvas.requestPointerLock?.()?.catch?.(()=>{})
 }
 let selectedPiece
 function go(i,itemId=undefined){
 if(!running)return
 close();clear();destination=i;selectedPiece=itemId
 const [,, ,x,z]=marks[i]
 path=route(pos.x,pos.z,x,z)
 if(!path.length){destination=-1;dirty=true}}
 function enter(i){
 clear()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 if(i===9){
 if(!player())return
 pos.set(knightMark[3],1.59,knightMark[4]);yaw=0;pitch=-.18;dirty=true
 trial.enter(selectedPiece);selectedPiece=undefined;return}
 arrive(i>=5?i+4:i)}
 function turn(dx,dy){
 if(!running||!active()||opened()||trial.active)return
 path=[];destination=-1;yaw-=dx*.0036;pitch=clamp(pitch-dy*.0036,-1.24,1.27);dirty=true}
 function target(){
 if(nearest!==-1)enter(nearest)
 else if(use.dataset.station)go(+use.dataset.station)
 }
 use.onclick=target
 function hud(){
 nearest=-1;let best=Infinity
 const w=canvas.clientWidth,h=canvas.clientHeight
 const visible=[]
 for(let i=0;i<marks.length;i++){
 const [x,y,z]=marks[i],d=Math.hypot(x-pos.x,z-pos.z)
 point.set(x,y,z).project(camera)
 const near=d<2.18
 const score=Math.abs(point.x)+d*.13
 if(i===9&&!player()){pins[i].hidden=true;continue}
 if(near&&point.z<1&&Math.abs(point.x)<1.18&&score<best){nearest=i;best=score}
 const b=pins[i]
 b.hidden=(pos.z>5&&i!==0&&i!==1&&i!==9)||(i===9&&(pos.z<4.6||!player()))||point.z>1||point.z<0||Math.abs(point.x)>.94||point.y>.84||point.y<-.88||destination>=0
 if(!b.hidden)visible.push({b,x:(point.x+1)*w/2,y:(1-point.y)*h/2})}
 if(nearest>=0)pins[nearest].hidden=true
 // Pictograms and long names change the plaque widths. Measure before placing them.
 const placed=[]
 const compact=w<=860||matchMedia('(pointer:coarse)').matches
 const top=compact&&innerHeight>540?171:92,bottom=Math.max(top,h-(compact||innerHeight<=540?90:172))
 const labels=visible.filter(({b})=>!b.hidden).map(label=>({...label,half:label.b.offsetWidth/2+5}))
 for(const {b,x,y,half} of labels){
   const left=clamp(x,half,w-half),start=clamp(y,top,bottom)
   const offsets=[0,49,-49,98,-98,147,-147,196,-196]
   const row=offsets.map(d=>start+d).find(row=>row>=top&&row<=bottom&&
     placed.every(other=>Math.abs(other.left-left)>=other.half+half||Math.abs(other.row-row)>=48))
   if(row===undefined){b.hidden=true;continue}
   placed.push({left,row,half})
   b.style.left=left+'px'
   b.style.top=row+'px'
 }
 use.hidden=destination<0&&nearest<0
 if(!use.hidden)use.textContent=destination>=0?'Walking to '+stations[destination]+'…':'E  ·  '+stations[nearest]
 use.disabled=destination>=0
 }
 function tick(ms){
 if(!running)return
 raf=requestAnimationFrame(tick)
 if(!active()){clear();audio.volume();dirty=true;previous=ms;return}
 const dt=Math.max(0,Math.min(path.length?.42:.12,(ms-previous)/1000));previous=ms
 const held=k=>Number(keys.has(k))
 let x=held('d')-held('a')+joyX,z=held('s')-held('w')+joyZ
 const oldX=pos.x,oldZ=pos.z
 let moving=false,finish=-1
 if(software&&!edge&&!trial.active&&!dirty&&!path.length&&!keys.size&&!joyX&&!joyZ&&ms-lastRender<(opened()?1500:160))return
 lastRender=ms
 if(trial.active){
 // Keep the dummy framed while circling and changing distance.
 x+=held('arrowright')-held('arrowleft')
 z+=held('arrowdown')-held('arrowup')
 const step=dt*(keys.has('shift')?2.15:1.35)/Math.max(1,Math.hypot(x,z))
 const radius=clamp(Math.hypot(pos.x-knightMark[0],pos.z-knightMark[2])+z*step,1.41,3.25)
 yaw=clamp(yaw+x*step/radius,-.78,.78)
 pos.x=knightMark[0]+radius*Math.sin(yaw)
 pos.z=knightMark[2]+radius*Math.cos(yaw)
 pitch=-Math.atan2(.29,radius)
 moving=!!(x||z)
 }else if(!opened()){
 const dx=held('arrowright')-held('arrowleft'),dy=held('arrowdown')-held('arrowup')
 if(dx||dy||edge)turn((dx+edge)*dt*500,dy*dt*400)
 if(path.length){
 // Ease into the walk and slow for the last half metre.
 const [a,,c,tx,tz]=marks[destination]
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
 const tilt=[5,6].includes(destination)?.1:destination===7?-.4:destination===8?-.04:-.26
 const blend=1-Math.exp(-dt*6)
 yaw+=angle(target-yaw)*blend
 pitch+=(-.12+(tilt+.12)*approach-pitch)*blend
 moving=true
 if(!path.length)finish=destination
 }else if(x||z){
 const speed=dt*(keys.has('shift')?3.8:2.35)/Math.max(1,Math.hypot(x,z))
 const nx=pos.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,nz=pos.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*speed
 if(free(nx,pos.z))pos.x=nx
 if(free(pos.x,nz))pos.z=nz
 moving=true}}
 const travelled=Math.hypot(pos.x-oldX,pos.z-oldZ)
 // One phase drives both head motion and foot contact, including manual walks.
 const before=Math.floor(stride)
 stride+=travelled/(keys.has('shift')&&destination<0?1.04:.84)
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
 audio.update(Math.hypot(pos.x,pos.z+3.2),contact,pos.x,pos.z,yaw);animate(ms*.001);steam(ms*.001);trial.update(ms);draw(scene)}
 document.addEventListener('keydown',e=>{
 if(e.key==='Alt' && running && active() && !opened() && !trial.active){
   e.preventDefault()
   if(e.repeat)return
   cursor=!cursor
   edge=0
   root.classList.toggle('steering',!cursor)
   if(cursor){if(document.pointerLockElement===canvas)document.exitPointerLock()}
   else capture()
   return
 }
 if(document.getElementById('working')||!running||!active()||e.altKey||e.ctrlKey||e.metaKey)return
 const k=e.key.toLowerCase()
 if(trial.active){
 if(k==='escape'){clear();trial.leave();dirty=true}
 if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){
 e.preventDefault();keys.add(k)}
 const action=[' ','r','f'].indexOf(k)
 if(action>=0){e.preventDefault();if(!e.repeat)trial.swing(action)}
 return}
 if(k==='h'&&!e.repeat&&!opened()){root.classList.toggle('quiet');return}
 if(k==='j'&&!opened()&&!e.repeat){enter(-1);return}
 if(k==='escape'){clear();close();return}
 if(opened()||['INPUT','SELECT'].includes((e.target as HTMLElement).tagName))return
 if(k==='e'&&!e.repeat&&destination<0&&nearest>=0)target()
 if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){
 e.preventDefault();keys.add(k);destination=-1;path=[];dirty=true}})
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 window.addEventListener('blur',clear)
 canvas.oncontextmenu=e=>{if(trial.active)e.preventDefault()}
 canvas.onpointerdown=e=>{
 if(trial.active){trial.swing(e.button===2?1:e.button===1?2:0);return}
 if(opened()){close();return}
 if(e.pointerType==='mouse')capture()
 canvas.focus();canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}}
 root.onpointermove=e=>{
 if(document.pointerLockElement===canvas)return
 if(e.pointerType==='mouse'){
   const steering=!cursor&&!e.altKey&&destination<0&&running&&active()&&!opened()&&!trial.active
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
 })
 document.addEventListener('mousemove',e=>{if(!cursor&&document.pointerLockElement===canvas&&destination<0&&!e.altKey)turn(e.movementX,e.movementY)})
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);path=[];destination=-1;stick.onpointermove(e)}
 stick.onpointermove=e=>{
 if(!stick.hasPointerCapture(e.pointerId))return
 const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dz=e.clientY-b.top-b.height/2
 const d=Math.max(28,Math.hypot(dx,dz))
 joyX=dx/d;joyZ=dz/d;(stick.firstElementChild as HTMLElement).style.transform='translate('+joyX*27+'px,'+joyZ*27+'px)'}
 stick.onlostpointercapture=()=>{joyX=joyZ=0;(stick.firstElementChild as HTMLElement).style.transform=''}
 return {go,exhibit(items){display?.(items)},set(on){trial?.leave()
 clear();audio.volume();cancelAnimationFrame(raf);running=on
 if(on){if(!renderer)init();resize();dirty=true;previous=performance.now();raf=requestAnimationFrame(tick)}
 else if(document.pointerLockElement===canvas)document.exitPointerLock()
 },pause(){trial?.leave();if(document.pointerLockElement===canvas)document.exitPointerLock();clear();dirty=true}}
}
