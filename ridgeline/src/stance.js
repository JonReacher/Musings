import {clamp,point} from './world.js'
import {weaponFor} from './kits.js'

const reach=.46
export function setLean(p,lean=0,yaw=p.yaw){
  p.lean=lean
  p.leanX=reach*lean*Math.cos(yaw)
  p.leanZ=reach*lean*Math.sin(yaw)
}
export function resetStance(p){
  setLean(p)
  p.mountHeight=0
}

// Sweep from the feet's centre line every tick, including while turning.
// A narrow window can clear the eye but still block the shoulder or barrel.
function peek(world,p,wanted){
  const y=world.height(p.x,p.z)+(p.lift||0)+(p.crouch?1.05:1.62)
  const end=point(p,p.yaw+Math.sign(wanted)*Math.PI/2,reach)
  let limit=1
  for(const drop of [0,.16,-.08]){
    const t=world.trace(p,end,y-drop,y-drop-.095)
    if(t<=1)limit=Math.min(limit,Math.max(0,t-.12/reach))
  }
  return clamp(wanted,-limit,limit)
}

// Check both feet against the projectile geometry, not a prop's walking
// footprint. This also works on split crate stacks and stepped wall caps.
export function bipodHeight(world,p){
  if(world.clear(p,point(p,p.yaw,1.09),.12))return 0
  const base=world.height(p.x,p.z)+(p.lift||0),dx=Math.cos(p.yaw)*.11,dz=Math.sin(p.yaw)*.11
  const hit={}
  function top(q){
    const t=world.trace(q,q,base+1.81,base+.62,0,false,false,hit)
    if(t>1||hit.mobile||hit.vehicle!=null||hit.material==='dirt'||hit.normal?.[1]<.78)return 0
    const h=1.81-1.19*t
    return h>=.68&&h<=1.52?h:0
  }
  for(const distance of [.72,.88,.56,1.04]){
    const q=point(p,p.yaw,distance)
    const a=top({x:q.x-dx,z:q.z-dz})
    if(!a)continue
    const b=top({x:q.x+dx,z:q.z+dz})
    if(!b||Math.abs(a-b)>.075)continue
    const h=Math.min(1.77,Math.max(a,b)+.31)
    if(world.trace(p,q,base+h-.1,base+h-.1,0,false,true)>1)return h
  }
  return 0
}

export function updateStance(world,p,input,dt){
  if(p.prone||p.sprinting||p.melee||p.vault||p.zoom||input.tool||input.revive!=null){
    resetStance(p)
    return
  }
  const current=p.lean||0,target=clamp(input.lean||0,-1,1)
  const lean=current+clamp(target-current,-dt*6,dt*6)
  setLean(p,lean?peek(world,p,lean):0)
  p.mountHeight=!target&&!p.lean&&p.aim&&!p.reload&&p.moving<.1&&
    weaponFor(p).slots.under==='bipod'?bipodHeight(world,p):0
}
