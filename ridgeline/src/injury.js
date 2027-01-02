// Roster soldiers keep their wounds, equipment and penalties through handoffs.
// HP measures impact trauma. Blood is a percentage, bleeding is points/second.
import {critical} from './firefight.js'
import {cancelReload} from './firing.js'
import {resetSight} from './handling.js'
import {resetStance} from './stance.js'
import {dist2} from './world.js'

export function issueMedical(u,rules){
  Object.assign(u,{medical:rules,blood:100,bleeding:0,bandage:0,woundTime:0,aidAfter:0,drop:null})
}
function dropPrimary(sim,u){
  if(u.drop)return
  if(!u.drawn)sim.drawOther(u)
  u.drop={x:u.x,z:u.z,y:sim.world.height(u.x,u.z)+(u.vault?0:u.lift||0),ammo:u.stowed,reserve:u.spare}
  u.stowed=u.spare=0
  sim.message(u.name+' critical  /  Primary dropped',u.side)
}
export function canRecover(sim,u){
  const d=u.drop
  return d&&!u.bleeding&&!critical(u)&&dist2(d,u)<1.8**2&&
    Math.abs(sim.world.height(u.x,u.z)+u.lift-d.y)<1&&sim.world.clear(u,d,.04)
}
export function recoverPrimary(sim,u){
  if(!canRecover(sim,u))return
  u.stowed=u.drop.ammo;u.spare=u.drop.reserve;u.drop=null
  sim.message(u.name+' recovered '+u.primary.name,u.side)
}

// Keep ballistic zone/energy differences while reserving instant casualties
// for catastrophic hits. Repeated wounds add rates, never restart a timer.
export function wound(sim,u,amount,head,hostile){
  const rules=u.medical
  if(hostile&&head&&sim.random()*100<rules.fatalHead){u.blood=0;return u.hp}
  const factor=head||amount>=rules.severeHit?1.6:amount>=rules.seriousHit?1:.5
  // A penetrated round still hurts less than a direct impact.
  const trauma=!hostile||amount<=25?amount:Math.min(35,25+Math.round((amount-25)*.16))
  const fresh=!u.bleeding
  u.blood=Math.max(0,u.blood-10*factor)
  u.bleeding+=90*factor/rules.bleedSeconds
  if(!u.blood)return u.hp
  if(trauma>=u.hp)return trauma
  if(critical(u))dropPrimary(sim,u)
  else if(fresh)sim.message(u.name+' wounded  /  Bleeding',u.side)
  return trauma
}

export function advanceBlood(sim,u,dt){
  u.blood=Math.max(0,u.blood-dt*u.bleeding)
  if(u.blood<1e-7){
    u.blood=0
    if(u.hp)sim.damage(u,u,u.hp,false,'blood')
    else sim.loseCasualty(u)
  }else if(u.hp&&critical(u))dropPrimary(sim,u)
}

export function stabilize(sim,u){
  if(critical(u))dropPrimary(sim,u)
  u.bleeding=u.bandage=0
  // Give the commander time to assess the result before automatic aid.
  if(u.role==='leader')u.aidAfter=sim.time+4
  sim.message(u.name+' stabilized  /  '+Math.ceil(u.blood)+'% blood',u.side)
}
export function dressWound(sim,u,dt){
  if(!u.bandage){
    cancelReload(u);resetSight(u);resetStance(u)
    u.burst=0;u.aimTarget=null
  }
  u.aim=u.sprinting=false
  u.bandage+=dt
  if(u.bandage+1e-8>=u.medical.bandageSeconds)stabilize(sim,u)
}
