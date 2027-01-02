import {incomingFire} from './engagement.js'
import {eye,up} from './combat.js'
import {bearing,dist,lerp,point} from './world.js'
import {loads} from './ammunition.js'

// Distances are measured from the moving face, in metres, on the actual
// trajectory. Only a hostile pass counts. The ordinary supersonic crack
// has its own range and speed test and can still be heard with effects off.
const inner=2*.3048,outer=6*.3048
export const passWeight=r2=>r2<=inner*inner+1e-10?1:r2<=outer*outer+1e-10?.5:0
export const suppressionChoices=Object.freeze({full:'Full',half:'½ · Half',off:'Off'})
export const strengthName=v=>typeof v==='string'&&Object.hasOwn(suppressionChoices,v)?v:'full'
export const strength=v=>v==='off'?0:v==='half'?.5:1
const limit=(sim,u)=>strength(u.role==='leader'?sim.humanSuppression:sim.aiSuppression)

// A nearby explosion is independent of bullet suppression. Keep the
// previous flinch and cover response when an artillery or tank shell lands.
export function blastStress(u,source,duration){
  u.blastTime=Math.max(u.blastTime||0,duration)
  u.stress=Math.max(u.stress||0,u.blastTime)
  u.threat=source
}
const remainingStress=u=>Math.max(u.injuryTime||0,u.blastTime||0,u.pinTime||0)

export function clearPressure(u){
  u.suppression=u.pressureHold=u.pressureTime=u.pressureYaw=u.pressurePitch=0
  const pinned=u.pinTime
  u.pinTime=0
  if(pinned)u.stress=remainingStress(u)
}
export function setSuppression(sim,human,ai){
  const h=strengthName(human),a=strengthName(ai)
  if(h===sim.humanSuppression&&a===sim.aiSuppression)return
  for(const u of sim.combatants){
    const scale=strength(u.role==='leader'?h:a)
    if(!scale)clearPressure(u)
    else if(u.suppression||u.pinTime){
      const ratio=scale/(limit(sim,u)||1)
      u.suppression=Math.min(scale,(u.suppression||0)*ratio)
      if(u.pinTime){
        u.pinTime*=ratio
        u.stress=remainingStress(u)
      }
    }
  }
  sim.humanSuppression=h
  sim.aiSuppression=a
}
// Preserve the exposure of the body being taken over. A new commander
// uses human intensity immediately and never inherits an AI cover order.
export function transferPressure(sim,u,wasHuman){
  const before=strength(wasHuman?sim.humanSuppression:sim.aiSuppression)
  const amount=limit(sim,u)
  if(!wasHuman)u.stress=u.injuryTime=u.blastTime=u.pinTime=0
  if(!amount||!before){clearPressure(u);return}
  u.suppression=(u.suppression||0)*amount/before
  if(wasHuman&&u.suppression){
    u.pinTime=u.suppression*1.4
    u.stress=remainingStress(u)
  }
}

export function recoverPressure(sim,u,dt){
  if(u.pinTime>0)u.pinTime=Math.max(0,u.pinTime-dt)
  if(!u.suppression)return
  u.pressureTime+=dt
  const elapsed=Math.max(0,dt-u.pressureHold)
  u.pressureHold=Math.max(0,u.pressureHold-dt)
  u.suppression=Math.max(0,u.suppression-elapsed*limit(sim,u)/(sim.firefight?.recovery??1.45))
  if(!u.suppression)u.pressureTime=0
}

function addPressure(sim,u,shot,weight){
  const scale=limit(sim,u)
  if(!scale)return
  // Each round contributes once per soldier, even at a tick boundary.
  // A shell uses only its closest pellet, regardless of processing order.
  const group=shot.group||shot
  const record=group.near??={}
  const prior=record[u.id]||0
  if(prior>=weight)return
  record[u.id]=weight
  if(!u.suppression)u.pressureTime=0
  // Remember the firing direction, not the side on which the bullet
  // passed. Never follow a moving shooter through cover after the shot.
  u.pressureYaw=bearing(u,shot.start)
  u.pressurePitch=Math.atan2((shot.start.y??up(u))-up(u),dist(u,shot.start))
  u.pressureHold=.32
  // A match load reduces the disturbance inside each distance band.
  // A mounted gun has no infantry load and uses the ordinary intensity.
  const amount=scale*loads[shot.load??0].suppression
  u.suppression=Math.min(scale,(u.suppression||0)+amount*(weight-prior)/3)
  if(u.role==='leader')return
  // A short tactical pin also buys time for a rescue or an intel search.
  // Damage has a separate reaction and doesn't amplify near-miss error.
  u.pinTime=Math.max(u.pinTime||0,(weight===1?1.4:1.1)*amount)
  u.stress=Math.max(u.stress||0,u.pinTime)
  // A near pass indicates a direction, not the range to a concealed gun.
  u.threat=u.side===2?point(u,u.pressureYaw,24):shot.start
}

// Project a broad patch in camera space. Looking away restores clarity
// without changing weapon sway or the separate spatial crack and report.
export function pressureHaze(u,rotation){
  const yaw=u.pressureYaw+rotation.y,pitch=u.pressurePitch
  const front=Math.cos(yaw)*Math.cos(pitch)
  const facing=front*Math.cos(rotation.x)+Math.sin(pitch)*Math.sin(rotation.x)
  if(!(facing>0))return null
  return {x:Math.sin(yaw)*Math.cos(pitch),
    y:front*Math.sin(rotation.x)-Math.sin(pitch)*Math.cos(rotation.x),
    opacity:.28*facing*facing*u.suppression}
}

export function suppressPasses(sim,targets,shot,from,to,hit,endFraction=1){
  const dx=to.x-from.x,dz=to.z-from.z,dy=to.y-from.y
  for(const u of targets){
    if(u===hit||u===shot.shooter||u.hp<=0||shot.victims?.has(u))continue
    // Infantry rounds run a separate flyby check. Keep mounted bullet
    // cracks audible as well when the player disables the aim penalty.
    const mountedPass=shot.mounted&&u.role==='leader'
    if(!mountedPass&&!limit(sim,u)&&shot.shooter.id==null)continue
    const prev=u.previous||u
    const startX=prev.x+(prev.leanX||0),startZ=prev.z+(prev.leanZ||0)
    const endX=u.x+(u.leanX||0),endZ=u.z+(u.leanZ||0)
    const x=from.x-startX,z=from.z-startZ
    const vx=dx-(endX-startX)*endFraction,vz=dz-(endZ-startZ)*endFraction
    if(Math.min(x,x+vx)>outer||Math.max(x,x+vx)<-outer||
       Math.min(z,z+vz)>outer||Math.max(z,z+vz)<-outer)continue
    const height=up(u),startY=prev===u?height:
      sim.world.height(prev.x,prev.z)+eye(u)-(u.lift||0)+(prev.lift||0)
    const y=from.y-startY,vy=dy-(height-startY)*endFraction
    const d=vx*vx+vy*vy+vz*vz
    if(!d)continue
    const closest=-(x*vx+y*vy+z*vz)/d
    // Mounted gun tracers finish at the aim point in open air. Test that
    // endpoint once. Never extend a ray through cover or past a flight tick.
    if(closest<=0||closest>1&&!shot.openEnd)continue
    const t=Math.min(closest,1)
    const r2=(x+vx*t)**2+(y+vy*t)**2+(z+vz*t)**2
    const weight=passWeight(r2)
    if(!weight)continue
    const f=t*endFraction
    const face={x:lerp(startX,endX,f),z:lerp(startZ,endZ,f)}
    const near={x:from.x+dx*t,z:from.z+dz*t}
    if(sim.world.trace(face,near,lerp(startY,height,f),from.y+dy*t,0,false,true)<=1)continue
    incomingFire(sim,shot.shooter,u)
    addPressure(sim,u,shot,weight)
    if(mountedPass)sim.emit('pass',{id:u.id,side:u.side,x:near.x,y:from.y+dy*t,z:near.z,weight:limit(sim,u)?weight:0})
  }
}
