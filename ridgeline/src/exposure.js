import {base,eye,eyes,dist2,pos,height} from './world.js'
import {weaponFor} from './kits.js'

// All samples are inside the standing/crouched cylinders in ballistics.js.
// The head leans farther than the shoulders and the legs stay planted.
export const aimDrop=u=>u.prone?.16:u.mountHeight?.14:.32
// The prone commander's eyes stay at the movement anchor. The torso
// and boots trail behind it along the facing, including on a slope.
export const proneBody=[
  [0,.19,.62,'head'],[.33,.31,.39,'chest'],[.73,.27,.31,'abdomen'],
  [1.1,.24,.25,'legs'],[1.45,.22,.21,'legs']
]
function sample(from,u,i){
  const lift=u.lift||0,h=eye(u)-lift,lean=i===1?1:i<4?.7:0
  const side=i===2?-.24:i===3?.24:0
  if(u.prone){
    const back=proneBody[i===1?0:i===4?2:i===5?3:1][0]
    const c=Math.cos(u.yaw),s=Math.sin(u.yaw)
    const x=u.x-back*s+side*c,z=u.z+back*c+side*s
    return {x,z,y:(u.ground??height)(x,z)+lift+(i===1?h:i===4?.2:i===5?.15:.3)}
  }
  const scale=side/Math.max(.01,Math.sqrt(dist2(from,u)))
  return {x:u.x+(u.leanX||0)*lean+(from.z-u.z)*scale,
    z:u.z+(u.leanZ||0)*lean+(u.x-from.x)*scale,
    y:base(u)+lift+(i===1?h:i===4?h*.48:i===5?h*.22:h-(side?.32:aimDrop(u)))}
}

export function bore(u){
  const p=eyes(u)
  p.y-=weaponFor(u).sightHeight
  return p
}

// Routine tracking costs one ray in the open. Only probe alternative
// silhouettes for commanders whose centre is obscured. Dense foliage breaks
// contact at shorter distances than a thin fringe. Smoke always breaks it.
function signal(world,from,to,source,area=1){
  const threshold=.09+Math.min(.32,Math.sqrt(dist2(from,to))*.006)
  // At long range even a completely clear glimpse falls below threshold.
  if(area<=threshold)return 0
  const c=area*world.contrast(from,to,from.y,to.y,source)
  return c>threshold?c:0
}
export function sighting(u,confidence){
  if(confidence>=.75)return pos(u.x,u.z)
  // Keep only a coarse last-known position from a poor sighting.
  const step=3*(1-confidence)
  return pos(Math.round(u.x/step)*step,Math.round(u.z/step)*step)
}
export function targetConfidence(world,a,u,from=eyes(a),source=null){
  const c=signal(world,from,sample(from,u,0),source)
  if(c||u.role!=='leader')return c
  for(let i=1;i<=3;i++){
    const glimpse=signal(world,from,sample(from,u,i),source,.32)
    if(glimpse)return glimpse
  }
  return 0
}

// Run at discharge, or on demand for tactical planning. Exposure is the
// fraction physically reachable from the bore. Confidence also accounts
// for the contrast seen from the eye at each reachable point.
const weights=[.24,.16,.13,.13,.18,.16]
export function assessExposure(world,a,u,{from=eyes(a),origin=bore(a),source=null,aim=null}={}){
  let exposure=0,confidence=0,best=0,mark=null
  for(let i=0;i<weights.length;i++){
    const p=sample(from,u,i)
    if(world.protected(origin,p,origin.y,p.y,source))continue
    exposure+=weights[i]
    const c=signal(world,from,p,source)
    confidence+=weights[i]*c
    if(c>best&&(!aim||i===(aim==='head'?1:0))){best=c;mark=p}
  }
  return {exposure,cover:1-exposure,confidence,concealment:exposure?1-confidence/exposure:0,mark}
}
