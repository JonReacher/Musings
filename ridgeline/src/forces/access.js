import {unsafeEntry} from '../investigation.js'
import {bearing,dist2,eye,point} from '../world.js'
import {surfaceTrace} from '../collision.js'
import {supportFrame} from '../vehicle-ground.js'

// Preserve the shipped city's six rays. A narrow door can expose a
// shoulder while hiding both the centre and the edges. Probe between
// those limits as well, starting with the most likely clear sightlines.
// Only attempted entries pay for this test. Ignore smoke and moving hulls.
const body=[1.62,1.8,1.1,.4]
const columns=[0,-1,1,-.5,.5,-.25,.25,-.75,.75]
// The collision screen insets static solids by more than half a
// 12 x 20 cm infantry sample. An edge hit alone never hides the sample.
const levels=[.85,.55,.95,.15,.35,.75,.65,.45,.25,.05]

// Model bounds in metres, including barrel, antenna and rotor tips.
// The radius also bounds the tilted model. The vertical span follows
// the same chassis slope as the renderer, even at a ridge.
const support={tank:[6.6,4],apc:[4.5,3.75],mg:[2,1.8],heli:[8.5,24.8]}
function supportVisible(w,from,y,q,kind,yaw){
  const [radius,height]=support[kind],d=Math.sqrt(dist2(from,q))
  if(d<=radius)return true
  let lo=20,hi=height
  if(kind!=='heli'){
    const e=supportFrame(w.height,q.x,q.z,yaw,kind).elements
    const tilt=radius*Math.hypot(e[1],e[9])
    lo=-tilt
    hi=Math.min(radius,height*e[5]+tilt)
  }
  // Project the bounding cylinder onto its near plane. Cover behind the
  // muzzle must never hide it. Keep the same sample spacing as infantry
  // instead of spreading nine rays over an entire vehicle.
  const ratio=(d-radius)/(d+radius),half=radius*Math.sqrt(ratio)
  const delta=w.height(q.x,q.z)-y
  const top=y+Math.max(delta+hi,(delta+hi)*ratio)
  const bottom=y+Math.min(delta+lo,(delta+lo)*ratio)
  const axis=bearing(from,q),near=point(q,axis,-radius)
  const n=Math.ceil(half/.06),m=Math.ceil((top-bottom)/.2)
  const column={low:0},step=(top-bottom)/m
  for(let i=0;i<n;i++){
    const offset=(2*i+1-n)*half/n
    const to=point(near,axis+Math.PI/2,offset)
    for(let j=0;j<m;j++){
      const h=top-(j+.5)*step
      column.low=h
      const hit=surfaceTrace(w,from,to,y,h,true,null,column)
      if(hit>1)return true
      if(hit<1)break // Terrain also screens the rest of this column.
      j=Math.max(j,Math.floor((top-column.low)/step-.5))
    }
  }
  return false
}
export function exposed(sim,q,clearance=24,profile='legacy',yaw=0){
  const w=sim.world,legacy=profile==='legacy',vehicle=profile!=='infantry'&&!legacy
  const width=.48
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
    const y=w.height(p.x,p.z)+h
    if(vehicle){
      if(supportVisible(w,from,y,q,profile,yaw))return true
      continue
    }
    const base=w.height(q.x,q.z)
    for(const side of columns){
      const to=side?point(q,across,side*width):q
      for(const height of levels)
        if(surfaceTrace(w,from,to,y,base+height*2,true,null,true)>1)return true
    }
  }
  return false
}

export function entryProblem(sim,q,clearance,initial=false){
  if(sim.world.blocked(q.x,q.z,.41))return 'blocked'
  if(sim.units.some(u=>!u.dead&&!u.waiting&&dist2(u,q)<1.15**2))return 'occupied'
  if(!initial&&unsafeEntry(sim,q))return 'casualty'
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
