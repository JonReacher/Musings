import {aimDrop} from './exposure.js'
import {groupOf} from './squad.js'
import {bearing,clamp,diff,dist,dist2,eye,eyes,base,up,lerp} from './world.js'
import {WEAPONS} from './kits.js'
import {weaponDamage} from './trajectory.js'

// Difficulty changes guard awareness and accuracy. Damage depends on the
// weapon carried by the soldier, even after a change of commander.
export const MAX_HP=60, BLEED_OUT=60, REVIVE_TIME=5, RELOAD=WEAPONS.carbine.reload
export const OPTICS=[3,6,9], TAG_TIME=25, KNIFE_TIME=.72, VAULT_TIME=.7
export {weaponDamage}
export const rifleDamage=range=>weaponDamage(WEAPONS.carbine,range)
export const downed=u=>u?.side<2&&u.hp<=0&&!u.dead
const rescueTime=u=>Math.min(BLEED_OUT-u.down,u.bleeding?u.blood/u.bleeding:Infinity)
export const secondsLeft=u=>Math.max(0,Math.ceil(rescueTime(u)-1e-8))
export {eye,base,up}
export const searchFor=(s,u)=>s.intel?.find(site=>site.search?.helper===u.id)
export const assisting=(s,u)=>s.release?.helper===u.id||!!searchFor(s,u)

export function takedownTarget(sim,p,yaw=p.yaw){
  if(p.bandage||p.transport!=null||!p.knife||p.hp<=0||p.zoom||p.vault||p.sprinting||p.melee>0||p.reload>0||p.cool>0)return null
  let target=null,best=2.1**2
  for(const g of sim.guards){
    const d=dist2(p,g)
    if(g.hp<=0||g.phase==='engage'||g.alert>=.75||d>best)continue
    const approach=bearing(p,g)
    if(Math.abs(diff(yaw,approach))>.78||Math.abs(diff(g.yaw,approach))>1.15)continue
    if(!sim.world.clear(p,g,.06)||!sim.world.visible(p,g,eye(p),1.15))continue
    target=g;best=d
  }
  return target
}

export function canTreat(world,medic,patient){
  return medic.hp>0&&!medic.vault&&!medic.zoom&&medic.melee<=0&&downed(patient)&&
    dist2(medic,patient)<2.65**2&&world.clear(medic,patient,.05)&&world.visible(medic,patient,eye(medic),.48)
}

// A vault has a fixed, pre-checked destination. It never disables ordinary
// collision for a frame of walking, even during guest input replay.
export function advanceVault(p,dt){
  const v=p.vault
  v.elapsed=Math.min(VAULT_TIME,v.elapsed+dt)
  const t=v.elapsed/VAULT_TIME
  const f=t*t*(3-2*t)
  p.x=lerp(v.start.x,v.end.x,f);p.z=lerp(v.start.z,v.end.z,f)
  if(v.start.y!=null){
    // Pull up before moving across a ledge, then settle onto its top.
    const peak=v.start.y+v.lift
    const y=t<.5?lerp(v.start.y,peak,1-(1-2*t)**2):lerp(peak,v.end.y,(2*t-1)**2)
    p.lift=y-p.ground(p.x,p.z)
  }else p.lift=v.lift*4*t*(1-t)
  p.aim=false;p.sprinting=false;p.moving=0
  if(t>=1-1e-8){p.x=v.end.x;p.z=v.end.z;p.vault=null;p.lift=v.end.y==null?0:v.end.y-p.ground(p.x,p.z)}
}
export function interruptVault(p){
  if(!p.vault)return
  const v=p.vault,ground=v.elapsed<VAULT_TIME*.5?v.start:v.end
  p.x=ground.x;p.z=ground.z;p.vault=null;p.lift=ground.y==null?0:ground.y-p.ground(p.x,p.z)
}

// AI can see and aim at the exposed part of a peek. Height above the
// terrain at the head can differ from height above the planted feet.
export {aimDrop}
export function seesTarget(world,a,u,drop=aimDrop(u)){
  const from=a.lean?eyes(a):a,target=u.lean?eyes(u):u
  const h=a.lean?from.y-world.height(from.x,from.z):eye(a)
  const top=u.lean?target.y-world.height(target.x,target.z):eye(u)
  return world.visible(from,target,h,top-drop)
}

// Don't put a burst through a crossing teammate or the scout. Aim at the
// torso, leaving room for a standing soldier's weapon and shoulders.
export function clearShot(sim,a,mark,aimHeight){
  const dx=mark.x-a.x,dz=mark.z-a.z,d=dx*dx+dz*dz
  if(d<.01)return false
  const y=up(a),hostile=a.side===2&&(!!sim.territory||!!a.force)
  for(const u of sim.units){
    if(u===a||(u.side===2)!==hostile||u.dead)continue
    const x=u.x+(u.leanX||0)*.5,z=u.z+(u.leanZ||0)*.5
    const t=((x-a.x)*dx+(z-a.z)*dz)/d
    if(t<=0||t>1)continue
    if((x-a.x-dx*t)**2+(z-a.z-dz*t)**2>(.48+.23*Math.abs(u.lean||0))**2)continue
    const top=up(u),h=y+(aimHeight-y)*t
    if(h<top+.23&&h>top-eye(u)-.1)return false
  }
  return true
}

export function chooseMedic(sim,patient,candidates){
  if(!downed(patient))return null
  let best=Infinity,medic=null
  for(const a of candidates){
    if(a.hp<=0||a.bandage||a.transport!=null||a.melee||a.vault||assisting(sim,a))continue
    if(patient.reviver===a.id)return a
    const distance=dist(a,patient)
    if(distance/4.5+REVIVE_TIME>rescueTime(patient)+.5)continue
    const cost=distance+(a.stress>0?10:0)+(a.hp<=25?4:0)
    if(cost<best&&sim.world.nav.reachable(a,patient)){medic=a;best=cost}
  }
  return medic
}

// A player already treating a casualty owns that job.
// Keep one rescuer per patient and continue the same five-second treatment
// across ticks. A leader can still be recovered under cover during a fight.
export function autoRescues(sim,side,clear){
  const squad=sim.squads[side],lead=sim.players[side]
  if(!downed(lead)&&(!clear||!squad.some(downed)))return
  const jobs=[]
  const patients=sim.rosters[side].filter(downed).sort((a,b)=>rescueTime(a)-rescueTime(b))
  for(const patient of patients){
    if(patient!==lead&&!clear||patient.treatedAt===sim.time||
      sim.friendlies.some(a=>a.hp>0&&a.rescue===patient.id))continue
    const available=squad.filter(a=>{
      if(a.hp<=0||jobs[a.slot]||a.rescue!=null)return false
      if(patient===lead)return true
      const o=sim.teams[side][groupOf(a)]
      if(o.preSync!=null||a.stress||a.shelter)return false
      return o.mode==='follow'?dist2(a,patient)<=25**2:
        o.mode==='hold'&&canTreat(sim.world,a,patient)
    })
    const medic=chooseMedic(sim,patient,available)
    if(medic)jobs[medic.slot]=patient
  }
  return jobs
}
