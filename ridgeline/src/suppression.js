import {eye,up} from './combat.js'
import {lerp} from './world.js'

// Distances are measured from the moving face, in metres, on the actual
// trajectory. Only a hostile pass counts. The ordinary supersonic crack
// has its own range and speed test and can still be heard with effects off.
const inner=2*.3048,outer=6*.3048
export const suppressionChoices=Object.freeze({full:'Full',half:'½ · Half',off:'Off'})
export const strengthName=v=>typeof v==='string'&&Object.hasOwn(suppressionChoices,v)?v:'full'
export const strength=v=>v==='off'?0:v==='half'?.5:1
const limit=(sim,u)=>strength(u.role==='leader'?sim.humanSuppression:sim.aiSuppression)

export function clearPressure(u){
  u.suppression=u.pressureHold=u.pressureTime=0
  if(u.pinTime)u.stress=u.injuryTime||0
  u.pinTime=0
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
        u.stress=Math.max(u.injuryTime||0,u.pinTime)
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
  if(!wasHuman)u.stress=u.injuryTime=u.pinTime=0
  if(!amount||!before){clearPressure(u);return}
  u.suppression=(u.suppression||0)*amount/before
  if(wasHuman&&u.suppression){
    u.pinTime=u.suppression*1.4
    u.stress=Math.max(u.injuryTime||0,u.pinTime)
  }
}

export function recoverPressure(sim,u,dt){
  if(u.pinTime>0)u.pinTime=Math.max(0,u.pinTime-dt)
  if(!u.suppression)return
  u.pressureTime+=dt
  const elapsed=Math.max(0,dt-u.pressureHold)
  u.pressureHold=Math.max(0,u.pressureHold-dt)
  u.suppression=Math.max(0,u.suppression-elapsed*limit(sim,u)/1.45)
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
  u.pressureHold=.32
  u.suppression=Math.min(scale,(u.suppression||0)+scale*(weight-prior)/3)
  if(u.role==='leader')return
  // A short tactical pin also buys time for a rescue or an intel search.
  // Damage has a separate reaction and doesn't amplify near-miss error.
  u.pinTime=Math.max(u.pinTime||0,(weight===1?1.4:1.1)*scale)
  u.stress=Math.max(u.stress||0,u.pinTime)
  u.threat=shot.start
}

export function suppressPasses(sim,targets,shot,from,to,hit,endFraction=1){
  const dx=to.x-from.x,dz=to.z-from.z,dy=to.y-from.y
  for(const u of targets){
    if(u===hit||u===shot.shooter||u.hp<=0||!limit(sim,u))continue
    const prev=u.previous||u
    const x=from.x-prev.x,z=from.z-prev.z
    const vx=dx-(u.x-prev.x)*endFraction,vz=dz-(u.z-prev.z)*endFraction
    if(Math.min(x,x+vx)>outer||Math.max(x,x+vx)<-outer||
       Math.min(z,z+vz)>outer||Math.max(z,z+vz)<-outer)continue
    const height=up(u),startY=prev===u?height:
      sim.world.height(prev.x,prev.z)+eye(u)-(u.lift||0)+(prev.lift||0)
    const y=from.y-startY,vy=dy-(height-startY)*endFraction
    const d=vx*vx+vy*vy+vz*vz
    if(!d)continue
    const t=-(x*vx+y*vy+z*vz)/d
    // Don't extend a ray through a wall, or count a bullet still approaching.
    if(t<=0||t>1)continue
    const r2=(x+vx*t)**2+(y+vy*t)**2+(z+vz*t)**2
    if(r2>outer*outer+1e-10)continue
    const f=t*endFraction
    const face={x:lerp(prev.x,u.x,f),z:lerp(prev.z,u.z,f)}
    const near={x:from.x+dx*t,z:from.z+dz*t}
    if(sim.world.trace(face,near,lerp(startY,height,f),from.y+dy*t,0,false,true)<=1)continue
    addPressure(sim,u,shot,r2<=inner*inner+1e-10?1:.5)
  }
}
