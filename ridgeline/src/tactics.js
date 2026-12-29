import {dist2,dist,pos,point,bearing,clamp,PI} from './world.js'

// A crouching soldier must actually disappear from the threat's view.
// Prefer short paths, usable firing positions and room for the second soldier.
export function coverSpot(sim,unit,danger,range=15,reserved=[]){
  const w=sim.world
  let best=null,score=Infinity
  const others=unit.battle?unit.group.units:unit.side===2?sim.guards:sim.squads[unit.side]
  const taken=reserved.filter(Boolean)
  for(const ally of others)if(ally!==unit&&ally.hp>0){
    const q=ally.shelter?.spot||ally.coverOrder
    if(q)taken.push(q)
  }
  const eye=danger.crouch?1.05:1.62
  for(const s of w.solids){
    if(s.h<1.08||s.k==='fir'||s.k==='fence'||dist2(s,unit)>(range+Math.max(s.w,s.d)*.5)**2)continue
    const yaw=bearing(danger,s)
    for(const turn of [0,-.65,.65,-1.12,1.12]){
      const h=yaw+turn
      const r=Math.min(s.w*.5/Math.abs(Math.sin(h)),s.d*.5/Math.abs(Math.cos(h)))
      const p=point(s,h,r+.85)
      const d=dist(unit,p)
      if(d>range||d>score||dist2(p,danger)<2.5**2||w.blocked(p.x,p.z,.42))continue
      if(taken.some(q=>dist2(q,p)<1.25**2)||w.visible(danger,p,eye,1.05))continue
      let cost=d+(w.visible(danger,p,eye,1.54)?0:1.6)
      if(!w.clear(unit,p,.36)){
        if(cost+1.2>=score)continue
        const path=w.nav.path(unit,p)
        if(!path.length)continue
        cost+=1.2+path.reduce((n,q,i)=>n+dist(q,path[i-1]||unit),0)-d
      }
      if(cost<score&&cost<range+2){score=cost;best=p}
    }
  }
  return best
}

export function peekSpot(world,spot,danger){
  const clear=q=>world.visible(q,danger,1.62,danger.crouch?.9:1.3)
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
