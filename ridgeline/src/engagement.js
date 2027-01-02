import {bearing,diff,dist2,eye} from './world.js'

// World coordinates are metres. The initial 100 ft limit remains independent
// of patrol difficulty and the two autonomous armies' engagement distances.
export const MIN_SQUAD_RANGE=5,MAX_SQUAD_RANGE=150,DEFAULT_SQUAD_RANGE=100*.3048
export const normalizeSquadRange=value=>Number.isFinite(value)?
  Math.max(MIN_SQUAD_RANGE,Math.min(MAX_SQUAD_RANGE,value)):DEFAULT_SQUAD_RANGE
export const ENEMY_RANGE=250*.3048

// Nominal fog visibility leaves only 5% contrast. At 60% of that distance
// a silhouette still has about 20%. Match the camera's override precedence,
// including an explicit zero (clear), without changing physical ray tests.
export function sightLimit(sim){
  const visibility=sim.fogOverride??sim.operation?.visibility??(sim.map?.version>=3?sim.map.environment?.visibility:0)
  return visibility>0?visibility*.6:Infinity
}
export const proficiency=(sim,hostile)=>hostile?sim.firefight[sim.difficulty+'Max']/100:.6

// Only the host integrates sight time. A radio contact or a last-known
// point is never a sighting. Map preserves unit identity across Story retries.
// Autonomous allies use the same timing in two-army battles. Player orders
// and sync shots retain their short, deliberate first-shot preparation.
export function trackAim(sim,u,v,dt,signal){
  const tracks=u.tracks??=new Map()
  let a=tracks.get(v)
  const now=sim.time,stance=v.prone?2:v.crouch?1:0
  const opening=sim.firefight[sim.difficulty+'Seconds'],ramp=sim.firefight.ramp
  if(!a||a.life!==v.life||now-a.last>1.5){
    a={life:v.life,last:now,seconds:0,stance,upright:Infinity,raised:Infinity,x:u.x,z:u.z}
    tracks.set(v,a)
  }
  const elapsed=now-a.last
  if(elapsed<=0)return a
  const seen=Math.min(dt,elapsed),gap=elapsed-seen
  // Decay missed time lazily, even when another target took priority or
  // the shooter spent several ticks moving to cover without calling engage.
  if(gap>1e-6)a.seconds*=Math.exp(-gap*2)
  // A crouch cannot spend the stronger prone escape. Each drop has
  // to be rearmed by continuous time above that stance, not by toggling.
  if(stance===2&&a.stance<2&&a.raised>=5)a.seconds*=.22
  else if(stance===1&&!a.stance&&a.upright>=5)a.seconds*=.78
  a.raised=stance===2?0:a.raised+seen
  a.upright=stance?0:a.upright+seen
  const speed=Math.hypot(u.x-a.x,u.z-a.z)/elapsed
  const motion=Math.min(1,(v.moving||0)/5+speed/4)
  const spread=u.primary?.aiSpread??.018
  const reach=Math.max(1,Math.sqrt(dist2(u,v))*spread)
  const quality=signal*(1-.58*motion)*(1-.8*(u.suppression||0))*(v.prone?.62:1)/reach
  // A clear, stationary sighting reaches the ceiling in opening + ramp.
  // Sustained poor tracking also erodes a previously good solution.
  const initial=Math.min(seen,Math.max(0,opening-a.seconds))
  a.seconds=Math.min(opening+ramp,a.seconds+initial+(seen-initial)*quality)
  a.seconds-=Math.max(0,a.seconds-opening-ramp*quality)*Math.min(1,seen*1.25)
  a.last=now;a.stance=stance;a.x=u.x;a.z=u.z
  return a
}

// Adjust the existing accurate band, never the impact or damage roll.
// Count only recent aimed shooters at discharge, without a population scan.
export function aimChance(sim,u,v,confidence){
  const max=proficiency(sim,hostile(u))
  if(u.side<2)return max*confidence
  const a=u.tracks?.get(v),rules=sim.firefight
  const opening=rules[sim.difficulty+'Seconds']
  const current=a&&a.life===v.life&&a.last===sim.time
  if(current){
    // Full exposure is sampled only at discharge. Losing the torso behind
    // cover should spoil a solution even if eye contact never broke.
    a.seconds=Math.min(a.seconds,opening+rules.ramp*confidence)
  }
  const t=current?Math.max(0,(a.seconds-opening)/rules.ramp):0
  const settled=t*t*(3-2*t)
  const shooters=v.focusedBy??=new Map()
  for(const [other,last] of shooters)if(sim.time-last>2||other.hp<=0)shooters.delete(other)
  shooters.set(u,sim.time)
  const share=Math.min(1,2/shooters.size)
  const initial=rules.opening/100
  return confidence*share*(initial+(max-initial)*settled)*(v.prone?.62:1)
}

// Host-only. The squad can defend its leader or a partner. Patrols and
// independent infantry can answer only the soldier who fired at them.
const recipient=(sim,u)=>u.side<2?sim.squads[u.side]:u
const hostile=u=>u.side===2||u.f===1
export function incomingFire(sim,attacker,victim){
  if(!attacker||!victim||attacker.id==null&&attacker.index==null||victim.id==null&&victim.index==null||
    hostile(attacker)===hostile(victim))return
  const key=recipient(sim,victim)
  if(!key)return
  const incoming=sim.incoming??=new Map()
  let threats=incoming.get(key)
  if(!threats)incoming.set(key,threats=new Map())
  threats.set(attacker,sim.time+7)
}
export const answering=(sim,u,v)=>sim.incoming?.get(recipient(sim,u))?.get(v)>sim.time
export function inRange(sim,u,v,d=dist2(u,v)){
  if(d>sightLimit(sim)**2)return false
  // Hostile infantry and mounted guns use the same limit against troops.
  // Armour duels retain their own reach.
  if(hostile(u))return v.f!=null||d<=ENEMY_RANGE**2
  if(u.battle&&sim.battlefield?.longApproach&&u.kit==='recon')return d<=ENEMY_RANGE**2||answering(sim,u,v)
  return d<=(u.side<2?sim.squadRange:DEFAULT_SQUAD_RANGE)**2||answering(sim,u,v)
}

export function spots(sim,a,g,range=sim.squadRange){
  return a.hp>0&&a.transport==null&&g.hp>0&&dist2(a,g)<=Math.min(range,sightLimit(sim))**2&&
    (a.target===g.id||Math.abs(diff(bearing(a,g),a.yaw))<1.25)&&
    sim.world.visible(a,g,eye(a),eye(g)-.1)
}

// Sample a lateral offset at the target, then convert to angular error.
// Even at point blank the outer band clears the silhouette. The actual
// trajectory still resolves cover, recoil, movement, wind and hit location.
export function aimError(sim,u,w,d,aim,spread,chance,prone=false){
  const horizontal=sim.random()*2-1,vertical=sim.random()*2-1
  const roll=Math.abs(horizontal)
  const width=aim==='head'?.14:.26
  const wide=aim?.53:w.role==='support'?1.6:1.42
  const offset=roll<chance?width*roll/chance:.44+(wide-.44)*(roll-chance)/(1-chance)
  const flinch=!aim&&(u.injuryTime>0||u.blastTime>0)
  const penalty=flinch?2.4:1+u.suppression*1.4
  const motion=aim?1:(u.moving>.35?1.55:1)*Math.max(1,d*w.aiSpread*.75)
  const scale=motion*(roll<chance?spread:Math.max(1,spread))*penalty
  // A broadside prone silhouette is long. Send suppressive shots above
  // it so dropping down does not turn lateral misses into torso hits.
  const high=prone&&roll>=chance?Math.atan2(.65,d):0
  return {yaw:(horizontal<0?-1:1)*Math.atan2(offset,d)*scale,
    pitch:high+vertical*Math.atan2(aim?.08:.15,d)*scale}
}
