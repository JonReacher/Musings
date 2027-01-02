import {bearing,dist2,point,rng} from './world.js'

// Slots are reused, so remember the ground independently of the dead actor.
// A casualty can delay a deployment but never blocks a physical path.
export function recordLoss(sim,u){
  const losses=sim.losses??=[]
  while(losses.length&&(losses[0].time<=sim.time-35||losses.length>=48))losses.shift()
  losses.push({x:u.x,z:u.z,time:sim.time})
}
export function recentLoss(sim,p,seconds=35){
  // After nine seconds soldiers may cross a previously guarded entrance,
  // but avoid settling there for the full 35 seconds.
  const losses=sim.losses
  if(!losses)return false
  for(let i=losses.length-1;i>=0&&losses[i].time>sim.time-seconds;i--)
    if(dist2(losses[i],p)<6**2)return true
  return false
}

export const unsafeEntry=(sim,p)=>recentLoss(sim,p,9)

// A brief angular and range estimate, never a reference to the shooter.
// Use a separate, rewindable stream so reports cannot perturb weapon rolls.
export function heardShot(sim,listener,source){
  const random=sim.hearing??=rng((sim.operation?.seed??sim.map.seed)^0x5a8b7,true)
  const d=Math.sqrt(dist2(listener,source))
  return point(listener,bearing(listener,source)+(random()-.5)*.38,d*(.76+random()*.44))
}

// Compare noisy fixes, never shooter identities. Nearby reports can describe
// the same patch of ground. Another bearing or a long gap starts a new track.
// The localization error shrinks with each corroborating report.
// Even a long burst leaves an error floor. Only the sensor sees the origin.
export function locateShot(sim,listener,source,previous){
  const sample=heardShot(sim,listener,source),random=sim.hearing
  const d=Math.sqrt(dist2(listener,sample))
  const same=previous&&sim.time-previous.time<sim.firefight.silenceSeconds&&
    dist2(previous.point,sample)<(3+d*.46)**2
  const count=same?previous.count+1:1
  const angle=random()*Math.PI*2
  const radius=Math.max(1.15,(1.8+Math.sqrt(dist2(listener,source))*.21)/Math.sqrt(count))
  return {point:point(source,angle,radius),time:sim.time,count}
}
