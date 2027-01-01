import {clamp,dist,mapBound,round} from '../../ridgeline/src/world.js'
import {streetSurface} from '../../ridgeline/src/theater.js'
import {nearWater} from '../../ridgeline/src/water.js'
import {villageStreet} from '../../ridgeline/src/canal-village.js'
import {manualMask} from './population.js'
import {overlaps,sitePlan} from './sites.js'

// Test each end of a new street against nearby segments. Prefer the
// direction the street already faces. Never edit the road it joins.
function approaches(lane,roads){
  const targets=[]
  for(const end of [0,1]){
    const p=lane[end],q=lane[1-end],length=dist(p,q)
    const dx=(p.x-q.x)/length,dz=(p.z-q.z)/length
    for(const road of roads)for(let i=1;i<road.length;i++){
      const a=road[i-1],b=road[i],u=b.x-a.x,v=b.z-a.z
      const along=clamp(((p.x-a.x)*u+(p.z-a.z)*v)/(u*u+v*v||1),0,1)
      const to={x:round(a.x+u*along),z:round(a.z+v*along)},d=dist(p,to)
      if(d<4||d>135)continue
      const forward=((to.x-p.x)*dx+(to.z-p.z)*dz)/d
      if(forward<-.16)continue
      targets.push({p,to,dx,dz,d,end,score:d*(1.3-.3*forward)})
    }
  }
  return targets.sort((a,b)=>a.score-b.score).slice(0,10)
}

// Store a short polyline so every bend remains editable. Survey the
// actual segments, including cross-slope, instead of just the controls.
function route(target,bend,step,limit){
  const {p,to,dx,dz,d}=target
  const n=Math.max(2,Math.ceil(d/14))
  if(n>limit)return
  const cx=p.x+d*(.45*dx-bend*dz),cz=p.z+d*(.45*dz+bend*dx)
  let a=p,cost=target.score
  const path=[]
  for(let i=1;i<=n;i++){
    const u=i/n,t=1-u
    const b={x:round(t*t*p.x+2*t*u*cx+u*u*to.x),z:round(t*t*p.z+2*t*u*cz+u*u*to.z)}
    const length=dist(a,b),k=Math.ceil(length/1.5)
    if(!k)return
    const x=(b.x-a.x)/k,z=(b.z-a.z)/k
    for(let j=0;j<=k;j++){
      const grade=step(a.x+j*x,a.z+j*z)
      if(grade>.44)return
      cost+=grade*grade*length*9/k
    }
    cost+=length*.6
    path.push(b)
    a=b
  }
  return {path,cost,end:target.end}
}

export function linkStreets(map,draft,sites){
  const first=map.roads.length,bound=mapBound(map),width=streetSurface(draft)?4.2:2.3
  const protectedGround=manualMask(map,bound,true)
  const {terrain,grid,orders,ground}=sitePlan({...draft})
  let spare=240-draft.roads.reduce((n,line)=>n+line.length,0),links=0
  for(const [i,site] of sites.entries()){
    const lane=draft.roads[first+i],earlier=draft.roads.slice(0,first+i)
    if(!earlier.length||spare<2)continue
    function survey(x,z){
      const p={x,z,a:width,b:width}
      if(Math.max(Math.abs(x),Math.abs(z))+width>bound||nearWater(terrain.waters,x,z,width+1)||
        villageStreet(map,x,z)||protectedGround?.(p)&&!overlaps(p,site.box))return Infinity
      if(grid.some(p,width,width,q=>overlaps(p,q.space))||orders?.some(p,width,width,q=>overlaps(p,q)))return Infinity
      return .5*Math.hypot(ground(x+1,z)-ground(x-1,z),ground(x,z+1)-ground(x,z-1))
    }
    let best
    for(const target of approaches(lane,earlier))for(const bend of [0,.21,-.21,.42,-.42]){
      const link=route(target,bend,survey,spare)
      if(link&&(!best||link.cost<best.cost))best=link
    }
    if(!best)continue
    if(best.end)lane.push(...best.path)
    else lane.unshift(...best.path.reverse())
    spare-=best.path.length
    links++
  }
  return links
}
