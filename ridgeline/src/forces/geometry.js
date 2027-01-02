import {at,dist2,pos,round,size} from '../world.js'
import {centers} from '../operation-layout.js'
import {inside} from './format.js'
import {forceIssues} from './validate.js'

const offset=(p,d)=>pos(round(p.x+p.dx*d),round(p.z+p.dz*d))
const edge=(w,p)=>Math.max(Math.abs(p.x),Math.abs(p.z))>w.bound-1
const open=(w,p)=>!edge(w,p)&&!w.blocked(p.x,p.z,.42)

// Derive positions from the same oriented, scaled walls, door apertures,
// furniture and terrain used by the walking grid. Nothing on disk refers to
// a room ordinal or to a cached ground height.
export function shelterPlan(world,room,area){
  const points=[],exits=[],result={points,exits,capacity:0}
  if(!room?.plan||room.plan.damage===2||room.plan.h*room.s<1.9)return result
  // An operation can reuse the validated grid after replacing mission
  // markers. Its room records are copies with the same stable building ID.
  const occupies=p=>{
    const o=world.roomAt(p.x,p.z)
    return o===room||room.forceId&&room.forceId===o?.forceId
  }
  for(const door of room.plan.doors){
    const exit=offset(door,1.8),inner=offset(door,-1.25)
    if(door.w<.95||!open(world,exit)||!open(world,inner)||world.roomAt(exit.x,exit.z)||
      !world.clear(inner,exit,.38)||!world.nav.reachable(exit,at(world.map,'alpha')))continue
    exits.push({door:pos(door.x,door.z),exit})
  }
  if(!exits.length)return result
  // Leave circulation space around furniture and both sides of each door.
  // Bound very large rooms so that more buildings remain useful.
  const {w,d}=size(room),nx=Math.max(1,Math.floor((w-1)/1.55)),nz=Math.max(1,Math.floor((d-1)/1.55))
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const p=pos(round(room.x+(i-(nx-1)/2)*1.55),round(room.z+(j-(nz-1)/2)*1.55))
    if(area&&!inside(p,area)||!occupies(p)||!open(world,p)||
      room.plan.doors.some(door=>dist2(door,p)<1.65**2))continue
    if(exits.some(e=>world.nav.reachable(p,e.door)))points.push(p)
  }
  result.capacity=Math.min(16,points.length)
  return result
}

export function deploymentIssues(world){
  const {map}=world
  if(!map.forces)return []
  const alpha=at(map,'alpha'),bravo=at(map,'bravo')
  const starts=(map.operations??[]).flatMap(op=>[...centers(op.alpha),...centers(op.bravo)])
  const opening=(map.operations??[]).flatMap(op=>op.posts.filter(p=>!p.stage).flatMap(p=>centers(p.at)))
  const issues=forceIssues(map,(g,issue,buildings)=>{
    const area=g.area
    if(Math.max(Math.abs(area.x),Math.abs(area.z))+area.radius>world.bound)
      issue('boundary','area','The sector extends off the map.','Move it inward or reduce its radius.',area)
    function reachable(p,key){
      if(!open(world,p)||!world.nav.reachable(alpha,p))
        issue('route',key,'No open approach to this point.','Move the marker to connected, navigable ground.',p)
    }
    if(g.policy==='garrison'){
      for(const [i,p] of g.posts.entries()){
        reachable(p,'posts.'+i)
        if([alpha,bravo].some(q=>dist2(p,q)<1.15**2)||opening.some(q=>dist2(p,q)<1.4**2))
          issue('owner','posts.'+i,'A post overlaps another starting actor.','Move the post clear of all deployments.',p)
        if(starts.some(q=>dist2(p,q)<16**2))
          issue('start','posts.'+i,'A post is close to an operation start.','Keep 16 m from all operation starts and alternates.',p)
        if(p.to){
          reachable(p.to,'posts.'+i+'.to')
          if(dist2(p,p.to)<1||!world.nav.reachable(p,p.to))
            issue('patrol','posts.'+i,'Patrol cannot walk its route.','Place a reachable endpoint at least 1 m away.',p.to)
        }
      }
      for(const [i,s] of g.shelters.entries()){
        const room=buildings.get(s.building)
        if(!room)continue
        const plan=shelterPlan(world,room,area)
        if(!plan.exits.length)issue('exit','shelters.'+i,'No usable exit at '+s.building+'.',
          'Use a walk-in building with headroom and a clear door to connected ground.',room)
        else if(s.count>plan.capacity)issue('capacity','shelters.'+i,s.building+' fits '+plan.capacity+' of '+s.count+' assigned.',
          'Reduce this allocation or distribute it across more buildings.',room)
      }
    }else issue('policy','policy','This build does not support field formations.','Use a matching Commander build.')
  })
  if(map.battlefield?.territory||map.battlefield?.vehicles?.length)issues.push({severity:'error',code:'force.support',
    location:{field:'battlefield'},cause:'Territorial objectives and mobile support require field formations.',
    fix:'Use a build with territorial formation support.'})
  return issues
}

export function checkForces(world){
  const issues=deploymentIssues(world),issue=issues.find(v=>v.severity==='error')
  if(issue)throw Object.assign(Error(issue.cause+' '+issue.fix),{issue,issues,
    ...(issue.location.x!=null?{point:pos(issue.location.x,issue.location.z)}:{})})
}
