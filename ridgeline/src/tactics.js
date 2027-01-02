import {recentLoss} from './investigation.js'
import {dist2,dist,pos,point,bearing,clamp,PI,eyes,base,eye} from './world.js'
import {weaponFor} from './kits.js'
import {sightAngles} from './handling.js'

// Check the actual step after collision sliding. Wait on the near side of
// an aimed or recently fired rifle, but let someone already in it get out.
// A wall, or enough clearance over a crouched ally, leaves the route open.
export function avoidCrossfire(sim,u,x,z){
  for(const p of sim.players){
    if(!p.hp||p.zoom||p.vault||p.melee||sim.inputs[p.side].tool||
      !p.aim&&!p.trigger&&!p.burst&&p.firedUntil<=sim.time)continue
    const {yaw,pitch}=sightAngles(p),s=Math.sin(yaw),c=Math.cos(yaw)
    const px=p.x+(p.leanX||0),pz=p.z+(p.leanZ||0)
    const along=s*(u.x-px)-c*(u.z-pz)
    if(along<=0||along>sim.world.sight)continue
    const side=c*(u.x-px)+s*(u.z-pz),before=c*(x-px)+s*(z-pz)
    if(Math.abs(side)>.68)continue
    const inside=Math.abs(before)<=.68&&s*(x-px)-c*(z-pz)>0
    if(inside&&side*before>=0&&Math.abs(side)>Math.abs(before))continue
    const gun=weaponFor(p),origin=eyes(p),ground=base(u)
    origin.y-=gun.sightHeight
    const y=origin.y+Math.tan(pitch+gun.zeroAngle)*along
    if(y<ground-.1||y>ground+eye(u)+.25)continue
    if(sim.world.protected(origin,point(origin,yaw,along),origin.y,y))continue
    const step=Math.hypot(u.x-x,u.z-z)
    u.x=x;u.z=z
    if(inside){
      const shift=step*Math.sign(before||side||1)
      sim.world.move(u,c*shift,s*shift)
    }
    return true
  }
  return false
}

// Reuse the world's static walking index. A building can span many cells.
// Shortlist the nearest obstacles before doing any precise ballistic tests.
function candidates(w,u,range){
  const {width,cell}=w.grid,near=new Set()
  for(let z=cell(u.z-range);z<=cell(u.z+range);z++){
    for(let x=cell(u.x-range);x<=cell(u.x+range);x++){
      const list=w.cells[x+width*z]
      if(list)for(const s of list)if(s.h>=1.08&&s.k!=='fence')near.add(s)
    }
  }
  return [...near].sort((a,b)=>dist2(a,u)-dist2(b,u)).slice(0,16)
}

// A crouching soldier must actually disappear from the threat's view.
// Prefer short paths, usable firing positions and room for the second soldier.
export function coverSpot(sim,unit,danger,range=15,reserved=[],direct=false){
  const w=sim.world
  let best=null,score=Infinity
  const others=unit.battle?unit.group.units:unit.side===2?sim.guards:sim.squads[unit.side]
  const taken=reserved.filter(Boolean)
  for(const ally of others)if(ally!==unit&&ally.hp>0){
    const q=ally.shelter?.spot||ally.coverOrder
    if(q)taken.push(q)
  }
  const sourceHeight=eye(danger)
  const height=w.height(danger.x,danger.z)+sourceHeight
  // Keep a working position if protection is local. A distant wall near
  // the report alone does not make the middle of a street good cover.
  if(unit.side===2&&(!unit.battle&&!unit.arrival||!recentLoss(sim,unit))){
    const here=pos(unit.x,unit.z),y=w.height(unit.x,unit.z)+1.05
    if(w.protected(danger,here,height,y)&&w.blocked(here.x,here.z,1.45)&&
      !taken.some(q=>dist2(q,here)<1.25**2))return here
  }
  for(const s of unit.side===2?candidates(w,unit,range):w.solids){
    if(s.h<1.08||s.k==='fence'||dist2(s,unit)>(range+Math.max(s.w,s.d)*.5)**2)continue
    const yaw=bearing(danger,s)
    for(const turn of [0,-.65,.65,-1.12,1.12]){
      const h=yaw+turn
      const r=Math.min(s.w*.5/Math.abs(Math.sin(h)),s.d*.5/Math.abs(Math.cos(h)))
      const p=point(s,h,r+.85)
      const d=dist(unit,p)
      if(d>range||d>score||dist2(p,danger)<2.5**2||w.blocked(p.x,p.z,.42))continue
      if(unit.side===2&&(unit.battle||unit.arrival)&&recentLoss(sim,p))continue
      if(taken.some(q=>dist2(q,p)<1.25**2)||!w.protected(danger,p,height,w.height(p.x,p.z)+1.05))continue
      let cost=d+(w.visible(danger,p,sourceHeight,1.54)?0:1.6)
      if(unit.side===2){
        // Avoid a thin edge that leaves both shoulders out in the lane.
        const yaw=bearing(p,danger),y=w.height(p.x,p.z)+.86
        for(const side of [-.27,.27])if(!w.protected(danger,point(p,yaw+PI/2,side),height,y))cost+=1.1
      }
      if(!w.clear(unit,p,.36)){
        if(direct||cost+1.2>=score)continue
        const path=w.nav.path(unit,p)
        if(!path.length)continue
        cost+=1.2+path.reduce((n,q,i)=>n+dist(q,path[i-1]||unit),0)-d
      }
      if(cost<score&&cost<range+2){score=cost;best=p}
    }
  }
  return best
}

export function peekSpot(world,spot,danger,low=false){
  const clear=q=>world.visible(q,danger,low?1.05:1.62,danger.prone?.32:danger.crouch?(low?.73:.9):1.3)
  if(clear(spot))return spot
  const yaw=bearing(spot,danger)
  for(const d of [.7,1.25,1.9,2.55])for(const sign of [-1,1]){
    const q=point(spot,yaw+sign*PI/2,d)
    if(!world.blocked(q.x,q.z,.4)&&world.clear(spot,q,.36)&&clear(q))return q
  }
  return null
}

export function flankPoint(world,from,goal,right){
  const d=dist(from,goal),yaw=bearing(from,goal)
  const mid=point(from,yaw,d*.52)
  return world.safe(point(mid,yaw+(right?1:-1)*PI/2,clamp(d*.41,7,21)))
}

export function waypoint(world,p){
  // Allow a click on a visible edge to land just beside it. Never silently
  // turn a click in the middle of a building into a trip around the block.
  const q=world.safe(p)
  return q&&dist2(p,q)<=1.25**2?pos(q.x,q.z):null
}
