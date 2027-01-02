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
const accuracy={scout:.4,regular:.55,veteran:.7}
export const proficiency=(sim,hostile)=>hostile?accuracy[sim.difficulty]:.6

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
export function aimError(sim,u,w,d,aim,spread,confidence=1){
  const horizontal=sim.random()*2-1,vertical=sim.random()*2-1
  const chance=proficiency(sim,u.side===2)*confidence,roll=Math.abs(horizontal)
  const width=aim==='head'?.14:.26
  const wide=aim?.53:w.role==='support'?1.6:1.42
  const offset=roll<chance?width*roll/chance:.44+(wide-.44)*(roll-chance)/(1-chance)
  const flinch=!aim&&(u.injuryTime>0||u.blastTime>0)
  const penalty=flinch?2.4:1+u.suppression*1.4
  const motion=aim?1:(u.moving>.35?1.55:1)*Math.max(1,d*w.aiSpread*.75)
  const scale=motion*(roll<chance?spread:Math.max(1,spread))*penalty
  return {yaw:Math.sign(horizontal)*Math.atan2(offset,d)*scale,
    pitch:vertical*Math.atan2(aim?.08:.15,d)*scale}
}
