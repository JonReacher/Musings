import {View} from '../../src/view.js'
import {assetQuality} from '../../src/asset-quality.js'
import {defaultMap,height,clamp,lerp} from '../../src/world.js'
import {Mission} from '../../src/sim.js'
import {advanceVault,eye,VAULT_TIME,KNIFE_TIME} from '../../src/combat.js'
import {weaponFor,ROLES} from '../../src/kits.js'
import {ARMORY,configure,platformsFor} from '../../src/arsenal.js'
import {resetActor} from '../../src/infantry.js'
import {advanceMotion,solvePose} from '../../src/motion.js'
import {Vector3} from 'three'

const $=s=>document.getElementById(s)
const query=new URLSearchParams(location.search)
const testing=query.has('capture')
const backend=query.get('backend')||'auto'
const s=new Mission(defaultMap(),{coop:true}),p=s.players[0]
const v=new View($('world'),backend,false)
const settings={quality:'high',assetQuality:assetQuality(query.get('assets')),backend,adaptive:false,motion:false,mute:true,fov:67}
const ids=[...s.squads[0],s.players[1],...s.squads[1],s.guards[0],s.prisoner]
const actions=[
  ['ready','Ready'],['crouch','Crouch'],['aim','Aim'],['low','Low aim'],
  ['walk','Walk'],['creep','Low walk'],['run','Sprint'],['vault','Vault'],
  ['fire','Fire'],['reload','Reload'],['optic','Optics'],['knife','Knife'],
  ['medic','First aid'],['rescue','Rescue'],['hit','Impact'],['down','Downed']
]
let turn=46,tilt=10,zoom=1,focus=0,orbit=false,paused=false,speed=1,elapsed=0
let mode='low',actor,u,live=false,dirty=true,drag=null,showUI=!testing,last=0
const home={x:0,z:14.5},input={yaw:Math.PI,pitch:0,aim:false}
// The second crossing starts exactly where the first one ends. Both use the
// First Light fence and the same clearance and travel time as the mission.
const north=s.world.vaultPath({x:7.35,z:15.81},0)
const south=s.world.vaultPath(north.end,Math.PI)
const clean={x:-79,z:-79,lift:0,moving:0,crouch:false,pitch:0,yaw:0,hit:0,flash:0,aim:false,melee:0,zoom:0,vault:null,reload:0,sprinting:false,dead:false,hp:100,reviver:null}
for(const x of s.units)Object.assign(x,clean)
s.saved=false
p.zoom=1
v.load(s,0,settings)
const all=[...$('camera').children]
for(const f of ids){
 const name=f.side===3?'Rescued scout':f.side===2?'Patrol guard':(f.side?'Bravo':'Alpha')+'  /  '+f.name
 $('unit').add(new Option(name,f.id))
}
const basic=['ready','crouch','walk','run','down','hit']
const buttons=Object.fromEntries(actions.map(([key,label])=>{
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=()=>pose(key)
 $('actions').appendChild(b)
 return [key,b]
}))
function status(){
 $('status').textContent=(u.side===3?'Scout':u.name)+'  /  '+buttons[mode].textContent+'    ·    '+(v.renderer.software?'Software':'WebGL 2')
 for(const [key,b] of Object.entries(buttons)){
   b.setAttribute('aria-pressed',String(mode===key))
   b.disabled=(u.side===3&&!basic.includes(key))||(u.side===2&&['optic','medic','rescue'].includes(key))
 }
 $('pause').innerHTML=paused?'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M3 1 17 9 3 17Z"/></svg>Play':'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M3 2H7V16H3ZM11 2H15V16H11Z"/></svg>Pause'
 $('speed').textContent=speed+'×'
 $('speed').hidden=paused
 $('step').hidden=!paused
 $('orbit').setAttribute('aria-pressed',String(orbit))
 all.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===focus)))
 $('screen').hidden=!showUI
 $('show').hidden=showUI||testing
 dirty=true
}
function catalog(){
 const menu=$('weapon')
 menu.replaceChildren()
 menu.disabled=u.side===3
 if(menu.disabled){menu.add(new Option('Unarmed',''));return}
 for(const role of u.side===2?['guard']:[...Object.keys(ROLES),'sidearm']){
  const group=document.createElement('optgroup')
  group.label=ROLES[role]?.name||(role==='guard'?'Patrol':'Sidearm')
  for(const w of platformsFor(role))group.appendChild(new Option(w.name,w.id))
  menu.appendChild(group)
 }
 menu.value=weaponFor(u).id
}
function issue(id,parts){
 const w=parts?configure(id,parts):ARMORY[id]
 if(!w||u.side===3||(u.side===2)!==(w.role==='guard')||w.key===weaponFor(u).key)return
 // The viewer can replace a build indefinitely within the same scene.
 // Reset the software vertex arena only when an existing slot changes.
 const current=weaponFor(u,!!u.drawn!==!!w.pistol)
 if(v.renderer.software&&w.key!==current.key)v.renderer.renderLists.dispose()
 u.drawn=!!w.pistol
 if(u.drawn)u.sidearm=w
 else{
  if(u.side<2)u.kit=w.role
  u.primary=w
 }
 $('weapon').value=w.id
 resetActor(actor,u.id)
 elapsed=0
 status()
}
function roster(who){
 if(u){Object.assign(u,clean);actor.root.visible=false}
 u=s.units[who]
 actor=v.people[u.id]
 Object.assign(u,home)
 $('unit').value=u.id
 catalog()
 resetActor(actor,u.id)
 if((u.side===3&&!basic.includes(mode))||(u.side===2&&['optic','medic','rescue'].includes(mode)))mode='ready'
 elapsed=0
 status()
}
function pose(key){
 if(!buttons[key]||buttons[key].disabled)return
 if(key==='vault'||mode==='vault'){
  resetActor(actor,u.id)
  Object.assign(u,home)
 }
 mode=key
 elapsed=0
 if(paused){
  resetActor(actor,u.id)
  elapsed=({reload:weaponFor(u).reload*.47,vault:VAULT_TIME*.45,knife:KNIFE_TIME*.46,hit:.14})[key]||0
  actor.step=.22
 }
 status()
}
function apply(t){
 const a=mode,w=weaponFor(u)
 Object.assign(u,{crouch:['crouch','low','creep','medic','rescue'].includes(a),aim:['aim','low','fire'].includes(a),
   sprinting:a==='run',moving:a==='walk'?3.95:a==='creep'?2.25:a==='run'?6.4:0,zoom:a==='optic'&&t%4<2.9?3:0,
   reload:a==='reload'?Math.max(0,w.reload-t%(w.reload+.94)):0,melee:a==='knife'?Math.max(0,KNIFE_TIME-t%(KNIFE_TIME+.69)):0,
   hp:a==='down'?0:70,hit:a==='hit'?Math.max(0,.55-t%1.55):0,hurtAngle:u.yaw+.45,
   flash:a==='fire'&&t%1.85<.54?Math.max(0,.084-t%1.85%Math.max(.105,w.cool)):0})
 u.vault=null
 u.lift=0
 s.release=a==='rescue'?{helper:u.id,side:0,elapsed:t%2}:null
 p.reviver=a==='medic'?u.id:null
 p.revive=t%5
 s.saved=u.side===3&&a!=='crouch'
}
function crossing(t){
 const duration=VAULT_TIME+1.95,pass=Math.floor(t/duration),time=t%duration
 u.vault={...(pass%2?south:north)}
 advanceVault(u,time)
 const rotate=clamp((time-VAULT_TIME-.38)/1.08,0,1)
 u.yaw=(pass+rotate*rotate*(3-2*rotate))*Math.PI
}
const head=new Vector3()
let cy=0,closer=0,off=0,sight=1
function render(dt,opts){
 if(!live)return
 v.resize()
 const snap=actor.lastTime<0||opts?.cut
 const update=snap||!dt?1:1-Math.exp(-dt*12)
 if(opts){
  if(opts.unit!=null&&ids[opts.unit]!==u)roster(ids[opts.unit].id)
  if(opts.weapon)issue(opts.weapon,opts.parts)
  if(opts.cut){resetActor(actor,u.id);actor.step=0}
  if(opts.pose)mode=opts.pose
  turn=opts.turn??turn;tilt=opts.tilt??tilt
  focus=opts.focus??focus;zoom=opts.zoom??zoom
  actor.step=opts.phase??actor.step
  elapsed=opts.time??elapsed
  if(opts.x!=null)u.x=opts.x
  if(opts.z!=null)u.z=opts.z
 }else{
  if(orbit&&!paused)turn=(turn+dt*21)%360
  elapsed+=dt
 }
 const vault=mode==='vault'&&!opts?.state
 u.yaw=(opts?.heading??turn)*Math.PI/180
 apply(elapsed)
 if(vault)crossing(elapsed)
 if(opts?.state)Object.assign(u,opts.state)
 const yaw=u.yaw,pan=(vault?0:yaw)-turn*Math.PI/180
 input.yaw=Math.PI+pan
 const elevation=tilt*Math.PI/180
 // At the fence the character turns on planted boots and the camera orbits
 // the whole scene. In the open the ground stays still under a rotating rig.
 if(!vault){
  actor.yaw=actor.heading=actor.pivotTo=yaw
  actor.pivot=1
 }
 // Give the solver the travelled distance even when previewing in place.
 // A tracking shot already moves the unit through the world.
 if(!vault&&!opts?.track){
  const travel=opts?.phase==null?u.moving*dt:0
  const feet=actor.feet,s=Math.sin(yaw),c=Math.cos(yaw)
  actor.x=feet.x=u.x-s*travel
  actor.z=feet.z=u.z+c*travel
  feet.yaw=yaw
  // Carry the last planted point with the moving ground. Rotating the
  // viewer during a transition must not twist a boot or release it.
  if(feet.changing){
   const distance=feet.tz*actor.root.scale.x
   feet.ox=actor.x-s*distance
   feet.oz=actor.z+c*distance
   feet.startYaw=yaw
  }
 }
 const d=opts?.distance??(vault?3.04:Math.max(1.33,4.18*v.canvas.height/800))
 const low=mode==='down'?.43:mode==='medic'||mode==='rescue'?.66:u.crouch?.735:vault?1.31:.912
 let fx=0,fy=low,fz=0
 // During a crossing the helmet can travel further than the portrait lens
 // sees in a single frame. Solve its position before placing the camera.
 // Rendering at the same timestamp avoids advancing the animation twice.
 if(focus&&vault){
  v.clock+=dt
  advanceMotion(actor,u,dt,v.clock,snap,u.x,u.z)
  solvePose(actor,u,v.clock,0)
  dt=0
 }
 if(focus&&actor.lastTime>=0){
  const j=15,b=60,m=actor.palette,bind=actor.rig.bind
  for(let r=0;r<3;r++)head.setComponent(r,m[b+4*r]*bind[j]+m[b+4*r+1]*bind[j+1]+m[b+4*r+2]*bind[j+2]+m[b+4*r+3])
  head.multiplyScalar(actor.root.scale.x)
  fx=head.x*Math.cos(actor.yaw)-head.z*Math.sin(actor.yaw)
  fz=head.z*Math.cos(actor.yaw)+head.x*Math.sin(actor.yaw)
  fy=head.y+(focus===2?.026:-.232)+(vault?actor.lift:0)
 }
 const mobile=showUI&&innerWidth<=820
 const display=showUI?(mobile?.85:.944):1
 const aspect=Math.min(1,v.camera.aspect/(focus===2?.94:focus===1?.91:.885))
 const framing=vault?3.24:mode==='down'?2.83:u.crouch?1.93:2.33
 const target=opts?.span??((focus===0?framing:focus===1?1.15:.51)/zoom/display/aspect)
 if(opts?.center!=null)fy=opts.center
 if(opts?.offset!=null)fx=opts.offset
 if(focus===0&&opts?.offset==null){
   const lean=opts?.lead??(u.crouch?.218:.056)
   fx=Math.sin(yaw)*lean;fz=-Math.cos(yaw)*lean
 }
 const follow=focus&&vault?1:update
 cy=lerp(cy,fy,follow)
 off=lerp(off,fx,follow)
 closer=lerp(closer,fz,follow)
 sight=lerp(sight,target,update)
 const shift=showUI&&!mobile?Math.max(0,.5*285/innerHeight):0
 p.x=u.x+off+shift*sight*Math.cos(pan)+d*Math.sin(pan)
 p.z=u.z+closer+shift*sight*Math.sin(pan)-d*Math.cos(pan)
 const h=height(u.x,u.z)+cy+(mobile?-.085*sight:0)
 p.lift=h+d*Math.tan(elevation)-height(p.x,p.z)-(eye(p)-p.lift)
 input.pitch=-elevation
 v.camera.zoom=2*d*Math.tan(settings.fov*Math.PI/360)/(sight*Math.cos(elevation))
 v.camera.updateProjectionMatrix()
 v.remember()
 v.render(dt,input)
 dirty=false
}
function frame(now){
 const dt=last?Math.min((now-last)/1000,.075):0
 last=now
 if(!paused||dirty){
   const prime=focus&&actor.lastTime<0
   render(paused?0:dt*speed)
   if(prime)render(0)
 }
 requestAnimationFrame(frame)
}
function setFocus(i){focus=i;zoom=1;status()}
function capture(){
 let el=v.canvas
 el.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,a:turn,t:tilt};el.setPointerCapture(e.pointerId);orbit=false;status()}
 el.onpointermove=e=>{
  if(!drag)return
  turn=drag.a+(e.clientX-drag.x)*.45
  tilt=clamp(drag.t+(e.clientY-drag.y)*.16,-14,40)
  dirty=true
 }
 el.onpointerup=el.onlostpointercapture=()=>drag=null
 el.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0012),.78,focus?1.75:2.8);dirty=true},{passive:false})
}
$('weapon').onchange=()=>issue($('weapon').value)
$('unit').onchange=()=>roster(+$('unit').value)
$('pause').onclick=()=>{paused=!paused;status()}
$('step').onclick=()=>{if(paused)render(1/60)}
$('speed').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;status()}
$('orbit').onclick=()=>{orbit=!orbit;paused=false;status()}
$('hide').onclick=$('show').onclick=()=>{showUI=!showUI;status()}
all.forEach((b,i)=>b.onclick=()=>setFocus(i))
onresize=()=>dirty=true
onkeydown=e=>{
 if(e.target.tagName==='SELECT'||(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')))return
 if(e.key==='h'||e.key==='H')$('hide').click()
 if(e.key==='.'&&paused)$('step').click()
 if(e.code==='Space'){e.preventDefault();$('pause').click()}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){turn+=e.code==='ArrowRight'?15:-15;dirty=true}
}
roster(ids[0].id)
capture()
function warm(){
 const {env:e}=v
 if(!e.uniforms.fieldAtlas.value.userData.ready||!e.surface.userData.ready||!e.relief.userData.ready||
   !e.cover.pines.material.uniforms.map.value.image?.width||!e.terrain.material.uniforms.ground.value.image?.width||
   !e.sky.material.uniforms.skyMap.value.image?.width)return requestAnimationFrame(warm)
 live=true
 render(0)
 $('loading').hidden=true
 if(testing)window.inspection={v,s,render,ready:true,unit:()=>u,actor:()=>actor}
 else requestAnimationFrame(frame)
}
warm()
