import {bearing,dist2,eye,point} from '../world.js'
import {surfaceTrace} from '../collision.js'

// Preserve the shipped city's six rays. A narrow door can expose a
// shoulder while hiding both the centre and the edges. Probe between
// those limits as well, starting with the most likely clear sightlines.
// Only attempted entries pay for this test. Ignore smoke and moving hulls.
const body=[1.62,1.8,1.1,.4]
const columns=[0,-1,1,-.5,.5,-.25,.25,-.75,.75]
// The collision screen insets static solids by more than half a
// 12 x 20 cm infantry sample. An edge hit alone never hides the sample.
const levels=[.85,.55,.95,.15,.35,.75,.65,.45,.25,.05]
export function exposed(sim,q,clearance=24,profile='legacy'){
  const w=sim.world,legacy=profile==='legacy',vehicle=profile!=='infantry'&&!legacy
  const width=vehicle?profile==='mg'?1:profile==='heli'?7:4.5:.48
  const top=profile==='heli'?24.5:vehicle&&profile!=='mg'?3.3:2
  const floor=profile==='heli'?20:0
  for(const p of sim.players){
    if(p.dead)continue
    const d=dist2(p,q)
    // Infantry is culled by distance in poseActors. Vehicles have no
    // corresponding radial cutoff, including aircraft and long scope views.
    if(p.transport!=null&&(vehicle||d<(w.sight+7+(legacy?0:width))**2)||d<clearance**2)return true
    if(!vehicle&&d>(w.sight+(legacy?0:width+2))**2)continue
    const h=eye(p),across=bearing(p,q)+Math.PI/2
    if(legacy){
      for(const y of body)if(w.visible(p,q,h,y))return true
      if(w.visible(p,point(q,across,.4),h,1.3)||w.visible(p,point(q,across,-.4),h,1.3))return true
      continue
    }
    w.prepareSurfaces()
    const from=p.leanX||p.leanZ?{x:p.x+(p.leanX||0),z:p.z+(p.leanZ||0)}:p
    const y=w.height(p.x,p.z)+h,base=w.height(q.x,q.z)+floor
    for(const side of columns){
      const to=side?point(q,across,side*width):q
      for(const height of levels)
        if(surfaceTrace(w,from,to,y,base+height*(top-floor),true,null,true)>1)return true
    }
  }
  return false
}

export function entryProblem(sim,q,clearance,initial=false){
  if(sim.world.blocked(q.x,q.z,.41))return 'blocked'
  if(sim.units.some(u=>!u.dead&&!u.waiting&&dist2(u,q)<1.15**2))return 'occupied'
  if(!initial&&exposed(sim,q,clearance,'infantry'))return 'observable'
}

// A gate can use any walkable route to its destination. Retest every
// segment against current hulls before reusing an earlier path.
// A wreck across the path sends us back to A*. Never cache a rejection.
export function accessible(world,routes,gate,goal){
  if(world.blocked(goal.x,goal.z,.41))return false
  const old=routes.get(gate)
  if(old?.goal===goal&&old.path.every((p,i,path)=>world.clear(i?path[i-1]:gate,p,.355)))return true
  const path=world.nav.path(gate,goal)
  if(!path.length)return false
  routes.set(gate,{goal,path})
  return true
}

